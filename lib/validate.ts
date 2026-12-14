import { serviceSlugs } from './routes.ts';
export type ContactPayload={name:string,email:string,phone:string,service:string,message:string,consent:true,locale:'en'|'am'|'om'};
export function validateContact(value:unknown):ContactPayload|null{
 if(!value||typeof value!=='object'||Array.isArray(value))return null;const d=value as Record<string,unknown>;
 const get=(k:string)=>typeof d[k]==='string'?(d[k] as string).trim():'';
 const name=get('name'),email=get('email'),phone=get('phone'),service=get('service'),message=get('message'),locale=get('locale');
 if(get('website')||d.consent!==true||name.length<2||name.length>100||email.length>254||!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||phone.length>40||message.length<10||message.length>1500||!['other',...serviceSlugs].includes(service)||!['en','am','om'].includes(locale))return null;
 return {name,email,phone,service,message,consent:true,locale:locale as ContactPayload['locale']};
}
