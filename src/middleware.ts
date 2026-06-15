import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    const role = token.role;

    // Direct to proper dashboard based on authorization roles
    if (path.startsWith('/farmer') && role !== 'FARMER') {
      return NextResponse.redirect(new URL('/buyer', req.url));
    }

    if (path.startsWith('/buyer') && role !== 'BUYER') {
      return NextResponse.redirect(new URL('/farmer', req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ['/farmer/:path*', '/buyer/:path*'],
};
