import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex items-center justify-center px-5 sm:px-8 pt-20">
      <div className="max-w-2xl w-full border-t border-b border-[var(--border-subtle)] py-16 text-center space-y-6">
        <p className="font-mono-meta text-xs tracking-[0.26em] text-[var(--accent)]">
          MOUUNIR · ARCHIVE
        </p>
        <h1 className="font-display font-extrabold text-[clamp(5rem,18vw,11rem)] leading-[0.82] tracking-tight">
          {t.notFound.code}
        </h1>
        <p className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
          {t.notFound.title}
        </p>
        <p className="font-body text-base text-[var(--text-secondary)] max-w-md mx-auto">
          {t.notFound.subtitle}
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] font-mono-meta text-xs tracking-[0.18em] transition-colors"
          >
            <span>{t.notFound.returnHome}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/press-kit"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.18em] transition-colors"
          >
            <span>{t.notFound.openEpk}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
