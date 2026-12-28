# RCCG Living Seed Church, Ota — Official Website

A fast, accessible, fully static multi-page website for **RCCG Living Seed Church, Ota (Seed Arena)**, Ogun State, Nigeria.

Built with Next.js (App Router) and exported as plain HTML, CSS and JavaScript, so it can be hosted on any static host — Vercel, Netlify, Cloudflare Pages, GitHub Pages or ordinary cPanel hosting.

---

## 1. What is in the site

Exactly **seven pages** plus a branded 404 page:

| Page | Route | Contents |
| --- | --- | --- |
| Home | `/` | Hero, Welcome, Vision & Mission preview, Weekly Services, Pastorate preview, Ministries preview, Gallery preview, Giving invitation, final invitation |
| About Us | `/about/` | Who we are, RCCG Vision & Mission, beliefs (introduction + notice), core values, history placeholder |
| Pastorate | `/pastorate/` | Clearly marked placeholder profile cards until official profiles are supplied |
| Ministries | `/ministries/` | Clearly marked placeholder cards until official ministries are supplied |
| Gallery | `/gallery/` | Filterable masonry gallery of 21 supplied church photographs with an accessible lightbox |
| Giving | `/giving/` | Why we give, giving categories, Scripture, verified giving channels (currently a "coming soon" notice) |
| Contact Us | `/contact/` | Contact details, enquiry form, map, **Plan Your Visit** section (`#plan-your-visit`) |

The header CTA **PLAN YOUR VISIT** always links to `/contact/#plan-your-visit`.

### Content status at a glance

| Item | Status | Where it lives |
| --- | --- | --- |
| Official logo | **Supplied** — used in header and footer, never recreated, distorted or cropped | `public/images/logo/rccg-living-seed-logo.jpg` |
| 21 church photographs | **Supplied** — 6 featured in the homepage preview, all 21 in the gallery | `public/images/gallery/` + `data/gallery.ts` |
| Hero & Welcome photos | **Supplied** (chosen from the photo set) | `public/images/homepage/` + `data/site.ts` |
| Welcome message, Hero headline | **Supplied** | `components/home/hero.tsx`, `components/home/welcome-section.tsx` |
| RCCG Vision & Mission | **Supplied** — reproduced word for word | `data/about.ts` |
| Weekly services | **Confirmed only**: Sun Workers Meeting 7–8 AM, Sunday School 8–9 AM, Main Service 9–11 AM; Wed Bible Study from 6 PM | `data/services.ts` |
| YouTube channel | **Supplied** — every "Watch Live on YouTube" button points to it | `data/site.ts` (`youtube`) |
| Instagram, Facebook, X, TikTok, YouTube | **Supplied** — all open in a new tab | `data/site.ts` (`socialLinks`) |
| Street address, phone, email, WhatsApp | **Awaiting confirmation** — honest "coming soon" notes are shown | `data/site.ts` (`contact`) |
| Pastorate names, positions, photos, bios | **Awaiting confirmation** — marked placeholders | `data/pastorate.ts` |
| Ministries / departments list | **Awaiting confirmation** — marked placeholders | `data/ministries.ts` |
| Giving bank / payment details | **Awaiting confirmation** — honest notice, no account numbers, no payment gateway | `data/giving.ts` |
| Fuller statement of faith, founding history | **Awaiting confirmation** — honest notices | `data/about.ts` |
| Contact form delivery | **Not configured yet** — inactive notice shown until a Web3Forms key is added (see §8) | `.env.local` |
| Final domain name | **Placeholder**: `https://rccglscota.org` | `.env.local` (`NEXT_PUBLIC_SITE_URL`) |

> **Content policy:** nothing about the church has been invented. Wherever information has not been confirmed, the website says so plainly and explains where the confirmed information will appear. Please keep this standard when editing.

---

## 2. Tech stack

- **Next.js 16.5.3** (App Router, `output: "export"`, `trailingSlash: true`)
- **React 19.3.1** and **TypeScript 5.9**
- **Tailwind CSS 4** (via `@tailwindcss/postcss`)
- **lucide-react** for icons, with a small custom `components/ui/brand-icons.tsx` for social/brand marks
- **Google Fonts** loaded through `next/font/google`: Fraunces (display) and Manrope (body)
- No database, no server runtime, no tracking scripts, no payment processing

### Brand palette (defined in `app/globals.css`)

