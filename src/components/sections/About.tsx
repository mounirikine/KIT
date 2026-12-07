import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { artistAssets, artistProfile } from '../../data/artist';
import { artistBiography } from '../../data/artistBiography';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { downloadBiographyText } from '../../utils/downloads';

export function About() {
  const { language, t, pick } = useLanguage();
  const metaFacts = [
    { label: t.about.metaLabels.artist, value: artistProfile.name },
    { label: t.about.metaLabels.origin, value: pick(artistProfile.city) },
    { label: t.about.metaLabels.genre, value: pick(artistProfile.genre) },
    { label: t.about.metaLabels.status, value: pick(artistProfile.status) },
  ];

  return (
    <section id="about" aria-labelledby="artist-title" className="py-24 sm:py-32 lg:py-40 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-8">{t.about.sectionNumber}</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <ImageMaskReveal className="lg:col-span-5">
            <img src={artistAssets.aboutPortrait.url} alt="MOUUNIR wearing sunglasses against a blue-lit background" loading="lazy" className="aspect-[3/4] object-cover object-center w-full border border-[var(--border-subtle)]" />
          </ImageMaskReveal>
          <div className="lg:col-span-7 space-y-7 lg:pt-2">
            <Reveal delay={0.1}>
              <p className="font-body font-semibold mb-2">{artistBiography.name}</p>
              <p className="font-mono-meta text-[10px] sm:text-[11px] leading-relaxed tracking-[0.12em] text-[var(--text-secondary)] mb-6">{pick(artistBiography.subtitle)}</p>
              <h2 id="artist-title" className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">{t.about.headingLine1}<br />{t.about.headingLine2}</h2>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-5 py-6 border-y border-[var(--border-subtle)]">
                {metaFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-secondary)] mb-1">{fact.label}</dt>
                    <dd className="font-body text-sm font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-5 max-w-[65ch]">
                {artistBiography.intro.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'font-body text-lg sm:text-xl leading-[1.7]' : 'font-body text-base leading-[1.8] text-[var(--text-secondary)]'}>{pick(paragraph)}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 xl:gap-x-20 gap-y-10 sm:gap-y-14 mt-14 sm:mt-20">
          {artistBiography.sections.map((section) => (
            <Reveal key={section.id}>
              <article aria-labelledby={`artist-${section.id}`} className="border-t border-[var(--border-subtle)] pt-6 sm:pt-8">
                <h3 id={`artist-${section.id}`} className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide mb-5">{pick(section.title)}</h3>
                <div className="space-y-4 max-w-[65ch]">
                  {section.paragraphs.map((paragraph, index) => <p key={index} className="font-body text-base leading-[1.8] text-[var(--text-secondary)]">{pick(paragraph)}</p>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 sm:mt-20 py-8 sm:py-10 border-y border-[var(--border-subtle)]">
            <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight">{pick(artistBiography.statement)}<br /><span className="font-editorial-serif italic font-normal text-[var(--accent)]">{pick(artistBiography.statementLine2)}</span></p>
            <p className="font-body text-base leading-relaxed text-[var(--text-secondary)] mt-5">{pick(artistBiography.closing)}</p>
            <p className="font-body text-sm font-semibold mt-3">{pick(artistBiography.attribution)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button type="button" onClick={() => downloadBiographyText(language)} className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-white font-mono-meta text-xs tracking-[0.16em] transition-colors cursor-pointer"><Download className="w-4 h-4 shrink-0" strokeWidth={1.6} /><span>{t.about.downloadBio}</span></button>
            <Link to="/press-kit" className="inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.16em] transition-colors"><span>{t.about.viewPressKit}</span><ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.6} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
