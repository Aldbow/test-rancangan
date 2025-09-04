# Panduan Modifikasi Data

Panduan lengkap untuk mengelola dan memodifikasi data di Google Sheets yang digunakan sebagai database aplikasi.

## 📋 Gambaran Umum

Aplikasi menggunakan Google Sheets sebagai database dengan 4 sheet utama. Setiap perubahan data di Google Sheets akan langsung mempengaruhi aplikasi.

## ⚠️ Peringatan Penting

- **Backup Data**: Selalu backup spreadsheet sebelum melakukan perubahan besar
- **Format Konsisten**: Jaga konsistensi format data untuk menghindari error
- **Testing**: Test perubahan di environment development terlebih dahulu
- **Koordinasi**: Koordinasikan dengan tim sebelum mengubah struktur data

## 📊 Sheet 1: Data_PPK

### Struktur Data
```
A: NIP (Text, Primary Key)
B: Nama_Lengkap (Text)
C: Kode_Satker (Text)
D: Nama_Satker (Text)
E: Jabatan (Text)
```

### Menambah PPK Baru

1. **Buka Sheet Data_PPK**
2. **Tambah baris baru** di baris kosong pertama setelah data terakhir
3. **Isi data dengan format:**
   ```
   196501011990031001 | John Doe | 001 | Dinas Pekerjaan Umum | PPK
   ```

### Mengubah Data PPK

1. **Cari baris PPK** yang akan diubah
2. **Edit kolom yang diperlukan**
3. **Pastikan NIP tidak berubah** (digunakan sebagai primary key)

### Menghapus PPK

1. **Periksa dependensi** di sheet Data_Paket
2. **Hapus atau reassign** semua paket yang terkait dengan PPK
3. **Hapus baris PPK** dari sheet

### Validasi Data PPK

- **NIP**: Harus unik, format angka 18 digit
- **Nama_Lengkap**: Sesuai dengan yang akan digunakan untuk login
- **Kode_Satker**: Konsisten dengan data di sheet lain
- **Nama_Satker**: Nama lengkap satuan kerja
- **Jabatan**: Biasanya "PPK"

## 🏢 Sheet 2: Data_Penyedia

### Struktur Data
```
A: ID_Penyedia (Text, Primary Key)
B: Nama_Penyedia (Text)
C: NPWP (Text)
D: Jenis_Usaha (Text)
```

### Menambah Penyedia Baru

1. **Buka Sheet Data_Penyedia**
2. **Tambah baris baru**
3. **Isi data dengan format:**
   ```
   PV001 | PT. Konstruksi Jaya | 01.234.567.8-901.000 | Konstruksi
   ```

### Mengubah Data Penyedia

1. **Cari baris penyedia** yang akan diubah
2. **Edit kolom yang diperlukan**
3. **Update juga di Data_Paket** jika nama penyedia berubah

### Menghapus Penyedia

1. **Periksa dependensi** di sheet Data_Paket
2. **Hapus atau reassign** semua paket yang terkait
3. **Hapus baris penyedia**

### Validasi Data Penyedia

- **ID_Penyedia**: Harus unik, format PV001, PV002, dst.
- **Nama_Penyedia**: Nama resmi perusahaan
- **NPWP**: Format standar NPWP Indonesia
- **Jenis_Usaha**: Kategori bidang usaha

## 📦 Sheet 3: Data_Paket

### Struktur Data
```
A: ID_Paket (Text, Primary Key)
B: Nama_Paket (Text)
C: Kode_Satker (Text)
D: Nama_Satker (Text)
E: ID_Penyedia (Text, Foreign Key)
F: Nama_Penyedia (Text)
G: NIP_PPK (Text, Foreign Key)
H: Status_Penilaian (Text)
```

### Menambah Paket Baru

1. **Buka Sheet Data_Paket**
2. **Tambah baris baru**
3. **Isi data dengan format:**
   ```
   PKT001 | Pembangunan Jembatan | 001 | Dinas PU | PV001 | PT. Konstruksi Jaya | 196501011990031001 | Belum Dinilai
   ```

### Mengubah Assignment Paket

**Mengubah PPK:**
1. **Ubah kolom NIP_PPK** dengan NIP PPK yang baru
2. **Pastikan NIP ada** di sheet Data_PPK

**Mengubah Penyedia:**
1. **Ubah kolom ID_Penyedia** dan **Nama_Penyedia**
2. **Pastikan ID_Penyedia ada** di sheet Data_Penyedia

### Mengubah Status Penilaian

**Manual (tidak disarankan):**
- Ubah kolom Status_Penilaian menjadi "Sudah Dinilai" atau "Belum Dinilai"

**Otomatis (disarankan):**
- Status akan otomatis berubah saat PPK menyelesaikan penilaian

### Menghapus Paket

1. **Periksa apakah sudah ada penilaian** di sheet Hasil_Penilaian
2. **Hapus data penilaian** terlebih dahulu jika ada
3. **Hapus baris paket**

### Validasi Data Paket

- **ID_Paket**: Harus unik, format PKT001, PKT002, dst.
- **Kode_Satker**: Harus sesuai dengan Data_PPK
- **ID_Penyedia**: Harus ada di Data_Penyedia
- **NIP_PPK**: Harus ada di Data_PPK
- **Status_Penilaian**: "Belum Dinilai" atau "Sudah Dinilai"

