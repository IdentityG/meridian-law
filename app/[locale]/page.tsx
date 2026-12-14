import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/config';
import { copyFor } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { Home } from '@/components/sections';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return pageMetadata(locale);}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Home locale={locale} c={copyFor(locale)}/>;}
