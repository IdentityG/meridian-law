# Production launch checklist

- [ ] Confirm approved branding, logo, colour/typography and final social preview artwork.
- [ ] Confirm all lawyers' practising authorisations and the firm's factual profile; remove all draft wording and inappropriate services.
- [ ] Have all three languages reviewed by native-language legal professionals, including privacy and terminology.
- [ ] Obtain sign-off on website advertising, confidentiality and privacy requirements in the actual jurisdiction.
- [ ] Install and visually verify all local media using `npm run media:sync`; review license/model/property permissions and replace misleading stock photos with approved firm photography. Test both video sources.
- [ ] Install dependencies using Node 22.13+, create and commit package-lock.json; review dependency vulnerabilities.
- [ ] Run `npm run typecheck`, `npm test`, `npm run build`, `npm start`; check browser console and route 404 behaviour.
- [ ] Verify all 51 routes and language-equivalent URLs, including metadata, canonical, hreflang, OG, JSON-LD, robots and sitemap.
- [ ] Test GSAP with real assets, keyboard navigation, focus, screen readers, reduced motion, orientation and installed font glyph coverage.
- [ ] Run Lighthouse and real-device tests (slow connection, low-end Android and iOS); measure LCP, INP, CLS; fix regressions before launch. No measured scores are supplied.
- [ ] Set real HTTPS site URL, office details, approved webhook and token. Enable secure persistent rate limiting and upstream delivery monitoring; test success/failure, timeout, spam controls and retention.
- [ ] Protect staging with authentication, review data flow and incident response, and configure TLS and appropriate hosting security headers.
- [ ] Set DEMO_MODE=false only once approved; rebuild, verify live indexing, submit sitemap to the search console.
- [ ] Obtain written client acceptance on content and functionality; schedule updates and backups.

## V3 motion update

See `MOTION-SYSTEM.md` for the current loader, hero, gallery, route transitions and validation status. Earlier design notes describe the V2 base.
