import { useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { spotifyWrappedScreens, spotifyWrappedYear } from '../../data/spotifyWrapped';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { SpotifyLogo } from '../ui/SocialBrandIcons';

export function SpotifyWrapped() {
  const { language, pick } = useLanguage();
  const isFr = language === 'fr';
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const activeScreen = spotifyWrappedScreens[selected];
  const imageUrl = (image: string) => `${import.meta.env.BASE_URL}${image}`;

  return (
    <section id="universe" aria-labelledby="spotify-wrapped-title" className="relative py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]">
      <span id="spotify-wrapper" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">03 · SPOTIFY WRAPPED {spotifyWrappedYear}</p>
              <h2 id="spotify-wrapped-title" className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">SPOTIFY WRAPPED<br /><span className="text-[var(--accent)]">{spotifyWrappedYear}.</span></h2>
            </div>
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5 mb-3 font-mono-meta text-xs tracking-[0.12em]"><SpotifyLogo />MOUUNIR · SPOTIFY FOR ARTISTS</div>
              <p className="font-body text-sm leading-relaxed text-[var(--text-secondary)]">{isFr ? 'Une année de musique, de rencontres et d’écoute. Découvrez les moments forts en six images.' : 'A year of music, connection, and listening. Explore the highlights in six screens.'}</p>
              <p className="mt-3 font-mono-meta text-[10px] tracking-[0.12em] text-[var(--text-secondary)]">{isFr ? 'CLIQUEZ SUR UNE IMAGE POUR L’AGRANDIR' : 'SELECT A SCREEN TO VIEW FULL SIZE'}</p>
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {spotifyWrappedScreens.map((screen, index) => (
            <Reveal key={screen.id}>
              <figure className="h-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] shadow-sm">
                <button type="button" aria-label={`${isFr ? 'Agrandir' : 'Enlarge'} ${pick(screen.caption)}`} onClick={() => { setSelected(index); dialogRef.current?.showModal(); }} className="group relative block w-full cursor-zoom-in bg-[#191919]">
                  <img src={imageUrl(screen.image)} alt={`MOUUNIR — Spotify Wrapped ${spotifyWrappedYear}, ${isFr ? 'écran' : 'screen'} ${index + 1}`} loading="lazy" decoding="async" width={1080} height={1920} className="block w-full h-auto aspect-[9/16] object-contain" />
                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" aria-hidden="true"><Expand size={16} /></span>
                </button>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <dialog ref={dialogRef} aria-label={isFr ? 'Aperçu Spotify Wrapped' : 'Spotify Wrapped preview'} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} className="fixed inset-0 m-auto max-h-[95svh] max-w-[95vw] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-primary)] p-3 sm:p-4 backdrop:bg-black/85">
        <div className="flex items-center justify-end pb-3">
          <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label={isFr ? 'Fermer' : 'Close'} className="p-2 cursor-pointer hover:text-[var(--accent)]"><X size={20} /></button>
        </div>
        <img src={imageUrl(activeScreen.image)} alt={`MOUUNIR — ${pick(activeScreen.caption)}`} className="block mx-auto max-h-[72svh] max-w-full w-auto object-contain" />
      </dialog>
    </section>
  );
}
