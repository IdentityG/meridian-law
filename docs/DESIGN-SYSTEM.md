# Design system — STUDIO 2.0

**Direction:** The precision of an editorial architecture practice, adapted to a serious, accessible legal office. A strong visual voice without gavel-icon branding, stock testimonial grids, fake statistics, generic gradients as the primary art, or copying the reference sites.

| Token | Value | Purpose |
|---|---|---|
| Graphite | #131820 | Main text, dark navigation |
| Midnight | #11161e | Cinematic chapter backgrounds |
| Porcelain | #f5f6f7 | Light editorial surfaces |
| Steel | #dfe5eb | Approach section |
| Vermilion | #cf402f | Selective action / brand signal |
| Coral | #f1614d | Accent on dark surfaces |
| Muted | #555f6c | Secondary text on light |

**Typography:** Space Grotesk variable (large headings); DM Sans variable (body/controls); Noto Sans Ethiopic (Amharic). Fallback Arial; font binaries installed locally from Fontsource packages, not bundled here. Main grid: up to 1,480 px wide, desktop 64 px gutters, tablet 32 px, mobile 18 px. Responsive size via CSS clamp and deliberately stacked mobile variants. Navigation drawer works on all viewport sizes. All primary content stays in semantic HTML, including H1, links, and forms.

**Motion choreography:** GSAP masked two-line hero entrance, image zoom, staggered CTA, chapter-based scroll reveals, parallax on desktop, scroll-synced chapter photo and counter transitions, global reading progress. CSS clip-path gallery, native menu reveal, button/arrow transitions and hover crops. No custom scroll hijacking. Reduced motion disables movement, and content remains present without GSAP. The preview uses browser-native animation, not the GSAP production runtime.

**Media:** Pexels source selections in `content/media.json`. Two clips are wired as optional locally installed MP4s; real photos use remote sources until installed. No AI-generated photographic assets. Fallback geometry is a designed non-photographic surface. Never present stock people as the firm's personnel or stock buildings as its premises. Replace with client-approved imagery before launch.

## V3 motion update

See `MOTION-SYSTEM.md` for the current loader, hero, gallery, route transitions and validation status. Earlier design notes describe the V2 base.
