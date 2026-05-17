# Ruchika Chaudhary – Portfolio

A polished personal portfolio for educator & mentor Ruchika Chaudhary.

## Stack
- **React 18** + **TypeScript**
- **Vite 5** (no env vars needed — works locally and on Vercel out of the box)
- **Tailwind CSS 3**
- **Framer Motion** (via CSS transitions — no extra install needed)

## Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
# Output in dist/
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import on vercel.com — no extra config needed
3. Vercel auto-detects Vite and sets `npm run build` + `dist/` as output

## Adding Your Photo

Place your photo at:
```
public/ruchika.jpg
```

The Hero section will automatically display it. Recommended: **400×520px**, portrait orientation, high resolution.

## Customising Content

All content (text, contact details, WhatsApp number) is in the component files under `src/components/`. Look for comments marked `// UPDATE THIS`.

Key things to update:
- `src/components/Hero.tsx` — WhatsApp link
- `src/components/Contact.tsx` — email, phone, WhatsApp link
- `public/ruchika.jpg` — your photo
