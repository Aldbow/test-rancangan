import { NextRequest, NextResponse } from 'next/server';
import GoogleSheetsService from '@/lib/google-sheets';

export async function POST(request: NextRequest) {
  try {
    const { namaLengkap, nip } = await request.json();

    if (!namaLengkap || !nip) {
      return NextResponse.json(
        { error: 'Nama lengkap dan NIP harus diisi' },
        { status: 400 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    const ppkData = await sheetsService.validatePPK(namaLengkap, nip);

    if (!ppkData) {
      return NextResponse.json(
        { error: 'Data PPK tidak ditemukan. Periksa kembali nama lengkap dan NIP Anda.' },
        { status: 401 }
      );
    }

    // Create session data
    const sessionData = {
      user: ppkData,
      timestamp: new Date().toISOString(),
    };

    const response = NextResponse.json({
      success: true,
      user: ppkData,
      message: 'Login berhasil'
    });

    // Set session cookie
    response.cookies.set('ppk-session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 8, // 8 hours
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
