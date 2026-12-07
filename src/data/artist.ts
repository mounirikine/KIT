import type { CollaborationOpportunity } from '../types';

/**
 * Centralized Artist Assets & Biography Configuration.
 * Replace image paths with your real photography in src/assets/images/ or public/images/.
 */
export const artistAssets = {
  // Replaceable editorial placeholder until real campaign photography is uploaded
  heroCampaign: {
    desktopUrl: '/src/assets/images/hero_mouunir_campaign_1796645665042.jpg',
    mobileUrl: '/src/assets/images/hero_mouunir_campaign_1796645665042.jpg',
    isPlaceholder: true,
    caption: {
      en: 'Editorial Campaign Placeholder — Replace with official MOUUNIR portrait',
      fr: 'Visuel Éditorial Provisoire — À remplacer par la photographie officielle de MOUUNIR',
    },
  },
  aboutPortrait: {
    url: '/src/assets/images/about_artist_portrait_1796645664883.jpg',
    isPlaceholder: true,
  },
  universeStudio: '/src/assets/images/universe_studio_session_1796645665144.jpg',
  universeUrban: '/src/assets/images/universe_urban_architecture_1796645666329.jpg',
  sevenDaysArtwork: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
  discographyMonolith: '/src/assets/images/discography_cover_monolith_1796645666813.jpg',
};

