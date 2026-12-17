import { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/makiData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    setIsFading(true);
    const timer = window.setTimeout(() => setIsFading(false), 140);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section
      id="inicio"
      className="bg-forest-deep text-surface-white h-auto min-h-0 pt-20 pb-8 lg:h-[100dvh] lg:min-h-[600px] lg:max-h-[800px] lg:pt-[76px] lg:pb-5 flex flex-col justify-center relative"
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 flex flex-col gap-5 sm:gap-6 lg:gap-5">
        {/* Main Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Copy Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start gap-3 lg:gap-4 min-w-0">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-card border border-dark-outline text-lime-electric font-label text-[11px] sm:text-label-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-brand shrink-0" aria-hidden="true" />
              <span>{activeSlide.eyebrow}</span>
            </span>

            <h1 className="font-display text-[clamp(1.75rem,3.1vw,2.95rem)] leading-[1.08] font-black tracking-[-0.025em] text-surface-white text-balance">
              {activeSlide.title}
            </h1>

            <p className="font-body text-[clamp(0.95rem,1.15vw,1.1rem)] leading-relaxed text-sage-muted max-w-prose text-pretty">
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto pt-1">
              <a
                href="#contacto"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Agendar Demo Gratis</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#planes"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest-card border border-dark-outline text-surface-white font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-forest-card/80"
              >
                <span>Ver planes</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-sage-muted">
              <div className="flex items-center gap-1.5">
                <span
                  className="material-symbols-outlined text-lime-electric text-[17px]"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-label text-label-sm">Respaldo FENIX Corp desde 1997</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="material-symbols-outlined text-lime-electric text-[17px]"
                  aria-hidden="true"
                >
                  cloud_done
                </span>
                <span className="font-label text-label-sm">Ecuador y Perú · 99.9% Uptime</span>
              </div>
            </div>
          </div>

          {/* Right Visual Stage (6 cols) */}
          <div className="lg:col-span-6 relative min-w-0">
            <div className="relative rounded-xl overflow-hidden bg-forest-card border border-dark-outline w-full aspect-[16/10] sm:aspect-[4/3] lg:h-[clamp(260px,42vh,390px)] lg:max-h-[clamp(260px,42vh,390px)] lg:aspect-[4/3] shadow-2xl">
              <SafeImage
                src={activeSlide.img}
                alt={activeSlide.alt}
                fallbackIcon={activeSlide.chip1Icon}
                fallbackTitle={activeSlide.eyebrow}
                className={`w-full h-full object-cover transition-opacity duration-surface-enter ${
                  isFading ? 'opacity-70' : 'opacity-100'
                }`}
              />

              {/* Floating Metric Chip 1 */}
              <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-forest-deep/90 backdrop-blur-md border border-dark-outline rounded-md px-2.5 py-1.5 sm:px-4 sm:py-2.5 flex items-center gap-2 sm:gap-3 shadow-lg max-w-[calc(100%-20px)]">
                <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-lime-electric text-forest-deep inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px] sm:text-[20px]" aria-hidden="true">
                    {activeSlide.chip1Icon}
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="font-label text-[10px] sm:text-label-sm leading-tight text-sage-muted truncate">
                    {activeSlide.chip1Label}
                  </p>
                  <p className="font-title text-xs sm:text-title-md leading-tight text-surface-white tabular-nums truncate">
                    {activeSlide.chip1Val}
                  </p>
                </div>
              </div>

              {/* Floating Metric Chip 2 */}
              <div className="hidden sm:flex absolute bottom-4 right-4 bg-surface-white text-forest-deep rounded-md px-4 py-2.5 items-center gap-3 shadow-xl">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-brand shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {activeSlide.chip2Label}
                  </p>
                  <p className="font-title text-title-md text-forest-deep tabular-nums">
                    {activeSlide.chip2Val}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Compact 4-Banner Switcher Bar */}
        <div
          role="tablist"
          aria-label="Banners principales"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-forest-card/80 p-1.5 rounded-lg border border-dark-outline"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`text-left px-2.5 py-2 sm:px-3.5 sm:py-2 rounded-md transition-colors duration-tab-slide cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                  isSelected
                    ? 'bg-forest-deep text-surface-white'
                    : 'text-sage-muted hover:text-surface-white'
                }`}
              >
                <span className={`block font-label text-[11px] sm:text-label-sm leading-tight ${slide.tabColorClass} truncate`}>
                  {slide.tabCode}
                </span>
                <span className="block font-label text-[11px] sm:text-label-sm leading-tight truncate mt-0.5">
                  {slide.tabTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
