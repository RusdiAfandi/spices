# Klasifikasi Rempah Indonesia 🌿

Aplikasi web untuk mengidentifikasi rempah-rempah Indonesia menggunakan AI (Deep Learning EfficientNet-B0).

## 🚀 Deploy ke Vercel

### Prasyarat
- Akun [Vercel](https://vercel.com/)
- [Git](https://git-scm.com/) terinstal

### Langkah-langkah Deploy

#### Opsi 1: Deploy via Vercel Dashboard (Recommended)

1. **Push ke GitHub/GitLab/Bitbucket**
   ```bash
   git add .
   git commit -m "Setup for Vercel deployment"
   git push origin main
   ```

2. **Import di Vercel**
   - Buka [vercel.com/new](https://vercel.com/new)
   - Klik "Import Project"
   - Pilih repository Anda
   - Klik "Deploy"
   - Tunggu hingga deployment selesai ✅

#### Opsi 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login ke Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd "e:\TA rafi\spices"
   vercel
   ```
   
   Ikuti instruksi yang muncul, lalu tunggu deployment selesai.

4. **Deploy ke Production**
   ```bash
   vercel --prod
   ```

## 📁 Struktur Proyek untuk Vercel

```
spices/
├── api/
│   ├── predict.py          # Serverless function untuk prediksi
│   └── requirements.txt    # Dependencies untuk API
├── models/
│   └── efficientnet_b0_spices.onnx  # Model ONNX
├── public/
│   ├── index.html          # Frontend HTML
│   ├── style.css           # Styling
│   ├── script.js           # JavaScript
│   ├── spices-data.js      # Data deskripsi rempah
│   └── images/
│       └── background.png  # Background image
├── vercel.json             # Konfigurasi Vercel
└── .vercelignore           # File yang diabaikan saat deploy
```

## ⚠️ Catatan Penting

1. **Ukuran Model**: Model ONNX (~16MB) termasuk dalam deployment. Pastikan tidak melebihi batas Vercel (50MB total).

2. **Cold Start**: Serverless function mungkin mengalami cold start saat pertama kali diakses setelah periode inaktif.

3. **Timeout**: Vercel Hobby plan memiliki batas timeout 10 detik. Jika prediksi memakan waktu lebih lama, pertimbangkan upgrade ke Pro plan.

## 🔧 Development Lokal (Flask)

Untuk development lokal, Anda masih bisa menggunakan Flask:

```bash
# Install dependencies
pip install -r requirements.txt

# Jalankan server
python app_onnx.py
```

Buka http://localhost:5000 di browser.

## 📦 Dependencies

- **onnxruntime** - Inference engine untuk model ONNX
- **pillow** - Pemrosesan gambar
- **numpy** - Operasi array

## 🎯 Fitur

- ✅ Klasifikasi 31 jenis rempah Indonesia
- ✅ Drag & drop upload gambar
- ✅ Tampilan modern dengan glassmorphism
- ✅ Deskripsi lengkap untuk setiap rempah
- ✅ Responsive design
- ✅ Serverless deployment

## 📝 Lisensi

© 2025 Klasifikasi Rempah Indonesia
