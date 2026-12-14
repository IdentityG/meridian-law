'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {urlFor,type Locale} from '@/lib/config';
import type {Copy} from '@/lib/content';
import {serviceSlugs} from '@/lib/routes';
import {practicePhotos} from '@/lib/media';
import {Photo} from './media';
export function PracticeIndex({locale,c}:{locale:Locale,c:Copy['practice']}){
 const [active,setActive]=useState(0);const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const list=ref.current;const handler=(e:Event)=>{const i=(e as CustomEvent<number>).detail;if(Number.isInteger(i)&&i>=0&&i<c.services.length)setActive(i)};list?.addEventListener('meridian-practice',handler);return()=>list?.removeEventListener('meridian-practice',handler)},[c.services.length]);
 return <div className="practice-grid"><figure className="practice-figure" aria-hidden="true"><div className="practice-art">{practicePhotos.map((p,i)=><div key={p} className={'practice-slide '+(i===active?'active':'')}><Photo name={p} sizes="(max-width: 900px) 100vw, 44vw"/><span className="practice-figure-number">0{i+1}</span></div>)}</div><figcaption><span>0{active+1} / 0{c.services.length}</span><span>{c.services[active].title}</span></figcaption></figure><div className="practice-list" ref={ref}>{c.services.map((s,i)=><Link className={'practice-row '+(i===active?'is-active':'')} key={serviceSlugs[i]} href={urlFor(locale,'practice/'+serviceSlugs[i])} onPointerEnter={()=>setActive(i)} onFocus={()=>setActive(i)}><span className="index-number">0{i+1}</span><div className="practice-mobile-photo"><Photo name={practicePhotos[i]}/></div><div><h3>{s.title}</h3><p>{s.short}</p></div><span className="row-arrow"><ArrowUpRight size={23} strokeWidth={1.5}/></span></Link>)}</div></div>
}
