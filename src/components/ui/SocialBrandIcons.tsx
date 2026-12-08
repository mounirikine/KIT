import { useId } from 'react';
import { siteConfig } from '../../config/siteConfig';
import type { SocialPlatformLink } from '../../types';

export function SpotifyLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#1DB954" />
      <path
        d="M16.95 16.48a.72.72 0 0 1-.99.24c-2.71-1.66-6.12-2.03-10.14-1.11a.72.72 0 0 1-.32-1.4c4.4-1.01 8.17-.57 11.21 1.29.34.21.45.65.24.98zm1.41-3.13a.9.9 0 0 1-1.24.3c-3.1-1.91-7.83-2.46-11.5-1.35a.9.9 0 1 1-.52-1.72c4.19-1.27 9.4-.66 12.96 1.53.42.26.55.82.3 1.24zm.12-3.26C14.76 7.88 8.63 7.68 5.08 8.76a1.08 1.08 0 1 1-.63-2.07c4.08-1.24 10.86-1 15.14 1.54a1.08 1.08 0 0 1-1.11 1.86z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramLogo({ className = 'w-5 h-5' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
      <rect
        x="5.75"
        y="5.75"
        width="12.5"
        height="12.5"
        rx="3.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

export function YouTubeLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M22.54 7.36a2.78 2.78 0 0 0-1.95-1.97C18.88 4.92 12 4.92 12 4.92s-6.88 0-8.59.47A2.78 2.78 0 0 0 1.46 7.36 29.1 29.1 0 0 0 1 12a29.1 29.1 0 0 0 .46 4.64 2.78 2.78 0 0 0 1.95 1.97c1.71.47 8.59.47 8.59.47s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.97A29.1 29.1 0 0 0 23 12a29.1 29.1 0 0 0-.46-4.64z"
        fill="#FF0000"
      />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#FFFFFF" />
    </svg>
  );
}

export function TikTokLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#0B0B0B" />
      <path
        d="M15.8 6.5c.6.8 1.5 1.3 2.5 1.4v2.3c-1-.1-1.9-.4-2.7-.9v4.6a4.4 4.4 0 1 1-3.8-4.3v2.4a2.1 2.1 0 1 0 1.5 2V6.5h2.5z"
        fill="#25F4EE"
        transform="translate(-0.55 -0.4)"
      />
      <path
        d="M15.8 6.5c.6.8 1.5 1.3 2.5 1.4v2.3c-1-.1-1.9-.4-2.7-.9v4.6a4.4 4.4 0 1 1-3.8-4.3v2.4a2.1 2.1 0 1 0 1.5 2V6.5h2.5z"
        fill="#FE2C55"
        transform="translate(0.55 0.4)"
      />
      <path
        d="M15.8 6.5c.6.8 1.5 1.3 2.5 1.4v2.3c-1-.1-1.9-.4-2.7-.9v4.6a4.4 4.4 0 1 1-3.8-4.3v2.4a2.1 2.1 0 1 0 1.5 2V6.5h2.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function AppleMusicLogo({ className = 'w-5 h-5' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FA233B" />
          <stop offset="100%" stopColor="#FB5C74" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill={`url(#${gradId})`} />
      <path
        d="M16 7.1l-6 1.3v6.8a1.9 1.9 0 1 1-1.2-1.76V7.5c0-.45.32-.84.76-.94l6.2-1.35c.58-.13 1.14.31 1.14.9v8.1a1.9 1.9 0 1 1-1.2-1.76V7.1z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function SoundCloudLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke="#FF5500" strokeWidth="1.3" strokeLinecap="round">
        <path d="M1 13v3M3.5 11.5v6M6 9.5v8M8.5 10.5v7M11 7.5v10" />
      </g>
      <path d="M13 7.1a5.5 5.5 0 0 1 8 4.6 3 3 0 1 1 .2 6H13z" fill="#FF5500" />
    </svg>
  );
}

export function SocialBrandIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: SocialPlatformLink['id'];
  className?: string;
}) {
  switch (id) {
    case 'spotify':
      return <SpotifyLogo className={className} />;
    case 'instagram':
      return <InstagramLogo className={className} />;
    case 'youtube':
      return <YouTubeLogo className={className} />;
    case 'tiktok':
      return <TikTokLogo className={className} />;
    case 'appleMusic':
      return <AppleMusicLogo className={className} />;
    case 'soundcloud':
      return <SoundCloudLogo className={className} />;
  }
}

export function FloatingSocialDock() {
  const handleFallbackClick = (id: SocialPlatformLink['id']) => {
    const targetId = id === 'spotify' ? 'spotify-wrapper' : 'contact';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const buttonClasses =
    'group relative pointer-events-auto w-11 h-11 rounded-full flex items-center justify-center bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_8px_24px_rgba(0,0,0,0.28)] hover:border-[var(--accent)] hover:scale-110 hover:-translate-x-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]';

  const renderTooltip = (soc: SocialPlatformLink) => (
    <span
      role="tooltip"
      className="pointer-events-none absolute right-full mr-3.5 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-main)] font-mono-meta text-[11px] tracking-[0.12em] shadow-lg opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 flex items-center gap-1.5"
    >
      <span className="font-semibold">{soc.label}</span>
      <span className="opacity-65">· {soc.handle}</span>
    </span>
  );

  return (
    <aside
      aria-label="Social Media Platforms"
      className="hidden md:flex fixed right-5 lg:right-7 top-1/2 -translate-y-1/2 z-30 flex-col gap-3.5 pointer-events-none no-print"
    >
      {siteConfig.socials.map((soc) =>
        soc.url ? (
          <a
            key={soc.id}
            href={soc.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${soc.label} (${soc.handle})`}
            className={buttonClasses}
          >
            {renderTooltip(soc)}
            <SocialBrandIcon id={soc.id} className="w-5 h-5" />
          </a>
        ) : (
          <button
            key={soc.id}
            type="button"
            onClick={() => handleFallbackClick(soc.id)}
            aria-label={`${soc.label} (${soc.handle})`}
            className={`${buttonClasses} cursor-pointer`}
          >
            {renderTooltip(soc)}
            <SocialBrandIcon id={soc.id} className="w-5 h-5" />
          </button>
        )
      )}
    </aside>
  );
}