| Token | Hex |
| --- | --- |
| Deep Blue | `#315073` |
| Green | `#269B55` |
| Turquoise | `#22B8B5` |
| Purple | `#A6207D` |
| Orange | `#F19837` |
| Golden Yellow | `#F5D13C` |
| Light Grey / Mist | `#F4F6F8` |
| White | `#FFFFFF` |

Deep blue and green carry most of the design, with the other colours used as accents.

---

## 3. Requirements & local development

- **Node.js 20 LTS or newer** (Node 22 is recommended; Netlify config pins Node 22)
- npm (bundled with Node.js)

```bash
npm install
npm run dev        # development server at http://localhost:3000
npm run build      # production static export to ./out
npm run start      # preview the exported site locally (uses `npx serve out`)
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

**Windows PowerShell note:** `npm.ps1` is often blocked by the execution policy. Use `npm.cmd` in PowerShell:

```powershell
npm.cmd install
npm.cmd run build
```

**Windows build note:** Next 16.5 writes a few client-router segment payloads as folders on Windows (`out/about/__next.about/__PAGE__.txt`) instead of the flat filenames the browser requests (`out/about/__next.about.__PAGE__.txt`). The `build` script runs `scripts/fix-windows-export.mjs` afterwards to flatten them. On macOS/Linux the script is a no-op. Always use `npm run build` rather than calling `next build` directly.

---

## 4. Environment variables

Copy `.env.example` to `.env.local` and edit:

| Variable | Purpose | Default if unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site address used for canonical URLs, Open Graph/Twitter tags, JSON-LD, `sitemap.xml` and `robots.txt`. No trailing slash. | `https://rccglscota.org` |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Access key for the Contact page enquiry form (see §8). | Empty → honest "form not active yet" notice |

Both values are **build-time** values: after changing them, run `npm run build` (or redeploy) for the change to appear. They are public values, not secrets — never put private API keys in `NEXT_PUBLIC_*` variables.

---

## 5. Project structure

```text
.
├─ app/
│  ├─ layout.tsx              # Root layout: fonts, metadata, OG/Twitter, JSON-LD, header/footer
│  ├─ globals.css             # Tailwind 4 theme tokens, base styles, shared component classes
│  ├─ page.tsx                # Home (nine sections in the required order)
│  ├─ about/page.tsx          # About Us
│  ├─ pastorate/page.tsx      # Pastorate
│  ├─ ministries/page.tsx     # Ministries
│  ├─ gallery/page.tsx        # Gallery
│  ├─ giving/page.tsx         # Giving
│  ├─ contact/page.tsx        # Contact Us + #plan-your-visit
│  ├─ not-found.tsx           # Branded 404 page
│  ├─ sitemap.ts, robots.ts   # Generated on build using NEXT_PUBLIC_SITE_URL
│  ├─ icon.png, apple-icon.png# Favicons generated from the official logo
│  └─ favicon.ico
├─ components/
│  ├─ layout/                 # header.tsx (sticky nav + mobile drawer), footer.tsx
│  ├─ home/                   # hero, welcome-section, vision-mission-section, services-section,
│  │                          # pastorate-preview, ministries-preview, gallery-preview,
│  │                          # giving-invitation, visit-cta
│  ├─ services/               # service-overview.tsx (Sunday, Wednesday, Online cards)
│  ├─ pastorate/              # pastorate-grid.tsx
│  ├─ ministries/             # ministry-grid.tsx
│  ├─ gallery/                # gallery-grid.tsx (filters + dialog lightbox), gallery-preview.tsx
│  ├─ giving/                 # giving-details.tsx (verified details + copy buttons), giving-invitation.tsx
│  ├─ contact/                # contact-form.tsx (Web3Forms / inactive notice)
│  └─ ui/                     # button-link, logo, page-hero, section-heading, social-icons, brand-icons
├─ data/                      # ALL editable content lives here
│  ├─ site.ts                 # Name, location, URLs, logo, hero/welcome photos, contact, socials, YouTube
│  ├─ services.ts             # Confirmed weekly service schedule
│  ├─ about.ts                # Vision, mission, values, beliefs intro/notice, history placeholder
│  ├─ pastorate.ts            # Official profiles (empty) + marked placeholders
│  ├─ ministries.ts           # Official ministries (empty) + marked placeholders
│  ├─ gallery.ts              # 21 gallery photos with captions, categories, alt text, layout hints
│  └─ giving.ts               # Giving categories, Scripture, verified giving details (empty)
├─ lib/
│  └─ seo.ts                  # Shared metadata helper (canonical, Open Graph, Twitter)
├─ public/
│  ├─ images/logo/            # Official logo (510 × 510 JPEG)
│  ├─ images/homepage/        # hero-worship.jpg, welcome-praise.jpg
│  ├─ images/gallery/         # 21 supplied photographs, descriptively named
│  ├─ images/pastorate/       # Neutral placeholder portraits (used only while profiles are empty)
│  ├─ images/ministries/      # Neutral placeholder artwork (used only while ministries are empty)
│  └─ images/og/              # rccg-living-seed-ota-og.png (1200 × 630 social sharing image)
├─ scripts/
│  └─ fix-windows-export.mjs  # Post-build fix for Next static export on Windows
├─ .env.example               # Template for .env.local
├─ netlify.toml               # Ready-made Netlify build settings
├─ next.config.ts             # Static export, trailing slashes, unoptimised images
└─ package.json
```

