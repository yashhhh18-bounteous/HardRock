import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const timestamp = new Date().toISOString();

  console.log(`[MIDDLEWARE] ${timestamp} | ${request.method} | ${pathname}`);

  // future auth guard goes here:

  return NextResponse.next();
}

export const config = {
  matcher: ["/home", "/events/:path*", "/dashboard"],
};

/*

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // get token from cookie (whatever your auth sets)
  const token = request.cookies.get('auth-token')?.value

  // define which routes need protection
  const protectedRoutes = ['/events', '/dashboard']
  const isProtected = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )

  // if protected and no token → redirect to login
  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // if already logged in and visiting /login → redirect to home
  if (pathname === '/login' && token) {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  return NextResponse.next()
}
  */
