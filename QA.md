# Verification record

## Production domain restriction, December 17, 2026

- Analytics now initializes only on the exact hostname `rosetreepsychology.com` over HTTP(S). Domain assignments remain unchanged, so the Vercel address can serve the same code without collecting visits after this change is deployed.
- Chromium verified one page-view POST on four representative English and Russian pages at the production hostname. All requests were intercepted locally using the previously fetched Vercel script; no test traffic reached the live site.
- Ten excluded hostnames, including the project alias, generated deployment and branch URLs, preview subdomain, `www`, a lookalike hostname, localhost and IPv4/IPv6 loopback addresses, produced no analytics requests. Direct-file access also remained untracked. No JavaScript errors occurred.
- Syntax and whitespace checks passed. Both privacy pages and README now describe the hostname restriction. The change is not yet deployed and does not remove previously recorded visits.

## Vercel Web Analytics, December 17, 2026

- Confirmed Web Analytics is enabled on Vercel project `tree` and its live `/_vercel/insights/script.js` returns HTTP 200 JavaScript.
- Added one deferred shared analytics loader to all 41 English and Russian HTML pages. Parsed every page to verify its relative script path and checked JavaScript syntax and whitespace.
- Chromium loaded all 41 pages under an intercepted hosted origin using the actual script fetched from Vercel. Each page produced exactly one POST to `/_vercel/insights/view` with the correct page URL and no custom event. The collector was intercepted locally; these checks sent no test events to Vercel. Automated-browser detection was disabled only inside this intercepted test context.
- Confirmed localhost, a `.localhost` subdomain, IPv4 and IPv6 loopback previews do not load analytics. The homepage also works directly through `file://` without an HTTP request. Hosted-page checks reported no JavaScript errors or unexpected asset requests.
- Updated English and Russian privacy copy, metadata and structured data to describe page-view analytics while keeping garden content local.
- These source changes have not been deployed. Live event ingestion and dashboard counts remain unverified; the Analytics count API returned `Web Analytics not found` despite the enabled project setting.

## Earlier checks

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

## Manual blending stages

- Replaced the former autoplay, play/pause button and slider with previous and next arrows plus a stage counter. Earlier playback checks in this record describe the superseded version. Artwork, matching explanations, stage guides and gentle manual transitions remain.
- All 36 stage/layout combinations at nine desktop, tablet and mobile sizes fit vertically without horizontal page overflow. The smallest viewport is 320 × 568. Mobile separation is reduced so the final-stage specimens remain on screen without clipping.
- An independent 20-state check waits for transitions to finish and confirms native Enter/Space activation, disabled endpoints, matching counters and explanations, live announcements, 44-pixel controls and no automatic advancement. Reduced motion and the readable no-JavaScript fallback pass.
- Eight HTTP accessibility audits cover all four stages on desktop and mobile, with no WCAG A/AA violations, script errors or failed requests. Reduced motion is enabled for these audits to inspect settled styles rather than transient entrance frames.
- JavaScript syntax and application whitespace checks pass. No em dashes were added.

## Distinct Self illustration

- Self now uses three realistic fern fronds fanned from a shared base instead of repeating the overview's rose, bud and thorn arrangement. The original three response explanations are unchanged. The new transparent asset is local, and the overview HTML and stylesheet remain unchanged.
- Sixty independent activations across desktop, 390-pixel mobile, 320-pixel mobile and reduced motion pass: marker clicks, artwork silhouette clicks, native buttons and SVG Enter/Space. Only the chosen frond reaches full color, with no initial selection and gentle unselected hotspot pulses.
- All tested states fit within the viewport. No-JavaScript mode keeps all explanations readable and all fronds visible. No asset failures or script errors occur. Desktop and mobile screenshots were reviewed.

## IFS-first homepage

