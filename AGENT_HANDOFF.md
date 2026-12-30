# Agent handoff: XING Salon website

Read this first. It tracks what this project is, where things live, and every change made from 2026-12-26 on. **Add an entry to the change log below for every change you make.**

## Ground rules

- **Work on the `UAT` branch only.** Never commit to or push `main`.
- **Pushing `main` deploys to production** (`.github/workflows/deploy-hostinger.yml`).
- **Pushing `UAT` publishes the UAT site:** `publish-uat-static.yml` builds a noindex static site into the `uat-static` branch, and Hostinger pulls that branch (served under `public_html/uat`). `deploy-uat.yml` is a manual FTPS fallback only.
- Other remote branches: `production-static`, `seo-indexing`, `uat-static`. These are build outputs or side branches, so don't edit them.
- Commit under the repo owner's git identity only, with no co-author lines. Make small commits.
- On 2026-12-26, `UAT` was 125 commits ahead of `main` and 0 behind.

## Stack

- Vite + React 18 + TypeScript + Tailwind, and framer-motion. Pages are prerendered (`scripts/prerender.mjs`).
- `server/` holds the Express API for gift and membership leads (nodemailer, zod). It is built with `npm run build:api`.
- Node 20.19 or later (`.nvmrc` says 22).
- Build: `npm ci && npm run build`. The output is `dist/`.
- Checks to run before a release: `npm test`, `npm run seo:audit`, `npm run mobile:audit`, `npm run consistency:audit`, `npm run links`, `npm run seo:checklist`, `node scripts/crawl.mjs`.

## Layout

| Path | What it holds |
| --- | --- |
| `src/App.tsx`, `src/main.tsx`, `src/routes/Landing.tsx` | App entry and routing |
| `src/pages/` | Page components: About, Booking, Branch, CelebrationOffers, Faq, IndividualOffer, Membership, Offers, Privacy, Referral, Salons, Service*, blog/ |
| `src/components/` | Sections (Header, Hero, Footer, BookingModal, HomepageOffers, and so on), plus subfolders blog, branch, gift, nav, offers, service, services, ui |
| `src/data/` | All site content and facts: `branches.ts`, `branchPages/` (brookfield, hsr-layout, sarjapur-road), offers, membership, FAQs, media, `bookingLinks.ts` |
| `src/lib/` | Helpers: analytics, tags, offers, `offerPageHtml.ts`, prerender, whatsapp |
| `src/shared/` | Lead schema and messages, shared with the server |
| `content/blog/` | Blog posts in Markdown |
| `content/offer-pages/` | The 3 all-salon offer pages (hair colour, hair treatment, skin care), as HTML |
| `public/offer-pages/` | CSS and JS for those pages (`site-theme.css`, `offer-actions.js`, `salon-picker.js`). These files are versioned for cache busting. |
| `public/` | Images, videos, fonts, og images, icons, `_headers`, `robots.txt` |
| `scripts/` | Build steps and audits |
| `server/` | Express lead API |
| `tests/` | Vitest suites. `gbp.test.ts` locks the salon facts to the Google Business Profiles. |
| `docs/` | `CONTENT_STYLE.md`, plus seo/, prompts/ (past task prompts) and cleanup/ |
| `README.md` | Full how-to: content, images, offers, deploy, and the older change log |

Salons: Sarjapur Road, HSR Layout and Brookfield. Use the single `SALON_ORDER` everywhere.

## State at handoff (latest UAT commits)

- `8ae9144`: Offer pages' CSS and JS are versioned, so returning visitors get the updates.
- `0cd72bd`: Offer cards lead with "Call now", and the salon picker shows salon details.
- `6443108`: The per-salon offer pages are merged into 3 all-salon offer pages.
- `b1af3cd`: Referral rewards form added.
- `29ae229`: Celebration and membership offer creatives added.

## Change log (newest first)

### 2026-12-30: Mobile menu drawer redesigned (not committed)

