import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, modeForLocale, type Locale } from '../dictionaries';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default async function JournalIndex({ params }: PageProps<'/[locale]/journal'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const mode = modeForLocale(locale as Locale);
  const j = dict.journal_tease;

  return (
    <>
      <SiteHeader locale={locale as Locale} dict={dict} mode={mode} />
      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-amethyst">{j.eyebrow}</p>
          <h1 className="font-display mt-3 text-5xl text-peacock-teal md:text-6xl">{j.title}</h1>
          <p className="mt-4 max-w-2xl text-ink/70">{j.sub}</p>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {j.entries.map((entry) => (
              <Link
                key={entry.slug}
                href={`/${locale}/journal/${entry.slug}`}
                className="group block"
              >
                <div className="aspect-[3/2] rounded-sm bg-gradient-to-br from-peacock-teal via-peacock-cobalt to-amethyst transition group-hover:shadow-lg" />
                <div className="mt-5">
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-amethyst">
                    {entry.tenet}
                  </p>
                  <h2 className="font-display mt-1 text-3xl text-peacock-teal group-hover:text-amethyst">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-ink/70">{entry.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
