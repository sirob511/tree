# Rose Tree Psychology

A static, interactive botanical publication about Internal Family Systems, emotions and the nervous system. Learning starts through interaction. Explanations are visible as you scroll below the experiences, without disclosure clicks. References are consolidated under Further reading.

## Open locally

Double-click `index.html`. No installation, build process, server or internet connection is required. All internal links explicitly reference `index.html`; assets and navigation use relative paths. External reading links naturally require internet access.

The project uses plain HTML, CSS and classic JavaScript. There are no frameworks, installed runtime packages, forms or accounts. Pages on `rosetreepsychology.com` use Vercel Web Analytics for page-view statistics; all other hostnames and local files skip analytics. Personal garden content stays in page memory.

## Temporarily hidden sections

On December 15, 2026, Inner Garden, Emotions and Nervous System were temporarily hidden at the user's request. They are intended to return later. Their pages, artwork, scripts and direct URLs are preserved.

Their navigation links, homepage cards, Explore directory entries and related links are marked with `hidden data-paused-section="…"` in both languages. The two homepage card sections are hidden as a whole, so no empty heading remains. The existing hidden-element styling handles this without JavaScript. The three preserved pages use `noindex, follow` and are omitted from the sitemap; the homepage, shared site description and Explore metadata now describe the available IFS content.

To restore them:

1. Find `data-paused-section` across the HTML files and remove that attribute together with its paired `hidden` attribute, including the homepage sections and directory rows. Do not remove unrelated `hidden` attributes used by interactive controls.
2. Change `noindex` back to `index` in the robots meta tag of `inner-garden/index.html`, `emotions/index.html` and `nervous-system/index.html`, and restore their three canonical URLs to `sitemap.xml`.
3. Review the homepage, WebSite and Explore descriptions so they describe the restored offering. Commit `b094862` contains the pre-hide descriptions and visible markup.
4. Add Russian versions of the restored sections before exposing their links, so navigation within `/ru/` stays in Russian. Check both languages, mobile menus, homepage cards, directory entries and related links, including with JavaScript disabled.

## English and Russian

All nineteen visible pages are available in English and Russian: the homepage, IFS overview and eleven chapters, About, Contact, All Explorations, Everyday Life, Further Reading and Privacy. Russian pages live under `ru/`. The three temporarily hidden sections remain preserved in English only.

Language follows the URL. Every visible internal page link on a Russian page stays under `ru/`, including the wordmark, primary navigation, breadcrumbs, footer and related links. The EN / RU toggle uses ordinary relative links to the equivalent page. This works without JavaScript and from local files. There is no language script, saved preference, browser-language detection or automatic redirect. A visit to an English URL opens English; switching to Russian keeps subsequent site navigation in Russian until the visitor uses the toggle again.

The language addition changes English documents only by adding the language toggle and its separate `assets/css/language-switch.css` to the nineteen paired pages. This control sits in the header's existing space. The temporary section visibility changes described above apply to both languages. All original images, stylesheets and scripts remain unchanged. Russian pages reuse the same artwork, structure and interaction controls, with localized text and shorter labels where necessary. The Eight Cs use the same full quality names on the petals and explanation headings in both languages. Each Russian explanation defines its quality before the everyday example.

