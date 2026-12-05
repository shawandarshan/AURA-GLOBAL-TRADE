# AURA GLOBAL TRADE HONGKONG LIMITED — Website

Refactored production website using semantic **HTML5**, **Tailwind CSS v3**, **Vanilla JavaScript**, and **optimized WebP assets**, preserving the exact design, content, multilingual support (EN / 简体中文 / العربية RTL), and interactive functionality of the original single-file site.

## Project Structure

```text
website/
├── index.html              # Semantic HTML5 entry point
├── css/
│   ├── input.css           # Tailwind CSS entry & component layer
│   ├── custom.css          # Keyframes, pseudo-elements, RTL & motion rules
│   └── output.css          # Compiled & minified Tailwind CSS
├── js/
│   ├── assets.js           # Optimized WebP image manifest & intrinsic dimensions
│   ├── data.js             # Config, catalog data, translations (EN/ZH/AR), phone codes
│   ├── catalog.js          # Section builders & hash-route page views
│   ├── navigation.js       # Header, mega-menu, mobile drawer, footer & ticker
│   ├── interactions.js     # Carousel, rotators, typewriter, counters, filters & forms
│   ├── chatbot.js          # AURA AI virtual assistant & welcome prompt
│   └── main.js             # Router, DOM translator & scroll handlers
├── images/
│   ├── logo/               # Brand logo (WebP)
│   ├── hero/               # Hero carousel slides (1280w & 800w WebP)
│   ├── backgrounds/        # Hero & CTA section backgrounds (WebP)
│   ├── categories/         # Division cards (WebP)
│   ├── products/           # Product catalogue images (WebP)
│   ├── brands/             # Manufacturer logos (WebP)
│   ├── clients/            # Client logos (WebP)
│   └── sections/           # About, Vision, Mission, Why Choose Aura & Quote images (WebP)
├── scripts/
│   └── build-dist.js       # Static production bundler for dist/
├── dist/                   # Production-ready static output
├── backup/
│   └── final.html          # Unmodified backup of the original single-file HTML
├── package.json
├── package-lock.json
├── tailwind.config.js
└── postcss.config.js
```

## Development & Build

### Prerequisites
- Node.js 18+ and npm

### Install Dependencies
```bash
npm install
```

### Development (Tailwind CSS Watch Mode)
```bash
npm run dev
```
Serve the project root with any static HTTP server (for example `npx serve .` or `python3 -m http.server 8080`).

### Production Build
```bash
npm run build
```
This compiles and minifies `css/output.css` via Tailwind CSS and generates a clean, self-contained static deployment folder in `dist/`.

## Deployment

Deploy the `dist/` directory directly to any static hosting provider:
- **Vercel**: Set Output Directory to `dist` and Build Command to `npm run build`.
- **Netlify**: Set Publish Directory to `dist` and Build Command to `npm run build`.
- **GitHub Pages**: Push or publish the contents of `dist/`.
# AURA-GLOBAL-TRADE
# AURA-GLOBAL-TRADE
