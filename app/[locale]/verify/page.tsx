import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function VerifyPage({ params }: PageProps<'/[locale]/verify'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect('/en');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title="BIS हॉलमार्क सत्यापित करें"
      body="अपनी अंगूठी या पेंडेंट का HUID दर्ज करके BIS Care ऐप से सत्यापन करें। सत्यापन प्रणाली जल्द लाइव होगी।"
    />
  );
}
