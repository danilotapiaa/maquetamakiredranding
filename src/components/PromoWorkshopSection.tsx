import { useState, useRef, useEffect, useCallback } from 'react';
import { IMAGES, PROMO2_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function PromoWorkshopSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const [imgError, setImgError] = useState(false);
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
              {/* Layer z-0: Offset Thin Electric-Lime Rounded Square Outline */}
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
                  <div className="animate-float-soft w-full h-full rounded-3xl border-2 border-lime-electric" />
                </div>
              </div>

              {/* Layer z-10: Main Visual Frame (Comunidad Maki POS) */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-full sm:ml-auto sm:w-[84%] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-forest-deep border border-dark-outline/50`}
              >
                {imgError ? (
                  <div
                    role="img"
                    aria-label="Emprendedor participando en taller virtual Maki POS"
                    className="w-full h-full bg-gradient-to-br from-forest-deep via-forest-card to-forest-deep text-surface-white p-6 sm:p-7 sm:pl-[46%] flex flex-col items-center sm:items-end justify-center sm:justify-between text-center sm:text-right gap-3"
                  >
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-lime-electric/15 border border-lime-electric/40 text-lime-electric inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[26px] sm:text-[30px]" aria-hidden="true">
                        groups
                      </span>
                    </span>
                    <div className="flex flex-col items-center sm:items-end gap-1.5">
                      <span className="font-title text-title-md text-surface-white">
                        Comunidad Maki POS
                      </span>
                      <span className="font-body text-label-sm text-sage-muted max-w-[22ch] text-pretty">
                        Sesiones en vivo de facturación, inventario y crecimiento comercial.
                      </span>
                    </div>
                  </div>
                ) : (
                  <img
                    src={IMAGES.promoWorkshopMerchant}
                    alt="Emprendedor participando en taller virtual Maki POS"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  />
                )}
              </div>

              {/* Layer z-20: Floating Dark-Green #003B2A Card with Thin White Border & Coral Badge */}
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
                    className={`bg-forest-deep text-surface-white rounded-2xl border border-surface-white/80 p-4 shadow-2xl flex flex-col gap-3 ${
                      direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
                    }`}
                  >
                    <span className="font-label text-label-sm text-sage-muted tracking-wider">
                      {activeSlide.eyebrow}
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

              {/* Layer z-30 (Topmost): Floating White/Emerald Pill Badge (makipos.la) */}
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
                  <div className="animate-float-soft-delayed bg-surface-white border-2 border-emerald-brand rounded-full px-5 py-2 shadow-lg">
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
