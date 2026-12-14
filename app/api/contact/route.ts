import {NextResponse} from 'next/server';
import {demo,siteUrl} from '@/lib/config';
import {validateContact} from '@/lib/validate';
export const runtime='nodejs';
const MAX_BYTES=10000;
const hits=new Map<string,{count:number,expires:number}>();
function limited(key:string){const now=Date.now();for(const [k,v] of hits)if(v.expires<=now)hits.delete(k);if(hits.size>=5000&&!hits.has(key))return true;const current=hits.get(key);if(current&&current.count>=5)return true;hits.set(key,{count:(current?.count??0)+1,expires:current?.expires??now+60000});return false;}
function response(status:number,code:string){return NextResponse.json({ok:false,code},{status,headers:{'Cache-Control':'no-store'}})}
export async function POST(req:Request){
 if(demo||!process.env.CONTACT_WEBHOOK_URL)return response(503,'unconfigured');
 const origin=req.headers.get('origin');if(origin&&origin!==new URL(siteUrl).origin)return response(403,'origin');
 if(!req.headers.get('content-type')?.includes('application/json'))return response(415,'content-type');
 // Best effort single-instance rate limit. Use a trusted reverse proxy / persistent rate limiter in production.
 const ip=req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';if(limited(ip))return response(429,'rate-limit');
 if(Number(req.headers.get('content-length')||0)>MAX_BYTES)return response(413,'too-large');
 try{
  const reader=req.body?.getReader();if(!reader)return response(400,'invalid');let size=0;const chunks:Uint8Array[]=[];
  while(true){const {value,done}=await reader.read();if(done)break;if(value){size+=value.byteLength;if(size>MAX_BYTES){await reader.cancel();return response(413,'too-large')}chunks.push(value)}}
  const data=validateContact(JSON.parse(Buffer.concat(chunks).toString('utf8')));if(!data)return response(400,'invalid');
  const endpoint=new URL(process.env.CONTACT_WEBHOOK_URL);if(endpoint.protocol!=='https:')return response(503,'unconfigured');
  const token=process.env.CONTACT_WEBHOOK_TOKEN;const upstream=await fetch(endpoint,{method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000),headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify({...data,receivedAt:new Date().toISOString()})});
  if(!upstream.ok)return response(502,'delivery-failed');
  return NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});
 }catch{return response(502,'delivery-failed')}
}
