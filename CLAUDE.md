# 2devs

Website and brand for 2devs, a small software company in North Macedonia that builds web systems, mobile apps and websites. Clients are local and international.

The site is a draft. It isn't online, and text in [brackets] is a placeholder.

@apps/web/AGENTS.md

## Rules

- **Keep the fleet software client private.** Never use the client's name, logo, colors, contact details or branded screenshots in code, commits, pull requests or on the site. Describe only what the software does. If you aren't sure whether something identifies the client, ask.
- **Don't invent facts.** No made-up client names, numbers, reviews or features. Check a product's code or store page before you describe it. Use a [bracketed placeholder] for anything unknown, and label drawings that use sample data.
- **Change both languages together.** Every text change goes into `mk.ts` and `en.ts`.
- **Branch, then pull request.** Don't commit to `main`. Commit, push and merge only when asked.
- **Leave the Git email in this repo as it is.** It's set to a private GitHub address on purpose.

## Commands

Run these from the repo root:

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static files in apps/web/out
npm run typecheck
```

There are no automated tests. Before a pull request, run lint, build and typecheck, then look at both languages at desktop (1366 px) and phone (375 px) widths. Macedonian text is longer than English, so check it first for wrapping.

## Stack

- npm workspaces: `apps/*` and `packages/*`
- Next.js 16 (App Router), React 19 and TypeScript, exported as static files (`output: "export"`), so nothing can depend on a server at runtime
- Plain CSS in one file, `apps/web/app/globals.css`. No Tailwind or component library
- Planned: Expo for mobile apps in `apps/mobile`, using `packages/brand`. Client projects get their own repos

## Where things are

| Path | What it holds |
|---|---|
| `apps/web/app/(mk)` | Macedonian layout and page, served at `/` |
| `apps/web/app/(en)/en` | English page, served at `/en/`. Its layout is in `(en)` |
| `apps/web/app/global-not-found.tsx` | 404 page. Needed because each language has its own root layout. Uses the experimental `globalNotFound` option |
| `apps/web/content` | All page text: `mk.ts`, `en.ts` and their shared type in `types.ts` |
| `apps/web/components` | Page components |
| `apps/web/public/sites`, `apps/web/public/apps`, `apps/web/public/products` | Preview videos of the websites, apps and products, and their first frames |
| `apps/web/lib/site.ts` | Fonts, brand colors as CSS variables, page metadata |
| `packages/brand/src/index.ts` | Color and font values |
| `packages/brand/logo` | Logo files, SVG and PNG |

## Colors

`packages/brand/src/index.ts` is the source. `lib/site.ts` turns each one into a CSS variable, so use `var(--ember)` and never copy the hex value.

| Name | Hex | Variable | Use |
|---|---|---|---|
| Carbon | `#161616` | `--carbon` | Page background, text on light and orange sections |
| Ember | `#FF5A1F` | `--ember` | Main brand color: logo, main button, moving strip, contact section, focus outline |
| Peach | `#FFD3C2` | `--peach` | "How we work" section, some cards and cover tags |
| White | `#FFFFFF` | `--white` | Text on Carbon, some cards and cover tags |
| Graphite | `#5E5E5E` | `--graphite` | Secondary text on light backgrounds. Not used on the site yet |

Supporting grays exist only in `globals.css`: `--line` `#DEDBD9` (lines on white), `--line-dark` `#4A4A4A` (lines on Carbon), `--soft` `#C9C6C4` (secondary text on Carbon), `--panel` `#212121` (cards on Carbon).

Contrast, where normal text needs at least 4.5:

| Text on background | Ratio | OK for normal text |
|---|---|---|
| Carbon on White | 18.1 | Yes |
| Carbon on Peach | 13.2 | Yes |
| Carbon on Ember | 5.8 | Yes |
| Ember on Carbon | 5.8 | Yes |
| Graphite on White | 6.5 | Yes |
| White on Ember | 3.1 | **No.** Use Carbon text on Ember |
| Ember on White | 3.1 | **No.** Logo and shapes only |
| Ember on Peach | 2.3 | **No.** Decoration only |

## Type

All fonts load through `next/font` with Latin and Cyrillic characters, and are served from the site itself.

- **Fira Sans Extra Condensed** (`--display`): headings at weight 900, questions and contact details at 800. Headings are uppercase with tight line height.
- **JetBrains Mono** (`--mono`): small labels and the language switch, at 500.
- **IBM Plex Sans** (`--sans`): everything else, at 400, 500 and 600. Body text is 15 px with 1.6 line height.

A new font must support Macedonian letters: ѓ ќ ѕ џ ј љ њ. Also check that it draws Л, в and к the standard way. Sofia Sans uses Bulgarian shapes, so it was ruled out.

## Logo

The symbol is two chevrons: the first Carbon (White on dark), the second Ember. In the wordmark, the "2" is Ember. Always write the name as lowercase **2devs**.

| Background | File |
|---|---|
| Light | `logo-color.svg` |
| Dark | `logo-on-dark.svg` |
| One color only | `logo-black.svg`, `logo-white.svg` |
| Small or square spaces | `symbol-color.svg`, `symbol-on-dark.svg` |
| App icon | `app-icon.svg` |

PNG versions are in `logo/png`, along with `social-share.png` (1200 × 630). The letters are outlines, so the logo doesn't need the font. Import files as `@2devs/brand/logo/logo-color.svg`.

## Components

| Component | Props | What it does |
|---|---|---|
| `HomePage` | `content` | The whole page. Both languages render this one component with their own content |
| `Chevrons` | `first`, `second` (CSS colors, default Carbon and Ember) | The symbol as inline SVG, for decoration. Used on the cover, in the moving strip and on the service cards |
| `HeroStage` | `products`, `work` | The cover: the symbol and tags for the apps and client websites as decoration, hidden from screen readers, around `ProductClip`. Tags must not cover its pause button |
| `Marquee` | `words` | Decorative strip of moving words, built from the service names |
| `AppList` | `apps` (`work.apps`), `labels` (`work.preview`) | Published apps with walkthrough video, icon, text and store links. Names, icons and links are in the component; descriptions are in `content` |
| `PreviewVideo` | `src`, `width`, `height`, `title`, `labels` (`work.preview`), `children` | Silent looping video and its pause button. Client component: it plays only while on screen and does not start by itself when reduced motion is set |
| `SitePreview`, `AppPreview` | `id`, `title`, `labels`, and `href` with an optional `barLabel`, or `device` and `width` | `PreviewVideo` inside a small browser window, or inside a phone (`iphone` or `android`). The window shows the address, or `barLabel` for a site without its own domain |
| `ProductClip` | `title`, `labels` | `PreviewVideo` inside a small window on the cover, with a few seconds of the fleet software |
| `ProductPreview` | `id`, `title`, `labels` | `PreviewVideo` inside a wide window, for the products section |
| `SiteList` | `sites` (`work.websites`), `labels` (`work.preview`) | Client and demo websites with recording, logo, text and link. Logos are in the component; the rest is in `content`. A site without a logo shows its initial |

All except the five preview components are server components. Add `"use client"` only when something needs state or browser events.

Page order: header, hero, products (fleet software), work (mobile apps, websites), services, how we work, questions, contact, footer. The header button links to contact.

Reusable styles in `globals.css`:

- `.btn` is an outlined button for Carbon backgrounds; add `.solid` for the orange one
- `.muted` is secondary text, for Carbon sections only
- `--pad` is the side padding of every section

## Layout and accessibility

- Breakpoints: 1240 px (app cards go one under another), 1100 px (websites go from three in a row to two), 900 px (columns stack, menu moves below the logo), 560 px (single column, full-width buttons, no "Questions" link in the menu, so it stays on one row) and 374 px (smaller header, so the logo, button and language link stay on one row)
- Sections are full-width color blocks. Avoid gradients, shadows and emoji
- Motion is CSS only (except the preview videos), at the end of `globals.css`, inside `prefers-reduced-motion: no-preference`. Scroll effects also sit inside `@supports (animation-timeline: view())`. The page must be complete and readable without either
- Keep the skip link, the visible focus outline, the correct `lang` on each page and the reduced motion rule
- Decorative SVGs get `aria-hidden="true"`. Images that carry meaning get alt text

## Common changes

**Edit text:** change both files in `apps/web/content`. A missing field fails the build.

**Add an app:** add its id to `AppId` in `types.ts`, its description to both content files, a 192 × 192 icon to `apps/web/assets/apps`, an entry in `AppList.tsx`, and a video (see below). Check that the store links open and which countries have the app. WalletLess isn't in the US App Store, so its link points to the Macedonian store.

**Add a client website:** get the client's OK to show their name and logo. Add its id to `SiteId` in `types.ts`, its entry to both content files, a logo to `apps/web/assets/sites`, the logo to `SiteList.tsx`, and a recording (see below). It also appears on the cover, which has places for three; a fourth needs its own position in `globals.css`. The WalletLess website is left out there, because the app already has a tag.

**Add a demo website:** say in both languages that it is a demo for a made-up business, as with Studio Lunela and Sukalo. If it has its own logo, add it as for a client website; otherwise the card shows the initial. Keep it off the cover: a demo with a logo goes in `notOnCover` in `HeroStage.tsx`.

**Add or update a website recording:** put `<id>.mp4` (H.264, 800 × 450, no sound, about 12 seconds, under 1.5 MB) and its first frame as `<id>.jpg` in `apps/web/public/sites`. Record the site at 1280 × 720, scrolling slowly and ending back at the top so it loops. Redo it when the website changes.

**Add or update an app video:** put `<id>.mp4` (H.264, 900 high, no sound, about 12 seconds) and its first frame as `<id>.jpg` in `apps/web/public/apps`, and its width and `device` in `AppList.tsx`. The current ones are real store screenshots joined with taps and transitions, not screen recordings: Costivo from the App Store, WalletLess from Google Play.

**Update the fleet software video:** put `fleet.mp4` (H.264, 1280 × 720, no sound, under 2 MB) and its first frame as `fleet.jpg` in `apps/web/public/products`. The current one is `fleet-recording` from the demo version of the software, which shows a made-up company and made-up data. The cover uses a 7-second cut of it, `fleet-short.mp4` and `fleet-short.jpg` (960 × 540): the dashboard, then marking damage. Never record the client's version.

**Change the headline:** `hero.title` has one entry per line. The second line is outlined and the last is orange. Keep lines to about 14 characters so they fit on phones.

**Add a language (Albanian, `sq`, is planned):**

1. Add it to `Locale` in `types.ts` and create its content file.
2. Create its route group with a layout and page, copying `(en)`.
3. Update what assumes two languages: `languageSwitch` in `types.ts` and `HomePage`, and `buildMetadata` in `lib/site.ts`.

## Writing style

Plain and specific, addressed to business owners rather than developers. Short sentences, no buzzwords. The site says "we" and uses the formal Macedonian "вие" form. English is US spelling.

## Going live

Build with `NEXT_PUBLIC_SITE_URL` set, for example `https://2devs.mk`. Without it, pages tell search engines not to list them and leave out the canonical, language and share image tags.

Still open:

- Check the pending DEV2 trademark, and whether the Central Registry accepts "2devs"
- Buy the domain and choose a host
- Replace the payment terms placeholder
- Add the legal company details to the footer once the company is registered, if they are required (left out for now)
- Confirm that Lingva La Luna, Magnolija and Ciconia Apartments agree to have their name and logo on the site
