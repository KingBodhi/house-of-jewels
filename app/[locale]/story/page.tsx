import { notFound } from 'next/navigation';
import { getDictionary, hasLocale, modeForLocale, type Locale } from '../dictionaries';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CrestMark } from '@/components/icons/crest-mark';

export default async function StoryPage({ params }: PageProps<'/[locale]/story'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const mode = modeForLocale(locale as Locale);

  return (
    <>
      <SiteHeader locale={locale as Locale} dict={dict} mode={mode} />
      <main className="flex-1 bg-ivory">
        <section className="mx-auto max-w-3xl px-6 py-24">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-amethyst">
            {dict.story.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-5xl text-peacock-teal md:text-6xl">
            {dict.story.title}
          </h1>
          <CrestMark className="mt-12 h-40 w-32 text-amethyst/40" />
          <p className="mt-12 text-lg leading-relaxed text-ink/80">{dict.story.body}</p>
          <p className="mt-8 text-sm uppercase tracking-[0.3em] text-amethyst">
            {dict.page_stub.tag} — {locale === 'hi' ? 'पूर्ण कहानी अंतिम रूप ले रही है' : 'Full story being finalised'}
          </p>
        </section>
      </main>
      <SiteFooter dict={dict} mode={mode} />
    </>
  );
}
