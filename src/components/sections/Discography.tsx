import { useMemo, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { discographyReleases } from '../../data/discography';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { ReleaseArtwork } from '../ui/ReleaseArtwork';
import { SocialBrandIcon } from '../ui/SocialBrandIcons';
import type { ReleaseCategory, TrackItem } from '../../types';

type FilterType = 'ALL' | ReleaseCategory;

export function Discography() {
  const { t } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useAudioPlayer();
  const [filter, setFilter] = useState<FilterType>('ALL');

  const filteredReleases = useMemo(() => {
    if (filter === 'ALL') return discographyReleases;
    return discographyReleases.filter((item) => item.type === filter);
  }, [filter]);

  const playablePlaylist: TrackItem[] = useMemo(
    () =>
      discographyReleases
        .filter((r) => Boolean(r.audioUrl))
        .map((r, i) => ({
          id: r.id,
          number: `0${i + 1}`,
          title: r.title,
          artist: 'MOUUNIR',
          duration: r.duration,
          audioUrl: r.audioUrl,
          coverUrl: r.coverUrl,
          coverVariant: r.coverVariant,
          releaseTitle: r.type,
          isPlaceholder: r.isPlaceholder,
        })),
    []
  );

  const filterKeys: FilterType[] = ['ALL', 'SINGLE', 'EP', 'ALBUM'];

  return (
    <section
      id="music"
      className="py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <Reveal>
            <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
              {t.music.sectionNumber}
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
              {t.music.headingLine1}
              <br />
              {t.music.headingLine2}
            </h2>
          </Reveal>

          {/* Filter Tabs */}
          <Reveal delay={0.1}>
            <div
              className="inline-flex flex-wrap items-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
              role="group"
              aria-label="Filter discography"
            >
              {filterKeys.map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`px-4 py-2.5 font-mono-meta text-xs tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--text-primary)] text-[var(--bg-main)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.music.filters[key]}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Honest Archive Notice */}
        <Reveal>
          <p className="font-mono-meta text-xs leading-relaxed text-[var(--text-secondary)] py-4 px-5 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 mb-12">
            {t.music.placeholderBanner}
          </p>
        </Reveal>

        {/* Editorial Square Artwork Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredReleases.map((release, idx) => {
            const isThisTrack = currentTrack?.id === release.id;
            const isThisPlaying = isThisTrack && isPlaying;

            return (
              <Reveal key={release.id} delay={idx * 0.08} className="group flex flex-col">
                <div className="relative aspect-square w-full border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-secondary)]">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <ReleaseArtwork release={release} />
                  </div>

                  {/* Play Preview Overlay Button */}
                  {release.audioUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        playTrack(
                          {
                            id: release.id,
                            number: `0${idx + 1}`,
                            title: release.title,
                            artist: 'MOUUNIR',
                            duration: release.duration,
                            audioUrl: release.audioUrl,
                            coverUrl: release.coverUrl,
                            coverVariant: release.coverVariant,
                            releaseTitle: release.type,
                            isPlaceholder: release.isPlaceholder,
                          },
                          playablePlaylist
                        )
                      }
                      aria-label={isThisPlaying ? t.music.pausePreview : t.music.playPreview}
                      className={`absolute bottom-4 right-4 w-12 h-12 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        isThisPlaying
                          ? 'bg-[var(--accent)] text-[#F4F1EB] opacity-100'
                          : 'bg-[#090909]/90 text-[#F4F1EB] border border-white/25 opacity-95 md:opacity-0 md:group-hover:opacity-100 hover:bg-[var(--accent)]'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5 ml-0.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* Unboxed Clean Editorial Metadata */}
                <div className="pt-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.14em] text-[var(--text-secondary)]">
                      <span className="text-[var(--accent)]">{release.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{release.releaseDate}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight mt-1.5 group-hover:text-[var(--accent)] transition-colors">
                      {release.title}
                    </h3>

                    <p className="font-mono-meta text-[11px] text-[var(--text-secondary)] mt-1">
                      {release.genre} · {release.duration}
                    </p>

                    {release.credits && (
                      <p className="font-body text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                        {release.credits}
                      </p>
                    )}
                  </div>

                  {/* Audio Preview Trigger + Streaming Links */}
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                    {release.audioUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          playTrack(
                            {
                              id: release.id,
                              number: `0${idx + 1}`,
                              title: release.title,
                              artist: 'MOUUNIR',
                              duration: release.duration,
                              audioUrl: release.audioUrl,
                              coverUrl: release.coverUrl,
                              coverVariant: release.coverVariant,
                              releaseTitle: release.type,
                              isPlaceholder: release.isPlaceholder,
                            },
                            playablePlaylist
                          )
                        }
                        className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {isThisPlaying ? (
                          <Pause className="w-3.5 h-3.5 text-[var(--accent)]" />
                        ) : (
                          <Play className="w-3.5 h-3.5 text-[var(--accent)]" />
                        )}
                        <span>{isThisPlaying ? t.music.pausePreview : t.music.playPreview}</span>
                      </button>
                    ) : (
                      <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[var(--text-secondary)]">
                        {t.music.noAudio}
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      {(
                        [
                          { id: 'spotify', label: 'Spotify', href: release.links.spotify },
                          { id: 'appleMusic', label: 'Apple Music', href: release.links.appleMusic },
                          { id: 'youtube', label: 'YouTube', href: release.links.youtube },
                        ] as const
                      ).map((platform) =>
                        platform.href ? (
                          <a
                            key={platform.id}
                            href={platform.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${release.title} on ${platform.label}`}
                            title={platform.label}
                            className="inline-flex items-center justify-center w-7 h-7 border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-transform hover:-translate-y-0.5"
                          >
                            <SocialBrandIcon id={platform.id} className="w-4 h-4" />
                          </a>
                        ) : (
                          <span
                            key={platform.id}
                            title={`${platform.label} · ${t.music.linkPending}`}
                            className="inline-flex items-center justify-center w-7 h-7 border border-[var(--border-subtle)] opacity-75"
                          >
                            <SocialBrandIcon id={platform.id} className="w-4 h-4" />
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
