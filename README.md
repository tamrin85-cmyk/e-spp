# E-SPP 3D — Aplikasi Pembayaran SPP Sekolah

Aplikasi web manajemen SPP sekolah modern dengan desain **Kartu 3D Warna-Warni**, integrasi **Notifikasi WhatsApp Orang Tua**, **Firebase Firestore & Auth**, siap di-upload ke **GitHub** dan di-deploy ke **Vercel**.

## Struktur Folder
```text
e-spp-app/
├── index.html          # Aplikasi utama E-SPP 3D + Login Admin Firebase
├── firebase-config.js  # Koneksi Firebase Auth & Firestore CRUD
├── firestore.rules     # Aturan keamanan database Firestore
├── vercel.json         # Konfigurasi routing Vercel
├── .gitignore          # File yang diabaikan Git
└── README.md           # Panduan setup & deployment
```

## Fitur Utama
- **Dashboard 3D Warna-Warni**: Ringkasan uang masuk, uang keluar, saldo kas, siswa aktif, dan grafik interaktif.
- **Uang Masuk**: Catat pembayaran SPP/pemasukan lain, cetak kwitansi, dan tombol **Kirim Kwitansi WA**.
- **Uang Keluar**: Catat pengeluaran operasional sekolah.
- **Rekap SPP**: Matriks status bayar 12 bulan, bayar cepat (*Quick Pay*), dan tombol **Tagih WA**.
- **Notifikasi WA**: Pratinjau bubble chat, normalisasi nomor (`08...` -> `628...`), dan log riwayat pengiriman.
- **Data Siswa & Data Kelas**: Kelola siswa, nomor WA orang tua, dan nominal SPP per kelas.
- **Setting Umum**: Identitas sekolah, template pesan WA dinamis, mode gelap/terang, backup/restore JSON.
- **Hybrid Mode**: Jika `firebase-config.js` belum diisi, aplikasi otomatis berjalan dalam **Mode Demo Lokal (`localStorage`)**. Setelah diisi, otomatis memakai **Firebase Auth & Cloud Firestore**.

## Cara Deploy (Firebase -> GitHub -> Vercel)

### 1. Setup Firebase
1. Buka [Firebase Console](https://console.firebase.google.com/) dan buat project baru.
2. Aktifkan **Authentication -> Email/Password**, buat 1 akun admin di tab **Users**, lalu salin **User UID**-nya.
3. Aktifkan **Firestore Database** (mode *Production*).
4. Buat koleksi `admins`, buat dokumen dengan **Document ID = User UID admin** tadi, tambahkan field `role` (string) = `admin`.
5. Buka tab **Rules**, salin seluruh isi file `firestore.rules`, lalu klik **Publish**.
6. Buka **Project Settings -> Your apps (Web)**, salin `firebaseConfig` ke file `firebase-config.js`.

### 2. Upload ke GitHub
```bash
git init
git add .
git commit -m "Initial commit E-SPP 3D"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/e-spp-app.git
git push -u origin main
```

### 3. Publish di Vercel
1. Login ke [Vercel](https://vercel.com/) dengan akun GitHub.
2. Klik **Add New -> Project**, pilih repositori `e-spp-app`.
3. *Framework Preset*: **Other**, klik **Deploy**.
4. Daftarkan domain Vercel (misal `e-spp-app.vercel.app`) di **Firebase Console -> Authentication -> Settings -> Authorized domains**.
