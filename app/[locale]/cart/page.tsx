import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function CartPage({ params }: PageProps<'/[locale]/cart'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'hi') redirect('/hi');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title="Your bag is empty."
      body="Pieces leave the bench in small numbers. Browse the current collection while there is still something to choose from."
      cta={{ label: dict.collections.rings.cta, href: `/${locale}/collections/rings` }}
    />
  );
}
