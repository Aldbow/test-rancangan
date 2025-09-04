# Panduan Setup dan Instalasi

Panduan lengkap untuk menginstal dan mengkonfigurasi Sistem Penilaian Kinerja Penyedia.

## 📋 Prasyarat

Sebelum memulai, pastikan Anda memiliki:

- **Node.js** versi 18.0 atau lebih baru
- **npm** atau **yarn** package manager
- **Google Account** dengan akses ke Google Cloud Console
- **Google Spreadsheet** yang sudah disiapkan dengan struktur yang benar

## 🔧 Langkah 1: Clone Repository

```bash
git clone <repository-url>
cd supplier-performance-evaluation
```

## 📦 Langkah 2: Install Dependencies

```bash
npm install
# atau
yarn install
```

## 🔑 Langkah 3: Setup Google Sheets API

### 3.1 Buat Google Cloud Project

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Klik "New Project" dan beri nama project Anda
3. Pilih project yang baru dibuat

### 3.2 Enable Google Sheets API

1. Di Google Cloud Console, buka "APIs & Services" > "Library"
2. Cari "Google Sheets API"
3. Klik "Enable"

### 3.3 Buat Service Account

1. Buka "APIs & Services" > "Credentials"
2. Klik "Create Credentials" > "Service Account"
3. Isi nama service account (contoh: `sheets-service-account`)
4. Klik "Create and Continue"
5. Pilih role "Editor" atau "Owner"
6. Klik "Done"

### 3.4 Generate Service Account Key

1. Di halaman "Credentials", klik pada service account yang baru dibuat
2. Buka tab "Keys"
3. Klik "Add Key" > "Create New Key"
4. Pilih format "JSON"
5. Download file JSON (simpan dengan aman!)

### 3.5 Share Google Spreadsheet

1. Buka Google Spreadsheet yang akan digunakan
2. Klik tombol "Share"
3. Masukkan email service account (format: `nama@project-id.iam.gserviceaccount.com`)
4. Berikan akses "Editor"
5. Klik "Send"

## 📊 Langkah 4: Setup Google Spreadsheet

### 4.1 Buat Spreadsheet Baru

1. Buka [Google Sheets](https://sheets.google.com)
2. Buat spreadsheet baru
3. Rename menjadi "Database Penilaian Kinerja Penyedia"

### 4.2 Buat 4 Sheet dengan Struktur Berikut

#### Sheet 1: Data_PPK
```
A1: NIP
B1: Nama_Lengkap
C1: Kode_Satker
D1: Nama_Satker
E1: Jabatan
```

#### Sheet 2: Data_Penyedia
```
A1: ID_Penyedia
B1: Nama_Penyedia
C1: NPWP
D1: Jenis_Usaha
```

#### Sheet 3: Data_Paket
```
A1: ID_Paket
B1: Nama_Paket
C1: Kode_Satker
D1: Nama_Satker
E1: ID_Penyedia
F1: Nama_Penyedia
G1: NIP_PPK
H1: Status_Penilaian
```

#### Sheet 4: Hasil_Penilaian
```
A1: ID_Penilaian
B1: ID_Paket
C1: Tanggal_Penilaian
D1: Skor_Kualitas
E1: Skor_Biaya
F1: Skor_Waktu
G1: Skor_Layanan
H1: Nilai_Akhir
I1: Kategori_Kinerja
J1: Catatan_PPK
```

### 4.3 Isi Data Sample (Opsional)

Untuk testing, Anda bisa mengisi data sample:

**Data_PPK:**
```
196501011990031001 | John Doe | 001 | Dinas Pekerjaan Umum | PPK
196502021991032002 | Jane Smith | 002 | Dinas Kesehatan | PPK
```

**Data_Penyedia:**
```
PV001 | PT. Konstruksi Jaya | 01.234.567.8-901.000 | Konstruksi
PV002 | CV. Teknologi Maju | 01.234.567.8-902.000 | IT Services
```

**Data_Paket:**
```
PKT001 | Pembangunan Jembatan | 001 | Dinas Pekerjaan Umum | PV001 | PT. Konstruksi Jaya | 196501011990031001 | Belum Dinilai
PKT002 | Sistem Informasi | 002 | Dinas Kesehatan | PV002 | CV. Teknologi Maju | 196502021991032002 | Belum Dinilai
```

## 🔐 Langkah 5: Konfigurasi Environment Variables

### 5.1 Copy Environment Template

```bash
cp .env.example .env.local
```

### 5.2 Edit File .env.local

```bash
# Google Sheets API Configuration
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
GOOGLE_SPREADSHEET_ID=your-google-spreadsheet-id

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key
```

### 5.3 Cara Mendapatkan Values

**GOOGLE_SERVICE_ACCOUNT_EMAIL:**
- Dari file JSON yang didownload, ambil nilai `client_email`

**GOOGLE_PRIVATE_KEY:**
- Dari file JSON yang didownload, ambil nilai `private_key`
- Pastikan format tetap dengan `\n` untuk line breaks

**GOOGLE_SPREADSHEET_ID:**
- Dari URL Google Spreadsheet: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
- Ambil bagian `SPREADSHEET_ID`

**NEXTAUTH_SECRET:**
- Generate random string: `openssl rand -base64 32`

## 🚀 Langkah 6: Jalankan Aplikasi

### Development Mode

```bash
npm run dev
# atau
yarn dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
# atau
yarn build
yarn start
```

## ✅ Langkah 7: Verifikasi Setup

1. Buka `http://localhost:3000`
2. Coba login dengan data PPK yang ada di spreadsheet
3. Pastikan dashboard menampilkan data paket
4. Coba buat penilaian untuk memastikan data tersimpan ke spreadsheet

## 🔧 Troubleshooting

### Error: "Missing required Google Sheets environment variables"
- Pastikan semua environment variables sudah diisi dengan benar
- Restart aplikasi setelah mengubah .env.local

### Error: "The caller does not have permission"
- Pastikan service account sudah di-share ke spreadsheet
- Periksa role yang diberikan (minimal Editor)

### Error: "Unable to parse range"
- Pastikan nama sheet sesuai dengan yang didefinisikan di kode
- Periksa struktur header di setiap sheet

### Error: "Authentication failed"
- Periksa format GOOGLE_PRIVATE_KEY (harus ada \n untuk line breaks)
- Pastikan service account key masih valid

## 📝 Catatan Penting

1. **Keamanan**: Jangan commit file .env.local ke repository
2. **Backup**: Selalu backup Google Spreadsheet secara berkala
3. **Access Control**: Batasi akses ke service account key
4. **Monitoring**: Monitor penggunaan Google Sheets API quota

## 🆘 Bantuan Lebih Lanjut

Jika mengalami masalah:
1. Periksa console browser untuk error messages
2. Periksa logs aplikasi di terminal
3. Pastikan semua dependencies terinstall dengan benar
4. Periksa dokumentasi Google Sheets API untuk troubleshooting lanjutan
