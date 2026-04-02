import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { password } = await request.json();

  if (password === process.env.STUDIO_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set('lumina_sns_session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'パスワードが違います' }, { status: 401 });
}
