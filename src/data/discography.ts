import type { ReleaseItem } from '../types';

/**
 * Discography Archive.
 * NOTE: Official releases and streaming URLs have not been published yet.
 * Entries below are clearly labeled placeholder demonstrations wired to real HTML Audio previews.
 * Replace titles, dates, cover images, audio URLs in /public/audio/public-previews/, and streaming links as releases go live.
 */
export const discographyReleases: ReleaseItem[] = [
  {
    id: 'release-placeholder-01',
    title: 'ARCHIVE STUDY 01 (PREVIEW)',
    type: 'SINGLE',
    releaseDate: 'TBA — Placeholder',
    genre: 'Rap / Hip-Hop',
    coverUrl: '/src/assets/images/discography_cover_monolith_1796645666813.jpg',
    coverVariant: 'photo',
    audioUrl: '/audio/public-previews/archive-preview-01.wav',
    duration: '0:10',
    credits: 'Placeholder Audio Preview — Replace in /public/audio/public-previews/',
    isPlaceholder: true,
    links: {
      spotify: null,
      appleMusic: null,
      youtube: null,
    },
  },
  {
    id: 'release-placeholder-02',
    title: 'NOCTURNE DRAFT 02 (PREVIEW)',
    type: 'SINGLE',
    releaseDate: 'TBA — Placeholder',
    genre: 'Atmospheric Hip-Hop',
    coverUrl: '/src/assets/images/universe_urban_architecture_1796645666329.jpg',
    coverVariant: 'obsidian-typographic',
    audioUrl: '/audio/public-previews/archive-preview-02.wav',
    duration: '0:10',
    credits: 'Placeholder Audio Preview — Replace in /public/audio/public-previews/',
    isPlaceholder: true,
    links: {
      spotify: null,
      appleMusic: null,
      youtube: null,
    },
  },
  {
    id: 'release-placeholder-03',
    title: '7 DAYS (UPCOMING EP)',
    type: 'EP',
    releaseDate: 'TBA — Upcoming',
    genre: 'Rap / Hip-Hop',
    coverUrl: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
    coverVariant: 'crimson-frame',
    audioUrl: '/audio/public-previews/archive-preview-03.wav',
    duration: '0:10',
    credits: 'Upcoming EP Campaign — Private Listening Available for Labels',
    isPlaceholder: true,
    links: {
      spotify: null,
      appleMusic: null,
      youtube: null,
    },
  },
  {
    id: 'release-placeholder-04',
    title: 'MONOGRAPH SESSION (CONCEPT)',
    type: 'ALBUM',
    releaseDate: 'TBA — In Planning',
    genre: 'Alternative Rap',
    coverUrl: '/src/assets/images/universe_studio_session_1796645665144.jpg',
    coverVariant: 'ivory-editorial',
    audioUrl: null,
    duration: 'TBA',
    credits: 'Long-Form Concept Archive — Awaiting Release Configuration',
    isPlaceholder: true,
    links: {
      spotify: null,
      appleMusic: null,
      youtube: null,
    },
  },
];
