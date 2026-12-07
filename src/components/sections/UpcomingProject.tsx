import { upcomingProject } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';

export function UpcomingProject() {
  const { t, pick, language } = useLanguage();
  const isFr = language === 'fr';
  const releaseDate = upcomingProject.expectedRelease === 'TBA' || !upcomingProject.expectedRelease
    ? (isFr ? 'Date à annoncer' : 'To be announced')
    : upcomingProject.expectedRelease;

  return (
    <section id="upcoming-project" aria-labelledby="upcoming-project-title" className="py-24 sm:py-32 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-8 sm:mb-12">{t.project.sectionNumber}</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center">
          <ImageMaskReveal>
            <div className="overflow-hidden border border-[var(--border-subtle)] bg-[#E9E6DF]">
              <img
                src={upcomingProject.artworkUrl}
                alt={isFr ? 'Visuel de l’EP 7Days de MOUUNIR : typographie noire et formes d’ondes sur fond ivoire' : 'MOUUNIR’s 7Days EP artwork: black lettering and audio waveforms on textured ivory'}
                width={1254}
                height={1254}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto aspect-square object-contain"
              />
            </div>
          </ImageMaskReveal>
          <div>
            <Reveal delay={0.1}>
              <p className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-4">MOUUNIR · {pick(upcomingProject.subtitle)}</p>
              <h2 id="upcoming-project-title" className="font-display font-extrabold tracking-[-0.02em] leading-[0.9] text-[clamp(4.5rem,10vw,9rem)] mb-7">{upcomingProject.title}<span className="text-[var(--accent)]">.</span></h2>
              <p className="font-body text-lg sm:text-xl leading-[1.7] text-[var(--text-primary)]">{pick(upcomingProject.concept)}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-7">
                <h3 className="font-mono-meta text-[10px] tracking-[0.2em] text-[var(--accent)] mb-3">{t.project.artisticLabel}</h3>
                <p className="font-body text-sm sm:text-base leading-[1.8] text-[var(--text-secondary)]">{pick(upcomingProject.artisticDirection)}</p>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-9 pt-6 border-t border-[var(--border-subtle)]">
                <div>
                  <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)] mb-2">FORMAT</dt>
                  <dd className="font-body font-semibold text-sm">EP</dd>
                </div>
                <div>
                  <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)] mb-2">{isFr ? 'DATE DE SORTIE' : 'RELEASE DATE'}</dt>
                  <dd className="font-body font-semibold text-sm text-[var(--accent)]">{releaseDate}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
