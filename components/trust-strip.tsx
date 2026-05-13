type Props = { items: string[] };

export function TrustStrip({ items }: Props) {
  return (
    <section className="border-y border-gold-leaf/30 bg-ivory">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-3 px-6 py-5 text-sm text-ink/75 md:flex md:items-center md:justify-between md:gap-x-10">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="text-gold-leaf" aria-hidden>✦</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
