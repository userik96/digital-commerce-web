# Digital Commerce — Corporate Website Technical Specification

Version: 1.0 • Prepared: 2 December 2026 • Language: English

Purpose: A standalone implementation brief for a coding agent, designer and delivery team. This document specifies the website; it does not certify company claims, confirm partner relationships, or report a completed implementation.

## 1. Implementation mandate and source status

Build a premium, informative B2B corporate website for **Digital Commerce**, a company whose stated focus is Shopify ecommerce and connected omnichannel systems: retail/POS, ERP, fiscalization, online payments, loyalty and BNPL. Convert interest into qualified project inquiries. The website itself must demonstrate the company's approach through a cinematic hero, an interactive ecosystem, a transaction simulation and a solution builder.

Read this entire file before implementation. Use the requirements and defaults below without depending on the original chat. Keep unknown facts configurable and out of published content. Build a functioning preview using safe fallbacks when assets or integrations are missing; do not claim production readiness until the release gates pass.

### 1.1 Evidence and precedence

Source: the conversation **Website Structure Proposal**, ID `6b1026ef-0a9c-83ed-ae41-862faf5e498c`, including the initial proposal, revised green direction, interaction concepts, video-generation brief and the user's statement that the video has been created. The attached brochure concept and logo image were visually inspected while preparing this specification.

The retrieved revised proposal was truncated by the history tool after the lead-generation portion of its feature register. Embedded interactive prototypes did not expose all internal states or values. Therefore, this document consolidates the available conversation and fills implementation gaps with explicitly designated defaults; it does not claim to reproduce missing text.

Precedence: latest explicit user requests → verified brand assets and facts → this consolidated implementation specification → earlier assistant suggestions. The final green direction supersedes the initial turquoise-led palette. Three generated videos were suggested previously; **only the hero video is reported created**. Additional videos are not dependencies for launch.

### 1.2 Status vocabulary

| Label | Meaning |
|---|---|
| CONFIRMED | Explicit user requirement or directly observed reference characteristic |
| DEFAULT | Concrete implementation/design decision made here; editable without changing the core brief |
| UNVERIFIED | Mentioned in a proposal or image but not validated as a business fact |
| UNKNOWN | Not provided or not inspected |
| OPTIONAL | Enhancement after the required release passes its budgets and checks |

### 1.3 Facts, assumptions and publication gates

| Item | Status | Required handling |
|---|---|---|
| Company display name: Digital Commerce | CONFIRMED | Use as the brand name; legal entity name remains unknown |
| Informative corporate site, Shopify focus, omnichannel offering | CONFIRMED | No real storefront checkout or merchant admin in this project |
| Green closer to Shopify's visual family while retaining logo identity | CONFIRMED | Use the proposed Digital Green token, not copied Shopify branding |
| Existing hero video created by user | CONFIRMED by user statement | Asset itself was not supplied/inspected for this specification |
| Video file, duration, fps, dimensions, codec, aspect ratio, rights, size, safe areas | UNKNOWN | Intake and QA before enabling production scrub mode |
| `digitalcommerce.one` | UNVERIFIED proposed domain | Confirm ownership, canonical host and DNS before deployment |
| `info@digitalcommerce.one`, `sales@digitalcommerce.one` | UNVERIFIED assistant-proposed addresses | Do not publish or route inquiries here until confirmed and tested |
| Tirana, Albania | UNVERIFIED assistant-proposed location | Hide address/location fields until confirmed |
| Shopify Partner badge in brochure | UNVERIFIED relationship | Do not reproduce badge or claim partnership without evidence and permitted usage |
| Shopify Plus/POS/B2B expertise, supported plans/regions | UNVERIFIED scope | Capability copy requires business review; avoid universal availability claims |
| ERP, bank, fiscal, loyalty, BNPL, courier vendors | UNKNOWN | Use generic categories, no invented vendor logos or compatibility promises |
| Team, legal registration, phone, social URLs, case studies, metrics | UNKNOWN | Omit rather than invent |
| English launch content | DEFAULT | Translation-ready content; additional languages require reviewed copy |
| Hosting, CMS, mail/CRM provider, analytics, retention policy | UNKNOWN | Use adapters and configuration; launch gates below apply |

Do not infer factual status from a design mockup. Do not add client logos, testimonials, awards, revenue statistics, certificates, staff biographies, response-time promises, pricing, finance approval claims or legal compliance guarantees. The earlier footer year 2027 was illustrative; render the current year dynamically.

## 2. Product scope and priorities

Primary audiences: retail owners, ecommerce leaders, operations teams and decision makers evaluating a connected commerce implementation. Their core questions are: what can be connected, how it works, what Digital Commerce does, and how to discuss their requirements.

Primary conversion: a successfully accepted project inquiry. Secondary actions: explore a solution, complete the simulated order, copy a project brief, send selected requirements to the contact page. These are measurement definitions, not promised business results.

### 2.1 Required release

- Six primary destinations: Home, Solutions, Shopify, Services, About and Contact.
- Eight substantive solution detail pages; policy pages and error states.
- Branded responsive navigation, footer and reusable design system.
- Cinematic hero with progressive enhancement and reliable static fallback.
- Interactive ecosystem explorer with an accessible list equivalent.
- Deterministic, local-only omnichannel transaction simulator.
- Ten-capability solution builder with editable contact handoff and text export.
- Clear copy, functioning inquiry delivery, accessibility and performance checks.
- Programmatic ecosystem assembly; consistent original or approved visual assets.

### 2.2 Optional or deferred

P2: disconnected/connected comparison, pointer spotlight, small 3D tilts, additional video chapters, horizontal showcase, subtle page transitions. Implement only after P1 works and budgets pass.

P3: interactive retail environment, live WebGL scenes, case studies, insights, partners directory, industries, careers, multilingual publishing, headless CMS, calendar embedding and CRM automation. No empty navigation destinations or placeholder public case studies.

Out of scope: real purchases, payments, credit applications, live fiscal receipts, live stock synchronization, customer accounts, merchant administration, financial advice and production integrations demonstrated by the simulator.

## 3. Brand and visual system

Creative concept: **DC — Commerce in Motion**. Positioning: **We build connected commerce.** Visual character: premium, architectural, calm, precise and interactive.

The brochure reference uses a white lowercase `digital` wordmark above widely tracked `commerce`, turquoise square dots, a black studio hero, laptop/mobile/POS on architectural plinths, bold left-aligned headlines, bright CTA buttons and porcelain solution cards. Preserve these characteristics. The logo reference is raster: it is not an approved production vector. Obtain the original SVG or create a faithful reviewed vector; do not substitute typed text as if it were the official mark.

Borrow general qualities from Apple product storytelling, Shopify commerce clarity, Linear interface precision and Awwwards interaction craft. Do not copy their layouts, branded assets, exact illustrations or proprietary interfaces.

### 3.1 Color tokens

These are design defaults, not measured brand standards. Keep the original logo coloring intact unless the owner approves a revised logo.

```css
:root {
  --dc-obsidian: #080A09;
  --dc-carbon: #101713;
  --dc-graphite: #18221C;
  --dc-forest: #09251B;
  --dc-green: #36E895;
  --dc-turquoise: #18D6BE;
  --dc-porcelain: #F5F7F3;
  --dc-white: #FFFFFF;
  --dc-ink: #111A15;
  --dc-muted-dark: #B7C4BC;
  --dc-muted-light: #46564B;
  --dc-border-dark: #35483C;
  --dc-border-light: #CCD5CD;
  --dc-error-dark: #FFB4AB;
  --dc-error-light: #A32020;
  --dc-focus-dark: #36E895;
  --dc-focus-light: #075B35;
}
```

Use dark text on green buttons. Do not use bright green as small text on porcelain. Use a darker green for light-surface links, with underline or another non-color cue. Audit actual contrast, including video frames, overlays and all states. The multi-stop obsidian → forest → turquoise → green gradient is reserved for ambient artwork and selected CTAs; avoid full-page neon saturation.

