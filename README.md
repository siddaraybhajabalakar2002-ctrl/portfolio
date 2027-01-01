# Portfolio Website — Siddaray Bhajabalakar

A bold **black & crimson editorial poster** developer portfolio built with plain HTML, CSS, and JavaScript — **no build step required**.

Live site: **https://siddaraybhajabalakar2002-ctrl.github.io/portfolio/**

## Features

- **Editorial Poster Hero**: Massive crimson **`PORTFOLIO`** display typography (`Anton`), script *"Hello, I'm"* (`Caveat`), transparent studio portrait cutout, clear resume & project buttons, and dynamic stats (`Projects`, `Certificates`, `Skills`)
- **Dark-first with Light Mode Toggle**: Deep obsidian black & crimson default with a crisp off-white paper light mode
- **Numbered Selected Projects (`01–04`)**: Large 16:9 project previews, summaries, tech tags, and GitHub links
- **Interactive Tech-Icon Skills Grid**: Domain filter pills and click-to-highlight related projects
- **Separate `About Me` Band**: Clean bio paragraphs and quick-facts strip (`Degree`, `Location`, `Focus`, `Status`)
- **3-Column Editorial Band**: **Education** timeline with highlights, **Work Process** (`01 Discover` → `05 Deliver`), and a crimson statement card
- **Verified Certifications**: Dedicated showcase with cropped certificate previews and verify/issuer links
- **Fast & Accessible**: Mobile-first responsive layout, semantic HTML, lazy-loaded images, reduced-motion support, and updated social share preview banner (`assets/og-image.png`)

## Private Local-Only Editing

The Edit option (`/#edit` or pencil icon) only appears on your own computer (`http://127.0.0.1:8000`) and is completely hidden & removed on the public site. All local helper files (`editor.js`, `editor.css`, `local-server.py`, `start-portfolio.bat`) are excluded via `.gitignore`.

- Double-click `start-portfolio.bat` to launch auto-save & open `http://127.0.0.1:8000/#edit`
- **Save Changes** writes directly to `data.js`
- **Publish to GitHub** commits and pushes automatically — GitHub Pages updates the live site and LinkedIn link in ~30–60 seconds

## Project Files

- `index.html` — semantic HTML, SEO tags, Open Graph metadata, async Google Fonts (`Anton`, `Caveat`, `Inter`)
- `styles.css` — obsidian/crimson editorial design system, light mode toggle, responsive layout
- `data.js` — single source of truth for profile, projects, skills, education, certificates, and links
- `script.js` — dynamic DOM rendering, interactive skill filtering, theme toggle, local-only editor hook
- `assets/photo-cutout.webp` — transparent studio cutout hero portrait
- `assets/photo.jpg` — full dark studio portrait
- `assets/og-image.png` — 1200×630 LinkedIn / social share preview banner
- `assets/certificates/` — cropped verified certificate images
- `assets/projects/*.svg` — lightweight 16:9 project previews
- `assets/favicon.svg` — black & crimson `SB` monogram icon

## Privacy Note

Do not add your phone number or home address to `data.js` or commit an unredacted resume PDF to a public repository.
