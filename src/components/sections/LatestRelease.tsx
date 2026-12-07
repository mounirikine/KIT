import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Volume2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { latestRelease } from '../../data/latestRelease';

interface YouTubePlayer {
  playVideo(): void;
  pauseVideo(): void;
  unMute(): void;
  setVolume(volume: number): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
}

interface YouTubeAPI {
  Player: new (element: HTMLElement, options: {
    videoId: string;
    width: string;
    height: string;
    playerVars: Record<string, string | number>;
    events: {
      onReady(event: { target: YouTubePlayer }): void;
      onStateChange(event: { target: YouTubePlayer; data: number }): void;
      onAutoplayBlocked(): void;
    };
  }) => YouTubePlayer;
}

const youtubeWindow = () => window as Window & {
  YT?: YouTubeAPI;
  onYouTubeIframeAPIReady?: () => void;
};

let apiPromise: Promise<YouTubeAPI> | undefined;
function loadYouTubeAPI() {
  const youtube = youtubeWindow();
  if (youtube.YT?.Player) return Promise.resolve(youtube.YT);
  if (!apiPromise) {
    apiPromise = new Promise<YouTubeAPI>((resolve, reject) => {
      const previousCallback = youtube.onYouTubeIframeAPIReady;
      youtube.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        if (youtube.YT) resolve(youtube.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        apiPromise = undefined;
        script.remove();
        reject(new Error('YouTube could not load'));
      };
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

export function LatestRelease() {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const frameRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const playWithSoundRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const mount = mountRef.current;
    if (!frame || !mount) return;
    let disposed = false;
    let visible = false;
    let ready = false;
    let player: YouTubePlayer | undefined;

    const shouldPlay = () => visible && document.visibilityState === 'visible';
    const syncPlayback = () => {
      if (!ready || !player) return;
      if (shouldPlay()) player.playVideo();
      else player.pauseVideo();
    };
    playWithSoundRef.current = () => {
      if (!ready || !player || !shouldPlay()) return;
      player.unMute();
      player.setVolume(70);
      player.playVideo();
    };

    const observer = new IntersectionObserver(([entry]) => {
      // Observe the video itself: a heading entering view must not start playback.
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      syncPlayback();
    }, { threshold: [0, 0.4] });
    observer.observe(frame);
    document.addEventListener('visibilitychange', syncPlayback);

    loadYouTubeAPI().then((api) => {
      if (disposed) return;
      // YouTube owns this child; React retains ownership of the mount container.
      const target = document.createElement('div');
      mount.appendChild(target);
      player = new api.Player(target, {
        videoId: latestRelease.youtubeVideoId,
        width: '100%',
        height: '100%',
        playerVars: { autoplay: 0, playsinline: 1, controls: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: ({ target: video }) => {
            if (disposed) return;
            player = video;
            const iframe = video.getIframe();
            iframe.title = `${latestRelease.artist} - ${latestRelease.title}`;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allowFullscreen = true;
            video.unMute();
            video.setVolume(70);
            ready = true;
            syncPlayback();
          },
          onStateChange: ({ target: video, data }) => {
            if (disposed) return;
            if (data === 1) setAutoplayBlocked(false);
            // Also catch delayed playback after a quick scroll or a tab switch.
            if (data === 1 && !shouldPlay()) video.pauseVideo();
          },
          onAutoplayBlocked: () => {
            if (!disposed && shouldPlay()) setAutoplayBlocked(true);
          },
        },
      });
    }).catch(() => {
      if (!disposed) setFailed(true);
    });

    return () => {
      disposed = true;
      playWithSoundRef.current = null;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      player?.destroy();
      mount.replaceChildren();
    };
  }, []);

  return (
    <section id="latest-release" aria-labelledby="latest-release-title" className="py-20 sm:py-28 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-wrap justify-between items-end gap-6 mb-8 sm:mb-10">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">{isFr ? 'DERNIÈRE SORTIE' : 'LATEST RELEASE'}</p>
              <h2 id="latest-release-title" className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[clamp(3.5rem,8vw,7rem)]">{latestRelease.title}<span className="text-[var(--accent)]">.</span></h2>
            </div>
            <a href={latestRelease.youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-2">
              {isFr ? 'VOIR SUR YOUTUBE' : 'WATCH ON YOUTUBE'}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <div ref={frameRef} className="relative aspect-video min-h-[200px] w-full bg-black text-[#F4F1EB] border border-[var(--border-subtle)] shadow-[0_24px_80px_-28px_rgba(201,35,53,0.25)]">
          <div ref={mountRef} className="absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0" />
          {failed && <div className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono-meta text-sm">{isFr ? 'Regardez FORSA sur YouTube via le lien ci-dessus.' : 'Watch FORSA on YouTube using the link above.'}</div>}
        </div>
        <div className="flex flex-wrap justify-between gap-3 mt-5 font-mono-meta text-[10px] sm:text-[11px] tracking-[0.12em] text-[var(--text-secondary)]">
          <span>{latestRelease.artist} — {latestRelease.title}</span>
          <span>{isFr ? 'LECTURE AUTOMATIQUE AVEC SON À L’ÉCRAN' : 'AUTOPLAYS WITH SOUND WHILE IN VIEW'}</span>
        </div>
        {autoplayBlocked && !failed && (
          <div className="mt-5 flex flex-wrap items-center gap-4" role="status">
            <button type="button" onClick={() => playWithSoundRef.current?.()} className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-white font-mono-meta text-xs tracking-[0.12em] hover:opacity-90 transition-opacity cursor-pointer">
              <Volume2 size={17} aria-hidden="true" />
              {isFr ? 'LIRE AVEC LE SON' : 'PLAY WITH SOUND'}
            </button>
            <p className="font-body text-sm text-[var(--text-secondary)]">{isFr ? 'Votre navigateur demande un clic pour activer le son.' : 'Your browser needs a click to enable sound.'}</p>
          </div>
        )}
        <div className="mt-10 sm:mt-12 pt-7 border-t border-[var(--border-subtle)]" aria-labelledby="song-credits-title">
          <h3 id="song-credits-title" className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-6">{isFr ? 'Crédits du morceau' : 'Song Credits'}</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {latestRelease.credits.map(({ role, name }) => (
              <div key={role.en}>
                <dt className="font-mono-meta text-[10px] sm:text-[11px] tracking-[0.1em] text-[var(--text-secondary)] mb-2">{role[language]}</dt>
                <dd className="font-body text-sm sm:text-base font-semibold text-[var(--text-primary)]">{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
