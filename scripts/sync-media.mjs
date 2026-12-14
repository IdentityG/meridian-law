/** Downloads original stock media on a network-enabled machine. Never silently uses fake footage. */
import {readFile,writeFile,mkdir,stat,rename,unlink} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const dir=resolve(root,'public/media');await mkdir(dir,{recursive:true});
const sources=JSON.parse(await readFile(resolve(root,'content/media.json'),'utf8'));
const file=resolve(root,'lib/media-local.json');
let local={photos:{},films:{}};try{local=JSON.parse(await readFile(file,'utf8'))}catch{}
const exists=async p=>{try{return (await stat(p)).size>1000}catch{return false}};
const hasFfmpeg=spawnSync('ffmpeg',['-version'],{stdio:'ignore'}).status===0;
const failures=[];
async function download(url,path,kind,headers={}){
 const res=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 MeridianMediaSetup/2.0',...headers},redirect:'follow',signal:AbortSignal.timeout(kind==='video'?120000:25000)});
 const type=res.headers.get('content-type')||'';if(!res.ok||!(type.startsWith(kind+'/')||type.includes('octet-stream')))throw Error(`${res.status} ${type}`);
 const b=Buffer.from(await res.arrayBuffer());if(b.length<1000||b.length>(kind==='video'?180:20)*1024*1024)throw Error('Unexpected download size');
 if(kind==='image'&&!(b[0]===0xff&&b[1]===0xd8||b.subarray(0,4).toString()==='RIFF'))throw Error('Expected JPEG/WebP');
 if(kind==='video'&&b.subarray(4,8).toString()!=='ftyp')throw Error('Expected MP4');
 await writeFile(path,b);
}
for(const [key,p] of Object.entries(sources.photos)){
 try{
  const result={};for(const [variant,w] of [['small',720],['large',1600]]){
   const filename=`${key}-${w}.jpg`,dest=resolve(dir,filename);
   if(!await exists(dest)){const manual=resolve(dir,key+'.source.jpg');if(await exists(manual)){if(!hasFfmpeg)throw Error('Install ffmpeg to resize manual photos');const result=spawnSync('ffmpeg',['-y','-i',manual,'-vf',`scale=${w}:-2:force_original_aspect_ratio=decrease`,'-frames:v','1','-q:v','3',dest],{stdio:'ignore'});if(result.status!==0)throw Error('Photo resize failed');}else{const u=`https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;await download(u,dest,'image');}}
   result[variant]='/media/'+filename;
  }local.photos[key]=result;console.log('Photo ready:',key);
 }catch(e){failures.push(`Photo ${key}: ${e.message}`);delete local.photos[key]}
}
for(const [key,f] of Object.entries(sources.films)){
 const filename=key+'.mp4',dest=resolve(dir,filename),raw=resolve(dir,key+'.download.mp4');
 try{
  if(!await exists(dest)){
   // A manually downloaded MP4 may also be placed at public/media/<key>.download.mp4.
   if(!await exists(raw)){
    let url=`https://www.pexels.com/download/video/${f.id}/`;
    if(process.env.PEXELS_API_KEY){const r=await fetch(`https://api.pexels.com/videos/videos/${f.id}`,{headers:{Authorization:process.env.PEXELS_API_KEY},signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Pexels API '+r.status);const j=await r.json();const options=j.video_files.filter(v=>v.file_type==='video/mp4'&&v.width>=640).sort((a,b)=>Math.abs(a.width-1280)-Math.abs(b.width-1280));if(!options.length)throw Error('No MP4 variant');url=options[0].link;}
    try{await download(url,raw,'video');}catch(first){if(process.env.PEXELS_API_KEY)throw first;const fps=key==='architecture'?['30','29']:['25'];let found=false;for(const rate of fps){try{await download(`https://videos.pexels.com/video-files/${f.id}/${f.id}-hd_1920_1080_${rate}fps.mp4`,raw,'video');found=true;break}catch{}}if(!found)throw first;}
   }
   if(!hasFfmpeg)throw Error('Install ffmpeg or place a verified optimized '+filename+' in public/media.');
   const temp=resolve(dir,key+'.tmp.mp4');const result=spawnSync('ffmpeg',['-y','-i',raw,'-t',key==='architecture'?'10':'12','-vf','scale=1280:-2:force_original_aspect_ratio=decrease','-an','-c:v','libx264','-preset','medium','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',temp],{stdio:'inherit'});if(result.status!==0)throw Error('ffmpeg encoding failed');await rename(temp,dest);await unlink(raw).catch(()=>{});
  }
  const head=(await readFile(dest)).subarray(4,8).toString();if(head!=='ftyp')throw Error('Invalid MP4 file');
  local.films[key]='/media/'+filename;console.log('Film ready:',key);
 }catch(e){failures.push(`Film ${key}: ${e.message}; source: ${f.page}`);delete local.films[key]}
}
await writeFile(file,JSON.stringify(local,null,2)+'\n');
console.log('Local manifest updated. Restart/rebuild Next.js.');if(failures.length){console.error(failures.join('\n'));console.error('Missing photos use the remote image URL; missing films link to their original stock source. See docs/MEDIA.md.');process.exitCode=1;}
