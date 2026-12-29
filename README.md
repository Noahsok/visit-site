# the-visit.com

The Visit website. There is no CMS: you change the site by editing small files.

## What to edit

| To change | Edit |
|---|---|
| An exhibition (dates, text, photos) | its own file in `data/exhibitions/` |
| Music nights, music text and photos | `data/music.json` |
| Bar text and photos | `data/bar.json` |
| Membership tiers and prices | `data/membership.json` |
| Hours, address, Instagram, intro | `data/details.json` |
| A photo's description or caption | `data/photos.json` |
| The photos themselves | `public/photos/` |

Photo lists are in the order they appear on the page.

## Add a show

1. Put the photos in `public/photos/` as `.jpg` files.
2. Add each one to `data/photos.json` with an `alt` description.
3. Copy a file in `data/exhibitions/`, rename it, and change what's inside. List the photo names best one first, and make `slug` match the file name.

The home page picks the show that's on view from its `start` and `end` dates.

## Change the look

| Page | Layout | Style |
|---|---|---|
| Home | `components/home/`, one file per section | `styles/home.css` |
| Exhibitions | `app/exhibitions/` | `styles/exhibitions.css` |
| Bar | `app/bar/page.tsx` | `styles/bar.css` |
| Music | `app/music/page.tsx` | `styles/music.css` |
| Membership | `app/membership/page.tsx` | `styles/membership.css` |
| Find us | `app/visit/page.tsx` | `styles/find-us.css` |
| Header and footer | `components/Header.tsx`, `components/Footer.tsx` | `styles/header-footer.css` |
| Colors and fonts | | `styles/base.css` |

## Work on it

`npm install` once, then `npm run dev` and open http://localhost:3000. `npm run build` checks everything.

## Publishing

Anything that reaches the `main` branch goes live through GitHub Pages (`.github/workflows/publish.yml`). In the repo settings, Pages must have "GitHub Actions" as its source.

Before cancelling Squarespace, run `npm run photos` once. It replaces the web-size exhibition photos with the full-quality originals, which are still on Squarespace.
