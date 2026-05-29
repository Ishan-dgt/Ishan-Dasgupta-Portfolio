# Ishan Dasgupta — Futuristic Portfolio Website

A **premium cyberpunk-inspired 3D animated portfolio** built with Three.js, GSAP, and Vanilla JS. Designed to showcase Data Analytics, Machine Learning, and Business Intelligence expertise with an immersive, production-quality frontend experience.

---

## ✨ Features

| Category | Details |
|---|---|
| **3D Background** | Three.js star field, particle system, wireframe geometries, network lines |
| **Animations** | GSAP ScrollTrigger, custom AOS, typed text, counter roll, parallax |
| **UI Effects** | Glassmorphism cards, neon glow, magnetic cursor, gradient borders |
| **Interactivity** | Vanilla Tilt 3D cards, magnetic buttons, scroll progress bar |
| **Performance** | Lazy loading, reduced-motion support, visibility-based pause |
| **Accessibility** | ARIA labels, keyboard navigation, focus-visible styles, print styles |
| **Responsive** | Mobile-first, 6 breakpoints (360px → 1920px+), touch device tweaks |
| **SEO** | Semantic HTML5, Open Graph, meta description, canonical structure |

---

## 🚀 Quick Start

### Option 1 — Open Directly (no server)
```bash
# Just open index.html in any modern browser
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option 2 — Local Dev Server
```bash
# Using npx serve (Node.js required)
npx serve .

# Using Python
python -m http.server 3000

# Using VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

### Option 3 — Install as Node project
```bash
npm install
npm start    # starts local server on port 3000
```

---

## 📁 Folder Structure

```
portfolio-website/
│
├── index.html                  # Main HTML (all sections)
│
├── styles/
│   ├── main.css                # Core styles, variables, components
│   ├── animations.css          # AOS, keyframes, effects
│   └── responsive.css          # All breakpoints & media queries
│
├── scripts/
│   ├── three-bg.js             # Three.js 3D animated background
│   ├── cursor.js               # Custom magnetic cursor
│   ├── animations.js           # Scroll observer, typed text, counters, skill bars
│   └── main.js                 # Loader, nav, form, GSAP, global UI
│
├── assets/
│   ├── icons/                  # Custom SVG icons (optional)
│   └── fonts/                  # Self-hosted fonts (optional)
│
├── package.json                # npm scripts
├── vercel.json                 # Vercel deployment config
├── netlify.toml                # Netlify deployment config
├── .gitignore
└── README.md
```

---

## 🌐 Deployment

### Vercel (Recommended — 1 click)
```bash
npm install -g vercel
vercel
# Follow prompts → your site is live in ~60 seconds
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) and it auto-deploys on every push.

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir .
```

Or drag-and-drop the entire folder at [netlify.com/drop](https://app.netlify.com/drop).

### GitHub Pages
```bash
# Push to GitHub, then:
# Settings → Pages → Branch: main → Root folder / → Save
```

### Cloudflare Pages
Connect GitHub repo at [pages.cloudflare.com](https://pages.cloudflare.com). Build command: none. Output: `/`.

---

## 🎨 Customisation

### Colours
Edit CSS variables in `styles/main.css` `:root` block:
```css
:root {
  --cyan:   #00f5ff;   /* Primary accent */
  --purple: #7c3aed;   /* Secondary accent */
  --pink:   #ff0090;   /* Tertiary accent */
}
```

### Typed Roles
Edit the `roles` array in `scripts/animations.js`:
```js
const roles = [
  'Data Analyst',
  'Business Analyst',
  'Your Custom Role'
];
```

### Content
All content is in `index.html`. Sections are clearly commented:
- `<!-- HERO -->` — name, tagline, stats
- `<!-- ABOUT -->` — bio, counters
- `<!-- EDUCATION -->` — timeline entries
- `<!-- SKILLS -->` — categories + bars
- `<!-- PROJECTS -->` — project cards
- `<!-- EXPERIENCE -->` — job entries
- `<!-- CONTACT -->` — links + form

### Three.js Background
Adjust particle count and geometry in `scripts/three-bg.js`:
```js
const starCount     = 1400;    // Star field density
const particleCount = 900;     // Floating particles
```

### Contact Form
The form currently simulates submission. To use a real backend, replace the `setTimeout` in `main.js` `submitForm()` with:

```js
// EmailJS
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', { name, email, message });

// Formspree
fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  body: JSON.stringify({ name, email, message }),
  headers: { 'Content-Type': 'application/json' }
});
```

---

## 🛠️ Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Three.js | r128 | 3D background, particles, geometries |
| GSAP | 3.12.2 | ScrollTrigger animations, timeline |
| Vanilla Tilt.js | 1.8.1 | 3D card hover effect |
| Font Awesome | 6.5.0 | Icons |
| Google Fonts | — | Orbitron, Exo 2, Space Mono |

> No build step required — all libraries loaded via CDN.

---

## 📱 Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 15+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Chrome/Safari | ✅ Full (cursor hidden on touch) |

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<nav>`, `<section>`, `<footer>`)
- ARIA labels on icon-only links
- `prefers-reduced-motion` — all animations disabled
- `prefers-contrast: high` — enhanced borders
- Keyboard navigation with visible focus rings
- Print stylesheet included
- Touch device cursor auto-hidden

---

## 📄 License

MIT — free to use, modify, and distribute.

---

**Built by Ishan Dasgupta** · [LinkedIn](https://www.linkedin.com/in/ishan-dasgupta-07659a24b/) · [GitHub](https://github.com/Ishan-dgt)
