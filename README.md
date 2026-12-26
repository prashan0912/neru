# Neru – Pure South Indian Cafe

A lightweight, responsive restaurant portfolio website for **Neru – Pure South Indian Cafe** (Civil Lines, Raipur, Chhattisgarh), built with **React**, **Vite**, and **Tailwind CSS**.

> This is a brand portfolio site—not an online ordering app. It contains no cart, checkout, payment gateway, authentication, or database. External ordering links open **Zomato** and **Swiggy** safely in a new tab.

## Quick Start

1. Install dependencies and start the development server (images in `public/images/` are copied automatically via `predev` / `prebuild` from `setup-images.mjs`):

   ```bash
   npm install
   npm run dev
   ```

   If your dev server is already running, copy all 7 images immediately with:

   ```bash
   node setup-images.mjs
   ```

   (Or in PowerShell: `powershell -ExecutionPolicy Bypass -File .\setup-images.ps1`.)

2. Build for production:

   ```bash
   npm run build
   npm run preview
   ```

## Adding Real Neru Photographs

All image paths live in [`src/data/cafeData.js`](./src/data/cafeData.js) and point to local files under `public/images/`:

| Slot | Path |
| --- | --- |
| Hero dish | `public/images/hero-ghee-dosa.jpg` |
| Brand intro (Filter Coffee) | `public/images/filter-coffee.jpg` |
| Signature: Neru Ghee Dosa | `public/images/neru-ghee-dosa.jpg` |
| Signature: Podi Masala Dosa | `public/images/podi-masala-dosa.jpg` |
| Signature: Ghee Podi Idli | `public/images/ghee-podi-idli.jpg` |
| Signature: Medu Vada | `public/images/medu-vada.jpg` |

### Gallery (`A Glimpse of Neru.`)

By default, the gallery showcases the enhanced storefront photograph (`public/images/gallery/neru-cafe-front.jpg`) with a full-screen lightbox, alongside direct links to Neru's official photo pages on Instagram, Google Maps, Zomato, and Swiggy.

Once you have real, permission-cleared Neru photographs:

1. Save optimized WebP/AVIF copies inside `public/images/gallery/`.
2. Add entries to `REAL_GALLERY_PHOTOS` in `src/data/cafeData.js`.
3. The gallery automatically switches to the asymmetric editorial photo grid with the keyboard-accessible lightbox.

For best Lighthouse performance, compress all photos to WebP or AVIF (ideally `< 150 KB` per card, `< 220 KB` for the hero).

## Pre-Launch Checklist

- Verify **Landmark** (`Beside Dhanshree Medical`) and **Opening Hours** (`Every day · 7:00 AM – 11:00 PM`) directly against Neru's live Google Maps listing.
- Confirm current menu prices before publishing.
- Replace the placeholder `<link rel="canonical" href="https://example.com/" />` in `index.html` and use an absolute HTTPS URL for `og:image` / `twitter:image`.
- Add real Neru dish and cafe photographs in `public/images/` and `public/images/gallery/`.
