import type { ReleaseItem } from '../../types';
import { EditorialImage } from './EditorialImage';

interface ReleaseArtworkProps {
  release: ReleaseItem;
  className?: string;
}

export function ReleaseArtwork({ release, className = '' }: ReleaseArtworkProps) {
  if (release.coverVariant === 'obsidian-typographic') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#0E0E0E] ${className}`}>
        <EditorialImage
          src={release.coverUrl}
          alt={release.title}
          className="w-full h-full opacity-45 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/30 to-transparent" />
        <div className="absolute inset-4 border border-[#F4F1EB]/20 flex flex-col justify-between p-4 pointer-events-none">
          <div className="flex justify-between items-center font-mono-meta text-[10px] tracking-[0.2em] text-[#F4F1EB]/75">
            <span>MOUUNIR</span>
            <span>{release.type}</span>
          </div>
          <div>
            <div className="w-6 h-[2px] bg-[#C92335] mb-3" />
            <p className="font-display text-2xl sm:text-3xl leading-none tracking-tight text-[#F4F1EB] uppercase">
              {release.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (release.coverVariant === 'ivory-editorial') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#E9E6DF] ${className}`}>
        <EditorialImage
          src={release.coverUrl}
          alt={release.title}
          className="w-full h-full opacity-30 grayscale contrast-110 mix-blend-multiply"
        />
        <div className="absolute inset-4 border border-[#111111]/25 flex flex-col justify-between p-4 pointer-events-none text-[#111111]">
          <div className="flex justify-between items-center font-mono-meta text-[10px] tracking-[0.22em]">
            <span>ARCHIVE VOL. 04</span>
            <span>MOROCCO</span>
          </div>
          <div>
            <p className="font-editorial-serif italic text-xl mb-1 text-[#B91D30]">Monograph</p>
            <p className="font-display text-2xl sm:text-3xl leading-none tracking-tight uppercase">
              {release.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (release.coverVariant === 'crimson-frame') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#090909] ${className}`}>
        <EditorialImage src={release.coverUrl} alt={release.title} className="w-full h-full opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-transparent to-[#090909]/30" />
        <div className="absolute inset-3 border border-[#C92335]/60 flex flex-col justify-between p-4 pointer-events-none">
          <span className="font-mono-meta text-[10px] tracking-[0.22em] text-[#F4F1EB]">
            CHAPTER IV · UPCOMING
          </span>
          <span className="font-display text-4xl sm:text-5xl leading-none tracking-tight text-[#F4F1EB]">
            7 DAYS
          </span>
        </div>
      </div>
    );
  }

  return (
    <EditorialImage
      src={release.coverUrl}
      alt={release.title}
      className={`w-full h-full ${className}`}
      fallbackTitle={release.title}
    />
  );
}
