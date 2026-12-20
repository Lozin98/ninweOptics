# Ninwe Optics — a new perspective

A local, responsive eyewear storefront built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Zustand. It includes 14 sample frames in six categories, three finishes per frame, original local SVG illustrations, and local MP4 previews for each finish of four featured products.

## Run on this computer

Requires Node.js 22.12+ (or a compatible current LTS) and npm.

```powershell
cd D:\Freelance\ninweOptics\my-app
npm.cmd install
npm.cmd run dev
```

Open **http://127.0.0.1:5173**. Both development and production-preview servers bind to this computer's loopback interface. Nothing is deployed or synchronized to ChatGPT web. Fonts, images, and video are bundled locally; the running storefront makes no third-party requests. The first dependency installation requires npm registry access.

PowerShell may block `npm.ps1` under the computer's execution policy; `npm.cmd` works without changing that policy. On macOS/Linux, use `npm` in place of `npm.cmd`.

```powershell
npm.cmd run build
npm.cmd run preview
```

The production files are in `dist/`. Preview runs at **http://127.0.0.1:4173**. Stop a server with Ctrl+C.

## Included interactions

- Sticky navigation that hides on downward scroll, a mobile menu, and smooth section navigation.
- Skippable first-visit intro, cursor lighting, magnetic collection buttons, animated counters, floating eyewear, card tilt, scroll reveals, and a design-principles marquee.
- Animated category filtering, price sorting, color swatches, and an expandable full collection.
- Product dialog with front/detail views, video playback, color switching, thumbnails, and previous/next navigation.
- Name search with live results and an empty state.
- A shopping drawer with separate color variants, quantities, removal, subtotal, and browser-local persistence.
- Demonstration checkout and newsletter validation. No payment, email submission, shipping, or real order creation.
- Customer-story carousel and useful local information dialogs in the footer.

Dialogs trap keyboard focus, close on Escape/backdrop click, make the page behind them inert, and restore focus. Interactive controls include accessible labels and visible focus rings. Reduced-motion preferences disable continuous effects and video autoplay. Videos are mounted only when requested, modal modules are split into separate bundles, and below-the-fold images are lazy loaded.

## File map

```text
src/
  components/       Navigation, hero, cards, dialogs, cart, footer, motion details
  data/
    catalog.json    Product names, categories, prices, shapes, and descriptions
    products.ts     Typed product/media model and color palette
    navigation.ts   Shared navigation links
  hooks/            Pointer-driven tilt interaction
  lib/config.ts     Brand name, contact placeholder, currency, and formatting
  store/shop.ts     Persisted cart, validation, overlay, and notification state
  styles.css        Tailwind theme plus responsive component styles
  App.tsx
  main.tsx
public/media/       Original SVG and MP4 files, served locally
scripts/            Local media generation and Lighthouse auditing
tests/              Browser interaction, accessibility, and layout checks
```

## Change the brand or currency

Edit **`src/lib/config.ts`**. `BRAND.name` controls every displayed brand label and the document title; `BRAND.currency` defaults to `USD`. `formatPrice()` uses `Intl.NumberFormat`. Prices in `catalog.json` are numeric amounts, not currency conversions—update them if changing markets. The email is deliberately an `.example` placeholder.

## Add or edit products

Add an entry to **`src/data/catalog.json`** with a unique `id`, name, supported category, numeric price, description, shape (`square`, `round`, `aviator`, or `geometric`), tag, and `video` boolean. The supported categories are listed in `src/data/products.ts`.

`src/data/products.ts` exposes the requested model:

```ts
{
  id, name, category, price, currency, description,
  colors: [{ name, hex, media: [{ type: 'image' | 'video', src, poster? }] }]
}
```

Each product uses Obsidian, Silver, and Champagne by default. The local-media filenames follow `/media/{id}-{color}.svg`, `/media/{id}-{color}-detail.svg`, and `/media/{id}-{color}.mp4`. For production photography, change the media mapping to point at your own local assets. Give video entries an image poster. Add additional color records to `colorPalette` and corresponding illustration colors in the generator.

Regenerate the original placeholder illustrations and videos with:

```powershell
npm.cmd run generate:media
npm.cmd run generate:videos
```

The video generator uses installed Google Chrome and Playwright to record Canvas animations directly to MP4; no remote image/video service or FFmpeg installation is needed. The generator retries an empty recording if Chrome's encoder needs to warm up. A newer Chrome version with MP4 MediaRecorder support is required. To use another installation, adjust the Playwright launch settings in `scripts/generate-videos.mjs`.

## Verify

See [VALIDATION.md](VALIDATION.md) for the completed local checks and Lighthouse results.

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run test:e2e
```

Browser tests use installed Google Chrome and start or reuse the loopback development server. Tests cover category filtering/sorting, color changes, image/video navigation, every video file decoding, search, cart persistence and totals, unavailable/corrupt browser storage, demo checkout, newsletter validation, focus trapping, mobile navigation, and layout at 360, 768, 1280, and 1920 pixels. The suite also audits the page and shopping dialogs with axe-core. Test screenshots are saved to `artifacts/`, and the HTML test report is in `playwright-report/`.

For a local production Lighthouse audit, first run `npm.cmd run build` and leave `npm.cmd run preview` running, then execute:

```powershell
node scripts/audit.mjs
```

Reports are written to `artifacts/lighthouse-mobile.html` and `artifacts/lighthouse-desktop.html`. The audit uses the default Windows Chrome path; set `CHROME_PATH` to override it. Performance scores vary with the computer and background workload.

## Demo boundaries

Product imagery, pricing, material/lens descriptions, and customer stories are illustrative, with no invented clinical certifications or patient outcomes. Consult an eye care professional before purchasing real prescription eyewear. Cart data is saved under `optics-cart-v1` in this browser's localStorage; the intro preference uses sessionStorage. The newsletter email is neither saved nor transmitted. All checkout actions show a demo message.
