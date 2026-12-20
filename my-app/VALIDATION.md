# Local verification

Verified on this computer on December 21, 2026, using installed Google Chrome and local loopback servers. No deployment or cloud workspace was used.

- TypeScript and production build: passed (`npm.cmd run build`).
- ESLint: passed with no errors or warnings (`npm.cmd run lint`).
- Browser suite: 17 tests passed. Coverage includes filters, sorting, color selection, image/video navigation, all 13 MP4 files, cart quantities/totals/persistence, corrupt or unavailable storage, search, keyboard focus, newsletter validation, touch controls, normal/reduced motion, and the carousel.
- Responsive screenshots and overflow checks: passed at 360, 768, 1280, and 1920 pixels.
- Final accessibility recheck: no axe-core WCAG 2.1 A/AA violations on the page, search dialog, product dialog, or populated shopping bag.
- Browser console and page errors: none in the tested initial page and collection flow.
- External page requests: none in the tested initial page and collection flow.

## Production Lighthouse results

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Mobile LCP: 1.7 s. Desktop LCP: 0.3 s. Cumulative layout shift: 0.001 on both runs. These are local lab measurements and can vary with hardware and background workload.

Full reports: `artifacts/lighthouse-mobile.html` and `artifacts/lighthouse-desktop.html`. Responsive screenshots and mobile dialog/bag captures are also in `artifacts/`.

Development: http://127.0.0.1:5173

Production preview: http://127.0.0.1:4173

See `README.md` for setup, configuration, media generation, and verification commands. Checkout and newsletter submission are demonstrations; no payment, order, or email is sent.
