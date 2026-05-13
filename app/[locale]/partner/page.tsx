import { notFound, redirect } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../dictionaries';
import { StubPage } from '@/components/page-stub';

export default async function PartnerApply({ params }: PageProps<'/[locale]/partner'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (locale === 'en') redirect('/en');
  const dict = await getDictionary(locale as Locale);
  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      title={dict.nav.become_partner ?? 'Become a stockist'}
      body="स्टॉकिस्ट आवेदन फॉर्म जल्द ही उपलब्ध होगा। तब तक WhatsApp पर संपर्क करें।"
      cta={{ label: dict.footer.whatsapp_label ?? 'WhatsApp', href: 'https://wa.me/' }}
    />
  );
}
