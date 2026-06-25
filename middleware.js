import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, verifyToken } from '@/lib/auth';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protected routes
  const protectedRoutes = ['/dashboard', '/profile', '/checkout', '/orders'];
  const vendorRoutes = ['/vendor'];
  const adminRoutes = ['/admin'];

  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  const isVendorRoute = vendorRoutes.some((route) => pathname.startsWith(route));
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  if (isProtected || isVendorRoute || isAdminRoute) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value || null;

    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Role-based access control
    if (isVendorRoute && decoded.role !== 'VENDOR' && decoded.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', request.url));
    }

    if (isAdminRoute && decoded.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/profile/:path*',
    '/checkout/:path*',
    '/orders/:path*',
    '/vendor/:path*',
    '/admin/:path*',
  ],
};
