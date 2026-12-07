import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useActiveSection } from '../../hooks/useActiveSection';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { progress, scrollY } = useScrollProgress();
  const activeSection = useActiveSection();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const overHero = isHome && scrollY < 64 && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'music', label: t.nav.music },
    { id: 'projects', label: t.nav.projects },
    { id: 'visuals', label: t.nav.visuals },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleAnchorClick = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 no-print ${
          overHero
            ? 'bg-gradient-to-b from-[#090909]/80 to-transparent text-[#F4F1EB]'
            : 'bg-[var(--bg-main)]/92 backdrop-blur-md text-[var(--text-primary)] border-b border-[var(--border-subtle)]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Single wordmark */}
          <Link
            to="/"
            onClick={() => handleAnchorClick('home')}
            className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[0.14em] whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>MOUUNIR</span>
            <span className="inline-block w-1.5 h-1.5 bg-[var(--accent)]" aria-hidden="true" />
          </Link>

          {/* Zone 2: Center Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnchorClick(item.id)}
                  className={`relative py-1 font-mono-meta text-[11px] tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    overHero
                      ? isActive
                        ? 'text-[#F4F1EB]'
                        : 'text-[#F4F1EB]/70 hover:text-[#F4F1EB]'
                      : isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language, Theme & EPK Action */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className={`hidden sm:flex items-center border ${
                overHero ? 'border-white/25' : 'border-[var(--border-subtle)]'
              }`}
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1.5 font-mono-meta text-[11px] tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[var(--accent)] text-[#F4F1EB]'
                    : overHero
                      ? 'text-[#F4F1EB]/75 hover:text-[#F4F1EB]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-2.5 py-1.5 font-mono-meta text-[11px] tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  language === 'fr'
                    ? 'bg-[var(--accent)] text-[#F4F1EB]'
                    : overHero
                      ? 'text-[#F4F1EB]/75 hover:text-[#F4F1EB]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                FR
              </button>
            </div>

            <ThemeToggle overHero={overHero} />

            <Link
              to="/press-kit"
              className={`hidden md:inline-flex items-center gap-1.5 px-4 py-2 font-mono-meta text-[11px] tracking-[0.16em] whitespace-nowrap shrink-0 border transition-colors duration-200 ${
                overHero
                  ? 'border-[#F4F1EB] text-[#F4F1EB] hover:bg-[#F4F1EB] hover:text-[#090909]'
                  : 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[#F4F1EB]'
              }`}
            >
              <span>{t.nav.downloadEpk}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className={`lg:hidden flex items-center justify-center w-10 h-10 border cursor-pointer shrink-0 ${
                overHero
                  ? 'border-white/25 text-[#F4F1EB]'
                  : 'border-[var(--border-subtle)] text-[var(--text-primary)]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Thin reading progress indicator */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[var(--bg-main)] text-[var(--text-primary)] pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-[var(--border-subtle)]">
              {navLinks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnchorClick(item.id)}
                  className="flex items-baseline justify-between py-4 border-b border-[var(--border-subtle)] text-left cursor-pointer group"
                >
                  <span className="font-display text-4xl font-bold tracking-tight uppercase group-hover:text-[var(--accent)] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-xs text-[var(--text-secondary)]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-meta text-xs tracking-[0.16em] text-[var(--text-secondary)]">
                  LANGUAGE
                </span>
                <div className="flex items-center border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-4 py-2 font-mono-meta text-xs tracking-[0.14em] cursor-pointer ${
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
                    className={`px-4 py-2 font-mono-meta text-xs tracking-[0.14em] cursor-pointer ${
                      language === 'fr'
                        ? 'bg-[var(--accent)] text-[#F4F1EB]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    FR
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  to="/press-kit"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3.5 px-5 bg-[var(--text-primary)] text-[var(--bg-main)] font-mono-meta text-xs tracking-[0.16em]"
                >
                  <span>{t.nav.downloadEpk}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/private-listening"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3.5 px-5 border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono-meta text-xs tracking-[0.16em]"
                >
                  <span>{t.nav.privateRoom}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
