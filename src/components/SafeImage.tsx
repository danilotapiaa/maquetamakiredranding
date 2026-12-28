import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  bare?: boolean;
  fallback?: ReactNode;
  fallbackIcon?: string;
  fallbackTitle?: string;
}

function resolveAssetPath(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) {
    return src;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (src.startsWith(normalizedBase)) {
    return src;
  }
  const normalizedSrc = src.replace(/^\.?\//, '');
  return `${normalizedBase}${normalizedSrc}`;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  bare = false,
  fallback,
  fallbackIcon = 'point_of_sale',
  fallbackTitle = 'Maki Pos',
}: SafeImageProps) {
  const resolvedPrimary = resolveAssetPath(src);
  const resolvedFallback = fallbackSrc ? resolveAssetPath(fallbackSrc) : '';

  const [primaryLoaded, setPrimaryLoaded] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  // Probe local brand asset in background without ever causing a dark/broken-image flash
  useEffect(() => {
    setPrimaryLoaded(false);
    setFallbackFailed(false);

    if (!resolvedPrimary) return;

    let cancelled = false;
    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.onload = () => {
      if (!cancelled && probe.naturalWidth > 0) {
        setPrimaryLoaded(true);
      }
    };
    probe.onerror = () => {
      // Keep fallbackSrc or fallback ReactNode seamlessly visible
    };
    probe.src = resolvedPrimary;

    return () => {
      cancelled = true;
    };
  }, [resolvedPrimary, resolvedFallback]);

  const activeImgSrc = primaryLoaded
    ? resolvedPrimary
    : !fallbackFailed && resolvedFallback
      ? resolvedFallback
      : '';

  if (!activeImgSrc) {
    if (fallback) {
      return bare ? (
        <span role="img" aria-label={alt} className="inline-flex items-center">
          {fallback}
        </span>
      ) : (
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

  const hasObjectFit = /\bobject-(contain|cover|fill|none|scale-down)\b/.test(className);

  return (
    <img
      src={activeImgSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (primaryLoaded) {
          setPrimaryLoaded(false);
        } else {
          setFallbackFailed(true);
        }
      }}
      className={
        bare
          ? className.trim()
          : `${hasObjectFit ? '' : 'object-cover '}w-full h-full ${className}`.trim()
      }
    />
  );
}
