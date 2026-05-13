import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';
import { modeForLocale } from '@/app/[locale]/dictionaries';
import { CrestMark } from './icons/crest-mark';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

type Props = {
  locale: Locale;
  dict: Dictionary;
  title: string;
  body?: string;
  eyebrow?: string;
  cta?: { label: string; href: string };
};

export function StubPage({ locale, dict, title, body, eyebrow, cta }: Props) {
  const mode = modeForLocale(locale);
  return (
    <>
      <SiteHeader locale={locale} dict={dict} mode={mode} />
      <main className="flex flex-1 flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
        <CrestMark className="h-32 w-28 text-amethyst/50" />
        <p className="mt-6 font-sans text-xs uppercase tracking-[0.35em] text-amethyst">
          {eyebrow ?? dict.page_stub.tag}
        </p>
        <h1 className="font-display mt-3 max-w-2xl text-4xl text-peacock-teal md:text-5xl">{title}</h1>
        {body && <p className="mt-4 max-w-xl text-ink/70">{body}</p>}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {cta && (
            <Link
              href={cta.href}
              className="rounded-full bg-peacock-teal px-6 py-3 text-sm text-ivory hover:bg-peacock-cobalt"
            >
              {cta.label}
            </Link>
          )}
          <Link
            href={`/${locale}`}
            className="rounded-full border border-peacock-teal px-6 py-3 text-sm text-peacock-teal hover:bg-peacock-teal hover:text-ivory"
          >
            {dict.page_stub.back}
          </Link>
        </div>
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
