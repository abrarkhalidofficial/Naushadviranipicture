# Naushadviranipicture

Website for **Naushad Virani Pictures**, desi wedding photographer (Nikah, Mehndi, Baraat, Walima, white weddings).

Built with Next.js, GSAP, Lenis, Motion and Three.js. Hosted on Vercel.

## How it goes live
Vercel is connected to this repo. Every commit pushed to `main` is built and live in 1-2 minutes:

```
git add .
git commit -m "Update website"
git push
```

(Or in GitHub Desktop: write a summary, **Commit to main**, then **Push origin**.)

## Run it on your computer
```
npm install
npm run dev
```
Then open http://localhost:3000

## Folders
- `app/` - page layout, fonts and all styles (`globals.css`)
- `components/` - one file per section (Hero, Work, Services, Pricing, Gallery, Booking, Footer...)
- `lib/site.ts` - WhatsApp number, Instagram links and photo helpers
- `data/gallery.json` - list of portfolio photos and their categories
- `public/images/full/` - big photos (about 1800px) opened in the lightbox
- `public/images/thumbs/` - small photos (about 720px) shown on the page

## Change packages or events
Edit the `PLANS` list at the top of `components/Pricing.tsx`. The events list lives in `lib/events.ts`. Then commit and push.

## Add a photo to the portfolio
1. Save it as `nvp-61.jpg` in `public/images/full/` (about 1800px) and a smaller copy with the same name in `public/images/thumbs/` (about 720px).
2. Add a line to `data/gallery.json`, for example
   `{ "id": 61, "file": "nvp-61.jpg", "w": 1200, "h": 1800, "cats": ["nikah"] }`
   Categories: `nikah`, `mehndi`, `white`, `details`.
3. Commit and push. Vercel updates the site by itself.

Use only photos the couple has agreed can be shown publicly.
