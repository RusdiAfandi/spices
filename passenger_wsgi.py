import sys
import os

# Tambahkan path aplikasi ke sys.path
sys.path.insert(0, os.path.dirname(__file__))

# Import aplikasi Flask (versi ONNX yang lebih ringan)
from app_onnx import app as application
