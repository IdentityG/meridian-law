import en from '@/content/en.json';
import am from '@/content/am.json';
import om from '@/content/om.json';
import type { Locale } from './config';
export type Copy = typeof en;
const translations: Record<Locale, Copy> = { en, am, om };
export const copyFor = (locale: Locale): Copy => translations[locale];
