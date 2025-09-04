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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = getSessionFromCookie(request);
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please login first.' },
        { status: 401 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    const paket = await sheetsService.getPaketById(params.id);

    if (!paket) {
      return NextResponse.json(
        { error: 'Paket tidak ditemukan' },
        { status: 404 }
      );
    }

    // Verify that this PPK owns this package
    if (paket.NIP_PPK !== session.user.NIP) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses ke paket ini' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      data: paket
    });
  } catch (error) {
    console.error('Get paket by ID error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
