import type { GalleryItem } from '../types';

/**
 * Visual Archive & Music Videos Gallery Configuration.
 * Replace imageUrl or set youtubeId to embed official music videos.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'vis-01',
    type: 'photo',
    category: 'portrait',
    title: { en: 'Campaign Frame I — Chiaroscuro Study', fr: 'Cadre Campagne I — Étude Clair-Obscur' },
    caption: {
      en: 'Directional studio key light portrait placeholder — replaceable with official press photography.',
      fr: 'Portrait studio en éclairage directionnel — visuel provisoire remplaçable.',
    },
    year: '2026',
    imageUrl: '/src/assets/images/hero_mouunir_campaign_1796645665042.jpg',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
    objectPosition: 'object-[68%_20%]',
    downloadablePressPhoto: true,
    isPlaceholderSubject: true,
  },
  {
    id: 'vis-02',
    type: 'photo',
    category: 'portrait',
    title: { en: 'Window Study — Monochrome', fr: 'Étude Fenêtre — Monochrome' },
    caption: {
      en: 'Natural window light editorial portrait placeholder — 35mm monochrome grain.',
      fr: 'Portrait éditorial en lumière naturelle — grain monochrome 35mm.',
    },
    year: '2026',
    imageUrl: '/src/assets/images/about_artist_portrait_1796645664883.jpg',
    aspectClass: 'md:col-span-5 aspect-[3/4]',
    objectPosition: 'object-top',
    downloadablePressPhoto: true,
    isPlaceholderSubject: true,
  },
  {
    id: 'vis-03',
    type: 'photo',
    category: 'editorial',
    title: { en: 'Casablanca Geometry — Concrete & Shadow', fr: 'Géométrie Casablanca — Béton & Ombre' },
    caption: {
      en: 'Urban Moroccan architectural lines captured in hard midday contrast.',
      fr: 'Lignes architecturales urbaines marocaines saisies en contraste franc.',
    },
    year: '2026',
    imageUrl: '/src/assets/images/universe_urban_architecture_1796645666329.jpg',
    aspectClass: 'md:col-span-4 aspect-[4/5]',
    objectPosition: 'object-center',
    downloadablePressPhoto: true,
  },
  {
    id: 'vis-04',
    type: 'video',
    category: 'video',
    title: { en: '7 DAYS — Visual Teaser Reel', fr: '7 DAYS — Teaser Visuel' },
    caption: {
      en: 'Visual direction showcase for the upcoming 7 DAYS EP. Connect a YouTube ID in src/data/gallery.ts when published.',
      fr: 'Direction visuelle du prochain EP 7 DAYS. Ajoutez un identifiant YouTube dans src/data/gallery.ts dès publication.',
    },
    year: 'TBA',
    imageUrl: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
    aspectClass: 'md:col-span-8 aspect-[16/9]',
    objectPosition: 'object-center',
    downloadablePressPhoto: false,
    youtubeId: null, // Set e.g. 'dQw4w9WgXcQ' when official video is live
    videoDuration: '01:15 · TEASER',
  },
  {
    id: 'vis-05',
    type: 'photo',
    category: 'studio',
    title: { en: 'Late Night Console — Analog Session', fr: 'Console Nocturne — Session Analogique' },
    caption: {
      en: 'Behind-the-scenes studio atmosphere during late-night recording & arrangement.',
      fr: 'Atmosphère de studio nocturne lors des sessions d’enregistrement et d’arrangement.',
    },
    year: '2026',
    imageUrl: '/src/assets/images/universe_studio_session_1796645665144.jpg',
    aspectClass: 'md:col-span-6 aspect-[4/3]',
    objectPosition: 'object-center',
    downloadablePressPhoto: true,
  },
  {
    id: 'vis-06',
    type: 'photo',
    category: 'artwork',
    title: { en: 'Monolith Sleeve — Crimson Rim', fr: 'Pochette Monolithe — Liseré Carmin' },
    caption: {
      en: 'Official cover artwork concept exploring brutalist arches and isolated silhouette.',
      fr: 'Concept de pochette explorant arches brutalistes et silhouette isolée.',
    },
    year: '2026',
    imageUrl: '/src/assets/images/discography_cover_monolith_1796645666813.jpg',
    aspectClass: 'md:col-span-6 aspect-[4/3]',
    objectPosition: 'object-center',
    downloadablePressPhoto: true,
  },
];
