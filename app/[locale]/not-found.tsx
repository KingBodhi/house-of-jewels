import Link from 'next/link';
import { CrestMark } from '@/components/icons/crest-mark';

export default function LocaleNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
      <CrestMark className="h-32 w-28 text-amethyst/50" />
      <p className="mt-6 font-sans text-xs uppercase tracking-[0.35em] text-amethyst">404</p>
      <h1 className="font-display mt-3 max-w-2xl text-4xl text-peacock-teal md:text-5xl">
        This piece is not on the bench.
      </h1>
      <p className="mt-4 max-w-xl text-ink/70">
        The page you were looking for is either still being made or has moved.
      </p>
      <div className="mt-10 flex gap-3">
        <Link
          href="/en"
          className="rounded-full bg-peacock-teal px-6 py-3 text-sm text-ivory hover:bg-peacock-cobalt"
        >
          House of Jewels
        </Link>
        <Link
          href="/hi"
          className="rounded-full border border-peacock-teal px-6 py-3 text-sm text-peacock-teal hover:bg-peacock-teal hover:text-ivory"
        >
          रत्न सदन
        </Link>
      </div>
    </main>
  );
}
