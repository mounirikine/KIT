import type { StatMetric } from '../types';

/**
 * Audience & Platform Statistics.
 * Figures supplied by the artist. Edit the numeric values below manually.
 * Leave value as null for any unavailable metric.
 */
export const statisticsConfig = {
  lastUpdated: {
    en: '7 December 2026',
    fr: '7 décembre 2026',
  },
  metrics: [
    {
      id: 'spotify-listeners',
      label: { en: 'Spotify Monthly Listeners', fr: 'Auditeurs Mensuels Spotify' },
      platform: 'SPOTIFY',
      value: 1300,
      unit: { en: 'Listeners', fr: 'Auditeurs' },
    },
    {
      id: 'total-streams',
      label: { en: 'Total Music Streams', fr: 'Streams Totaux' },
      platform: 'ALL DSPs',
      value: 13100,
      unit: { en: 'Cross-platform plays', fr: 'Écoutes cumulées' },
    },
    {
      id: 'youtube-views',
      label: { en: 'YouTube Views', fr: 'Vues YouTube' },
      platform: 'YOUTUBE',
      value: 50100,
      unit: { en: 'Official visuals', fr: 'Visuels officiels' },
    },
    {
      id: 'instagram-followers',
      label: { en: 'Instagram Followers', fr: 'Abonnés Instagram' },
      platform: 'INSTAGRAM',
      value: 738,
      unit: { en: 'Community', fr: 'Communauté' },
    },
  ] as StatMetric[],
};