- Replaced the tall tree hero with a broader photographic rose, leaf and petal study, closer to the copy. The Explore IFS link remains prominent without requiring a preview selection. Other explorations are presented as secondary routes below. The IFS overview and Self page are unchanged by this refresh.
- A hierarchy refinement reduces the desktop page title from 56 to 32 pixels and enlarges changing explanations from 14 to 22 pixels. Mobile explanation text is 17 or 18 pixels. The latest composition centers the artwork and removes the introductory instructions and duplicate controls row. Native image buttons carry filled 58-pixel desktop and 46-pixel mobile markers with attached labels and gentle discovery rings. The response area is collapsed initially, then expands after selection and retains its height between choices.
- Two hundred and ninety-five independent checks pass across twenty initial/selected states at five desktop/mobile sizes, including 320 × 568. The primary link, active explanation and native image controls remain above the fold without horizontal overflow. The artwork is centered, the initial response height is zero, and all marker centers hit the intended button. After the first reveal, the explanation and link retain their positions between choices.
- Initial artwork is pale and unselected. Whole-specimen highlighting, actual marker and image clicks, native Enter/Space, guide navigation, browser Back and the mobile menu pass. Three no-JavaScript cases remain readable with full-color artwork; reduced motion disables animation.
- Three HTTP accessibility audits report no axe violations, script errors or failed requests. Desktop and mobile screenshots were reviewed. Existing shared styles and interaction scripts remain unchanged.

## Windows Chrome navigation follow-up

- Reproduced the reported flashing in Windows Chrome 159.0.8154.59 using the actual `file://wsl.localhost/Ubuntu/home/boris/tree/` path and an isolated browser profile. Cross-origin font preloads failed, fonts changed after snapshots, and the browser intermittently rejected the late transition opt-in.
- Moved transition opt-in into each page's initial inline style and embedded the original fonts in one shared render-blocking stylesheet. Outgoing page and shared navigation snapshots remain visible beneath a 420 ms crossfade. An outgoing-only contents rail fades away, and a stable scrollbar gutter prevents horizontal navigation shifts.
- Verified 20 ordinary Windows UNC transitions across desktop, mobile, no-JavaScript, browser Back and contents-rail changes. Also exercised six requests each for reduced motion, forced-transition skipping and rapid navigation. Request failures, browser errors and warnings are absent. All 33 recorded first-contentful-paint observations have the correct fonts ready. Rapidly interrupted transitions may be skipped normally, without preventing navigation.
- A separate HTTP check delays the font stylesheet by 1.2 seconds. The incoming navigation remains at the same horizontal position through font readiness, rather than swapping font metrics after the transition.
- Reran 109 file/HTTP transition checks, 59 menu checks and all 44 page accessibility audits without failures. Embedded font bytes match the three original WOFF2 files exactly.

## About page arrival and desktop fit

- The homepage's About Olga link opens the About page without a fragment. The former profile target is removed, so older bookmarked profile fragments no longer jump past the introduction. Native navigation and the accessible skip link remain intact, without JavaScript scroll overrides.
- All 133 independent checks pass across eleven layouts. Main content fits within 720 pixels on desktop, retaining the 195 × 260 portrait, 14-pixel biography and 44-pixel links. Mobile keeps its existing layout and readable type, with no horizontal overflow.
- File and HTTP arrivals start at the top from both the homepage link and the old profile fragment, including no-JavaScript and reduced-motion cases. Five HTTP accessibility audits report no axe violations, browser errors or failed requests.

## Mobile IFS exploration and chapters

