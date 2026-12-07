import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Lock, Pause, Play } from 'lucide-react';
import { upcomingProject } from '../../data/projects';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';

export function UpcomingProject() {
  const { t, pick } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useAudioPlayer();
  const prefersReduced = useReducedMotion();
  const [dossierOpen, setDossierOpen] = useState(false);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-3">
                {t.project.sectionNumber}
              </p>
              <p className="font-mono-meta text-xs tracking-[0.18em] text-[var(--text-secondary)]">
                {pick(upcomingProject.subtitle)} · {pick(upcomingProject.status)}
              </p>
            </div>
            <div className="font-mono-meta text-xs tracking-[0.18em] text-[var(--text-secondary)]">
              {t.project.releaseLabel}:{' '}
              <span className="text-[var(--text-primary)]">{upcomingProject.expectedRelease}</span>
            </div>
          </div>
        </Reveal>

        {/* Full-Width Campaign Artwork Frame with Overlaid Oversized 7 DAYS Typography */}
        <ImageMaskReveal className="relative w-full aspect-[16/10] sm:aspect-[21/10] border border-[var(--border-subtle)] overflow-hidden mb-14">
          <EditorialImage
            src={upcomingProject.artworkUrl}
            alt="7 DAYS — Upcoming EP Artwork"
            className="w-full h-full"
            imgClassName="object-cover"
            withGrain
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/35 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-end">
            <span className="font-mono-meta text-[11px] tracking-[0.24em] text-[#C92335] mb-2">
              MOUUNIR · EP CAMPAIGN
            </span>
            <h2 className="font-display font-extrabold uppercase tracking-[0.02em] leading-[0.84] text-[clamp(4rem,13vw,11rem)] text-[#F4F1EB]">
              {upcomingProject.title}
            </h2>
          </div>
        </ImageMaskReveal>

        {/* Concept, Direction & Tracklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Concept & Creative Direction */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <h3 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-3">
                {t.project.conceptLabel}
              </h3>
              <p className="font-body text-lg leading-[1.7] text-[var(--text-primary)]">
                {pick(upcomingProject.concept)}
              </p>
            </Reveal>

            {/* Expandable Extended Direction Dossier */}
            <AnimatePresence initial={false}>
              {dossierOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-6 pt-6 border-t border-[var(--border-subtle)]">
                    <div>
                      <h4 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                        {t.project.artisticLabel}
                      </h4>
                      <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pick(upcomingProject.artisticDirection)}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                        {t.project.musicalLabel}
                      </h4>
                      <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pick(upcomingProject.musicalDirection)}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                        {t.project.creditsLabel}
                      </h4>
                      <p className="font-mono-meta text-xs leading-relaxed text-[var(--text-primary)]">
                        {pick(upcomingProject.productionCredits)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDossierOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] font-mono-meta text-xs tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>{dossierOpen ? t.project.hideDossierCta : t.project.exploreCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  to="/private-listening"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.16em] transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{t.project.privateCta}</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Numbered Tracklist Table */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="border-t border-[var(--border-subtle)]">
                <div className="grid grid-cols-12 py-3 border-b border-[var(--border-subtle)] font-mono-meta text-[10px] tracking-[0.2em] text-[var(--text-secondary)]">
                  <span className="col-span-2">{t.project.tracklistHeader.no}</span>
                  <span className="col-span-5">{t.project.tracklistHeader.title}</span>
                  <span className="col-span-2">{t.project.tracklistHeader.duration}</span>
                  <span className="col-span-3 text-right">{t.project.tracklistHeader.preview}</span>
                </div>

                {upcomingProject.tracks.map((track) => {
                  const trackId = `7days-${track.number}`;
                  const isCurrent = currentTrack?.id === trackId;
                  const isTrackPlaying = isCurrent && isPlaying;

                  return (
                    <div
                      key={track.number}
                      className="grid grid-cols-12 items-center py-4 border-b border-[var(--border-subtle)] hover:bg-[var(--bg-main)]/50 transition-colors px-1"
                    >
                      <span className="col-span-2 font-mono-meta text-xs text-[var(--accent)] tabular-nums">
                        {track.number}
                      </span>
                      <div className="col-span-5 pr-2">
                        <span className="font-display text-lg font-bold tracking-wide uppercase">
                          {track.title}
                        </span>
                        {track.notes && (
                          <p className="font-mono-meta text-[10px] text-[var(--text-secondary)] mt-0.5">
                            {pick(track.notes)}
                          </p>
                        )}
                      </div>
                      <span className="col-span-2 font-mono-meta text-xs text-[var(--text-secondary)] tabular-nums">
                        {track.duration}
                      </span>
                      <div className="col-span-3 flex justify-end">
                        {track.hasPreview && track.audioUrl ? (
                          <button
                            type="button"
                            onClick={() =>
                              playTrack({
                                id: trackId,
                                number: track.number,
                                title: `7 DAYS — DAY ${track.number} SKETCH`,
                                artist: 'MOUUNIR',
                                duration: '0:10',
                                audioUrl: track.audioUrl,
                                coverUrl: upcomingProject.artworkUrl,
                                releaseTitle: '7 DAYS EP',
                                isPlaceholder: true,
                              })
                            }
                            className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer"
                          >
                            {isTrackPlaying ? (
                              <Pause className="w-3.5 h-3.5 text-[var(--accent)]" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-[var(--accent)]" />
                            )}
                            <span>{t.project.listenSketch}</span>
                          </button>
                        ) : (
                          <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-secondary)]">
                            TBA
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
