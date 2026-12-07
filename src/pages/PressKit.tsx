import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, Printer } from 'lucide-react';
import { artistAssets, artistProfile } from '../data/artist';
import { artistBiography } from '../data/artistBiography';
import { soundArchiveProjects, archiveAssetUrl, type MusicPlatform } from '../data/soundArchive';
import { latestRelease } from '../data/latestRelease';
import { upcomingProject } from '../data/projects';
import { spotifyWrappedScreens, spotifyWrappedYear } from '../data/spotifyWrapped';
import { statisticsConfig } from '../data/statistics';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { downloadBiographyText } from '../utils/downloads';
import { SocialBrandIcon } from '../components/ui/SocialBrandIcons';

const platforms: { id: MusicPlatform; label: string }[] = [
  { id: 'spotify', label: 'Spotify' },
  { id: 'appleMusic', label: 'Apple Music' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'anghami', label: 'Anghami' },
  { id: 'deezer', label: 'Deezer' },
];
const numbers = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const sectionClass = 'py-12 sm:py-14 border-b border-[var(--border-subtle)] print:py-7';
const headingClass = 'font-mono-meta text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-6';
const actionClass = 'inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[10px] sm:text-[11px] tracking-[0.1em] cursor-pointer transition-colors';

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{children}<ArrowUpRight size={13} className="shrink-0" aria-hidden="true" /></a>;
}

