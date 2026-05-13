import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function CarePage({ params }: PageProps<'/[locale]/care'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title={dict.care.title}
      body={dict.care.body}
    />
  );
}
