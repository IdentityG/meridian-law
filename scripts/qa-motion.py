"""Exercise the standalone browser preview using actual scroll and route interactions."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re
root=Path(__file__).resolve().parents[1]; out=root/'docs/screenshots'; out.mkdir(exist_ok=True,parents=True)
preview=root/'Meridian-Law-Motion-V3-Preview.html'; url='http://meridian.test/preview.html'; errors=[]; checks=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':900},device_scale_factor=1,reduced_motion='no-preference')
    page.route('https://**/*',lambda r:r.abort());page.route(url,lambda r:r.fulfill(status=200,content_type='text/html',path=str(preview)));page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(preview.read_text(),wait_until='domcontentloaded'); frame=page.frame_locator('#site'); frame.locator('.motion-loader').wait_for(state='visible',timeout=4000);page.wait_for_timeout(450)
    assert int(frame.locator('.loader-number').inner_text())>0;page.screenshot(path=str(out/'motion-loader.png'));checks.append('First-visit loader, live counter and brand mark')
    frame.locator('.motion-loader').wait_for(state='detached',timeout=4000);page.wait_for_timeout(1700);page.screenshot(path=str(out/'home-en-1440.png'))
    fr=page.frames[1]; initial=fr.locator('.hero').evaluate("el=>parseFloat(getComputedStyle(el).getPropertyValue('--hero-zoom'))");fr.evaluate("window.scrollTo({top:450,behavior:'instant'})");page.wait_for_timeout(160); zoom=fr.locator('.hero').evaluate("el=>parseFloat(getComputedStyle(el).getPropertyValue('--hero-zoom'))");assert zoom>initial+.04,(initial,zoom);page.screenshot(path=str(out/'hero-scroll.png'));checks.append('Hero zoom and orbit respond to scroll')
    gallery=fr.locator('[data-motion-gallery]');assert 'motion-gallery' in gallery.get_attribute('class'); metrics=gallery.evaluate("el=>{const st=el.querySelector('.situations-stage');const style=getComputedStyle(el);return {top:el.getBoundingClientRect().top+scrollY+parseFloat(style.paddingTop)-parseFloat(getComputedStyle(st).top), span:el.querySelector('[data-gallery-track]').scrollWidth-st.clientWidth}}")
    assert metrics['span']>100,metrics;fr.evaluate("y=>window.scrollTo({top:y,behavior:'instant'})",metrics['top']+metrics['span']*.58);page.wait_for_timeout(350);x=fr.locator('[data-gallery-track]').evaluate("el=>parseFloat(el.style.getPropertyValue('--gallery-x'))");assert x<-100,x;page.screenshot(path=str(out/'scroll-gallery.png'));checks.append('Pinned horizontal gallery and continuous scroll-linked translation')
    step=fr.locator('.process-step').nth(2);step.evaluate("el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-innerHeight*.40,behavior:'instant'})");page.wait_for_timeout(1100);assert fr.locator('[data-chapter-number]').inner_text()=='03';assert 'is-current' in fr.locator('[data-chapter-visual]').nth(2).get_attribute('class');page.screenshot(path=str(out/'scroll-chapter.png'));checks.append('Scroll-selected chapter 03 with visual and counter')
    fr.evaluate("window.scrollTo({top:0,behavior:'instant'})");page.wait_for_timeout(100);frame.locator('.desktop-nav .nav-link').first.click();page.locator('.route-curtain').wait_for(state='visible',timeout=2000);page.wait_for_timeout(300);assert page.locator('#site').evaluate("el=>getComputedStyle(el).transform")!='none';page.screenshot(path=str(out/'route-transition.png'));frame.locator('.page-head h1').wait_for(state='visible',timeout=4500);page.locator('.route-curtain').wait_for(state='detached',timeout=4000);assert '#en/about' in page.url;checks.append('Scale-out, two-panel curtain, route commit and scale-in')
    frame.locator('.language-button').click();frame.locator('.language-popover a[lang=am]').click();page.wait_for_function("location.hash==='#am/about'");frame.locator('html[lang=am]').wait_for();page.locator('.route-curtain').wait_for(state='detached',timeout=5000);assert frame.locator('.motion-loader').count()==0;checks.append('Localized route transition without replaying first-visit loader')
    page.evaluate('history.back()');page.wait_for_function("location.hash==='#en/about'");frame.locator('html[lang=en]').wait_for();page.locator('.route-curtain').wait_for(state='detached',timeout=5000);checks.append('Back navigation retains routing')
    page.close()
    browser.close()
assert not errors,errors
print('\n'.join('PASS: '+s for s in checks));print('No browser JavaScript errors.')
