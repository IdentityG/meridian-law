import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/dm-sans';
import '@fontsource/noto-sans-ethiopic/400.css';
import '@fontsource/noto-sans-ethiopic/600.css';
import '../globals.css';
import { isLocale, locales, demo } from '@/lib/config';
import { copyFor } from '@/lib/content';
import { structuredData } from '@/lib/seo';
import { Header } from '@/components/header';
import { Footer } from '@/components/sections';
import { Motion } from '@/components/motion';
export function generateStaticParams(){return locales.map(locale=>({locale}));}
export const dynamicParams=false;
export default async function Layout({children,params}:{children:ReactNode,params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();const c=copyFor(locale);
 return <html lang={locale} className={locale==='am'?'lang-am':''}><body id="top"><a className="skip" href="#main">{c.nav.skip}</a><Header locale={locale} nav={c.nav}/><main id="main">{children}</main><Footer locale={locale} c={c}/><Motion/>{!demo&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData(locale)).replace(/</g,'\\u003c')}}/>}</body></html>;
}
