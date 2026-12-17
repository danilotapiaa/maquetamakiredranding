import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageSquare, Mic, Radio, Share2, Users, Video } from 'lucide-react';
import { FALLBACK_IMAGES, IMAGES, PROMO2_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MAKI_BRAND_ASSETS } from './MakiLogo';
import { SafeImage } from './SafeImage';

function LiveWebinarVisual() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#123D2F] text-surface-white overflow-hidden select-none">
      {/* Subtle ambient depth & grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 24%, rgba(187, 244, 59, 0.14), transparent 52%), radial-gradient(circle at 60% 88%, rgba(19, 208, 102, 0.16), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(232, 250, 216, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(232, 250, 216, 0.5) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Left overlap zone kept visually quiet on sm+ so TALLER VIRTUAL (z-20) never clips content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-4 pb-10 sm:p-5 sm:pl-[44%] gap-2.5">
        {/* Top Live Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF925A]/20 border border-[#FF925A]/55 text-[#FF925A] font-label text-[10px] tracking-wider uppercase">
            <Radio className="w-3 h-3" />
            En vivo
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1C4F3D]/85 border border-[#2A624E] text-[#E8FAD8] font-label text-[10px] tabular-nums">
            <Users className="w-3 h-3 text-[#BBF43B]" />
            124 conectados
          </span>
        </div>

        {/* Center Styled Webinar Demo Screen */}
        <div className="flex-1 rounded-2xl bg-[#07261C]/95 border border-[#1C4F3D] p-3 flex flex-col justify-between gap-2 shadow-xl">
          <div className="flex items-center gap-2">
            <img
              src={MAKI_BRAND_ASSETS.isotipo}
              alt=""
              aria-hidden="true"
              className="w-6 h-6 object-contain rounded-[6px] shrink-0"
            />
            <div className="min-w-0">
              <p className="font-title text-xs text-surface-white truncate">Sesión Demo Maki</p>
              <p className="text-[10px] text-[#9DD2BA] truncate">SRI, inventario y cajas en vivo</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-lg bg-[#1C4F3D]/70 p-2">
              <p className="text-[9px] text-[#9DD2BA]">Facturación</p>
              <p className="font-title text-xs text-[#BBF43B] tabular-nums">0.8s</p>
            </div>
            <div className="rounded-lg bg-[#1C4F3D]/70 p-2">
              <p className="text-[9px] text-[#9DD2BA]">Stock</p>
              <p className="font-title text-xs text-[#13D066] tabular-nums">En vivo</p>
            </div>
            <div className="rounded-lg bg-[#1C4F3D]/70 p-2">
              <p className="text-[9px] text-[#9DD2BA]">Soporte</p>
              <p className="font-title text-xs text-[#E8FAD8]">Q&amp;A</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#1C4F3D]">
            <span className="text-[10px] font-label text-[#E8FAD8] truncate">
              Asesor certificado · EC / PE
            </span>
            <span className="w-2 h-2 rounded-full bg-[#13D066] shrink-0" />
          </div>
        </div>

        {/* Bottom Webinar Controls Bar */}
        <div className="flex items-center justify-end gap-1.5">
          {[
            { icon: Video, active: true, label: 'Video' },
            { icon: Mic, active: true, label: 'Audio' },
            { icon: MessageSquare, active: false, label: 'Chat' },
            { icon: Share2, active: false, label: 'Pantalla' },
          ].map((ctrl) => {
            const Icon = ctrl.icon;
            return (
              <span
                key={ctrl.label}
                aria-hidden="true"
                className={`w-7 h-7 rounded-full inline-flex items-center justify-center border ${
                  ctrl.active
                    ? 'bg-[#1C4F3D] border-[#BBF43B]/45 text-[#BBF43B]'
                    : 'bg-[#0B3125] border-[#1C4F3D] text-[#9DD2BA]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PromoWorkshopSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const reveal = useScrollReveal(0.15);
  const { ref: parallaxRef, parallaxHandlers } = usePointerParallax<HTMLDivElement>(16);

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const activeSlide = PROMO2_SLIDES[activeIndex];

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

  useEffect(() => {
    updatePill();
    const listEl = tabListRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updatePill);
      return () => window.removeEventListener('resize', updatePill);
    }
    const ro = new ResizeObserver(updatePill);
    ro.observe(listEl);
    return () => ro.disconnect();
  }, [updatePill]);

  const handleSlideChange = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 'right' : 'left');
    setActiveIndex(idx);
  };

  return (
    <section aria-label="Campaña y eventos Maki" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div ref={reveal.ref} className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={parallaxRef}
          {...parallaxHandlers}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left: Editorial Campaign Copy & Mini-Switcher (5 cols) */}
          <div
            className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} lg:col-span-5 flex flex-col items-start gap-4`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm">
              COMUNIDAD &amp; CAPACITACIÓN
            </span>

            <div
              key={`promo-copy-${activeSlide.id}`}
              className={`flex flex-col gap-3 ${
                direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
              }`}
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance">
                {activeSlide.headline}
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                {activeSlide.body}
              </p>
            </div>

            {/* 3-Slide Campaign Mini-Switcher with gliding active pill */}
            <div
              ref={tabListRef}
              className="relative flex flex-wrap items-center gap-2 pt-1"
              role="tablist"
              aria-label="Campañas destacadas"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 rounded-full bg-forest-deep shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    width: `${pillStyle.width}px`,
                    height: `${pillStyle.height}px`,
                    transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
                  }}
                />
              )}
              {PROMO2_SLIDES.map((slide, idx) => {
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
                    className={`relative z-10 min-h-[40px] px-4 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                      isSelected
                        ? 'text-surface-white'
                        : 'bg-surface-neutral text-light-on-surface-variant hover:text-forest-deep'
                    }`}
                  >
                    {slide.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Signature Frame B (Strict relative isolate z-0 / z-10 / z-20 / z-30 layering) (7 cols) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <div className="relative isolate w-full max-w-[600px] px-2 pt-4 pb-4 sm:px-0 sm:pt-6 sm:pb-12 sm:pl-16 sm:pr-6">
              {/* Layer z-0: Offset Thin Electric-Lime Rounded Square Outline with floating offset drift */}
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
                  <div className="animate-wireframe-drift w-full h-full rounded-3xl border-2 border-lime-electric" />
                </div>
              </div>

              {/* Layer z-10: Main Visual Frame (Real Smiling Entrepreneur Photo + Ken Burns) */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-full sm:ml-auto sm:w-[84%] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-forest-deep border border-dark-outline/50`}
              >
                <SafeImage
                  src={IMAGES.promoWorkshopMerchant}
                  fallbackSrc={FALLBACK_IMAGES.promoWorkshopMerchant}
                  alt="Emprendedora sonriendo con su laptop en una sesión virtual de capacitación Maki POS"
                  className="animate-ken-burns object-[50%_18%]"
                  fallback={<LiveWebinarVisual />}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/55 via-forest-deep/15 to-transparent"
                />
              </div>

              {/* Layer z-20: Floating Dark-Green #003B2A Card with Crisp White Border & Live Pulsing Coral Dot */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} relative z-20 -mt-8 mx-2 sm:mt-0 sm:mx-0 sm:absolute sm:top-10 sm:left-0 sm:w-[265px]`}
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
                    className={`bg-forest-deep text-surface-white rounded-2xl border border-surface-white/85 p-4 shadow-2xl flex flex-col gap-3 ${
                      direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 font-label text-label-sm text-sage-muted tracking-wider">
                      <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                        <span className="animate-status-pulse absolute inset-0 rounded-full bg-coral-accent opacity-80" />
                        <span className="relative inline-flex w-2 h-2 rounded-full bg-coral-accent" />
                      </span>
                      <span>{activeSlide.eyebrow}</span>
                    </span>
                    <h3 className="font-title text-title-lg text-lime-electric leading-snug">
                      {activeSlide.cardTitle}
                    </h3>
                    <div className="border-t border-dark-outline pt-2 flex items-center justify-between text-surface-white font-label text-label-lg">
                      <span>{activeSlide.date}</span>
                      <span className="text-sage-muted">{activeSlide.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="inline-flex px-3.5 py-1 rounded-full bg-coral-accent text-forest-deep font-label text-label-sm">
                        {activeSlide.badge}
                      </span>
                      <a
                        href="#contacto"
                        className="font-label text-label-sm text-lime-electric underline underline-offset-4 hover:text-surface-white transition-colors"
                      >
                        Reservar cupo
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer z-30 (Topmost): Floating White/Emerald Pill Badge (makipos.la) with smooth hover lift */}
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
                  <div className="animate-drift-b bg-surface-white border-2 border-emerald-brand rounded-full px-5 py-2 shadow-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl cursor-default">
                    <span className="font-title text-title-md text-forest-deep tracking-tight">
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
