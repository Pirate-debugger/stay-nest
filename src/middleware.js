import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Protect /list-property and /dashboard
  if (pathname.startsWith('/list-property') || pathname.startsWith('/dashboard')) {
    if (!token) {
      // Redirect to home page with a query parameter to trigger AuthModal
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.search = '?auth=required';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Config to specify which paths the middleware should run on
export const config = {
  matcher: ['/list-property/:path*', '/dashboard/:path*'],
};
