import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';
import { EyeOfFeatherPattern } from './icons/eye-of-feather';

type Props = {
  locale: Locale;
  dict: Dictionary;
  mode: 'b2b' | 'b2c';
};

export function FeaturedCollections({ locale, dict, mode }: Props) {
  return (
    <section className="bg-ivory py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl text-peacock-teal md:text-5xl">
            {dict.collections.section_title}
          </h2>
          <p className="mt-3 text-ink/70">{dict.collections.section_sub}</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <ProductCard
            href={mode === 'b2c' ? `/${locale}/collections/rings` : `/${locale}/catalog/rings`}
            name={dict.collections.rings.name}
            tagline={dict.collections.rings.tagline}
            tenets={dict.collections.rings.tenets}
            cta={dict.collections.rings.cta}
            mode={mode}
            priceUsd={dict.collections.rings.price_label}
            tradeLocked={dict.price_gate?.locked_label}
            tone="teal"
          />
          <ProductCard
            href={
              mode === 'b2c'
                ? `/${locale}/collections/bitcoin-pendant`
                : `/${locale}/catalog/bitcoin-pendant`
            }
            name={dict.collections.bitcoin_pendant.name}
            tagline={dict.collections.bitcoin_pendant.tagline}
            tenets={dict.collections.bitcoin_pendant.tenets}
            cta={dict.collections.bitcoin_pendant.cta}
            mode={mode}
            priceUsd={dict.collections.bitcoin_pendant.price_label}
            tradeLocked={dict.price_gate?.locked_label}
            tone="amethyst"
          />
        </div>
      </div>
    </section>
  );
}

type CardProps = {
  href: string;
  name: string;
  tagline: string;
  tenets: string;
  cta: string;
  mode: 'b2b' | 'b2c';
  priceUsd?: string;
  tradeLocked?: string;
  tone: 'teal' | 'amethyst';
};

function ProductCard({
  href,
  name,
  tagline,
  tenets,
  cta,
  mode,
  priceUsd,
  tradeLocked,
  tone,
}: CardProps) {
  const toneClass =
    tone === 'amethyst'
      ? 'from-amethyst/90 via-peacock-cobalt to-peacock-teal text-gold-leaf'
      : 'from-peacock-teal via-peacock-cobalt to-amethyst/80 text-gold-leaf';

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-sm border border-gold-leaf/40 bg-ivory transition hover:border-gold-leaf hover:shadow-lg"
    >
      <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${toneClass}`}>
        <EyeOfFeatherPattern
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity: 0.18 }}
        />
        <div className="absolute bottom-3 left-4 font-display text-[10px] uppercase tracking-[0.3em] opacity-80">
          {tenets}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-peacock-teal">{name}</h3>
        <p className="mt-2 text-sm text-ink/70">{tagline}</p>
        <div className="mt-5 flex items-center justify-between">
          {mode === 'b2c' ? (
            <span className="font-medium text-ink">{priceUsd}</span>
          ) : (
            <span className="text-xs uppercase tracking-widest text-amethyst">{tradeLocked}</span>
          )}
          <span className="text-sm font-medium text-peacock-teal group-hover:text-amethyst">
            {cta} →
          </span>
        </div>
      </div>
    </Link>
  );
}
