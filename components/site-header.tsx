import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';
import { otherLocale } from '@/app/[locale]/dictionaries';
import { MobileNav } from './mobile-nav';

type Props = {
  locale: Locale;
  dict: Dictionary;
  mode: 'b2b' | 'b2c';
};

export function SiteHeader({ locale, dict, mode }: Props) {
  const other = otherLocale(locale);
  return (
    <header className="sticky top-0 z-30 border-b border-gold-leaf/30 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <Link href={`/${locale}`} className="font-display text-2xl tracking-tight text-peacock-teal">
          {dict.brand}
        </Link>

        <nav className="hidden items-center gap-7 text-sm tracking-wide text-ink md:flex">
          <Link href={`/${locale}/collections/rings`} className="hover:text-amethyst">{dict.nav.rings}</Link>
          <Link href={`/${locale}/collections/bitcoin-pendant`} className="hover:text-amethyst">{dict.nav.bitcoin_pendant}</Link>
          <Link href={`/${locale}/tenets`} className="hover:text-amethyst">{dict.nav.tenets}</Link>
          <Link href={`/${locale}/journal`} className="hover:text-amethyst">{dict.nav.journal}</Link>
          {mode === 'b2c' && dict.nav.story && (
            <Link href={`/${locale}/story`} className="hover:text-amethyst">{dict.nav.story}</Link>
          )}
          {mode === 'b2b' && dict.nav.catalog && (
            <Link href={`/${locale}/catalog`} className="hover:text-amethyst">{dict.nav.catalog}</Link>
          )}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <Link
            href={`/${other}`}
            aria-label={dict.locale_switch.aria}
            className="hidden text-peacock-cobalt underline-offset-4 hover:underline sm:inline"
          >
            {dict.locale_switch.label}
          </Link>
          {mode === 'b2c' ? (
            <Link
              href={`/${locale}/cart`}
              className="rounded-full bg-peacock-teal px-4 py-2 text-ivory hover:bg-peacock-cobalt"
            >
              {dict.nav.cart}
            </Link>
          ) : (
            <Link
              href={`/${locale}/trade/login`}
              className="rounded-full border border-peacock-teal px-4 py-2 text-peacock-teal hover:bg-peacock-teal hover:text-ivory"
            >
              {dict.nav.partner_login}
            </Link>
          )}
          <MobileNav locale={locale} dict={dict} mode={mode} />
        </div>
      </div>
    </header>
  );
}
