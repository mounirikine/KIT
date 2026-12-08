export type ThemeMode = 'dark' | 'light';

export type LanguageCode = 'en' | 'fr';

export type Direction = 'ltr' | 'rtl';

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface SocialPlatformLink {
  id: 'instagram' | 'spotify' | 'youtube' | 'tiktok' | 'appleMusic' | 'soundcloud';
  label: string;
  shortLabel: string;
  url: string | null;
  handle: string;
}

export type ReleaseCategory = 'SINGLE' | 'EP' | 'ALBUM';

export interface TrackItem {
  id: string;
  number: string;
  title: string;
  artist: string;
  duration: string;
  audioUrl: string | null;
  coverUrl: string;
  coverVariant?: 'photo' | 'obsidian-typographic' | 'ivory-editorial' | 'crimson-frame';
  releaseTitle: string;
  isPlaceholder?: boolean;
}

export interface ReleaseItem {
  id: string;
  title: string;
  type: ReleaseCategory;
  releaseDate: string;
  genre: string;
  coverUrl: string;
  coverVariant: 'photo' | 'obsidian-typographic' | 'ivory-editorial' | 'crimson-frame';
  audioUrl: string | null;
  duration: string;
  credits?: string;
  isPlaceholder: boolean;
  links: {
    spotify: string | null;
    appleMusic: string | null;
    youtube: string | null;
  };
}

export interface EpTrackRow {
  number: string;
  title: string;
  duration: string;
  hasPreview: boolean;
  audioUrl: string | null;
  notes?: LocalizedText;
}

export interface UpcomingProjectData {
  id: string;
  title: string;
  subtitle: LocalizedText;
  status: LocalizedText;
  expectedRelease: string;
  artworkUrl: string;
  concept: LocalizedText;
  artisticDirection: LocalizedText;
  musicalDirection: LocalizedText;
  productionCredits: LocalizedText;
  tracks: EpTrackRow[];
}

export type GalleryCategory = 'portrait' | 'studio' | 'editorial' | 'artwork' | 'video';

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  category: GalleryCategory;
  title: LocalizedText;
  caption: LocalizedText;
  year: string;
  imageUrl: string;
  aspectClass: string;
  objectPosition?: string;
  downloadablePressPhoto: boolean;
  isPlaceholderSubject?: boolean;
  youtubeId?: string | null;
  videoDuration?: string;
}

export interface StatMetric {
  id: string;
  label: LocalizedText;
  platform: string;
  value: number | null;
  suffix?: string;
  unit: LocalizedText;
}

export interface CollaborationOpportunity {
  number: string;
  id: string;
  inquiryCategory: string;
  title: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  focusArea: LocalizedText;
}
