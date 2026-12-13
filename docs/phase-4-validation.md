# Portfolio engineering review · 13 December 2026

All 14 permanent local tests passed. The production build and ESLint passed. The approved scope ends at local validation. No changes were committed, pushed or deployed.

## Changes across the four phases

| Phase | Audit references | Outcome |
| --- | --- | --- |
| 1 · Accuracy | C01, C02, C04, C05, H08–H12, M18 | Confirmed the Navanta Exim role and dates, corrected résumé and profile details, removed misleading destinations and aligned project evaluations with their evidence. The internship certificate stayed unchanged. |
| 2 · Function and layout | C03, H01, H02, H04–H06, M05 | Restored visible galleries, addressable project details, scroll history, wrapping card actions, full certificate previews, keyboard dialogs and mobile navigation. |
| 3 · Presentation | H03, H07, H12, H13, M12, M13, M17, L05 | Clarified the introduction, used actual project screenshots, selected three featured projects, added case-study context, presented the IEEE paper, connected skills to implementation examples and removed the blocking intro. |
| 4 · Engineering | M01–M04, M06–M11, M15, M16, M20, applicable L01–L10 cleanup | Added responsive assets, deferred code, accessible states, recovery paths, static metadata, test coverage and cleanup. Retained the dark theme, red accent, logo and existing React/Vite stack. |

The Phase 4 starting point was the saved Phase 3 working tree. Its rebuilt entry JS and CSS filenames matched the original measurement. Byte comparisons confirmed that the project, credential and internship data, résumé, internship certificate and academic certificate stayed unchanged through Phase 4. The earlier résumé and data corrections are still visible against Git HEAD.

## Performance

Five cold visits per route, size and build in separate Chromium 155 contexts. The old and new builds alternated on two local Vite preview servers. There were 60 visits in total with no artificial CPU or network throttling. The small viewport used mobile touch emulation. Both used device scale factor 1. Values are medians. Transfer covers encoded response bodies including the document, excluding headers. FCP measures first contentful paint and LCP measures largest contentful paint. Paint and layout shifts were sampled through 450 ms after network idle.

| URL | Width | Before → after bytes | Reduction | FCP ms | LCP ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| / | 375 | 1,843,565 → 179,145 | 90.3% | 52 → 52 | 52 → 52 |
| / | 1366 | 1,843,565 → 230,541 | 87.5% | 56 → 56 | 108 → 64 |
| /projects | 375 | 2,376,429 → 186,386 | 92.2% | 52 → 56 | 60 → 60 |
| /projects | 1366 | 2,376,429 → 186,386 | 92.2% | 68 → 68 | 116 → 76 |
| /projects/trainwise | 375 | 5,157,270 → 192,887 | 96.3% | 56 → 68 | 208 → 68 |
| /projects/trainwise | 1366 | 5,157,270 → 234,265 | 95.5% | 76 → 92 | 260 → 104 |

The interrupted implementation showed mobile LCP of 380 ms for Projects and 664 ms for TrainWise. The corrected build avoids separate route and project loading screens, preloads only the relevant project chunks for direct requests and omits the entry animation on direct detail visits. Opening a project from a card still animates. Reserving the gallery aspect ratio eliminated a 0.103 laptop TrainWise shift observed in four of five intermediate runs. Every final measured load had CLS 0.

The entry shrank from 438,436 to 402,595 JS bytes, or 138,475 to 130,813 gzip bytes. Summing all 10 JS files yields 448,677 raw and 148,055 gzip bytes. The whole application grew while the entry shrank. Direct TrainWise JS went from 138,475 to 138,679 encoded bytes. Its images fell from 5,015,510 to 50,637 bytes on mobile and 92,015 on laptop. Full-resolution originals remain linked.

First paint regressed by 4 ms on mobile Projects and 12–16 ms on TrainWise. Local LCP improved or held steady across the six comparisons. These are short lab samples. Production caching, field Core Web Vitals, real-user INP and Lighthouse scores were not measured.

## Browser and accessibility record

- Ran `npm test` with Playwright 1.63.0 and installed Chromium 155.0.8059.84 against a fresh Vite 7.2.1 production build. All 14 tests passed, none skipped. Ran `npm run lint` with zero warnings allowed and `git diff --check`.
- Tested 375 × 812, 430 × 932, 768 × 1024, 1366 × 768 and 1920 × 1080. Each size covered all seven routes, five direct project URLs and the certificate dialog. The normal route and dialog matrix recorded no console errors, page exceptions, unexpected HTTP failures or detected horizontal overflow.
- Checked gallery image height, thumbnail selection, full-size targets, keyboard wrapping, Escape, focus return, filters, all 24 evidence destinations, résumé download bytes, PDF signatures, profile links and clipboard success and failure. Clipboard responses and unavailable resources were simulated. Tests did not send messages or establish current uptime of third-party sites.
- The three touch sizes exercised the menu, skip link, retained project filters, Back and Forward and outside dismissal. Scroll checks wait for the target DOM, closed dialogs, matching title and stable layout frames. The animated Credentials regression uses the filter unique to that page because the paper also appears on Home.
- A separate run with motion enabled covered all five sizes, six destinations from the bottom of Home, return scroll, three homepage project triggers, all five listing triggers, filters and restored focus. Navbar fit was checked at 13 widths between 320 and 1920 px.
- axe-core 4.11.1 ran 65 scans using WCAG 2 A/AA, 2.1 A/AA, 2.2 AA and best-practice tags. No violations were reported. Two incomplete rule types required additional review. Automated checks alone cannot establish WCAG conformance.

