import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../../dictionaries';
import { StubPage } from '@/components/page-stub';

const VALID_SLUGS = ['rings', 'bitcoin-pendant'] as const;
type Slug = (typeof VALID_SLUGS)[number];

export default async function CatalogItem({ params }: PageProps<'/[locale]/catalog/[slug]'>) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect(`/en/collections/${slug}`);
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
      cta={{ label: dict.nav.partner_login ?? 'Login', href: `/${locale}/trade/login` }}
    />
  );
}