- Replaced the previous inline and floating Contents controls with one sticky Chapters strip across all twelve IFS pages. It opens a grouped bottom sheet with the current chapter highlighted, 44-pixel links, safe-area padding and an accessible close button. The earlier mobile drawer results describe the superseded layout.
- The phone overview uses native image buttons with fixed 48-pixel markers and attached labels. Artwork starts pale and unselected. A selection colors the whole specimen and opens a larger explanation directly below it. The initial instructional panel and duplicate controls are removed on phones; the explanation holds its height between choices. Supporting reading remains open.
- Fifty-four independent mobile activations pass across 320, 375, 390, 430 and 600-pixel widths and reduced motion. Marker hits, touch, Enter/Space, whole-form selection, stable response height, no horizontal overflow and readable no-JavaScript content pass. Twelve desktop state screenshots remain pixel-identical to the pre-change baseline, with no geometry changes.
- Compact chapter spacing accounts for the new navigation strip at short viewport heights without shrinking body text, artwork or 44-pixel choice buttons.
- All 102 chapter states at 320 × 568 and 375 × 667 keep their artwork, feedback, controls and complete interaction section within the viewport. Twenty-eight sheet configurations and twenty-four actual chapter navigations pass, including tablet, landscape and the desktop breakpoint.
- Fourteen local HTTP accessibility audits report no axe violations, JavaScript errors or failed asset requests. Keyboard focus containment, Escape, backdrop dismissal, focus restoration, current-chapter visibility and sticky-strip access pass. Automated Chromium checks do not replace testing on a physical iPhone; the available WebKit runner could not start because required host libraries are missing.
- Ninety focused navigation checks pass, including Back/Forward, reloading an open sheet, preserving the outgoing sheet during chapter navigation, Back-to-top, modified clicks and focus restoration across the desktop breakpoint. File URLs, no-JavaScript and reduced-motion cases pass. JavaScript syntax and whitespace checks pass, all 1,100 local references resolve and no em dashes occur in project text.

## Social previews, SEO and answer-engine metadata

- All 22 pages pass static checks for unique titles and descriptions, exactly one canonical URL, matching Open Graph/Twitter metadata, image dimensions and alt text, and indexing/snippet directives.
- Every JSON-LD graph parses. WebSite, WebPage, ImageObject, Article and breadcrumb references agree with canonical URLs. All 22 canonical URLs match the sitemap, and robots rules allow the pages and sharing image. All 1,100 local asset/link/fragment references resolve.
- The IFS overview's eight structured questions and complete answers match visible HTML exactly; their new heading anchors resolve. No professional authorship, review, dates or service claims were added. HTML bodies outside the homepage and overview remain byte-for-byte unchanged.
- Local HTTP Chromium checks load all 22 pages with JavaScript disabled and read their social tags and JSON-LD from the document head. The homepage definition and all eight IFS answers remain visible without JavaScript.
- The new `assets/images/social-preview.png` returns HTTP 200 as `image/png` locally and measures exactly 1200 × 630 pixels (862,425 bytes). The finished image was visually inspected for legibility, spelling and composition.
- Desktop (1440 pixels) and mobile (390 pixels) browser checks cover the homepage and IFS overview. No horizontal overflow, JavaScript errors, HTTP errors or failed requests occur. The homepage rose interaction still works. Four axe-core WCAG A/AA checks report zero violations; screenshots of the revised supporting introduction were inspected.
- `git diff --check` passes. These are local checks, not certification of a live Vercel deployment, third-party sharing previews, search indexing, rich results or answer-engine citations.

## Partial Russian translation

