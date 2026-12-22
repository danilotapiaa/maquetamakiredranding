import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import type { CSSProperties } from 'react';
import { SERVICES, ServiceTabKey } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MakiLogo } from './MakiLogo';

interface ServicesSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function ServicesSection({ onSelectPlan }: ServicesSectionProps) {
  const [activeKey, setActiveKey] = useState<ServiceTabKey>('pos');
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal();

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const currentIndex = SERVICES.findIndex((s) => s.key === activeKey);
  const currentService = SERVICES[currentIndex] ?? SERVICES[0];

  const updatePill = useCallback(() => {
    const activeBtn = tabRefs.current[activeKey];
    if (!activeBtn) return;
    setPillStyle({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [activeKey]);

  useLayoutEffect(() => {
    updatePill();
    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) updatePill();
      });
    }

    const listEl = tabListRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updatePill);
      return () => {
        cancelled = true;
        window.removeEventListener('resize', updatePill);
      };
    }

    const ro = new ResizeObserver(updatePill);
    ro.observe(listEl);
    SERVICES.forEach((srv) => {
      const btn = tabRefs.current[srv.key];
      if (btn) ro.observe(btn);
    });

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [updatePill]);

  const handleTabChange = (nextKey: ServiceTabKey, nextIdx: number) => {
    if (nextKey === activeKey) return;
    setDirection(nextIdx > currentIndex ? 'right' : 'left');
    setActiveKey(nextKey);
  };

  return (
    <section id="servicios" className="bg-surface-neutral py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} flex flex-col xl:flex-row xl:items-end justify-between gap-5 lg:gap-6 mb-8`}
        >
          <div className="max-w-xl">
            <span className="inline-block font-label text-label-sm text-forest-deep bg-surface-mint px-3.5 py-1 rounded-full mb-2">
              ECOSISTEMA MAKI
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance">
              Una sola plataforma para vender, controlar y crecer
            </h2>
          </div>

          {/* 6 Interactive Service Tabs with Smooth Sliding Pill */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Servicios de Maki"
            className="relative isolate flex flex-wrap justify-center sm:inline-flex items-center gap-1 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm w-full sm:w-auto max-w-full"
          >
            {pillStyle.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 z-0 rounded-xl sm:rounded-full bg-forest-deep shadow-sm transition-[transform,width,top,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  top: `${pillStyle.top}px`,
                  width: `${pillStyle.width}px`,
                  height: `${pillStyle.height}px`,
                  transform: `translateX(${pillStyle.left}px)`,
                }}
              />
            )}
            {SERVICES.map((srv, idx) => {
              const isSelected = srv.key === activeKey;
              return (
                <button
                  key={srv.key}
                  ref={(el) => {
                    tabRefs.current[srv.key] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(srv.key, idx)}
                  className={`relative z-10 min-h-[40px] px-3 sm:px-3.5 lg:px-4 py-2 rounded-xl sm:rounded-full font-label text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                    isSelected
                      ? 'text-surface-white'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {srv.accentHex && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: srv.accentHex }}
                      />
                    )}
                    <span>{srv.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          ref={gridReveal.ref}
          className={`reveal-item ${gridReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch`}
        >
          {/* Left Main Feature Cards (7 cols) — Animated on tab switch */}
          <div
            key={currentService.key}
            className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 ${
              direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
            }`}
          >
            {/* Hero Bento Card */}
            <article className="sm:col-span-2 bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-forest-deep/25">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-label text-label-sm mb-3 ${
                      currentService.accentHex
                        ? 'bg-[#FFE54A]/35 text-forest-deep border border-[#FFE54A]'
                        : 'bg-surface-mint text-forest-deep'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${currentService.dotClass}`} aria-hidden="true" />
                    <span>{currentService.badge}</span>
                  </span>
                  <h3 className="font-headline text-2xl sm:text-headline-md text-forest-deep text-balance">
                    {currentService.title}
                  </h3>
                </div>
                <span
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-md inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    currentService.accentHex
                      ? 'bg-[#FFE54A] text-forest-deep shadow-sm'
                      : 'bg-forest-deep text-lime-electric'
                  }`}
                >
                  <span className="material-symbols-outlined text-[22px] sm:text-[24px]" aria-hidden="true">
                    {currentService.icon}
                  </span>
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentService.desc}
              </p>

              {currentService.features && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-light-outline">
                  {currentService.features.map((feat, idx) => (
                    <div
                      key={feat.title}
                      style={{ '--stagger-delay': `${idx * 65}ms` } as CSSProperties}
                      className="hero-stagger p-3 rounded-md bg-surface-neutral transition-colors duration-200 hover:bg-surface-mint/60"
                    >
                      <p className="font-label text-label-lg text-forest-deep">{feat.title}</p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </article>

            {/* Secondary Bento Cards OR Highlighted Reseller Program CTA Block */}
            {currentService.subCards &&
              currentService.subCards.map((sub, idx) => (
                <article
                  key={sub.title}
                  style={{ '--stagger-delay': `${140 + idx * 75}ms` } as CSSProperties}
                  className="hero-stagger group bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-2.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-emerald-brand/50"
                >
                  <span
                    className="material-symbols-outlined text-forest-deep text-[28px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:text-emerald-brand"
                    aria-hidden="true"
                  >
                    {sub.icon}
                  </span>
                  <div>
                    <h4 className="font-title text-title-md text-forest-deep mb-1">{sub.title}</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">{sub.desc}</p>
                  </div>
                </article>
              ))}

            {currentService.resellerCta && (
              <article
                style={{ '--stagger-delay': '140ms' } as CSSProperties}
                className="hero-stagger sm:col-span-2 bg-surface-mint border-2 border-emerald-brand/45 rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div className="flex flex-col gap-2">
                  <h4 className="font-title text-title-lg text-forest-deep">
                    {currentService.resellerCta.title}
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {currentService.resellerCta.desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    {currentService.resellerCta.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-md bg-surface-white/90 border border-light-outline px-3 py-2.5 text-forest-deep font-label text-label-sm"
                      >
                        <span
                          className="material-symbols-outlined text-emerald-brand text-[18px] shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href="#contacto"
                    onClick={() => onSelectPlan(currentService.resellerCta!.preselectValue)}
                    className="btn-sheen min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{currentService.resellerCta.buttonLabel}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </article>
            )}
          </div>

          {/* Right: Signature Frame C (Floating Logo Tab Card) (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative bg-forest-deep rounded-xl border-2 border-lime-electric/70 p-5 sm:p-7 pt-12 flex flex-col justify-center gap-6 h-full shadow-xl mt-8 lg:mt-0">
              {/* Overlapping White Rounded Maki Logo Badge straddling top-right border */}
              <div className="absolute -top-6 right-4 sm:right-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="animate-float-soft bg-surface-white border-2 border-forest-deep rounded-md px-3.5 py-2 flex items-center shadow-lg">
                  <MakiLogo variant="badge" />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl sm:text-headline-md text-surface-white leading-tight text-balance">
                  <span className="text-lime-electric">Maki crece contigo</span> y te da el control de tu negocio.
                </h3>
                <p className="font-body text-body-md text-sage-muted">
                  Empieza con lo que necesitas hoy y suma módulos cuando tu negocio crezca, en la misma plataforma.
                </p>
                <div className="pt-1">
                  <a
                    href="#planes"
                    className="btn-sheen min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <span>Compara planes ahora</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              {/* 5 Isometric Lime Wireframe Icons with staggered idle micro-motions & spring-lift glow */}
              <div
                className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-5 mt-2 border-t border-dark-outline"
                aria-label="Iconos del ecosistema Maki"
              >
                <div
                  className="group flex flex-col items-center gap-1 p-1.5 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-forest-card/75"
                  title="Ubicaciones"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="animate-ico-pin w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:drop-shadow-[0_0_12px_rgba(187,244,59,0.85)]"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="24" cy="14" r="7" />
                    <path d="M24 21V31" />
                    <polygon points="14,33 24,28 34,33 24,38" />
                    <path d="M14 33V37L24 42L34 37V33" />
                  </svg>
                </div>
                <div
                  className="group flex flex-col items-center gap-1 p-1.5 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-forest-card/75"
                  title="Delivery"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="animate-ico-scooter w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:drop-shadow-[0_0_12px_rgba(187,244,59,0.85)]"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="14" cy="34" r="4" />
                    <circle cx="34" cy="34" r="4" />
                    <path d="M14 34L18 22H26L30 34" />
                    <path d="M26 22L29 14H33" />
                    <rect x="10" y="18" width="9" height="6" rx="1" />
                  </svg>
                </div>
                <div
                  className="group flex flex-col items-center gap-1 p-1.5 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-forest-card/75"
                  title="Inventario"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="animate-ico-cube w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:drop-shadow-[0_0_12px_rgba(187,244,59,0.85)]"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" />
                    <path d="M10 16L24 24L38 16" />
                    <path d="M24 24V40" />
                    <path d="M17 12L31 20" />
                    <path d="M31 12L17 20" />
                  </svg>
                </div>
                <div
                  className="group flex flex-col items-center gap-1 p-1.5 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-forest-card/75"
                  title="Logística"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="animate-ico-truck w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:drop-shadow-[0_0_12px_rgba(187,244,59,0.85)]"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="8,20 22,12 34,19 20,27" />
                    <path d="M8 20V31L20 38V27" />
                    <path d="M20 38L34 30V19" />
                    <path d="M34 24L40 27V33L34 36" />
                  </svg>
                </div>
                <div
                  className="group flex flex-col items-center gap-1 p-1.5 rounded-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-forest-card/75"
                  title="Tienda"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="animate-ico-basket w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:drop-shadow-[0_0_12px_rgba(187,244,59,0.85)]"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="10,22 24,14 38,22 24,30" />
                    <path d="M10 22L14 34L24 40L34 34L38 22" />
                    <path d="M18 18V10L30 17V25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
