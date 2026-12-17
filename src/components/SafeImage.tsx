import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallback?: ReactNode;
  fallbackIcon?: string;
  fallbackTitle?: string;
}

type ImageStage = 'primary' | 'fallbackSrc' | 'fallbackNode';

function resolveAssetPath(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) {
    return src;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedSrc = src.replace(/^\.?\//, '');
  return `${normalizedBase}${normalizedSrc}`;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallback,
  fallbackIcon = 'point_of_sale',
  fallbackTitle = 'Maki POS',
}: SafeImageProps) {
  const resolvedPrimary = resolveAssetPath(src);
  const resolvedFallback = fallbackSrc ? resolveAssetPath(fallbackSrc) : '';

  const getInitialStage = (): ImageStage => {
    if (resolvedPrimary) return 'primary';
    if (resolvedFallback) return 'fallbackSrc';
    return 'fallbackNode';
  };

  const [stage, setStage] = useState<ImageStage>(getInitialStage);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setStage(getInitialStage());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedPrimary, resolvedFallback]);

  const advanceStage = () => {
    setStage((prev) => {
      if (prev === 'primary' && resolvedFallback) {
        return 'fallbackSrc';
      }
      return 'fallbackNode';
    });
  };

  useEffect(() => {
    if (stage === 'fallbackNode') return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      advanceStage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, resolvedPrimary, resolvedFallback]);

  if (stage === 'fallbackNode') {
    if (fallback) {
      return (
        <div role="img" aria-label={alt} className="w-full h-full">
          {fallback}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#003B2A] via-[#1C4F3D] to-[#003B2A] text-surface-white p-6 text-center w-full h-full ${className}`}
      >
        <span className="w-12 h-12 rounded-full bg-lime-electric/15 border border-lime-electric/40 text-lime-electric inline-flex items-center justify-center">
          <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-title text-title-md text-surface-white">{fallbackTitle}</span>
      </div>
    );
  }

  const activeSrc = stage === 'primary' ? resolvedPrimary : resolvedFallback;

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={advanceStage}
      className={`object-cover w-full h-full ${className}`.trim()}
    />
  );
}
