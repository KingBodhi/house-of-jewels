import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, type Locale } from '../../dictionaries';
import { StubPage } from '@/components/page-stub';

export async function generateStaticParams() {
  return [];
}

export default async function JournalEntry({ params }: PageProps<'/[locale]/journal/[slug]'>) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const entry = dict.journal_tease.entries.find((e) => e.slug === slug);

  return (
    <StubPage
      locale={locale as Locale}
      dict={dict}
      eyebrow={entry?.tenet ?? dict.journal_tease.eyebrow}
      title={entry?.title ?? dict.journal_tease.title}
      body={entry?.excerpt ?? dict.journal_tease.sub}
      cta={{ label: dict.journal_tease.cta, href: `/${locale}/journal` }}
    />
  );
}
