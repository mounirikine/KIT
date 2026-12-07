import type { StatMetric } from '../types';

/**
 * Audience & Platform Statistics.
 * IMPORTANT: Never invent statistics.
 * Leave `value: null` until real verified metrics are available, or enter real numeric values below.
 */
export const statisticsConfig = {
  lastUpdated: {
    en: 'Awaiting verified platform sync',
    fr: 'En attente de synchronisation vérifiée',
  },
  metrics: [
    {
      id: 'spotify-listeners',
      label: { en: 'Spotify Monthly Listeners', fr: 'Auditeurs Mensuels Spotify' },
      platform: 'SPOTIFY',
      value: null,
      unit: { en: 'Verified listeners', fr: 'Auditeurs vérifiés' },
    },
    {
      id: 'total-streams',
      label: { en: 'Total Music Streams', fr: 'Streams Totaux' },
      platform: 'ALL DSPs',
      value: null,
      unit: { en: 'Cross-platform plays', fr: 'Écoutes cumulées' },
    },
    {
      id: 'youtube-views',
      label: { en: 'YouTube Views', fr: 'Vues YouTube' },
      platform: 'YOUTUBE',
      value: null,
      unit: { en: 'Official visuals', fr: 'Visuels officiels' },
    },
    {
      id: 'instagram-followers',
      label: { en: 'Instagram Followers', fr: 'Abonnés Instagram' },
      platform: 'INSTAGRAM',
      value: null,
      unit: { en: 'Community', fr: 'Communauté' },
    },
    {
      id: 'tiktok-followers',
      label: { en: 'TikTok Followers', fr: 'Abonnés TikTok' },
      platform: 'TIKTOK',
      value: null,
      unit: { en: 'Short-form reach', fr: 'Portée courte' },
    },
    {
      id: 'released-tracks',
      label: { en: 'Released Tracks', fr: 'Titres Publiés' },
      platform: 'CATALOG',
      value: null,
      unit: { en: 'Official catalog', fr: 'Catalogue officiel' },
    },
  ] as StatMetric[],
};