- The preceding social-preview and metadata work was committed as `462d252` before translation began. Russian covers only the homepage, IFS overview and eleven IFS chapters: thirteen new pages. The requested Russian Wikipedia article informed terminology; explanations were translated and simplified from the existing English copy.
- A byte comparison against that commit confirms all 22 English documents are unchanged after removing the language toggle and its stylesheet reference from the thirteen paired pages. All 45 original assets remain byte-identical. The Russian copies preserve 186 image and SVG geometry elements, original interaction identifiers, and shared layout styles.
- Seven English homepage viewport comparisons, from 320 to 1440 pixels, preserve the positions and dimensions of the header, navigation, hero, artwork, primary link and following section exactly. The toggle occupies existing header space. Russian desktop and phone screenshots were inspected.
- All thirteen Russian pages fit five viewport widths without horizontal overflow or header collisions: 65 layout checks. Shortened Russian chapter explanations also keep the complete interaction section within the initial viewport at 320 × 568, 375 × 667 and 390 × 844. The check includes hidden panels that reserve the maximum feedback height. No original styles or artwork were resized to make the translation fit.
- The local HTTP sweep passed 141 translated interaction states, 26 matching-page language-switch trips and 24 mobile chapter-sheet checks, including Escape and focus restoration. All thirteen Russian pages also passed file-based language round trips with JavaScript disabled. Links to untranslated sections are marked EN; the original routes remain available.
- The Russian pages were audited at mobile and desktop sizes. Follow-up checks corrected narrow Eight Cs labels and inherited mobile breadcrumb hit-area warnings; the final thirteen focused axe-core audits report zero WCAG A/AA violations. The Russian-only hit-area adjustment leaves text geometry and screenshots unchanged. The corresponding existing English breadcrumb warning was reproduced and left untouched as requested. See the earlier sections for historical audits before the current chapter navigation layout.
- Static checks pass for all 35 unique page titles, canonical URLs and sitemap entries; all 1,894 local asset, page and fragment references resolve. All thirteen language pairs have reciprocal sitemap alternates. The Russian overview's eight JSON-LD answers exactly match its visible answers. Existing English metadata, robots rules and redirect entries remain unchanged.
- There were no JavaScript exceptions or HTTP errors in the HTTP sweep. Four lazy homepage image requests were cancelled when navigating away during rapid language-switch checks; these were `net::ERR_ABORTED`, not missing resources. All referenced image files resolve. Local Cyrillic fonts are embedded for offline use, and the shared social preview image is unchanged.
- Localized JavaScript syntax and `git diff --check` pass. These checks do not certify a professional translation, physical-device behavior, live hosting, indexing or third-party social previews. No deployment was performed.

## Temporarily hidden explorations

- Inner Garden, Emotions and Nervous System remain on disk for later restoration. Across all 35 pages, 146 links to these sections now have explicit temporary-visibility markers and the native `hidden` attribute. Both homepage card sections and the three Explore directory rows are hidden as complete containers. The remaining directory entries lead to IFS and everyday-life stories.
- The three preserved pages use `noindex, follow` and their URLs are omitted from the sitemap. All 32 active sitemap URLs and 78 language-alternate annotations remain valid. English homepage, shared site and Explore metadata describe the available content. All JSON-LD still parses.
- Twenty-four browser checks cover six representative English/Russian pages at 390 and 1440 pixels, with and without JavaScript. No temporarily hidden links or cards are visible, no horizontal overflow occurs, and primary navigation contains the three available links. Mobile menu open/Escape behavior and the homepage language controls remain intact. There are no JavaScript exceptions.
- Desktop and mobile screenshots were inspected. All existing assets, including images, stylesheets and interaction scripts, remain byte-identical to `b094862`. Whitespace checks pass. Restoration steps and the pre-hide commit are recorded in `README.md`.

## Russian across the visible site

- Added Russian About, Contact, All Explorations, Everyday Life, Further Reading and Privacy pages. All nineteen visible routes now have an English/Russian pair. The three paused sections remain hidden and excluded from the sitemap.
- Russian navigation uses ordinary relative links throughout: header, wordmark, footer, breadcrumbs, directory and related links. Only the explicit EN toggle leaves Russian for an English page. External reference publications retain their original titles where useful. No language JavaScript, storage, session memory, browser detection or automatic language redirects were added.
- Compared every English document with a snapshot taken after the sections were hidden. All 22 are byte-identical after removing only the toggle and stylesheet reference added to the six newly paired pages. English privacy text is unchanged. All 55 pre-existing assets, including artwork, fonts, CSS and interaction scripts, match the snapshot hashes.
- Twenty-four browser geometry comparisons verify that the six newly paired English pages retain the positions and dimensions of their header, navigation, main content, headings, footer and applicable profile/reading sections at 320, 390, 900 and 1440 pixels. Forty Russian layout checks cover those pages and the eight story selections, with no horizontal overflow, overlapping language controls, clipped button labels or exposed paused sections. Final Russian heading refinements were also visually checked.
- Seventy-six language-toggle round trips cover all nineteen pairs through local HTTP and file URLs, with JavaScript both enabled and disabled. Twenty-eight multi-page journeys stay in Russian through navigation and reloads. The no-JavaScript sweep includes 38 round trips. No cookies or local/session storage entries are created.
- All 48 story perspective selections pass across mobile and desktop, using the existing interaction scripts and translated HTML. Twelve axe-core audits of the new Russian pages report zero WCAG A/AA violations. No JavaScript exceptions or HTTP errors occurred in the browser sweep.
- Static checks pass for all 41 unique page titles and descriptions, localized social metadata and JSON-LD, 38 active canonical sitemap entries and nineteen reciprocal language pairs. All 588 Russian local links and fragments resolve. The three paused pages retain `noindex`. Six Russian clean-URL redirects were added; they keep the same language.

