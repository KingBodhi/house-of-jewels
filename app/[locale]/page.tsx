import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, modeForLocale, type Locale } from './dictionaries';
import { SiteHeader } from '@/components/site-header';
import { Hero } from '@/components/hero';
import { TrustStrip } from '@/components/trust-strip';
import { PressStrip } from '@/components/press-strip';
import { FeaturedCollections } from '@/components/featured-collections';
import { TenetTease } from '@/components/tenet-tease';
import { JournalTease } from '@/components/journal-tease';
import { StorySection } from '@/components/story-section';
import { CarePromise } from '@/components/care-promise';
import { SiteFooter } from '@/components/site-footer';

export default async function Landing({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);
  const mode = modeForLocale(locale as Locale);

  return (
    <>
      <SiteHeader locale={locale as Locale} dict={dict} mode={mode} />
      <main className="flex-1">
        <Hero locale={locale as Locale} dict={dict} mode={mode} />
        <TrustStrip items={dict.trust} />
        <FeaturedCollections locale={locale as Locale} dict={dict} mode={mode} />
        <TenetTease locale={locale as Locale} dict={dict} />
        <JournalTease locale={locale as Locale} dict={dict} />
        <StorySection locale={locale as Locale} dict={dict} />
        <PressStrip dict={dict} />
        <CarePromise locale={locale as Locale} dict={dict} />
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
