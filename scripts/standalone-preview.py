"""Build a navigable single-file preview (real stock media URLs remain remote)."""
from pathlib import Path
import json,re,base64,mimetypes
root=Path(__file__).resolve().parents[1]; preview=root/'preview'
css=(preview/'style.css').read_text(); js=(preview/'preview.js').read_text(); core=(preview/'motion-bundle.js').read_text(); pages={}
for f in sorted(preview.glob('*/**/index.html')):
    key=f.parent.relative_to(preview).as_posix()
    if key.split('/')[0] not in ['en','am','om']:continue
    html=f.read_text()
    html=re.sub(r'<link rel="stylesheet"[^>]*>',lambda _: '<style>'+css+'</style>',html)
    html=re.sub(r'<script src="[^\"]+"></script>',lambda _:'<script>'+js+'</script>',html)
    def image(m):
        raw=m.group(1); p=(f.parent/raw).resolve()
        if p.is_file() and p.suffix.lower() in ['.png','.jpg','.jpeg','.webp','.svg']:
            return 'src="data:'+str(mimetypes.guess_type(p)[0])+';base64,'+base64.b64encode(p.read_bytes()).decode()+'"'
        return m.group(0)
    html=re.sub(r'src="([^"<>]+/(?:images|media)/[^"<>]+)"',image,html)
    bridge=r'''<script>(()=>{const virtual=new URL('https://preview.invalid/'+ROUTE+'/index.html');document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;const raw=a.getAttribute('href');if(raw.startsWith('#'))return;let u;try{u=new URL(raw,virtual)}catch{return}if(u.hostname!=='preview.invalid')return;const key=u.pathname.replace(/^\//,'').replace(/\/index\.html$/,'');if(!/^(en|am|om)(\/|$)/.test(key))return;e.preventDefault();parent.postMessage({type:'meridian-route',route:key,anchor:u.hash},'*')});parent.postMessage({type:'meridian-ready',route:ROUTE},'*');})()</script>'''.replace('ROUTE',json.dumps(key))
    html=html.replace('</body>',bridge+'</body>'); pages[key]=html
assert len(pages)==51,len(pages)
outer=r'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Meridian Law - Motion Edition V3</title><style>CSS_REPLACE
html,body{margin:0;width:100%;height:100%;background:#0b1018;overflow:hidden}iframe{width:100%;height:100%;display:block;border:0;background:#0b1018;transform-origin:center center;transition:transform .58s cubic-bezier(.22,1,.36,1),opacity .58s;backface-visibility:hidden}iframe.exit{transform:scale(.92) translateY(14px);opacity:.6}iframe.enter{transform:scale(1.055) translateY(16px);opacity:.5}noscript{color:white} @media(prefers-reduced-motion:reduce){iframe{transform:none!important;opacity:1!important;transition:none!important}}</style></head><body><noscript>This interactive preview requires JavaScript.</noscript><iframe id="site" title="Meridian Law Studio website preview" allow="autoplay; fullscreen"></iframe><script type="application/json" id="routes">PAGES_REPLACE</script><script>CORE_REPLACE</script><script>
(()=>{const pages=JSON.parse(document.getElementById('routes').textContent),site=document.getElementById('site'),motion=window.MeridianMotion;let current='',wanted='',anchor='',busy=false,readyResolve=null;function routeFromHash(){let loc;try{loc=decodeURIComponent(location.hash.slice(1))}catch{loc='en'}const parts=loc.split('#');wanted=Object.hasOwn(pages,parts[0])?parts[0]:'en';anchor=parts[1]||'';void render()}
function jump(){if(anchor)try{site.contentDocument?.getElementById(anchor)?.scrollIntoView()}catch{}}
function load(key){return new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);readyResolve=null;resolve()};const timer=setTimeout(finish,1600);readyResolve=route=>{if(route===key)finish()};site.srcdoc=pages[key];document.documentElement.lang=key.split('/')[0]})}
async function render(){if(busy)return;if(current===wanted){jump();return}busy=true;const key=wanted;try{if(!current||motion.reduced()){await load(key);current=key;jump()}else{site.classList.add('exit');const curtain=motion.createCurtain('Meridian');await curtain.cover();site.classList.remove('exit');site.classList.add('enter');await load(key);current=key;jump();requestAnimationFrame(()=>requestAnimationFrame(()=>site.classList.remove('enter')));await curtain.reveal()}}finally{busy=false;if(current!==wanted)void render()}}
addEventListener('message',e=>{if(e.source!==site.contentWindow)return;if(e.data?.type==='meridian-ready'){readyResolve?.(e.data.route);return}if(e.data?.type!=='meridian-route'||!Object.hasOwn(pages,e.data.route))return;const h='#'+e.data.route+(e.data.anchor||'');if(location.hash===h)routeFromHash();else location.hash=h});addEventListener('hashchange',routeFromHash);routeFromHash();})();
</script></body></html>'''
outer=outer.replace('CSS_REPLACE',css).replace('CORE_REPLACE',core).replace('PAGES_REPLACE',json.dumps(pages,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
output=root/'Meridian-Law-Motion-V3-Preview.html';output.write_text(outer,encoding='utf-8');print(f'{len(pages)} routes, {output.stat().st_size:,} bytes: {output}')