Dark/light section rhythm: dark hero → porcelain solutions → dark ecosystem → porcelain Shopify/omnichannel → dark simulator → porcelain services → dark builder → porcelain process/about → dark final CTA/footer.

### 3.2 Typography and layout

Headings: Manrope 600–800. Body: Inter 400–600. Technical labels: IBM Plex Mono 400–500, optional if the font budget is exceeded. Self-host licensed WOFF2 subsets, retain licenses, use `font-display: swap`, and preload only the critical face. Use system sans/monospace fallbacks with tuned metrics.

| Element | Desktop default | Mobile default |
|---|---|---|
| Hero heading | 72–96px, line-height 1.04, tracking -0.045em | 40–48px, line-height 1.08 |
| Section heading | 48–64px, line-height 1.1 | 32–40px |
| Card heading | 24–28px | 22–24px |
| Body | 18px, line-height 1.6 | 16–18px |
| Navigation | 16px | 20–28px in menu |
| Technical label | 12–13px, tracking 0.08em | 12px |

Use `clamp()` within these bands; do not shrink body text to fit. Main container: 1280px maximum, 24px desktop gutters, 16px narrow-mobile gutters, up to 64px gutters on large displays. Desktop grid: 12 columns/24px gaps; tablet: 8; mobile: 4/16px gaps. Reading measure: 60–70 characters. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Section padding: 96–128px desktop, 56–72px mobile.

Cards: 16–24px corner radius, fine borders, restrained shadows, 24–32px padding. Buttons: 12px radius, minimum 48px height, clear focus ring. Square logo motifs become small diagram nodes, bullets and section indicators, without replacing every icon with a square. Use one consistent icon family; decorative icons are hidden from assistive technology.

### 3.3 Motion system

Micro-interactions: 140–220ms. Section reveals: 400–650ms, 12–24px maximum translation. Staggers: 40–70ms with a capped total duration. Animate opacity and transforms, not layout. Keep reading order and document flow intact.

Normal browser scrolling is the default. No wheel interception, forced snap, custom cursor, mandatory intro, audio autoplay or blocking page transition. Hover is supplementary; touch and keyboard get the same information. Essential content is visible before JavaScript initializes. Stop background loops when offscreen or the document is hidden. Provide a visible “Reduce motion” toggle; combine it with the operating system preference and persist only the local preference if storage is available.

## 4. Sitemap and navigation

```text
/
/solutions
  /solutions/ecommerce
  /solutions/omnichannel-retail
  /solutions/erp-operations
  /solutions/payments
  /solutions/fiscalization
  /solutions/customer-loyalty
  /solutions/flexible-payments
  /solutions/integrations-automation
/shopify
/services
/about
/contact
/privacy
/cookies
/terms                  # publish only if appropriate reviewed content exists
/sitemap.xml
/robots.txt
404 and application error boundaries
```

Use one canonical English route per page. Logistics is covered within ERP & Operations and integrations; do not create a thin logistics page. Builder anchor: `/#solution-builder`; simulator: `/#commerce-simulator`; ecosystem: `/#ecosystem`. Deep-link anchors must account for the sticky header.

Desktop header: logo, Solutions, Shopify, Services, About, Contact, and “Let's talk” CTA. Solutions uses a disclosure button next to a real overview link, with categorized solution links. Open via click/keyboard; optional hover must not be required. Escape closes and returns focus. Header height: 80px desktop/64px mobile, with consistent contrast over every background. Prefer a stable opaque/translucent dark header over unreliable automatic color inversion.

Mobile menu: labeled button with expanded state, full-height overlay, visible close control, focus containment, background inertness and Escape dismissal. Restore focus to trigger. Close on navigation and clean up scroll lock. Menu content must remain scrollable on short screens. No keyboard trap after closing.

Footer: wordmark, positioning line, solution/company links, confirmed contact/social links only, current year, privacy/cookie links and motion control. Omit unavailable links rather than use `#`. Hide Insights/Partners/Team sections until content exists.

## 5. Homepage wireframe and publishable draft copy

All copy below is proposed website copy. Company capability statements require owner review before public launch. Do not display editorial status labels on the finished website.

| Order / anchor | Layout and behavior | Copy / CTA |
|---|---|---|
| 01 Hero `#top` | Dark cinematic stage; desktop text left 40%, devices right 60%; mobile text above media | Eyebrow: “CONNECTED COMMERCE”. H1: “One platform. Every channel.” Supporting line: “We connect your online store, retail locations and business operations into one seamless commerce experience.” Primary: “Build your commerce” → builder. Secondary: “Explore the ecosystem” → ecosystem |
| 02 Solutions `#solutions` | Porcelain asymmetric bento: Shopify largest; retail and integrations adjacent, smaller transaction/customer cards | H2: “Your entire commerce ecosystem. Connected.” Body: “Bring your storefront, retail operations and business systems into a coordinated commerce experience.” Link: “Explore all solutions” |
| 03 Ecosystem `#ecosystem` | Dark interactive SVG + HTML nodes and details; programmatic assembly replaces any unavailable second video | H2: “Everything works together.” Body: “Explore how products, orders, inventory, payments and customer information move between systems.” |
| 04 Shopify & omnichannel `#shopify` | Porcelain split section; approved device image and four capability cards; optional comparison | H2: “Shopify at the core.” Body: “Build your storefront around your brand, then connect the systems that support every sale.” Secondary heading: “One customer. Every channel.” CTA: “Explore Shopify” |
| 05 Simulator `#commerce-simulator` | Dark demo storefront beside timeline/system diagram | H2: “See commerce in action.” Supporting line: “One order. Six connected systems.” Persistent simulation disclaimer; “Place demo order” button |
| 06 Services `#services` | Porcelain six-card grid, 3×2 desktop, 2 columns tablet, 1 mobile | H2: “Strategy to implementation.” Body: “From architecture and experience design to integration and ongoing improvement.” CTA: “How we can help” |
| 07 Builder `#solution-builder` | Dark requirements controls left, summary right; single column mobile | H2: “Build your commerce ecosystem.” Body: “Select the capabilities your business needs. We’ll use your selection as a starting point for a conversation.” |
| 08 Process `#approach` | Porcelain six-step timeline desktop, vertical list mobile | H2: “A clear path to connected commerce.” Steps: Discover, Design, Build, Connect, Launch, Grow |
| 09 Differentiators `#why-dc` | Compact editorial band; no fabricated statistics | H2: “Connected by design.” Three principles: “Commerce-first thinking”, “Systems that work together”, “A foundation for change” |
| 10 Final CTA `#contact-cta` | Dark architectural background with restrained green light | H2: “Ready to connect your commerce?” Body: “Tell us where your business is today and where you want commerce to take it.” CTA: “Start a conversation” → contact |

The brochure's “Limitless growth” is an optional expressive slogan, not an outcome guarantee. Default H1 omits it to keep mobile composition clear. If retained, use it as a supporting visual line, never an evidence-backed performance claim.

Hero CTAs must remain usable throughout the story. Do not make visitors complete the full animation before navigating. Include “Skip animation” linking to `#solutions` outside animated layers.

### 5.1 Solution and service card copy