export default function PressKit() {
  const { language, t, pick } = useLanguage();
  const isFr = language === 'fr';
  const [preparingPrint, setPreparingPrint] = useState(false);
  const printPressKit = async () => {
    setPreparingPrint(true);
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      const images = Array.from(document.querySelectorAll<HTMLImageElement>('main img'));
      images.forEach((image) => { image.loading = 'eager'; });
      await Promise.race([
        Promise.allSettled([document.fonts.ready, ...images.map((image) => image.decode())]),
        new Promise<void>((resolve) => { timeout = setTimeout(resolve, 8000); }),
      ]);
      window.print();
    } finally {
      clearTimeout(timeout);
      setPreparingPrint(false);
    }
  };
  const releaseDate = upcomingProject.expectedRelease === 'TBA' || !upcomingProject.expectedRelease
    ? (isFr ? 'Date à annoncer' : 'To be announced') : upcomingProject.expectedRelease;
  const metrics = statisticsConfig.metrics.filter((metric) => metric.value !== null);
  const facts = [
    { label: t.about.metaLabels.artist, value: artistProfile.name },
    { label: t.about.metaLabels.origin, value: pick(artistProfile.city) },
    { label: t.about.metaLabels.genre, value: pick(artistProfile.genre) },
    { label: t.about.metaLabels.status, value: pick(artistProfile.status) },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] pt-24 sm:pt-28 pb-20 print:pt-0 print:pb-0">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 print:px-0">
        <div className="no-print flex flex-wrap items-center justify-between gap-5 pb-7 mb-10 border-b border-[var(--border-subtle)]">
          <Link to="/" className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.1em] hover:text-[var(--accent)]"><ArrowLeft size={16} />{t.pressKit.backHome}</Link>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => downloadBiographyText(language)} className={actionClass}><Download size={14} />{t.pressKit.downloadBio}</button>
            <a href={artistAssets.pressPortrait} download="MOUUNIR-Press-Portrait.jpg" className={actionClass}><Download size={14} />{isFr ? 'PORTRAIT PRESSE (.JPG)' : 'PRESS PORTRAIT (.JPG)'}</a>
            {siteConfig.epk.staticPdfUrl && <a href={siteConfig.epk.staticPdfUrl} download className={actionClass}><Download size={14} />{t.pressKit.downloadPdf}</a>}
            <button type="button" onClick={printPressKit} disabled={preparingPrint} className={`${actionClass} disabled:opacity-50`}><Printer size={14} />{preparingPrint ? (isFr ? 'PRÉPARATION…' : 'PREPARING…') : t.pressKit.printSavePdf}</button>
          </div>
        </div>

        <section aria-labelledby="epk-title" className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[var(--border-subtle)] print-avoid-break">
          <div className="md:col-span-7">
            <p className={headingClass}>{t.pressKit.epkLabel}</p>
            <h1 id="epk-title" className="font-display font-extrabold uppercase tracking-[0.01em] leading-[0.9] text-[clamp(3.5rem,10vw,7.5rem)]">{artistProfile.name}<span className="text-[var(--accent)]">.</span></h1>
            <p className="font-mono-meta text-[11px] tracking-[0.12em] leading-relaxed text-[var(--text-secondary)] mt-5">{pick(artistBiography.subtitle)}</p>
            <p className="font-body text-base text-[var(--text-secondary)] mt-3">{pick(artistProfile.city)}</p>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-8">{siteConfig.tagline}</p>
            <dl className="grid grid-cols-2 gap-5 border-t border-[var(--border-subtle)] pt-6 mt-7">
              {facts.map(({ label, value }) => <div key={label}><dt className="font-mono-meta text-[10px] tracking-[0.15em] text-[var(--text-secondary)] mb-1">{label}</dt><dd className="font-body text-sm font-semibold">{value}</dd></div>)}
            </dl>
          </div>
          <div className="md:col-span-5">
            <img src={artistAssets.pressPortrait} alt={isFr ? 'Portrait en noir et blanc de MOUUNIR portant des lunettes de soleil' : 'Black-and-white portrait of MOUUNIR wearing sunglasses'} width={1170} height={1592} loading="eager" className="block w-full max-w-sm mx-auto h-auto border border-[var(--border-subtle)] print:max-h-[300px] print:w-auto" />
          </div>
        </section>

        <section aria-labelledby="epk-bio" className={sectionClass}>
          <h2 id="epk-bio" className={headingClass}>{t.pressKit.bioHeading}</h2>
          <div className="space-y-5 max-w-[80ch]">
            {artistBiography.intro.map((paragraph, index) => <p key={index} className={index === 0 ? 'font-body text-lg leading-[1.8]' : 'font-body text-base leading-[1.8] text-[var(--text-secondary)]'}>{pick(paragraph)}</p>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-9 mt-10 print:block">
            {artistBiography.sections.map((section) => (
              <article key={section.id} className="border-t border-[var(--border-subtle)] pt-5 print:mt-6">
                <h3 className="font-display text-2xl font-bold uppercase mb-4">{pick(section.title)}</h3>
                <div className="space-y-4">{section.paragraphs.map((paragraph, index) => <p key={index} className="font-body text-sm sm:text-base leading-[1.8] text-[var(--text-secondary)]">{pick(paragraph)}</p>)}</div>
              </article>
            ))}
          </div>
          <div className="mt-10 pt-7 border-t border-[var(--border-subtle)] print-avoid-break">
            <p className="font-display text-2xl sm:text-3xl font-bold">{pick(artistBiography.statement)}<br /><span className="font-editorial-serif italic text-[var(--accent)]">{pick(artistBiography.statementLine2)}</span></p>
            <p className="font-body text-sm text-[var(--text-secondary)] mt-4">{pick(artistBiography.closing)}</p>
            <p className="font-body text-sm font-semibold mt-2">{pick(artistBiography.attribution)}</p>
          </div>
        </section>

        <section aria-labelledby="epk-latest" className={sectionClass}>
          <h2 id="epk-latest" className={headingClass}>{isFr ? 'DERNIÈRE SORTIE' : 'LATEST RELEASE'} — {latestRelease.title}</h2>
          <ExternalLink href={latestRelease.youtubeUrl}>{isFr ? 'Regarder MOUUNIR — FORSA sur YouTube' : 'Watch MOUUNIR — FORSA on YouTube'}</ExternalLink>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7 print:grid-cols-4">
            {latestRelease.credits.map(({ role, name }) => <div key={role.en}><dt className="font-mono-meta text-[10px] text-[var(--text-secondary)] mb-2">{pick(role)}</dt><dd className="font-body text-sm font-semibold">{name}</dd></div>)}
          </dl>
        </section>

        <section aria-labelledby="epk-releases" className={sectionClass}>
          <h2 id="epk-releases" className={headingClass}>{t.pressKit.discographyHeading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 print:grid-cols-3 print:gap-4">
            {soundArchiveProjects.map((release) => (
              <article key={release.id} className="border border-[var(--border-subtle)] overflow-hidden print-avoid-break">
                <img src={archiveAssetUrl(release.image)} alt={`${release.title} — ${isFr ? 'pochette' : 'cover artwork'}`} width={600} height={600} loading="lazy" decoding="async" className="w-full h-auto aspect-square object-contain bg-[var(--bg-secondary)]" />
                <div className="p-4">
                  <div className="flex justify-between gap-3 font-mono-meta text-[10px] text-[var(--text-secondary)] mb-2"><span>{release.category}</span><span>{release.duration === '--:--' ? '' : release.duration}</span></div>
                  <h3 className="font-display text-2xl font-bold uppercase break-words">{release.title}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 font-mono-meta text-[10px]">
                    {platforms.map(({ id, label }) => { const url = release.links[id]; return url && /^https?:\/\//i.test(url) ? <ExternalLink key={id} href={url}>{label}</ExternalLink> : null; })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="epk-upcoming" className={sectionClass}>
          <h2 id="epk-upcoming" className={headingClass}>{t.project.sectionNumber.replace(/^\d+\s*·\s*/, '')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center print:grid-cols-2 print-avoid-break">
            <img src={upcomingProject.artworkUrl} alt={`${upcomingProject.title} — EP artwork`} width={1254} height={1254} loading="lazy" className="block w-full h-auto aspect-square object-contain border border-[var(--border-subtle)]" />
            <div className="space-y-5">
              <p className="font-mono-meta text-xs text-[var(--accent)]">EP · {pick(upcomingProject.subtitle)}</p>
              <h3 className="font-display text-5xl font-extrabold">{upcomingProject.title}</h3>
              <p className="font-body text-base leading-[1.8]">{pick(upcomingProject.concept)}</p>
              <p className="font-body text-sm leading-[1.8] text-[var(--text-secondary)]">{pick(upcomingProject.artisticDirection)}</p>
              <dl className="border-t border-[var(--border-subtle)] pt-5"><dt className="font-mono-meta text-[10px] tracking-[0.12em] text-[var(--text-secondary)] mb-2">{isFr ? 'DATE DE SORTIE' : 'RELEASE DATE'}</dt><dd className="font-body font-semibold text-[var(--accent)]">{releaseDate}</dd></dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="epk-stats" className={sectionClass}>
          <h2 id="epk-stats" className={headingClass}>{t.pressKit.statsHeading}</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border-subtle)] print:grid-cols-4">
            {metrics.map((metric) => <div key={metric.id} className="border-r border-b border-[var(--border-subtle)] p-5 print-avoid-break"><dt className="font-body text-sm text-[var(--text-secondary)]">{pick(metric.label)}</dt><dd className="font-display text-5xl font-extrabold mt-4">{numbers.format(metric.value!)}{metric.suffix || ''}</dd></div>)}
          </dl>
          <p className="font-mono-meta text-[10px] text-[var(--text-secondary)] mt-4">{t.stats.lastUpdatedLabel}: {pick(statisticsConfig.lastUpdated)}</p>
        </section>

        <section aria-labelledby="epk-wrapped" className={sectionClass}>
          <h2 id="epk-wrapped" className={headingClass}>SPOTIFY WRAPPED {spotifyWrappedYear}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 print:grid-cols-3 print:gap-3">
            {spotifyWrappedScreens.map((screen, index) => <img key={screen.id} src={`${import.meta.env.BASE_URL}${screen.image}`} alt={`MOUUNIR — Spotify Wrapped ${spotifyWrappedYear}, ${isFr ? 'écran' : 'screen'} ${index + 1}`} loading="lazy" decoding="async" width={1080} height={1920} className="block w-full h-auto aspect-[9/16] object-contain rounded-lg border border-[var(--border-subtle)] print-avoid-break" />)}
          </div>
        </section>

        <section aria-labelledby="epk-contact" className="pt-12 sm:pt-14 print:pt-7 print-avoid-break">
          <h2 id="epk-contact" className={headingClass}>{t.pressKit.contactHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-3">CONTACT & BOOKING</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="font-body font-semibold text-lg break-all hover:text-[var(--accent)]">{siteConfig.contact.email}</a>
              <p className="font-body text-sm text-[var(--text-secondary)] mt-3">{pick(artistProfile.city)}</p>
            </div>
            <ul className="space-y-4">
              {siteConfig.socials.filter((social) => social.url).map((social) => (
                <li key={social.id}>
                  <a href={social.url!} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-[var(--accent)] transition-colors">
                    <span className="shrink-0 mt-0.5"><SocialBrandIcon id={social.id} /></span>
                    <span className="min-w-0"><span className="block font-body text-sm font-semibold">{social.label} · {social.handle}</span><span className="block font-mono-meta text-[9px] sm:text-[10px] text-[var(--text-secondary)] break-all mt-1">{social.url}</span></span>
                    <ArrowUpRight size={14} className="shrink-0 mt-1" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
