"""
Flask Application untuk Klasifikasi Rempah Indonesia
Menggunakan ONNX Runtime (lebih ringan untuk shared hosting)
"""

import os
import numpy as np
import onnxruntime as ort
from PIL import Image
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Konfigurasi
MODEL_PATH = "models/efficientnet_b0_spices.onnx"
CLASSES = [
    'adas', 'andaliman', 'asam jawa', 'bawang bombai', 'bawang merah',
    'bawang putih', 'biji ketumbar', 'bukan rempah', 'bunga lawang', 'cengkeh',
    'daun jeruk', 'daun kemangi', 'daun ketumbar', 'daun salam', 'jahe',
    'jinten', 'kapulaga', 'kayu manis', 'kayu secang', 'kemiri',
    'kemukus', 'kencur', 'kluwek', 'kunyit', 'lada',
    'lengkuas', 'pala', 'saffron', 'serai', 'vanili', 'wijen'
]

# Load Model ONNX
session = None

def load_model():
    global session
    print(f"Loading ONNX model from {MODEL_PATH}...")
    try:
        if not os.path.exists(MODEL_PATH):
            print("Model file not found!")
            return False
        
        session = ort.InferenceSession(MODEL_PATH)
        print("ONNX model loaded successfully!")
        return True
    except Exception as e:
        print(f"Error loading model: {e}")
        return False

# Preprocessing
def preprocess_image(image_bytes):
    """Preprocess image untuk ONNX inference"""
    # Buka dan resize image
    image = Image.open(image_bytes).convert('RGB')
    image = image.resize((224, 224))
    
    # Convert ke numpy array dan normalize
    img_array = np.array(image).astype(np.float32) / 255.0
    
    # Normalize dengan mean dan std ImageNet
    mean = np.array([0.485, 0.456, 0.406])
    std = np.array([0.229, 0.224, 0.225])
    img_array = (img_array - mean) / std
    
    # Transpose ke format [C, H, W] dan tambah batch dimension
    img_array = img_array.transpose(2, 0, 1)
    img_array = np.expand_dims(img_array, axis=0).astype(np.float32)
    
    return img_array

def softmax(x):
    """Compute softmax values"""
    e_x = np.exp(x - np.max(x))
    return e_x / e_x.sum()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if session is None:
        return jsonify({'error': 'Model belum dimuat dengan benar.'})

    if 'file' not in request.files:
        return jsonify({'error': 'Tidak ada file yang diunggah'})
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Tidak ada file yang dipilih'})

    try:
        # Preprocess image
        input_data = preprocess_image(file.stream)
        
        # Run inference
        input_name = session.get_inputs()[0].name
        outputs = session.run(None, {input_name: input_data})
        
        # Get prediction
        logits = outputs[0][0]
        probabilities = softmax(logits)
        
        # Ambil top prediction
        top_idx = np.argmax(probabilities)
        confidence = probabilities[top_idx] * 100
        class_name = CLASSES[top_idx]
        
        # Formatting nama kelas (kapitalisasi setiap kata)
        class_name_formatted = class_name.title()
            
        return jsonify({
            'class': class_name_formatted,
            'confidence': f"{confidence:.1f}%",
            'message': 'Berhasil'
        })
    except Exception as e:
        print(f"Prediction Error: {e}")
        return jsonify({'error': str(e)})

# Load model saat startup
load_model()

if __name__ == '__main__':
    print("Starting Flask app with ONNX Runtime...")
    app.run(debug=False, host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
