# MOUUNIR — Official Artist Website & Electronic Press Kit (EPK)

Official digital experience, Electronic Press Kit (`/press-kit`), and industry private listening interface (`/private-listening`) for independent Moroccan rap and hip-hop artist **MOUUNIR**.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** with dual-theme CSS variables (`Dark` Cinematic Black & `Light` Editorial Ivory)
- **Motion (Framer Motion)** with `prefers-reduced-motion` support
- **React Router** with route-based code splitting
- **HTML Audio API** custom persistent audio player
- **Bilingual EN / FR** architecture prepared for future RTL languages

## Local Development

```bash
npm install
npm run dev
```

Build and preview production bundle:

```bash
npm run build
npm run preview
```

## Updating Artist Content & Media

All artist content is separated from UI components so you can edit everything in dedicated configuration files:

- **Contact, Social Links, EPK PDF & Optional Backend**: `src/config/siteConfig.ts`
- **Biography, Statement, Artistic Pillars & Collaboration Categories**: `src/data/artist.ts`
- **Discography & Audio Previews**: `src/data/discography.ts` (drop `.mp3` / `.wav` files into `public/audio/public-previews/`)
- **Upcoming EP (`7 DAYS`) & Tracklist**: `src/data/projects.ts`
- **Photography & YouTube Video Archive**: `src/data/gallery.ts`
- **Audience Metrics**: `src/data/statistics.ts`
- **Translations**: `src/translations/en.ts` and `src/translations/fr.ts`

### Replacing Photography

Replace placeholder imagery in `src/assets/images/` (or place new optimized `.webp`/`.jpg` assets in `public/images/`) and update the corresponding URLs in `src/data/artist.ts`, `src/data/discography.ts`, `src/data/projects.ts`, and `src/data/gallery.ts`.

### Optional Backend & Private Listening

- Copy `.env.example` to `.env.local` if you want to connect:
  - `VITE_CONTACT_ENDPOINT` to override the default Formspree endpoint (`https://formspree.io/f/mpprwqzw`). Contact submissions use Formspree directly; configure its notification recipient as `mvner20@gmail.com` in the Formspree dashboard.
  - `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` for private listening authentication and signed audio URLs.

## Deployment (Vercel / Netlify)

Ensure single-page application routing falls back to `index.html` for `/press-kit` and `/private-listening`. Build command: `npm run build`, output directory: `dist`.
