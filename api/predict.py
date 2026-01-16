"""
Vercel Serverless Function untuk Klasifikasi Rempah Indonesia
Menggunakan ONNX Runtime
"""

import os
import io
import json
import numpy as np
import onnxruntime as ort
from PIL import Image
from http.server import BaseHTTPRequestHandler

# Konfigurasi
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "efficientnet_b0_spices.onnx")
CLASSES = [
    'adas', 'andaliman', 'asam jawa', 'bawang bombai', 'bawang merah',
    'bawang putih', 'biji ketumbar', 'bukan rempah', 'bunga lawang', 'cengkeh',
    'daun jeruk', 'daun kemangi', 'daun ketumbar', 'daun salam', 'jahe',
    'jinten', 'kapulaga', 'kayu manis', 'kayu secang', 'kemiri',
    'kemukus', 'kencur', 'kluwek', 'kunyit', 'lada',
    'lengkuas', 'pala', 'saffron', 'serai', 'vanili', 'wijen'
]

# Global session
session = None

def load_model():
    global session
    if session is None:
        try:
            session = ort.InferenceSession(MODEL_PATH)
            print("ONNX model loaded successfully!")
        except Exception as e:
            print(f"Error loading model: {e}")
            return False
    return True

def preprocess_image(image_bytes):
    """Preprocess image untuk ONNX inference"""
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    image = image.resize((224, 224))
    
    img_array = np.array(image).astype(np.float32) / 255.0
    
    mean = np.array([0.485, 0.456, 0.406])
    std = np.array([0.229, 0.224, 0.225])
    img_array = (img_array - mean) / std
    
    img_array = img_array.transpose(2, 0, 1)
    img_array = np.expand_dims(img_array, axis=0).astype(np.float32)
    
    return img_array

def softmax(x):
    """Compute softmax values"""
    e_x = np.exp(x - np.max(x))
    return e_x / e_x.sum()

def parse_multipart(body, content_type):
    """Parse multipart form data untuk extract file"""
    boundary = content_type.split("boundary=")[1].encode()
    parts = body.split(b"--" + boundary)
    
    for part in parts:
        if b"filename=" in part:
            # Extract file content
            header_end = part.find(b"\r\n\r\n")
            if header_end != -1:
                file_content = part[header_end + 4:]
                # Remove trailing \r\n--
                if file_content.endswith(b"\r\n"):
                    file_content = file_content[:-2]
                if file_content.endswith(b"--"):
                    file_content = file_content[:-2]
                if file_content.endswith(b"\r\n"):
                    file_content = file_content[:-2]
                return file_content
    return None

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            # Load model if not loaded
            if not load_model():
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'Model belum dimuat dengan benar.'}).encode())
                return
            
            # Get content type and length
            content_type = self.headers.get('Content-Type', '')
            content_length = int(self.headers.get('Content-Length', 0))
            
            # Read body
            body = self.rfile.read(content_length)
            
            # Parse multipart form data
            if 'multipart/form-data' not in content_type:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'Format request tidak valid'}).encode())
                return
            
            file_content = parse_multipart(body, content_type)
            
            if file_content is None:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'Tidak ada file yang diunggah'}).encode())
                return
            
            # Preprocess and predict
            input_data = preprocess_image(file_content)
            
            input_name = session.get_inputs()[0].name
            outputs = session.run(None, {input_name: input_data})
            
            logits = outputs[0][0]
            probabilities = softmax(logits)
            
            top_idx = np.argmax(probabilities)
            confidence = probabilities[top_idx] * 100
            class_name = CLASSES[top_idx]
            class_name_formatted = class_name.title()
            
            # Send response
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            result = {
                'class': class_name_formatted,
                'confidence': f"{confidence:.1f}%",
                'message': 'Berhasil'
            }
            self.wfile.write(json.dumps(result).encode())
            
        except Exception as e:
            print(f"Prediction Error: {e}")
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode())
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
