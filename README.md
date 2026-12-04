# Naushadviranipicture

Website for **Naushad Virani Pictures**, desi wedding photographer (Nikah, Mehndi, Baraat, Walima, white weddings).

Live: https://abrarkhalidofficial.github.io/Naushadviranipicture/

## How it goes live
GitHub Pages publishes the `main` branch automatically. Any commit you push to `main` is live in 1-2 minutes:

```
git add .
git commit -m "Update website"
git push
```

(Or in GitHub Desktop: write a summary → **Commit to main** → **Push origin**.)

## Folders
- `index.html` – all page sections (hero, about, events, services, portfolio, process, FAQ, Instagram, contact)
- `css/style.css` – design (clean editorial: off-white, black, gold accent)
- `js/main.js` – slideshow, gallery filter, lightbox, booking form
- `images/full/` – big photos (max 1800px) opened in the lightbox
- `images/thumbs/` – small photos (max 720px) shown on the page

## Add a photo to the gallery
1. Save it as `nvp-61.jpg` in `images/full/` (about 1800px) and a smaller copy in `images/thumbs/` (about 720px).
2. Copy one `<figure class="g-item" ...>` line inside `<div class="gallery">` in `index.html`, change the file name, and set `data-cat` to `nikah`, `mehndi`, `white` and/or `details`.

Use only photos the couple has agreed can be shown publicly.
