import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
  withGrain?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  loading = 'lazy',
  fallbackTitle = 'MOUUNIR ARCHIVE',
  withGrain = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#141414] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#191919] via-[#111111] to-[#090909] text-[#F4F1EB] border border-[#292929]">
          <span className="font-mono-meta text-[11px] tracking-[0.2em] text-[#969696] uppercase">
            MOUUNIR · VISUAL ARCHIVE
          </span>
          <span className="font-display text-2xl tracking-wider uppercase mt-2 text-center">
            {fallbackTitle}
          </span>
        </div>
      )}
      {withGrain && <div className="pointer-events-none absolute inset-0 film-grain" aria-hidden="true" />}
    </div>
  );
}
