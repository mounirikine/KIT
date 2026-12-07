import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { artistAssets } from '../../data/artist';
import { useLanguage } from '../../context/LanguageContext';

const cinematicEase: [number, number, number, number] = [0.76, 0, 0.24, 1];
const waveform = [12, 22, 36, 18, 46, 30, 58, 38, 22, 48, 64, 34, 52, 24, 42, 18, 30, 12];

export function RouteLoader() {
  const { language } = useLanguage();
  return (
    <div role="status" className="min-h-[70svh] flex flex-col items-center justify-center gap-5 bg-[var(--bg-main)] text-[var(--text-primary)]">
      <span className="font-display text-4xl font-extrabold tracking-[0.08em] border-b-2 border-[var(--accent)] pb-2">MOUUNIR</span>
      <span className="h-px w-16 bg-[var(--accent)] motion-safe:animate-pulse" aria-hidden="true" />
      <span className="sr-only">{language === 'fr' ? 'Chargement de la page' : 'Loading page'}</span>
    </div>
  );
}

export function AppIntro({ loadPage, preloadHero, onReady, onComplete }: {
  loadPage: () => Promise<unknown>;
  preloadHero: boolean;
  onReady: () => void;
  onComplete: () => void;
}) {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const delay = (ms: number) => new Promise<void>((resolve) => timers.push(setTimeout(resolve, ms)));
    const hero = new Image();
    const heroReady = preloadHero ? new Promise<void>((resolve) => {
      hero.onload = () => resolve();
      hero.onerror = () => resolve();
      hero.src = artistAssets.heroCampaign.desktopUrl;
      if (hero.complete) resolve();
    }) : Promise.resolve();

    const assetsReady = Promise.allSettled([loadPage(), heroReady, document.fonts.ready]);
    // Never hold the page indefinitely for a slow image or external font.
    Promise.all([Promise.race([assetsReady, delay(4000)]), delay(reducedMotion ? 0 : 1400)]).then(() => {
      if (!active) return;
      onReady();
      setReady(true);
    });

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      active = false;
      timers.forEach(clearTimeout);
      hero.onload = null;
      hero.onerror = null;
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [loadPage, preloadHero, onReady, reducedMotion]);

  const enter = () => {
    onReady();
    setReady(true);
  };

  return (
    <motion.div
      initial={false}
      animate={reducedMotion ? { opacity: ready ? 0 : 1 } : { clipPath: ready ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: reducedMotion ? 0.15 : 0.85, ease: cinematicEase }}
      onAnimationComplete={() => { if (ready) onComplete(); }}
      className="fixed inset-0 z-[100] bg-[var(--bg-main)] text-[var(--text-primary)] flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-7 sm:py-10 overflow-hidden"
    >
      <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-4 font-mono-meta text-[10px] sm:text-[11px] tracking-[0.16em]">
        <span className="inline-block border-b-2 border-[var(--accent)] pb-1">MOUUNIR</span>
        <span className="text-[var(--text-secondary)]">AGADIR · {isFr ? 'MAROC' : 'MOROCCO'}</span>
      </div>

      <div className="relative flex flex-col items-center text-center py-8">
        <div className="flex items-center justify-center gap-1.5 h-20 mb-6 sm:mb-9" aria-hidden="true">
          {waveform.map((height, index) => (
            <motion.span key={index} className="block w-[3px] sm:w-1 rounded-full bg-[var(--accent)]" style={{ height }}
              animate={reducedMotion ? undefined : { scaleY: [0.35, 1, 0.5, 0.85, 0.35] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.055, ease: 'easeInOut' }} />
          ))}
        </div>
        <div aria-label="MOUUNIR" className="relative flex overflow-hidden pb-3 sm:pb-5 font-display font-extrabold leading-[1.05] tracking-[0.015em] text-[clamp(3.5rem,17vw,14rem)]">
          {'MOUUNIR'.split('').map((letter, index) => (
            <motion.span key={index} aria-hidden="true" initial={reducedMotion ? false : { y: '110%', rotate: 5 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.8, delay: 0.15 + index * 0.055, ease: cinematicEase }} className="inline-block">{letter}</motion.span>
          ))}
          <motion.span aria-hidden="true" initial={reducedMotion ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: reducedMotion ? 0 : 0.65, duration: 0.5, ease: cinematicEase }} className="absolute bottom-0 left-0 right-0 h-[3px] sm:h-1 bg-[var(--accent)] origin-left" />
        </div>
        <motion.p initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.5 }} className="font-mono-meta text-[9px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-[var(--text-secondary)] mt-5">SOUND. IDENTITY. VISION.</motion.p>
      </div>

      <div className="relative">
        <div className="h-px bg-[var(--border-subtle)] overflow-hidden mb-5" aria-hidden="true">
          <motion.div className="h-full w-full bg-[var(--accent)] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: ready ? 1 : 0.8 }} transition={{ duration: ready ? 0.2 : 1.35, ease: 'easeOut' }} />
        </div>
        <div className="flex items-center justify-between gap-4 font-mono-meta text-[10px] sm:text-[11px] tracking-[0.14em]">
          <p role="status" className="text-[var(--text-secondary)]">{ready ? (isFr ? 'BIENVENUE DANS MON UNIVERS' : 'WELCOME TO MY UNIVERSE') : (isFr ? 'LA MUSIQUE PREND FORME' : 'THE SOUND IS TAKING SHAPE')}</p>
          <button type="button" onClick={enter} disabled={ready} className="inline-flex items-center gap-2 py-2 shrink-0 hover:text-[var(--accent)] transition-colors cursor-pointer disabled:opacity-50">{isFr ? 'ENTRER' : 'ENTER'}<ArrowUpRight size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </motion.div>
  );
}
