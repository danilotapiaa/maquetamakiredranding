import { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import type { CSSProperties } from 'react';
import { PlanCategory, SERVICES, ServiceTabKey } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MakiIsotipo, MakiLogo } from './MakiLogo';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectPlan: (planName: string) => void;
  onSelectPlanCategory?: (category: PlanCategory) => void;
  onNavigateMakiPos?: () => void;
  onNavigateMakiVendor?: () => void;
}

function getPrefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const TOUR_SEQUENCE: { key: ServiceTabKey; direction: 'right' | 'left' }[] = [
  { key: 'vendor', direction: 'right' },
  { key: 'contable', direction: 'right' },
  { key: 'app', direction: 'right' },
  { key: 'delivery', direction: 'right' },
  { key: 'reseller', direction: 'right' },
  { key: 'pos', direction: 'left' },
];

export function ServicesSection({
  onSelectPlan,
  onSelectPlanCategory,
  onNavigateMakiPos,
  onNavigateMakiVendor,
}: ServicesSectionProps) {
  const [activeKey, setActiveKey] = useState<ServiceTabKey>('pos');
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const [expandedCount, setExpandedCount] = useState<number>(() =>
    getPrefersReducedMotion() ? SERVICES.length : 1,
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTriggeredTourRef = useRef(getPrefersReducedMotion());
  const tourTimeoutsRef = useRef<number[]>([]);

  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal();

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const currentIndex = SERVICES.findIndex((s) => s.key === activeKey);
  const currentService = SERVICES[currentIndex] ?? SERVICES[0];
  const verticalColor = currentService.brandColor;

  const clearTourTimeouts = useCallback(() => {
    tourTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    tourTimeoutsRef.current = [];
  }, []);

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
  }, [updatePill, expandedCount]);

  // One-time scroll-triggered onboarding choreography: Phase 1 accordion reveal -> Phase 2 guided preview tour
  useEffect(() => {
    if (hasTriggeredTourRef.current) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      hasTriggeredTourRef.current = true;
      setExpandedCount(SERVICES.length);
      return;
    }

    const startOnboardingTour = () => {
      if (hasTriggeredTourRef.current) return;
      hasTriggeredTourRef.current = true;

      if (getPrefersReducedMotion()) {
        setExpandedCount(SERVICES.length);
        return;
      }

      const schedule = (fn: () => void, delayMs: number) => {
        const id = window.setTimeout(fn, delayMs);
        tourTimeoutsRef.current.push(id);
      };

      // Phase 1: Horizontal accordion expansion of tabs 2..6 (250ms initial pause + 100ms stagger)
      for (let count = 2; count <= SERVICES.length; count += 1) {
        const stepDelay = 250 + (count - 2) * 100;
        schedule(() => {
          setExpandedCount((prev) => Math.max(prev, count));
        }, stepDelay);
      }

      // Phase 2: Smooth guided preview tour (~600ms per vertical, returning to Maki Pos)
      const tourStartMs = 950;
      const stepIntervalMs = 600;
      TOUR_SEQUENCE.forEach((step, idx) => {
        schedule(() => {
          setDirection(step.direction);
          setActiveKey(step.key);
        }, tourStartMs + idx * stepIntervalMs);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startOnboardingTour();
            break;
          }
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      clearTourTimeouts();
    };
  }, [clearTourTimeouts]);

  // Cleanup any pending timeouts on unmount
  useEffect(() => {
    return () => {
      clearTourTimeouts();
    };
  }, [clearTourTimeouts]);

  const handleTabChange = (nextKey: ServiceTabKey, nextIdx: number) => {
    // Immediately cancel intro choreography so animation never fights user intent
    clearTourTimeouts();
    hasTriggeredTourRef.current = true;
    setExpandedCount(SERVICES.length);

    if (nextKey === activeKey) return;
    setDirection(nextIdx > currentIndex ? 'right' : 'left');
    setActiveKey(nextKey);
  };

  const handleRightCardCta = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (currentService.key === 'pos' && onNavigateMakiPos) {
      event.preventDefault();
      onNavigateMakiPos();
      return;
    }
    if (currentService.key === 'vendor' && onNavigateMakiVendor) {
      event.preventDefault();
      onNavigateMakiVendor();
      return;
    }
    const { planCategory, preselectValue } = currentService.rightCard;
    if (planCategory && onSelectPlanCategory) {
      onSelectPlanCategory(planCategory);
    }
    if (preselectValue) {
      onSelectPlan(preselectValue);
    }
  };

  return (
    <section
      id="servicios"
      ref={sectionRef}
      style={{ '--vertical-color': verticalColor } as CSSProperties}
      className="bg-surface-neutral py-10 sm:py-14 lg:py-16 overflow-x-clip"
    >
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} flex flex-col gap-4 lg:gap-5 mb-6`}
        >
          <div className="w-full max-w-none">
            <span
              className="inline-flex items-center font-label text-label-sm text-forest-deep px-3.5 py-1 rounded-full mb-2 border transition-all duration-300 ease-out"
              style={{
                backgroundColor: `${verticalColor}26`,
                borderColor: `${verticalColor}70`,
              }}
            >
              ECOSISTEMA MAKI
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl lg:text-[34px] xl:text-[40px] font-extrabold tracking-tight leading-tight text-[#003B2A] lg:whitespace-nowrap">
              Una sola plataforma para vender, controlar y crecer
            </h2>
          </div>

          {/* 6 Official Maki Ecosystem Tabs with horizontal accordion reveal & smooth guided preview */}
          <div className="w-full max-w-full overflow-x-auto pb-1 md:pb-0 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Ecosistema Maki"
              className="relative isolate inline-flex flex-nowrap md:flex-wrap items-center bg-surface-white p-1.5 rounded-2xl lg:rounded-full border border-light-outline shadow-sm w-fit max-w-none md:max-w-full transition-all duration-500 ease-out"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 z-0 rounded-xl lg:rounded-full transition-all duration-300 ease-out"
                  style={{
                    top: `${pillStyle.top}px`,
                    width: `${pillStyle.width}px`,
                    height: `${pillStyle.height}px`,
                    transform: `translateX(${pillStyle.left}px)`,
                    backgroundColor: verticalColor,
                    boxShadow: `0 8px 20px -4px ${verticalColor}80`,
                  }}
                />
              )}
              {SERVICES.map((srv, idx) => {
                const isSelected = srv.key === activeKey;
                const isExpanded = idx < expandedCount;
                return (
                  <button
                    key={srv.key}
                    ref={(el) => {
                      tabRefs.current[srv.key] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isExpanded ? 0 : -1}
                    onClick={() => handleTabChange(srv.key, idx)}
                    className={`relative z-10 min-h-[42px] py-2 rounded-xl lg:rounded-full font-label text-xs sm:text-sm whitespace-nowrap shrink-0 overflow-hidden transition-all duration-[400ms] ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                      isExpanded
                        ? `max-w-[240px] opacity-100 scale-100 px-3 sm:px-3.5 lg:px-4 pointer-events-auto ${
                            idx > 0 ? 'ml-1.5' : ''
                          }`
                        : 'max-w-0 opacity-0 scale-95 px-0 ml-0 pointer-events-none'
                    } ${
                      isSelected
                        ? 'text-forest-deep font-bold'
                        : 'text-light-on-surface-variant hover:text-forest-deep hover:bg-surface-neutral/80 hover:-translate-y-0.5'
                    }`}
                  >
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <MakiIsotipo
                        bgColor={isSelected ? '#003B2A' : srv.brandColor}
                        markColor={isSelected ? srv.brandColor : '#003B2A'}
                        className="w-6 h-6 shrink-0 transition-transform duration-300"
                      />
                      <span>{srv.tabLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          ref={gridReveal.ref}
          className={`reveal-item ${gridReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch`}
        >
          {/* Left Main Feature Cards (7 cols) — Animated & dynamically themed on tab switch */}
          <div
            key={currentService.key}
            className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 ${
              direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
            }`}
          >
            {/* Hero Bento Card with vivid top accent strip, tinted border & soft radial corner glow */}
            <article
              className="relative overflow-hidden sm:col-span-2 bg-surface-white border border-t-4 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
              style={{
                borderColor: `${verticalColor}66`,
                borderTopColor: verticalColor,
              }}
            >
              {/* Soft tinted radial corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-300 ease-out"
                style={{
                  background: `radial-gradient(circle at 92% 8%, ${verticalColor}1A 0%, transparent 58%)`,
                }}
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm font-bold text-forest-deep mb-3 border transition-all duration-300 ease-out"
                    style={{
                      backgroundColor: `${verticalColor}28`,
                      borderColor: `${verticalColor}85`,
                    }}
                  >
                    {currentService.badge}
                  </span>
                  <h3 className="font-headline text-2xl sm:text-headline-md text-forest-deep text-balance">
                    {currentService.title}
                  </h3>
                </div>
                <span
                  className="w-12 h-12 sm:w-13 sm:h-13 rounded-xl inline-flex items-center justify-center shrink-0 text-forest-deep transition-all duration-300 ease-out"
                  style={{
                    backgroundColor: verticalColor,
                    boxShadow: `0 10px 22px -6px ${verticalColor}90`,
                  }}
                >
                  <span className="material-symbols-outlined text-[24px] sm:text-[26px]" aria-hidden="true">
                    {currentService.icon}
                  </span>
                </span>
              </div>

              <p className="relative z-10 font-body text-body-md text-light-on-surface-variant">
                {currentService.desc}
              </p>

              {currentService.features && (
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-light-outline/80">
                  {currentService.features.map((feat, idx) => (
                    <div
                      key={feat.title}
                      style={
                        {
                          '--stagger-delay': `${idx * 65}ms`,
                          borderLeftColor: verticalColor,
                        } as CSSProperties
                      }
                      className="hero-stagger p-3 rounded-lg bg-surface-neutral/90 border border-light-outline/70 border-l-4 transition-all duration-300 hover:bg-surface-white hover:shadow-sm"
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
                  style={
                    {
                      '--stagger-delay': `${140 + idx * 75}ms`,
                      borderColor: `${verticalColor}4D`,
                    } as CSSProperties
                  }
                  className="hero-stagger group bg-surface-white border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[var(--vertical-color)]"
                >
                  <span
                    className="w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 text-forest-deep border transition-all duration-300 ease-out group-hover:scale-110"
                    style={{
                      backgroundColor: `${verticalColor}30`,
                      borderColor: `${verticalColor}80`,
                    }}
                  >
                    <span
                      className="material-symbols-outlined text-[24px]"
                      aria-hidden="true"
                    >
                      {sub.icon}
                    </span>
                  </span>
                  <div>
                    <h4 className="font-title text-title-md text-forest-deep mb-1">{sub.title}</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">{sub.desc}</p>
                  </div>
                </article>
              ))}

            {currentService.resellerCta && (
              <article
                style={
                  {
                    '--stagger-delay': '140ms',
                    borderColor: `${verticalColor}99`,
                    backgroundColor: `${verticalColor}18`,
                  } as CSSProperties
                }
                className="hero-stagger sm:col-span-2 border-2 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-sm transition-all duration-300 ease-out"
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
                        style={{ borderLeftColor: verticalColor }}
                        className="flex items-start gap-2 rounded-lg bg-surface-white/95 border border-light-outline border-l-4 px-3 py-2.5 text-forest-deep font-label text-label-sm"
                      >
                        <span
                          className="material-symbols-outlined text-forest-deep text-[18px] shrink-0 mt-0.5"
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
                    className="btn-sheen min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-forest-deep font-label text-label-lg font-bold whitespace-nowrap shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      backgroundColor: verticalColor,
                      boxShadow: `0 8px 20px -4px ${verticalColor}80`,
                    }}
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

          {/* Right: Editorial Full-Bleed Module Showcase Card with Brand Gradient & Dynamic Floating Logo Badge (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative isolate rounded-xl min-h-[380px] sm:min-h-[430px] lg:min-h-full h-full shadow-xl mt-8 lg:mt-0">
              {/* Overlapping White Rounded Maki Logo Badge straddling top-right border (z-30) */}
              <div className="absolute -top-6 right-4 sm:right-6 z-30 transition-transform duration-300 hover:-translate-y-1">
                <div
                  className="animate-float-soft bg-surface-white border-2 rounded-xl px-3.5 py-2 flex items-center shadow-lg transition-all duration-300 ease-out"
                  style={{
                    borderColor: '#003B2A',
                    boxShadow: `0 12px 24px -8px ${verticalColor}75`,
                  }}
                >
                  <MakiLogo
                    variant="badge"
                    isotipoBgColor={verticalColor}
                    isotipoMarkColor="#003B2A"
                  />
                </div>
              </div>

              {/* Clipped Full-Bleed Photo + Strengthened Directional Brand Gradient Container */}
              <div
                className="relative w-full h-full min-h-[380px] sm:min-h-[430px] lg:min-h-full rounded-xl overflow-hidden bg-forest-deep border-2 transition-all duration-300 ease-out flex flex-col justify-end"
                style={{
                  borderColor: `${verticalColor}99`,
                  boxShadow: `0 20px 44px -16px ${verticalColor}55`,
                }}
              >
                {/* Cross-fading full-bleed commercial photo per module */}
                <div
                  key={`eco-photo-${currentService.key}`}
                  className="animate-hero-image absolute inset-0 z-0"
                >
                  <SafeImage
                    src={currentService.rightCard.imageSrc}
                    fallbackSrc={currentService.rightCard.fallbackImageSrc}
                    alt={currentService.rightCard.imageAlt}
                    className={`animate-ken-burns ${currentService.rightCard.imagePositionClass}`}
                  />
                </div>

                {/* Strengthened directional gradient blending deep #003B2A/90 at bottom into luminous upper-right vertical brand wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 transition-all duration-300 ease-out"
                  style={{
                    background: `linear-gradient(24deg, rgba(0, 59, 42, 0.92) 0%, rgba(0, 59, 42, 0.78) 40%, ${verticalColor}55 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 transition-all duration-300 ease-out"
                  style={{
                    background: `radial-gradient(circle at 86% 14%, ${verticalColor}45 0%, transparent 56%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 z-10 bg-gradient-to-t from-forest-deep/92 via-forest-deep/45 to-transparent"
                />

                {/* Bottom Editorial Content: Vertical Pill Tag + Module Headline + Action-Oriented CTA Button */}
                <div
                  key={`eco-copy-${currentService.key}`}
                  className={`relative z-20 p-6 sm:p-8 pt-24 flex flex-col items-start gap-5 ${
                    direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
                  }`}
                >
                  <span
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-label text-xs font-bold tracking-wide text-forest-deep shadow-md transition-all duration-300 ease-out"
                    style={{
                      backgroundColor: verticalColor,
                      boxShadow: `0 6px 16px -4px ${verticalColor}85`,
                    }}
                  >
                    <MakiIsotipo
                      bgColor="#003B2A"
                      markColor={verticalColor}
                      className="w-4 h-4 shrink-0"
                    />
                    <span>{currentService.tabLabel}</span>
                  </span>

                  <h3 className="font-display text-2xl sm:text-[28px] xl:text-[32px] font-black text-surface-white leading-[1.14] tracking-[-0.02em] text-balance drop-shadow-sm">
                    {currentService.rightCard.headline}
                  </h3>

                  <a
                    href={
                      currentService.key === 'pos' && onNavigateMakiPos
                        ? '#/maki-pos'
                        : currentService.key === 'vendor' && onNavigateMakiVendor
                          ? '#/maki-vendor'
                          : currentService.rightCard.ctaHref
                    }
                    onClick={handleRightCardCta}
                    className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-forest-deep font-label text-label-lg font-bold whitespace-nowrap shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.98]"
                    style={{
                      backgroundColor: verticalColor,
                      boxShadow: `0 12px 26px -6px ${verticalColor}85`,
                    }}
                  >
                    <span>{currentService.rightCard.ctaLabel}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
