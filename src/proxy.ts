import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export default async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-pathname', pathname);

    const clientName = pathname.startsWith('/installation')
        ? 'installation'
        : pathname.startsWith('/administrator')
          ? 'administrator'
          : 'site';
    requestHeaders.set('x-client-name', clientName);

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
