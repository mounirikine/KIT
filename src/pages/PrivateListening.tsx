import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Lock, ShieldAlert } from 'lucide-react';
import { upcomingProject } from '../data/projects';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function PrivateListening() {
  const { t, pick } = useLanguage();
  const [accessCode, setAccessCode] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const isSupabaseConfigured = Boolean(
    siteConfig.backend.supabaseUrl && siteConfig.backend.supabaseAnonKey
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setFeedback(t.privateListening.demoNote);
      return;
    }
    setFeedback(t.privateListening.demoNote);
  };

  return (
    <main className="relative min-h-screen bg-[#090909] text-[#F4F1EB] flex flex-col justify-between pt-24 pb-16 overflow-hidden">
      {/* Full-Screen Cinematic 7 DAYS Artwork Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={upcomingProject.artworkUrl}
          alt="7 DAYS Private Listening Artwork"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/80 to-[#090909]/70"
          aria-hidden="true"
        />
        <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.18em] text-[#969696] hover:text-[#F4F1EB] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.privateListening.backHome}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Access Interface */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="font-mono-meta text-xs tracking-[0.22em] text-[#C92335] mb-3">
                {t.privateListening.kicker}
              </p>
              <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[clamp(3rem,7vw,5.5rem)]">
                {t.privateListening.title}
              </h1>
              <p className="font-mono-meta text-xs tracking-[0.18em] text-[#969696] mt-4">
                {t.privateListening.subtitle}
              </p>
            </div>

            {/* Development / Security Notice */}
            <div className="p-6 border border-[#292929] bg-[#111111]/90 space-y-3">
              <div className="flex items-center gap-2.5 font-mono-meta text-xs tracking-[0.14em] text-[#C92335]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{t.privateListening.backendNoticeTitle}</span>
              </div>
              <p className="font-body text-sm leading-relaxed text-[#969696]">
                {t.privateListening.backendNoticeBody}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="access-code"
                  className="block font-mono-meta text-[11px] tracking-[0.18em] text-[#969696] mb-2"
                >
                  {t.privateListening.accessLabel}
                </label>
                <input
                  id="access-code"
                  type="password"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder={t.privateListening.accessPlaceholder}
                  className="w-full bg-[#111111]/80 border border-[#292929] focus:border-[#C92335] px-4 py-3.5 font-mono-meta text-sm text-[#F4F1EB] outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C92335] text-[#F4F1EB] hover:bg-[#F4F1EB] hover:text-[#090909] font-mono-meta text-xs tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t.privateListening.unlockButton}</span>
                </button>

                <a
                  href={`mailto:${siteConfig.contact.labelEmail}?subject=${encodeURIComponent(
                    'Private Listening Request — 7 DAYS (MOUUNIR)'
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#F4F1EB] font-mono-meta text-xs tracking-[0.16em] transition-colors"
                >
                  <span>{t.privateListening.requestCodeCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {feedback && (
                <p className="font-mono-meta text-xs leading-relaxed text-[#F4F1EB] p-4 border border-[#292929] bg-[#191919]/85">
                  {feedback}
                </p>
              )}
            </form>
          </div>

          {/* Right: Confidential Project Brief & Tracklist Preview */}
          <div className="lg:col-span-6 p-7 sm:p-9 border border-[#292929] bg-[#111111]/85 space-y-6">
            <h2 className="font-mono-meta text-xs tracking-[0.2em] text-[#C92335]">
              {t.privateListening.dossierHeading}
            </h2>
            <h3 className="font-display text-4xl font-extrabold uppercase">
              {upcomingProject.title}
            </h3>
            <p className="font-body text-sm leading-relaxed text-[#969696]">
              {pick(upcomingProject.concept)}
            </p>
            <div className="pt-4 border-t border-[#292929] space-y-2">
              <p className="font-mono-meta text-[11px] tracking-[0.16em] text-[#F4F1EB]">
                TRACKLIST ({upcomingProject.tracks.length} CHAPTERS)
              </p>
              <div className="divide-y divide-[#292929]">
                {upcomingProject.tracks.map((tr) => (
                  <div
                    key={tr.number}
                    className="py-2.5 flex items-center justify-between font-mono-meta text-xs"
                  >
                    <span>
                      <span className="text-[#C92335] mr-3">{tr.number}</span>
                      <span>{tr.title}</span>
                    </span>
                    <span className="text-[#969696]">ENCRYPTED / BACKEND REQUIRED</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#292929] flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-meta text-[11px] text-[#969696]">
                {pick(upcomingProject.productionCredits)}
              </span>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-1.5 font-mono-meta text-xs tracking-[0.16em] text-[#F4F1EB] hover:text-[#C92335]"
              >
                <span>{t.privateListening.contactCollabCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
