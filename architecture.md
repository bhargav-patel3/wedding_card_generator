# Architecture

Version 0.1, 30 November 2026. Requirements: [PRD.md](PRD.md).

## 1. Overview

A **static website** with no server and no database. The two card designs are prepared in advance as PDFs. In the visitor's browser, the app adds only the name and saves the file.

```
BUILD TIME (developer machine)
  content/en.json ─┐
  content/gu.json ─┼─> card HTML/CSS ──> Playwright (Chromium) ──> card-en.pdf
  artwork, fonts ──┘                                               card-gu.pdf
                                                                   (name area empty)

RUN TIME (visitor's browser)
  choose language ─> type name ─> validate ─> shape name (HarfBuzz)
        ─> fit to name area ─> draw onto base PDF (pdf-lib) ─> download / print / share
```

## 2. Technology choices

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript | Catches mistakes early |
| Build tool | Vite | Simple, fast static output |
| UI | Plain HTML, CSS, TypeScript (no framework) | Three screens only |
| Card design source | HTML + CSS, millimetre units | The browser shapes Gujarati correctly; easy to edit |
| Base PDF export | Playwright (Chromium) script | Repeatable, vector output |
| Name stamping | `@cantoo/pdf-lib` (maintained fork of `pdf-lib`) | Edits an existing PDF in the browser |
| Text shaping | `harfbuzzjs` (WebAssembly) | Proper Indic shaping |
| Fonts | Open licence (OFL) static TTF files, self-hosted | Same result on every device |
| Tests | Vitest (logic), Playwright (flows, visual) | |
| Hosting | Cloudflare Pages, free plan [ASSUMED] | Static requests are free; HTTPS and custom domain |
| Alternatives | Netlify, Vercel, GitHub Pages | Any static host works |

Pin exact dependency versions when the project is initialised.

## 3. Decision record

| ID | Decision | Rejected options | Why |
|---|---|---|---|
| AD-01 | Generate in the browser | Server-side generation | No cost, no stored personal data, nothing to maintain |
| AD-02 | Pre-built base PDF per language | Rendering the whole card in the browser on demand | Identical output on all devices; all fixed text proofread once |
| AD-03 | Shape the name with HarfBuzz and draw glyph outlines | Passing Gujarati strings to `drawText` or jsPDF | PDF libraries often mis-order matras and break conjuncts; this path controls shaping explicitly |
| AD-04 | Same outline method for English names | Separate code path | One tested pipeline |
| AD-05 | No screenshot-of-page PDF (html2canvas style) | | Blurry print, device-dependent layout |

## 4. Gujarati rendering (highest technical risk)

Unicode stores Gujarati in spoken order, but the display order and glyph forms differ. Example: in `કિ` the vowel sign is drawn to the **left** of the consonant, and `ક્ષ`, `જ્ઞ`, `ર્ક` need special combined forms.

### Primary method
1. Normalise the input (`NFC`).
2. Load the TTF font into HarfBuzz.
3. Shape with script `Gujr`, language `gu`, direction left-to-right. Result: glyph IDs, advances and offsets.
4. Get each glyph's outline as a path.
5. Place paths on the page with `drawSvgPath`, scaled by `fontSize / unitsPerEm`.

Implementation notes:
- Font outlines use a y-up axis; SVG paths use y-down. Flip the y coordinates exactly once.
- Check that overlapping contours fill solid at large zoom.
- The name becomes vector shapes, so it is not selectable text. This is acceptable.

### Fallback method
Draw the name on a high-resolution canvas (600 DPI at final size) using the self-hosted font, after `document.fonts.load()` resolves. Embed it as a transparent PNG. The browser does the shaping. Simpler, but raster.

### Spike (must pass before website work)
Generate PDFs for these strings and have a Gujarati reader approve them in at least two PDF viewers and one print:

`શ્રી રમેશભાઈ પટેલ` · `સૌ. કિંજલબેન` · `ધર્મેન્દ્રસિંહ` · `જ્ઞાનેશ્વર` · `ક્ષિતિજ` · `પ્રિયંકા` · `કૃષ્ણકાંત` · `દ્વારકાદાસ` · `હાર્દિક અને સહ પરિવાર` · `ઋત્વિક`

Record the result in [memory.md](memory.md).

## 5. Folder structure

