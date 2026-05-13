import type { Dictionary } from '@/app/[locale]/dictionaries';

type Props = { dict: Dictionary };

export function PressStrip({ dict }: Props) {
  const press = dict.press ?? dict.certifications;
  if (!press) return null;
  return (
    <section className="border-y border-gold-leaf/20 bg-ivory">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <p className="text-center font-sans text-xs uppercase tracking-[0.35em] text-ink/50">
          {press.label}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-base text-ink/40">
          {press.logos.map((logo, i) => (
            <span key={i} className="font-display tracking-wider">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
