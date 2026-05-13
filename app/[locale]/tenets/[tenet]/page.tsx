import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, modeForLocale, type Locale } from '../../dictionaries';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EyeOfFeather } from '@/components/icons/eye-of-feather';

export async function generateStaticParams() {
  const slugs = ['pride', 'plumage', 'watchfulness', 'monsoon', 'dawn', 'resonance', 'keeping'];
  const locales: Locale[] = ['en', 'hi'];
  return locales.flatMap((locale) => slugs.map((tenet) => ({ locale, tenet })));
}

export default async function TenetDetail({ params }: PageProps<'/[locale]/tenets/[tenet]'>) {
  const { locale, tenet: tenetSlug } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const mode = modeForLocale(locale as Locale);
  const tenet = dict.tenet_tease.tenets.find((t) => t.slug === tenetSlug);
  if (!tenet) notFound();

  return (
    <>
      <SiteHeader locale={locale as Locale} dict={dict} mode={mode} />
      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <EyeOfFeather className="mx-auto h-20 w-16 text-amethyst" />
          <p className="mt-6 font-sans text-xs uppercase tracking-[0.35em] text-amethyst">
            {dict.tenet_tease.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-5xl text-peacock-teal md:text-7xl">{tenet.name}</h1>
          <p className="mt-6 text-lg text-ink/75">{tenet.blurb}</p>
          <p className="mt-10 text-sm uppercase tracking-[0.3em] text-amethyst">
            {dict.page_stub.tag}
          </p>
        </section>
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
