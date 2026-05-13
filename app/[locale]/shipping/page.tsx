import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function ShippingPage({ params }: PageProps<'/[locale]/shipping'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'hi') redirect('/hi');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title="Shipping & Returns"
      body="Free insured shipping on US orders over $500. International shipping calculated at checkout. 30-day returns on unworn pieces."
    />
  );
}
