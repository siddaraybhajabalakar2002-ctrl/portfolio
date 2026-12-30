# Portfolio Website — Siddaray Bhajabalakar

A high-impact, dark-first developer portfolio built with plain HTML, CSS, and JavaScript — **no build step required**.

## Features

- **Dark mode by default** (deep navy/black with neon cyan & violet accents) and a persistent **light mode toggle**
- **Interactive 3D Hero** via lazy-loaded **Three.js** (reacts to mouse/touch), with a lightweight pure-CSS grid & glow fallback on phones, low-power devices, data-saver mode, and `prefers-reduced-motion`
- **Terminal typing animation** introducing the developer (static under `prefers-reduced-motion`)
- **Glassmorphism project cards** with 16:9 previews (screenshot or short looping video), 3D tilt on hover (desktop fine-pointer), and glowing cyan→violet borders
- **Interactive tech icon skills grid** with category filters and click-to-highlight related projects
- **Smooth scroll-triggered animations & animated timeline** via lazy-loaded **GSAP + ScrollTrigger**
- **Typography**: `JetBrains Mono` for headings/code accents and `Inter` for body text, loaded non-blocking with clean system fallbacks

## Easy Editing

### Option 1: Built-in Visual Editor (private, local only)
The **pencil (Edit) icon** only appears when you open this site **on your own computer** (`http://127.0.0.1:8000`, `localhost`, or `file://`). It is **automatically hidden and removed for all public visitors**, and `editor.js` / `editor.css` are listed in `.gitignore` so they are never published to GitHub Pages.

- **Upload your photo**: auto-crops & compresses to a crisp square headshot and saves right away
- **Fix any text or mistakes**: edit Profile, Projects (including uploading screenshots), Skills, Timeline, and Terminal lines
- **Auto-Save (`Save Changes`)**: run `start-portfolio.bat` (or `python local-server.py`) and saving writes directly to `data.js` — no downloading or copy-paste needed
- **1-Click `Publish to GitHub`**: commits and pushes your changes (respecting `.gitignore` so all editor/local helper files stay private on your PC). GitHub Pages automatically updates your live site & LinkedIn link in ~30–60 seconds!

The editor files (`editor.css` and `editor.js`) are lazy-loaded only when you click **Edit**, so initial page speed is unaffected.

### Option 2: Edit `data.js` directly

Open **`data.js`** to update all content in one place:
- **Terminal intro lines**: edit `terminal`
- **Email**: set `links.email` (e.g., `"you@example.com"`)
- **Profile photo**: save your headshot as `assets/photo.jpg` and set `profile.photo: "assets/photo.jpg"`
- **Resume PDF**: save a redacted copy (without phone number or home address) as `assets/resume.pdf` and set `profile.resumeUrl: "assets/resume.pdf"`
- **Project screenshots / demo videos**: replace the SVGs in `assets/projects/` or set `image` / `video` (`.mp4`/`.webm`) on any project in `data.js`
- **Live project links**: add `liveUrl` on any project card
- **Experience / education / certifications**: uncomment and duplicate the template block inside `timeline`
- **Site URL**: update `profile.siteUrl` and the canonical / Open Graph URLs in `index.html` if you deploy to a different URL

## Project Files

- `index.html` — semantic HTML, SEO tags, Open Graph metadata, async fonts, dark-default theme initializer
- `styles.css` — neon developer theme, glassmorphism, 3D tilt variables, light toggle, responsive layout, reduced motion
- `data.js` — single source of truth for all site content
- `script.js` — DOM rendering, terminal typing, tilt handler, interactive skills, lazy Three.js & GSAP loaders
- `assets/projects/*.svg` — crisp lightweight 16:9 project dashboard mockups
- `assets/favicon.svg` — neon cyan/violet monogram icon
- `assets/og-image.png` — 1200×630 social share preview image

## Privacy Note

Do not add your phone number or home address to `data.js` or commit an unredacted resume PDF to a public repository.
