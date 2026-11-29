# Audax Marketing website

One-page marketing site built with Next.js 16 (App Router, TypeScript), ready to deploy on Vercel.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 20.9 or newer is required.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Leave the defaults. Vercel detects Next.js and needs no environment variables.

Or from the terminal: `npx vercel` for a preview, `npx vercel --prod` for production.

## Where things live

- `app/layout.tsx` holds the page title, description, share tags and fonts (Montserrat and IBM Plex Mono via `next/font`).
- `app/globals.css` holds all styling, including the dark and light themes.
- `content/body.html` holds the page markup. Edit text, prices and links here.
- `app/interactions.ts` runs the pricing toggle, email carousels, ROI calculator, sticky CTA, swipe rows and theme toggle. `app/Interactions.tsx` starts it once the page has loaded.
- `public/img/` holds the logos, email designs and headshot.