Terminology follows the requested [Russian Wikipedia article](https://ru.wikipedia.org/wiki/Терапия_внутренних_семейных_систем), especially «части» and «Селф». The page text is a plain-language translation of this site's educational explanations. IFS remains the shared abbreviation, with ВСС introduced in the Russian definition. No professional translation or clinical review is claimed.

`assets/js/ru/` contains the four scripts that produce localized text: profile fields, general interface messages, chapter labels and blending announcements. Their behavior matches the English scripts. When changing an interaction in the future, keep both copies synchronized without translating internal IDs, data values or selectors. Text already in the HTML should be edited directly in the appropriate language document.

`assets/css/ru-fonts.css` embeds three local Cyrillic WOFF2 subsets. Cormorant Garamond supplies matching serif glyphs; Manrope supplies Cyrillic glyphs for the Latin-only DM Sans family. The subsets are restricted by Unicode range and loaded only by Russian pages. Their source files and SIL Open Font License notices live in `assets/fonts`; the existing English font files are untouched. Fonts were obtained from Google Fonts, with Manrope's license from the Google Fonts repository.

Russian pages have their own canonical URLs, titles, descriptions, social metadata and JSON-LD, including a Russian social preview card. `sitemap.xml` includes the 38 active pages, with reciprocal `en`, `ru` and `x-default` alternates for each of the nineteen pairs. The three temporarily hidden English pages remain on disk. These sitemap annotations follow [Google's localized-page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions). `vercel.json` adds matching redirects from Russian `index.html` URLs to the same page's clean URL; these never change language.

## Explore

- `index.html`: an IFS-first introduction with a prominent Explore IFS link and an optional photographic preview of Self, parts and relationships. A broad rose, leaf and petal composition replaces the tall tree. The other explorations follow below as secondary routes.
- `inner-garden/index.html`: interactive botanical IFS guide and an original creative adaptation of parts mapping. Try a fictional example or add up to eight plants. Name, recolor, drag, reposition with arrows or sliders, remove, reset and export a self-contained SVG image. The garden does not interpret positions or claim clinical validation.
- `emotions/index.html`: six botanical families and 24 nuanced feelings, with search, alphabetical controls, fictional examples and possible sensations.
- `nervous-system/index.html`: five fictional circumstances with a changing illustration and explanations. Established physiology and Polyvagal Theory are distinguished.
- `ifs/index.html`: an interactive, plain-language visual guide to the IFS model, with eleven concept experiences and everyday examples. The guide uses actual IFS terms, including Exiles, with ordinary-language explanations. Every chapter shares a grouped contents navigator with a highlighted current page, a desktop rail and a mobile chapter sheet.
- `ifs/eight-cs/index.html`: eight selectable rose petals with keyboard and text alternatives.
- `ifs/blending/index.html`: a four-stage illustration explored with previous and next arrows, a stage counter and nearby copy. Nothing advances automatically. Artwork moves gently when a stage is chosen, with reduced-motion support and all explanations readable without JavaScript.
- `everyday-life/index.html`: eight situations with competing perspectives and optional further reflection.
- `resources/index.html`: the dedicated Further reading page.

## Files and content updates

The homepage's centered photographic hero uses `assets/css/home.css`. Each specimen is a native button with a prominent filled plus marker, a label and gentle discovery rings. No introductory instruction or empty response area appears on load. A large explanation expands below the artwork after the first selection, then holds its height between choices. Keep the initial artwork unselected and the Explore IFS link available without interacting first.

The desktop hero adapts to viewport height, giving the botanical artwork most of the first screen while keeping Keep exploring visible below it. The Explore IFS link uses a softly raised sage capsule, serif lettering and a gently breathing arrow ring. Hover and keyboard focus add subtle feedback; reduced-motion preferences disable its movement.

On phones, Parts and Relationships sit lower in a squarer composition, while the rose is reduced without shrinking its hotspot. First-screen spacing leaves Keep exploring visible as a scroll cue and starts the exploration cards below the fold. Short viewports use a compact composition so explanations and touch controls remain usable.

At phone widths up to 600 pixels, the IFS overview uses native image buttons with fixed 48-pixel markers and attached labels. Artwork adapts to the available viewport height. No instructional panel or duplicate choice row appears initially. The selected explanation opens directly below the artwork and holds its height between choices. Desktop retains its original SVG composition and side-by-side reader. Both presentations share the same choice controller and explanations, including when resizing between layouts. Supporting reading stays open below the experience.

`assets/css/ifs-interactions.css` styles the IFS chapter links and response-heading accents. Links use modest sage text and a fine underline, with a single gentle appearance effect and a visible keyboard focus indicator. They have no filled button background or repeating pulse. Key overview summaries and chapter response headings use a slightly bolder weight and green tone without larger type or a decorative rule. Reduced motion disables the link's appearance effect.

Links are authored inside their corresponding response panels, so selection, native navigation, language preservation and readable no-JavaScript content share the existing markup. The overview links to Self, Protectors and Exiles; all three Self examples link to the Eight Cs; manager and firefighter examples in Protectors and Polarization link to their respective chapters; the Protectors hotspot in Exiles links to Protectors. The remaining examples have no extra navigation link. Blending keeps its previous/next stage controls.

Fictional situations live with the selected explanation rather than under the page title. Each response starts with its heading, followed by the sentence-case label “Fictional example” or “Вымышленный пример”, then the copy. Shared scenarios repeat inside every applicable response, while Managers and Burdens keep each individual situation or belief with its interpretation. The Eight Cs pair each example with its definition, and every Blending step includes the unanswered-message context. Scenarios, character quotes and explanations share regular body typography, with paragraph spacing instead of extra accents or separators. These blocks are authored in the initial HTML, so they remain readable without JavaScript and are included in selection announcements.

Named SVG hotspots retain Enter/Space support. Transparent 44-pixel touch targets sit above the artwork to prevent neighboring botanical shapes from intercepting taps, and resize with the SVG. Phone chapter artwork has enough height to separate these targets. The overview retains its native 48-pixel phone controls. Both language copies of `main.js` implement the same target sizing and selection behavior.


Each page contains its important educational content in its initial HTML. Edit that page directly. There is no build pipeline. Shared styling lives in `assets/css/styles.css`, with flagship layouts in `assets/css/experiences.css`. The IFS contents navigator uses `assets/css/concepts-nav.css` and `assets/js/concepts-nav.js`. The overview’s copy-first interaction and homepage-inspired editorial sections use `assets/css/ifs-overview.css`. All eleven chapters extend that visual language through `assets/css/ifs-chapters.css`, with the blending demonstration also using `assets/css/blending.css`. Shared site behaviors live in `assets/js/main.js`; experience scripts are separate classic scripts.

Below 1180 pixels, one sticky Chapters control shows the current chapter number and opens a bottom sheet. The sheet keeps the grouped chapter list, highlights the current page and provides 44-pixel links and a close button. Focus stays inside while open; Escape, the backdrop and browser Back dismiss it. No floating duplicate control is created. Without JavaScript, the complete chapter list remains in the document. The desktop contents rail is unchanged.

The IFS overview and eleven chapters use original explanations cross-checked against the IFS Institute’s model outline and glossary, with Wikipedia as a secondary structural reference. Self is distinct from parts; managers and firefighters are protective roles; exiles carry painful experiences. Keep those relationships clear when editing. “Vulnerable parts” can explain exiles, but is not a separate category or replacement chapter name. References remain on `resources/index.html#ifs`, not in the interactive hero. This content check does not replace qualified clinical review.

Header and footer markup is repeated in the static HTML so navigation works without JavaScript. When changing shared navigation, update every page. Update the page title, description, canonical, Open Graph metadata, structured data and `sitemap.xml` when adding or renaming pages. Keep relative paths and explicit `index.html` navigation. Do not introduce em dashes in copy.

Each page opts into native transitions in an early inline style, sets the cream canvas and marks JavaScript availability before loading shared styles. A render-blocking `expect` link waits for `#main` to be parsed. Keep these head entries in new pages. Mobile menus stay open until an outgoing document replaces them, while same-page selections avoid unnecessary reloads. Navigation remains native and works without JavaScript.

`assets/css/page-transitions.css` provides 420 ms native cross-document crossfades. The outgoing page, desktop header and contents rail stay visible beneath their incoming snapshots rather than disappearing immediately. A stable scrollbar gutter prevents horizontal shifts. An early `pagereveal` listener prevents duplicate entrance animations and releases the fallback if a native transition is rejected. Critical page scripts use `defer blocking="render"` so transitions capture initialized controls. Unsupported browsers retain ordinary navigation and a light entrance effect. `assets/css/motion.css` and `assets/js/motion.js` add restrained hover feedback and one-time supporting-content scroll reveals without hiding content. Reduced motion disables these effects; keyboard focus, printing and page changes settle scroll animations immediately.

Botanical SVGs are original artwork. Cormorant Garamond and DM Sans include their original WOFF2 files and SIL Open Font License texts in `assets/fonts`. The shared render-blocking `assets/css/fonts.css` embeds those same three WOFF2 files as data URLs, avoiding separate font requests and the failed CORS preloads observed with Windows UNC file URLs. Its short font decode happens before text is displayed. When replacing a font, update its source file and matching embedded data together. Do not reintroduce font preload links for local files. The English social sharing image is `assets/images/social-preview-en-v2.png`, with a Russian text variant in `assets/images/social-preview-ru-v2.png`. Both botanical cards were created with the built-in image generation tool; their prompts are recorded in `assets/images/ARTWORK.md`. The older `social.png` and editable `social.svg` remain archived.

## Search, answer engines and link previews

All 41 English and Russian pages include unique titles and descriptions, canonical URLs, Open Graph and Twitter large-image tags, image dimensions and accessible image descriptions in their initial HTML. English URLs use `/assets/images/social-preview-en-v2.png` (1200 × 630); all nineteen `/ru/` pages use `/assets/images/social-preview-ru-v2.png` (1731 × 909), with Russian copy, alt text and an image entity marked `inLanguage: ru`. At the owner's request, sharing image URLs, ImageObject file URLs and `og:url` use root-relative paths. They resolve against the shared page's host, with no domain switch, build step, middleware or browser JavaScript. Canonical URLs, structured-data entity IDs, sitemap and robots retain the future production domain `https://rosetreepsychology.com/`.

The `v2` filenames give the cards new image URLs; their pixels are unchanged. The previous files remain available for existing cached links. Sharing services may also cache page metadata independently of the image. Some services require absolute Open Graph URLs, so root-relative metadata is not a guarantee of compatibility with every sharing app; verify previews in the intended apps after deployment. Robots metadata permits indexing on the 38 active pages, while the three temporarily hidden pages use `noindex, follow`. `robots.txt` permits crawling so these directives can be read. `sitemap.xml` lists the active canonical pages, including the Russian translations and their language alternates.

JSON-LD connects the site, each page, the shared image and visible breadcrumb hierarchy through stable IDs. About, Contact and collection pages have corresponding page types. Educational chapter articles retain their own Article entities linked to their WebPages. No professional author, reviewer, affiliation, review date or clinical service is inferred from the practitioner profile.

The homepage's supporting introduction directly answers “What is Internal Family Systems?”. The IFS overview's FAQPage markup contains the same eight questions and complete answers as its visible common-questions section. Each question has a stable heading anchor. When editing a question or answer, update its JSON-LD counterpart in the same document. Keep definitions and answers readable without JavaScript.

These changes support content discovery and interpretation; they do not guarantee rankings, rich results or AI citations. The implementation follows [Google's AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [robots metadata documentation](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), the [Open Graph protocol](https://ogp.me/) and [Schema.org's FAQPage vocabulary](https://schema.org/FAQPage). After deployment, verify the live image response and canonical redirects, inspect URLs in Search Console, and refresh cached sharing previews. Local checks do not verify indexing or third-party preview caches.

Interactive artwork uses whole-form emphasis, smooth state changes and gentle discovery rings. The IFS overview and selectable chapters start with pale, unselected photographic specimens. Selecting a specimen restores its full color and settles its marker, while the other markers continue gently pulsing. Explanations appear in a stable-height panel. The duplicate text-choice rows have been removed from every IFS page on desktop and mobile. A selected explanation offers one understated, destination-specific link only when a dedicated chapter develops that concept; examples without a deeper destination show no link. Self uses a fan of three fern fronds, distinct from the overview's rose arrangement. The Eight Cs uses eight photographic petals; blending uses a photographic leaf and petal that change only when the user selects a stage with the arrows. Native buttons, SVG keyboard controls, reduced motion and readable no-JavaScript alternatives are preserved. The Inner Garden contains an inline copy of the tree definitions so individual botanical forms can respond. Keep those definitions synchronized with `assets/images/signature-rose.svg` when editing the artwork.

The pages use a solid calming cream background, with no background images. IFS interactive SVGs place transparent photographic rose, bud, thorn, fern, leaf and petal cutouts behind accessible controls. Other botanical SVGs retain soft material shading, folded-leaf lighting and subtle shadows. Artwork provenance and generation prompts are in `assets/images/ARTWORK.md`.

## Public practitioner profile

`assets/js/profile.js` and its Russian counterpart configure **Olga Rozenbaum, MA, MS, NCC, LPC**. The name and compact `postnominals` field render as separate spans on Home, About and Contact, including static fallbacks. The About page adds education, approaches, people and concerns, and professional organizations. Its expanded content combines the user's supplied professional background with her [Progressive Psychological Healthcare profile](https://www.propsychhealth.com/about-our-team/olga-rozenbaum-ma/), checked again December 16, 2026. Credential initials, additional education, skills and membership dates were supplied by the user; unspecified institute roles and degrees are not inferred. Membership of AASECT is presented as membership, not certification. The user clarified that executive counseling means counseling for leaders and executives.

The visible credential explanation distinguishes master's degrees, [NCC national certification](https://www.nbcc.org/certification/ncc) and [LPC state licensure](https://idfpr.illinois.gov/profs/profcounselor). The skill name Written Exposure Therapy follows [VA terminology](https://www.ptsd.va.gov/professional/treat/txessentials/written_exposure_therapy.asp); these reference checks explain terms and do not verify individual credentials. At the user's request, Home and About use her [published portrait](https://www.propsychhealth.com/wp-content/uploads/2022/10/olga-edited.jpg), optimized locally as `assets/images/olga-rozenbaum.webp`. The real portrait is not AI-generated. No personal email address, booking integration, professional Person or practice structured data is published.

The configuration uses `demo: false` and `verified: true`. This existing renderer flag enables the real profile; the content now includes both public-source information and user-supplied additions described above. It does not mean independent credential verification, endorsement, website ownership or completed clinical review. The renderer requires name, title, credentials and biography; if both flags are false, the configured profile stays hidden. Generic demo support remains available but is inactive. Keep the static fallback copy on Home, About and Contact synchronized with profile changes. Any future portrait needs permission, a local path beginning with `assets/images/` and an accurate description. Add author or reviewer metadata only after the actual role and completed review have been confirmed.

## Privacy

The personal garden exists only in page memory. Reloading or leaving discards it. Reset clears the current arrangement. SVG export is generated locally and includes the user’s labels, safely serialized as text. No reflection or arrangement is transmitted. Both privacy pages distinguish this behavior from page-view analytics, ordinary hosting request logs and external websites.

## Vercel Web Analytics

All 41 HTML pages load `assets/js/analytics.js` using relative paths. Only HTTP(S) pages on the exact hostname `rosetreepsychology.com` initialize Vercel's analytics queue and asynchronously load the same-origin `/_vercel/insights/script.js`. Every other hostname, including `tree-ten-rho.vercel.app`, generated Vercel deployment URLs, preview subdomains and localhost, skips analytics. Direct `file://` use is also skipped. The `www` domain redirects to the apex before the page loads. Update the hostname check if the public domain changes. This follows Vercel's [plain HTML integration](https://vercel.com/docs/analytics/quickstart) without adding a package manager or build step. No analytics key or environment variable is required.

Only automatic page views are configured. The site sends no custom interaction events, garden labels or reflection content and makes no visitor-identification calls. English and Russian visits retain their separate URL paths. New HTML pages should include the same deferred loader with a relative path to `assets/js/analytics.js`.

Web Analytics is enabled on the Vercel project `tree`. Deploy these source changes to apply the hostname restriction, then verify that a normal browser visit on `rosetreepsychology.com` loads `/_vercel/insights/script.js` and sends a successful POST to `/_vercel/insights/view`. The Vercel address should send neither request. Both addresses can continue serving the same production deployment; changing the domain's environment is unnecessary for this setup. Existing analytics records are not removed; use the dashboard's Hostname filter to view historical visits to `rosetreepsychology.com` alone. Ad blockers and automated browsers may suppress collection, so local checks alone do not prove live ingestion.

## Static Vercel hosting

Import this directory as an **Other** framework project. Leave Install and Build commands empty, and use the repository root as the output directory. `vercel.json` explicitly disables build and install commands. No npm command is needed.

Directory index pages provide clean canonical URLs such as `/ifs/self/`. Explicit redirects send `/ifs/self/index.html` to `/ifs/self/` online; direct file navigation continues to work offline. The configuration preserves trailing slashes, so relative links and assets resolve consistently. The supplied domain is `https://rosetreepsychology.com/`; update all canonical URLs, social metadata, structured data, sitemap and robots if the deployment domain changes.

`.vercelignore` excludes the original brief, local configuration directories and development documentation from upload. The project has not been deployed by this work. Confirm the Vercel team, project and domain before deployment. Test redirects and clean URLs on an actual preview before production, because local static checks cannot certify Vercel’s live behavior.

## Launch requirements

- Qualified professional review of the complete IFS, emotion and nervous system content is still required. No review is claimed.
- Confirm practitioner permissions, intended site affiliation and current professional details before launch. The public-profile mention alone establishes none of these.
- Verify hosting privacy and contact arrangements against actual configuration.
- Run accessibility checks and human keyboard, screen reader and touch review on the final hosted version.
- Verify live redirects, canonical URLs, sharing previews and source links.
- Measure Lighthouse on the hosted site. A score of 95 or higher is a target, not a guaranteed result.

See `QA.md` for the checks actually performed and their limits.
