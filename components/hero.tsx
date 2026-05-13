import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';
import { EyeOfFeatherPattern } from './icons/eye-of-feather';
import { CrestMark } from './icons/crest-mark';

type Props = {
  locale: Locale;
  dict: Dictionary;
  mode: 'b2b' | 'b2c';
};

export function Hero({ locale, dict, mode }: Props) {
  return (
    <section className="relative overflow-hidden bg-peacock-teal text-ivory">
      <EyeOfFeatherPattern
        className="pointer-events-none absolute inset-0 h-full w-full text-gold-leaf"
        style={{ opacity: 0.08 }}
      />
      <CrestMark className="pointer-events-none absolute -right-32 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 text-gold-leaf/30 md:block" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
        <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold-leaf">
          {dict.hero.eyebrow}
        </p>
        <h1 className="font-display mt-6 max-w-3xl text-5xl leading-[1.05] md:text-7xl">
          {dict.hero.headline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">{dict.hero.sub}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href={mode === 'b2c' ? `/${locale}/collections/rings` : `/${locale}/catalog`}
            className="rounded-full bg-gold-leaf px-7 py-3 font-medium text-ink hover:bg-gold-leaf/90"
          >
            {dict.hero.cta_primary}
          </Link>
          <Link
            href={mode === 'b2c' ? `/${locale}/story` : `/${locale}/partner`}
            className="rounded-full border border-ivory/40 px-7 py-3 text-ivory hover:border-ivory hover:bg-ivory/5"
          >
            {dict.hero.cta_secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
