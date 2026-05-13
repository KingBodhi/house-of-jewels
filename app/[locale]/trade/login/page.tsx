import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function TradeLogin({ params }: PageProps<'/[locale]/trade/login'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect('/en');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title={dict.nav.partner_login ?? 'Partner login'}
      body="लॉगिन सिस्टम जल्द शुरू होगा। नए स्टॉकिस्ट कृपया आवेदन भेजें।"
      cta={{ label: dict.nav.become_partner ?? 'Apply', href: `/${locale}/partner` }}
    />
  );
}
