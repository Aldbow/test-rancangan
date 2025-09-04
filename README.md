# Sistem Penilaian Kinerja Penyedia

Aplikasi web modern untuk penilaian kinerja penyedia barang/jasa yang digunakan oleh Pejabat Pembuat Komitmen (PPK). Aplikasi ini menggunakan Google Sheets sebagai database utama dan dibangun dengan Next.js, TypeScript, dan Tailwind CSS.

## 🚀 Fitur Utama

- **Autentikasi PPK**: Login menggunakan nama lengkap dan NIP
- **Dashboard Interaktif**: Menampilkan statistik dan daftar paket pekerjaan
- **Form Penilaian**: Evaluasi penyedia berdasarkan 4 kriteria dengan bobot berbeda
- **Kalkulasi Otomatis**: Perhitungan nilai akhir dan kategori kinerja secara otomatis
- **Responsive Design**: Antarmuka yang modern dan responsif
- **Real-time Updates**: Sinkronisasi data langsung dengan Google Sheets

## 🛠️ Teknologi yang Digunakan

- **Frontend**: Next.js 14 dengan TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui components
- **Database**: Google Sheets
- **API**: Google Sheets API dengan Service Account
- **Authentication**: Cookie-based session management

## 📋 Struktur Database (Google Sheets)

Aplikasi memerlukan Google Spreadsheet dengan 4 sheet:

### Sheet 1: Data_PPK
| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| A: NIP | Text | Nomor Induk Pegawai (Primary Key) |
| B: Nama_Lengkap | Text | Nama lengkap PPK |
| C: Kode_Satker | Text | Kode satuan kerja |
| D: Nama_Satker | Text | Nama satuan kerja |
| E: Jabatan | Text | Jabatan PPK |

### Sheet 2: Data_Penyedia
| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| A: ID_Penyedia | Text | ID unik penyedia (Primary Key) |
| B: Nama_Penyedia | Text | Nama perusahaan penyedia |
| C: NPWP | Text | Nomor NPWP |
| D: Jenis_Usaha | Text | Jenis bidang usaha |

### Sheet 3: Data_Paket
| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| A: ID_Paket | Text | ID unik paket (Primary Key) |
| B: Nama_Paket | Text | Nama paket pekerjaan |
| C: Kode_Satker | Text | Kode satuan kerja |
| D: Nama_Satker | Text | Nama satuan kerja |
| E: ID_Penyedia | Text | ID penyedia yang menangani |
| F: Nama_Penyedia | Text | Nama penyedia |
| G: NIP_PPK | Text | NIP PPK yang bertanggung jawab |
| H: Status_Penilaian | Text | Status ("Belum Dinilai"/"Sudah Dinilai") |

### Sheet 4: Hasil_Penilaian
| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| A: ID_Penilaian | Text | ID unik penilaian (Primary Key) |
| B: ID_Paket | Text | ID paket yang dinilai |
| C: Tanggal_Penilaian | Date | Tanggal penilaian |
| D: Skor_Kualitas | Number | Skor kualitas (0-100) |
| E: Skor_Biaya | Number | Skor biaya (0-100) |
| F: Skor_Waktu | Number | Skor waktu (0-100) |
| G: Skor_Layanan | Number | Skor layanan (0-100) |
| H: Nilai_Akhir | Number | Nilai akhir hasil kalkulasi |
| I: Kategori_Kinerja | Text | Kategori berdasarkan nilai akhir |
| J: Catatan_PPK | Text | Catatan tambahan dari PPK |

## 🎯 Sistem Penilaian

### Bobot Kriteria
- **Kualitas**: 30%
- **Biaya**: 25%
- **Waktu**: 25%
- **Layanan**: 20%

### Kategori Kinerja
- **Sangat Baik**: ≥ 90
- **Baik**: 80-89
- **Cukup**: 70-79
- **Kurang**: 60-69
- **Sangat Kurang**: < 60

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── paket/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   └── penilaian/route.ts
│   ├── dashboard/page.tsx
│   ├── penilaian/[id]/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/ui/
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── label.tsx
│   └── textarea.tsx
└── lib/
    ├── google-sheets.ts
    └── utils.ts
```

## 🔧 Setup dan Instalasi

Lihat file `SETUP.md` untuk panduan lengkap instalasi dan konfigurasi.

## 🚀 Deployment

Lihat file `DEPLOYMENT.md` untuk panduan deployment ke berbagai platform.

## 📖 Panduan Penggunaan

Lihat file `USER_GUIDE.md` untuk panduan lengkap penggunaan aplikasi.

## 🔧 Modifikasi Data

Lihat file `DATA_MODIFICATION.md` untuk panduan mengelola data di Google Sheets.

## 🤝 Kontribusi

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail lengkap.

## 📞 Support

Jika mengalami masalah atau memiliki pertanyaan, silakan buat issue di repository ini atau hubungi tim pengembang.
