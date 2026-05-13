import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function ZoomPage({ params }: PageProps<'/[locale]/zoom'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect('/en');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title="ज़ूम शोरूम बुक करें"
      body="जयपुर अटेलियर से वर्चुअल कैटलॉग टूर। बुकिंग सिस्टम जल्द उपलब्ध होगा।"
      cta={{ label: dict.footer.whatsapp_label ?? 'WhatsApp', href: 'https://wa.me/' }}
    />
  );
}
