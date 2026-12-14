# Meridian Motion Edition V3

## Sequence

- First-visit intro: monogram and wordmark reveal, short animation counter and progress line, upward mask exit. Skip button and Escape bypass it. Not a real download-progress meter.
- Hero: architectural frame, custom geometric vector and moving orbit, line-by-line typography mask, delayed actions, scroll-dependent zoom, inset, drift and rotation.
- Gallery: real sticky viewport with a horizontal track tied to normal vertical scroll on sufficiently large screens. Mobile and reduced-motion retain conventional vertical/grid layouts. Keyboard focus brings a gallery card into view.
- Engagement: sticky chapter visual, scroll-selected step, crosshair and progress line, changing photo and counter.
- Navigation: ordinary same-site links trigger scale-out and two-panel brand curtain, route commit, scale-in and reveal. Reduced-motion and modified/external/hash links retain their ordinary behavior. The standalone preview also animates browser-history route changes. Production Next.js browser history navigation is not intercepted.
- GSAP production enhancement: ScrollTrigger scrubs the intro mark, insight photography and contact monogram independently of the shared native choreography. The browser preview does not load GSAP or Next.js.

## Verification

Run `npm test`; `npm run preview:standalone`; and, with Python Playwright and Chromium installed, `python3 scripts/qa-motion.py` and `python3 scripts/qa-responsive-v3.py`. Reports included in docs. Tests render the standalone markup via browser set_content due the container's local navigation restrictions. They do not verify actual media decoding or a deployed application.

Before release: run a network-enabled `npm install`, `npm run media:sync`, `npm run typecheck`, `npm run build`, and verify the production runtime, contact integration, media licenses, translated text, accessibility, device performance and firm identity. Media availability remains dependent on the stock provider until the installer completes.
