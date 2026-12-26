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

- **2026-12-26:** Ran `npm ci` and started `npm run dev`. It serves at http://localhost:5173 and returns 200. Vite prints about 70 non-blocking `xing-blog` warnings. Most are blog posts that link to service pages that don't exist (`hair-spa`, `cysteine`, `tattoo`, `hair-straightening`). The rest are meta titles over 60 characters and featured image alt texts missing the primary keyword. These warnings were already there, and nothing has been fixed yet.
- **2026-12-26:** Switched the local clone to `UAT`, tracking `origin/UAT`. Added this handoff file. No site code has changed yet.

## Pending tasks from the user

- None yet. Record each new request here, and move it to the change log when it is done.
