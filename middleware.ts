import { NextResponse } from 'next/server';

export function middleware(req: any) {
  const url = req.nextUrl.pathname;

  if (url.startsWith('/dashboard') || url.startsWith('/create')) {
    const token = req.cookies.get('sb-access-token');

    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}
