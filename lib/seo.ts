import type { Metadata } from 'next';
import { demo, firm, locales, siteUrl, urlFor, type Locale } from './config';
import { copyFor } from './content';
import { articleSlugs, serviceSlugs } from './routes';
export function pageMetadata(locale: Locale, path = ''): Metadata {
  const c = copyFor(locale);
  const [section,slug] = path.split('/');
  let title = c.hero.lines.join(' '), description = c.hero.description;
  if (section === 'about') {title=c.nav.about;description=c.about.lead;}
  if (section === 'profile') {title=c.about.profileTitle;description=c.about.profileIntro;}
  if (section === 'practice') {const item=c.practice.services[serviceSlugs.indexOf(slug as typeof serviceSlugs[number])];title=item?.title ?? c.nav.practice;description=item?.short ?? c.practice.description;}
  if (section === 'approach') {title=c.nav.approach;description=c.approach.description;}
  if (section === 'insights') {const item=c.insights.articles[articleSlugs.indexOf(slug as typeof articleSlugs[number])];title=item?.title ?? c.nav.insights;description=item?.excerpt ?? c.insights.description;}
  if (section === 'contact') {title=c.nav.contact;description=c.contact.description;}
  if (section === 'privacy') {title=c.privacy.title;description=c.privacy.intro;}
  const canonical=siteUrl+urlFor(locale,path);
  return { metadataBase:new URL(siteUrl), title:`${title} | ${firm.name}`,description,
    alternates:{canonical,languages:{...Object.fromEntries(locales.map(l=>[l,siteUrl+urlFor(l,path)])),'x-default':siteUrl+urlFor('en',path)}},
    robots:{index:!demo,follow:!demo}, openGraph:{type:section==='insights'&&slug?'article':'website',title:`${title} | ${firm.name}`,description,url:canonical,siteName:firm.name,locale:locale==='en'?'en_ET':locale==='am'?'am_ET':'om_ET',images:[{url:'/images/social.webp',width:1200,height:630,alt:firm.name}]},
    twitter:{card:'summary_large_image',title:`${title} | ${firm.name}`,description,images:['/images/social.webp']}
  };
}
export function structuredData(locale:Locale) {
  return {'@context':'https://schema.org','@type':'LegalService','name':firm.name,'url':siteUrl+urlFor(locale),'description':copyFor(locale).hero.description,'image':siteUrl+'/images/social.webp',...(firm.email?{email:firm.email}:{}),...(firm.phone?{telephone:firm.phone}:{}),...(firm.address?{address:firm.address}:{})};
}
