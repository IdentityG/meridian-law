import type { MetadataRoute } from 'next';
import {demo,locales,siteUrl,urlFor} from '@/lib/config';
import {staticPaths} from '@/lib/routes';
export default function sitemap(): MetadataRoute.Sitemap {if(demo)return []; return ['',...staticPaths].flatMap(path=>locales.map(locale=>({url:siteUrl+urlFor(locale,path),alternates:{languages:Object.fromEntries(locales.map(l=>[l,siteUrl+urlFor(l,path)]))}})));}
