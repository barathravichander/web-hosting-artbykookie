# 🐾 artbykookie — Custom Pet Portraits

A beautiful, dark-themed portfolio website for **KanchanBhoj's** custom pet portrait art business.

**Live site:** [artbykookie.com](#) *(update with your actual domain)*

![Black & Gold Theme](https://img.shields.io/badge/theme-black%20%26%20gold-c9a84c)
![Static Site](https://img.shields.io/badge/type-static%20HTML-0b0b0b)
![No Dependencies](https://img.shields.io/badge/dependencies-none-green)

---

## ✨ Features

### Public Site (`index.html`)
- **Hero section** with animated preloader and paw motifs
- **How It Works** — 3-step process (Send Photo → I Paint → You Treasure)
- **Gallery** with category filters (Dog, Cat, Bird, Oil, Watercolor, Acrylic)
- **Lightbox viewer** for full-screen viewing
- **Testimonials** from pet parents
- **Instagram CTA** section
- **Contact** with email link
- Fully responsive (mobile, tablet, desktop)
- Scroll-triggered reveal animations
- Black & gold luxury aesthetic

### Admin Console (`admin/index.html`)
- **Dashboard** — overview stats
- **Portraits** — add, edit, delete portraits (title, image URL, medium, year, categories, featured toggle)
- **Categories** — manage gallery filter categories
- **Settings** — Instagram handle, contact email
- Data persists via `localStorage` (shared with public site)

---

## 📁 Project Structure

```
artbykookie/
├── index.html          # Public-facing portfolio site
├── css/
│   └── style.css       # All public site styles
├── js/
│   └── main.js         # Gallery rendering, lightbox, interactions
├── admin/
│   └── index.html      # Admin console (self-contained)
├── assets/             # Place your images here (optional)
├── README.md
├── .gitignore
└── LICENSE
```

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/artbykookie.git
cd artbykookie
```

### 2. Open locally
Just open `index.html` in your browser. No build tools needed!

### 3. Add your portraits
1. Open `admin/index.html` in your browser
2. Click **"Add Portrait"**
3. Paste an image URL (use [Imgur](https://imgur.com), [Cloudinary](https://cloudinary.com), or any image host)
4. Fill in title, medium, categories
5. Save — it instantly appears on the public site

---

## 🌐 Hosting (Free)

### Option A: Netlify (Recommended)
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **New site from Git**
3. Connect your GitHub repo
4. Deploy settings: leave defaults (no build command needed)
5. Add your custom domain in **Domain settings**

### Option B: GitHub Pages
1. Push to GitHub
2. Go to repo **Settings → Pages**
3. Set source to **main branch**, root folder
4. Your site will be at `https://YOUR_USERNAME.github.io/artbykookie`
5. Add a custom domain if desired

### Option C: Vercel
1. Import repo at [vercel.com](https://vercel.com)
2. Deploy (zero config for static sites)
3. Add custom domain

### Connecting Your Domain
After purchasing a domain (Namecheap, GoDaddy, etc.):
1. In your hosting provider (Netlify/Vercel), add the custom domain
2. Update your domain's DNS records as instructed by the host
3. Wait for DNS propagation (5 min to 48 hours)

---

## 🎨 Customization Guide

### Change Colors
Edit `css/style.css` — all colors are CSS variables at the top:
```css
:root {
  --gold: #c9a84c;        /* Main accent */
  --gold-light: #dfc06a;  /* Hover state */
  --black: #0b0b0b;       /* Background */
  /* ... */
}
```

### Change Fonts
Update the Google Fonts link in `index.html` and the `--font-display` / `--font-body` variables in `style.css`.

### Edit Hero Text
Open `index.html` and modify the hero section directly.

### Edit Testimonials
Find the `#testimonials` section in `index.html` and edit the cards.

### Replace Sample Images
The gallery loads from `localStorage`. Add real portraits via the admin console, or edit the `SAMPLE_PAINTINGS` array in `js/main.js`.

---

## ⚠️ Important Notes

- **Data storage:** The admin uses `localStorage`, which means data is browser-specific. When you deploy, add portraits on the deployed site's admin. For a multi-device solution, you'd need a backend (future upgrade).
- **Images:** Use external image URLs (Imgur, Cloudinary, etc.) since this is a static site with no file upload server.
- **Admin access:** The admin link is in the footer. For security, consider removing it or protecting it after deployment.

---

## 📝 License

MIT License — feel free to use and modify.

---

Made with 🐾 by **KanchanBhoj** (artbykookie)