---

## 6. Updating site-wide details (`data/site.ts`)

Open `data/site.ts`. Everything is plain TypeScript with comments.

### Contact details

```ts
contact: {
  streetAddress: "", // e.g. "12 Example Street, Ijoko Road"
  city: "Ota",
  state: "Ogun State",
  country: "Nigeria",
  phone: "",         // e.g. "+234 800 000 0000"
  email: "",         // e.g. "hello@example.org"
  whatsapp: "",      // digits only with country code, e.g. "2348000000000"
},
```

Leave a field as `""` until the church confirms it. What changes automatically when you fill each field:

- **streetAddress** — the Contact page and footer show the full address; the "full street address will be published" note disappears.
- **phone** — becomes a `tel:` link on the Contact page and footer.
- **email** — becomes a `mailto:` link, and an "Email the Church" button appears in the inactive contact-form panel.
- **whatsapp** — becomes a `https://wa.me/...` link on the Contact page and in the inactive contact-form panel.

The map on the Contact page uses Google Maps' embed for "RCCG Living Seed Church, Ota, Ogun State, Nigeria". Once the exact address or a Google Maps place link is confirmed, update `mapQuery` (and `mapLinkUrl` if useful) at the top of `app/contact/page.tsx`.

### Social links & YouTube

- `socialLinks` — label, handle, URL and icon for Instagram, Facebook, X, TikTok and YouTube. Rendered in the footer, mobile menu, Contact page and gallery CTA, always with `target="_blank" rel="noopener noreferrer"`.
- `youtube.url` — the channel URL. `youtube.liveUrl` is used by **every** "Watch Live on YouTube" button (homepage hero card and Online card, mobile menu, Contact page "Plan Your Visit"). It currently points to the official channel supplied by the church. If a direct live-stream URL becomes available, change `liveUrl` only.

### Site URL

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` (defaults to `https://rccglscota.org`). This is a placeholder until the final domain is confirmed. It is used by metadata, `app/sitemap.ts`, `app/robots.ts` and the JSON-LD in `app/layout.tsx`.

---

## 7. Replacing and adding photos

All images live in `public/images/`. With static export, images are served as-is, so **optimise large photos before adding them** (compress JPEGs/WebPs to roughly 200–500 KB each where possible) and keep the dimensions you record in `data/gallery.ts` accurate.

| What | File / field | Notes |
| --- | --- | --- |
| Official logo | `public/images/logo/rccg-living-seed-logo.jpg` (510 × 510) | Replace with a higher-resolution square version if supplied, keeping it uncropped on a light background. Update both `siteConfig.logo.width/height` in `data/site.ts` to match and regenerate `app/favicon.ico`, `app/icon.png` (128 × 128) and `app/apple-icon.png` (180 × 180) from the new logo. |
| Social sharing image | `public/images/og/rccg-living-seed-ota-og.png` (1200 × 630) | Shown when the site is shared on WhatsApp, Facebook, X, etc. Replace with an updated 1200 × 630 PNG. Its path is referenced once in `lib/seo.ts`. |
| Hero photo | `public/images/homepage/hero-worship.jpg` | Path in `siteConfig.images.hero`. A portrait-friendly crop works best (the hero frame is roughly 4:5). |
| Welcome photo | `public/images/homepage/welcome-praise.jpg` | Path in `siteConfig.images.welcome` (landscape frame, roughly 4:3). |
| Gallery photos | `public/images/gallery/*.jpg` + `data/gallery.ts` | See below. |
| Pastorate photos | `public/images/pastorate/` + `data/pastorate.ts` | Official portraits are not supplied yet; add them with the profiles. |
| Ministry photos | `public/images/ministries/` + `data/ministries.ts` | Optional images for ministry cards once the ministry list is confirmed. |

