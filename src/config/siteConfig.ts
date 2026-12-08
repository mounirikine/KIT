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
  city: 'Agadir / Morocco',
  status: 'Independent Artist',
  genre: 'Rap / Hip-Hop',

  contact: {
    email: 'mvner20@gmail.com',
    bookingEmail: 'mvner20@gmail.com',
    labelEmail: 'mvner20@gmail.com',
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
    // Formspree delivers submissions to the recipient configured in its dashboard.
    // An environment variable can override this public form endpoint at build time.
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || 'https://formspree.io/f/mpprwqzw',
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL || null,
    supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || null,
  },

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      shortLabel: 'IG',
      url: 'https://www.instagram.com/mouunir_1/',
      handle: '@mouunir_1',
    },
    {
      id: 'spotify',
      label: 'Spotify',
      shortLabel: 'SP',
      url: 'https://open.spotify.com/artist/27uuitFzPYAKqexN3QF9eH?si=sek-cfi5QiCuIzyI5qSj0w',
      handle: 'MOUUNIR',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      shortLabel: 'YT',
      url: 'https://www.youtube.com/channel/UC99I0utxt6VPPR_lTcJHFLw',
      handle: 'MOUUNIR',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      shortLabel: 'TT',
      url: 'https://www.tiktok.com/@mvner1?lang=en',
      handle: '@mvner1',
    },
    {
      id: 'appleMusic',
      label: 'Apple Music',
      shortLabel: 'AM',
      url: 'https://music.apple.com/us/artist/mouunir/1817704470',
      handle: 'MOUUNIR',
    },
    {
      id: 'soundcloud',
      label: 'SoundCloud',
      shortLabel: 'SC',
      url: 'https://soundcloud.com/mouunir-10009133',
      handle: 'MOUUNIR',
    },
  ] as SocialPlatformLink[],
};
