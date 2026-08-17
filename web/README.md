# Night Crawler v2

Next.js 14 + TypeScript + Tailwind rewrite of the original jQuery site.

## Quick start

```bash
cp .env.example .env.local
# Add your Google Maps API key to .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 14** (App Router, RSC)
- **TypeScript** (strict)
- **Tailwind CSS 3** with a custom night-crawler design system
- **@vis.gl/react-google-maps** for the map
- **lucide-react** icons

## Structure

```
web/
├── app/                       # Next.js App Router
│   ├── layout.tsx             # Root layout, fonts, metadata
│   ├── page.tsx               # Home (Hero + CityGrid)
│   ├── city/[slug]/page.tsx   # City detail with live nightlife map
│   ├── not-found.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── CityCard.tsx           # Server component
│   ├── CityGrid.tsx           # Server component
│   ├── CityView.tsx           # Client wrapper for filter + map
│   ├── FilterBar.tsx          # Client
│   └── CityMap.tsx            # Client - Google Maps + Places
├── lib/
│   ├── types.ts
│   ├── cities.ts              # City data + featured picks
│   └── categories.ts          # Nightlife category defs
└── public/
    └── manifest.webmanifest   # PWA manifest
```

## Design system

Colors, fonts, animations live in `tailwind.config.ts`. Palette:

- `ink-*`      — dark background surface tones
- `neon-amber` — headline glow
- `neon-copper` — primary accent
- `neon-mint` — "live" / "open now" signal
- `neon-rose` — closed / hot
- `neon-violet` — club energy

## Deployment

Vercel is the natural fit — `vercel deploy` from this directory.
Set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` as an env var in your Vercel project.

## Security note

Restrict your Google Maps API key by HTTP referrer to your deployed domain +
`http://localhost:3000` for development.
