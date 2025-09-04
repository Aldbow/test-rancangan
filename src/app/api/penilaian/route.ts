import { NextRequest, NextResponse } from 'next/server';
import GoogleSheetsService from '@/lib/google-sheets';

function getSessionFromCookie(request: NextRequest) {
  const sessionCookie = request.cookies.get('ppk-session');
  if (!sessionCookie) return null;
  
  try {
    return JSON.parse(sessionCookie.value);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = getSessionFromCookie(request);
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please login first.' },
        { status: 401 }
      );
    }

    const {
      idPaket,
      skorKualitas,
      skorBiaya,
      skorWaktu,
      skorLayanan,
      catatanPPK
    } = await request.json();

    // Validate input
    if (!idPaket || skorKualitas === undefined || skorBiaya === undefined || 
        skorWaktu === undefined || skorLayanan === undefined) {
      return NextResponse.json(
        { error: 'Semua field penilaian harus diisi' },
        { status: 400 }
      );
    }

    // Validate score range (0-100)
    const scores = [skorKualitas, skorBiaya, skorWaktu, skorLayanan];
    if (scores.some(score => score < 0 || score > 100)) {
      return NextResponse.json(
        { error: 'Skor harus berada dalam rentang 0-100' },
        { status: 400 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    
    // Verify package exists and belongs to this PPK
    const paket = await sheetsService.getPaketById(idPaket);
    if (!paket) {
      return NextResponse.json(
        { error: 'Paket tidak ditemukan' },
        { status: 404 }
      );
    }

    if (paket.NIP_PPK !== session.user.NIP) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses ke paket ini' },
        { status: 403 }
      );
    }

    if (paket.Status_Penilaian === 'Sudah Dinilai') {
      return NextResponse.json(
        { error: 'Paket ini sudah pernah dinilai' },
        { status: 400 }
      );
    }

    // Calculate final score and category
    const nilaiAkhir = GoogleSheetsService.calculateNilaiAkhir({
      kualitas: skorKualitas,
      biaya: skorBiaya,
      waktu: skorWaktu,
      layanan: skorLayanan
    });

    const kategoriKinerja = GoogleSheetsService.getKategoriKinerja(nilaiAkhir);

    // Save evaluation result
    await sheetsService.addHasilPenilaian({
      ID_Paket: idPaket,
      Tanggal_Penilaian: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      Skor_Kualitas: skorKualitas,
      Skor_Biaya: skorBiaya,
      Skor_Waktu: skorWaktu,
      Skor_Layanan: skorLayanan,
      Nilai_Akhir: Math.round(nilaiAkhir * 100) / 100, // Round to 2 decimal places
      Kategori_Kinerja: kategoriKinerja,
      Catatan_PPK: catatanPPK || ''
    });

    // Update package status
    await sheetsService.updatePaketStatus(idPaket, 'Sudah Dinilai');

    return NextResponse.json({
      success: true,
      message: 'Penilaian berhasil disimpan',
      data: {
        nilaiAkhir: Math.round(nilaiAkhir * 100) / 100,
        kategoriKinerja
      }
    });

  } catch (error) {
    console.error('Submit penilaian error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
