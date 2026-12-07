import { ArrowUpRight, Disc3, Pause, Play } from 'lucide-react';
import { artistAssets } from '../../data/artist';
import { discographyReleases } from '../../data/discography';
import { siteConfig } from '../../config/siteConfig';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';
import { SpotifyLogo } from '../ui/SocialBrandIcons';

export function SpotifyWrapper() {
  const { t, language } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useAudioPlayer();

  const featuredRelease = discographyReleases[0];
  const isPlayingFeatured = currentTrack?.id === featuredRelease.id && isPlaying;
  const spotifySocial = siteConfig.socials.find((s) => s.id === 'spotify');
  const spotifyEmbedId = siteConfig.spotify.embedArtistOrTrackUri;

  const wrapperFrames = [
    {
      id: 'wrap-identity',
      index: '01 · ARTIST PROFILE',
      kicker: language === 'fr' ? 'IDENTITÉ SONORE' : 'SONIC IDENTITY',
      title: 'MOUUNIR',
      subtitle: 'MOROCCO · RAP / HIP-HOP',
      image: artistAssets.heroCampaign.desktopUrl,
      objectPosition: 'object-[70%_20%]',
      accentColor: '#1DB954',
    },
    {
      id: 'wrap-archive',
      index: '02 · FEATURED SOUND',
      kicker: language === 'fr' ? 'APERÇU AUDIO' : 'STREAMING PREVIEW',
      title: featuredRelease.title,
      subtitle: featuredRelease.genre.toUpperCase(),
      image: artistAssets.discographyMonolith,
      objectPosition: 'object-center',
      accentColor: '#C92335',
    },
    {
      id: 'wrap-chapter',
      index: '03 · NEXT ERA',
      kicker: language === 'fr' ? 'PROCHAIN EP' : 'UPCOMING PROJECT',
      title: '7 DAYS',
      subtitle: language === 'fr' ? 'PRÉ-SORTIE · TBA' : 'PRE-RELEASE · TBA',
      image: artistAssets.sevenDaysArtwork,
      objectPosition: 'object-center',
      accentColor: '#1DB954',
    },
  ];

  const handlePlaySample = () => {
    if (!featuredRelease.audioUrl) return;
    playTrack({
      id: featuredRelease.id,
      number: '01',
      title: featuredRelease.title,
      artist: 'MOUUNIR',
      duration: featuredRelease.duration,
      audioUrl: featuredRelease.audioUrl,
      coverUrl: featuredRelease.coverUrl,
      coverVariant: featuredRelease.coverVariant,
      releaseTitle: 'SPOTIFY WRAPPER PREVIEW',
      isPlaceholder: true,
    });
  };

  return (
    <section
      id="spotify-wrapper"
      className="py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Bar with Official Spotify Color Logo */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-3 mb-4">
              <SpotifyLogo className="w-6 h-6 shrink-0" />
              <span className="font-mono-meta text-xs tracking-[0.22em] text-[#1DB954]">
                {t.spotifyWrapper.sectionNumber}
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.4rem)]">
              {t.spotifyWrapper.headingLine1}
              <br />
              <span className="text-[#1DB954]">{t.spotifyWrapper.headingLine2}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 lg:max-w-md">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.spotifyWrapper.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {spotifySocial?.url ? (
                <a
                  href={spotifySocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#1DB954] text-[#090909] hover:bg-[#1ed760] font-mono-meta text-xs font-semibold tracking-[0.16em] transition-colors"
                >
                  <SpotifyLogo className="w-4 h-4" />
                  <span>{t.spotifyWrapper.openSpotify}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#1DB954]/60 text-[var(--text-primary)] hover:bg-[#1DB954] hover:text-[#090909] font-mono-meta text-xs tracking-[0.16em] transition-colors"
                >
                  <SpotifyLogo className="w-4 h-4" />
                  <span>{t.spotifyWrapper.profilePending}</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* Visual Spotify Wrapper Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {wrapperFrames.map((card, idx) => (
            <ImageMaskReveal key={card.id} delay={idx * 0.08}>
              <div className="group relative aspect-[4/5] border border-[var(--border-subtle)] bg-[#0B0B0B] overflow-hidden flex flex-col justify-between">
                <EditorialImage
                  src={card.image}
                  alt={`${card.title} — Spotify Visual Frame`}
                  className="absolute inset-0 w-full h-full"
                  imgClassName={`object-cover ${card.objectPosition} transition-transform duration-700 group-hover:scale-[1.04] opacity-85`}
                  withGrain
                />

                {/* Spotify Editorial Scrim & Graphic Frame */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/35 to-[#090909]/60 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top Spotify Wrapper Header */}
                <div className="relative z-10 p-5 flex items-center justify-between gap-2 text-[#F4F1EB]">
                  <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#F4F1EB]/85">
                    {card.index}
                  </span>
                  <SpotifyLogo className="w-6 h-6 shrink-0" />
                </div>

                {/* Bottom Wrapped-Style Typography + Accent Line */}
                <div className="relative z-10 p-5 sm:p-6 text-[#F4F1EB]">
                  <div
                    className="w-10 h-[3px] mb-3"
                    style={{ backgroundColor: card.accentColor }}
                    aria-hidden="true"
                  />
                  <p className="font-mono-meta text-[10px] tracking-[0.2em] text-[#1DB954] mb-1">
                    {card.kicker}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-[0.9]">
                    {card.title}
                  </h3>
                  <p className="font-mono-meta text-[11px] tracking-[0.16em] text-[#F4F1EB]/75 mt-2">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </ImageMaskReveal>
          ))}
        </div>

        {/* Live Spotify Embed Wrapper OR Photographic Player Wrapper */}
        <Reveal>
          {spotifyEmbedId ? (
            <div className="border border-[var(--border-subtle)] bg-[#121212] p-2">
              <iframe
                title="MOUUNIR on Spotify"
                src={`https://open.spotify.com/embed/${spotifyEmbedId}?utm_source=generator&theme=0`}
                width="100%"
                height="352"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0 w-full"
              />
            </div>
          ) : (
            <div className="border border-[var(--border-subtle)] bg-[#121212] text-[#F4F1EB] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex items-center gap-5">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 border border-white/15 overflow-hidden">
                  <EditorialImage
                    src={featuredRelease.coverUrl}
                    alt={featuredRelease.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <SpotifyLogo className="w-4 h-4 shrink-0" />
                    <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#1DB954]">
                      {t.spotifyWrapper.embedReadyLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight truncate">
                    {featuredRelease.title}
                  </h3>
                  <p className="font-mono-meta text-xs text-[#969696] mt-1">
                    MOUUNIR · {featuredRelease.genre}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 font-mono-meta text-xs text-[#969696] leading-relaxed">
                {t.spotifyWrapper.embedHint}
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <button
                  type="button"
                  onClick={handlePlaySample}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#1DB954] text-[#090909] hover:bg-[#1ed760] font-mono-meta text-xs font-semibold tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlayingFeatured ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                  <span>
                    {isPlayingFeatured ? t.music.pausePreview : t.spotifyWrapper.testAudioCta}
                  </span>
                  <Disc3 className={`w-4 h-4 ${isPlayingFeatured ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
