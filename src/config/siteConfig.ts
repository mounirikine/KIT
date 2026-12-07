import type { SocialPlatformLink } from '../types';

/**
 * Centralized site configuration.
 * Update contact emails, social URLs, PDF EPK path, and optional backend flags here
 * without modifying any UI component code.
 */
export const siteConfig = {
  artistName: 'MOUUNIR',
  tagline: 'SOUND. IDENTITY. VISION.',
  country: 'Morocco',
  city: 'Casablanca / Morocco',
  status: 'Independent Artist',
  genre: 'Rap / Hip-Hop',

  contact: {
    email: 'contact@mouunir.com',
    bookingEmail: 'booking@mouunir.com',
    labelEmail: 'labels@mouunir.com',
    phone: null as string | null, // Set e.g. '+212 6 00 00 00 00' when ready
    location: 'Morocco',
  },

  epk: {
    // Drop a pre-exported PDF into /public/press-kit/MOUUNIR-EPK.pdf and set path below if desired.
    // When null, the website's editorial Print / Save as PDF engine generates a magazine-grade PDF.
    staticPdfUrl: null as string | null,
    pressPackFilename: 'MOUUNIR-Press-Kit',
  },

  spotify: {
    // Optional Spotify embed path, e.g. 'artist/4Z8W4fKeB5YxbusRsdQVPb' or 'track/...'
    // When null, displays the photographic Spotify Wrapper preview card.
    embedArtistOrTrackUri: null as string | null,
  },

  backend: {
    // Optional endpoint for contact form submissions (e.g., Formspree or Supabase Edge Function).
    // If null, the form validates cleanly and opens a pre-composed mailto fallback without faking server delivery.
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || null,
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL || null,
    supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || null,
  },

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      shortLabel: 'IG',
      url: null, // Replace with 'https://instagram.com/...' when live
      handle: '@mouunir',
    },
    {
      id: 'spotify',
      label: 'Spotify',
      shortLabel: 'SP',
      url: null, // Replace with official Spotify artist URL
      handle: 'MOUUNIR',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      shortLabel: 'YT',
      url: null, // Replace with official YouTube channel URL
      handle: 'MOUUNIR',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      shortLabel: 'TT',
      url: null, // Replace with official TikTok URL
      handle: '@mouunir',
    },
    {
      id: 'appleMusic',
      label: 'Apple Music',
      shortLabel: 'AM',
      url: null, // Replace with official Apple Music URL
      handle: 'MOUUNIR',
    },
  ] as SocialPlatformLink[],
};
