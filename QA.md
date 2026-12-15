# Verification record

Tested December 15, 2026 using the existing local Chromium, Playwright and axe-core tooling. These are development tools outside this project, not website dependencies.

## Verified

- All 22 pages open through `file://` with no JavaScript errors, missing local links or external runtime requests.
- All 22 pages fit widths of 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels without horizontal overflow: 176 layout checks.
- Browser screenshots were captured and visually inspected on desktop and mobile. Refinements brought the interactions above the fold, shortened repeated introductions and made supporting learning visible below the experiences without disclosure clicks.
- Each interactive page exposes an interactive control in the initial viewport at 390 × 844 and 1440 × 1000.
- All 376 primary interaction states fit their artwork, controls and immediate feedback within 1366 × 768, 390 × 844, 375 × 667 and 320 × 568 viewports. The final audit includes the contents rail, centered hero headings and redesigned Blending experience.
- All 22 pages pass automated axe-core checks at desktop and mobile sizes with zero reported WCAG 2 A/AA, 2.1 AA or 2.2 AA violations: 44 checks. Two initial contrast issues were corrected.
- Local links, fragment targets, unique titles, one primary heading per page, canonical URLs, JSON-LD parsing, sitemap entries and all configured redirect targets were checked.
- No em dash characters or encoded em dash entities remain in authored text files. The user-supplied PDF was left unchanged.
- Local resource measurements are development checks, not hosted-network or Lighthouse measurements. The pages use a solid cream background. The archived engraving exploration is not loaded by the website.

## Interaction coverage

- Homepage botanical selection and explanatory feedback.
- Inner Garden SVG and native button selection.
- Garden element creation, labels containing markup characters, recoloring, positioning, selection, removal, reset and reload privacy. User text remains text.
- Fictional three-plant example, prevention of overwriting an existing map, mouse dragging, real mobile touch dragging, arrow-key movement and synchronized position sliders.
- Exported garden SVG was downloaded, checked for escaped labels and opened as valid XML. Export contains no external assets.
- Emotion search, synonyms, no-result state, family filtering, individual detail selection and immediate visual caption feedback.
- All five nervous system circumstances and their changing descriptive caption.
- Eight Cs native controls with Enter and SVG petals with Space.
- Blending slider with keyboard End navigation.
- Blending autoplay dwell and cycling, central pause/resume, manual phase selection and dragging, offscreen and document-visibility pauses, reduced-motion default and live changes, and manual-only live announcements. All four phases keep the slider in a stable position.
- All 144 chapter links across the 12 IFS pages resolve locally. Mobile contents checks cover active-chapter visibility, forward/backward focus trapping, Escape, backdrop dismissal, focus restoration, viewport changes and readable no-JavaScript navigation.
- The floating mobile Contents control appears only after scrolling past the introduction. Touch, focus restoration and accessibility checks pass at 390, 375 and 320 pixels; the approved desktop contents rail is unchanged.
- Everyday story selection and perspective selection.
- Mobile menu opening and Escape dismissal.
- Menu navigation checked through `file://` and local HTTP, including delayed JavaScript: mobile menus remain hidden from the first frame and the introduction does not shift during initialization. Outgoing menus remain visible until navigation; selecting the current page avoids a reload. Modified clicks, same-page anchors, no-JavaScript links, focus restoration and desktop resizing remain functional.
- Desktop navigation fonts are ready by the first actual paint in the tested cold and warm loads. Browser Back restores usable menus; a simulated persisted `pageshow` also verifies cached-page focus and inert-state recovery, since the test browser did not use its back/forward cache.
- Native page transitions pass 109 checks across 16 file/HTTP, desktop/mobile, JavaScript/no-JavaScript and motion/reduced-motion scenarios. Forward and Back preserve an opaque outgoing snapshot beneath the incoming crossfade, with stable desktop navigation and initialized controls. Open mobile drawers remain visible in the outgoing snapshot. No blank midpoint or duplicate entrance animation was observed.
- Supporting-content scroll reveals remain visible by default and settle on keyboard focus, reduced-motion changes, printing and navigation. Fine-pointer hover effects do not change botanical transforms or touch controls.
- Public practitioner profile checked against the linked provider biography. No guessed personal email, practitioner photograph, booking flow or author/reviewer attribution.
- Updated profile pages checked at 320, 390 and 1440 pixels with no overflow, script errors or external runtime requests. Eight desktop/mobile accessibility checks pass; About and Contact retain the official profile link without JavaScript.
- The real portrait on Home and the shortened About page passes 16 viewport/JavaScript combinations and four accessibility audits. About places the practitioner profile in the first screen at 1440 × 900, 390 × 844 and 375 × 667. The portrait and name remain visible at 320 × 568, where the biography needs a short scroll. Static profile and portrait markup also work without JavaScript.
- Readable content without JavaScript: all eight qualities and all 30 emotional entries are present.
- Mobile touch interaction under reduced-motion preference.
- Hotspot discovery pulses, their settling after interaction and their absence with reduced motion.
- Dimensional botanical shading preserves all 30 emotion selections, six family filters and artwork or matching-hotspot selection. Gradient references resolve, and exported garden artwork remains self-contained.
- The photographic IFS overview passes 20 neutral/selected states across five desktop/mobile viewports. All hotspots start unselected with pale artwork and gentle pulses. Selecting one specimen restores only its full color; the other markers continue pulsing. Keyboard, actual artwork hits, hover previews, reduced motion and full-color no-JavaScript fallback pass. Transparent thorn padding no longer intercepts rose clicks.

