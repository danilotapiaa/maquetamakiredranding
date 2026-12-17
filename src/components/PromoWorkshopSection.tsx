import { useState } from 'react';
import { IMAGES, PROMO2_SLIDES } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

export function PromoWorkshopSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reveal = useScrollReveal();

  const activeSlide = PROMO2_SLIDES[activeIndex];

  return (
    <section aria-label="Campaña y eventos Maki" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center`}
        >
          {/* Left: Editorial Campaign Copy & Mini-Switcher (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm">
              COMUNIDAD &amp; CAPACITACIÓN
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance">
              {activeSlide.headline}
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
              {activeSlide.body}
            </p>

            {/* 3-Slide Campaign Mini-Switcher */}
            <div className="flex flex-wrap items-center gap-2 pt-1" role="tablist" aria-label="Campañas destacadas">
              {PROMO2_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-[40px] px-4 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                      isSelected
                        ? 'bg-forest-deep text-surface-white'
                        : 'bg-surface-neutral text-light-on-surface-variant hover:text-forest-deep'
                    }`}
                  >
                    {slide.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Signature Frame B (Offset Wireframe Squares + Overlapping Card) (7 cols) */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px] px-2 pt-4 pb-2 sm:px-0 sm:pt-6 sm:pb-8 sm:pl-16 sm:pr-6">
              {/* Offset Thin Lime-Green Rounded Square Outline behind subject */}
              <div className="animate-float-soft absolute -top-1 right-0 sm:top-0 sm:right-0 w-[55%] h-[50%] sm:w-[52%] sm:h-[58%] rounded-xl border-2 border-lime-electric pointer-events-none" />

              {/* Clean Merchant Photo */}
              <div className="relative z-10 w-full sm:ml-auto sm:w-[86%] aspect-[4/3] rounded-xl overflow-hidden shadow-xl bg-forest-deep">
                <SafeImage
                  src={IMAGES.promoWorkshopMerchant}
                  alt="Emprendedor participando en taller virtual Maki POS"
                  fallbackIcon="groups"
                  fallbackTitle="Comunidad Maki POS"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping #003B2A Card with Thin White Border & Coral Badge */}
              <div className="relative -mt-8 mx-2 sm:mt-0 sm:mx-0 sm:absolute sm:top-10 sm:left-0 z-20 sm:w-[270px] bg-forest-deep text-surface-white rounded-xl border border-surface-white/80 p-4 shadow-2xl flex flex-col gap-3">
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
                    className="font-label text-label-sm text-lime-electric underline underline-offset-4 hover:text-surface-white"
                  >
                    Reservar cupo
                  </a>
                </div>
              </div>

              {/* Floating White Pill with Green Border (makipos.la) */}
              <div className="mt-3 flex justify-center sm:block">
                <div className="animate-float-soft-delayed inline-flex sm:absolute sm:bottom-2 sm:left-8 z-30 bg-surface-white border-2 border-emerald-brand rounded-full px-5 py-2 shadow-lg">
                  <span className="font-title text-title-md text-forest-deep tracking-tight">makipos.la</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
