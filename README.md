# Pierre Vee Photography — Next.js Website

Modern rebuild of [pierrevee.com](https://www.pierrevee.com) using Next.js 14, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, services grid, about teaser, testimonials, CTA |
| `/gallery` | Portfolio — category cards + masonry photo grid |
| `/weddings` | Wedding package, add-ons, gallery strip, testimonials |
| `/about` | Bio (English & Afrikaans), awards |
| `/price-list` | Pricing, canvas/print options, FAQ, testimonials |
| `/photography-classes` | Classes overview + links to sub-pages |

## Build

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Google Fonts** — Playfair Display (headings) + Inter (body)
- Photos served directly from Wix CDN (no upload needed)