## Russian social sharing preview

- All nineteen Russian pages reference the separate `assets/images/social-preview-ru.png` in their initial Open Graph, Twitter and JSON-LD metadata. Russian alt text and captions match the card's copy; the ImageObject has a distinct `/ru/#social-preview` ID and `inLanguage: ru`.
- The generated Russian card was visually inspected for Cyrillic spelling, readable typography and botanical composition. Its actual 1731 × 909 dimensions match every Russian image metadata entry. The English image remains 1200 × 630.
- All 22 English HTML files and 54 pre-existing runtime assets are byte-identical to the snapshot taken before this task. All nineteen Russian documents differ only in social-preview metadata; their bodies are unchanged.
- Eighty-two local HTTP checks cover all 41 canonical and explicit `index.html` URLs, including configured redirects. Both social images return HTTP 200 as `image/png`, with bytes matching their local files. These checks read raw HTML without executing JavaScript. JSON-LD and whitespace checks pass. No deployment or live social-cache refresh was performed.

## Relative sharing URLs and refreshed filenames

- Investigated the reported portrait preview on `https://tree-ten-rho.vercel.app/ru/`. Vercel was serving commit `584f073`, but its declared Russian image URL on the future production domain returned HTTP 404 as HTML. The same original image path on Vercel returned HTTP 200 as PNG and matched the local image hash. The production domain was still serving a separate GoDaddy site.
- At the owner's request, all 41 pages now use root-relative sharing page and image URLs. English pages reference `/assets/images/social-preview-en-v2.png`; Russian pages reference `/assets/images/social-preview-ru-v2.png`. The new filenames change the image URLs without altering either image. Original files remain available for cached links.
- All 41 documents differ from the pre-fix snapshot only in the six intended metadata URL changes. Page bodies, canonical URLs, production entity IDs, sitemap, robots, scripts and styles are unchanged. All JSON-LD parses and image dimensions match the PNGs.
- Eighty-two local HTTP page checks exercise 41 pages with each of the Vercel and future-production Host headers. Standard URL resolution keeps every sharing page/image URL on the supplied origin; four image requests return HTTP 200 as PNG with the expected bytes. These checks do not execute browser JavaScript or emulate a sharing service's parser. Independent metadata review and `git diff --check` pass.
- No deployment or sharing-app cache refresh was performed for this fix. Relative Open Graph URLs are an explicit owner preference; some sharing services require absolute URLs. Renaming an image does not guarantee that a service immediately refreshes previously cached page metadata.

## IFS content and hotspot alignment, December 16, 2026