### Gallery photos (`data/gallery.ts`)

Each photo is one object in `galleryImages`:

```ts
{
  id: "unique-photo-id",
  src: "/images/gallery/your-photo.jpg",
  alt: "Describe who and what is in the photo for screen readers.",
  caption: "Short caption shown on the tile.",
  category: "worship-services", // see categories below
  width: 1080,                  // original pixel dimensions (used by the lightbox)
  height: 719,
  aspect: "landscape",          // tile crop shape: "landscape" | "portrait" | "square"
  focalPoint: "center 38%",     // optional CSS object-position for the crop
  featured: true,               // optional — shows in the homepage preview (up to 6)
}
```

Categories (`galleryCategories`): `worship-services`, `church-programmes`, `special-celebrations`, `conferences`, `community-activities`, `church-life`. Only categories that contain at least one photo appear as filter chips — `conferences` is defined but has no photos yet.

- **Add a photo:** save the file in `public/images/gallery/`, add an entry to `galleryImages`, run the site and check the crop (`aspect`/`focalPoint`) and caption.
- **Remove a photo:** delete its entry (and optionally the file).
- **Reorder:** the gallery shows photos in array order; the homepage preview shows `featured: true` entries first.
- **Current set:** all 21 supplied WhatsApp photographs were copied, descriptively renamed and given alt text, captions and categories. Several entries have `featured: true`; the homepage fills any remaining slots from the first photos in the list.

> Always keep `alt` text meaningful: it is what visually impaired visitors and search engines read. Avoid identifying people by name or title unless the church has confirmed it is appropriate.

---

## 8. Contact form (Web3Forms)

