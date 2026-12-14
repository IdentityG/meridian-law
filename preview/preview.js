(()=>{const h=document.querySelector('.site-header'),t=document.querySelector('.mobile-toggle'),b=document.querySelector('.language-button'),locale=document.documentElement.lang,base=document.body.dataset.base,part=document.body.dataset.path,copy=JSON.parse(document.getElementById('copy').textContent);const route=(l,p)=>base+'/'+l+(p?'/'+p:'')+'/index.html';const navItems=[['about',copy.nav.about],['practice',copy.nav.practice],['approach',copy.nav.approach],['insights',copy.nav.insights],['profile',copy.nav.profile],['contact',copy.nav.contact]];function close(){document.querySelector('.mobile-nav')?.remove();t.setAttribute('aria-expanded','false');h.classList.remove('menu-is-open');document.querySelector('.language-popover')?.remove();b.setAttribute('aria-expanded','false')}t?.addEventListener('click',()=>{const exists=document.querySelector('.mobile-nav');if(exists){exists.remove();t.setAttribute('aria-expanded','false');h.classList.remove('menu-is-open');return}const box=document.createElement('div');box.className='mobile-nav';box.id='mobile-nav';const nav=document.createElement('nav');navItems.forEach(([p,s])=>{const a=document.createElement('a');a.className='nav-link';a.href=route(locale,p);a.textContent=s;nav.append(a)});box.append(nav);h.append(box);t.setAttribute('aria-expanded','true');h.classList.add('menu-is-open')});b?.addEventListener('click',()=>{const exists=document.querySelector('.language-popover');if(exists){exists.remove();b.setAttribute('aria-expanded','false');return}const box=document.createElement('div');box.className='language-popover';Object.entries({en:'English',am:'አማርኛ',om:'Afaan Oromoo'}).forEach(([l,s])=>{const a=document.createElement('a');a.href=route(l,part);a.lang=l;a.textContent=s;box.append(a)});b.parentElement.append(box);b.setAttribute('aria-expanded','true')});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.querySelectorAll('.practice-row').forEach((r,i)=>{function active(){document.querySelectorAll('.practice-row').forEach((x,j)=>x.classList.toggle('is-active',i===j));document.querySelectorAll('.practice-slide').forEach((x,j)=>x.classList.toggle('active',i===j));const cap=document.querySelector('.practice-figure figcaption');if(cap){cap.children[0].textContent='0'+(i+1)+' / 0'+copy.practice.services.length;cap.children[1].textContent=copy.practice.services[i].title}}r.addEventListener('pointerenter',active);r.addEventListener('focus',active)});document.querySelector('.print-button')?.addEventListener('click',()=>window.print());document.querySelector('.enquiry-form')?.addEventListener('submit',e=>{e.preventDefault();let s=e.currentTarget.querySelector('.form-status');if(!s){s=document.createElement('p');s.className='form-status demo';s.setAttribute('role','status');e.currentTarget.append(s)}s.textContent=copy.contact.demo});})();
(()=>{const exports={};"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reduced = void 0;
exports.firstVisit = firstVisit;
exports.playLoader = playLoader;
exports.createCurtain = createCurtain;
exports.mountMotion = mountMotion;
/** Shared, dependency-free motion engine for the preview and progressive-enhancement path.
 * The production application adds GSAP/ScrollTrigger choreography on separate layers.
 * Native scroll stays native; no wheel interception or scroll-jacking. */
const ease = 'cubic-bezier(.22,1,.36,1)';
const clamp = (v) => Math.max(0, Math.min(1, v));
const mark = '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none"><path d="M3 44V4h8l13 21L37 4h8v40h-8V17L24 37 11 17v27H3Z" fill="currentColor"/><path d="M21 44h6" stroke="currentColor" stroke-width="3"/></svg>';
const brand = () => document.querySelector('.brand-name')?.textContent?.trim() || 'Meridian';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
exports.reduced = reduced;
function element(tag, cls) { const el = document.createElement(tag); el.className = cls; return el; }
function animate(el, frames, duration, delay = 0, fill = 'both') {
    if (!el || (0, exports.reduced)() || !el.animate)
        return undefined;
    return el.animate(frames, { duration, delay, easing: ease, fill });
}
function after(a, ms = 1500) { return a ? Promise.race([a.finished.catch(() => { }), new Promise(resolve => setTimeout(resolve, ms))]) : Promise.resolve(); }
function firstVisit() { try {
    if (window !== window.top) {
        const frame = window.frameElement;
        if (frame) {
            if (frame.getAttribute('data-intro-played'))
                return false;
            frame.setAttribute('data-intro-played', '1');
            return true;
        }
    }
    if (sessionStorage.getItem('meridian-motion-v3'))
        return false;
    sessionStorage.setItem('meridian-motion-v3', '1');
    return true;
}
catch {
    return true;
} }
function playLoader() {
    if ((0, exports.reduced)())
        return Promise.resolve();
    const overlay = element('div', 'motion-loader');
    overlay.dataset.motionLoader = 'true';
    const lang = document.documentElement.lang;
    const skip = lang === 'am' ? 'ዝለል' : lang === 'om' ? 'Irra darbi' : 'Skip intro';
    const sub = document.querySelector('.brand-sub')?.textContent || 'LAW OFFICE';
    overlay.innerHTML = '<div class="loader-center"><div class="loader-mark">' + mark + '</div><div class="loader-word"></div><div class="loader-sub"></div></div><div class="loader-bottom"><i><b></b></i><span class="loader-number">00</span></div>';
    overlay.querySelector('.loader-word').textContent = brand();
    overlay.querySelector('.loader-sub').textContent = sub;
    const button = element('button', 'loader-skip');
    button.type = 'button';
    button.textContent = skip;
    overlay.append(button);
    document.body.append(overlay);
    // This is an intentionally short brand introduction, not a simulated network progress report.
    const count = overlay.querySelector('.loader-number'), bar = overlay.querySelector('.loader-bottom b');
    return new Promise(resolve => {
        let done = false, raf = 0;
        const start = performance.now();
        const mq = matchMedia('(prefers-reduced-motion: reduce)');
        function key(e) { if (e.key === 'Escape')
            finish(); }
        function preference() { if (mq.matches)
            finish(); }
        function finish() { if (done)
            return; done = true; cancelAnimationFrame(raf); clearTimeout(safety); document.removeEventListener('keydown', key); mq.removeEventListener('change', preference); button.disabled = true; count.textContent = '100'; bar.style.transform = 'scaleX(1)'; const a = animate(overlay, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], 620); resolve(); void after(a, 700).then(() => overlay.remove()); }
        function tick(now) { const t = clamp((now - start) / 1180); const n = Math.floor((1 - Math.pow(1 - t, 1.5)) * 100); count.textContent = String(n).padStart(2, '0'); bar.style.transform = `scaleX(${n / 100})`; if (t >= 1)
            finish();
        else
            raf = requestAnimationFrame(tick); }
        const safety = window.setTimeout(finish, 1550);
        button.addEventListener('click', finish, { once: true });
        document.addEventListener('keydown', key);
        mq.addEventListener('change', preference);
        raf = requestAnimationFrame(tick);
    });
}
function createCurtain(name) {
    const el = element('div', 'route-curtain is-active');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="route-accent"></div><div class="route-panel"></div><div class="route-lockup">' + mark + '<span></span><i></i></div>';
    el.querySelector('.route-lockup span').textContent = name || brand();
    document.body.append(el);
    const accent = el.querySelector('.route-accent'), panel = el.querySelector('.route-panel'), lock = el.querySelector('.route-lockup');
    let running = [];
    let removed = false;
    function record(a) { if (a)
        running.push(a); return a; }
    function clear() { running.forEach(a => a.cancel()); running = []; }
    function destroy() { if (removed)
        return; removed = true; clear(); el.remove(); }
    return { destroy, async cover() { if ((0, exports.reduced)()) {
            destroy();
            return;
        } record(animate(accent, [{ transform: 'translateY(102%)' }, { transform: 'translateY(0)' }], 500)); const a = record(animate(panel, [{ transform: 'translateY(102%)' }, { transform: 'translateY(0)' }], 530, 85)); record(animate(lock, [{ opacity: 0, transform: 'translateY(23px) scale(.91)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], 410, 245)); await after(a, 720); if (removed)
            return; accent.style.transform = 'translateY(0)'; panel.style.transform = 'translateY(0)'; lock.style.opacity = '1'; lock.style.transform = 'none'; clear(); }, async reveal() { if (removed)
            return; if ((0, exports.reduced)()) {
            destroy();
            return;
        } record(animate(lock, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'translateY(-28px) scale(1.04)' }], 300)); record(animate(panel, [{ transform: 'translateY(0)' }, { transform: 'translateY(-102%)' }], 650, 40)); const a = record(animate(accent, [{ transform: 'translateY(0)' }, { transform: 'translateY(-102%)' }], 630, 135)); await after(a, 850); destroy(); } };
}
function mountMotion({ intro = false, enterDelay = 0 } = {}) {
    let destroyed = false, frame = 0, heroTimer = 0, scrollPos = 0;
    let io;
    let resize;
    let galleryTravel = 0, galleryTop = 0, gallerySpan = 1;
    let activeChapter = -1, activePractice = -1;
    let animations = [];
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(min-width: 1001px) and (min-height: 660px)');
    const q = (s) => document.querySelector(s);
    const all = (s) => Array.from(document.querySelectorAll(s));
    const hero = q('.hero'), gallery = q('[data-motion-gallery]'), stage = q('.situations-stage'), galleryTrack = q('[data-gallery-track]');
    const galleryBar = q('[data-gallery-progress]'), steps = all('.process-step'), chapterImages = all('[data-chapter-visual]'), counter = q('[data-chapter-number]'), chapterTrack = q('[data-chapter-progress]'), approach = q('[data-approach]'), chapterVisual = q('.chapter-visual'), practiceRows = all('.practice-row');
    const progress = q('[data-site-progress]'), media = all('.situation-image .photo-frame,.film-screen .photo-frame,.about-image .photo-frame,.service-figure .photo-frame,.article-cover .photo-frame');
    const revealEls = all('[data-reveal]').filter(el => !el.matches('.approach-intro'));
    const images = all('.photo-frame img');
    const cleanups = [];
    const isMotion = () => !mq.matches;
    function a(el, frames, d, delay = 0) { const anim = animate(el, frames, d, delay); if (anim) {
        animations.push(anim);
        void anim.finished.then(() => { anim.cancel(); animations = animations.filter(x => x !== anim); }, () => { });
    } return anim; }
    function markError(img) { img.closest('.photo-frame')?.classList.add('media-unavailable'); }
    for (const img of images) {
        const error = () => markError(img);
        img.addEventListener('error', error);
        cleanups.push(() => img.removeEventListener('error', error));
        if (img.complete && !img.naturalWidth)
            markError(img);
    }
    function entrance() { if (destroyed || !isMotion())
        return; if (hero) {
        a(hero.querySelector('.hero-media'), [{ clipPath: 'inset(8% 12% 8% 12%)', opacity: .3 }, { clipPath: 'inset(0)', opacity: 1 }], 1550);
        a(hero.querySelector('.hero-top'), [{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'translateY(0)' }], 750, 90);
        hero.querySelectorAll('.hero-line > span').forEach((el, i) => a(el, [{ transform: 'translateY(115%) skewY(5deg)', opacity: .35 }, { transform: 'translateY(0) skewY(0)', opacity: 1 }], 1150, 120 + i * 140));
        a(hero.querySelector('.hero-description'), [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], 850, 550);
        a(hero.querySelector('.hero-actions'), [{ opacity: 0, transform: 'translateY(25px)' }, { opacity: 1, transform: 'none' }], 850, 650);
        a(hero.querySelector('.hero-base'), [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], 700, 790);
        a(hero.querySelector('.signature-outline'), [{ strokeDashoffset: 1800 }, { strokeDashoffset: 0 }], 2200, 100);
        a(hero.querySelector('.hero-signature'), [{ opacity: 0 }, { opacity: .42 }], 1300, 200);
    }
    else {
        const heading = q('.page-head h1') || q('main h1');
        a(heading, [{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(26px)' }, { clipPath: 'inset(0)', transform: 'none' }], 850, 80);
        a(q('.page-head-inner > div:last-child'), [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], 750, 180);
    } }
    function reveal(el) { if (!el.hasAttribute('data-motion-pending'))
        return; el.removeAttribute('data-motion-pending'); a(el, [{ opacity: .12, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], 900); const pic = el.querySelector('.situation-image,.insight-art,.about-image,.film-screen'); if (pic)
        a(pic, [{ clipPath: 'inset(9% 0 9% 0)' }, { clipPath: 'inset(0)' }], 1050); io?.unobserve(el); }
    function observe() { io?.disconnect(); if (!isMotion() || !('IntersectionObserver' in window))
        return; io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting)
        reveal(e.target); }), { rootMargin: '0px 0px -5% 0px', threshold: .04 }); for (const el of revealEls) {
        if (el.closest('.motion-gallery') || el.getBoundingClientRect().top < innerHeight * .86) {
            el.removeAttribute('data-motion-pending');
            continue;
        }
        el.setAttribute('data-motion-pending', '');
        io.observe(el);
    } }
    function measure() { if (destroyed)
        return; if (gallery && stage && galleryTrack) {
        const on = isMotion() && desktop.matches;
        gallery.classList.toggle('motion-gallery', on);
        if (on) {
            galleryTravel = Math.max(0, galleryTrack.scrollWidth - stage.clientWidth);
            const style = getComputedStyle(gallery);
            const pt = parseFloat(style.paddingTop) || 0, pb = parseFloat(style.paddingBottom) || 0;
            const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
            galleryTop = gallery.getBoundingClientRect().top + scrollY + pt - stickyTop;
            gallerySpan = Math.max(1, galleryTravel * 1.18);
            gallery.style.height = `${Math.ceil(pt + pb + stage.offsetHeight + gallerySpan)}px`;
            gallery.querySelectorAll('[data-motion-pending]').forEach(el => el.removeAttribute('data-motion-pending'));
        }
        else {
            gallery.style.removeProperty('height');
            galleryTravel = 0;
            galleryTrack.style.removeProperty('--gallery-x');
            galleryBar?.style.removeProperty('transform');
        }
    } schedule(); }
    function setChapter(i) { if (i === activeChapter)
        return; activeChapter = i; steps.forEach((s, j) => s.classList.toggle('is-current', j === i)); chapterImages.forEach((s, j) => s.classList.toggle('is-current', j === i)); if (counter) {
        counter.textContent = String(i + 1).padStart(2, '0');
        if (isMotion())
            a(counter, [{ opacity: .3, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], 480);
    } if (chapterTrack)
        chapterTrack.style.transform = `scaleX(${(i + 1) / steps.length})`; }
    function setPractice(i) { if (i === activePractice && practiceRows[i]?.classList.contains('is-active'))
        return; activePractice = i; practiceRows[i]?.dispatchEvent(new Event('pointerenter')); practiceRows[i]?.parentElement?.dispatchEvent(new CustomEvent('meridian-practice', { detail: i })); }
    function update() {
        frame = 0;
        if (destroyed)
            return;
        const vh = innerHeight, sy = scrollY;
        const motion = isMotion();
        if (progress)
            progress.style.transform = `scaleX(${clamp(sy / Math.max(1, document.documentElement.scrollHeight - vh))})`;
        if (hero) {
            const r = hero.getBoundingClientRect();
            const p = clamp(-r.top / Math.max(1, r.height * .84));
            hero.style.setProperty('--hero-p', String(p));
            hero.style.setProperty('--hero-drift', motion ? `${p * 155}px` : '0px');
            hero.style.setProperty('--hero-zoom', motion ? String(1 + p * .16) : '1');
            hero.style.setProperty('--hero-inset', motion ? `${p * 5.5}%` : '0%');
            hero.style.setProperty('--hero-rotate', motion ? `${p * 32}deg` : '0deg');
        }
        if (gallery && galleryTrack && galleryTravel && motion && desktop.matches) {
            const p = clamp((sy - galleryTop) / gallerySpan);
            galleryTrack.style.setProperty('--gallery-x', `${-p * galleryTravel}px`);
            if (galleryBar)
                galleryBar.style.transform = `scaleX(${p})`;
        }
        if (steps.length) {
            let current = 0;
            for (let i = 0; i < steps.length; i++) {
                const r = steps[i].getBoundingClientRect();
                if (r.top < vh * .61)
                    current = i;
                steps[i].style.setProperty('--step-p', String(clamp((vh * .78 - r.top) / Math.max(1, r.height * .65))));
            }
            setChapter(current);
            if (chapterVisual && approach) {
                const r = approach.getBoundingClientRect();
                chapterVisual.style.setProperty('--chapter-scan', `${(clamp((vh - r.top) / Math.max(1, r.height)) - 0.5) * 90}px`);
            }
        }
        if (practiceRows.length && desktop.matches && motion && Math.abs(sy - scrollPos) > 2 && !practiceRows.some(r => r.matches(':hover,:focus-within'))) {
            let i = -1;
            practiceRows.forEach((row, j) => { const r = row.getBoundingClientRect(); if (r.top < vh * .62 && r.bottom > vh * .12)
                i = j; });
            if (i >= 0)
                setPractice(i);
        }
        scrollPos = sy;
        if (motion && desktop.matches)
            for (const m of media) {
                const r = m.parentElement.getBoundingClientRect();
                if (r.bottom < -100 || r.top > vh + 100)
                    continue;
                m.classList.add('media-parallax');
                const p = clamp((vh - r.top) / (vh + r.height));
                m.style.setProperty('--media-y', `${(p - .5) * Math.min(42, r.height * .10)}px`);
            }
    }
    function schedule() { if (!frame)
        frame = requestAnimationFrame(update); }
    function focus(e) { const target = e.target; const el = target.closest('[data-motion-pending]'); if (el)
        reveal(el); if (gallery && galleryTrack && gallery.classList.contains('motion-gallery')) {
        const card = target.closest('.situation-card');
        if (card) {
            const x = card.offsetLeft;
            const p = clamp(x / Math.max(1, galleryTravel));
            window.scrollTo({ top: galleryTop + gallerySpan * p, behavior: 'instant' });
            update();
        }
    } }
    function change() { if (mq.matches) {
        animations.forEach(x => x.cancel());
        animations = [];
        io?.disconnect();
        revealEls.forEach(el => el.removeAttribute('data-motion-pending'));
        media.forEach(m => m.classList.remove('media-parallax'));
    } measure(); observe(); schedule(); }
    document.addEventListener('focusin', focus);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    mq.addEventListener('change', change);
    desktop.addEventListener('change', change);
    measure();
    observe();
    schedule();
    if (stage && 'ResizeObserver' in window) {
        resize = new ResizeObserver(measure);
        resize.observe(stage);
    }
    void document.fonts?.ready.then(() => { if (!destroyed)
        measure(); });
    const start = () => { if (!destroyed)
        heroTimer = window.setTimeout(entrance, enterDelay); };
    heroTimer = window.setTimeout(() => { if (destroyed)
        return; if (intro && isMotion() && firstVisit())
        void playLoader().then(start);
    else
        start(); }, 0);
    return () => { destroyed = true; clearTimeout(heroTimer); cancelAnimationFrame(frame); io?.disconnect(); resize?.disconnect(); animations.forEach(x => x.cancel()); document.removeEventListener('focusin', focus); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', measure); mq.removeEventListener('change', change); desktop.removeEventListener('change', change); cleanups.forEach(f => f()); revealEls.forEach(el => el.removeAttribute('data-motion-pending')); gallery?.classList.remove('motion-gallery'); gallery?.style.removeProperty('height'); media.forEach(m => m.classList.remove('media-parallax')); document.querySelector('.motion-loader')?.remove(); };
}
window.MeridianMotion=exports;})();
(()=>{const m=window.MeridianMotion;m.mountMotion({intro:true,enterDelay:0});if(window===window.top){let busy=false;document.addEventListener('click',e=>{if(m.reduced()||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;const raw=a.getAttribute('href');if(raw.startsWith('#')||!raw.endsWith('/index.html'))return;e.preventDefault();if(busy)return;busy=true;document.documentElement.style.setProperty('--route-origin',scrollY+'px');document.documentElement.classList.add('route-moving','route-exit');m.createCurtain().cover().then(()=>location.assign(a.href));});}document.querySelectorAll('.play-film[data-film]').forEach(b=>b.addEventListener('click',()=>{const v=document.createElement('video');v.src=b.dataset.film;v.controls=true;v.playsInline=true;v.setAttribute('aria-label',b.getAttribute('aria-label')||'Film');b.closest('.film-screen').append(v);b.hidden=true;v.play().catch(()=>{});v.addEventListener('error',()=>{v.remove();b.hidden=false})}));})();