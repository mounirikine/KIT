import type { LocalizedText } from '../types';

// Complete artist biography. Edit English and French paragraphs here.
export const artistBiography: {
  name: string;
  subtitle: LocalizedText;
  intro: LocalizedText[];
  sections: { id: string; title: LocalizedText; paragraphs: LocalizedText[] }[];
  statement: LocalizedText;
  statementLine2: LocalizedText;
  closing: LocalizedText;
  attribution: LocalizedText;
} = {
  "name": "MOUUNIR",
  "subtitle": {
    "en": "INDEPENDENT MOROCCAN ARTIST · MELODIC RAP · HIP-HOP",
    "fr": "ARTISTE MAROCAIN INDÉPENDANT · RAP MÉLODIQUE · HIP-HOP"
  },
  "intro": [
    {
      "en": "MOUUNIR is an independent Moroccan recording artist developing his own musical identity through melodic rap, contemporary hip-hop, emotional expression, and personal storytelling. Based in Agadir, Morocco, he represents a new generation of independent artists seeking to build a distinctive sound and establish a presence beyond their local music scene.",
      "fr": "MOUUNIR est un artiste marocain indépendant qui développe sa propre identité musicale à travers le rap mélodique, le hip-hop contemporain, l’expression émotionnelle et la narration personnelle. Basé à Agadir, au Maroc, il représente une nouvelle génération d’artistes indépendants qui souhaitent construire un son singulier et affirmer leur présence au-delà de leur scène musicale locale."
    },
    {
      "en": "His artistic direction is built around the relationship between music, emotion, and identity. Rather than limiting himself to a single musical formula, MOUUNIR explores different melodic textures, vocal approaches, atmospheres, and lyrical expressions to create music that reflects his perspective and creative evolution.",
      "fr": "Sa direction artistique repose sur la relation entre musique, émotion et identité. Plutôt que de se limiter à une seule formule musicale, MOUUNIR explore différentes textures mélodiques, approches vocales, atmosphères et expressions lyriques pour créer une musique qui reflète son regard et son évolution créative."
    },
    {
      "en": "For him, music is more than entertainment. It is a form of expression, a way to translate experiences into sound, and an opportunity to communicate feelings that are not always easy to put into words.",
      "fr": "Pour lui, la musique est plus qu’un divertissement. C’est une forme d’expression, une manière de traduire les expériences en sons et une occasion de communiquer des sentiments qui ne sont pas toujours faciles à mettre en mots."
    }
  ],
  "sections": [
    {
      "id": "identity",
      "title": {
        "en": "ARTISTIC IDENTITY",
        "fr": "IDENTITÉ ARTISTIQUE"
      },
      "paragraphs": [
        {
          "en": "At the center of MOUUNIR's identity is a balance between melody and rap. His musical approach combines contemporary hip-hop influences with melodic elements, creating an atmosphere where vocal expression, rhythm, and emotion work together.",
          "fr": "Au cœur de l’identité de MOUUNIR se trouve un équilibre entre mélodie et rap. Son approche musicale associe les influences du hip-hop contemporain à des éléments mélodiques, créant une atmosphère où l’expression vocale, le rythme et l’émotion se rejoignent."
        },
        {
          "en": "His creative process focuses on developing a sound that feels personal rather than following temporary musical trends. Each release represents an opportunity to experiment, explore new directions, and refine the identity he wants to establish as an artist.",
          "fr": "Son processus créatif vise à développer un son personnel plutôt qu’à suivre des tendances musicales passagères. Chaque sortie est une occasion d’expérimenter, d’explorer de nouvelles directions et d’affiner l’identité qu’il souhaite affirmer en tant qu’artiste."
        },
        {
          "en": "His music is driven by an interest in atmosphere, memorable melodies, vocal character, and expressive songwriting. These elements contribute to a musical direction that allows him to move between different moods while maintaining a consistent artistic perspective.",
          "fr": "Sa musique est portée par un intérêt pour les atmosphères, les mélodies mémorables, le caractère vocal et une écriture expressive. Ces éléments dessinent une direction musicale qui lui permet de traverser différentes ambiances tout en conservant un regard artistique cohérent."
        }
      ]
    },
    {
      "id": "storytelling",
      "title": {
        "en": "MUSIC & STORYTELLING",
        "fr": "MUSIQUE & NARRATION"
      },
      "paragraphs": [
        {
          "en": "MOUUNIR approaches every project as an individual chapter within a larger artistic journey.",
          "fr": "MOUUNIR aborde chaque projet comme un chapitre individuel au sein d’un parcours artistique plus vaste."
        },
        {
          "en": "His musical catalogue reflects an ongoing process of experimentation and development, with each release contributing to a broader picture of his identity. Through singles and extended projects, he explores different sounds and creative approaches while gradually building a coherent body of work.",
          "fr": "Son catalogue musical reflète un processus continu d’expérimentation et de développement, chaque sortie contribuant à une vision plus large de son identité. À travers des singles et des projets plus longs, il explore différentes sonorités et approches créatives tout en construisant progressivement une œuvre cohérente."
        },
        {
          "en": "His EP projects, including PEPELI and 7 DAYS, represent important stages in this development.",
          "fr": "Ses projets EP, notamment PEPELI et 7 DAYS, représentent des étapes importantes de cette évolution."
        },
        {
          "en": "With 7 DAYS, a five-track project featuring KOL YOUM, PILL O FACE, BARIO, CHRANIYA, and 7 DAYS, he continues to develop his melodic rap direction through a focused collection of recordings.",
          "fr": "Avec 7 DAYS, un projet de cinq titres comprenant KOL YOUM, PILL O FACE, BARIO, CHRANIYA et 7 DAYS, il poursuit le développement de son rap mélodique à travers un ensemble de morceaux ciblé."
        },
        {
          "en": "Rather than viewing individual songs as isolated releases, MOUUNIR sees each project as part of a continuous creative process.",
          "fr": "Plutôt que de considérer les chansons comme des sorties isolées, MOUUNIR voit chaque projet comme une étape d’un processus créatif continu."
        }
      ]
    },
    {
      "id": "visual-universe",
      "title": {
        "en": "VISUAL UNIVERSE & CREATIVE DIRECTION",
        "fr": "UNIVERS VISUEL & DIRECTION CRÉATIVE"
      },
      "paragraphs": [
        {
          "en": "MOUUNIR's artistic vision extends beyond audio.",
          "fr": "La vision artistique de MOUUNIR s’étend au-delà du son."
        },
        {
          "en": "He believes that an artist's identity is also communicated through photography, visual storytelling, graphic design, aesthetics, and the overall presentation of their work.",
          "fr": "Il estime que l’identité d’un artiste se communique aussi à travers la photographie, la narration visuelle, le graphisme, l’esthétique et la présentation globale de son travail."
        },
        {
          "en": "His visual direction is built around a contemporary editorial aesthetic, with attention to atmosphere, composition, visual consistency, and artistic detail.",
          "fr": "Sa direction visuelle repose sur une esthétique éditoriale contemporaine, avec une attention particulière à l’atmosphère, à la composition, à la cohérence visuelle et au détail artistique."
        },
        {
          "en": "Photography, music artwork, promotional campaigns, and digital presence are considered essential elements of his creative universe.",
          "fr": "La photographie, les pochettes, les campagnes promotionnelles et la présence numérique sont considérées comme des éléments essentiels de son univers créatif."
        },
        {
          "en": "The objective is to create a recognizable identity in which the music and its visual presentation complement each other, giving every project its own character while remaining connected to the MOUUNIR brand.",
          "fr": "L’objectif est de créer une identité reconnaissable dans laquelle la musique et sa présentation visuelle se complètent, donnant à chaque projet son propre caractère tout en restant lié à la marque MOUUNIR."
        }
      ]
    },
    {
      "id": "independent-journey",
      "title": {
        "en": "INDEPENDENT JOURNEY",
        "fr": "PARCOURS INDÉPENDANT"
      },
      "paragraphs": [
        {
          "en": "Working independently from Morocco, MOUUNIR is developing his career through a hands-on approach to music creation, project development, and artistic presentation.",
          "fr": "Travaillant de manière indépendante depuis le Maroc, MOUUNIR développe sa carrière en s’impliquant directement dans la création musicale, le développement des projets et leur présentation artistique."
        },
        {
          "en": "Being an independent artist allows him to maintain creative control over his direction, experiment with different ideas, and build his career according to his own vision.",
          "fr": "Son indépendance lui permet de garder le contrôle créatif de sa direction, d’expérimenter différentes idées et de construire sa carrière selon sa propre vision."
        },
        {
          "en": "His journey is driven by a long-term ambition: to transform his independent music activity into a sustainable artistic career, collaborate with creative professionals, connect with a wider audience, and establish relationships within the international music industry.",
          "fr": "Son parcours est porté par une ambition à long terme : transformer son activité musicale indépendante en une carrière artistique durable, collaborer avec des professionnels créatifs, toucher un public plus large et établir des relations au sein de l’industrie musicale internationale."
        },
        {
          "en": "He is interested in opportunities that bring together artistic development, professional management, music production, distribution, marketing, and strategic partnerships.",
          "fr": "Il s’intéresse aux opportunités qui réunissent développement artistique, management professionnel, production musicale, distribution, marketing et partenariats stratégiques."
        }
      ]
    },
    {
      "id": "vision",
      "title": {
        "en": "VISION & AMBITION",
        "fr": "VISION & AMBITION"
      },
      "paragraphs": [
        {
          "en": "MOUUNIR's ambition goes beyond releasing music.",
          "fr": "L’ambition de MOUUNIR va au-delà de la sortie de morceaux."
        },
        {
          "en": "He aims to develop a complete artistic identity with a distinctive sound, a coherent visual language, and a catalogue that reflects his growth over time.",
          "fr": "Il souhaite développer une identité artistique complète, avec un son singulier, un langage visuel cohérent et un catalogue qui reflète son évolution au fil du temps."
        },
        {
          "en": "His long-term vision is to reach listeners across different countries and cultures, explore international collaborations, and establish his position within the contemporary melodic rap and hip-hop landscape.",
          "fr": "Sa vision à long terme est de toucher des auditeurs de différents pays et cultures, d’explorer des collaborations internationales et d’affirmer sa place dans le paysage contemporain du rap mélodique et du hip-hop."
        },
        {
          "en": "He sees every release, collaboration, performance, and creative project as another step toward that objective.",
          "fr": "Il considère chaque sortie, collaboration, performance et projet créatif comme une nouvelle étape vers cet objectif."
        },
        {
          "en": "For MOUUNIR, building an artistic career is a continuous process of learning, experimentation, discipline, and evolution.",
          "fr": "Pour MOUUNIR, construire une carrière artistique est un processus continu d’apprentissage, d’expérimentation, de discipline et d’évolution."
        }
      ]
    }
  ],
  "statement": {
    "en": "MORE THAN MUSIC.",
    "fr": "PLUS QUE DE LA MUSIQUE."
  },
  "statementLine2": {
    "en": "A PERSONAL UNIVERSE.",
    "fr": "UN UNIVERS PERSONNEL."
  },
  "closing": {
    "en": "An evolving sound. A distinct identity. A story still being written.",
    "fr": "Un son en évolution. Une identité singulière. Une histoire qui continue de s’écrire."
  },
  "attribution": {
    "en": "MOUUNIR — Independent Artist, Morocco.",
    "fr": "MOUUNIR — Artiste indépendant, Maroc."
  }
};

