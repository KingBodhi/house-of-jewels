import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, modeForLocale, type Locale } from '../dictionaries';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EyeOfFeather } from '@/components/icons/eye-of-feather';

export default async function TenetsIndex({ params }: PageProps<'/[locale]/tenets'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const mode = modeForLocale(locale as Locale);
  const t = dict.tenet_tease;

  return (
    <>
      <SiteHeader locale={locale as Locale} dict={dict} mode={mode} />
      <main className="flex-1 bg-peacock-teal text-ivory">
        <section className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold-leaf">{t.eyebrow}</p>
          <h1 className="font-display mt-3 text-5xl md:text-6xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-ivory/75">{t.sub}</p>

          <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-gold-leaf/20 sm:grid-cols-2 lg:grid-cols-3">
            {t.tenets.map((tenet) => (
              <Link
                key={tenet.slug}
                href={`/${locale}/tenets/${tenet.slug}`}
                className="group flex flex-col bg-peacock-teal p-8 transition hover:bg-peacock-cobalt"
              >
                <EyeOfFeather className="h-14 w-12 text-gold-leaf/70 group-hover:text-gold-leaf" />
                <h2 className="font-display mt-6 text-3xl text-ivory">{tenet.name}</h2>
                <p className="mt-3 text-sm text-ivory/70">{tenet.blurb}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
