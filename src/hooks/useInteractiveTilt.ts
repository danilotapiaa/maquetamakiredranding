import { useCallback, useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

interface UseInteractiveTiltOptions {
  maxTilt?: number;
  enableTilt?: boolean;
  scaleOnHover?: number;
}

function isDesktopFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.innerWidth >= 1024
  );
}

export function useInteractiveTilt<T extends HTMLElement = HTMLElement>({
  maxTilt = 3.2,
  enableTilt = true,
  scaleOnHover = 1.01,
}: UseInteractiveTiltOptions = {}) {
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      if (!isDesktopFinePointer()) return;
      const el = ref.current;
      if (!el) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        el.style.setProperty('--mx', `${x.toFixed(1)}px`);
        el.style.setProperty('--my', `${y.toFixed(1)}px`);

        if (enableTilt) {
          const rotateY = (px - 0.5) * maxTilt * 2;
          const rotateX = (0.5 - py) * maxTilt * 2;
          el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0) scale(${scaleOnHover})`;
        }
      });
    },
    [enableTilt, maxTilt, scaleOnHover],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    if (enableTilt) {
      el.style.transform = '';
    }
  }, [enableTilt]);

  return {
    ref,
    tiltHandlers: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
  };
}

export function usePointerParallax<T extends HTMLElement = HTMLElement>(strength = 14) {
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      if (!isDesktopFinePointer()) return;
      const el = ref.current;
      if (!el) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const nx = (clientX - rect.left) / rect.width - 0.5;
        const ny = (clientY - rect.top) / rect.height - 0.5;

        el.style.setProperty('--px', `${(nx * strength).toFixed(2)}px`);
        el.style.setProperty('--py', `${(ny * strength).toFixed(2)}px`);
      });
    },
    [strength],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  }, []);

  return {
    ref,
    parallaxHandlers: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
  };
}