### Manual review and limitations

1. **Contrast.** The [WCAG minimum contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) calls for at least 4.5:1 for ordinary text. White over the primary gradient measured 5.19:1 and 7.01:1 at its stops. Soft gray over #222222 measured 5.87:1, red over #3b2020 measured 5.20:1 and muted text over #222222 measured 9.41:1. The latter three are conservative test pairs.
2. **Complex backgrounds.** A separate Chromium check hid glyph fill temporarily, sampled nine background pixels per rendered text rectangle and compared computed text colors. It covered 762 rectangles across seven routes and an unknown page at 375 and 1366 px. The lowest sampled ratio was 5.76:1. This supplements axe’s incomplete color-contrast findings. It excludes text inside images, SVGs, the PDF viewer and untested interaction states.
3. **Focus and motion.** Reviewed rendered mobile and desktop layouts, focus outlines, readable buttons and visible galleries. Keyboard checks exercised skip navigation, menus and dialogs. The suite uses reduced motion for the main matrix and separately tests animated navigation.
4. **PDF frame.** The résumé renders as one page with selectable text. Its PDF lacks a structure tree and is untagged. Open and Download provide access outside the iframe. Screen-reader reading order and native PDF viewer accessibility remain unverified. Leave the PDF unchanged until a separate document change is authorized.
5. **Further review.** Test current Safari and Firefox, a physical touch device and a screen reader before claiming cross-browser or assistive-technology coverage. Recheck external destinations near application time. Keep the synthetic payment context, CineSense regressions and possible TrainWise training overlap visible.

## Routing and production checks

All 12 indexable HTML responses were parsed without executing React. Checks covered unique titles and descriptions, absolute canonical and Open Graph URLs, Twitter cards, image availability, structured data, route-specific preloads and MIME types. The sitemap parsed as XML with the 12 expected locations. Robots returned text and referenced the canonical sitemap. Unknown paths including an invalid project returned HTTP 404 with noindex and recovery navigation locally. A missing image also returned 404.

The [Vercel configuration](../vercel.json) uses the Vite preset, npm build, dist output, [clean URLs](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) and [no trailing slash](https://vercel.com/docs/project-configuration/vercel-json#trailingslash). There is no catch-all SPA rewrite. Ajv accepted the configuration against the downloaded [Vercel schema](https://openapi.vercel.sh/vercel.json). Schema self-validation was disabled because the provider’s draft-04 declaration conflicts with numeric exclusiveMinimum in unrelated function trigger definitions. The configuration itself was validated. Local preview supplies a 404 handler and cannot certify Vercel edge behavior.

After explicit approval for a deployment, verify direct loads and refreshes of every URL, extension and trailing-slash redirects, custom 404 body and status, missing assets, sitemap and robots contents and MIME types, PDF delivery, canonical host, social unfurling and real-network performance. Confirm the dashboard has no conflicting routing overrides. The generated HTML contains static metadata and React still renders the page body.

## Phase 4 file inventory

Paths below are relative to the repository root.

| Files | Purpose |
| --- | --- |
| README.md, docs/phase-4-validation.md | Setup, measurements, review and deployment checks |
| package.json, package-lock.json, eslint.config.js | Scripts, tests, lint coverage and dependency cleanup |
| index.html, vite.config.js, vercel.json, scripts/metadata.mjs, src/data/metadata.js, src/ui/RouteMetadata.jsx | Generated and client metadata, preloads, clean URLs and local 404 handling |
| scripts/images.mjs, src/data/images.js, src/ui/ResponsiveImage.jsx, public/responsive/ | Responsive generation, loading and fallback. The image map defines all 34 new WebP files |
| src/App.jsx, src/index.css, src/ui/RouteBoundary.jsx, src/ui/PageWrapper.jsx, src/ui/Section.jsx, src/ui/Button.jsx, src/ui/theme.js | Routing, error handling, landmarks, focus, motion and contrast |
| src/components/Hero.jsx, IntroScreen.jsx, Navbar.jsx, CTASection.jsx, EducationSection.jsx | Portrait and logo delivery, navigation, heading structure, motion and unused imports |
| src/components/Projects.jsx, ProjectDetailModal.jsx, ProjectGallery.jsx | Filters, accessible controls, separated gallery state, intrinsic ratios and thumbnails |
| src/components/Credentials.jsx, CredentialDetailModal.jsx, Resume.jsx, Contact.jsx | Heading order, filter semantics, deferred certificate preview, PDF and clipboard fallbacks |
| tests/portfolio.test.mjs | Permanent browser, accessibility and metadata regression suite |

Removed unused components under src/components (About.jsx, Certifications.jsx, Footer.jsx, Header.jsx), src/ui (Card.jsx, GlowButton.jsx), src/context/IntroContext.js and src/assets/react.svg. Removed public/assets/ham.webp, public/images/cinesense.png and obsolete files under public/images/projects (adaptive-payment-recovery.png, cinesense.png, studyflow.png, sweta-enterprises.png and sweta-logo.png). The active public/images/studyflow.png is a separate file. No active certificate, original screenshot, logo or portrait was removed.

Playwright and axe-core are development-only. Removed react-typed, direct Tailwind and PostCSS tooling, Autoprefixer and the unused Tailwind initialization command. No runtime dependency was added.
