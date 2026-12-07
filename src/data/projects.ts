import type { UpcomingProjectData } from '../types';

/**
 * Upcoming Project Data: 7 DAYS
 * Editable concept, artistic direction, musical direction, and tracklist.
 * Unconfirmed tracks and dates strictly use TBA without invented metadata.
 */
export const upcomingProject: UpcomingProjectData = {
  id: '7-days',
  title: '7Days',
  subtitle: {
    en: 'UPCOMING EP PROJECT',
    fr: 'PROCHAIN PROJET EP',
  },
  status: {
    en: 'IN DEVELOPMENT / PRE-RELEASE',
    fr: 'EN DÉVELOPPEMENT / PRÉ-SORTIE',
  },
  expectedRelease: 'TBA',
  artworkUrl: `${import.meta.env.BASE_URL}assets/next.png`,
  concept: {
    en: '7Days marks the next chapter in MOUUNIR’s artistic journey. An upcoming EP shaped by melodic rap, introspection, and emotional storytelling, it brings personal experiences into a shared space between sound and feeling.',
    fr: '7Days marque le prochain chapitre du parcours artistique de MOUUNIR. Porté par le rap mélodique, l’introspection et une narration sensible, cet EP à venir transforme les expériences personnelles en un espace de rencontre entre le son et l’émotion.',
  },
  artisticDirection: {
    en: 'The artwork pairs sculpted black lettering with raw waveforms on a textured ivory background. Each line becomes a visual trace of the music, connecting the EP’s identity to the shape and movement of sound.',
    fr: 'Le visuel associe des lettres noires sculptées à des formes d’ondes brutes sur un fond ivoire texturé. Chaque ligne devient une trace visuelle de la musique, reliant l’identité de l’EP à la forme et au mouvement du son.',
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
