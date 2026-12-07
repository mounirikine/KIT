import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, Printer } from 'lucide-react';
import { artistAssets, artistProfile } from '../data/artist';
import { discographyReleases } from '../data/discography';
import { upcomingProject } from '../data/projects';
import { galleryItems } from '../data/gallery';
import { statisticsConfig } from '../data/statistics';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { downloadBiographyText, downloadWordmarkSvg } from '../utils/downloads';
import { formatCompactNumber } from '../utils/formatters';
import { EditorialImage } from '../components/ui/EditorialImage';

export default function PressKit() {
  const { language, t, pick } = useLanguage();
  const pressPhotos = galleryItems.filter((item) => item.downloadablePressPhoto);

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] pt-24 sm:pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Utility Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-[var(--border-subtle)]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.pressKit.backHome}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadBiographyText(language)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[11px] tracking-[0.14em] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.pressKit.downloadBio}</span>
            </button>

            <button
              type="button"
              onClick={downloadWordmarkSvg}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[11px] tracking-[0.14em] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.pressKit.downloadLogo}</span>
            </button>

            {siteConfig.epk.staticPdfUrl && (
              <a
                href={siteConfig.epk.staticPdfUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[11px] tracking-[0.14em]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.pressKit.downloadPdf}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] font-mono-meta text-[11px] tracking-[0.14em] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.pressKit.printSavePdf}</span>
            </button>
          </div>
        </div>

        {/* Cover Editorial Header */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[var(--border-subtle)] print-avoid-break">
          <div className="md:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.24em] text-[var(--accent)] mb-3">
                {t.pressKit.epkLabel} · {new Date().getFullYear()}
              </p>
              <h1 className="font-display font-extrabold uppercase tracking-[0.02em] leading-[0.86] text-[clamp(4rem,10vw,7.5rem)]">
                MOUUNIR
              </h1>
              <p className="font-mono-meta text-xs tracking-[0.2em] text-[var(--text-secondary)] mt-4">
                {pick(artistProfile.genre).toUpperCase()} · {pick(artistProfile.city).toUpperCase()} ·{' '}
                {pick(artistProfile.status).toUpperCase()}
              </p>
            </div>

            <p className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="md:col-span-5">
            <EditorialImage
              src={artistAssets.aboutPortrait.url}
              alt="MOUUNIR Press Kit Cover Portrait Placeholder"
              className="aspect-[3/4] border border-[var(--border-subtle)]"
              imgClassName="object-cover object-top"
            />
          </div>
        </section>

        {/* Quick Facts + Biography */}
        <section className="py-14 border-b border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-12 gap-10 print-avoid-break">
          <div className="md:col-span-4 space-y-5">
            <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)]">
              {t.pressKit.quickFacts}
            </h2>
            <dl className="space-y-4 border-t border-[var(--border-subtle)] pt-4 text-sm">
              <div>
                <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)]">
                  ARTIST
                </dt>
                <dd className="font-semibold mt-0.5">{artistProfile.name}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)]">
                  ORIGIN
                </dt>
                <dd className="font-semibold mt-0.5">{pick(artistProfile.city)}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)]">
                  GENRE
                </dt>
                <dd className="font-semibold mt-0.5">{pick(artistProfile.genre)}</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)]">
                  STATUS
                </dt>
                <dd className="font-semibold mt-0.5">{pick(artistProfile.status)}</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-8 space-y-5">
            <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)]">
              {t.pressKit.bioHeading}
            </h2>
            <p className="font-body text-lg leading-[1.7] text-[var(--text-primary)]">
              {pick(artistProfile.biographyLead)}
            </p>
            <p className="font-body text-base leading-[1.75] text-[var(--text-secondary)]">
              {pick(artistProfile.biographyExtended)}
            </p>
            <p className="font-editorial-serif italic text-2xl text-[var(--accent)] pt-2">
              “{pick(artistProfile.artisticStatement.line1)}{' '}
              {pick(artistProfile.artisticStatement.line2)}”
            </p>
          </div>
        </section>

        {/* Artistic Identity Pillars */}
        <section className="py-14 border-b border-[var(--border-subtle)] print-avoid-break">
          <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-8">
            {t.pressKit.identityHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artistProfile.dimensions.map((dim) => (
              <div key={dim.id} className="p-5 border border-[var(--border-subtle)] space-y-3">
                <span className="font-mono-meta text-[11px] text-[var(--accent)]">
                  {dim.index} · {pick(dim.subtitle)}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase">{pick(dim.title)}</h3>
                <p className="font-body text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pick(dim.description)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Project: 7 DAYS */}
        <section className="py-14 border-b border-[var(--border-subtle)] print-break-before print-avoid-break">
          <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-6">
            {t.pressKit.upcomingHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <EditorialImage
                src={upcomingProject.artworkUrl}
                alt="7 DAYS EP Cover"
                className="aspect-[16/10] border border-[var(--border-subtle)]"
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono-meta text-xs text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">{pick(upcomingProject.status)}</span>
                <span>·</span>
                <span>RELEASE: {upcomingProject.expectedRelease}</span>
              </div>
              <h3 className="font-display text-4xl font-extrabold uppercase">7 DAYS</h3>
              <p className="font-body text-sm leading-relaxed text-[var(--text-primary)]">
                {pick(upcomingProject.concept)}
              </p>
              <p className="font-mono-meta text-xs text-[var(--text-secondary)]">
                {pick(upcomingProject.productionCredits)}
              </p>
              <div className="no-print pt-2">
                <Link
                  to="/private-listening"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[#F4F1EB] font-mono-meta text-[11px] tracking-[0.16em]"
                >
                  <span>{t.pressKit.privateListeningCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Discography Summary */}
        <section className="py-14 border-b border-[var(--border-subtle)] print-avoid-break">
          <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-6">
            {t.pressKit.discographyHeading}
          </h2>
          <div className="border-t border-[var(--border-subtle)]">
            {discographyReleases.map((rel) => (
              <div
                key={rel.id}
                className="py-4 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-display text-xl font-bold uppercase">{rel.title}</span>
                  <p className="font-mono-meta text-xs text-[var(--text-secondary)]">
                    {rel.type} · {rel.genre} · {rel.releaseDate}
                  </p>
                </div>
                <span className="font-mono-meta text-xs text-[var(--text-secondary)]">
                  {rel.duration}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Approved Press Photography */}
        <section className="py-14 border-b border-[var(--border-subtle)] print-avoid-break">
          <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-6">
            {t.pressKit.pressPhotosHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressPhotos.map((photo) => (
              <div key={photo.id} className="space-y-2.5">
                <EditorialImage
                  src={photo.imageUrl}
                  alt={pick(photo.title)}
                  className="aspect-[4/3] border border-[var(--border-subtle)]"
                  imgClassName={`object-cover ${photo.objectPosition || 'object-center'}`}
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[11px] text-[var(--text-secondary)] truncate">
                    {pick(photo.title)}
                  </span>
                  <a
                    href={photo.imageUrl}
                    download={`MOUUNIR-${photo.id}.jpg`}
                    className="no-print inline-flex items-center gap-1 font-mono-meta text-[10px] tracking-[0.14em] hover:text-[var(--accent)] shrink-0"
                  >
                    <Download className="w-3 h-3" />
                    <span>JPG</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Audience Metrics + Collaboration Opportunities */}
        <section className="py-14 border-b border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-12 gap-10 print-avoid-break">
          <div className="md:col-span-6 space-y-5">
            <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)]">
              {t.pressKit.statsHeading}
            </h2>
            <div className="border-t border-[var(--border-subtle)]">
              {statisticsConfig.metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4"
                >
                  <span className="font-body text-sm">{pick(metric.label)}</span>
                  <span className="font-mono-meta text-xs text-[var(--text-secondary)] tabular-nums">
                    {metric.value !== null ? formatCompactNumber(metric.value) : 'TBA / Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 space-y-5">
            <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)]">
              {t.pressKit.collabHeading}
            </h2>
            <ul className="border-t border-[var(--border-subtle)]">
              {artistProfile.collaborations.map((col) => (
                <li
                  key={col.id}
                  className="py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4 text-sm"
                >
                  <span>
                    <span className="font-mono-meta text-xs text-[var(--accent)] mr-3">
                      {col.number}
                    </span>
                    <span className="font-medium">{pick(col.title)}</span>
                  </span>
                  <span className="font-mono-meta text-[10px] text-[var(--text-secondary)]">
                    {pick(col.focusArea)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Official Contact & Links */}
        <section className="pt-14 print-avoid-break">
          <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[var(--accent)] mb-6">
            {t.pressKit.contactHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-meta text-xs">
            <div>
              <p className="text-[var(--text-secondary)] mb-1">GENERAL / MANAGEMENT</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[var(--accent)]">
                {siteConfig.contact.email}
              </a>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] mb-1">LABEL INQUIRIES</p>
              <a
                href={`mailto:${siteConfig.contact.labelEmail}`}
                className="hover:text-[var(--accent)]"
              >
                {siteConfig.contact.labelEmail}
              </a>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] mb-1">BOOKING</p>
              <a
                href={`mailto:${siteConfig.contact.bookingEmail}`}
                className="hover:text-[var(--accent)]"
              >
                {siteConfig.contact.bookingEmail}
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
