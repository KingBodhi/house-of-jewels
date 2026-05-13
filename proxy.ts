import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['en', 'hi'] as const;
const DEFAULT_LOCALE = 'en';

const HOST_LOCALE: Record<string, (typeof LOCALES)[number]> = {
  'ratnasadan.in': 'hi',
  'www.ratnasadan.in': 'hi',
  'houseofjewels.com': 'en',
  'www.houseofjewels.com': 'en',
};

function pickLocale(request: NextRequest): (typeof LOCALES)[number] {
  const host = request.headers.get('host') ?? '';
  const hostLocale = HOST_LOCALE[host.toLowerCase()];
  if (hostLocale) return hostLocale;

  const accept = request.headers.get('accept-language') ?? '';
  if (/^hi\b|,\s*hi\b/i.test(accept)) return 'hi';
  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const locale = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\.).*)'],
};
