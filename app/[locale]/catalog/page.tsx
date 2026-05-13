import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function CatalogIndex({ params }: PageProps<'/[locale]/catalog'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect('/en/collections/rings');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title={dict.nav.catalog ?? 'Trade Catalog'}
      body="कैटलॉग जल्द उपलब्ध होगा। पार्टनर लॉगिन करके पूर्ण ट्रेड मूल्य देखें।"
      cta={{ label: dict.nav.partner_login ?? 'Login', href: `/${locale}/trade/login` }}
    />
  );
}
