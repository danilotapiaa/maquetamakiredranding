import { useState, useEffect } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'point_of_sale',
  fallbackTitle = 'Maki POS',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-forest-deep via-forest-card to-forest-deep text-surface-white p-6 text-center ${className}`}
      >
        <span className="w-14 h-14 rounded-full bg-lime-electric/15 border border-lime-electric/40 text-lime-electric inline-flex items-center justify-center">
          <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-title text-title-md text-surface-white">{fallbackTitle}</span>
        <span className="font-body text-label-sm text-sage-muted max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