| Card | Draft description |
|---|---|
| Shopify ecommerce | “Design and develop a Shopify storefront around your products, customers and brand.” |
| Retail & POS | “Connect online and in-store journeys with shared operational workflows.” |
| ERP & operations | “Coordinate product, inventory and order information across your business systems.” |
| Payments | “Plan payment experiences around your channels, markets and chosen providers.” |
| Fiscalization | “Connect transaction workflows with the fiscal systems required for your operating market.” |
| Customer & loyalty | “Create more consistent customer and loyalty experiences across touchpoints.” |
| Flexible payments | “Explore installment and financing integrations through suitable external providers.” |
| Integrations & automation | “Reduce repetitive handoffs with purposeful integrations and automated workflows.” |
| Strategy | “Define the business goals, system boundaries and delivery priorities.” |
| Experience | “Design storefronts and journeys that make commerce easier to use.” |
| Implementation | “Build and configure the agreed commerce experience.” |
| Integration | “Connect systems with clear ownership, monitoring and recovery paths.” |
| Migration | “Plan, validate and move data with reconciliation and a controlled cutover.” |
| Growth & support | “Measure, maintain and improve the platform after launch.” |

## 6. Inner-page specifications and copy

### 6.1 Solutions overview

H1: “Connect every part of commerce.” Intro: “Explore the capabilities that bring online selling, retail and business operations together.” Show eight solution cards, the ecosystem explorer and a builder CTA. Desktop: 2–3-column grid; mobile: one column. No category filters unless content volume justifies them.

### 6.2 Solution detail template

Each route has: breadcrumb, one H1, introductory paragraph, illustration, three practical use cases, a “What we connect” list, an indicative data-flow diagram, delivery considerations, three FAQs and two related solutions. Finish with “Add to my project” (builder selection) and “Discuss this solution” (contact preselection). Do not publish identical pages differing only in title.

| Route suffix | H1 / intro | Use cases and required considerations |
|---|---|---|
| ecommerce | “An online store built around your business.” / “Bring your brand, catalog and customer journey together on Shopify.” | New store, redesign, migration. Cover catalog/content ownership, payment eligibility, redirects and analytics |
| omnichannel-retail | “Connect online and in-store commerce.” / “Plan retail journeys that connect your storefront, store teams and operations.” | Shared inventory, pickup workflow, cross-channel customer journey. Hardware, country support and returns rules require discovery |
| erp-operations | “Keep commerce and operations aligned.” / “Connect product, inventory and order workflows with your operational systems.” | Catalog sync, order export, inventory updates. Specify source of truth, conflict resolution and latency expectations during discovery |
| payments | “Make payments part of the connected experience.” / “Design checkout and payment workflows around supported providers and business needs.” | Online authorization, in-store payment workflow, reconciliation. No promise of support for every bank or country |
| fiscalization | “Connect transactions to fiscal workflows.” / “Plan fiscal-system integration around your market, provider and operational requirements.” | Receipt request, status reconciliation, failure recovery. Legal validation and provider certification remain separate obligations |
| customer-loyalty | “Create more consistent customer relationships.” / “Connect customer information and loyalty experiences across your channels.” | Identity matching, points events, marketing handoff. Consent, duplicate identities and program rules require definition |
| flexible-payments | “Offer more ways to pay, where supported.” / “Explore installment-payment integrations through eligible third-party providers.” | Provider selection, checkout handoff, status reconciliation. Eligibility, rates, terms and availability belong to provider; no credit decisions on this site |
| integrations-automation | “Build connections that support the business.” / “Coordinate workflows across commerce, operations and customer systems.” | Event-driven updates, scheduled reconciliation, exception handling. Cover API limits, idempotency, retries and monitoring |

Reusable FAQ drafts, adapted with page-specific detail:

- **Can you connect our existing systems?** “We start by reviewing the systems, available interfaces and required workflows. Feasibility and scope are confirmed during discovery.”
- **Does every update happen instantly?** “Timing depends on the systems and integration design. We define update frequency, exception handling and reconciliation as part of the project.”
- **What information should we prepare?** “Share your current platform, connected systems, sales channels and the main operational problems you want to solve.”

### 6.3 Shopify

H1: “Build commerce on Shopify.” Intro: “Create a storefront and connected operating model around your business.” Sections: storefront design/development; Shopify Plus; retail/POS; B2B; migrations; integrations; optimization. Use descriptive product names without an unverified partner badge. Explain that plan, geography, hardware and third-party availability must be checked for the proposed project. Do not hardcode current platform entitlements or pricing from memory.

Four cards: “Storefronts — Brand-led online commerce”, “Plus — Complex commerce requirements”, “POS — Connected retail workflows”, “B2B — Wholesale buying journeys”. Each leads to a relevant on-page section and inquiry CTA. A brief discovery checklist covers channels, markets, catalog complexity, existing systems and migration constraints.

### 6.4 Services

H1: “From strategy to connected operations.” Intro: “A structured approach to designing, building and improving your commerce environment.” Use the six service descriptions in section 5.1. Include outputs per phase: discovery brief, architecture/design, tested implementation, integration mappings, migration reconciliation, handover and support plan. Scope and contractual commitments are confirmed separately; no invented SLA.

### 6.5 About

H1: “Commerce is stronger when it works together.” Body: “Digital Commerce focuses on the connections between the customer experience and the systems behind it. Our approach brings commerce design, implementation and integration into one coordinated plan.” Sections: approach, operating principles and process. No invented founding date, team size, office, founder story or portrait. Omit team section until authentic biographies and permissions exist.

### 6.6 Contact

H1: “Let's build what's next.” Intro: “Tell us about your business, your current systems and what you want to connect.” Two-column layout: verified contact methods on the left; form on the right. Mobile: intro, form, then secondary contact methods. Builder summary appears above project message with “Edit requirements”. No map embed until an actual public location is confirmed.

### 6.7 Legal and errors

Privacy and cookie pages require reviewed entity details, processing purposes, providers, retention and contact route. This specification is not legal-policy text. In staging show clearly labeled drafts; production must not publish boilerplate pretending to be reviewed. A cookie page may accurately state that no optional tracking is active if that is the actual implementation. Terms page is conditional on a genuine need and reviewed content.

404: “This page isn't connected yet.” Body: “The page may have moved or the address may be incorrect.” Links: Home, Solutions, Contact. Application error: “Something went wrong. Please try again.” Retry control must not discard a populated contact draft without warning.

## 7. Cinematic hero: asset intake and scroll engine

### 7.1 Intended visual sequence versus unknown actual asset

Intended story: laptop storefront → mobile/POS revealed → thin green connections → complete omnichannel composition. One continuous slow dolly-out/subtle orbit, black architectural platform, controlled reflections, emerald rim light, consistent device geometry. Intended desktop safe area: approximately left 40% clear for text. These are the **generation brief**, not verified attributes of the created video.

Previously proposed targets: 8–12 seconds, 24–30 fps, 16:9, 1080p or higher. Do not hardcode those as facts. Do not assume exactly 192 frames. Do not regenerate or buy additional video without a separate request.

### 7.2 Intake checklist

1. Obtain the actual master file and keep an unchanged original outside the public web directory.
2. Record filename, checksum, duration, dimensions, display rotation, pixel aspect ratio, nominal/average fps, variable-rate behavior, codec, bit depth, color space, audio streams and bytes.
3. Inspect beginning, quarter points, end and intermediate frames for geometry changes, flashing, motion blur, unwanted typography, logos, watermarks and crop safety.
4. Confirm ownership/licensing, including the storefront imagery visible on screens. Avoid treating AI generation as automatic rights clearance.
5. Select poster and crop variants. If portrait crop loses devices, use a contained landscape composition on mobile.
6. Record approved trim points and chapter positions based on actual content, not assumed equal scene lengths.

Example inspection command, after replacing the placeholder with the real local filename:

```sh
ffprobe -v error -show_format -show_streams -of json "hero-master.mp4"
```

This uses FFprobe's machine-readable stream/format inspection; see the [FFprobe documentation](https://ffmpeg.org/ffprobe.html). No actual inspection has been performed for this specification.

### 7.3 Delivery strategy

Default: responsive `<picture>` poster in initial HTML, with a Canvas 2D image sequence added on eligible desktop devices. Posters remain behind the canvas until a frame has decoded and drawn successfully. Essential copy and CTAs are HTML, never burned into video or rendered only in canvas.

