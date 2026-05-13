import type { MetadataRoute } from 'next';

const BASE_PATHS = [
  '',
  '/collections/rings',
  '/collections/bitcoin-pendant',
  '/journal',
  '/journal/peacock-as-motif',
  '/journal/rainbow-sapphires',
  '/journal/recycled-gold',
  '/tenets',
  '/tenets/pride',
  '/tenets/plumage',
  '/tenets/watchfulness',
  '/tenets/monsoon',
  '/tenets/dawn',
  '/tenets/resonance',
  '/tenets/keeping',
  '/story',
  '/care',
];

const EN_ONLY = ['/cart', '/shipping'];
const HI_ONLY = ['/catalog', '/catalog/rings', '/catalog/bitcoin-pendant', '/partner', '/trade/login', '/verify', '/zoom'];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://house-of-jewels.vercel.app';
  const now = new Date();

  const en = BASE_PATHS.concat(EN_ONLY).map((p) => ({
    url: `${base}/en${p}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.7,
  }));

  const hi = BASE_PATHS.concat(HI_ONLY).map((p) => ({
    url: `${base}/hi${p}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.7,
  }));

  return [...en, ...hi];
}
