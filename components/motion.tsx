'use client';
import {useEffect,useRef} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {createCurtain,mountMotion,reduced} from '@/lib/motion-runtime';
import {staticPaths} from '@/lib/routes';

type Curtain=ReturnType<typeof createCurtain>;
export function Motion(){
 const pathname=usePathname();const router=useRouter();const seen=useRef<string|null>(null);const curtain=useRef<Curtain|null>(null);const busy=useRef(false);const fallback=useRef<number|undefined>(undefined);
 // Re-run route-scoped effects on committed navigation; persistent layout owns the curtain.
 useEffect(()=>{
  const first=seen.current===null;seen.current=pathname;let cancelled=false,gsapDispose:(()=>void)|undefined;
  if(fallback.current!==undefined){clearTimeout(fallback.current);fallback.current=undefined}
  const root=document.documentElement;root.classList.remove('route-exit');
  if(curtain.current){const current=curtain.current;root.style.setProperty('--route-origin',`${scrollY}px`);root.classList.add('route-moving','route-enter');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.remove('route-enter');void current.reveal().then(()=>{if(curtain.current===current)curtain.current=null;busy.current=false;root.classList.remove('route-moving')})}))}
  const dispose=mountMotion({intro:true,enterDelay:first?0:220});
  // Actual GSAP scroll-scrubbed details. Native choreography above remains usable if the optional chunk fails.
  if(!reduced())void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
   if(cancelled||reduced())return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
   mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1001px)',()=>{
    const ctx=gsap.context(()=>{
     gsap.utils.toArray<HTMLElement>('.intro-mark svg').forEach(el=>gsap.fromTo(el,{rotation:-10,scale:.92},{rotation:13,scale:1.08,ease:'none',scrollTrigger:{trigger:el.closest('.intro-section')!,start:'top bottom',end:'bottom top',scrub:1.05}}));
     gsap.utils.toArray<HTMLElement>('.insight-art .photo-frame').forEach(el=>gsap.fromTo(el,{scale:1.12,yPercent:-2},{scale:1.12,yPercent:2,ease:'none',scrollTrigger:{trigger:el.parentElement!,start:'top bottom',end:'bottom top',scrub:1.1}}));
     gsap.utils.toArray<HTMLElement>('.contact-deco svg').forEach(el=>gsap.fromTo(el,{rotation:-8,xPercent:4},{rotation:9,xPercent:-4,ease:'none',scrollTrigger:{trigger:el.closest('.contact-banner')!,start:'top bottom',end:'bottom top',scrub:1.1}}));
    });return()=>ctx.revert();
   });gsapDispose=()=>mm.revert();void document.fonts.ready.then(()=>{if(!cancelled)ScrollTrigger.refresh()});
  }).catch(()=>{});
  return()=>{cancelled=true;dispose();gsapDispose?.()};
 },[pathname]);
 // Intercept only ordinary same-site route links. Hash links, downloads, new tabs,
 // browser history, external links and reduced-motion navigation retain native semantics.
 useEffect(()=>{
  const root=document.documentElement;
  const click=(e:MouseEvent)=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reduced())return;const a=(e.target as Element|null)?.closest<HTMLAnchorElement>('a[href]');if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;let dest:URL;try{dest=new URL(a.href,location.href)}catch{return}if(dest.origin!==location.origin||dest.pathname===location.pathname||dest.hash||dest.search)return;const pieces=dest.pathname.split('/').filter(Boolean);if(!['en','am','om'].includes(pieces[0])||pieces.length>1&&!staticPaths.includes(pieces.slice(1).join('/')))return;e.preventDefault();e.stopPropagation();if(busy.current)return;busy.current=true;root.style.setProperty('--route-origin',`${scrollY}px`);root.classList.add('route-moving','route-exit');const c=createCurtain();curtain.current=c;void c.cover().then(()=>{router.push(dest.pathname);fallback.current=window.setTimeout(()=>{if(busy.current)location.assign(dest.href)},4500)});};
  document.addEventListener('click',click,true);return()=>{document.removeEventListener('click',click,true);if(fallback.current!==undefined)clearTimeout(fallback.current);curtain.current?.destroy();curtain.current=null;busy.current=false;root.classList.remove('route-moving','route-enter','route-exit')};
 },[router]);return null;
}
