import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

// Types for our data structures
export interface PPKData {
  NIP: string;
  Nama_Lengkap: string;
  Kode_Satker: string;
  Nama_Satker: string;
  Jabatan: string;
}

export interface PenyediaData {
  ID_Penyedia: string;
  Nama_Penyedia: string;
  NPWP: string;
  Jenis_Usaha: string;
}

export interface PaketData {
  ID_Paket: string;
  Nama_Paket: string;
  Kode_Satker: string;
  Nama_Satker: string;
  ID_Penyedia: string;
  Nama_Penyedia: string;
  NIP_PPK: string;
  Status_Penilaian: string;
}

export interface HasilPenilaianData {
  ID_Penilaian: string;
  ID_Paket: string;
  Tanggal_Penilaian: string;
  Skor_Kualitas: number;
  Skor_Biaya: number;
  Skor_Waktu: number;
  Skor_Layanan: number;
  Nilai_Akhir: number;
  Kategori_Kinerja: string;
  Catatan_PPK: string;
}

class GoogleSheetsService {
  private doc: GoogleSpreadsheet;
  private serviceAccountAuth: JWT;

  constructor() {
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;

    if (!serviceAccountEmail || !privateKey || !spreadsheetId) {
      throw new Error('Missing required Google Sheets environment variables');
    }

    this.serviceAccountAuth = new JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    this.doc = new GoogleSpreadsheet(spreadsheetId, this.serviceAccountAuth);
  }

  async initialize() {
    await this.doc.loadInfo();
  }

  // PPK Data operations
  async validatePPK(namaLengkap: string, nip: string): Promise<PPKData | null> {
    await this.initialize();
    const sheet = this.doc.sheetsByTitle['Data_PPK'];
    const rows = await sheet.getRows();
    
    const ppkRow = rows.find(row => 
      row.get('Nama_Lengkap') === namaLengkap && row.get('NIP') === nip
    );

    if (!ppkRow) return null;

    return {
      NIP: ppkRow.get('NIP'),
      Nama_Lengkap: ppkRow.get('Nama_Lengkap'),
      Kode_Satker: ppkRow.get('Kode_Satker'),
      Nama_Satker: ppkRow.get('Nama_Satker'),
      Jabatan: ppkRow.get('Jabatan'),
    };
  }

  // Package Data operations
  async getPaketsByPPK(nipPPK: string): Promise<PaketData[]> {
    await this.initialize();
    const sheet = this.doc.sheetsByTitle['Data_Paket'];
    const rows = await sheet.getRows();
    
    const paketRows = rows.filter(row => row.get('NIP_PPK') === nipPPK);
    
    return paketRows.map(row => ({
      ID_Paket: row.get('ID_Paket'),
      Nama_Paket: row.get('Nama_Paket'),
      Kode_Satker: row.get('Kode_Satker'),
      Nama_Satker: row.get('Nama_Satker'),
      ID_Penyedia: row.get('ID_Penyedia'),
      Nama_Penyedia: row.get('Nama_Penyedia'),
      NIP_PPK: row.get('NIP_PPK'),
      Status_Penilaian: row.get('Status_Penilaian') || 'Belum Dinilai',
    }));
  }

  async getPaketById(idPaket: string): Promise<PaketData | null> {
    await this.initialize();
    const sheet = this.doc.sheetsByTitle['Data_Paket'];
    const rows = await sheet.getRows();
    
    const paketRow = rows.find(row => row.get('ID_Paket') === idPaket);
    
    if (!paketRow) return null;

    return {
      ID_Paket: paketRow.get('ID_Paket'),
      Nama_Paket: paketRow.get('Nama_Paket'),
      Kode_Satker: paketRow.get('Kode_Satker'),
      Nama_Satker: paketRow.get('Nama_Satker'),
      ID_Penyedia: paketRow.get('ID_Penyedia'),
      Nama_Penyedia: paketRow.get('Nama_Penyedia'),
      NIP_PPK: paketRow.get('NIP_PPK'),
      Status_Penilaian: paketRow.get('Status_Penilaian') || 'Belum Dinilai',
    };
  }

  async updatePaketStatus(idPaket: string, status: string): Promise<void> {
    await this.initialize();
    const sheet = this.doc.sheetsByTitle['Data_Paket'];
    const rows = await sheet.getRows();
    
    const paketRow = rows.find(row => row.get('ID_Paket') === idPaket);
    
    if (paketRow) {
      paketRow.set('Status_Penilaian', status);
      await paketRow.save();
    }
  }

  // Hasil Penilaian operations
  async addHasilPenilaian(data: Omit<HasilPenilaianData, 'ID_Penilaian'>): Promise<void> {
    await this.initialize();
    const sheet = this.doc.sheetsByTitle['Hasil_Penilaian'];
    
    // Generate unique ID for penilaian
    const timestamp = new Date().getTime();
    const idPenilaian = `PENILAIAN_${timestamp}`;
    
    await sheet.addRow({
      ID_Penilaian: idPenilaian,
      ID_Paket: data.ID_Paket,
      Tanggal_Penilaian: data.Tanggal_Penilaian,
      Skor_Kualitas: data.Skor_Kualitas,
      Skor_Biaya: data.Skor_Biaya,
      Skor_Waktu: data.Skor_Waktu,
      Skor_Layanan: data.Skor_Layanan,
      Nilai_Akhir: data.Nilai_Akhir,
      Kategori_Kinerja: data.Kategori_Kinerja,
      Catatan_PPK: data.Catatan_PPK,
    });
  }

  // Utility functions for scoring
  static calculateNilaiAkhir(skor: {
    kualitas: number;
    biaya: number;
    waktu: number;
    layanan: number;
  }): number {
    // Weighted average calculation
    const weights = {
      kualitas: 0.3,
      biaya: 0.25,
      waktu: 0.25,
      layanan: 0.2,
    };
    
    return (
      skor.kualitas * weights.kualitas +
      skor.biaya * weights.biaya +
      skor.waktu * weights.waktu +
      skor.layanan * weights.layanan
    );
  }

  static getKategoriKinerja(nilaiAkhir: number): string {
    if (nilaiAkhir >= 90) return 'Sangat Baik';
    if (nilaiAkhir >= 80) return 'Baik';
    if (nilaiAkhir >= 70) return 'Cukup';
    if (nilaiAkhir >= 60) return 'Kurang';
    return 'Sangat Kurang';
  }
}

export default GoogleSheetsService;
