import { useEffect, useRef, useState } from 'react';

export type CountUpEasing = 'easeOut' | 'gentleEaseOut' | 'linear' | 'discrete';

interface UseCountUpOptions {
  target: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  trigger?: boolean;
  thousandsSeparator?: '.' | ',';
  easing?: CountUpEasing;
  threshold?: number;
}

function formatWithSeparator(num: number, decimals: number, separator: '.' | ','): string {
  if (decimals > 0) {
    return num.toFixed(decimals);
  }
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

function getPrefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function computeCountValue(target: number, progress: number, easing: CountUpEasing): number {
  switch (easing) {
    case 'discrete': {
      // Deliberate integer steps (e.g., for target=2 over 1800ms: 0 -> 1 -> 2 at ~650ms intervals)
      return Math.min(target, Math.floor(progress * (target + 0.75)));
    }
    case 'linear': {
      return Math.min(target, Math.floor(progress * target));
    }
    case 'gentleEaseOut': {
      // Gentle quadratic ease-out so every integer step on small numbers stays clearly visible
      const eased = 1 - Math.pow(1 - progress, 2);
      return Math.min(target, Math.floor(target * eased));
    }
    case 'easeOut':
    default: {
      // Smooth cubic ease-out for larger numbers (e.g., 15.000+)
      const eased = 1 - Math.pow(1 - progress, 3);
      return target * eased;
    }
  }
}

export function useCountUp({
  target,
  duration = 1200,
  decimals = 0,
  prefix = '',
  suffix = '',
  trigger = false,
  thousandsSeparator = '.',
  easing = 'easeOut',
  threshold = 0.25,
}: UseCountUpOptions) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasStartedRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  const [value, setValue] = useState<number>(() => (getPrefersReducedMotion() ? target : 0));

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (hasCompletedRef.current) {
      setValue(target);
      return;
    }

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      getPrefersReducedMotion()
    ) {
      hasStartedRef.current = true;
      hasCompletedRef.current = true;
      setValue(target);
      return;
    }

    const runAnimation = () => {
      if (hasCompletedRef.current) {
        setValue(target);
        return;
      }

      hasStartedRef.current = true;

      if (rafIdRef.current !== null) {
        return;
      }

      if (startTimeRef.current === null) {
        startTimeRef.current = performance.now();
      }

      const tick = (now: number) => {
        if (!isMountedRef.current) return;

        const elapsed = Math.max(0, now - (startTimeRef.current ?? now));
        const progress = Math.min(1, elapsed / duration);

        if (progress >= 1) {
          hasCompletedRef.current = true;
          rafIdRef.current = null;
          setValue(target);
          return;
        }

        const nextVal = computeCountValue(target, progress, easing);
        setValue(nextVal);
        rafIdRef.current = window.requestAnimationFrame(tick);
      };

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    // If already started (e.g. fast scroll or React re-render), ensure the loop keeps running to completion
    if (hasStartedRef.current || trigger) {
      runAnimation();
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            runAnimation();
            break;
          }
        }
      },
      { threshold },
    );

    observer.observe(el);

    // Only disconnect the observer on effect cleanup; never cancel an active count-up RAF mid-flight
    return () => {
      observer.disconnect();
    };
  }, [target, duration, trigger, easing, threshold]);

  const displayNumber = hasCompletedRef.current ? target : value;
  const formattedNumber = formatWithSeparator(displayNumber, decimals, thousandsSeparator);

  return {
    ref,
    displayValue: `${prefix}${formattedNumber}${suffix}`,
  };
}
