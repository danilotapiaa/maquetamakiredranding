import { useState, useEffect, useCallback } from 'react';
import type { CSSProperties } from 'react';
import { HERO_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { SafeImage } from './SafeImage';

const HERO_AUTOPLAY_MS = 6500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { ref: heroStageRef, parallaxHandlers } = usePointerParallax<HTMLElement>(14);
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, prefersReducedMotion]);

  const handleSelectSlide = useCallback(
    (idx: number) => {
      if (idx === activeIndex) return;
      setDirection(idx > activeIndex ? 'next' : 'prev');
      setActiveIndex(idx);
    },
    [activeIndex],
  );

  return (
    <section
      id="inicio"
      ref={heroStageRef}
      {...parallaxHandlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        parallaxHandlers.onPointerLeave();
      }}
      className="bg-forest-deep text-surface-white lg:min-h-[100dvh] lg:flex lg:flex-col relative isolate"
    >
      {/* Subtle architectural depth & brand ambient lighting (eliminates flat empty dark green) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 58% at 78% 44%, rgba(19, 208, 102, 0.16), transparent 70%), radial-gradient(ellipse 46% 48% at 10% 88%, rgba(187, 244, 59, 0.09), transparent 68%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(157, 210, 186, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(157, 210, 186, 0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 88% 82% at 50% 45%, black 25%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 82% at 50% 45%, black 25%, transparent 88%)',
          }}
        />
      </div>

      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-[78px] pb-7 sm:pt-[86px] sm:pb-8 lg:pt-[82px] lg:pb-6 flex-1 flex flex-col justify-between gap-6 lg:gap-5">
        {/* Main Hero Split Grid — centered vertically to occupy full desktop stage cleanly */}
        <div className="flex-1 flex items-center py-1 lg:py-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 xl:gap-12 items-center w-full">
            {/* Left Copy Column (6 cols) with choreographed stagger per slide */}
            <div
              key={`copy-${activeSlide.id}`}
              className={`lg:col-span-6 flex flex-col items-start gap-3.5 lg:gap-4 xl:gap-5 min-w-0 ${
                direction === 'next' ? 'animate-panel-right' : 'animate-panel-left'
              }`}
            >
              <span
                style={{ '--stagger-delay': '0ms' } as CSSProperties}
                className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-card/90 border border-dark-outline text-lime-electric font-label text-[11px] sm:text-label-sm shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-brand shrink-0" aria-hidden="true" />
                <span>{activeSlide.eyebrow}</span>
              </span>

              <h1
                style={{ '--stagger-delay': '60ms' } as CSSProperties}
                className="hero-stagger font-display text-[clamp(2rem,3.75vw,3.85rem)] leading-[1.04] font-black tracking-[-0.028em] text-surface-white text-balance"
              >
                {activeSlide.title}
              </h1>

              <p
                style={{ '--stagger-delay': '120ms' } as CSSProperties}
                className="hero-stagger font-body text-[clamp(0.975rem,1.2vw,1.1875rem)] leading-relaxed text-sage-muted max-w-[54ch] text-pretty"
              >
                {activeSlide.subtitle}
              </p>

              <div
                style={{ '--stagger-delay': '180ms' } as CSSProperties}
                className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto pt-1"
              >
                <a
                  href="#contacto"
                  className="btn-sheen min-h-[48px] lg:min-h-[52px] inline-flex items-center justify-center gap-2 px-7 lg:px-8 py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-[0_8px_24px_rgba(187,244,59,0.24)]"
                >
                  <span>Agendar Demo Gratis</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="#planes"
                  className="min-h-[48px] lg:min-h-[52px] inline-flex items-center justify-center gap-2 px-6 lg:px-7 py-3 rounded-full bg-forest-card/90 border border-dark-outline text-surface-white font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-forest-card hover:border-sage-muted/50"
                >
                  <span>Ver planes</span>
                </a>
              </div>

              <div
                style={{ '--stagger-delay': '240ms' } as CSSProperties}
                className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2 pt-1.5 text-sage-muted"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-lime-electric text-[18px]"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span className="font-label text-label-sm lg:text-[13px]">Respaldo FENIX Corp desde 1997</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-lime-electric text-[18px]"
                    aria-hidden="true"
                  >
                    cloud_done
                  </span>
                  <span className="font-label text-label-sm lg:text-[13px]">Ecuador y Perú · 99.9% Uptime</span>
                </div>
              </div>
            </div>

            {/* Right Visual Stage (6 cols) — Responsive viewport-scaled framing with zero head cropping */}
            <div className="lg:col-span-6 relative min-w-0">
              {/* Signature Maki offset lime frame accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -top-3 -right-3 w-[60%] h-[64%] rounded-xl border-2 border-lime-electric/35 transition-transform duration-300 ease-out"
                style={{
                  transform:
                    'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * -0.55), 0)',
                }}
              />

              <div
                className="relative rounded-xl overflow-hidden bg-forest-card border border-dark-outline/90 w-full aspect-[4/3] lg:aspect-auto lg:h-[clamp(340px,58dvh,560px)] shadow-[0_24px_60px_rgba(0,14,10,0.48)] transition-transform duration-300 ease-out"
                style={{
                  transform:
                    'translate3d(calc(var(--px, 0px) * -0.3), calc(var(--py, 0px) * -0.3), 0)',
                }}
              >
                <SafeImage
                  key={activeSlide.img}
                  src={activeSlide.img}
                  alt={activeSlide.alt}
                  fallbackIcon={activeSlide.chip1Icon}
                  fallbackTitle={activeSlide.eyebrow}
                  className={`animate-hero-image w-full h-full object-cover ${activeSlide.imgPositionClass}`}
                />

                {/* Subtle bottom vignette for crisp chip contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-deep/60 via-forest-deep/15 to-transparent"
                />

                {/* Floating Metric Chip 1 — Tucked cleanly at top-left away from subject faces */}
                <div
                  key={`chip1-${activeSlide.id}`}
                  style={
                    {
                      '--stagger-delay': '100ms',
                      transform:
                        'translate3d(calc(var(--px, 0px) * 0.75), calc(var(--py, 0px) * 0.75), 0)',
                    } as CSSProperties
                  }
                  className="hero-stagger absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-forest-deep/92 backdrop-blur-md border border-dark-outline rounded-md px-2.5 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-2 sm:gap-2.5 shadow-lg max-w-[calc(100%-20px)] transition-transform duration-300 ease-out"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-lime-electric text-forest-deep inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px] sm:text-[18px]" aria-hidden="true">
                      {activeSlide.chip1Icon}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-[10px] sm:text-[11px] leading-tight text-sage-muted truncate">
                      {activeSlide.chip1Label}
                    </p>
                    <p className="font-title text-xs sm:text-sm leading-tight text-surface-white tabular-nums truncate">
                      {activeSlide.chip1Val}
                    </p>
                  </div>
                </div>

                {/* Floating Metric Chip 2 */}
                <div
                  key={`chip2-${activeSlide.id}`}
                  style={
                    {
                      '--stagger-delay': '170ms',
                      transform:
                        'translate3d(calc(var(--px, 0px) * -0.65), calc(var(--py, 0px) * -0.65), 0)',
                    } as CSSProperties
                  }
                  className="hero-stagger hidden sm:flex absolute bottom-4 right-4 bg-surface-white text-forest-deep rounded-md px-3.5 py-2.5 items-center gap-2.5 shadow-xl transition-transform duration-300 ease-out"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-brand shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-[11px] leading-tight text-light-on-surface-variant">
                      {activeSlide.chip2Label}
                    </p>
                    <p className="font-title text-sm leading-tight text-forest-deep tabular-nums">
                      {activeSlide.chip2Val}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Banner Switcher Bar — anchored cleanly at the bottom edge of the first viewport */}
        <div
          role="tablist"
          aria-label="Banners principales"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-2.5 bg-forest-card/75 backdrop-blur-sm p-1.5 lg:p-2 rounded-lg border border-dark-outline/90 shadow-lg"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectSlide(idx)}
                className={`relative overflow-hidden text-left px-2.5 pt-2 pb-2.5 sm:px-3.5 lg:px-4 lg:pt-2.5 lg:pb-3 rounded-md transition-all duration-tab-slide cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                  isSelected
                    ? 'bg-forest-deep text-surface-white shadow-sm'
                    : 'text-sage-muted hover:text-surface-white hover:bg-forest-deep/45'
                }`}
              >
                <span
                  className={`block font-label text-[11px] sm:text-label-sm leading-tight ${slide.tabColorClass} truncate`}
                >
                  {slide.tabCode}
                </span>
                <span className="block font-label text-[11px] sm:text-label-sm lg:text-[13px] leading-tight truncate mt-0.5">
                  {slide.tabTitle}
                </span>

                {/* Progress Pill Track */}
                <span
                  aria-hidden="true"
                  className="block absolute bottom-0 inset-x-0 h-[2.5px] bg-dark-outline/50 overflow-hidden"
                >
                  {isSelected && (
                    <span
                      key={`prog-${activeIndex}`}
                      style={{ '--hero-duration': `${HERO_AUTOPLAY_MS}ms` } as CSSProperties}
                      className={`block h-full w-full bg-gradient-to-r from-lime-electric to-emerald-brand hero-progress-fill ${
                        isPaused ? 'hero-progress-paused' : ''
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