- **Drawer**: `components/nav/MobileMenu.tsx`. One `MenuRow` and one `PanelHeader` for every screen; the first screen, Services, a category, Offers and Salons. Popular chips and the short descriptions are in `src/data/navMenus.ts`.
- **Panels** are a stack: the ones underneath stay mounted (hidden and `inert`), so Back finds the same scroll position. They slide with CSS, not framer-motion, whose features load late. Taps are ignored while a panel moves, so a double tap can't skip a level.
- **Scroll lock**: `<html>` has its own `overflow-x`, so `overflow: hidden` on `<body>` alone does not stop the page. `Modal` also locks `<html>`, for the drawer only.
- Tests: tap, phone Back, Escape, quick taps and links at 320-430px. The drawer also runs on the campaign pages, inside a shadow root.

### 2026-12-30: Automatic rows, before/after crossfade, new Why Xing copy (not committed)

- **Rows**: `src/hooks/useAutoCarousel.ts` is the one timer for every automatic row; `components/ui/SnapRow.tsx` draws the row, its loop copies (inert, `data-clone`) and the desktop arrows. Give a row `autoPlayMs` to make it move. No dots, pause buttons or phone arrows anywhere.
- **Slides advance by frame, not by clock**, so a slow frame never makes a row leap. If the browser leaves a swipe between two cards, the hook finishes the move.
- **Before/after**: `BeforeAfterRow` in `components/BeforeAfter.tsx`. Only the active card crossfades, then the row moves on. Reduced motion shows both photos side by side.
- **Why Xing**: replaces the 2026-12-30 note below: one layout, no `variant` or `intro`; copy in `src/data/whyXing.ts`. The titles use a separate `Poppins 700` font file (`.heavy` in `index.css`) so other bold text is unchanged.
- `SnapRow` and `WhyXing` are also rendered in Node by `vite.config.ts`: no `window` while rendering.

### 2026-12-30: Salon pages rebuilt, mobile rules, header, speed (not committed)

- **Salon pages**: `BranchPage.tsx` is one template with a fixed section order; words and the six offers per salon are in `src/data/branchPages/`. The FAQ holds the old Quick answers (`#quick-answers` still lands there); `QuickAnswers.tsx` is unused.
- **Spacing and sizes**: header heights in `tailwind.config.ts` (`header`, `header-sm`, `subnav`), gutters and section padding are `--gutter` and `--section` in `index.css`. `whyXingHtml.ts` and `site-theme.css` hold copies for the campaign pages.
- **Swipe rows** need `relative`, or screen-reader labels in off-screen cards widen the page. Stacked cards that phones show one at a time are hidden by CSS width, not by JS, because the page shows before the app starts.
- **Speed**: the app starts after first paint (`src/lib/startAfterPaint.ts`); a button tapped earlier is replayed on `xing:ready` (`main.tsx`). The stylesheet is inlined, except on pages over the 40 KB gzip budget, which link it (`scripts/prerender.mjs`).
- Verified: 184 routes at 320-1440, build, tests (same 3 old failures). The campaign pages keep their supplied `noindex`.

### 2026-12-30: Why Xing, call/WhatsApp routing, one offers file

