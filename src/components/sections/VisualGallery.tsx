import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Download, Play, X } from 'lucide-react';
import { galleryItems } from '../../data/gallery';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';
import type { GalleryItem } from '../../types';

export function VisualGallery() {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [videoModalItem, setVideoModalItem] = useState<GalleryItem | null>(null);

  const selectedItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
        setVideoModalItem(null);
      }
      if (selectedIndex !== null) {
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <section
      id="visuals"
      className="py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14">
          <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
            {t.visuals.sectionNumber}
          </p>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
            {t.visuals.headingLine1}
            <br />
            {t.visuals.headingLine2}
          </h2>
        </Reveal>

        {/* Asymmetric Masonry Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {galleryItems.map((item, idx) => (
            <div key={item.id} className={`${item.aspectClass} flex flex-col`}>
              <ImageMaskReveal delay={(idx % 3) * 0.08} className="flex-1 flex flex-col">
                <div className="group relative flex-1 overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <button
                    type="button"
                    onClick={() =>
                      item.type === 'video' ? setVideoModalItem(item) : setSelectedIndex(idx)
                    }
                    className="w-full h-full block text-left cursor-pointer"
                    aria-label={pick(item.title)}
                  >
                    <EditorialImage
                      src={item.imageUrl}
                      alt={pick(item.title)}
                      className="w-full h-full"
                      imgClassName={`object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      withGrain
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                      aria-hidden="true"
                    />

                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-16 h-16 flex items-center justify-center bg-[#C92335] text-[#F4F1EB] transition-transform duration-300 group-hover:scale-110">
                          <Play className="w-6 h-6 ml-0.5" />
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-[#F4F1EB]">
                      <div>
                        <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#C92335] uppercase">
                          {item.category} · {item.year}
                        </span>
                        <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide mt-0.5">
                          {pick(item.title)}
                        </p>
                      </div>
                      {item.videoDuration && (
                        <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[#F4F1EB]/80 shrink-0">
                          {item.videoDuration}
                        </span>
                      )}
                    </div>
                  </button>
                </div>

                {/* Below-frame metadata & press download */}
                <div className="pt-2.5 flex items-center justify-between gap-4">
                  <p className="font-mono-meta text-[11px] text-[var(--text-secondary)] truncate">
                    {pick(item.caption)}
                  </p>
                  {item.downloadablePressPhoto && (
                    <a
                      href={item.imageUrl}
                      download={`MOUUNIR-${item.id}.jpg`}
                      className="inline-flex items-center gap-1 font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3 h-3" />
                      <span className="hidden sm:inline">{t.visuals.downloadPhoto}</span>
                    </a>
                  )}
                </div>
              </ImageMaskReveal>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Keyboard-Accessible Photo Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={pick(selectedItem.title)}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#090909]/96 text-[#F4F1EB] flex flex-col justify-between p-5 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="font-mono-meta text-xs tracking-[0.18em] text-[#969696]">
                <span>
                  0{(selectedIndex ?? 0) + 1} / 0{galleryItems.length}
                </span>
                <span className="mx-3">·</span>
                <span className="text-[#F4F1EB] uppercase">{pick(selectedItem.title)}</span>
              </div>
              <div className="flex items-center gap-3">
                {selectedItem.downloadablePressPhoto && (
                  <a
                    href={selectedItem.imageUrl}
                    download={`MOUUNIR-${selectedItem.id}.jpg`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-white/25 hover:border-[#C92335] font-mono-meta text-[11px] tracking-[0.14em]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.visuals.downloadPhoto}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t.visuals.lightboxClose}
                  className="p-2 border border-white/25 hover:border-[#C92335] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <img
                src={selectedItem.imageUrl}
                alt={pick(selectedItem.title)}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-full object-contain border border-white/10"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/15">
              <p className="font-body text-sm text-[#969696] max-w-2xl">
                {pick(selectedItem.caption)}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t.visuals.lightboxPrev}
                  className="p-2.5 border border-white/25 hover:border-[#C92335] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t.visuals.lightboxNext}
                  className="p-2.5 border border-white/25 hover:border-[#C92335] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Music Video Modal */}
      <AnimatePresence>
        {videoModalItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={pick(videoModalItem.title)}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#090909]/96 text-[#F4F1EB] flex items-center justify-center p-5 sm:p-8"
          >
            <div className="w-full max-w-4xl border border-white/20 bg-[#111111]">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
                <div>
                  <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#C92335]">
                    {t.visuals.watchVideo}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                    {pick(videoModalItem.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setVideoModalItem(null)}
                  aria-label={t.visuals.lightboxClose}
                  className="p-2 border border-white/25 hover:border-[#C92335] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-video w-full bg-[#090909] flex items-center justify-center relative">
                {videoModalItem.youtubeId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoModalItem.youtubeId}?autoplay=1`}
                    title={pick(videoModalItem.title)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center p-8 text-center">
                    <img
                      src={videoModalItem.imageUrl}
                      alt={pick(videoModalItem.title)}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                    />
                    <div className="relative z-10 max-w-md space-y-3">
                      <span className="font-mono-meta text-xs tracking-[0.2em] text-[#C92335]">
                        {videoModalItem.videoDuration}
                      </span>
                      <h4 className="font-display text-3xl font-bold uppercase">
                        {t.visuals.videoPendingTitle}
                      </h4>
                      <p className="font-body text-sm text-[#969696] leading-relaxed">
                        {t.visuals.videoPendingDesc}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
