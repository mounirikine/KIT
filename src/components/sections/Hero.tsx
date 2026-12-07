import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { artistAssets } from '../../data/artist';
import { siteConfig } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { SocialBrandIcon } from '../ui/SocialBrandIcons';

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 0.96]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.15]);

  const scrollToMusic = () => {
    const el = document.getElementById('music');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const letters = 'MOUUNIR'.split('');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1120px] overflow-hidden bg-[#090909] text-[#F4F1EB] select-none"
    >
      {/* Full-bleed Campaign Photography with Entrance Mask + Parallax */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(4% 0% 4% 0%)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.15, ease: EASE_CINEMATIC }}
        style={prefersReduced ? undefined : { scale: bgScale, y: bgY }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <motion.img
          src={artistAssets.heroCampaign.desktopUrl}
          alt="MOUUNIR wearing sunglasses under blue lighting"
          width={900}
          height={1600}
          loading="eager"
          fetchPriority="high"
          initial={prefersReduced ? undefined : { scale: 1.07 }}
          animate={prefersReduced ? undefined : { scale: 1 }}
          transition={{ duration: 7, ease: 'easeOut' }}
          className="w-full h-full object-cover object-[65%_43%] md:object-[50%_43%]"
        />
      </motion.div>

      {/* Measured Gradient Scrim for 4.5:1+ Text Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/38 to-[#090909]/55 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#090909]/82 via-[#090909]/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      {/* Subtle 35mm Analog Film Grain */}
      <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />

      {/* Hero Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-7 sm:pb-10 flex flex-col justify-between"
      >
        {/* Top-left subtle placeholder notice */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_CINEMATIC }}
          className="flex items-center justify-between gap-4 pt-2"
        >
          <span className="font-mono-meta text-[11px] tracking-[0.22em] text-[#F4F1EB]/70">
            {artistAssets.heroCampaign.isPlaceholder
              ? pick(artistAssets.heroCampaign.caption).toUpperCase()
              : ''}
          </span>
        </motion.div>

        {/* Lower-left Cinematic Typographic Composition */}
        <div className="my-auto pt-12 sm:pt-20 max-w-4xl">
          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: EASE_CINEMATIC }}
            className="font-mono-meta text-[11px] sm:text-xs tracking-[0.26em] text-[#F4F1EB]/85 mb-3"
          >
            {t.hero.kicker}
          </motion.p>

          <h1 className="font-display font-extrabold uppercase tracking-[0.02em] leading-[0.86] text-[clamp(4.5rem,14vw,11.5rem)] text-[#F4F1EB] flex overflow-hidden">
            {letters.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                initial={prefersReduced ? undefined : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.36 + index * 0.045,
                  ease: EASE_CINEMATIC,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: EASE_CINEMATIC }}
            className="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="font-mono-meta text-xs sm:text-sm tracking-[0.2em] text-[#F4F1EB]/80">
              {t.hero.subtitle}
            </span>
            <span className="text-[#C92335] font-mono-meta text-xs" aria-hidden="true">
              /
            </span>
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.12em] text-[#F4F1EB]">
              {t.hero.statement}
            </span>
          </motion.div>

          {/* Primary & Secondary Actions */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.84, ease: EASE_CINEMATIC }}
            className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToMusic}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C92335] text-[#F4F1EB] font-mono-meta text-xs tracking-[0.18em] hover:bg-[#F4F1EB] hover:text-[#090909] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>{t.hero.listenCta}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <Link
              to="/press-kit"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#F4F1EB]/45 text-[#F4F1EB] font-mono-meta text-xs tracking-[0.18em] hover:border-[#F4F1EB] hover:bg-[#F4F1EB]/10 transition-colors duration-200 whitespace-nowrap"
            >
              <span>{t.hero.epkCta}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </motion.div>
        </div>

        {/* Bottom Metadata Row */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.0, ease: EASE_CINEMATIC }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-white/15"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono-meta text-[11px] tracking-[0.2em] text-[#F4F1EB]/80">
              {t.hero.bottomMeta}
            </span>
            <div className="flex items-center gap-3">
              {siteConfig.socials.map((soc) =>
                soc.url ? (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="group relative w-9 h-9 rounded-full flex items-center justify-center border border-white/25 bg-black/50 backdrop-blur-sm hover:border-white/75 hover:scale-110 transition-all duration-200"
                  >
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#F4F1EB] text-[#090909] font-mono-meta text-[10px] tracking-[0.12em] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                    >
                      {soc.label}
                    </span>
                    <SocialBrandIcon id={soc.id} className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    key={soc.id}
                    href={soc.id === 'spotify' ? '#spotify-wrapper' : '#contact'}
                    aria-label={soc.label}
                    className="group relative w-9 h-9 rounded-full flex items-center justify-center border border-white/25 bg-black/50 backdrop-blur-sm hover:border-white/75 hover:scale-110 transition-all duration-200"
                  >
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#F4F1EB] text-[#090909] font-mono-meta text-[10px] tracking-[0.12em] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                    >
                      {soc.label}
                    </span>
                    <SocialBrandIcon id={soc.id} className="w-4 h-4" />
                  </a>
                )
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToAbout}
            className="inline-flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.2em] text-[#F4F1EB]/80 hover:text-[#F4F1EB] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{t.hero.scrollExplore}</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#C92335]" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
