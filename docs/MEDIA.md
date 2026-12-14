# Media installation and source credits

The selected source pages are genuine stock photo and video pages. The media binaries could not be downloaded in the authoring environment (network/DNS restrictions). This is a source project with actual media references and an install workflow, not a ZIP of stock assets. Review all images before publication; verify current licensing, property/model permissions, and that the contextual use does not imply an endorsement, identity or client relationship. Pexels license: https://www.pexels.com/license/ ; current terms: https://www.pexels.com/terms-of-service/.

## Quick installation

Install FFmpeg (macOS: `brew install ffmpeg`; Windows: install FFmpeg from its official site or a trusted package manager; Linux: use your package manager). From the project root run `npm run media:sync`. The script tries official provider downloads and validated MP4 candidate URLs; it does not guarantee the provider will allow automated retrieval. It checks file type/size and encodes the films to a muted H.264 1280px maximum-width MP4, 10/12-second duration, fast-start. Photographs are downloaded as 720px and 1600px responsive variants. `lib/media-local.json` is updated to select successful local assets. No secret is needed for ordinary photo downloads. If video downloads fail, either use a Pexels API key via the shell environment (never place it in browser code) or use manual downloads.

```bash
PEXELS_API_KEY=your_key npm run media:sync
```

## Manual media installation (reliable alternative)

Open the exact source pages below and download the permitted originals. For each photo, save the original JPEG as `public/media/<key>.source.jpg`. The installer will resize it using FFmpeg. For each video, save the downloaded MP4 as `public/media/<key>.download.mp4`; the installer will encode it. Alternatively, put your already optimized real video at `public/media/architecture.mp4` or `public/media/counsel.mp4`. Run `npm run media:sync` again. The script checks these local files before attempting the network. For client-supplied approved images, the same filenames can be used. If using already-optimized images, place `<key>-720.jpg` and `<key>-1600.jpg` into the folder. Run `npm run preview` to refresh the static preview; restart/rebuild Next.js.

## Selected sources

| Key | Creator | Original source |
|---|---|---|
| hero | Matheus Bertelli | [Pexels 29253513](https://www.pexels.com/photo/modern-architectural-design-with-glass-facade-29253513/) |
| team | Sora Shimazaki | [Pexels 5668835](https://www.pexels.com/photo/professional-diverse-colleagues-talking-about-work-in-modern-office-5668835/) |
| corporate | Sora Shimazaki | [Pexels 5673492](https://www.pexels.com/photo/multiethnic-colleagues-shaking-hands-in-law-office-5673492/) |
| disputes | KATRIN BOLOVTSOVA | [Pexels 6077447](https://www.pexels.com/photo/judge-signing-on-the-papers-6077447/) |
| employment | Sora Shimazaki | [Pexels 5668508](https://www.pexels.com/photo/black-businesswoman-surrendering-report-to-colleague-5668508/) |
| property | Zulfugar Karimov | [Pexels 33719839](https://www.pexels.com/photo/modern-glass-facade-of-urban-highrise-building-33719839/) |
| intellectual | RDNE Stock project | [Pexels 7841451](https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-contract-7841451/) |
| private | Pavel Danilyuk | [Pexels 8152740](https://www.pexels.com/photo/a-client-talking-to-a-client-8152740/) |
| contracts | Kaboompics | [Pexels 7875949](https://www.pexels.com/photo/a-contract-over-a-book-in-a-desk-7875949/) |
| consultation | Mikhail Nilov | [Pexels 8730759](https://www.pexels.com/photo/a-lawyer-looking-to-the-contract-8730759/) |
| business | Kaboompics | [Pexels 7876088](https://www.pexels.com/photo/book-and-binder-on-a-desk-7876088/) |
| architecture | Tom Fisk | [Pexels 2994185](https://www.pexels.com/video/tilt-shot-of-the-facade-of-a-modern-building-with-glass-exterior-2994185/) |
| counsel | Mikhail Nilov | [Pexels 8731198](https://www.pexels.com/video/a-businessman-talking-to-his-lawyer-while-sitting-at-a-table-8731198/) |

For final launch, replace stock footage with the firm’s own film or explicitly approved licensed materials. Keep a permissions record. Host images locally and update the privacy notice.