export const artistProfile = {
  name: 'MOUUNIR',
  country: { en: 'Morocco', fr: 'Maroc' },
  city: { en: 'Casablanca / Morocco', fr: 'Casablanca / Maroc' },
  genre: { en: 'Rap / Hip-Hop', fr: 'Rap / Hip-Hop' },
  status: { en: 'Independent Artist', fr: 'Artiste Indépendant' },

  biographyLead: {
    en: 'MOUUNIR is an independent Moroccan rap artist developing a personal musical identity through sound, emotion, storytelling, and creative expression. His artistic approach connects music with visual culture and the ambition to build an authentic creative universe.',
    fr: 'MOUUNIR est un artiste rap marocain indépendant qui développe une identité musicale personnelle à travers le son, l’émotion, la narration et l’expression créative. Son approche artistique relie la musique à la culture visuelle avec l’ambition de bâtir un univers créatif authentique.',
  },

  biographyExtended: {
    en: 'Working independently from Morocco, MOUUNIR approaches every record as a cohesive chapter—combining raw lyrical introspection, contemporary hip-hop production, and disciplined visual art direction. Rather than chasing fleeting trends, the focus remains on permanence, sonic character, and cross-disciplinary storytelling.',
    fr: 'Évoluant de manière indépendante depuis le Maroc, MOUUNIR aborde chaque morceau comme un chapitre cohérent—alliant introspection lyrique brute, production hip-hop contemporaine et direction artistique rigoureuse. Loin des tendances éphémères, son travail privilégie la durabilité, la signature sonore et une narration pluridisciplinaire.',
  },

  artisticStatement: {
    line1: { en: 'MORE THAN MUSIC.', fr: 'PLUS QUE DE LA MUSIQUE.' },
    line2: { en: 'A PERSONAL UNIVERSE.', fr: 'UN UNIVERS PERSONNEL.' },
  },

  dimensions: [
    {
      id: 'sound',
      index: '01',
      title: { en: 'SOUND', fr: 'SON' },
      subtitle: { en: 'Sonic Identity', fr: 'Identité Sonore' },
      description: {
        en: 'Textured basslines, nocturnal atmospheres, and measured cadence bridging Moroccan street reality with modern international hip-hop production.',
        fr: 'Basses texturées, atmosphères nocturnes et cadence maîtrisée reliant la réalité urbaine marocaine à la production hip-hop internationale.',
      },
    },
    {
      id: 'lyrics',
      index: '02',
      title: { en: 'LYRICS', fr: 'TEXTES' },
      subtitle: { en: 'Storytelling & Emotion', fr: 'Narration & Émotion' },
      description: {
        en: 'Unfiltered personal reflections on ambition, solitude, resilience, and observation—written with cinematic restraint and rhythmic precision.',
        fr: 'Réflexions personnelles sans filtre sur l’ambition, la solitude, la résilience et l’observation—écrites avec retenue cinématographique.',
      },
    },
    {
      id: 'visuals',
      index: '03',
      title: { en: 'VISUALS', fr: 'VISUELS' },
      subtitle: { en: 'Art Direction & Film', fr: 'Direction Artistique' },
      description: {
        en: 'Analog photography, monochrome contrast, brutalist architecture, and deliberate negative space treated as an extension of the music.',
        fr: 'Photographie argentique, contrastes monochromes, architecture brutaliste et espace négatif pensés comme le prolongement direct du son.',
      },
    },
    {
      id: 'vision',
      index: '04',
      title: { en: 'VISION', fr: 'VISION' },
      subtitle: { en: 'Independent Ambition', fr: 'Ambition Indépendante' },
      description: {
        en: 'Building a sovereign, export-ready artistic project structured for international collaborations, long-form EPs, and meaningful industry partnerships.',
        fr: 'Construire un projet artistique souverain, structuré pour les collaborations internationales, les projets longs et des partenariats solides.',
      },
    },
  ],

  collaborations: [
    {
      number: '01',
      id: 'label',
      inquiryCategory: 'Record Label',
      title: { en: 'Record Label Partnership', fr: 'Partenariat Label Discographique' },
      focusArea: { en: 'Catalog & Long-Term Releases', fr: 'Catalogue & Sorties Long Terme' },
      description: {
        en: 'Strategic label partnerships, licensing, or joint ventures aligned with full creative autonomy and international positioning.',
        fr: 'Partenariats stratégiques avec labels, licences ou co-productions respectant l’autonomie créative et le positionnement international.',
      },
      imageUrl: '/src/assets/images/hero_mouunir_campaign_1796645665042.jpg',
    },
    {
      number: '02',
      id: 'production',
      inquiryCategory: 'Production',
      title: { en: 'Music Production', fr: 'Production Musicale' },
      focusArea: { en: 'Beatmaking, Arrangement & Mixing', fr: 'Composition, Arrangement & Mixage' },
      description: {
        en: 'Collaborations with forward-thinking producers, sound designers, and mixing/mastering engineers shaping cohesive sonic worlds.',
        fr: 'Collaborations avec producteurs, sound designers et ingénieurs son façonnant des univers sonores singuliers et exigeants.',
      },
      imageUrl: '/src/assets/images/universe_studio_session_1796645665144.jpg',
    },
    {
      number: '03',
      id: 'distribution',
      inquiryCategory: 'Record Label',
      title: { en: 'Digital Distribution', fr: 'Distribution Digitale' },
      focusArea: { en: 'DSP Pitching & Global Reach', fr: 'Plateformes & Déploiement Global' },
      description: {
        en: 'Independent distribution structures capable of editorial playlist pitching, catalog analytics, and global territory rollout.',
        fr: 'Structures de distribution indépendantes offrant un accompagnement éditorial DSP, analytique et déploiement international.',
      },
      imageUrl: '/src/assets/images/discography_cover_monolith_1796645666813.jpg',
    },
    {
      number: '04',
      id: 'marketing',
      inquiryCategory: 'Press & Media',
      title: { en: 'Marketing & Promotion', fr: 'Marketing & Promotion' },
      focusArea: { en: 'Campaigns, Press & Audience', fr: 'Campagnes, Presse & Audience' },
      description: {
        en: 'Cultural PR, press coverage, and release campaigns built around editorial depth rather than disposable hype.',
        fr: 'Relations presse, couverture médiatique et campagnes de sortie axées sur la profondeur éditoriale et l’impact culturel.',
      },
      imageUrl: '/src/assets/images/about_artist_portrait_1796645664883.jpg',
    },
    {
      number: '05',
      id: 'management',
      inquiryCategory: 'Management',
      title: { en: 'Artist Management', fr: 'Management Artistique' },
      focusArea: { en: 'Career Architecture & Strategy', fr: 'Stratégie & Développement' },
      description: {
        en: 'Dedicated management representation to structure releases, international booking, brand alignment, and industry negotiations.',
        fr: 'Représentation dédiée pour structurer les sorties, le booking international, les partenariats et les négociations.',
      },
      imageUrl: '/src/assets/images/universe_urban_architecture_1796645666329.jpg',
    },
    {
      number: '06',
      id: 'creative',
      inquiryCategory: 'Collaboration',
      title: { en: 'Creative Direction', fr: 'Direction Artistique' },
      focusArea: { en: 'Visual Identity & Styling', fr: 'Identité Visuelle & Stylisme' },
      description: {
        en: 'Partnerships with photographers, fashion stylists, graphic designers, and visual directors for campaign eras and cover art.',
        fr: 'Synergies avec photographes, stylistes, graphistes et directeurs visuels pour façonner chaque ère et pochette.',
      },
      imageUrl: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
    },
    {
      number: '07',
      id: 'video',
      inquiryCategory: 'Collaboration',
      title: { en: 'Music Video Production', fr: 'Production Vidéo & Clips' },
      focusArea: { en: 'Cinema-Grade Visual Storytelling', fr: 'Réalisation Cinématographique' },
      description: {
        en: 'Directors, cinematographers, and production houses ready to execute narrative-driven music videos and short films.',
        fr: 'Réalisateurs, chefs opérateurs et maisons de production prêts à porter des clips narratifs et courts-métrages.',
      },
      imageUrl: '/src/assets/images/universe_urban_architecture_1796645666329.jpg',
    },
    {
      number: '08',
      id: 'funding',
      inquiryCategory: 'Booking',
      title: { en: 'Project Development & Funding', fr: 'Développement & Financement' },
      focusArea: { en: 'EP Production & Live Touring', fr: 'Production EP & Scène' },
      description: {
        en: 'Production grants, executive co-financing, and live showcase partnerships supporting upcoming EP cycles including 7 DAYS.',
        fr: 'Soutien financier, co-production exécutive et showcases pour accompagner les prochains cycles dont le projet 7 DAYS.',
      },
      imageUrl: '/src/assets/images/ep_seven_days_still_life_1796645665803.jpg',
    },
  ] as CollaborationOpportunity[],
};