The Contact page uses [Web3Forms](https://web3forms.com), a free third-party form-delivery service, so the static site can email enquiries without its own server.

**Current state:** `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is not set, so the website deliberately shows a **"Form delivery not active yet"** panel with honest alternatives (Instagram, plus email/WhatsApp when supplied). It never displays a form that silently discards messages.

### To activate

1. Go to [web3forms.com](https://web3forms.com) and create a free access key using the church's official email address (the one that should receive enquiries).
2. In the project folder, create `.env.local` (copy `.env.example`) and add the key:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```
   In the Netlify/Vercel dashboard, add the same variable to the project's environment variables instead.
3. Rebuild and redeploy: `npm run build`.
4. The Contact page now shows the enquiry form (Name, Email, Phone optional, Subject, Message). On submit it POSTs JSON to `https://api.web3forms.com/submit` with the access key, a subject, reply-to email and an invisible honeypot field (`botcheck`).
5. Send a test enquiry and confirm it arrives at the church inbox. Check the Web3Forms dashboard for spam settings and (if you want) add their reCAPTCHA option.

**Notes**

- The access key is a public client-side key by design; do not put any private mailbox password in this project.
- The form only collects the details needed to reply. Update the privacy line under the form if the church adopts a formal privacy policy.
- If the key is removed later, the site automatically returns to the honest inactive notice.

---

## 9. Adding confirmed content

### Weekly services (`data/services.ts`)

`weeklyServices` feeds the homepage hero summary card, the "Come and worship with us" cards, the footer and the Contact "Plan Your Visit" section.

```ts
{ id: "bible-study", day: "Wednesday", name: "Bible Study", startTime: "6:00 PM" }
```

- Omit `endTime` when no finishing time is confirmed — the UI then shows **"From 6:00 PM"** (and the hero/footer summaries say "Bible Study from 6:00 PM").
- Only add or change service times that the church has officially confirmed.
- The three cards in `components/services/service-overview.tsx` are built around Sunday, Wednesday and Online worship. Adding a service on a new day would also need a new card.

### About Us (`data/about.ts` and `app/about/page.tsx`)

- `visionStatements` and `missionStatements` — official RCCG statements, reproduced exactly as supplied. Do not edit without confirmation from church leadership.
- `churchValues` — the seven values shown in the "convictions" grid (name, description, icon, accent colour).
- `beliefsIntroduction` and `beliefsNotice` — a short general introduction plus a note that the fuller statement of faith is pending. Replace with the approved statement and remove the notice once supplied.
- `historyPlaceholder` — the "Our history is being compiled" card. Replace it with confirmed history text in `app/about/page.tsx` when provided.

### Pastorate (`data/pastorate.ts`)

`pastorateMembers` is intentionally empty, so four clearly marked placeholder cards are shown (`pastoratePlaceholders`) with a "Profiles coming soon" notice. To add a confirmed profile:

```ts
export const pastorateMembers: PastorateMember[] = [
  {
    id: "pastor-full-name",
    name: "Pastor Full Name",
    position: "Official position or title",
    photo: "/images/pastorate/pastor-full-name.jpg",
    photoAlt: "Portrait of Pastor Full Name",
    bio: "Short official biography, if supplied.", // optional
  },
];
```

- Save the portrait in `public/images/pastorate/` (a consistent portrait crop — e.g. 4:5 — looks best).
- The moment `pastorateMembers` has at least one entry, the placeholders and the "coming soon" notice disappear on both the Pastorate page and the homepage preview.
- The homepage preview shows the first 4 profiles (`getPastoratePreviewList(4)`).
- Do not add names, titles or biographies until they are confirmed by the church.

### Ministries (`data/ministries.ts`)

`ministries` is intentionally empty, so six clearly marked placeholder cards are shown with a "Ministries coming soon" notice. To add a confirmed ministry:

```ts
export const ministries: Ministry[] = [
  {
    id: "ministry-name",
    name: "Official ministry name",
    description: "Short description supplied by the church.",
    image: "/images/ministries/ministry-name.jpg",
    imageAlt: "Description of the ministry photograph",
  },
];
```

- When `ministries` has entries, the placeholders and notice disappear on the Ministries page and the homepage preview (first 3 entries).
- Until a real ministry photo is available, you can omit the image or reuse a neutral placeholder path — just keep the alt text accurate.

### Giving (`data/giving.ts`)

`givingDetails` is intentionally empty, so the Giving page shows a **"Verified giving details are on the way"** panel with Contact and Instagram buttons. There are **no** fake account numbers, no payment forms, no gateway and no redirect to a payment processor.

Only publish details confirmed by church leadership:

```ts
export const givingDetails = {
  bankName: "Confirmed bank name",
  accountName: "RCCG Living Seed Church, Ota",
  accountNumber: "0123456789",
  otherChannels: [{ label: "Approved payment link", value: "https://..." }],
};
```

- Once the three bank fields are filled (or at least one `otherChannels` entry has a value), `hasGivingDetails()` becomes `true` and the page automatically switches to the verified details view with **Copy** buttons.
- Never add card-collection forms or unverified "support" links. The page's security note promises visitors that the website never collects card or bank details.

---

## 10. SEO, metadata and accessibility

- **Per-page metadata** is built with `createPageMetadata()` in `lib/seo.ts`: unique title, description, canonical URL, Open Graph and Twitter card. The layout adds a title template (`%s | RCCG Living Seed Church, Ota`).
- **Structured data** in `app/layout.tsx` is a JSON-LD `@graph` with `Church` (name, alternate name "Seed Arena", location in Ota, Ogun State, Nigeria, logo, and a `sameAs` list of the official social channels including YouTube) and `WebSite`. It contains only verified information; no invented address, phone number or founding date.
- **`app/sitemap.ts`** lists the seven pages; **`app/robots.ts`** points to the sitemap. Both use `NEXT_PUBLIC_SITE_URL`.
- **Favicons:** `app/favicon.ico`, `app/icon.png` (128 × 128) and `app/apple-icon.png` (180 × 180), generated from the official logo.
- **Open Graph image:** `public/images/og/rccg-living-seed-ota-og.png` (1200 × 630).
- **Accessibility:** semantic landmarks (`header`, `main`, `footer`, labelled `nav` elements), a skip link, one `h1` per page, visible focus styles, descriptive alt text, `aria-current="page"` navigation states, keyboard-accessible mobile menu (Escape closes) and gallery lightbox (Enter/Space opens, arrow keys browse, Escape closes), and `prefers-reduced-motion` support.
- After deploying to the final domain, set `NEXT_PUBLIC_SITE_URL`, rebuild, then submit the sitemap to Google Search Console and test the homepage in a social sharing debugger.

---

## 11. Deployment

The `npm run build` command writes a complete static site to **`out/`**. No Node server is required at runtime.

### Vercel (recommended)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset: **Next.js**. Build command: `npm run build`. Output directory: `out`.
4. Add environment variables (`NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` when the form is ready).
5. Deploy, then add the final custom domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match.

### Netlify

`netlify.toml` is already included (`npm run build`, publish `out`, Node 22, long-term caching for `/_next/static/*`).

1. Import the repository in Netlify.
2. Add the environment variables under **Site configuration → Environment variables**.
3. Deploy, then set the custom domain and update `NEXT_PUBLIC_SITE_URL`.

### Any static host / cPanel

1. Run `npm run build` locally (or in CI) with the production `.env.local` values.
2. Upload the **contents of `out/`** to your web root (`public_html` or equivalent).
3. The site uses trailing slashes (`/about/` → `out/about/index.html`), so it works on Apache/LiteSpeed/cPanel without rewrite rules.

### GitHub Pages

The `out/` folder can be published with any static-pages action. If the site is ever served from a sub-path (e.g. `username.github.io/repo/`), add `basePath` and `assetPrefix` in `next.config.ts` — a custom domain or root deployment needs no change.

> **Environment variables are baked in at build time.** After changing `.env.local` or dashboard variables, trigger a fresh build/deploy.

---

## 12. Quality assurance

The delivered build was verified with:

- `npm run typecheck` — 0 TypeScript errors
- `npm run lint` — 0 ESLint errors or warnings
- `npm run build` — clean static export of every page and static file
- **264 automated Playwright checks** on the default build (no form key) against the exported `out/` folder, plus **14 targeted checks** on a temporary build with a dummy Web3Forms key (empty-submit validation, exact POST payload, success state, error state), covering:
  - All seven pages load with HTTP 200, one `h1`, unique title/description, canonical URL, Open Graph/Twitter tags and JSON-LD
  - All images load (home, about, pastorate, ministries, gallery, giving, contact), including the 21 real gallery photos
  - Internal links resolve, including every `#anchor` target; header CTA reaches `/contact/#plan-your-visit` and scrolls to the section
  - Header/footer logo link home and load; favicon and social sharing image are present
  - Mobile menu (open, navigate, close, Escape), desktop active states, social links open in new tabs with `rel="noopener noreferrer"`
  - Gallery category filters, photo counts, lightbox open/next/previous/keyboard/backdrop close
  - Contact form inactive notice, no `<form>` rendered without a key, map embed, honest "coming soon" text, no invented street address/phone/email
  - Giving page has no bank details, no copy buttons and no payment inputs while unconfigured
  - No horizontal overflow at 360, 390, 768, 1024, 1280 and 1440 px widths
  - No console errors, uncaught exceptions or failed asset requests
- Manual visual review of desktop, tablet and mobile screenshots for every page and the lightbox.

The Playwright harness lives outside this repository (it was run from a temporary folder against `out/`), so the project has no extra test dependencies. To re-run the smoke checks after making changes:

```bash
npm run typecheck && npm run lint && npm run build && npm run start
```

Then click through the checklist above in a browser, including a narrow mobile viewport.

---

## 13. Still needed from the church

When these are confirmed, update the relevant data file and rebuild:

- [ ] Official pastorate profiles: names, positions, photos, bios (or a note that none should be listed)
- [ ] Confirmed list of ministries / departments / units, descriptions and optional photos
- [ ] Full street address and a precise Google Maps location/pin
- [ ] Official phone number, email address and WhatsApp line
- [ ] Verified giving details: bank name, account name, account number and any approved other channels
- [ ] Approved fuller statement of faith and founding history / milestones
- [ ] Final domain name (and any preferred email for the contact form)
- [ ] Web3Forms access key (create at web3forms.com with the church email) to switch the enquiry form on
- [ ] Any corrections to photo captions/categories, and confirmation that all 21 photos may be published publicly

---

## 14. Credits

- Photographs and logo: supplied by RCCG Living Seed Church, Ota.
- Fonts: Fraunces and Manrope via Google Fonts (open-source, SIL OFL).
- Icons: [Lucide](https://lucide.dev) (ISC licence) and custom brand marks in `components/ui/brand-icons.tsx`.
- Built for the glory of God and the service of the Seed Arena family.

> “Jesus Christ is the same yesterday and today and forever.” — Hebrews 13:8
