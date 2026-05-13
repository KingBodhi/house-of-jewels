import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { hasLocale, locales, brandForLocale, type Locale } from './dictionaries';
import '../globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const notoSerifDeva = Noto_Serif_Devanagari({
  variable: '--font-noto-serif-deva',
  subsets: ['devanagari'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const notoSansDeva = Noto_Sans_Devanagari({
  variable: '--font-noto-sans-deva',
  subsets: ['devanagari'],
  display: 'swap',
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const brand = brandForLocale(locale as Locale);
  const description =
    locale === 'hi'
      ? 'रत्न सदन — जयपुर अटेलियर। थोक एवं स्टॉकिस्ट।'
      : 'House of Jewels — heritage cut for the modern hand. Singular pieces in rainbow sapphire and recycled gold.';
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://house-of-jewels.vercel.app';
  return {
    metadataBase: new URL(base),
    title: { default: brand, template: `%s · ${brand}` },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        hi: '/hi',
      },
    },
    openGraph: {
      title: brand,
      description,
      siteName: brand,
      locale: locale === 'hi' ? 'hi_IN' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: brand,
      description,
    },
  };
}

function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://house-of-jewels.vercel.app';
  const brand = brandForLocale(locale);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand,
    alternateName: locale === 'hi' ? 'House of Jewels' : 'Ratna Sadan',
    url: `${base}/${locale}`,
    logo: `${base}/icon.svg`,
    description:
      locale === 'hi'
        ? 'जयपुर अटेलियर — थोक एवं स्टॉकिस्ट।'
        : 'Heritage cut for the modern hand. Crafted in the Jaipur atelier.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${inter.variable} ${notoSerifDeva.variable} ${notoSansDeva.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <OrganizationJsonLd locale={locale as Locale} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
