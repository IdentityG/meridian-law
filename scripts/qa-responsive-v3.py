from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]; css=(root/'preview/style.css').read_text(); js=(root/'preview/preview.js').read_text();checks=0
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(reduced_motion='reduce');page.route('https://**/*',lambda r:r.abort())
 for lang in ['en','am','om']:
  for width in [1440,768,390,320]:
   page.set_viewport_size({'width':width,'height':900 if width>=768 else 844});html=(root/'preview'/lang/'index.html').read_text();html=re.sub(r'<link rel="stylesheet"[^>]+>',lambda _:'<style>'+css+'</style>',html);html=re.sub(r'<script src="[^"]+"></script>',lambda _:'<script>'+js+'</script>',html);page.set_content(html,wait_until='domcontentloaded',timeout=3500);page.wait_for_timeout(60);assert page.evaluate('document.documentElement.scrollWidth-innerWidth')<=1,(lang,width);assert page.locator('h1').count()==1;assert page.locator('.motion-loader').count()==0;assert page.locator('.motion-gallery').count()==0;checks+=1
   if width in [390,1440]:page.screenshot(path=str(root/'docs/screenshots'/f'home-{lang}-{width}.png'),timeout=2500)
 b.close()
print(f'PASS: {checks} home page / viewport combinations, reduced motion and no horizontal overflow.')
