import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Ambil token dari cookie
  const token = request.cookies.get('access_token')?.value;
  const role = request.cookies.get('role')?.value?.toString().toUpperCase();
  const { pathname } = request.nextUrl;

  // 1. Jika user mencoba akses /admin atau /user tapi TIDAK ada token
  if ((pathname.startsWith('/admin') || pathname.startsWith('/user')) && !token) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // 1.b Jika ada token tapi role tidak sesuai dengan route, redirect ke halaman yang sesuai
  if (pathname.startsWith('/admin')) {
    // butuh role === ADMIN
    if (!role) return NextResponse.redirect(new URL('/sign-in', request.url));
    if (role !== 'ADMIN') {
      // jika dia user biasa, arahkan ke user dashboard
      if (role === 'USER') return NextResponse.redirect(new URL('/user/dashboard', request.url));
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  }

  if (pathname.startsWith('/user')) {
    // butuh role === USER
    if (!role) return NextResponse.redirect(new URL('/sign-in', request.url));
    if (role !== 'USER') {
      if (role === 'ADMIN') return NextResponse.redirect(new URL('/admin/dashboard', request.url));
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  }

  // 2. Jika user SUDAH login tapi mencoba akses halaman login lagi
  if (pathname === '/sign-in' && token) {
    // Opsional: Kamu bisa arahkan ke dashboard masing-masing jika mau
    // return NextResponse.redirect(new URL('/user/dashboard', request.url));
  }

  return NextResponse.next();
}

// Tentukan rute mana saja yang harus dilewati middleware ini
export const config = {
  matcher: [
    '/admin/:path*', 
    '/user/:path*',
  ],
};