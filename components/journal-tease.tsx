import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function JournalTease({ locale, dict }: Props) {
  const { eyebrow, title, sub, entries, cta } = dict.journal_tease;
  return (
    <section className="bg-ivory py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-amethyst">{eyebrow}</p>
          <h2 className="font-display mt-3 text-4xl text-peacock-teal md:text-5xl">{title}</h2>
          <p className="mt-3 text-ink/70">{sub}</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/${locale}/journal/${entry.slug}`}
              className="group block"
            >
              <div className="aspect-[3/4] rounded-sm bg-gradient-to-b from-peacock-teal via-peacock-cobalt to-amethyst transition group-hover:shadow-lg" />
              <div className="mt-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-amethyst">
                  {entry.tenet}
                </p>
                <h3 className="font-display mt-1 text-2xl leading-snug text-peacock-teal group-hover:text-amethyst">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm text-ink/70">{entry.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href={`/${locale}/journal`}
            className="inline-flex items-center gap-2 text-sm font-medium text-peacock-teal hover:text-amethyst"
          >
            {cta} →
          </Link>
        </div>
      </div>
    </section>
  );
}
