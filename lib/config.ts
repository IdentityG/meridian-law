export const firm = {
  name: process.env.NEXT_PUBLIC_FIRM_NAME || 'Meridian Law Office',
  short: process.env.NEXT_PUBLIC_FIRM_SHORT || 'Meridian',
  email: process.env.NEXT_PUBLIC_FIRM_EMAIL || '',
  phone: process.env.NEXT_PUBLIC_FIRM_PHONE || '',
  address: process.env.NEXT_PUBLIC_FIRM_ADDRESS || '',
};
export const siteUrl = (process.env.SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const demo = process.env.DEMO_MODE !== 'false';
export const locales = ['en','am','om'] as const;
export type Locale = typeof locales[number];
export const isLocale = (s: string): s is Locale => locales.includes(s as Locale);
export const languageNames: Record<Locale,string> = {en:'English',am:'አማርኛ',om:'Afaan Oromoo'};
export const urlFor = (locale: Locale, path = '') => `/${locale}${path ? `/${path}` : ''}`;
