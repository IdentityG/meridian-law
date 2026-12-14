import sources from '@/content/media.json';
import installed from './media-local.json';
export type PhotoKey=keyof typeof sources.photos;
export type FilmKey=keyof typeof sources.films;
const local=installed as {photos:Partial<Record<PhotoKey,{large:string;small:string}>>;films:Partial<Record<FilmKey,string>>};
export const practicePhotos:PhotoKey[]=['corporate','disputes','employment','property','intellectual','private'];
export const insightPhotos:PhotoKey[]=['contracts','consultation','business'];
export function photoFor(key:PhotoKey){const s=sources.photos[key],p=local.photos[key];const base=`https://images.pexels.com/photos/${s.id}/pexels-photo-${s.id}.jpeg`;return {...s,large:p?.large||`${base}?auto=compress&cs=tinysrgb&w=1600`,small:p?.small||`${base}?auto=compress&cs=tinysrgb&w=720`,local:!!p};}
export function filmFor(key:FilmKey){const s=sources.films[key];return {...s,src:local.films[key]||'',download:`https://www.pexels.com/download/video/${s.id}/`};}
