import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX, X } from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatAudioTime } from '../../utils/formatters';

export function MusicPlayerBar() {
  const {
    currentTrack,
    playlist,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlayPause,
    playNext,
    playPrevious,
    seek,
    setVolume,
    toggleMute,
    closePlayer,
  } = useAudioPlayer();
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.aside
          aria-label="Audio Player"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] text-[var(--text-primary)] shadow-2xl no-print"
        >
          {/* Interactive Progress Scrub Bar */}
          <div
            className="relative h-1.5 w-full bg-[var(--bg-secondary)] cursor-pointer group"
            onClick={(e) => {
              if (!duration) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              seek(pct * duration);
            }}
            role="slider"
            aria-label="Audio progress"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration || 0)}
            aria-valuenow={Math.round(currentTime)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') seek(Math.min(duration, currentTime + 2));
              if (e.key === 'ArrowLeft') seek(Math.max(0, currentTime - 2));
            }}
          >
            <div
              className="h-full bg-[var(--accent)] transition-all duration-100"
              style={{ width: `${progressRatio * 100}%` }}
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-4">
            {/* Track Info & Cover */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                referrerPolicy="no-referrer"
                className="w-11 h-11 sm:w-12 sm:h-12 object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    {isPlaying ? t.player.playing : t.player.paused}
                  </span>
                  <span className="hidden sm:inline font-mono-meta text-[10px] text-[var(--text-secondary)]">
                    · {currentTrack.releaseTitle}
                  </span>
                </div>
                <p className="font-display text-lg sm:text-xl font-bold tracking-wide uppercase truncate">
                  {currentTrack.title}
                </p>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={playPrevious}
                disabled={playlist.length <= 1}
                aria-label={t.player.previous}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer transition-colors"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? t.player.pause : t.player.play}
                className="w-10 h-10 flex items-center justify-center bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={playNext}
                disabled={playlist.length <= 1}
                aria-label={t.player.next}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer transition-colors"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Waveform, Time, Volume & Close */}
            <div className="flex items-center gap-4 shrink-0">
              {/* Minimalist Animated Waveform Bars */}
              <div className="hidden md:flex items-end gap-[3px] h-5 w-16" aria-hidden="true">
                {[0.55, 0.9, 0.45, 0.8, 0.65, 1, 0.5, 0.75].map((h, i) => (
                  <span
                    key={i}
                    className={`w-[3px] bg-[var(--accent)] transition-all duration-200 ${
                      isPlaying ? 'animate-pulse' : 'opacity-40'
                    }`}
                    style={{
                      height: `${Math.round((isPlaying ? h : 0.25) * 100)}%`,
                      animationDelay: `${i * 90}ms`,
                    }}
                  />
                ))}
              </div>

              <span className="hidden sm:inline font-mono-meta text-xs text-[var(--text-secondary)] tabular-nums">
                {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
              </span>

              <div className="hidden lg:flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? t.player.unmute : t.player.mute}
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label="Volume"
                  className="w-20 accent-[var(--accent)] cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={closePlayer}
                aria-label={t.player.close}
                className="p-2 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
