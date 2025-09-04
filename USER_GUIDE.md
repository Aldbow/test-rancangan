# Panduan Penggunaan Aplikasi

Panduan lengkap untuk menggunakan Sistem Penilaian Kinerja Penyedia.

## 🎯 Gambaran Umum

Aplikasi ini dirancang untuk membantu Pejabat Pembuat Komitmen (PPK) dalam menilai kinerja penyedia barang/jasa berdasarkan paket pekerjaan yang mereka kelola.

## 🔐 Login ke Sistem

### Langkah Login

1. **Akses Aplikasi**
   - Buka browser dan akses URL aplikasi
   - Anda akan melihat halaman login PPK

2. **Masukkan Kredensial**
   - **Nama Lengkap**: Masukkan nama lengkap sesuai data di sistem
   - **NIP**: Masukkan Nomor Induk Pegawai Anda
   - Klik tombol "Masuk"

3. **Validasi**
   - Sistem akan memvalidasi data Anda dengan database
   - Jika berhasil, Anda akan diarahkan ke dashboard
   - Jika gagal, periksa kembali nama lengkap dan NIP

### Troubleshooting Login

**Error: "Data PPK tidak ditemukan"**
- Pastikan nama lengkap dan NIP sesuai dengan data di Google Sheets
- Periksa penulisan nama (huruf besar/kecil, spasi)
- Hubungi administrator untuk memastikan data Anda sudah terdaftar

## 📊 Dashboard PPK

### Fitur Dashboard

1. **Header**
   - Menampilkan nama aplikasi
   - Tombol "Keluar" untuk logout

2. **Welcome Section**
   - Pesan selamat datang dengan nama PPK
   - Informasi satuan kerja

3. **Statistik**
   - **Total Paket**: Jumlah total paket yang Anda kelola
   - **Sudah Dinilai**: Jumlah paket yang sudah selesai dinilai
   - **Belum Dinilai**: Jumlah paket yang masih perlu dinilai

4. **Tabel Paket Pekerjaan**
   - Daftar semua paket yang Anda kelola
   - Kolom: Nama Paket, Nama Penyedia, Status Penilaian, Aksi

### Navigasi Dashboard

- **Refresh Data**: Reload halaman untuk memperbarui data terbaru
- **Logout**: Klik tombol "Keluar" di header untuk keluar dari sistem

## 📝 Melakukan Penilaian

### Langkah-langkah Penilaian

1. **Pilih Paket**
   - Di dashboard, cari paket yang ingin dinilai
   - Pastikan status "Belum Dinilai"
   - Klik tombol "Beri Penilaian"

2. **Review Informasi Paket**
   - Periksa detail paket: nama paket, penyedia, satker
   - Pastikan informasi sudah benar sebelum melanjutkan

3. **Isi Form Penilaian**
   
   **Kriteria Penilaian:**
   
   - **Skor Kualitas (Bobot 30%)**
     - Rentang: 0-100
     - Penilaian terhadap kualitas hasil pekerjaan
     - Pertimbangkan: spesifikasi teknis, standar kualitas, hasil akhir
   
   - **Skor Biaya (Bobot 25%)**
     - Rentang: 0-100
     - Penilaian terhadap efisiensi penggunaan biaya
     - Pertimbangkan: value for money, efisiensi anggaran
   
   - **Skor Waktu (Bobot 25%)**
     - Rentang: 0-100
     - Penilaian terhadap ketepatan waktu penyelesaian
     - Pertimbangkan: jadwal pelaksanaan, ketepatan deadline
   
   - **Skor Layanan (Bobot 20%)**
     - Rentang: 0-100
     - Penilaian terhadap kualitas layanan dan komunikasi
     - Pertimbangkan: responsivitas, komunikasi, profesionalisme

4. **Preview Hasil**
   - Sistem akan menampilkan preview nilai akhir
   - Kategori kinerja otomatis dihitung
   - Periksa hasil sebelum menyimpan

5. **Tambah Catatan (Opsional)**
   - Isi kolom "Catatan PPK" jika diperlukan
   - Berikan komentar atau penjelasan tambahan

6. **Simpan Penilaian**
   - Klik tombol "Simpan Penilaian"
   - Tunggu konfirmasi berhasil
   - Anda akan diarahkan kembali ke dashboard

### Sistem Scoring