Start with 96–144 desktop WebP frames at 1280–1600px width. Earlier proposals allowed 120–240 frames and up to 1920px; increase only if measured quality and budgets justify it. Mobile defaults to a static poster. Optional mobile sequence: 48–72 frames at 720–960px only after real-device testing. An optimized video-seeking alternative may be benchmarked, but must pass random/reverse-seek testing before replacing the sequence.

Example extraction for an inspected, approved input; create destination directory first and measure output afterward:

```sh
ffmpeg -i "hero-master.mp4" -an -vf "fps=12,scale=1600:-2" -c:v libwebp -quality 78 "frames/frame_%04d.webp"
```

These parameters are an initial experiment, not a final encoding prescription. Respect source resolution; avoid unnecessary upscaling. Confirm orientation/color conversion if required. Generate posters from an approved frame with desktop/mobile crops, known intrinsic dimensions and an ordinary JPEG fallback where needed.

### 7.4 Manifest contract

```ts
type HeroManifest = {
  schemaVersion: 1;
  assetVersion: string;
  source: {
    sha256: string;
    durationSeconds: number;
    width: number;
    height: number;
    averageFps: number;
  };
  poster: { desktop: string; mobile: string; fallback: string };
  variants: Array<{
    id: 'desktop' | 'mobile';
    width: number;
    height: number;
    totalBytes: number;
    frames: Array<{ index: number; src: string; bytes: number }>;
  }>;
  chapters: Array<{ id: string; from: number; to: number }>;
};
```

Do not fabricate a valid-looking manifest before asset processing. Missing manifest means poster mode. Frame indices are contiguous and zero-based in the manifest even if output filenames start at 0001. Validate count, dimensions, existence and total bytes at build time. Use a versioned directory so manifest and frames deploy atomically.

### 7.5 Scroll mapping, composition and lifecycle

Use a native-flow story wrapper with a sticky stage; do not also pin the same stage using a second mechanism. Default stage height: `100svh`; wrapper height: `400svh`, providing approximately three viewport heights of scroll travel. Make travel configurable within 250–350vh after testing. Unpin/remove extra wrapper height in reduced-motion and static mobile modes.

Let `travel = wrapperHeight - stageHeight`, `p = clamp((scrollY - wrapperTop) / travel, 0, 1)` and `target = round(p * (frameCount - 1))`. ScrollTrigger may provide equivalent progress using start `top top` and end based on measured travel. Never divide by zero or use a negative frame count. Reverse scrolling deterministically selects earlier frames. Normal scrolling beyond the wrapper continues to the page.

