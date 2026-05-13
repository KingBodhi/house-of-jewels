import Link from 'next/link';
import type { Dictionary } from '@/app/[locale]/dictionaries';
import { NewsletterForm } from './newsletter-form';

type Props = {
  dict: Dictionary;
  mode: 'b2b' | 'b2c';
};

export function SiteFooter({ dict, mode }: Props) {
  const columns = Object.entries(dict.footer.columns);
  return (
    <footer className="bg-ink text-ivory/70">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-display text-2xl text-ivory">{dict.brand}</div>
            {mode === 'b2c' && dict.footer.parent_credit && (
              <p className="mt-3 text-xs text-ivory/45">{dict.footer.parent_credit}</p>
            )}
            {mode === 'b2c' && dict.footer.newsletter_label && (
              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.3em] text-gold-leaf">
                  {dict.footer.newsletter_label}
                </div>
                <NewsletterForm dict={dict} />
              </div>
            )}
            {mode === 'b2b' && dict.footer.whatsapp_label && (
              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.3em] text-gold-leaf">
                  {dict.footer.whatsapp_label}
                </div>
                <Link
                  href="https://wa.me/"
                  className="mt-3 inline-block rounded-sm border border-gold-leaf px-4 py-2 text-gold-leaf hover:bg-gold-leaf hover:text-ink"
                >
                  {dict.footer.partner_cta ?? 'Apply'}
                </Link>
              </div>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:col-span-8 md:grid-cols-4">
            {columns.map(([key, col]) => (
              <div key={key}>
                <div className="text-xs uppercase tracking-[0.3em] text-gold-leaf">{col.title}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <Link href={link.href} className="text-ivory/70 hover:text-ivory">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/40 md:flex-row md:items-center">
          <span>{dict.footer.copyright}</span>
          <span className="font-display tracking-wider">{dict.brand}</span>
        </div>
      </div>
    </footer>
  );
}
