import Link from 'next/link';
import type { Dictionary, Locale } from '@/app/[locale]/dictionaries';

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function StorySection({ locale, dict }: Props) {
  return (
    <section className="bg-peacock-cobalt text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-5 md:py-32">
        <div className="md:col-span-2">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold-leaf">
            {dict.story.eyebrow}
          </p>
          <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
            {dict.story.title}
          </h2>
        </div>
        <div className="md:col-span-3 md:pl-8">
          <p className="text-lg leading-relaxed text-ivory/85">{dict.story.body}</p>
          <Link
            href={`/${locale}/story`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold-leaf hover:underline"
          >
            {dict.story.cta} →
          </Link>
        </div>
      </div>
    </section>
  );
}