## 📈 Sheet 4: Hasil_Penilaian

### Struktur Data
```
A: ID_Penilaian (Text, Primary Key)
B: ID_Paket (Text, Foreign Key)
C: Tanggal_Penilaian (Date)
D: Skor_Kualitas (Number)
E: Skor_Biaya (Number)
F: Skor_Waktu (Number)
G: Skor_Layanan (Number)
H: Nilai_Akhir (Number)
I: Kategori_Kinerja (Text)
J: Catatan_PPK (Text)
```

### ⚠️ Peringatan Khusus

**Sheet ini dikelola otomatis oleh aplikasi. Modifikasi manual tidak disarankan.**

### Melihat Data Penilaian

1. **Filter berdasarkan ID_Paket** untuk melihat penilaian spesifik
2. **Sort berdasarkan Tanggal_Penilaian** untuk urutan kronologis
3. **Filter berdasarkan Kategori_Kinerja** untuk analisis performa

### Menghapus Data Penilaian (Jika Diperlukan)

1. **Backup data** terlebih dahulu
2. **Ubah Status_Penilaian** di Data_Paket menjadi "Belum Dinilai"
3. **Hapus baris penilaian** yang terkait
4. **Test aplikasi** untuk memastikan tidak ada error

### Validasi Data Penilaian

- **ID_Paket**: Harus ada di Data_Paket
- **Tanggal_Penilaian**: Format YYYY-MM-DD
- **Skor_***: Rentang 0-100
- **Nilai_Akhir**: Hasil kalkulasi otomatis
- **Kategori_Kinerja**: Sesuai dengan rentang nilai

## 🔧 Tools dan Formula

### Formula Berguna

**Menghitung jumlah paket per PPK:**
```
=COUNTIF(Data_Paket!G:G, "196501011990031001")
```

**Menghitung rata-rata nilai penyedia:**
```
=AVERAGEIF(Data_Paket!E:E, "PV001", Hasil_Penilaian!H:H)
```

**Validasi data duplikat:**
```
=COUNTIF(A:A, A2) > 1
```

### Conditional Formatting

**Status Penilaian:**
- Hijau: "Sudah Dinilai"
- Kuning: "Belum Dinilai"

**Kategori Kinerja:**
- Hijau: "Sangat Baik", "Baik"
- Kuning: "Cukup"
- Merah: "Kurang", "Sangat Kurang"

## 📊 Data Import/Export

### Import Data dari CSV

1. **Siapkan file CSV** dengan struktur yang sesuai
2. **Buka Google Sheets**
3. **File > Import > Upload**
4. **Pilih "Replace data at selected cell"**
5. **Pastikan header sesuai**

### Export Data untuk Backup

1. **File > Download**
2. **Pilih format Excel (.xlsx)** untuk backup lengkap
3. **Simpan dengan nama** yang mencakup tanggal

## 🔍 Monitoring dan Audit

### Log Perubahan

Google Sheets otomatis menyimpan version history:
1. **File > Version history > See version history**
2. **Review perubahan** yang dilakukan
3. **Restore versi sebelumnya** jika diperlukan

### Data Integrity Check

**Checklist berkala:**
- [ ] Semua ID unik (tidak ada duplikat)
- [ ] Foreign key relationships valid
- [ ] Format data konsisten
- [ ] Tidak ada cell kosong di kolom wajib
- [ ] Status penilaian sesuai dengan data hasil

### Query untuk Validasi

**Cek paket tanpa PPK:**
```sql
SELECT * FROM Data_Paket WHERE NIP_PPK NOT IN (SELECT NIP FROM Data_PPK)
```

**Cek penilaian tanpa paket:**
```sql
SELECT * FROM Hasil_Penilaian WHERE ID_Paket NOT IN (SELECT ID_Paket FROM Data_Paket)
```

## 🚨 Troubleshooting

### Error "Data tidak ditemukan"

1. **Periksa ejaan** nama dan ID
2. **Pastikan tidak ada spasi** di awal/akhir
3. **Check case sensitivity**

### Error "Duplicate key"

1. **Cari data duplikat** menggunakan formula COUNTIF
2. **Ubah ID** yang duplikat
3. **Update referensi** di sheet lain

### Error "Invalid reference"

1. **Periksa foreign key** relationships
2. **Pastikan data parent** ada sebelum child
3. **Update referensi** yang rusak

## 📝 Best Practices

### Naming Convention

- **ID Format**: Konsisten (PKT001, PV001, dll.)
- **Nama**: Huruf kapital di awal kata
- **Tanggal**: Format YYYY-MM-DD

### Data Entry

1. **Double-check** sebelum save
2. **Gunakan data validation** untuk dropdown
3. **Protect range** untuk kolom kritis
4. **Regular backup** setiap minggu

### Collaboration

1. **Share dengan permission** yang tepat
2. **Gunakan comments** untuk komunikasi
3. **Notify changes** ke tim terkait
4. **Document major changes**

## 📞 Support

Untuk bantuan modifikasi data:
- **Admin Database**: admin@domain.com
- **Technical Support**: support@domain.com
- **Emergency**: (021) 1234-5678