```
wedding-invitation/
├── PRD.md  architecture.md  rules.md  design.md  task.md  memory.md  README.md
├── references/                 # owner's inputs (never shipped to the website)
│   ├── cards/  photos/  documents/  fonts/
├── card/                       # card design source
│   ├── card.html
│   ├── card.css
│   ├── content/en.json
│   ├── content/gu.json
│   └── assets/                 # approved artwork only
├── scripts/
│   └── build-cards.ts          # card/ -> public/templates/*.pdf
├── public/
│   ├── templates/card-en.pdf, card-gu.pdf
│   └── fonts/*.ttf
├── src/
│   ├── main.ts
│   ├── config/template.config.ts
│   ├── ui/                     # screens, ui-strings.ts (en, gu)
│   ├── text/validate.ts  shape.ts  fit.ts
│   ├── pdf/generate.ts
│   └── platform/download.ts  print.ts  share.ts  detect.ts
└── tests/unit/  tests/e2e/  tests/fixtures/names.json
```

## 6. Components

| Module | Input | Output | Responsibility |
|---|---|---|---|
| `ui/` | user actions | screen state | Language choice, form, result, messages |
| `text/validate` | name, language | clean name or error code | Rules in PRD section 5 |
| `text/shape` | text, font | positioned glyph paths, width | HarfBuzz wrapper |
| `text/fit` | shaped text, name area | font size and line breaks | Shrink, then wrap to two lines at spaces only |
| `pdf/generate` | language, name | PDF bytes | Load template, stamp name, save |
| `platform/download` | bytes, file name | saved file | Blob download with in-app browser handling |
| `platform/print` | bytes | print dialog or opened PDF | |
| `platform/share` | bytes | share sheet | Only if `navigator.canShare` accepts files |

## 7. Template configuration

Positions are measured in millimetres from the **top-left** of the page and converted to PDF points (origin bottom-left) in one function: `pt = mm * 72 / 25.4`.

```ts
export type Lang = 'en' | 'gu';

export interface NameSlot {
  page: number;          // 0-based
  xMm: number;
  yMm: number;
  widthMm: number;
  heightMm: number;
  align: 'center' | 'left';
  maxFontPt: number;
  minFontPt: number;
  maxLines: 1 | 2;
  color: string;         // hex
}

export interface Template {
  pdfUrl: string;
  fontUrl: string;
  nameSlots: NameSlot[];
}

export type TemplateConfig = Record<Lang, Template>;
```

All numbers are set after the card design is approved.

## 8. Name fitting

1. Shape at `maxFontPt` and measure.
2. If too wide, reduce in 0.5 pt steps down to a comfortable size.
3. If still too wide and the name has spaces, split into two balanced lines.
4. Reduce down to `minFontPt`.
5. If it still does not fit, show "Please shorten the name". Never produce a clipped card.

Break lines only at spaces, never inside a Gujarati syllable. Check height too, because matras extend above and below the line.

## 9. State

```
language ──> form ──> generating ──> done
   ^           ^          │            │
   │           └─ error <─┘            │
   └──────────── make another ─────────┘
```

State lives in memory. The last chosen language may be remembered in the browser; names are not stored.

## 10. Errors

| Case | Message and action |
|---|---|
| Empty or invalid name | Inline message in the chosen language |
| Template or font fails to load | "Could not load the card. Check your internet and try again." + Retry |
| WebAssembly unavailable | Use fallback method |
| In-app browser blocks download | Show "Open in Chrome / Safari" instructions and Copy link |
| Name does not fit | Ask to shorten |

## 11. Performance, security, privacy

- Load the PDF library, HarfBuzz, template and font only after a language is chosen, then cache them.
- Compress artwork before it enters the base PDF; keep each template under 4 MB.
- No analytics, cookies or third-party scripts in version 1.
- Insert user input with `textContent`, never `innerHTML`.
- Strip path and control characters from file names.
- Send `X-Robots-Tag: noindex` and add the matching meta tag.
- Everything on a static site is publicly downloadable, including base PDFs. A password written in browser code is not protection. If access must be restricted (Q-08), use the host's access control.

## 12. Build and deploy

| Command (to be created) | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run build:cards` | Rebuild base PDFs from `card/` |
| `npm test` | Unit tests |
| `npm run test:e2e` | Flow tests |
| `npm run build` | Production build into `dist/` |

Git push to the main branch triggers deployment. Commit the generated base PDFs so the host does not need Chromium.

Print note: Chromium may turn shadows, blur and some gradients into images. Keep card CSS flat and check the exported PDF at 400% zoom.
