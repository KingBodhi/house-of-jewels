import { ImageResponse } from 'next/og';
import { hasLocale, brandForLocale, type Locale } from './dictionaries';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) {
    return new ImageResponse(<div>Not Found</div>, size);
  }
  const brand = brandForLocale(locale as Locale);
  const tagline =
    locale === 'hi'
      ? 'जयपुर अटेलियर · रत्न आभूषण'
      : 'Heritage cut for the modern hand.';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0F4C5C',
          color: '#F5EFE6',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 96px',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: '0.4em',
            color: '#C9A961',
            textTransform: 'uppercase',
            display: 'flex',
          }}
        >
          {locale === 'hi' ? 'JAIPUR ATELIER' : 'CRAFTED IN JAIPUR'}
        </div>
        <div
          style={{
            fontSize: 100,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            fontWeight: 500,
            display: 'flex',
            maxWidth: 900,
          }}
        >
          {brand}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div style={{ fontSize: 36, color: 'rgba(245,239,230,0.8)', display: 'flex', maxWidth: 780 }}>
            {tagline}
          </div>
          <div
            style={{
              fontSize: 18,
              color: '#C9A961',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              display: 'flex',
            }}
          >
            ✦
          </div>
        </div>
      </div>
    ),
    size,
  );
}
