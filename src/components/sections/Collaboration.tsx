import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { artistProfile } from '../../data/artist';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';

interface CollaborationProps {
  onSelectCategory?: (category: string) => void;
}

export function Collaboration({ onSelectCategory }: CollaborationProps) {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(artistProfile.collaborations[0].id);

  const activeItem =
    artistProfile.collaborations.find((item) => item.id === activeId) ||
    artistProfile.collaborations[0];

  const handleWorkTogether = (category?: string) => {
    if (category && onSelectCategory) {
      onSelectCategory(category);
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="collaboration"
      className="py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
                {t.collaboration.sectionNumber}
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
                {t.collaboration.headingLine1}
                <br />
                {t.collaboration.headingLine2}
                <br />
                <span className="text-[var(--accent)]">{t.collaboration.headingLine3}</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.12}>
              <p className="font-body text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {t.collaboration.statement}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <button
                type="button"
                onClick={() => handleWorkTogether()}
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] font-mono-meta text-xs tracking-[0.18em] transition-colors cursor-pointer"
              >
                <span>{t.collaboration.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
        </div>

        {/* Numbered Editorial List + Desktop Contextual Visual Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 border-t border-[var(--border-subtle)]">
            {artistProfile.collaborations.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <div
                  key={item.id}
                  className="border-b border-[var(--border-subtle)]"
                  onMouseEnter={() => setActiveId(item.id)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={isSelected}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono-meta text-xs tracking-[0.2em] tabular-nums transition-colors ${
                          isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight transition-colors ${
                          isSelected
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-primary)]/75 group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {pick(item.title)}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[var(--accent)] rotate-45'
                          : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-9 sm:pl-11 pr-4 space-y-3">
                          <p className="font-mono-meta text-[11px] tracking-[0.16em] text-[var(--accent)]">
                            {pick(item.focusArea)}
                          </p>
                          <p className="font-body text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
                            {pick(item.description)}
                          </p>
                          <button
                            type="button"
                            onClick={() => handleWorkTogether(item.inquiryCategory)}
                            className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent)] pt-1 cursor-pointer"
                          >
                            <span>{t.collaboration.inquireCategory}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Dynamic Sticky Editorial Image */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-secondary)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <EditorialImage
                    src={activeItem.imageUrl}
                    alt={pick(activeItem.title)}
                    className="w-full h-full"
                    imgClassName="object-cover"
                    withGrain
                  />
                </motion.div>
              </AnimatePresence>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 text-[#F4F1EB]">
                <span className="font-mono-meta text-[11px] tracking-[0.2em] text-[#C92335]">
                  {activeItem.number} · {pick(activeItem.focusArea)}
                </span>
                <p className="font-display text-3xl font-bold uppercase tracking-tight mt-1">
                  {pick(activeItem.title)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