**Perhitungan Nilai Akhir:**
```
Nilai Akhir = (Kualitas × 30%) + (Biaya × 25%) + (Waktu × 25%) + (Layanan × 20%)
```

**Kategori Kinerja:**
- **Sangat Baik**: 90-100
- **Baik**: 80-89
- **Cukup**: 70-79
- **Kurang**: 60-69
- **Sangat Kurang**: 0-59

### Validasi Input

- Semua skor harus diisi (tidak boleh kosong)
- Rentang skor: 0-100
- Skor tidak boleh bernilai 0
- Catatan PPK bersifat opsional

## ⚠️ Aturan dan Batasan

### Aturan Penilaian

1. **Satu Kali Penilaian**
   - Setiap paket hanya bisa dinilai satu kali
   - Setelah disimpan, penilaian tidak bisa diubah
   - Pastikan data sudah benar sebelum menyimpan

2. **Akses Terbatas**
   - PPK hanya bisa menilai paket yang ditugaskan kepadanya
   - Tidak bisa mengakses paket PPK lain

3. **Validasi Data**
   - Sistem memvalidasi kepemilikan paket
   - Hanya paket dengan status "Belum Dinilai" yang bisa dinilai

### Batasan Sistem

- **Session Timeout**: 8 jam (otomatis logout)
- **Data Sync**: Real-time dengan Google Sheets
- **Browser Support**: Chrome, Firefox, Safari, Edge (versi terbaru)

## 🔧 Tips Penggunaan

### Best Practices

1. **Persiapan Penilaian**
   - Kumpulkan semua dokumen terkait paket
   - Review hasil pekerjaan penyedia
   - Konsultasi dengan tim teknis jika diperlukan

2. **Objektivitas Penilaian**
   - Gunakan kriteria yang konsisten
   - Dokumentasikan alasan penilaian di catatan
   - Hindari bias personal

3. **Keamanan Data**
   - Selalu logout setelah selesai
   - Jangan tinggalkan aplikasi terbuka di komputer publik
   - Gunakan koneksi internet yang aman

### Keyboard Shortcuts

- **Tab**: Navigasi antar field form
- **Enter**: Submit form (pada tombol aktif)
- **Esc**: Cancel/kembali (pada beberapa dialog)

## 📱 Akses Mobile

Aplikasi responsive dan dapat diakses melalui:
- **Smartphone**: Android/iOS browser
- **Tablet**: Semua platform
- **Desktop**: Semua browser modern

### Tips Mobile

- Gunakan mode landscape untuk form penilaian
- Pastikan koneksi internet stabil
- Zoom in jika teks terlalu kecil

## 🆘 Troubleshooting

### Masalah Umum

1. **Tidak Bisa Login**
   - Periksa nama lengkap dan NIP
   - Pastikan data sudah terdaftar di sistem
   - Clear browser cache dan cookies

2. **Data Tidak Muncul**
   - Refresh halaman (F5)
   - Periksa koneksi internet
   - Logout dan login kembali

3. **Error Saat Menyimpan**
   - Periksa semua field sudah diisi
   - Pastikan skor dalam rentang 0-100
   - Coba lagi setelah beberapa saat

4. **Session Expired**
   - Login kembali ke sistem
   - Data yang belum disimpan akan hilang

### Kontak Support

Jika mengalami masalah teknis:
- **Email**: support@domain.com
- **Telepon**: (021) 1234-5678
- **Jam Operasional**: Senin-Jumat, 08:00-17:00 WIB

## 📋 FAQ

**Q: Bisakah saya mengubah penilaian yang sudah disimpan?**
A: Tidak, penilaian yang sudah disimpan tidak bisa diubah. Pastikan data sudah benar sebelum menyimpan.

**Q: Mengapa paket saya tidak muncul di dashboard?**
A: Pastikan paket sudah diassign ke NIP Anda di database. Hubungi administrator jika diperlukan.

**Q: Berapa lama session login bertahan?**
A: Session berlaku selama 8 jam. Setelah itu Anda perlu login kembali.

**Q: Bisakah saya mengakses aplikasi dari HP?**
A: Ya, aplikasi responsive dan bisa diakses dari perangkat mobile.

**Q: Bagaimana jika koneksi internet terputus saat mengisi form?**
A: Data yang belum disimpan akan hilang. Pastikan koneksi stabil dan simpan sesegera mungkin.
