# 2devs

Website and brand files for 2devs, web and mobile software.

- `apps/web`: the website, built with Next.js, in Macedonian (`/`) and English (`/en/`)
- `packages/brand`: logo files, colors and fonts, shared with future mobile apps

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run build` writes the finished site to `apps/web/out`. Run `npm run lint` and `npm run typecheck` before you push.

## Change the text

All text is in `apps/web/content/mk.ts` and `apps/web/content/en.ts`. Text in [brackets] is a placeholder that still needs real content.

## Go live

Build with `NEXT_PUBLIC_SITE_URL` set to the public address, for example `https://2devs.mk`. Without it the site tells search engines not to list it, so a draft can't show up on Google by accident.
