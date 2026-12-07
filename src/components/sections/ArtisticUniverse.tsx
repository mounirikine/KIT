import { artistAssets, artistProfile } from '../../data/artist';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';

export function ArtisticUniverse() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="universe"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-t border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
                {t.universe.sectionNumber}
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
                {t.universe.headingLine1}
                <br />
                {t.universe.headingLine2}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="font-body text-base leading-relaxed text-[var(--text-secondary)] max-w-md">
                {t.universe.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Asymmetric Editorial Moodboard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-20">
          {/* Plate 1: Studio Environment with overlapping editorial label */}
          <div className="md:col-span-7 relative">
            <ImageMaskReveal className="h-full">
              <div className="relative h-full min-h-[320px] sm:min-h-[440px] border border-[var(--border-subtle)]">
                <EditorialImage
                  src={artistAssets.universeStudio}
                  alt={t.universe.plateCaptions.studio}
                  className="w-full h-full"
                  imgClassName="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  withGrain
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#F4F1EB]">
                  <div>
                    <span className="font-mono-meta text-[10px] tracking-[0.22em] text-[#C92335]">
                      PLATE 01 · SOUND ENVIRONMENT
                    </span>
                    <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide mt-1">
                      {t.universe.plateCaptions.studio}
                    </p>
                  </div>
                </div>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Plate 2: Casablanca Urban Monochrome */}
          <div className="md:col-span-5 flex flex-col gap-6 lg:gap-8">
            <ImageMaskReveal delay={0.1}>
              <div className="relative aspect-[4/3] border border-[var(--border-subtle)]">
                <EditorialImage
                  src={artistAssets.universeUrban}
                  alt={t.universe.plateCaptions.urban}
                  className="w-full h-full"
                  imgClassName="object-cover grayscale contrast-125 transition-transform duration-700 hover:scale-[1.03]"
                  withGrain
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-[#F4F1EB]">
                  <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#F4F1EB]/75">
                    PLATE 02 · MOROCCO
                  </span>
                  <p className="font-display text-xl font-bold uppercase tracking-wide mt-0.5">
                    {t.universe.plateCaptions.urban}
                  </p>
                </div>
              </div>
            </ImageMaskReveal>

            {/* Plate 3: Tactile Symbol / Handwritten Lyric Texture */}
            <ImageMaskReveal delay={0.18}>
              <div className="relative aspect-[16/9] border border-[var(--border-subtle)]">
                <EditorialImage
                  src={artistAssets.sevenDaysArtwork}
                  alt={t.universe.plateCaptions.stillLife}
                  className="w-full h-full"
                  imgClassName="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  withGrain
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-[#F4F1EB]">
                  <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#C92335]">
                    PLATE 03 · SYMBOLISM
                  </span>
                  <p className="font-display text-xl font-bold uppercase tracking-wide mt-0.5">
                    {t.universe.plateCaptions.stillLife}
                  </p>
                </div>
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Marquee */}
      <div className="py-5 border-y border-[var(--border-subtle)] bg-[var(--bg-main)] overflow-hidden mb-20">
        <div className="animate-marquee flex items-center">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[0.06em] whitespace-nowrap pr-6 text-[var(--text-primary)]"
            >
              {t.universe.marquee}
            </span>
          ))}
        </div>
      </div>

      {/* Four Artistic Dimensions */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border-subtle)]">
          {artistProfile.dimensions.map((dim, idx) => (
            <Reveal
              key={dim.id}
              delay={idx * 0.08}
              className="p-7 sm:p-8 border-r border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)]">
                    {dim.index}
                  </span>
                  <span className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                    {pick(dim.subtitle)}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
                  {pick(dim.title)}
                </h3>
                <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pick(dim.description)}
                </p>
              </div>
              <div className="w-8 h-[1px] bg-[var(--accent)]" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
