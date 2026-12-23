# Romantic Interactive Birthday Website 🎂💌

A personalized, mobile-first birthday gift built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **React Leaflet (OpenStreetMap)**, **canvas-confetti**, and **Lucide Icons**.

---

## ✨ What's Inside

1. **Intro Envelope** — Closed blush gift envelope with `"Tap to open"` that blooms flowers from the edges, drops petals, floats hearts, and starts background music on tap.
2. **Hero & Live Relationship Counter** — Animated `"Happy Birthday, [NAME]"` reveal plus a real-time counter of days, hours, minutes, and seconds together.
3. **Our Story Timeline** — Vertical scroll-animated milestone timeline with dates, stories, locations, and photos.
4. **Polaroid Memory Gallery** — Tilted polaroid snapshots that open in an accessible lightbox with touch swipe & keyboard navigation.
5. **Our Map** — OpenStreetMap powered by React Leaflet with pink heart pins, a dotted route connecting places in order, a special `"Next Stop"` pin, and a mobile scroll-lock toggle so the map never traps page scrolling on phones.
6. **Reasons I Love You** — Interactive 3D flip cards revealing each reason on tap.
7. **Love Letter** — Sealed envelope that opens and types out your letter (respects reduced motion).
8. **Love Coupons** — Tear-off date coupons (`Movie Night`, `Free Massage`, `Dinner Date`, etc.) that stamp `"CLAIMED"` and persist in `localStorage`.
9. **Birthday Cake** — Interactive layered SVG cake with candles she can tap to blow out for confetti and `"Make a wish"`.
10. **Final Surprise & Cute Extras** — Closing surprise reveal, floating hearts/petals, desktop cursor heart trail, mobile tap heart bursts, an interactive waving teddy bear, a floating music play/pause button, a scroll progress bar, and a hidden 5-tap secret heart Easter egg.

---

## 🚀 How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## 🎨 How to Customize Everything

All personal text, dates, photos, map coordinates, reasons, coupons, and music live in **one single file**:

- **[`src/config.js`](src/config.js)**

You do **not** need to edit any component files!

### 1. Names & Dates
Open `src/config.js` and update:
- `herName` — Her name or nickname
- `yourName` — Your name
- `herBirthday` — Her birthday string
- `anniversaryLabel` — Text shown under the live counter
- `anniversaryDate` — ISO timestamp (`"YYYY-MM-DDTHH:mm:ss"`) used for the live ticking counter

### 2. Photos (`public/photos/`)
1. Drop your photos into `public/photos/` (for example `public/photos/first-date.jpg`).
2. Update the matching `photo` path in `src/config.js` (e.g. `"/photos/first-date.jpg"`).
3. If a photo file is missing, the site automatically renders a pretty floral placeholder card instead of a broken image.

### 3. Background Music (`public/music/`)
1. Drop an audio file into `public/music/` (for example `public/music/our-song.mp3`).
2. Make sure `music.src` in `src/config.js` matches `"/music/our-song.mp3"`.
3. If no audio file is added yet, the site gently plays a built-in music-box chime melody so the audio button still works cleanly.

### 4. Map Coordinates (Google Maps)
1. Open [Google Maps](https://maps.google.com) and search for your special place.
2. **Right-click** (or **long-press** on mobile) the exact spot on the map.
3. Click the coordinates shown at the top of the menu (for example `35.6812, 139.7671`) to copy them.
4. Paste the **first number** into `lat` and the **second number** into `lng` inside `mapSection.places` or `mapSection.nextStop` in `src/config.js`.

---

## ☁️ How to Deploy for Free (Vercel or Netlify)

### Option A: Deploy on Vercel (Free)
1. Push this project folder to a **GitHub** (or GitLab/Bitbucket) repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your repository.
4. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** — you'll get a live `https://your-project.vercel.app` link in under a minute!

> **CLI alternative:** Run `npx vercel` in the project folder and follow the prompts.

### Option B: Deploy on Netlify (Free)
1. Push your project to GitHub, OR run `npm run build` locally to generate the `dist/` folder.
2. Go to [app.netlify.com](https://app.netlify.com):
   - **Git deploy:** Click **Add new site → Import an existing project**, choose your repo, set Build command `npm run build` and Publish directory `dist`.
   - **Drag & drop deploy (no Git needed):** Simply drag the built `dist/` folder directly onto Netlify Drop ([app.netlify.com/drop](https://app.netlify.com/drop)).
3. Share your live birthday link with her! 💗
