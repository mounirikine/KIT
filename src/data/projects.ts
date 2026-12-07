import type { UpcomingProjectData } from '../types';

/**
 * Upcoming Project Data: 7 DAYS
 * Editable concept, artistic direction, musical direction, and tracklist.
 * Unconfirmed tracks and dates strictly use TBA without invented metadata.
 */
export const upcomingProject: UpcomingProjectData = {
  id: '7-days',
  title: '7 DAYS',
  subtitle: {
    en: 'UPCOMING EP PROJECT',
    fr: 'PROCHAIN PROJET EP',
  },
  status: {
    en: 'IN DEVELOPMENT / PRE-RELEASE',
    fr: 'EN DÉVELOPPEMENT / PRÉ-SORTIE',
  },
  expectedRelease: 'TBA',
  artworkUrl: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
  concept: {
    en: '7 DAYS is an intimate upcoming EP built around reflection, transition, and quiet endurance. Represented visually by a handwritten page on aged timber and a single flower with a bent stem, the project examines what endures after pressure—capturing seven emotional chapters without theatrical excess.',
    fr: '7 DAYS est un projet EP intime consacré à l’introspection, la transition et l’endurance silencieuse. Incarné visuellement par une feuille manuscrite sur un bois patiné et une fleur à la tige courbée, le projet explore ce qui persiste après l’épreuve—saisissant sept chapitres émotionnels sans artifice.',
  },
  artisticDirection: {
    en: 'Analog 35mm still-life photography, handwritten paper textures, weathered dark wood, and disciplined typographic restraint—balancing raw vulnerability with quiet dignity.',
    fr: 'Photographie argentique 35mm de nature morte, textures de papier manuscrit, bois sombre patiné et sobriété typographique—alliant vulnérabilité brute et dignité.',
  },
  musicalDirection: {
    en: 'Sparse low-end weight, warm organic instrumentation, unhurried vocal delivery, and atmospheric pacing crafted for late-night listening.',
    fr: 'Graves profonds et épurés, instrumentation organique chaleureuse, interprétation posée et rythme atmosphérique pensé pour l’écoute nocturne.',
  },
  productionCredits: {
    en: 'Executive Direction: MOUUNIR · Production & Mixing Credits: TBA (Open for Producer Collaborations)',
    fr: 'Direction Exécutive : MOUUNIR · Production & Mixage : TBA (Ouvert aux collaborations)',
  },
  tracks: [
    {
      number: '01',
      title: 'TBA',
      duration: 'TBA',
      hasPreview: true,
      audioUrl: '/audio/public-previews/archive-preview-03.wav',
      notes: {
        en: 'Day I — Opening Sketch (Instrumental Texture Preview)',
        fr: 'Jour I — Esquisse d’ouverture (Aperçu instrumental)',
      },
    },
    { number: '02', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
    { number: '03', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
    { number: '04', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
    { number: '05', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
    { number: '06', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
    { number: '07', title: 'TBA', duration: 'TBA', hasPreview: false, audioUrl: null },
  ],
};
