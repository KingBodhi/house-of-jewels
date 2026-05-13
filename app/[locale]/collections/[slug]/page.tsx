import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../../dictionaries';
import { StubPage } from '@/components/page-stub';

const VALID_SLUGS = ['rings', 'bitcoin-pendant'] as const;
type Slug = (typeof VALID_SLUGS)[number];

export async function generateStaticParams() {
  const locales: Locale[] = ['en', 'hi'];
  return locales.flatMap((locale) => VALID_SLUGS.map((slug) => ({ locale, slug })));
}

export default async function CollectionPage({ params }: PageProps<'/[locale]/collections/[slug]'>) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  if (!VALID_SLUGS.includes(slug as Slug)) notFound();

  const dict = await getDictionary(locale as Locale);
  const collection = slug === 'rings' ? dict.collections.rings : dict.collections.bitcoin_pendant;

  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      eyebrow={collection.tenets}
      title={collection.name}
      body={collection.tagline}
    />
  );
}
