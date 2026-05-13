'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';

type Props = {
  locale: Locale;
  dict: Dictionary;
  mode: 'b2b' | 'b2c';
};

export function MobileNav({ locale, dict, mode }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = mode === 'b2c'
    ? [
        { href: `/${locale}/collections/rings`, label: dict.nav.rings },
        { href: `/${locale}/collections/bitcoin-pendant`, label: dict.nav.bitcoin_pendant },
        { href: `/${locale}/tenets`, label: dict.nav.tenets },
        { href: `/${locale}/journal`, label: dict.nav.journal },
        { href: `/${locale}/story`, label: dict.nav.story ?? '' },
        { href: `/${locale}/cart`, label: dict.nav.cart ?? '' },
      ]
    : [
        { href: `/${locale}/catalog`, label: dict.nav.catalog ?? '' },
        { href: `/${locale}/collections/rings`, label: dict.nav.rings },
        { href: `/${locale}/collections/bitcoin-pendant`, label: dict.nav.bitcoin_pendant },
        { href: `/${locale}/tenets`, label: dict.nav.tenets },
        { href: `/${locale}/journal`, label: dict.nav.journal },
        { href: `/${locale}/partner`, label: dict.nav.become_partner ?? '' },
        { href: `/${locale}/trade/login`, label: dict.nav.partner_login ?? '' },
      ];

  return (
    <>
      <button
        type="button"
        aria-label={dict.nav.menu}
        onClick={() => setOpen(true)}
        className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-peacock-teal md:hidden"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
        </svg>
      </button>

      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85%] flex-col bg-ivory shadow-2xl transition-transform md:hidden ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-gold-leaf/30 px-6 py-5">
          <span className="font-display text-xl text-peacock-teal">{dict.brand}</span>
          <button
            type="button"
            aria-label={dict.nav.close}
            onClick={() => setOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-peacock-teal"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col py-2">
          {links.filter((l) => l.label).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-gold-leaf/10 px-6 py-4 font-display text-2xl text-peacock-teal hover:bg-peacock-teal/5"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
