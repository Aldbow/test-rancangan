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

export async function GET(request: NextRequest) {
  try {
    const session = getSessionFromCookie(request);
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please login first.' },
        { status: 401 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    const paketList = await sheetsService.getPaketsByPPK(session.user.NIP);

    return NextResponse.json({
      success: true,
      data: paketList
    });
  } catch (error) {
    console.error('Get paket error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan sistem. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
