import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { SocialBrandIcon } from '../ui/SocialBrandIcons';

interface ContactProps {
  preselectedCategory?: string;
}

export function Contact({ preselectedCategory }: ContactProps) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState(t.contact.form.categories[0]);
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedCategory) return;
    const match = t.contact.form.categories.find((cat) =>
      cat.toLowerCase().includes(preselectedCategory.toLowerCase())
    );
    if (match) {
      setInquiryType(match);
    }
  }, [preselectedCategory, t.contact.form.categories]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!fullName.trim() || !emailValid || message.trim().length < 5) {
      setErrorMsg(t.contact.form.validationError);
      return;
    }

    setIsSubmitting(true);

    if (siteConfig.backend.contactEndpoint) {
      try {
        const res = await fetch(siteConfig.backend.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            company: company.trim(),
            inquiryType,
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setStatusMsg(t.contact.form.serverSuccess);
        setFullName('');
        setEmail('');
        setCompany('');
        setMessage('');
      } catch {
        setErrorMsg(t.contact.form.serverError);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback when no backend endpoint is configured
    const subject = encodeURIComponent(`[MOUUNIR EPK] ${inquiryType} — ${fullName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nCompany / Label: ${
        company.trim() || 'N/A'
      }\nInquiry Type: ${inquiryType}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setStatusMsg(t.contact.form.mailtoSuccess);
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
            {t.contact.sectionNumber}
          </p>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
            {t.contact.headingLine1}
            <br />
            {t.contact.headingLine2}
            <br />
            {t.contact.headingLine3}
          </h2>
        </Reveal>

        {/* Central Oversized Clickable Email Showcase */}
        <Reveal delay={0.1} className="my-12 sm:my-16 py-8 border-y border-[var(--border-subtle)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-display font-extrabold text-[clamp(2rem,5.5vw,4.75rem)] tracking-tight leading-none hover:text-[var(--accent)] transition-colors break-all"
            >
              {siteConfig.contact.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.16em] self-start md:self-auto shrink-0 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{t.contact.form.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t.contact.form.copyEmail}</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        {/* Two-Column Direct Channels & Minimalist Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Channels */}
          <Reveal delay={0.14} className="lg:col-span-5 space-y-10">
            <dl className="space-y-6">
              <div className="pb-5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-1.5">
                  {t.contact.directLabel}
                </dt>
                <dd className="font-body text-base font-semibold">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>

              <div className="pb-5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-1.5">
                  {t.contact.labelDesk}
                </dt>
                <dd className="font-body text-base font-semibold">
                  <a
                    href={`mailto:${siteConfig.contact.labelEmail}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {siteConfig.contact.labelEmail}
                  </a>
                </dd>
              </div>

              <div className="pb-5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-1.5">
                  {t.contact.bookingLabel}
                </dt>
                <dd className="font-body text-base font-semibold">
                  <a
                    href={`mailto:${siteConfig.contact.bookingEmail}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {siteConfig.contact.bookingEmail}
                  </a>
                </dd>
              </div>

              {siteConfig.contact.phone && (
                <div className="pb-5 border-b border-[var(--border-subtle)]">
                  <dt className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-1.5">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd className="font-mono-meta text-sm">{siteConfig.contact.phone}</dd>
                </div>
              )}

              <div className="pb-5 border-b border-[var(--border-subtle)]">
                <dt className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-1.5">
                  {t.contact.locationLabel}
                </dt>
                <dd className="font-body text-base font-semibold">{siteConfig.city}</dd>
              </div>
            </dl>

            <div>
              <p className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--text-secondary)] mb-4">
                {t.contact.socialsLabel}
              </p>
              <div className="flex flex-wrap gap-3">
                {siteConfig.socials.map((soc) =>
                  soc.url ? (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.14em] transition-all hover:-translate-y-0.5"
                    >
                      <SocialBrandIcon id={soc.id} className="w-4 h-4 shrink-0" />
                      <span>{soc.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      key={soc.id}
                      href={soc.id === 'spotify' ? '#spotify-wrapper' : '#contact'}
                      title={`${soc.label} — Configure URL in src/config/siteConfig.ts`}
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 hover:border-[var(--accent)] font-mono-meta text-xs tracking-[0.14em] text-[var(--text-primary)] transition-all hover:-translate-y-0.5"
                    >
                      <SocialBrandIcon id={soc.id} className="w-4 h-4 shrink-0" />
                      <span>{soc.label}</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.18} className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)] mb-2 uppercase"
                  >
                    {t.contact.form.fullName} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.contact.form.fullNamePlaceholder}
                    className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent)] py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)] mb-2 uppercase"
                  >
                    {t.contact.form.email} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent)] py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)] mb-2 uppercase"
                  >
                    {t.contact.form.company}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.contact.form.companyPlaceholder}
                    className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent)] py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)] mb-2 uppercase"
                  >
                    {t.contact.form.inquiryType}
                  </label>
                  <select
                    id="contact-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] focus:border-[var(--accent)] py-3 text-base text-[var(--text-primary)] outline-none transition-colors cursor-pointer"
                  >
                    {t.contact.form.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)] mb-2 uppercase"
                >
                  {t.contact.form.message} *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full bg-transparent border-b border-[var(--border-subtle)] focus:border-[var(--accent)] py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="font-mono-meta text-xs text-[var(--accent)] py-3 px-4 border border-[var(--accent)]/40 bg-[var(--accent)]/5"
                >
                  {errorMsg}
                </p>
              )}

              {statusMsg && (
                <p
                  role="status"
                  className="font-mono-meta text-xs text-[var(--text-primary)] py-3 px-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  {statusMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--text-primary)] text-[var(--bg-main)] hover:bg-[var(--accent)] hover:text-[#F4F1EB] disabled:opacity-50 font-mono-meta text-xs tracking-[0.18em] transition-colors cursor-pointer"
              >
                <span>{isSubmitting ? t.contact.form.sending : t.contact.form.submit}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