- Audited all twelve IFS pages in both languages: page and navigation names, introductory text, artwork labels, accessible control names, response headings, examples and supporting explanations. The existing controls targeted the intended panels; the main problems were unclear relationships, inconsistent visible terminology and stale artwork descriptions.
- The overview now defines Protectors before explicitly identifying managers and firefighters as protective roles. Exiles descriptions focus on the exiles themselves. The Protectors chapter explains those relationships in both languages, while the Self chapter distinguishes parts' worry and pressure from Self's curious response.
- Russian Eight Cs petals, buttons and response headings now use the same full quality names, with definitions before the examples. The Russian phone layout uses three columns. Corrected the Russian contribution example and Self-leadership explanation, aligned the polarization escape labels, clarified care for the exile, and removed the obsolete weighted-branch reference from Burdens.
- The Exiles chapter now follows the approved overview picture assignment: thorned stem for the exile and rosebud for protectors. Each artwork retains its matching shape, marker and hit region. The earlier removal of visible interaction prompts is preserved.
- Terminology was cross-checked against the IFS Institute's [model outline](https://ifs-institute.com/resources/articles/internal-family-systems-model-outline) and [Eight Cs reference](https://ifs-institute.com/sites/default/files/inline-files/8%20C%27s%20of%20Self%20v1.pdf). These checks concern educational terminology and presentation, not treatment efficacy or clinical review.
- Static checks pass for all 24 page titles/languages/current chapters, 166 named controls and response targets, 486 local asset references, JSON-LD parsing and the removal of visible interaction prompts. Both languages retain corresponding choice IDs and page routes.
- Local Chromium checks pass at 320 × 568, 390 × 844 and 1440 × 900: 72 page loads, 534 control activations including 66 keyboard checks, and 24 blending-stage checks. No JavaScript errors, failed asset requests, horizontal overflow, overflowing button text or out-of-bounds artwork labels were detected. Twelve focused final checks cover the revised overview descriptions, picture assignments and final Russian definition copy. Desktop and phone screenshots were visually reviewed.
- `git diff --check` passes. These checks were local; no deployment was performed.

## IFS exploration links and quieter emphasis, December 16, 2026

- Removed the duplicate choice-button rows from all 22 selectable IFS pages in English and Russian, on both desktop and mobile. Blending retains its previous/next stage navigation. Hotspots remain the selection controls.
- Added 18 destination-specific links across both languages. Each appears only in the selected explanation when a distinct, relevant chapter exists; the introduction and examples without a deeper destination have no link. Links preserve the current language and work as native links without JavaScript.
- The links use 14-pixel sage text and a fine underline, with no filled background or repeating animation. A single gentle appearance effect respects reduced motion. Response headings and key overview summaries gain a slim sage rule and green tone; their font sizes remain unchanged.
- Added responsive 44-pixel SVG touch targets above the artwork. Testing caught adjacent petals intercepting taps; placing the targets above the specimen shapes corrected this. The overview's existing 48-pixel native phone controls also receive taps across their visible markers. English and Russian scripts share identical target handling, with Enter/Space support preserved on the named controls.
- Static checks pass for all 24 IFS pages, 18 valid language-preserving destinations and 80 named SVG hotspots. No duplicate choice rows or references to the removed text controls remain in the IFS artwork's accessible descriptions.
- Chromium checks pass at 320 × 568, 390 × 844 and 1440 × 900: 72 page loads, 240 hotspot selections, 1,200 center/edge hit checks, 66 keyboard checks, 54 real chapter navigations with Back, and 18 Blending stage changes. Hidden links cannot take focus; no links appear before selection. No JavaScript errors, failed requests or horizontal overflow were observed. All 24 pages retain readable explanations and relevant links with JavaScript disabled.
- Fourteen final checks verify the restrained link styling, unchanged desktop/mobile heading sizes, reduced-motion behavior, selection across breakpoint changes and 44-pixel targets after resizing. Desktop and phone screenshots were visually inspected. JavaScript syntax and `git diff --check` pass. These are local checks; no deployment was performed.

### Self link follow-up

- All three Self response panels now link to the Eight Cs in English and Russian, bringing the total to 22 contextual links. The introduction still has no link before selection.
- Focused Chromium checks pass for all 12 subsection selections and navigations across both languages at 390 × 844 and 1440 × 900. Each selection shows exactly one correctly localized link to its language's Eight Cs page.

## Practitioner profile and contact refinements, December 16, 2026

