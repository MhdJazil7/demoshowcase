# Aetheria Studio — 4-Stage Interactive & 3D Client Showcase

A high-conversion, **4-stage interactive demo website** engineered with mobile-first 3D interactions, distinct font pairings, distinct UI/UX layouts, live Dark/Light switching, and zero-config **GitHub Pages** deployment.

## 4 Distinct Client Stages (Main Menu)

1. **Stage `01 · Mind-Blowing` (`#/`) — *Cyber-Noir 3D Theater* (`Syne` + `Instrument Serif` + `Plus Jakarta Sans`)**
   - Real-time 3D perspective-projected geodesic wireframe canvas (`Canvas3DStage`) supporting touch-drag 3D spin, tap shockwaves, scroll camera pitch, and gyroscope tilt.
   - Touch + Scroll 3D sculpture card (`Interactive3DCard`), crossed angled kinetic marquees, 4 interactive **180° 3D Flip Cards** (`Flip3DCard`), draggable Aura Reactor orb, and cursor spotlight CTA.
2. **Stage `02 · E-Commerce` (`#/ecommerce`) — *Obsidian & Gold Atelier* (`Cormorant Garamond` + `Outfit`)**
   - Editorial ticker bar, asymmetric magazine cover split with interactive spec tabs, Hi-Res acoustic EQ animation, **swipeable 3D Coverflow Hardware Showroom** (`Coverflow3DCarousel`), staggered lookbook grid, live search, Quick-View modal, and INR (`₹`) slide-out bag drawer.
3. **Stage `03 · Standard` (`#/standard`) — *Nordic Emerald Corporate SaaS* (`DM Sans` + `IBM Plex Mono`)**
   - Clean centered enterprise hero with team scale selector, **Scroll-Driven 3D Perspective Console** (`rotateX` tilt on scroll), alternating zig-zag workflow automation toggle switchboard, and Before/After ROI benchmark switcher.
4. **Stage `04 · Services & Plans` (`#/services`) — *Crimson Swiss Studio* (`Space Grotesk` + `Sora` + `Space Mono`)**
   - Bold diagonal-striped Swiss masthead with a continuous 3D spinning ownership seal, interactive Service Blueprint explorer, **180° 3D Flip INR Plan Cards**, custom INR Quote Estimator, clickable 4-milestone delivery roadmap, comparison matrix, and FAQ accordion.

---

## Customize Your Brand in 30 Seconds

Edit [`src/config/brand.js`](src/config/brand.js) to update:
- Agency name, tagline, location, email, and WhatsApp/phone number
- Sub-brand names (`SONIX LABS`, `ORBITFLOW`)
- Currency formatting (`formatINR`)

---

## Local Development

```bash
npm install
npm run dev
```

---

## Publish & Host on GitHub Pages

Built with relative `./` Vite asset paths (`vite.config.js`) and `HashRouter` so deep links and page refreshes work seamlessly on `https://<username>.github.io/<repo>/`.

### Option A: Automatic GitHub Actions (Recommended)
1. Push this repository to GitHub (`main` branch).
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (`.github/workflows/deploy.yml`).

### Option B: Direct `gh-pages` Deploy
```bash
npm run deploy
```
