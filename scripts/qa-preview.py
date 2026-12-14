"""Offline Playwright visual QA: renders the snapshot with inlined CSS/assets."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,mimetypes
root=Path(__file__).resolve().parents[1]; preview=root/'preview';out=root/'docs'/'screenshots';out.mkdir(exist_ok=True,parents=True)
css=(preview/'style.css').read_text();js=(preview/'preview.js').read_text(); issues=[];checks=0

def html(f):
 s=f.read_text();s=re.sub(r'<link rel="stylesheet"[^>]+>','<style>'+css+'</style>',s);s=re.sub(r'<script src="[^"]+"></script>','',s)
 def img(m):
  src=m.group(1);p=(f.parent/src).resolve();return 'src="data:'+str(mimetypes.guess_type(p)[0])+';base64,'+base64.b64encode(p.read_bytes()).decode()+'"' if p.is_file() else m.group(0)
 return re.sub(r'src="([^"<>]+/images/[^"<>]+)"',img,s)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':900},device_scale_factor=1, reduced_motion='reduce')
 page.route('https://**/*',lambda route:route.abort())
 def load(f):
  page.set_content(html(f),wait_until='load');page.add_script_tag(content=js);page.evaluate('document.fonts.ready');page.evaluate("window.scrollTo({top:0,left:0,behavior:'instant'})")
 for lang in ['en','am','om']:
  for width in [1440,768,390,320]:
   page.set_viewport_size({'width':width,'height':900 if width>700 else 844})
   for f in [preview/lang/'index.html',preview/lang/'contact/index.html',preview/lang/'practice/corporate-commercial/index.html',preview/lang/'profile/index.html']:
    load(f);checks+=1;extra=page.evaluate('document.documentElement.scrollWidth-innerWidth')
    if extra>1:issues.append(f'{lang} {width} {f.parent.name}: overflow {extra}px')
    if page.locator('h1').count()!=1:issues.append(f'{f}: h1 count')
    if f.parent.name==lang and width in [1440,390]:page.screenshot(path=str(out/f'home-{lang}-{width}.png'),full_page=False,animations='disabled')
    if lang=='en' and width==1440 and f.parent.name==lang:page.screenshot(path=str(out/'home-en-full.png'),full_page=True,animations='disabled')
    if lang=='en' and width==1440 and f.parent.name=='contact':page.screenshot(path=str(out/'contact-en-1440.png'),full_page=True,animations='disabled')
   if lang=='en' and width==390:
    load(preview/'en/index.html');page.locator('.mobile-toggle').click();assert page.locator('.mobile-nav').is_visible();page.keyboard.press('Escape');assert page.locator('.mobile-nav').count()==0
    page.locator('.language-button').click();assert page.locator('.language-popover a[lang=am]').get_attribute('href').endswith('/am/index.html')
   if lang=='en' and width==1440:
    load(preview/'en/index.html');page.locator('.practice-row').nth(2).hover();assert 'active' in page.locator('.practice-slide').nth(2).get_attribute('class').split()
    load(preview/'en/contact/index.html');page.locator('input[name=name]').fill('Preview Test');page.locator('input[name=email]').fill('test@example.com');page.locator('select[name=service]').select_option('other');page.locator('textarea[name=message]').fill('This is a non-confidential test enquiry.');page.locator('input[name=consent]').check();page.locator('button[type=submit]').click();assert 'does not send' in page.locator('.form-status').text_content();page.locator('.faq-list summary').first.click();assert page.locator('.faq-list details').first.get_attribute('open') is not None
 browser.close()
print(f'Checked {checks} page/viewport combinations. Static preview interaction checks passed.')
print('\n'.join(issues) if issues else 'No horizontal overflow or H1 count issues.')
if issues:raise SystemExit(1)