Use GSAP only for animation state/progress and SVG enhancements; React state should not update on every scroll tick. Use refs and a single requestAnimationFrame draw scheduler, drawing only when index or dimensions change. Initialize only on the client. Register plugins once, clean up observers, fetches, timers and animation contexts on route change. Use `gsap.matchMedia()` for breakpoint/motion lifecycle and revert contexts when conditions change, as supported by [GSAP matchMedia](https://www.gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).

Resize canvas backing pixels using measured CSS size with capped device pixel ratio (start at 1.5); limit backing resolution independently. Redraw the current frame after resize. Use a documented cover/contain transform and focal point per breakpoint. Recompute dimensions through a debounced ResizeObserver; refresh scroll measurements after fonts/layout settle. A browser resize must not restart the story or create duplicate listeners.

### 7.6 Loading, memory and fallback behavior

- Poster loads eagerly and is the likely LCP element. No blocking spinner or full-sequence preload.
- After critical content loads, fetch a sparse anchor set (first, quarter, half, three-quarter, last) and frames near the current target. Cap concurrent frame requests at four initially.
- Use a bounded cache. A 1600×900 RGBA bitmap is about 5.5 MiB; 144 decoded frames would approach 791 MiB before overhead. Never decode the full sequence simultaneously.
- Start with a maximum of 12 decoded desktop frames (roughly 66 MiB at that size), including anchor frames; evict distant frames and close ImageBitmaps when supported. Compressed-response caching and decoded-memory caching are separate concerns.
- On a fast scroll jump, prioritize the new target and nearest anchor; cancel obsolete requests. Missing frame: retain nearest available frame/poster, never flash black or block scrolling.
- Motion disabled, data saving reported, unsupported canvas, repeated decode errors, offline fetch failure or slow device: use poster mode. Network/device hints are optional capabilities, not universally supported APIs.
- Two failed fetch/decode attempts for an asset stop further retries for that visit. Record a non-identifying diagnostic, keep copy/CTAs functional.
- Do not fetch sequence frames in reduced-motion or static mobile mode. Pause scheduling while hidden. Free unused resources after leaving the hero unless imminent reverse scroll justifies a small cache.

### 7.7 Chapters and accessibility

Default conceptual chapters: storefront, channels, connections, unified commerce. Map them to the real video's approved intervals; omit unsupported chapters instead of pretending the asset depicts them. A six-chapter broader story can be handled by the SVG ecosystem section; do not require the hero video to contain six scenes.

Keep one stable H1 and supporting paragraph. Any changing chapter labels are decorative supplementary text, not live-region announcements on every frame. Canvas is `aria-hidden`; equivalent meaning is conveyed by adjacent text. Static mode presents the complete proposition without tall blank scroll space. “Skip animation” is always keyboard accessible. Pointer movement must not control essential camera behavior.

## 8. Interactive commerce ecosystem

### 8.1 Data and relationships

Center node: Shopify, described as the proposed commerce core, without suggesting every system connects natively. Surrounding nodes: Storefront, Retail/POS, ERP, Payments, Fiscalization, Loyalty, BNPL, Logistics, CRM/Marketing. Central platform plus nine surrounding nodes is distinct from the builder's ten capability choices.

Each node has stable ID, label, short explanation, entity types, related node IDs, solution URL and capability ID where applicable. Each edge has source, target, direction, label and `illustrative: true`. Example mappings:

| Node | Information illustrated | Related systems |
|---|---|---|
| Storefront | Catalog, carts, orders | Shopify, payments |
| Retail/POS | Sales, customer lookup, stock | Shopify, ERP |
| ERP | Products, stock, order fulfillment data | Shopify, logistics |
| Payments | Authorization and payment status | Shopify, fiscalization |
| Fiscalization | Receipt requests and status | Shopify, ERP |
| Loyalty | Eligible events and points | Shopify, CRM |
| BNPL | Provider handoff and approval status | Storefront, payments |
| Logistics | Shipment and tracking updates | ERP, Shopify |
| CRM/Marketing | Permitted customer/events data | Shopify, loyalty |

Caption: “Illustrative architecture. Connections and data flows depend on your systems and project scope.” Do not imply guaranteed native, real-time or universally available integrations.

### 8.2 Interaction contract

Use SVG for decorative connectors and actual HTML buttons for nodes. Desktop: diagram plus a persistent details panel. Mobile: accessible vertical card list/disclosures with optional simplified diagram; no unreadable miniature network. Diagram and list derive from the same data.

Click/tap/Enter/Space selects a node, highlights its immediate connections, updates the details panel and reveals “Explore this solution” and “Add to my project”. Hover only previews styling; it must not overwrite a keyboard user's persistent selection. Selection remains until changed. Buttons expose pressed state; use a labeled group and standard Tab order rather than inventing a complex ARIA widget.

Animation: selected connections draw once, followed by at most a few subtle pulses. Reduced motion: instantaneous state changes. Initial assembly is progressive enhancement; all labels and links exist without animation. No continuous screen-reader announcements; announce only the selected node's short title if the updated panel is otherwise difficult to locate. Details must not steal focus on every selection.

## 9. Omnichannel transaction simulator

### 9.1 User interface and demo boundary

Title: “One order. Six connected systems.” Product: **Studio Sneakers**, price **€129.00**, quantity **1**. These are synthetic demo values, not a product offer. Use approved/generated product artwork with meaningful alt text or a neutral illustration; do not scrape a real merchant's product image.

Always-visible disclaimer: **“Illustrative simulation. No real payment, order, fiscal receipt or external system connection is created.”** Buttons: “Place demo order”, “Pause”/“Resume”, “Reset”, and “Replay” after completion. Optional channel selector: Online / In store, preserving the same synthetic state rules with different introductory labels.

### 9.2 Deterministic state machine

```text
idle → running(order) → running(payment) → running(inventory)
     → running(fiscal) → running(loyalty) → running(shipping) → complete
running ↔ paused
any state → idle on Reset
complete → running(order) on Replay, after resetting fixture
```

Default six steps, each approximately 700–900ms; total about five seconds. Reduced-motion mode performs the same state transitions without traveling particles; offer “Show all steps” to reveal the final results immediately. Progress must not depend on an animation completion event alone.

| Step | Label / result | Fixture mutation |
|---|---|---|
| 1 | “Order received — Demo order #1001” | Create one synthetic order with total 12900 euro cents |
| 2 | “Payment authorized — Demo authorization” | Mark demo payment authorized; do not label it captured/settled |
| 3 | “Inventory updated — 24 → 23 available” | Subtract exactly one from fixture stock |
| 4 | “Fiscal workflow — Demo receipt generated” | Add synthetic reference `DEMO-FISCAL-1001`, visibly not a valid receipt |
| 5 | “Loyalty updated — 129 demo points added” | Add fixed illustrative reward; not a real reward formula |
| 6 | “Shipment created — Demo tracking ready” | Add `DEMO-SHIP-1001`; do not create a clickable courier tracking URL |

Sequence is a simplified explanatory order, not a universal operational prescription. Real fiscalization, payment, inventory and loyalty timing depends on implementation and jurisdiction.

Use a reducer or explicit finite-state machine, one scheduler and immutable fixture data. Ignore duplicate start actions while running. Reset cancels all timers, increments a run token to invalidate stale callbacks, restores stock/points/order IDs and returns focus appropriately. Replay resets before replaying. Pause preserves remaining delay. Tab-hidden pauses execution; returning leaves a clear Resume control. Cleanup on unmount.

No calls to Shopify, payment providers, ERP or fiscal services. Analytics, if enabled, is separate and must not transmit fixture interactions as real commerce transactions. Show an ordered textual timeline with pending/active/completed states distinguished by text/icon as well as color. A polite live region announces each completed step, not visual pulse frames. Never ask for card, bank, tax or customer details.

Optional educational failure mode may demonstrate recovery, but default demo must be deterministic; never introduce random failures that appear to be a broken production system.

## 10. Commerce solution builder

### 10.1 Inputs and semantics

Business type radio group: Retail business, Online-only business, Wholesale/B2B, Other/Not sure. Exactly ten capabilities with stable IDs:

| ID | Label | Detail route |
|---|---|---|
| `ecommerce` | Shopify ecommerce | ecommerce |
| `retail-pos` | Retail & POS | omnichannel-retail |
| `b2b` | B2B / wholesale | `/shopify#b2b` |
| `erp` | ERP & inventory | erp-operations |
| `payments` | Online payments | payments |
| `fiscalization` | Fiscalization | fiscalization |
| `loyalty` | Customer & loyalty | customer-loyalty |
| `bnpl` | BNPL / flexible payments | flexible-payments |
| `logistics` | Logistics | erp-operations |
| `automation` | Integrations & automation | integrations-automation |

Capabilities are independent requirement flags, not quotes or guaranteed compatible products. No silent selections, forced bundles, automatic pricing or credit assessments. Business type may highlight recommendations with an explicit “Suggested” label but must not select them without action. Initial state: no business type and no capabilities selected. General contact remains available without completing the builder.

Optional fields in the builder: current platform (plain text, maximum 100 characters), store count band (0, 1, 2–5, 6–20, 21+), and project notes (maximum 1000 characters). For V1, keep free-text fields in the contact page if it simplifies persistence and privacy; do not put them in URLs.

### 10.2 State and handoff

```ts
type CapabilityId = 'ecommerce' | 'retail-pos' | 'b2b' | 'erp'
  | 'payments' | 'fiscalization' | 'loyalty' | 'bnpl'
  | 'logistics' | 'automation';
type BuilderSelection = {
  version: 1;
  businessType: 'retail' | 'online' | 'b2b' | 'other' | null;
  capabilities: CapabilityId[];
};
```

Use a reducer/shared client context for the active selection. Count derives from unique IDs; stable catalog order determines display/export order. Persist only non-sensitive selections in sessionStorage with a version field; handle blocked storage, invalid JSON and old schemas by falling back safely. Do not persist names, email, phone or project free text by default.

“Discuss my project” navigates to `/contact` with the selection in sessionStorage and optionally an allowlisted query representation such as `?business=retail&cap=ecommerce,erp`. Only enum IDs may be serialized. Parse, deduplicate, length-limit and discard unknown IDs. Query wins over stored state only when it contains valid explicit selection parameters; otherwise retain the existing selection. URL manipulation cannot inject HTML or recipients.

“Add to my project” on a solution updates the same selection and announces success without forcing immediate navigation. Contact renders editable capability checkboxes and a preview of the brief; server validation is independent of browser state.

### 10.3 Output and edge cases

Controls: Reset, Copy project brief, Download brief (.txt), Discuss my project. Copy uses the Clipboard API where available; on failure show a selectable text area. Download uses a local UTF-8 Blob, sanitized fixed filename and revoked object URL. The builder must work without analytics or a server connection.

Brief template:

```text
Digital Commerce — Project requirements
Business type: [selected label or Not specified]
Requested capabilities:
- [selected capability labels, stable catalog order]

This is a preliminary requirements brief, not a quotation or
confirmation of platform, integration or provider availability.
```

Disable capability-brief export until at least one capability is selected and explain why, while keeping “Contact us” available. Reset clears selection and session state; a brief undo affordance is preferable to a blocking modal. Update selected count in a polite live region. Use native checkboxes/radios and fieldsets; large clickable labels, clear selected/focus states and no drag-only interaction.

## 11. Contact form and delivery contract

### 11.1 Fields

| Field | Required | Validation / behavior |
|---|---|---|
| Name | Yes | Trim; 2–100 Unicode characters; allow real international names |
| Company | No | Up to 150 characters |
| Email | Yes | Valid practical email syntax, max 254 characters; do not reject personal domains |
| Phone | No | Up to 40 characters; flexible international input |
| Primary interest | No | Allowlisted option from solution categories plus Other |
| Business type/capabilities | No | Typed builder selection; deduplicated allowlist, max ten |
| Project message | Yes | 20–5000 characters, plain text |
| Privacy acknowledgment | Yes | Unchecked; links to published notice; not marketing consent |
| Marketing consent | Omit in V1 | If later introduced, separate, optional and unchecked |
| Honeypot | Hidden from users/assistive technology | Abuse signal; avoid trapping autofill or legitimate users |

Visible submit label: “Send inquiry”. Pending: “Sending…”. Success: “Thank you. Your inquiry has been received.” Error: “We couldn't send your inquiry. Your details are still here—please try again.” Do not show success before the backend accepts delivery into its durable system. Do not promise a response time without a real policy.

### 11.2 API contract

`POST /api/inquiries`, same origin, JSON request up to 32 KiB. Schema version 1; generated request UUID used as an idempotency key. Fields: name, company, email, phone, primaryInterest, message, builderSelection, privacyAcknowledged and privacyNoticeVersion. No client-controlled recipient, sender, template path or redirect URL.

Responses: `202 { status: 'accepted', inquiryId }` only after durable queue/provider acceptance; `400` malformed input; `422` field errors using safe field keys; `413` excessive size; `429` throttled with Retry-After; `503` unavailable/provider failure. Return a request ID without disclosing provider internals. Success means received for processing, not delivered to a human inbox. Delivery failures after acceptance must be observable and retried or surfaced operationally.

Use a server-side adapter for the selected email/CRM provider. A verified fixed sender sends to a confirmed allowlisted destination; validated user email is Reply-To only. Escape message content in templates; no raw HTML interpolation. Apply server validation even if browser validation passed, consistent with [OWASP input validation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html).

Default abuse controls: same-origin checks, bounded request size, per-source and global distributed rate limits (initial tuning: 5 attempts/15 minutes/source), honeypot and provider budget limits. Account for shared networks; return accessible retry guidance. Use a challenge only if abuse warrants it and provide an accessible alternative. Avoid logging full IPs or form bodies unnecessarily.

Use a durable idempotency record (24-hour default, subject to approved retention) so retries after a network timeout do not send duplicate inquiries. A network timeout retains the same key; an edited new inquiry gets a new key. If provider delivery is queued, implement bounded retries and an operational failure queue. Mock mode is explicitly labeled in previews and prohibited in production builds.

## 12. Application architecture and implementation conventions

### 12.1 Default stack

Next.js App Router, React, TypeScript strict mode, CSS Modules or a consistent utility styling system, GSAP/ScrollTrigger for targeted animation, Canvas 2D for hero and SVG/HTML for ecosystem. Default to CSS Modules plus CSS custom properties to minimize styling dependencies. Use accessible native controls or a vetted primitive library only where necessary. Avoid Redux, WebGL, smooth-scroll libraries and a CMS until a concrete requirement justifies them.

Resolve compatible supported package versions at implementation time, pin them in a lockfile and record runtime requirements. This document deliberately does not prescribe a potentially stale “latest” version. Keep public content in Server Components/static output and interactive islands in narrowly scoped Client Components. This follows [Next.js component architecture](https://nextjs.org/docs/app/getting-started/server-and-client-components); metadata belongs in the server-rendered route layer via the [metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).

### 12.2 Suggested structure

```text
src/
  app/
    layout.tsx
    page.tsx
    solutions/page.tsx
    solutions/[slug]/page.tsx
    shopify/page.tsx
    services/page.tsx
    about/page.tsx
    contact/page.tsx
    privacy/page.tsx
    cookies/page.tsx
    api/inquiries/route.ts
    robots.ts
    sitemap.ts
    not-found.tsx
    error.tsx
  components/
    layout/{Header,MobileMenu,Footer,SkipLink}.tsx
    ui/{Button,Field,Card,Disclosure,StatusMessage}.tsx
    hero/{Hero,HeroCanvas,MotionPreference}.tsx
    ecosystem/{EcosystemExplorer,EcosystemList}.tsx
    simulator/{CommerceSimulator,simulatorReducer}.tsx
    builder/{SolutionBuilder,BuilderProvider,builderReducer}.tsx
    contact/{InquiryForm,RequirementsSummary}.tsx
  content/{site,solutions,services,ecosystem,copy}.ts
  lib/{validation,heroLoader,briefExport,analytics}.ts
  server/{inquiryService,deliveryAdapter,rateLimit,idempotency}.ts
  styles/{tokens,global}.css
public/
  brand/
  media/hero/<asset-version>/
  media/solutions/
tests/{unit,integration,e2e,accessibility}/
docs/{asset-register,content-verification,qa-report,deployment-runbook}.md
```

Use one content catalog for cards, detail routes, ecosystem links and builder mappings. Validate slugs and references at build time. Generate solution routes from allowed slugs and return 404 for unknown slugs. Do not duplicate draft copy across components. Keep server-only secrets/adapters out of client imports. Browser APIs only inside client lifecycle code with capability checks; never crash server rendering on `window` or localStorage.

### 12.3 Configuration and trust boundaries

Maintain a typed site configuration with separate candidate/internal and publishable fields. Unknown strings are `null`, never fake values. Example conceptual fields: brandName, canonicalOrigin, legalEntity, publicEmail, publicPhone, address, socialLinks, verifiedClaims, analyticsEnabled, heroManifestPath and inquiryDeliveryEnabled. A claim requires verification evidence/date before rendering. Production build validation blocks critical missing configuration and any enabled unverified claim.

Environment examples: `SITE_URL`, `INQUIRY_FROM`, `INQUIRY_TO`, `DELIVERY_API_KEY`, `RATE_LIMIT_STORE_URL`, `RATE_LIMIT_STORE_TOKEN`, `PREVIEW_MODE`, optional analytics identifier. Only genuinely public values use a public environment prefix. Provide `.env.example` with empty values and explanations; never real credentials. Host-specific settings belong in the deployment runbook.

No backend database is required for marketing content. Durable delivery/rate-limit/idempotency state may require managed storage. Choose region, access control and retention only after the owner selects providers and privacy requirements. Avoid making the entire site dynamic because the contact endpoint is dynamic.

## 13. Responsive and progressive-enhancement requirements

| Width/context | Required behavior |
|---|---|
| 320–767px | Single-column content, mobile menu, static hero by default, stacked simulator, list ecosystem, non-sticky builder summary |
| 768–1023px | Two-column grids where readable; poster hero unless tested eligibility enables scrub; readable diagram/list choice |
| 1024–1439px | Full desktop layout and eligible hero sequence; diagram/detail split; sticky builder summary within section |
| 1440px+ | Capped content width; larger media breathing room; text sizes remain capped |
| Short landscape viewport | Compact header/stage, preserve CTAs, remove unnecessary pinning, menu scrollable |
| 200% zoom / 400% reflow | No clipped content or overlapping controls; stack layouts naturally; no two-axis page scrolling |

Use content-based breakpoints rather than user-agent detection. Respect safe-area insets. Avoid `100vh` assumptions on mobile browsers. Prevent horizontal overflow from animated elements and SVGs. Intrinsic image dimensions and aspect ratios reserve layout space. Sticky summaries must never cover footer or form actions.

Without JavaScript: navigation, content, solution links and contact information remain usable; show static ecosystem and demo explanation. Provide a native HTML inquiry form path with server-side validation/confirmation, or clearly disclose JavaScript dependency and provide a confirmed alternative contact method. Preferred implementation supports native form POST with redirect to an accessible confirmation page while JSON submissions use the same inquiry service. Interactive demos may require JavaScript but cannot hide the company's proposition.

## 14. Accessibility acceptance requirements

Target WCAG 2.2 AA. The following are project requirements; passing automated checks alone is not a conformance claim. Use the [W3C WCAG 2.2 standard](https://www.w3.org/TR/WCAG22/) as the normative reference.

- Semantic landmarks, skip link, logical headings, meaningful link names and one main H1 per page.
- All features operable by keyboard; visible focus; sticky elements must not obscure focused content.
- Normal text contrast at least 4.5:1; large text and essential UI graphics at least 3:1.
- Prefer 44–48px touch targets throughout, exceeding the AA minimum where feasible.
- Reflow, text resizing and orientation changes preserve content and function.
- Native labels, fieldsets, autocomplete attributes and inline form errors associated with controls.
- On failed submit, focus an error summary with links to fields; preserve user values.
- Announce meaningful status changes politely; no live narration of scrolling or decorative frames.
- Reduced-motion mode removes scrub travel, parallax, pulses and animated typography; state remains understandable.
- No flashing content; pause/stop controls for continuing motion; no autoplay sound.
- Decorative media has empty alt/hidden semantics; informative diagrams have equivalent text.
- Modals/menus restore focus and do not trap users after closure.
- Test forced colors, screen readers and touch, not only mouse/visual inspection.

## 15. Performance budgets and instrumentation

These are engineering targets to measure, not results already achieved. Core Web Vitals targets at the 75th percentile: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, aligned with [Web Vitals guidance](https://web.dev/articles/vitals?authuser=115). Lab checks provide prelaunch signals; production field data requires sufficient real traffic and must be reported separately.

| Resource/behavior | Initial budget |
|---|---|
| Initial mobile transfer, excluding deferred sequence | ≤1.2 MB compressed |
| Initial route JavaScript | ≤200 KB gzip, with interaction code split/deferred |
| Initial CSS | ≤50 KB gzip |
| Critical font transfer | ≤160 KB total |
| Hero poster | ≤180 KB mobile; ≤300 KB desktop |
| Desktop image sequence | ≤10 MB total, loaded progressively; target ≤6 MB |
| Optional mobile sequence | ≤3 MB; never default under data-saving mode |
| Initial decoded desktop frame cache | ≤12 frames and approximately 72 MiB target |
| Animation scheduling | Target smooth 60Hz on reference hardware; no recurring >50ms main-thread tasks |
| Layout movement | Reserve all media and status-panel space; avoid intentional content jumps |

Measure compressed transfer with cache disabled and separate first-load from repeat-load results. Test a representative mid-range mobile device and throttled network, plus real iOS Safari for memory and canvas behavior. Cache immutable versioned assets with long-lived headers; HTML/config uses appropriate short-lived/revalidation behavior. Use a CDN and compression. Avoid loading full hero frames through per-frame runtime image transformation services.

Degradation order when budgets fail: remove pointer effects → remove optional page transitions/3D → reduce sequence resolution/count → reduce decoded cache → use poster. Preserve useful interactions and text before decorative motion. Never lower accessibility to achieve performance numbers.

## 16. SEO and structured content

Server-render meaningful headings, paragraphs and links. Every public route gets unique title, description, canonical URL and social preview. Canonical origin is a verified configuration, not hardcoded to an unconfirmed domain. Use absolute asset URLs only after origin verification.

| Page | Proposed title | Proposed description |
|---|---|---|
| Home | Digital Commerce — Connected Commerce | Connect Shopify, retail and business operations through a coordinated commerce experience. Explore our solutions and discuss your project. |
| Solutions | Commerce Solutions — Digital Commerce | Explore ecommerce, retail, ERP, payments, fiscalization, loyalty and integration requirements for your business. |
| Shopify | Shopify Development & Integration — Digital Commerce | Plan a Shopify storefront and connected workflows across retail, operations and customer systems. |
| Services | Commerce Strategy & Implementation — Digital Commerce | Explore strategy, experience design, implementation, integration, migration and ongoing support. |
| About | About Digital Commerce | Learn about our approach to connecting commerce experiences and business operations. |
| Contact | Contact Digital Commerce | Tell us about your business and the commerce systems you want to connect. |

Detail-page metadata derives from its unique copy, not a repeated keyword block. Generate XML sitemap from enabled, indexable routes only. Robots rules do not secure content: staging must also be access-controlled and marked noindex. Confirm production has no inherited noindex before launch. Set real 404 status for missing pages. Implement redirects for any migrated URLs only after the old URL inventory exists.

Organization JSON-LD includes verified name, canonical URL, approved logo and confirmed social links only. Omit unverified address, phone, ratings and partnership. BreadcrumbList on detail pages. No fake reviews, AggregateRating, Product offers or fabricated FAQ rich-result promises. Add hreflang only when actual translated equivalents exist. Open Graph image: approved 1200×630 brand composition with safe text area and no unsupported claims.

## 17. Privacy, security and analytics

### 17.1 Security controls

HTTPS-only production. Configure CSP compatible with the actual framework/assets; start in report-only during testing and enforce after violations are resolved. Prefer self-hosted fonts/media and minimal third parties. Use script nonces/hashes where appropriate; avoid broad wildcard or unsafe-inline permissions merely to suppress errors. Include `object-src 'none'`, suitable `frame-ancestors`, `base-uri` and `form-action` restrictions in the final reviewed policy.

Set HSTS after HTTPS/subdomain readiness is confirmed, `X-Content-Type-Options: nosniff`, restrictive Referrer-Policy and Permissions-Policy. Do not preload HSTS blindly. Protect secrets server-side, validate all inputs, render text safely and prohibit arbitrary recipient/URL forwarding. Sanitize externally supplied SVGs before inline use. Dependency/license review and vulnerability checks run before release; investigate findings rather than blindly applying breaking upgrades.

No file uploads in V1. No payment/card input. No public admin UI. Use least-privilege provider credentials, separate preview/production credentials, rotation procedure and redacted monitoring. Rate limits must work across instances; an in-memory limit alone is insufficient on distributed hosting.

### 17.2 Privacy and measurement

Default analytics off until owner selects a provider and approves the data/cookie behavior. No advertising pixels, session replay or third-party marketing embeds by default. If optional tracking requires consent under the chosen implementation/jurisdiction, prevent loading before consent, offer equally accessible rejection and withdrawal, and test those paths. Legal basis and retention are owner/legal-review decisions, not assumptions in this technical spec.

When enabled, allowlisted events: `ecosystem_select`, `simulator_start`, `simulator_complete`, `builder_capability_toggle`, `builder_brief_copy`, `builder_contact_continue`, `inquiry_submit_attempt`, `inquiry_accepted`, `inquiry_failed`. Allowed metadata: component ID, capability ID, selected count, page path and coarse error category. Never send name, email, phone, company, project message, raw URL query strings or exported brief. Inquiry acceptance is the conversion event; button click alone is not a lead.

Use anonymous aggregate performance/error monitoring where approved; redact URL parameters and form state. Document exactly which cookies/storage keys exist, why, lifetime and deletion behavior. Select a retention policy for inquiries, rate-limit signals, idempotency records and logs before launch. Avoid duplicating all lead data in operational logs.

## 18. Asset register and production requirements

| ID | Asset | Status / handling |
|---|---|---|
| B01 | Primary wordmark and inverse variants | Raster reference inspected; original vector UNKNOWN |
| B02 | Favicon/app icon using square motif | To create from approved mark; inspect at 16/32px |
| V01 | Cinematic omnichannel hero | User reports created; actual file/specifications UNKNOWN |
| P01 | Desktop/mobile hero posters | Derive from approved V01 or approved still; not yet available |
| V02 | Exploded architecture video | Suggested only; replace with SVG assembly for required release |
| V03/V04 | Light ecosystem/retail journey videos | OPTIONAL, not assumed available |
| I01–I09 | Storefront, POS, ERP, payments, fiscalization, loyalty, BNPL, logistics, automation art | Commissioned/licensed assets UNKNOWN; consistent neutral SVG fallback allowed |
| A01 | Interactive ecosystem | Implement in SVG/HTML |
| A02 | Transaction simulation | Implement locally with synthetic data |
| A03 | Solution builder | Implement with typed controls/state |
| S01 | Social-sharing image | Produce from approved brand assets |

All imagery belongs to one visual campaign: black or porcelain architectural studio, realistic hardware/materials, restrained green light, simple composition. No unrelated stock-office photographs. Avoid text baked into illustrations. Track creator/source, license, approval, dimensions, intended placement, alt text, file sizes and checksum for each asset. Do not use remote inspiration-search images as production assets.

If the video or vector logo remains unavailable, deliver a clearly labeled preview with a static architectural placeholder and the provided raster logo at a suitable size. Production may use an approved static hero as an explicit alternative; do not silently claim the cinematic requirement was completed.

## 19. Test plan and acceptance matrix

Implement meaningful unit, integration and end-to-end tests. Do not generate superficial tests that merely duplicate constant definitions. Keep screenshots and measured reports alongside the release artifact.

| ID | Area | Acceptance evidence |
|---|---|---|
| T01 | Routes/content | Every required route renders substantive unique content; internal links and anchors resolve; unknown routes return 404 |
| T02 | Fact integrity | No unverified contacts, partner badges, client logos, fake testimonials, placeholder legal text or future fixed copyright year |
| T03 | Hero | Start/middle/end and reverse mapping correct; fast jumps, failed frame, missing manifest, resize and navigation cleanup tested |
| T04 | Hero fallback | No frames fetched in reduced-motion/static mobile mode; poster and CTAs usable offline/when loading fails; no blank scroll runway |
| T05 | Ecosystem | Every node selectable with mouse/touch/keyboard; details/links match; mobile list conveys same relationships |
| T06 | Simulator | Double click cannot duplicate; stock 24→23 exactly once; pause/resume/reset/replay work; stale timers cannot mutate reset state |
| T07 | Simulator isolation | Network inspection proves no commerce/payment/fiscal calls; no card inputs or real tracking links |
| T08 | Builder | All ten IDs selectable; count unique; reset, persistence, invalid queries, storage failure, export and contact handoff tested |
| T09 | Contact validation | Invalid/oversized input rejected server-side; Unicode names accepted; errors accessible and values retained |
| T10 | Delivery | Verified test inquiry reaches intended test destination; duplicate retry suppressed; provider failure, timeout and retry paths tested |
| T11 | Accessibility | Automated scans plus keyboard-only review, screen reader, zoom/reflow, contrast, reduced motion and menu focus checks |
| T12 | Performance | Budget report on representative routes; cold-load lab metrics, frame memory behavior and network profile recorded |
| T13 | SEO | Metadata/canonical/sitemap/status/structured data verified; preview noindex and production indexing checked separately |
| T14 | Security/privacy | No exposed secrets, unsafe interpolation or unrestricted destination; rate limiting and consent/storage behavior verified |
| T15 | Responsive | 320, 375, 390, 768, 1024, 1440 and 1920px; short landscape; no accidental horizontal overflow |
| T16 | Browser support | Current and previous major Chrome/Edge/Firefox/Safari at test time; actual iOS Safari and Android Chrome checked |
| T17 | Deployment | Clean build, configured environment, immutable media paths, working custom domain/TLS and rollback rehearsal |

Suggested tooling: unit runner for reducers/schemas, Playwright for routes/interactions, axe integration for automated checks, Lighthouse for lab diagnostics and manual screen-reader/device review. Select versions at implementation time. A Lighthouse accessibility score of 100 is a target diagnostic, not proof of conformance. Performance scores should be reported with device/network configuration, not presented as universal guarantees.

Visual regression captures: desktop/mobile homepage; hero first/final/static states; every inner-page template; ecosystem selection; simulator idle/complete; builder empty/selected; contact error/success; menu open; reduced-motion and high-zoom states. Disable animation deterministically for stable snapshots, then test actual motion separately.

## 20. Delivery phases and deployment runbook

### Phase 1 — Foundation

Inspect repository guidance and assets, record unknowns, initialize compatible stack, create design tokens and typed content catalogs. Build all static pages and navigation with accessible responsive layout. Keep claim/contact configuration empty until verified.

### Phase 2 — Core interactions

Implement ecosystem, simulator and builder with local deterministic state, accessible semantics and tests. Connect builder selection to the inquiry form. Ensure useful static fallbacks before animation polish.

### Phase 3 — Media and motion

Inspect actual hero, derive manifest/posters/frames, benchmark memory/network behavior and add scroll enhancement. Complete consistent solution imagery. Add optional motion only after budgets pass.

### Phase 4 — Delivery and verification

Configure real inquiry provider with approved test recipient, validate delivery/error/idempotency behavior, review business/legal copy, run test matrix and remediate failures. Produce explicit passed/failed/not-tested results.

### Phase 5 — Production release

1. Choose host supporting static pages plus the inquiry backend; default candidate is a managed Next.js-compatible host, not a mandatory vendor commitment.
2. Create protected preview environment with noindex; use non-production credentials and test recipient.
3. Run reproducible install, typecheck, lint, unit/integration tests, production build, E2E and accessibility checks in CI.
4. Upload versioned media before switching HTML/manifest references; validate all asset paths.
5. Configure confirmed domain, canonical origin, TLS, mail authentication/provider verification, rate-limit storage and monitoring.
6. Verify production environment never points at mock delivery, unverified recipients or test-only claims.
7. Record known-good deployment ID and perform smoke tests: homepage, detail page, hero fallback, builder handoff and one authorized synthetic inquiry.
8. Remove production noindex only after launch approval/configuration is complete; retain access control/noindex on previews.
9. Monitor delivery failures, application errors and performance after launch. Assign an operational owner.
10. Roll back application/content/manifest together to the recorded release if smoke checks fail; keep previous versioned assets available. Assess any inquiry queue separately so rollback does not duplicate or discard submissions.

No deployment, DNS change, account creation or external-provider purchase is authorized by this document alone. A coding agent implementing the site should prepare a reviewable preview and perform the deployment steps only within the user's actual authorization.

### 20.1 Required handover artifacts

- Source repository with lockfile and reproducible setup commands.
- README covering runtime, local development, builds, tests and environment configuration.
- Content/claim verification register and unresolved-items list.
- Asset register, media manifest, approved masters location and optimization procedure.
- QA report with test date, browsers/devices, results, performance measurements and limitations.
- Deployment/rollback runbook, provider ownership and inquiry-delivery troubleshooting.
- Editing guide for copy, contacts, solution catalog, capabilities and hero replacement.
- Accessible preview and production URL only when those environments actually exist.

## 21. Release gates and definition of done

### 21.1 Preview can proceed now

No missing video, contact address or partner detail should prevent work on the layout, content structure and local interactive features. Use labeled preview placeholders, null contact fields and a static hero fallback. Record assumptions visibly in project documentation.

### 21.2 Production blockers

- Canonical domain and public contact/delivery destination not confirmed.
- Inquiry backend cannot reliably accept and deliver messages or exposes sensitive data.
- Company/legal content required for the actual implementation remains unreviewed.
- Unverified partnership/compatibility claims or unlicensed imagery remain enabled.
- Hero has no approved asset/fallback, or animation breaks mobile/accessibility/performance requirements.
- Critical keyboard, form, navigation, security or responsive failures remain.
- Mock demo behavior is presented as a real commercial transaction/integration.

A partner badge is not required for launch; removing the unverified badge resolves that gate. Additional video generation, case studies and a CMS are not launch blockers. If an approved static hero ships instead of scrub mode, explicitly record the cinematic feature as deferred rather than complete.

### 21.3 Completion checklist

- [ ] Required sitemap and reviewed copy implemented.
- [ ] Brochure/logo direction translated faithfully into a responsive green design system.
- [ ] Actual hero inspected, or explicitly approved static alternative recorded.
- [ ] Ecosystem, simulator and builder pass functional and accessibility checks.
- [ ] Builder brief is editable and arrives correctly in a real test inquiry.
- [ ] Unverified company/contact/partner details omitted or validated with evidence.
- [ ] SEO, privacy, security and performance requirements tested.
- [ ] Deployment and rollback procedures verified for the chosen environment.
- [ ] Handover documents distinguish passed, failed and untested items.

## 22. Compact instruction for the implementing coding agent

Implement this specification as a complete responsive Digital Commerce corporate website. Preserve the premium black/porcelain aesthetic, Digital Green accents and square logo motif. Build the six primary destinations and eight solution pages with substantive copy. Make the ecosystem explorer, local transaction simulator and ten-capability solution builder genuinely functional. Treat the user's created hero video as an existing asset to inspect, not as proof of any particular format or quality. Add progressive scroll scrubbing only when the real asset and performance tests support it. Keep all essential content and navigation usable in static/reduced-motion mode. Do not fabricate business facts, contacts, partnerships, testimonials or integration support. Produce a reviewable preview, meaningful test evidence and a deployment-ready handover; report unresolved launch blockers explicitly.

---

End of standalone specification. External documentation links support technical implementation choices; the project requirements remain contained in this file. The referenced conversation and imagery supplied the creative direction, not verification of business claims.