- **Why Xing**: words in `src/data/whyXing.ts`, section in `src/components/WhyXing.tsx` (`variant` full or compact). Once per page: full on home, /about, /salons/*; compact on services, categories, offers, office-ready and membership. The three campaign pages get it as plain HTML (`src/lib/whyXingHtml.ts`). Service pages' own lists are now "Benefits of ...".
- **Contacts**: numbers only in `src/data/branches.ts`. Use `getContact(salon?)`, or `pageContact()` (`src/lib/contact.ts`) for a page's general buttons. `Button` names the salon in its aria-label by itself; a plain link uses `contactLabel()`. Never type a number (tests/sitewide.test.ts checks).
- **Offers**: `src/data/individualOffers.ts` is the one source for cards, offer pages, campaign pages, booking form, schema, llms.txt and blog price tokens (`{{price:<offer id>}}`). `offerPages.ts` is gone. The campaign pages (`content/offer-pages/`) use tokens filled by `src/lib/campaignPage.ts`; an unknown token stops the build.
- Hair Spa is on /hair-treatment-offers. The birthday card said 30% and now says 20%, like its poster and page (owner to confirm).
- Waiting on the owner: Hydra Facial 6 or 7 steps; membership benefit and validity; what Hair Spa 2 + 1 means; Express or Anti-Aging Facial.

- **2026-12-30, client reviews are an endless slider (not committed):** `Reviews.tsx` shows all 5 on home, /offers and Office Ready (`limit` prop gone). The list is rendered 3 times and rests on the middle copy; the row is moved by hand through `--at`, so don't also move it from React. `reviews.items` has two new fields, `service` and `highlight` (an exact piece of the quote).
  Verified: tsc, tests (same old failures), two loops at 360–1920 on all three pages, swipe, drag, arrows, dots, pause, reduced motion.
- **2026-12-29, home slider has 5 photos, each with its own quote (not committed):** the "Let it flow." slide was removed at the owner's request (its image files are still there, unused); photos come from `scripts/hero-images.mjs` (originals in `media-originals/home-hero/`); quotes, alts and positions are in `heroSlides` in `content.ts`. Slide 1's quote is the h1. The headline size cap in the entry below is gone: the wide photos keep faces clear.
  `PageMeta.preload` takes `media` and a second image (`also`), written by `vite.config.ts`, so phones and desktops each preload their own slide 1. Verified: tsc, all slides at 360–1920, loop, swipe, dots, pause, reduced motion.
- **2026-12-29, home hero is a full-screen photo slider (not committed):** `Hero.tsx`, `.home-hero*` in `index.css`, `hero.slides` in `content.ts` (its comment says how to add a slide and the photo sizes). One slide now, so no timer, dots or pause button; two or more start the slider.
  From about 1600px the headline is capped below its 7vw size so it stays off her face. Verified: tsc, browser at 360–2560, slider tested with two temporary slides (removed). This replaces the 2026-12-28 hero layout below.
- **2026-12-29, /offers opens on the offers (not committed):** intro section removed; 18 cards (16 offers + Office Ready + Refer a Friend), 3 per row from lg; filters All/Hair/Skin/Special follow `#hair-offers`, `#skin-offers`, `#special-offers` (`OffersPage.tsx`).
  Offers menu is those 3 links + "View all offers" (`navMenus.ts`); the Office Ready `feature` card is gone from `MobileMenu.tsx`. Verified: tsc, campaign and order tests, browser at 360–1440.
- **2026-12-28, site-wide copy trim (not committed):** service pages say suitability, time and salons once, in `ServiceEssentials` ("Plan Your Visit"); the generic consultation, outcomes and client-goals blocks (`ServiceDecisionSupport.tsx`) and fallback benefits/process copy are gone. Offer cards show name, price and "Best for…" instead of the description.
  Service, branch, About, membership, FAQ, booking and referral copy shortened; titles, meta, H1s, URLs, prices, terms and blog unchanged. New-page FAQ answers are now 15–50 words and intros 60–110 (`tests/catalogue.test.ts`).
- **2026-12-28, home hero redesign (not committed):** `Hero.tsx`, `.home-hero` in `index.css`, `hero` in `content.ts`; portrait files `public/images/home-hero-portrait-*`, original in `media-originals/home-hero/`. `hero.image` stays only for the About page.
  The home preload in `seo.ts` is now AVIF, and `hero_cta_click` (book / services) is a new analytics event.
- **2026-12-28, Services menu trimmed (not committed):** short names (`menuName`, `menuTitle`) and new icons (hair, face, polish, spa, hand) in both menus only; `menuLabel`, `title` and `chip` are unchanged for the pages.
  Verified: tsc, catalogue and order tests, browser at 390/1024/1280 and `/hair-colour-offers`.
- **2026-12-28, simpler nav and Services menu (not committed):** nav is Home, Services, Offers, Salons, Blogs, FAQ, About Us; Office Ready and Refer a Friend sit under Offers. Menu data (`needs`, `popularServices`, `menuOrder`, `menuNote`, `groupNames`) is in `services.ts`.
  Verified: tsc, the 3 test files (only the old `campaign.test.ts:116` failure), browser at 390/1024/1280 and `/hair-colour-offers`.
- **2026-12-28, blog expansion (not committed):**
  - 50 new posts in `content/blog/` (100 in total). List, photos and open questions: `docs/seo/blog-manifest.md`.
  - `src/blog/build.ts`: tokens such as `{{price:keratin}}` and `{{hours:hsr-layout}}` are filled from site data; an unknown token stops the build. Word range is now 600–1,850.
  - `scripts/blog-images.mjs`: photo map covers all posts except tattoo and the two kids' posts. Salon photos only, no AI images.
  - 42 older posts edited: links to retired service pages, long meta titles, question headings, links to new posts. The "case study" is now clearly labelled a planning example (same URL).
  - Checks: same 4 test failures as before the work. The site-wide `#bridal` and `#guides` anchor errors in `seo:audit` are not from the blog work.
- **2026-12-26, Office Ready page redo (not committed):**
  - **Photos:** the user supplied 6 editorial photos.
    - Originals moved from Downloads to `media-originals/office-ready/*.jpeg`. That folder is gitignored, as the README says originals stay out of git.
    - Web copies are in `public/images/office-ready-*.webp`, with `-480` versions and a `srcSet`.
    - `office-ready-men-light` is cropped above the "FOLLOW LIGHT" text printed on the original.
    - Where they're used: hero = men-suit + women-blazer; Men cards = men-light, men-chair, men-suit; Women cards = women-laptop, women-blazer, plus `reel-haircut-1-poster` (a real Xing photo) until a third women's photo arrives; corporate section = team.
    - Tall photos use `object-top`, so heads aren't cropped.
  - **Corporate Enquiry** is now a real form. `QuickEnquiry` with `type="corporate"` collects name, phone, company, team size (optional), "Interested in" and preferred salon. It sends `type: 'corporate'` and `corporate.company` to the existing `/api/form-submit.php`, which already accepts corporate leads. No new endpoint. WhatsApp stays as a secondary link.
  - **Booking context:** package and hero booking links now carry the visitor's remembered salon (`useBranch()` → `?salon=<id>`), for example `/book-appointment?service=Office+Ready+Workday+Essential+(Women)&salon=brookfield&offer=XING+Office+Ready`.
  - **Analytics:** new events `office_ready_tab` and `office_ready_package_click`, added to the `AnalyticsEvent` union in `src/lib/analytics.ts`. Call and WhatsApp clicks are still tracked globally.
  - **Design:** a cleaner hero with two portraits, the tabs beside the packages heading, numbered package and occasion lists, and a dark corporate section with the photo and the form side by side.
  - **Verified:**
    - `tsc` is clean and the build passes (129 pages prerendered).
    - 112 of 116 tests pass; the same 4 failures as before.
    - At 390px and 1280px: no horizontal scroll, CLS 0.000, no console errors, one H1, and no enquiry submitted.
  - **Open:**
    - The supplied photos look like stock or AI images taken from Pinterest. Their licence must be confirmed before publishing.
    - A third editorial women's photo is still needed.
    - Package prices and durations are still to come.

- **2026-12-26, XING Office Ready landing page (not committed):** new page at `/office-ready-packages`.
  - **Data:** `src/data/officeReady.ts` holds the typed content.
    - 3 Men + 3 Women packages. Each has `id`, `title`, `description`, `includes` and `image`, plus optional `price` and `duration`. These two are left empty on purpose and show only when filled.
    - Also holds the occasions, Why Xing, corporate, FAQ and final CTA copy.
    - `officeReadyBookingHref()` opens `/book-appointment?service=Office Ready <Package> (Men|Women)&offer=XING Office Ready`.
  - **Page:** `src/pages/OfficeReadyPage.tsx` (lazy-loaded).
    - Sections: breadcrumb, hero with 2 CTAs and men's and women's photos, Men/Women tabs (both panels are prerendered), occasions, Why Xing (existing claims only, hours from `allHoursText`), corporate section, compact `BranchesSection`, `FAQAccordion`, final CTA.
    - Corporate Enquiry opens the general WhatsApp (HSR) with a prefilled company and team-size message. The existing corporate lead form only sells Diwali gift cards, so it wasn't reused. A secondary link goes to corporate gift cards on `/membership-gift-cards#gift-cards`.
  - **Wiring:**
    - `src/lib/route.ts` (`isOfficeReady`, plus the not-found and home checks).
    - `src/App.tsx` (preload and render).
    - `src/components/Header.tsx` (Offers stays highlighted on this page).
    - `src/data/navMenus.ts` (an "Office Ready Packages" item under Offers, in both the desktop dropdown and the mobile drawer).
    - `src/data/seo.ts` (`officeReadyMeta`: the requested title, description and canonical, plus BreadcrumbList, WebPage and FAQPage schema).
    - `vite.config.ts` (head, sitemap and prerender). The sitemap and prerender pick it up automatically: 129 pages are prerendered.
  - **Tests:** `tests/campaign.test.ts` now expects the extra nav item.
  - **Verified:**
    - `tsc` is clean and the build passes.
    - 112 of 116 tests pass; the same 4 failures as before, none involving this page.
    - At 390px and 1280px: one H1, no horizontal scroll, no console errors, every internal link returns 200, and every image has a width and height.
    - Tabs work, the nav works on desktop and mobile, and the booking page shows the package and offer.
  - **Still needed from the business:**
    - Package prices and durations.
    - Confirmation that all 3 salons offer the packages.
    - Corporate terms and an email address for corporate leads.
    - Dedicated men's and women's photos. The current ones are reused: the women's photo has an Instagram banner behind it, and one men's card photo is a stock-style image.

- **2026-12-26, conversion pass (not committed):** the goal was fewer choices, less text, and more calls and WhatsApp chats.
  - **One-tap contact.** General Call buttons go to `tel:+918970007440` (Sarjapur Road). General WhatsApp buttons go to `https://wa.me/919380812348` (HSR Layout). Neither asks which salon.
    - The defaults live in `src/data/branches.ts` (`DEFAULT_CALL_HREF`, `DEFAULT_WHATSAPP_HREF`).
    - `PICK_CALL` and `PICK_WHATSAPP` in `src/lib/whatsapp.ts` now equal these defaults.
    - `generalMessage()` rewrites general texts to "Hi Xing! I'd like to book X. Preferred salon: ". The old `___ (location)` blanks are gone.
    - `BranchPicker` now handles Directions only.
    - Links for one named salon keep that salon's number. So do the tattoo and gym numbers.
  - **Booking.** `/book` gets a "Preferred salon" choice with a "Not sure" option. Not sure is sent as "HSR Layout (not sure)", so every lead still names a salon.
  - **Offer HTML pages** (`content/offer-pages/*`, `public/offer-pages/*`, `src/lib/offerPageHtml.ts`):
    - Hero: one benefit line, the lowest existing price, the real rating via `{{rating.top}}` and `{{reviews.total}}` (now filled by `vite.config.ts`), and Call now + WhatsApp.
    - Cards: one line each, Call now, WhatsApp and a small Book link.
    - Order: results > reviews > how it works > form > 4 FAQs > locations.
    - The form drops email and adds Preferred salon. It now sends JSON to `/api/form-submit.php`. The old `send-enquiry.php` never existed.
    - The auto-opening lead popup and the salon picker are off. Enquire buttons scroll to the inline form.
    - One 2-button sticky bar. The `.mobile-dock` is removed.
    - The announcement bar and the 3-number utility bar are hidden (`<Header utilityBar={false}>` in the embed).
  - **`/offers`** (`src/pages/OffersPage.tsx`):
    - Rebuilt in the order hero > offers > results > 3 reviews > 3 steps > short form (`components/offers/QuickEnquiry.tsx`) > 4 FAQs > locations.
    - The sticky bar has 2 buttons (`MobileStickyBar contactOnly`).
    - The single offer pages' hero has Call now + WhatsApp.
  - **Site-wide.** `OfferPopup` is no longer mounted; its file is kept.
  - **Home** (`src/routes/Landing.tsx`):
    - New order: Hero > 6 offers > Services > `HomeResults` (4 before/after pairs = 8 images) > 3 reviews > compact salons > CtaBand.
    - WhyChoose, Reels, SignatureColor, FromOurBlog and MembershipBanner are off the home page; their files are kept.
    - The Hero has 1 sentence, 2 buttons and 1 rating line. The leaf drawing and the spinning badge are removed. The "Add. 5% Off" caption now reads "Extra 5% off when you book online".
  - **Tests.**
    - Added `tests/contact.test.ts`. The `pageClaimMessage` test is updated for the new message.
    - `tsc` is clean. 112 of 116 tests pass.
    - These 4 failures were already there and are not from this pass: `booking` "no network request" and `campaign` "nav LinksMenu" (both fail on untouched UAT code), plus `polish` "vocabulary" and `polish` "breadcrumb" (the book and birthday pages, which this pass didn't touch).
  - **Open questions for the owner:**
    - The offer pages' 12 review quotes have no source. Keep them only if they are real.
    - The offer pages' FAQ answers are still over 20 words.
    - The home hero kept "Book Appointment" as its primary button, alongside WhatsApp.

- **2026-12-26:** Ran `npm ci` and started `npm run dev`. It serves at http://localhost:5173 and returns 200. Vite prints about 70 non-blocking `xing-blog` warnings. Most are blog posts that link to service pages that don't exist (`hair-spa`, `cysteine`, `tattoo`, `hair-straightening`). The rest are meta titles over 60 characters and featured image alt texts missing the primary keyword. These warnings were already there, and nothing has been fixed yet.
- **2026-12-26:** Switched the local clone to `UAT`, tracking `origin/UAT`. Added this handoff file. No site code has changed yet.

## Pending tasks from the user

- Content trim brief (5 phases): Phase 1 Offers done (commit below). Pending: Phase 2 service pages, Phase 3 salon pages + local SEO, Phase 4 home/nav/other pages, Phase 5 full audit. Rules: max words/screens per page, locked URLs/titles/H1s/alts/analytics, 3 audit rounds per phase, one checkpoint + one phase commit, never push.

### Office Ready: easy to find + home intro (uncommitted)
- Main menu: new top-level **Office Ready** item (`content.ts` nav, after Offers). `Header.tsx`: `OFFICE_READY_ID` → `officeReadyPath`, active on `/office-ready-packages` (no longer lights up Offers). Fits at 1024px.
- Phone menu: Offers panel opens with an Office Ready feature card (`navMenus.ts` `offersMenu().feature`, men-suit photo). The Offers list still has "Office Ready Packages".
- Footer Quick Links: "Office Ready Packages".
- Home: new `src/components/HomeOfficeReady.tsx` (`#office-ready`), placed after `HomepageOffers` in `Landing.tsx`. Uses the same two hero photos as the page (men-suit, women-blazer), the 3 package names, "Explore Packages" (`#packages`) and "For Teams" (`#corporate`). No prices.
- Images: no new images were found on Desktop, OneDrive Desktop, Downloads or Pictures; the 6 in `media-originals/office-ready/` are the only ones.
- Verified: tsc clean, build (129 pages), vitest 112/116 (same 4 old failures), Playwright 390/1024/1280: no overflow, no console errors, images load, nav/drawer/footer links work.
- Open: photo licensing, a third women's photo (placeholder still on one card), package prices/durations.

### Office Ready: 2 packages (uncommitted)
- `officeReady.ts`: 6 packages → 2 (`office-ready-men` ₹1,999 from, men-chair photo; `office-ready-women` ₹3,499 from, women-laptop photo), each with `category`. Section "One Visit. Office Ready."; hero/FAQ/final copy no longer implies several packages. `officeReadyBookingHref(pkg?, salonId)` uses the title as the service ("Office Ready for Men"); new `officeReadyWhatsappText`.
- `OfficeReadyPage.tsx`: tabs, their state and `office_ready_tab` (analytics.ts) removed. 2 centred cards (max-w-4xl, side by side from md, men first): Call now (`PICK_CALL`), WhatsApp (`whatsappLink`), "Book online" link (tracked `office_ready_package_click`).
- `HomeOfficeReady.tsx`: price line and chips → "For Men, from ₹1,999" / "For Women, from ₹3,499" links to the card anchors (prices from data).
- `Header.tsx`: desktop nav gap `gap-4 xl:gap-6 2xl:gap-8` so Book Appointment fits at 1024px.
- Verified: tsc clean; npm test 112/116 (same 4 old failures); Playwright 390/1024/1280 on page and home: both cards, all links, # anchors land, no overflow, no console errors, no form requests.

### Content trim, Phase 1: Offers (commit "Content trim: offers")
- Checkpoint commit b874c13 first. Baselines: scratchpad only (not in repo).
- `/offers` (`OffersPage.tsx`): compact cards (96px poster, name, price, one line, Call now + WhatsApp), best 6 then a "Show all offers (16)" disclosure (`aria-expanded`), category chips (`aria-pressed`). All 16 offer links stay in the HTML (`hidden` li). Removed: HomeResults strip, 3-step section, per-card "Book online" (one "Or book online" link under the hero). H2 "Salon Offers in Bangalore". 20.8 → 8.1 screens, 1,074 → ~790 words at 390px.
- 3 landing pages (`content/offer-pages/*`): new H1s "Hair Colour / Hair Treatment / Skin Care Offers in Bangalore", old slogan as `.hero-slogan`; keyword + 3 areas in first paragraph and offers H2. color→colour in visible text only (alts, values, scripts untouched). Max 4 reviews; filler intros, duplicate form heading and step text cut; FAQ copy that talked about "supplied creatives" rewritten. Expired posters ("valid until 15/30 Sept") swapped for the dateless `/images/offers/*-offer-800.webp` versions; gallery images lazy. Skin page: "client feedback" gallery removed (it showed hair-colour posters). 9.5–10 → 5.7–7.0 screens.
- `site-theme.css`: 12px floor, 44px links, 16px body on phones, compact phone cards (Call/WhatsApp/Book on one row from 375px), tighter steps/salons, readable review names, desktop body padding for the floating pill.
- Verified: tsc; tests 112/116 (same 4 old failures); seo/consistency/links/perf/checklist no new errors; mobile:audit 820 → 794 (/offers 11 → 0). Browser 360–1440: no overflow/console errors, Call+WhatsApp+price above the fold, filter/show-all/forms/FAQ/menu/gallery work, no leads sent.
- Owner to reconfirm: every offer price; nanoplastia ₹5,999 (cards) vs ₹5,499 (treatment hero poster); highlights "was" ₹599 vs ₹499 on old poster; body polish file says 35% off, poster ₹4,999 from ₹7,999; meaning of "*" on Hair Spa ₹1,999* and skin "from ₹1,999*"; real skin-care feedback photos; whether the 12 hair-colour/treatment reviews are verbatim (4 kept each).

### Office Ready redesign (commit "Office Ready redesign")
- `officeReady.ts` holds all copy: new hero (H1 "Office-Ready Grooming for Men and Women"), package `label`/`focus`, `how` steps + men-light photo, corporate title/text (4 item blocks removed), 4 new FAQs (also the FAQPage schema), final CTA title, `whatsappText`. Removed `occasions`, `why`, `formTitle/formText`, `allHoursText` import. Each photo once, with new alts and a per-photo `object-position` (`focus`); people are not presented as clients.
- `OfficeReadyPage.tsx` rebuilt: hero = two link tiles (men-suit / women-laptop → `#office-ready-men/-women`, `data-primary-cta`), Call now + WhatsApp from 768px only; packages (men-chair / women-blazer, 4:3 → 4:5 from 768px, Call now · WhatsApp · Book online); how it works (photo beside steps, also on phones); Reviews(3); companies (team photo 16:10, form, WhatsApp + gift links); salons; FAQs (now inside a Section); berry final CTA. One `ContactButtons` pair everywhere (48px, Call first/filled, WhatsApp second/outlined); `data-cta` per section for click tracking; `office_ready_package_click` on tiles and Book online.
- `App.tsx`: Office Ready gets the contact-only sticky bar. `seo.ts`: preload sizes match the tile. `QuickEnquiry`: company + team size side by side on phones. `OffersPage.tsx`: its FAQ wrapped in a Section (had no container). `scripts/mobile-audit.mjs`: links with `data-primary-cta` count as the first-screen CTA.
- Result: 12.5 → 10.3 screens at 390px (site footer alone is ~2 screens). tsc; tests 112/116 (same 4 old failures); seo:audit unchanged; page mobile errors 10 → 8 (left: packages 2.0–2.9 and corporate 1.5–1.9 screens; 320px first screen). Browser 360–1440: faces intact, tiles jump with heading visible, no overflow/console errors, no leads sent.

### Offer posters replaced (commit "Replace offer posters")
- Source: the 13 finalised PNGs in the user's Downloads (`Xing_*_Master_Logo.png`, `Xing_*_Revised_Photo.png`, `Xing_Global_Colour_01_Logo_Consistent.png`). Converted with sharp at existing paths: WebP q84 + AVIF q60, 480/800 px for `-offer` sets, native 1254 px for `2026-hair-colour/`. Square kept, no crop, no upscaling (skin posters are 800 px).
- Mapping: `2026-hair-colour/global-colour.webp` ← Global_Colour_01 (colour page hero + Global card); `global-hair-colour-offer-*` ← Global_Colour_02 (/offers, home, /offers/global-hair-colour); `highlights` / `balayage` (both sets) ← 03 / 04; `keratin-`, `nanoplastia-`, `olaplex-`, `anti-dandruff-scalp-offer-*` ← treatment 02–05; `hydra-facial-`, `body-polish-`, `hair-spa-`, `monthly-facial-offer-*` ← skin Revised_Photo 01–04.
- New: `hair-treatment-all-offer-*` ← Hair_Treatment_01. The treatment hero and its "all" picker entry pointed at `https://xingsalons.com/images/hairtreatmentoffers/xing-hair-treatment-all.png` (live site); now the local WebP (only source edit).
- Crazy colour (follow-up): `2026-hair-colour/crazy-colour.webp` + `crazy-fashion-offer-*` ← `Xing_Crazy_Fashion_Colours_05_Master_Logo.png` (same 4 sizes/formats). Loads on /hair-colour-offers, /offers and /offers/crazy-fashion-colour at 390 + 1280, uncropped.
- Not touched: `offers/*-480/800` photo sets (not posters), dated November campaign posters (`offer-nov-*`).
- Verified: build (129 pages); every poster loads (no 4xx) on the 3 offer pages, /offers, home and 11 offer detail pages at 390 + 1280; no `object-fit: cover` crops; tests 112/116 (same 4 old failures); seo:audit 303 = 303; links: only the 19 old blog redirect warnings.
- Owner to note: the new highlights poster says was ₹599 while the site data says was ₹499 (`offerPages.ts`), left unchanged.
