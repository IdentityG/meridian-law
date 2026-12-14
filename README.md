# MERIDIAN / MOTION EDITION 3.0

A cinematic motion-focused evolution of the multilingual Meridian Law Office source project: cinematic architectural photography, deep graphite and cool porcelain, a controlled vermilion signature, an editorial grid, image-led service navigation, and a scroll-led legal engagement narrative. The draft brand is not a verified law firm.

## Run the website

Use Node.js 22.13+ (22 LTS or later), npm, internet access, and FFmpeg for local media preparation.

```bash
npm install
cp .env.example .env.local
npm run media:sync
npm run dev
```

Open http://localhost:3000. If the media installer reports a provider error, follow `docs/MEDIA.md` to download the affected originals manually. Do not mistake a missing-film link for a locally installed video. Photos use real Pexels URLs until the local copies are installed. The local manifest activates the optimized MP4s and local photo variants after restart/build. **No stock media binaries were retrieved in the authoring environment; the ZIP contains the implementation, verified stock source pages, and installer, not pre-downloaded photographs or films.**

To evaluate the complete interactive design without npm, extract the archive and open `Meridian-Law-Motion-V3-Preview.html` in Chrome. This standalone preview contains all 51 localized routes with scale/curtain transitions. The individual HTML snapshots are also available in `preview/index.html`. An internet connection is needed for external photography until assets are installed. To regenerate snapshots after the installer or copy changes, run `npm run preview` (uses TypeScript from dependencies). The standalone HTML preview includes the actual shared native motion engine, branded loader, scroll-linked hero and horizontal gallery, chapter changes, language navigation, route curtains, FAQ, print and demo enquiry behavior. It is not a Next.js or GSAP runtime build. Do not deploy the preview as the production site.

## Architecture and features

- Next.js App Router 16.x, React 19, TypeScript, Tailwind CSS v4 and custom authored styles.
- Shared native motion runtime plus optional GSAP/ScrollTrigger enhancements: a bounded skippable first-visit branded intro, a layered animated hero, sticky horizontal scroll gallery, scroll-selected service images, chapter transitions, native scroll-linked zoom and progress, two-panel route curtain and scale transitions. Reduced-motion mode retains all content.
- Lucide React iconography, Fontsource Space Grotesk and DM Sans, Noto Sans Ethiopic for Amharic. Fonts installed through npm; no remote font requests in the application.
- 51 localized routes: 17 each in English, Amharic, and Afaan Oromoo. Locale links preserve the current page.
- Six expanded practice areas, questions to clarify, preparation guidance and possible deliverables. Three illustrative client situations, three five-paragraph reading guides, firm profile, engagement steps, values, privacy and enquiry pages. Print-ready company profile is a draft until actual firm data is verified.
- Curated real photography sources and two real stock clips: architectural background and consultation feature. Native player with play/pause controls; autoplay only on eligible desktop devices when local footage exists, no automatic playback for reduced motion or data-saving connections; secondary film loads on request. Illustration disclosure and provider/source references included.
- Per-page localized metadata, self-canonicals, hreflang, social previews, sitemap and robots.txt, LegalService JSON-LD when approved for launch. Demo mode is noindex by design. Semantic markup and form validation are included.

## Repository map

```
app/[locale]/                     Localized root and page routes
components/                       Layouts, media, navigation, GSAP, enquiry form
content/{en,am,om}.json           Complete editable draft content
content/media.json                Stock source manifest and photographer credits
lib/media.ts                      Source resolution and responsive image variants
lib/motion-runtime.ts             Shared native motion and curtain controller
lib/media-local.json              Generated media-installation manifest
public/media/                     Install approved media here
public/images/social.webp         Typographic social card
scripts/sync-media.mjs             Media setup and optimization
scripts/preview.cjs                Static visual snapshot generator
scripts/validation.test.mjs        Dependency-free content/validation tests
scripts/qa-motion.py               Core motion preview interaction tests
scripts/qa-responsive-v3.py        Responsive home layout / reduced motion tests
scripts/standalone-preview.py      Single-file preview compiler
docs/                              Design, media, client and launch documentation
```

## Verify and deploy

```bash
npm run typecheck
npm test
npm run build
npm start
```

Set `SITE_URL` and the approved firm details in environment variables, and edit the three dictionaries. Keep `DEMO_MODE=true` until the firm's legal identity, authority to practise, actual services, contact details, profile and language content are approved. Replace the sample social card and working mark as needed. Do not infer professional qualifications, years of practice, testimonials, client successes or office locations from the sample site. Stock subjects are illustrations, never actual personnel or clients. Use authentic client-approved staff and office photos for the final publication. See `docs/CLIENT-INPUTS.md` and `docs/LAUNCH-CHECKLIST.md`.

For live enquiry delivery, configure a private HTTPS `CONTACT_WEBHOOK_URL` and optional `CONTACT_WEBHOOK_TOKEN`, and enable the approved live mode. The handler validates input, consent and origin, uses a honeypot and best-effort in-memory limiter, caps the body and times out requests to the upstream service. Configure durable rate limiting, privacy/retention, access controls and delivery monitoring before launch. The demo form does not send an enquiry. No database or payment integration is required. No legal documents should be sent through the public form.

## Verification limits

The local environment could not resolve the npm registry or fetch the stock media binaries. The project has therefore been checked using dependency-free unit tests, TypeScript syntax parsing, strict standalone motion-module type checking and a separate rendered interactive preview, **not** a real Next.js production build. The screenshot previews deliberately show the designed fallback if photos cannot be fetched. The actual installed fonts, media decoding, GSAP timeline in the Next runtime, live contact delivery and Lighthouse scores require testing on a network-enabled machine. Do not represent this as production-certified or promise a particular performance score. Keep the lockfile generated by your successful `npm install` and use `npm ci` in deployment.

Design inspiration: editorial structure (arboresens.fr), chapter storytelling (holodomorhall.org), restrained architectural imagery (capezzonearchitecture.com), and numbered service exploration (madegood.space). The public page structures were reviewed; their live motion was not captured in the authoring environment. No reference-site assets, templates or code were copied.

## V3 verified checks

- Seven Chromium interaction checks: loader counter, hero scroll zoom, pinned horizontal gallery, chapter 03, route curtain/scale, localized navigation, browser back navigation. No browser JavaScript errors in this run.
- Twelve responsive homepage checks at 320, 390, 768 and 1440 px in English, Amharic and Afaan Oromoo; no horizontal overflow, reduced-motion mode bypasses loader and horizontal pinning.
- Twelve existing dependency-free content and validation tests passed.
- Production Next.js build and actual GSAP bundle, Lighthouse, approved stock media downloads and local video playback remain unverified.

The preview uses stock-image URLs, with designed fallback fields when those URLs cannot load. The branded monogram is an original decorative vector, not a substitute for photography. The intro counter measures the short brand animation, not network progress.