The IFS overview's copy-first layout also passes 24 initial/selected states across six desktop, tablet and mobile viewports, including 320 × 568. Artwork, selected explanation and secondary controls remain within the first screen. Two additional accessibility audits report no violations, and all three explanations remain naturally stacked without JavaScript. The redundant illustration label and generic interaction heading are removed.

## IFS guide content and layout update

- Cross-checked the overview and all eleven chapters against the IFS Institute’s model outline and glossary, using the requested Wikipedia article as a secondary structural reference. Definitions and examples are original, plain-language explanations. This is an editorial accuracy check, not completed clinical review.
- Renamed the chapter and all twelve contents entries to Exiles. The Roles of parts group includes managers, firefighters and exiles without classifying exiles as protectors. Desktop chapter titles now lead with actual IFS terminology.
- The overview retains its pale, initially unselected artwork and whole-specimen selection. Its supporting sections use the homepage’s editorial spacing, serif lead copy and grouped pathways. The duplicated secondary sidebar is removed; all supporting explanations remain open.
- The revised overview passes 24 neutral/selected states across six viewport sizes, including 320 × 568, with artwork, copy and controls on screen. Two accessibility audits and the no-JavaScript fallback pass.
- The complete state sweep keeps all 176 IFS selections within the viewport at four desktop/mobile sizes. The broader 376-state sweep also keeps immediate feedback and controls on screen; a few unchanged Home and Emotions containers briefly extend a few pixels below the viewport during arrival motion, without clipping controls or feedback.
- All 144 contents links and twelve mobile drawers pass navigation, focus, Escape, backdrop, resizing and no-JavaScript checks. All 44 site accessibility audits pass, with no broken same-page anchors, invalid metadata or em dashes.
- The final 59 file/HTTP menu regressions pass. Hover feedback, scroll reveals, initially unselected IFS artwork and reduced motion pass. All 848 local asset and page references resolve.

## IFS chapter visual refresh

- All eleven chapters now share the overview's compact centered headings, photographic botanical forms, copy-first panels, solid cream canvas and open supporting content. The ten selectable chapters start with no selection; blending retains its animated demonstration and central pause control.
- The four-viewport sweep keeps all 176 IFS selected states, including immediate feedback and controls, within the first screen. The smallest viewport is 320 × 568. Desktop and mobile screenshots were reviewed, including the Eight Cs flower and four-choice layouts.
- All 74 choice states across desktop and mobile pass native-button and SVG Enter/Space checks. Only the selected specimen returns to full color; other hotspots continue pulsing. Twenty no-JavaScript cases and ten reduced-motion cases pass.
- Twenty HTTP accessibility audits at desktop and mobile sizes report no axe violations after arrival animation settles, with no page errors or failed requests. Immediate audits during the entrance opacity transition can produce transient contrast flags. Axe's local-file stylesheet re-fetches encounter browser CORS restrictions; the normal local page styles and interactions load correctly.
- Blending passes 32 phase/viewport states, manual and automatic playback, hidden/offscreen suspension, reduced-motion preference changes and persistent user pause. Its accessibility and no-JavaScript checks pass.
- Navigation regression checks pass: 59 file/HTTP menu cases, 144 contents links, twelve mobile drawers and 109 transition checks. Native navigation through Home, the overview and all eleven chapters reports no failed assets or script errors.
- JavaScript syntax checks pass. All 912 local page and asset references resolve, and no em dashes occur in project text.

## Windows Chrome navigation follow-up

- Reproduced the reported flashing in Windows Chrome 159.0.8154.59 using the actual `file://wsl.localhost/Ubuntu/home/boris/tree/` path and an isolated browser profile. Cross-origin font preloads failed, fonts changed after snapshots, and the browser intermittently rejected the late transition opt-in.
- Moved transition opt-in into each page's initial inline style and embedded the original fonts in one shared render-blocking stylesheet. Outgoing page and shared navigation snapshots remain visible beneath a 420 ms crossfade. An outgoing-only contents rail fades away, and a stable scrollbar gutter prevents horizontal navigation shifts.
- Verified 20 ordinary Windows UNC transitions across desktop, mobile, no-JavaScript, browser Back and contents-rail changes. Also exercised six requests each for reduced motion, forced-transition skipping and rapid navigation. Request failures, browser errors and warnings are absent. All 33 recorded first-contentful-paint observations have the correct fonts ready. Rapidly interrupted transitions may be skipped normally, without preventing navigation.
- A separate HTTP check delays the font stylesheet by 1.2 seconds. The incoming navigation remains at the same horizontal position through font readiness, rather than swapping font metrics after the transition.
- Reran 109 file/HTTP transition checks, 59 menu checks and all 44 page accessibility audits without failures. Embedded font bytes match the three original WOFF2 files exactly.

## Limits and launch checks

Automated accessibility checks do not establish complete WCAG conformance. Manual screen-reader and broader browser/device review remain necessary. Screenshots and interaction checks used Linux Chromium and Windows Chrome; Safari and Firefox were not separately certified.

Static HTTP routes and configured redirects were exercised locally. Vercel production routing, domain ownership, deployment settings and real hosting logs still require verification on an actual preview. No deployment was performed and no hosted Lighthouse score is claimed.

Clinical review is pending. Olga Rozenbaum’s published provider profile is cited for her professional title, training and education. Independent license verification, permission, site affiliation, authorship and endorsement have not been established. The `verified` configuration flag records a public-source check only. See `README.md` for configuration and launch requirements.
