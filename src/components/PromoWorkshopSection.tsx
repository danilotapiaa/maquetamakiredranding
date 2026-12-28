import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { Bot, CheckCircle2, FileText, GraduationCap, Sparkles } from 'lucide-react';
import { FALLBACK_IMAGES, IMAGES, PROMO2_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MakiIsotipo } from './MakiLogo';
import { SafeImage } from './SafeImage';

interface PromoWorkshopSectionProps {
  onSelectPlan?: (planName: string) => void;
}

const ASSET_BASE = (() => {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
})();

const LUMORA_LOGO_SRC = `${ASSET_BASE}assets/aistudio/Lumora_c07b9560.png`;

const ORDERED_PROMO2_SLIDES = [...PROMO2_SLIDES].sort((a, b) =>
  a.id === 1 ? -1 : b.id === 1 ? 1 : 0,
);

function MakiGrowthVisual({ slideId }: { slideId: number }) {
  const isLumora = slideId === 1;

  return (
    <div
      className={`relative w-full h-full text-surface-white overflow-hidden select-none transition-colors duration-[400ms] ease-out ${
        isLumora
          ? 'bg-gradient-to-br from-[#050D38] via-[#000B7A] to-[#021C5C]'
          : 'bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#123D2F]'
      }`}
    >
      {/* Subtle ambient depth & grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLumora
            ? 'radial-gradient(circle at 80% 24%, rgba(0, 200, 248, 0.22), transparent 52%), radial-gradient(circle at 60% 88%, rgba(41, 217, 255, 0.16), transparent 55%)'
            : 'radial-gradient(circle at 80% 24%, rgba(187, 244, 59, 0.14), transparent 52%), radial-gradient(circle at 60% 88%, rgba(19, 208, 102, 0.16), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: isLumora
            ? 'linear-gradient(to right, rgba(41, 217, 255, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(41, 217, 255, 0.45) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(232, 250, 216, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(232, 250, 216, 0.5) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Left overlap zone kept visually quiet on sm+ so floating card (z-20) never clips content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-4 pb-10 sm:p-5 sm:pl-[44%] gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-[10px] tracking-wider uppercase ${
              isLumora
                ? 'bg-[#00C8F8]/20 border border-[#00C8F8]/55 text-[#29D9FF]'
                : 'bg-[#13D066]/20 border border-[#13D066]/55 text-[#BBF43B]'
            }`}
          >
            {isLumora ? <Sparkles className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
            {isLumora ? 'Lumora IA' : 'Acompañamiento'}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-[10px] ${
              isLumora
                ? 'bg-white/10 border border-[#00C8F8]/30 text-white'
                : 'bg-[#1C4F3D]/85 border border-[#2A624E] text-[#E8FAD8]'
            }`}
          >
            Maki Cloud
          </span>
        </div>

        <div
          className={`flex-1 rounded-2xl p-3 flex flex-col justify-between gap-2 shadow-xl ${
            isLumora
              ? 'bg-[#050D38]/92 border border-[#00C8F8]/30'
              : 'bg-[#07261C]/95 border border-[#1C4F3D]'
          }`}
        >
          <div className="flex items-center gap-2">
            {isLumora ? (
              <span className="bg-white px-2 py-1 rounded-lg inline-flex items-center shrink-0">
                <img src={LUMORA_LOGO_SRC} alt="Lumora IA" className="h-4 w-auto object-contain" />
              </span>
            ) : (
              <MakiIsotipo className="w-6 h-6 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-title text-xs text-surface-white truncate">
                {isLumora ? 'Asistente Lumora IA' : 'Implementación guiada'}
              </p>
              <p className={`text-[10px] truncate ${isLumora ? 'text-[#9EDBFF]' : 'text-[#9DD2BA]'}`}>
                {isLumora
                  ? 'Reportes, facturas y stock por mensaje'
                  : 'Configuración, usuarios y SRI activos'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div
              className={`rounded-lg p-2 flex items-center gap-1.5 ${
                isLumora ? 'bg-white/10' : 'bg-[#1C4F3D]/70'
              }`}
            >
              {isLumora ? (
                <Bot className="w-3.5 h-3.5 text-[#29D9FF] shrink-0" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#13D066] shrink-0" />
              )}
              <span className="font-label text-[10px] text-white truncate">
                {isLumora ? 'En tiempo real' : '4 h capacitación'}
              </span>
            </div>
            <div
              className={`rounded-lg p-2 flex items-center gap-1.5 ${
                isLumora ? 'bg-white/10' : 'bg-[#1C4F3D]/70'
              }`}
            >
              <FileText
                className={`w-3.5 h-3.5 shrink-0 ${isLumora ? 'text-[#00C8F8]' : 'text-[#BBF43B]'}`}
              />
              <span className="font-label text-[10px] text-white truncate">
                {isLumora ? 'Desde tu celular' : 'Facturación SRI'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LumoraAbstractFallback() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#050D38] via-[#000B7A] to-[#021C5C] overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(0, 200, 248, 0.34), transparent 52%), radial-gradient(circle at 26% 80%, rgba(41, 217, 255, 0.22), transparent 56%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 200, 248, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 200, 248, 0.45) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
}

export function PromoWorkshopSection({ onSelectPlan }: PromoWorkshopSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const reveal = useScrollReveal(0.15);
  const { ref: parallaxRef, parallaxHandlers } = usePointerParallax<HTMLDivElement>(16);

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const activeSlide = ORDERED_PROMO2_SLIDES[activeIndex] ?? ORDERED_PROMO2_SLIDES[0];
  const isLumora = activeSlide.id === 1;

  const updatePill = useCallback(() => {
    const el = tabRefs.current[activeIndex];
    if (!el) return;
    setPillStyle({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      ready: true,
    });
  }, [activeIndex]);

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
    ORDERED_PROMO2_SLIDES.forEach((_, idx) => {
      const btn = tabRefs.current[idx];
      if (btn) ro.observe(btn);
    });
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [updatePill]);

  const handleSlideChange = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 'right' : 'left');
    setActiveIndex(idx);
  };

  return (
    <section aria-label="Aprende y crece con Maki" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div ref={reveal.ref} className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={parallaxRef}
          {...parallaxHandlers}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left: Editorial Copy & 2-Tab Switcher (5 cols) */}
          <div
            className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} lg:col-span-5 flex flex-col items-start gap-4`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-label text-label-sm border transition-all duration-[400ms] ease-out ${
                  isLumora
                    ? 'bg-[#00C8F8]/15 text-[#000B7A] border-[#00C8F8]/30'
                    : 'bg-surface-mint text-forest-deep border-transparent'
                }`}
              >
                APRENDE Y CRECE CON MAKI
              </span>
              {isLumora && (
                <img
                  src={LUMORA_LOGO_SRC}
                  alt="Lumora IA"
                  className="animate-panel-right h-6 sm:h-7 w-auto object-contain"
                />
              )}
            </div>

            <div
              key={`promo-copy-${activeSlide.id}`}
              className={`flex flex-col gap-3 ${
                direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
              }`}
            >
              <h2
                className={`font-headline text-headline-lg-mobile md:text-headline-lg text-balance transition-colors duration-[400ms] ease-out ${
                  isLumora ? 'text-[#050D38]' : 'text-forest-deep'
                }`}
              >
                {isLumora ? (
                  <>
                    Conoce{' '}
                    <span className="bg-gradient-to-r from-[#000B7A] to-[#00A8E8] bg-clip-text text-transparent">
                      Lumora
                    </span>
                    , la inteligencia artificial de Maki
                  </>
                ) : (
                  activeSlide.headline
                )}
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                {activeSlide.body}
              </p>
            </div>

            {/* 2-Tab Campaign Mini-Switcher with gliding active pill */}
            <div
              ref={tabListRef}
              className={`relative isolate inline-flex flex-wrap items-center gap-1.5 bg-surface-neutral p-1.5 rounded-full border mt-1 transition-colors duration-[400ms] ease-out ${
                isLumora ? 'border-[#00C8F8]/30' : 'border-light-outline'
              }`}
              role="tablist"
              aria-label="Soluciones destacadas de acompañamiento e inteligencia artificial"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 z-0 rounded-full shadow-sm transition-all duration-[400ms] ease-out ${
                    isLumora ? 'bg-[#000B7A]' : 'bg-forest-deep'
                  }`}
                  style={{
                    top: `${pillStyle.top}px`,
                    width: `${pillStyle.width}px`,
                    height: `${pillStyle.height}px`,
                    transform: `translateX(${pillStyle.left}px)`,
                  }}
                />
              )}
              {ORDERED_PROMO2_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSlideChange(idx)}
                    className={`relative z-10 min-h-[40px] px-5 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                      isLumora
                        ? 'focus-visible:ring-[#000B7A]'
                        : 'focus-visible:ring-forest-deep'
                    } ${
                      isSelected
                        ? 'text-white'
                        : isLumora
                          ? 'text-light-on-surface-variant hover:text-[#000B7A]'
                          : 'text-light-on-surface-variant hover:text-forest-deep'
                    }`}
                  >
                    <span className="relative z-10">{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Signature Frame B (Strict relative isolate z-0 / z-10 / z-20 / z-30 layering) (7 cols) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <div className="relative isolate w-full max-w-[600px] px-2 pt-4 pb-4 sm:px-0 sm:pt-6 sm:pb-12 sm:pl-16 sm:pr-6">
              {/* Layer z-0: Offset Decorative Rounded Square Outline */}
              <div
                aria-hidden="true"
                className={`reveal-item reveal-scale ${reveal.isVisible ? 'is-visible' : ''} absolute z-0 pointer-events-none -top-1 right-0 sm:top-0 sm:right-0 w-[55%] h-[50%] sm:w-[52%] sm:h-[58%]`}
              >
                <div
                  className="w-full h-full transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.75), calc(var(--py, 0px) * -0.75), 0)',
                  }}
                >
                  <div
                    className={`animate-wireframe-drift w-full h-full rounded-3xl border-2 transition-colors duration-[400ms] ease-out ${
                      isLumora ? 'border-[#00C8F8]/75' : 'border-lime-electric'
                    }`}
                  />
                </div>
              </div>

              {/* Layer z-10: Main Visual Frame with Smooth Crossfade Between Implementación & Lumora IA Photos */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-full sm:ml-auto sm:w-[84%] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl transition-colors duration-[400ms] ease-out border ${
                  isLumora
                    ? 'bg-[#050D38] border-[#00C8F8]/35'
                    : 'bg-forest-deep border-dark-outline/50'
                }`}
              >
                {/* Implementación Photo Layer */}
                <div
                  aria-hidden={isLumora}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    !isLumora
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                  }`}
                >
                  <SafeImage
                    src={IMAGES.promoWorkshopMerchant}
                    fallbackSrc={FALLBACK_IMAGES.promoWorkshopMerchant}
                    alt="Emprendedora en capacitación e implementación guiada de Maki Pos"
                    className="animate-ken-burns object-[50%_18%] w-full h-full object-cover"
                    fallback={<MakiGrowthVisual slideId={0} />}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/55 via-forest-deep/15 to-transparent"
                  />
                </div>

                {/* Lumora IA Photo Layer with Cool Navy-to-Cyan Color Grading Overlay */}
                <div
                  aria-hidden={!isLumora}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    isLumora
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                  }`}
                >
                  <SafeImage
                    src={IMAGES.promoLumoraAi}
                    fallbackSrc={FALLBACK_IMAGES.promoLumoraAi}
                    alt="Analítica en tiempo real e inteligencia artificial Lumora IA para tu negocio"
                    className="animate-ken-burns object-center w-full h-full object-cover"
                    fallback={<LumoraAbstractFallback />}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050D38]/65 via-[#000B7A]/25 to-[#00C8F8]/15"
                  />
                </div>
              </div>

              {/* Layer z-20: Floating Branded Card (Maki Forest Green on Implementación, Lumora Navy/Cyan on Lumora IA) */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} relative z-20 -mt-8 mx-2 sm:mt-0 sm:mx-0 sm:absolute sm:top-10 sm:left-0 sm:w-[276px]`}
              >
                <div
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.65), calc(var(--py, 0px) * 0.65), 0)',
                  }}
                >
                  <div
                    key={`promo-card-${activeSlide.id}`}
                    className={`rounded-2xl p-4 flex flex-col gap-3 transition-all duration-[400ms] ease-out ${
                      isLumora
                        ? 'bg-gradient-to-br from-[#050D38] via-[#000B7A] to-[#021C5C] text-white border border-[#00C8F8]/35 shadow-2xl shadow-[#000B7A]/25'
                        : 'bg-forest-deep text-surface-white border border-surface-white/85 shadow-2xl'
                    } ${direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'}`}
                  >
                    {isLumora ? (
                      <div className="bg-white px-3.5 py-1.5 rounded-xl inline-flex items-center shadow-sm w-fit">
                        <img
                          src={LUMORA_LOGO_SRC}
                          alt="Lumora IA"
                          className="h-6 w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-2 font-label text-label-sm text-sage-muted tracking-wider">
                        <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                          <span className="animate-status-pulse absolute inset-0 rounded-full bg-coral-accent opacity-80" />
                          <span className="relative inline-flex w-2 h-2 rounded-full bg-coral-accent" />
                        </span>
                        <span>{activeSlide.eyebrow}</span>
                      </span>
                    )}

                    <h3
                      className={`font-title text-title-lg leading-snug transition-colors duration-[400ms] ease-out ${
                        isLumora ? 'text-[#29D9FF] font-bold' : 'text-lime-electric'
                      }`}
                    >
                      {activeSlide.cardTitle}
                    </h3>

                    <div
                      className={`border-t pt-2.5 flex flex-wrap items-center gap-1.5 transition-colors duration-[400ms] ease-out ${
                        isLumora ? 'border-[#00C8F8]/25' : 'border-dark-outline'
                      }`}
                    >
                      {activeSlide.chips.map((chip, idx) => {
                        const isLast = idx === activeSlide.chips.length - 1;
                        return (
                          <span
                            key={chip}
                            className={`inline-flex px-2.5 py-1 rounded-full font-label text-[10px] tracking-wider transition-colors duration-[400ms] ease-out ${
                              isLumora
                                ? isLast
                                  ? 'bg-[#00C8F8] text-[#050D38] font-bold'
                                  : 'bg-white/10 text-white/95 border border-[#00C8F8]/25'
                                : isLast
                                  ? 'bg-coral-accent text-forest-deep'
                                  : 'bg-forest-card border border-dark-outline text-surface-white'
                            }`}
                          >
                            {chip}
                          </span>
                        );
                      })}
                    </div>

                    <div className="pt-1">
                      <a
                        href="#contacto"
                        onClick={() => onSelectPlan?.(activeSlide.preselectValue)}
                        className={`btn-sheen min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                          isLumora
                            ? 'bg-[#00C8F8] hover:bg-[#33D6FF] text-[#050D38] font-bold'
                            : 'bg-lime-electric text-forest-deep'
                        }`}
                      >
                        <span>{activeSlide.ctaLabel}</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer z-30 (Topmost): Floating Pill Badge (makipos.la) adapting smoothly to Lumora IA / Maki theme */}
              <div
                className={`reveal-item reveal-delay-3 ${reveal.isVisible ? 'is-visible' : ''} relative z-30 mt-4 flex justify-center sm:mt-0 sm:block sm:absolute sm:bottom-1 sm:left-8`}
              >
                <div
                  className="inline-flex transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.9), calc(var(--py, 0px) * -0.55), 0)',
                  }}
                >
                  <div
                    className={`animate-drift-b bg-surface-white border-2 rounded-full px-5 py-2 shadow-lg transition-all duration-[400ms] ease-out hover:-translate-y-1 hover:shadow-xl cursor-default ${
                      isLumora ? 'border-[#00C8F8]' : 'border-emerald-brand'
                    }`}
                  >
                    <span
                      className={`font-title text-title-md tracking-tight transition-colors duration-[400ms] ease-out ${
                        isLumora ? 'text-[#000B7A]' : 'text-forest-deep'
                      }`}
                    >
                      makipos.la
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
