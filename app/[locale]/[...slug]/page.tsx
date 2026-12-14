import {notFound} from 'next/navigation';
import {isLocale} from '@/lib/config';
import {copyFor} from '@/lib/content';
import {pageMetadata} from '@/lib/seo';
import {staticPaths,validPath} from '@/lib/routes';
import {InnerPage} from '@/components/pages';
export const dynamicParams=false;
export function generateStaticParams(){return staticPaths.map(path=>({slug:path.split('/')}));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string[]}>}){const {locale,slug}=await params;const path=slug.join('/');if(!isLocale(locale)||!validPath(path))notFound();return pageMetadata(locale,path);}
export default async function Page({params}:{params:Promise<{locale:string;slug:string[]}>}){const {locale,slug}=await params;const path=slug.join('/');if(!isLocale(locale)||!validPath(path))notFound();return <InnerPage locale={locale} c={copyFor(locale)} path={path}/>;}
