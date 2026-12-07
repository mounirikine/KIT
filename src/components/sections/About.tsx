import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { artistAssets, artistProfile } from '../../data/artist';
import { useLanguage } from '../../context/LanguageContext';
import { ImageMaskReveal, Reveal } from '../animations/Reveal';
import { EditorialImage } from '../ui/EditorialImage';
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
    <section
      id="about"
      className="py-24 sm:py-32 lg:py-40 bg-[var(--bg-main)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-6">
            {t.about.sectionNumber}
          </p>
        </Reveal>

        {/* Asymmetric Editorial Composition: 5 cols Portrait / 7 cols Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <ImageMaskReveal>
              <EditorialImage
                src={artistAssets.aboutPortrait.url}
                alt="MOUUNIR — Editorial Monochrome Portrait Placeholder"
                className="aspect-[3/4] w-full border border-[var(--border-subtle)]"
                imgClassName="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                withGrain
              />
            </ImageMaskReveal>
            {artistAssets.aboutPortrait.isPlaceholder && (
              <p className="mt-3 font-mono-meta text-[11px] tracking-[0.1em] text-[var(--text-secondary)]">
                {t.about.portraitNote}
              </p>
            )}
          </div>

          {/* Narrative & Statement Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10 lg:pt-4">
            <Reveal delay={0.1}>
              <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)] text-balance">
                {t.about.headingLine1}
                <br />
                <span>{t.about.headingLine2}</span>
              </h2>
            </Reveal>

            {/* Technical Metadata Grid */}
            <Reveal delay={0.18}>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6 py-6 border-y border-[var(--border-subtle)]">
                {metaFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono-meta text-[10px] tracking-[0.2em] text-[var(--text-secondary)] mb-1">
                      {fact.label}
                    </dt>
                    <dd className="font-body text-sm font-semibold text-[var(--text-primary)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Editorial Biography Copy */}
            <Reveal delay={0.24}>
              <div className="space-y-5 max-w-[65ch]">
                <p className="font-body text-lg sm:text-xl leading-[1.65] text-[var(--text-primary)]">
                  {pick(artistProfile.biographyLead)}
                </p>
                <p className="font-body text-base leading-[1.75] text-[var(--text-secondary)]">
                  {pick(artistProfile.biographyExtended)}
                </p>
              </div>
            </Reveal>

            {/* Prominent Artistic Statement */}
            <Reveal delay={0.3}>
              <div className="pt-8 pb-8 border-t border-b border-[var(--border-subtle)]">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">
                  {pick(artistProfile.artisticStatement.line1)}
                  <br />
                  <span className="font-editorial-serif italic font-normal text-[var(--accent)] normal-case tracking-normal">
                    {pick(artistProfile.artisticStatement.line2)}
                  </span>
                </p>
              </div>
            </Reveal>

            {/* Actions */}
            <Reveal delay={0.36}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => downloadBiographyText(language)}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] font-mono-meta text-xs tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.6} />
                  <span>{t.about.downloadBio}</span>
                </button>
                <Link
                  to="/press-kit"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.16em] transition-colors"
                >
                  <span>{t.about.viewPressKit}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
