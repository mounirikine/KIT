import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { ThemeToggle } from '../ui/ThemeToggle';
import { SocialBrandIcon } from '../ui/SocialBrandIcons';

export function Footer() {
  const { t, language, setLanguage } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { href: '/#home', label: t.nav.home },
    { href: '/#about', label: t.nav.about },
    { href: '/#music', label: t.nav.music },
    { href: '/#projects', label: t.nav.projects },
    { href: '/#visuals', label: t.nav.visuals },
    { href: '/#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] text-[var(--text-primary)] pt-16 sm:pt-24 pb-10 no-print">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-5 space-y-6">
            <p className="font-display text-3xl sm:text-4xl font-bold leading-[0.98] tracking-tight uppercase text-balance">
              {t.footer.statementLine1}
              <br />
              <span className="text-[var(--accent)]">{t.footer.statementLine2}</span>
            </p>
            <p className="font-mono-meta text-xs tracking-[0.16em] text-[var(--text-secondary)]">
              {siteConfig.city.toUpperCase()} · {siteConfig.genre.toUpperCase()}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <ThemeToggle />
              <div className="flex items-center border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 font-mono-meta text-xs cursor-pointer ${
                    language === 'en'
                      ? 'bg-[var(--accent)] text-[#F4F1EB]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  className={`px-3 py-1.5 font-mono-meta text-xs cursor-pointer ${
                    language === 'fr'
                      ? 'bg-[var(--accent)] text-[#F4F1EB]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  FR
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)]">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-mono-meta text-xs tracking-[0.14em] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)]">
              {t.footer.platformsTitle}
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.socials.map((soc) => (
                <li key={soc.id}>
                  {soc.url ? (
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-mono-meta text-xs tracking-[0.12em] hover:text-[var(--accent)] transition-colors"
                    >
                      <SocialBrandIcon id={soc.id} className="w-4 h-4 shrink-0" />
                      <span>{soc.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <a
                      href={soc.id === 'spotify' ? '/#spotify-wrapper' : '/#contact'}
                      className="inline-flex items-center gap-2.5 font-mono-meta text-xs tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <SocialBrandIcon id={soc.id} className="w-4 h-4 shrink-0" />
                      <span>{soc.label}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)]">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2 font-mono-meta text-xs">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block hover:text-[var(--accent)] transition-colors"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={`mailto:${siteConfig.contact.labelEmail}`}
                className="block text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                {siteConfig.contact.labelEmail}
              </a>
            </div>
            <div className="pt-3 flex flex-col gap-2">
              <Link
                to="/press-kit"
                className="inline-flex items-center justify-between px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[11px] tracking-[0.16em] transition-colors"
              >
                <span>{t.nav.downloadEpk}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/private-listening"
                className="inline-flex items-center justify-between px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-[11px] tracking-[0.16em] transition-colors"
              >
                <span>{t.nav.privateRoom}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Oversized Closing Wordmark */}
        <Reveal className="py-10 sm:py-14 border-b border-[var(--border-subtle)] overflow-hidden">
          <p
            aria-hidden="true"
            className="font-display font-extrabold uppercase tracking-[0.06em] leading-[0.84] text-[clamp(4.4rem,19vw,17.5rem)] text-center select-none"
          >
            MOUUNIR
          </p>
        </Reveal>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-meta text-xs tracking-[0.12em] text-[var(--text-secondary)]">
            © {currentYear} MOUUNIR — {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.18em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
