import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';
import { EyeOfFeather } from './icons/eye-of-feather';

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function TenetTease({ locale, dict }: Props) {
  const { eyebrow, title, sub, tenets } = dict.tenet_tease;
  return (
    <section className="bg-peacock-teal py-20 text-ivory md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold-leaf">{eyebrow}</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">{title}</h2>
          <p className="mt-3 text-ivory/70">{sub}</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-sm bg-gold-leaf/20 sm:grid-cols-2 lg:grid-cols-4">
          {tenets.map((t) => (
            <Link
              key={t.slug}
              href={`/${locale}/tenets/${t.slug}`}
              className="group flex flex-col bg-peacock-teal p-6 transition hover:bg-peacock-cobalt"
            >
              <EyeOfFeather className="h-10 w-8 text-gold-leaf/70 group-hover:text-gold-leaf" />
              <h3 className="font-display mt-4 text-2xl text-ivory">{t.name}</h3>
              <p className="mt-2 text-sm text-ivory/65">{t.blurb}</p>
            </Link>
          ))}
          <Link
            href={`/${locale}/tenets`}
            className="group flex flex-col items-start justify-between bg-peacock-cobalt p-6 transition hover:bg-amethyst"
          >
            <EyeOfFeather className="h-10 w-8 text-gold-leaf" />
            <div>
              <h3 className="font-display text-2xl text-gold-leaf">
                {locale === 'hi' ? 'सभी सात' : 'All seven'} →
              </h3>
              <p className="mt-2 text-sm text-ivory/70">
                {locale === 'hi' ? 'पूरा मानचित्र देखें।' : 'See the full map.'}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
