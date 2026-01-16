# Klasifikasi Rempah Indonesia (EfficientNet-B0)

Aplikasi web berbasis Flask untuk mengklasifikasikan jenis rempah-rempah Indonesia menggunakan model Deep Learning EfficientNet-B0.

## Persyaratan Sistem
- Python 3.8 atau lebih baru
- CUDA (Opsional, jika ingin menggunakan GPU untuk inferensi lebih cepat)

## Struktur Folder
```
spices_app/
├── app.py              # File utama aplikasi Flask (Backend)
├── requirements.txt    # Daftar library yang dibutuhkan
├── static/             # File statis (CSS, JS, Gambar)
│   ├── images/         # Gambar background
│   ├── style.css       # Desain tampilan (Glassmorphism)
│   └── script.js       # Logika frontend
└── templates/
    └── index.html      # Tampilan antarmuka pengguna
```

## Cara Menjalankan Aplikasi

### 1. Instalasi Library
Pastikan Anda berada di direktori aplikasi atau arahkan terminal ke folder `spices_app`. Install semua dependensi yang diperlukan dengan perintah:

```bash
pip install -r requirements.txt
```

### 2. Konfigurasi Model
Aplikasi ini membutuhkan file model `efficientnet_b0_spices_best.pth`.
Saat ini, aplikasi dikonfigurasi untuk mencari model di path absolut:
`e:\penelitian\rafi\efficientnet_b0_spices_best.pth`

> **Catatan:** Jika Anda memindahkan file model, pastikan untuk mengubah variabel `MODEL_PATH` di dalam file `app.py` agar sesuai dengan lokasi baru.

### 3. Menjalankan Server
Jalankan aplikasi dengan perintah berikut di terminal:

```bash
python app.py
```

Jika Anda berada di luar folder `spices_app`, mungkin perlu menggunakan path lengkap:
```bash
python e:\penelitian\rafi\spices_app\app.py
```

### 4. Akses Aplikasi
Tunggu hingga muncul pesan seperti `Running on http://127.0.0.1:5000`.
Buka browser (Chrome, Edge, atau Firefox) dan kunjungi alamat:

[http://127.0.0.1:5000](http://127.0.0.1:5000)

## Fitur
*   **Deteksi 31 Kelas Rempah**: Mendukung klasifikasi berbagai rempah seperti Adas, Jahe, Kunyit, dll.
*   **Antarmuka Modern**: Desain transparan (Glassmorphism) dengan background kustom.
*   **Navigasi**: Menu Beranda, Tentang, dan Contact (terintegrasi ke WhatsApp).
