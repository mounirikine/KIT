import { Clock3, Pause, Play } from 'lucide-react';
import { soundArchiveProjects, archiveAssetUrl, type MusicPlatform } from '../../data/soundArchive';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';
import { AppleMusicLogo, SpotifyLogo, YouTubeLogo } from '../ui/SocialBrandIcons';
import type { TrackItem } from '../../types';

const platforms: { id: MusicPlatform; label: string }[] = [
  { id: 'spotify', label: 'Spotify' },
  { id: 'appleMusic', label: 'Apple Music' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'anghami', label: 'Anghami' },
  { id: 'deezer', label: 'Deezer' },
];

function PlatformIcon({ platform }: { platform: MusicPlatform }) {
  if (platform === 'spotify') return <SpotifyLogo />;
  if (platform === 'appleMusic') return <AppleMusicLogo />;
  if (platform === 'youtube') return <YouTubeLogo />;
  return (
    <img
      src={archiveAssetUrl(`/assets/logos/${platform}.svg`)}
      alt=""
      aria-hidden="true"
      width={20}
      height={20}
      className="w-5 h-5 object-contain"
    />
  );
}

const tracks: TrackItem[] = soundArchiveProjects.map((project, index) => ({
  id: project.id,
  number: String(index + 1).padStart(2, '0'),
  title: project.title,
  artist: 'MOUUNIR',
  duration: project.duration,
  audioUrl: project.audioUrl ? archiveAssetUrl(project.audioUrl) : null,
  coverUrl: archiveAssetUrl(project.image),
  releaseTitle: project.category,
}));

export function SoundArchive() {
  const { language } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useAudioPlayer();
  const isFr = language === 'fr';

  return (
    <section id="projects" aria-labelledby="sound-archive-title" className="relative py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)] scroll-mt-24">
      <span id="music" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">02 · {isFr ? 'MES PROJETS' : 'MY PROJECTS'}</p>
              <h2 id="sound-archive-title" className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">THE SOUND<br />ARCHIVE</h2>
            </div>
            <p className="font-mono-meta text-xs tracking-[0.18em] text-[var(--text-secondary)]">{String(soundArchiveProjects.length).padStart(2, '0')} {isFr ? 'PROJETS' : 'PROJECTS'}</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {soundArchiveProjects.map((project, index) => {
            const track = tracks[index];
            const playing = currentTrack?.id === project.id && isPlaying;
            const playLabel = track.audioUrl
              ? `${playing ? 'Pause' : (isFr ? 'Écouter' : 'Play')} ${project.title}`
              : `${project.title} — ${isFr ? 'audio indisponible' : 'audio unavailable'}`;
            return (
              <Reveal key={project.id}>
                <article className="group min-w-0">
                  <div className="relative overflow-hidden bg-[var(--bg-secondary)]">
                    <EditorialImage src={track.coverUrl} alt={`${project.title} — ${isFr ? 'pochette' : 'cover artwork'}`} className="aspect-square" imgClassName="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute left-4 top-4 bg-black/65 text-white px-2.5 py-1.5 font-mono-meta text-[10px] tracking-[0.18em]">{track.number}</span>
                    <button type="button" onClick={() => playTrack(track, tracks)} disabled={!track.audioUrl} aria-label={playLabel} title={playLabel} className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-[#F4F1EB] text-[#090909] flex items-center justify-center hover:bg-[#C92335] hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                      {playing ? <Pause size={19} fill="currentColor" aria-hidden="true" /> : <Play size={19} fill="currentColor" className="ml-0.5" aria-hidden="true" />}
                    </button>
                  </div>
                  <div className="pt-5">
                    <div className="flex items-center justify-between gap-3 font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-secondary)] mb-2">
                      <span className="uppercase">{project.category}</span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums"><Clock3 size={12} aria-hidden="true" />{project.duration}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-wide break-words">{project.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-[var(--border-subtle)]" role="group" aria-label={`${project.title} — streaming`}>
                      {platforms.map(({ id, label }) => {
                        const url = project.links[id];
                        const validUrl = url && /^https?:\/\//i.test(url) ? url : null;
                        const labelText = validUrl ? `${project.title} — ${label}` : `${label} — ${isFr ? 'bientôt disponible' : 'not available yet'}`;
                        const classes = 'w-10 h-10 inline-flex items-center justify-center rounded-full border border-[var(--border-subtle)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]';
                        return validUrl ? (
                          <a key={id} href={validUrl} target="_blank" rel="noopener noreferrer" aria-label={labelText} title={labelText} className={classes}><PlatformIcon platform={id} /></a>
                        ) : (
                          <button key={id} type="button" disabled aria-label={labelText} title={labelText} className={`${classes} cursor-not-allowed`}><PlatformIcon platform={id} /></button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
