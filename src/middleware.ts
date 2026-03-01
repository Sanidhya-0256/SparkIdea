import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('auth_token')?.value;
    const { pathname } = request.nextUrl;

    // Protected routes: dashboard, check, result, history, profile, explore, github, research
    const isProtectedRoute = pathname.startsWith('/dashboard') ||
        pathname.startsWith('/check') ||
        pathname.startsWith('/result') ||
        pathname.startsWith('/history') ||
        pathname.startsWith('/profile') ||
        pathname.startsWith('/explore') ||
        pathname.startsWith('/github') ||
        pathname.startsWith('/research');

    // Auth routes: login, signup
    const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/signup');

    if (isProtectedRoute && !token) {
        const url = new URL('/login', request.url);
        return NextResponse.redirect(url);
    }

    if (isAuthRoute && token) {
        const url = new URL('/dashboard', request.url);
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/check', '/result', '/history', '/profile', '/explore', '/github', '/research', '/login', '/signup'],
};
