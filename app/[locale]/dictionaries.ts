import 'server-only';

export type NavLink = { label: string; href: string };

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export type JournalEntry = {
  slug: string;
  title: string;
  tenet: string;
  excerpt: string;
};

export type TenetItem = {
  slug: string;
  name: string;
  blurb: string;
};

export type Dictionary = {
  brand: string;
  brand_latin?: string;
  brand_parent?: string;
  nav: {
    rings: string;
    bitcoin_pendant: string;
    story?: string;
    journal: string;
    tenets: string;
    account?: string;
    cart?: string;
    catalog?: string;
    partner_login?: string;
    become_partner?: string;
    menu: string;
    close: string;
  };
  locale_switch: {
    label: string;
    aria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    cta_primary: string;
    cta_secondary: string;
  };
  trust: string[];
  collections: {
    section_title: string;
    section_sub: string;
    rings: { name: string; tagline: string; tenets: string; cta: string; price_label?: string };
    bitcoin_pendant: { name: string; tagline: string; tenets: string; cta: string; price_label?: string };
  };
  journal_tease: {
    eyebrow: string;
    title: string;
    sub: string;
    entries: JournalEntry[];
    cta: string;
  };
  tenet_tease: {
    eyebrow: string;
    title: string;
    sub: string;
    tenets: TenetItem[];
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
  };
  press?: {
    label: string;
    logos: string[];
  };
  certifications?: {
    label: string;
    logos: string[];
  };
  care: {
    title: string;
    body: string;
    cta: string;
  };
  footer: {
    copyright: string;
    newsletter_label?: string;
    newsletter_placeholder?: string;
    newsletter_cta?: string;
    newsletter_success?: string;
    newsletter_error?: string;
    parent_credit?: string;
    whatsapp_label?: string;
    partner_cta?: string;
    columns: Record<string, FooterColumn>;
  };
  price_gate?: {
    locked_label: string;
    login_cta: string;
  };
  page_stub: {
    tag: string;
    back: string;
  };
  not_found: {
    title: string;
    body: string;
    cta: string;
  };
};

const dictionaries: Record<'en' | 'hi', () => Promise<Dictionary>> = {
  en: () => import('./dictionaries/en.json').then((m) => m.default as Dictionary),
  hi: () => import('./dictionaries/hi.json').then((m) => m.default as Dictionary),
};

export type Locale = keyof typeof dictionaries;

export const locales: Locale[] = ['en', 'hi'];

export const hasLocale = (locale: string): locale is Locale => locale in dictionaries;

export const getDictionary = async (locale: Locale): Promise<Dictionary> => dictionaries[locale]();

export const brandForLocale = (locale: Locale) =>
  locale === 'hi' ? 'Ratna Sadan' : 'House of Jewels';

export const modeForLocale = (locale: Locale): 'b2b' | 'b2c' =>
  locale === 'hi' ? 'b2b' : 'b2c';

export const otherLocale = (locale: Locale): Locale =>
  locale === 'en' ? 'hi' : 'en';
