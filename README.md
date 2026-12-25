# Mojisola Helping Hands Foundation — website

Next.js (App Router) + TypeScript + Tailwind v4. Builds to a plain static site, so
it can be hosted anywhere — Netlify, Vercel, GitHub Pages, cPanel.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the static site to ./out
```

`npm run build` produces `out/`. Upload that folder, or point Netlify at the repo
with build command `npm run build` and publish directory `out`.

## Where things live

| Path | What it is |
| --- | --- |
| `lib/content.ts` | **All copy, photographs, captions, calendar entries and FAQs.** Edit here first. |
| `app/page.tsx` | Home |
| `app/about/page.tsx` | About — story, vision & mission, code of conduct, team |
| `app/our-work/page.tsx` | The four programmes + the dated programme calendar |
| `app/gallery/page.tsx` | Captioned, filterable photo gallery |
| `app/support/page.tsx` | Volunteers, sponsors, partnerships, donation, FAQ |
| `components/ui.tsx` | Shared building blocks (Section, Figure, Button, …) |
| `app/globals.css` | Design tokens — colours, fonts, the `.eyebrow` rule |
| `public/images/` | Photographs |

## Common edits

**Change a photo caption** — edit the `caption` in `lib/content.ts`. It updates
everywhere that photo appears, including the gallery lightbox.

**Add a photograph** — drop the file in `public/images/`, add an entry to the
`photos` object in `lib/content.ts` (with `width`/`height` and at least one tag),
then add it to `galleryPhotos` to show it in the gallery.

**Add a calendar event** — add an entry to the relevant year in the `calendar`
array in `lib/content.ts`. `status` is `'upcoming' | 'completed' | 'rolling'`.

## Before going live

1. **Fill in the bank details.** `bankDetails` in `lib/content.ts` is empty, so the
   donation panel currently renders three pink "Add account name / number / bank"
   placeholders. Filling the values in makes the placeholders disappear and turns on
   the copy-to-clipboard button.
2. **Check photo consent.** The school photographs include identifiable minors.
3. **Verify the captions.** Specifics like school names and dates were inferred and
   may be wrong.

## Adding card payments later

The donation panel in `app/support/page.tsx` has a marked `PAYSTACK HOOK` comment.
Install `@paystack/inline-js`, add a small client component there, and read the key
from `NEXT_PUBLIC_PAYSTACK_KEY`. Nothing else needs to change.

## Link previews (WhatsApp, Facebook, X)

The preview picture is `app/opengraph-image.jpg` (1200x630), and each page shares with
its own title and description. Set `NEXT_PUBLIC_SITE_URL=https://your-domain` in the
host's environment settings before building, or the picture will not load. WhatsApp
caches previews, so to re-test a link you have already shared, add `?v=2` to the end.

## Notes

- `_old-static/` is the earlier hand-written HTML version, kept for reference only.
  It is not part of the build and can be deleted.
- `MHF Images/` holds the original source files, including the brochure PNGs
  (reference only — not used on the site) and two unreviewed `.mp4` clips.
- Donation, volunteer and partnership buttons open WhatsApp with a pre-filled
  message. There is no backend and no form handler.
"# MHF" 
