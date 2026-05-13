import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function CarePromise({ locale, dict }: Props) {
  return (
    <section className="bg-ivory py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-3xl text-peacock-teal md:text-4xl">{dict.care.title}</h2>
        <p className="mt-4 text-ink/75">{dict.care.body}</p>
        <Link
          href={`/${locale}/care`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-amethyst hover:underline"
        >
          {dict.care.cta} →
        </Link>
      </div>
    </section>
  );
}
