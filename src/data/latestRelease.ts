import type { LocalizedText } from '../types';

export const latestRelease = {
  title: 'FORSA',
  artist: 'MOUUNIR',
  youtubeVideoId: 'J_tDjGZpP68',
  youtubeUrl: 'https://www.youtube.com/watch?v=J_tDjGZpP68',
  credits: [
    { role: { en: 'Written & Performed by', fr: 'Écrit et interprété par' }, name: 'MOUUNIR' },
    { role: { en: 'Mixed by', fr: 'Mixé par' }, name: 'EL GHORFA PROD' },
    { role: { en: 'Mastered by', fr: 'Masterisé par' }, name: 'EL GHROFA PROD' },
    { role: { en: 'Prod by', fr: 'Produit par' }, name: 'NoaN' },
  ] as { role: LocalizedText; name: string }[],
};
