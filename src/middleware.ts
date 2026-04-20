import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/chat', '/profile'];
const publicRoutes = ['/', '/login', '/register', '/forgot-password', '/reset-password', '/verify-email', '/jobs', '/freelancers'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('session_token')?.value || request.cookies.get('token')?.value;
  const userRole = request.cookies.get('user_role')?.value;

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith(route));

  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/dashboard') && token) {
    if (userRole === 'freelancer' && pathname.startsWith('/dashboard/client')) {
      return NextResponse.redirect(new URL('/dashboard/freelancer', request.url));
    }
    if (userRole === 'client' && pathname.startsWith('/dashboard/freelancer')) {
      return NextResponse.redirect(new URL('/dashboard/client', request.url));
    }
    if ((userRole === 'admin' || userRole === 'super_admin') && !pathname.startsWith('/dashboard/admin')) {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url));
    }
  }

  if ((pathname === '/login' || pathname === '/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