- Expanded the English and Russian About profiles with people and concerns, approaches, education and professional organizations, using the user-supplied background and provider biography. MA, MS, NCC and LPC appear in a compact suffix on Home, About and Contact; the About introduction explains the credentials in plain language.
- Membership is not presented as certification, and institutions without a specified qualification receive no invented degree or role. Executive counseling is labeled as work with leaders and executives, as clarified by the user. Profile configuration and static fallback content match in both languages.
- The requested About notices and Contact paragraphs are removed in both languages. Contact's heading and body share a left edge; its immediate-support text is unchanged. Sixteen Contact checks passed across four widths with and without JavaScript.
- Forty-eight profile checks passed across the six English/Russian Home, About and Contact pages at 320, 390, 768 and 1440 pixels, with and without JavaScript. Eight further About checks passed at the 600/601 and 850/851 pixel breakpoints. No horizontal overflow, clipped profile text or JavaScript errors were observed. Name suffixes remain smaller than names, and both Contact fallbacks remain usable.
- Desktop and phone screenshots were reviewed. Profile-script syntax, page structured-data parsing and `git diff --check` pass. These are local checks; no deployment was performed.

## IFS example context, December 16, 2026

- All eleven chapters in both languages keep fictional context with the selected copy. Seven shared situations now repeat in each applicable response instead of sitting under the page title. Managers and Burdens pair individual situations or beliefs with their explanations; Eight Cs definitions and examples are separated; Blending repeats the unanswered-message context at every step.
- Self and Parts separate character quotes from explanatory prose. Later responses also name relevant actions or concerns so they make sense when selected first. Headings, hotspots, chapter links and introductory definitions are preserved. Context uses a quiet label and smaller text, without increasing heading sizes.
- Chromium checks passed across 66 page loads and 246 hotspot/stage selections at 320 × 568, 390 × 844 and 1440 × 900. All selected panels display one localized example label and include context in their announcements. Forty-eight checks cover chapter-link visibility, keyboard focus and destination files. Artwork remains stable between selections, with no horizontal overflow or JavaScript errors.
- All 22 chapter pages retain visible examples without JavaScript. Ten focused phone checks passed after the final independent-response wording refinements. Desktop and phone screenshots were reviewed, and `git diff --check` passes. A site-wide scan of 89 text files found no literal or encoded em dashes. No deployment was performed.

### Simpler response hierarchy follow-up

- Reordered all 82 fictional responses across the 22 English and Russian chapter pages: heading, sentence-case example label, then copy. Headings use a slightly bolder weight at their existing sizes. Removed the vertical heading rule, uppercase label styling, quote accents and Eight Cs separator; scenario and explanation paragraphs share body typography. The Overview uses the same heading treatment.
- Static checks confirm that every response retains its original text, links and accessible labels, and introductory panels are unchanged. Chromium checks passed for 66 page loads, 246 selections, 48 link checks and all 22 pages without JavaScript at 320, 390 and 1440 pixels. Computed styles confirm the reading order, heading weight, absent rule and consistent paragraph typography. Twelve additional Overview selections passed on desktop and mobile in both languages.
- Desktop and phone screenshots were reviewed. No horizontal overflow or JavaScript errors were observed. The site-wide scan still finds no literal or encoded em dashes, and `git diff --check` passes. No deployment was performed.

## Limits and launch checks

Automated accessibility checks do not establish complete WCAG conformance. Manual screen-reader and broader browser/device review remain necessary. Screenshots and interaction checks used Linux Chromium and Windows Chrome; Safari and Firefox were not separately certified.

Static HTTP routes and configured redirects were exercised locally. Vercel production routing, domain ownership, deployment settings and real hosting logs still require verification on an actual preview. No deployment was performed and no hosted Lighthouse score is claimed.

Clinical review is pending. Olga Rozenbaum’s profile combines her published provider biography and user-supplied professional background. Independent credential verification, permission, site affiliation, authorship and endorsement have not been established. The existing `verified` configuration flag enables the real profile; it does not establish independent verification of the user-supplied additions. See `README.md` for content provenance, configuration and launch requirements.
