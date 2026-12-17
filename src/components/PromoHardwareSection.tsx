import { useState } from 'react';
import { IMAGES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PromoHardwareSectionProps {
  onSelectPlan: (planName: string) => void;
}

const PROMO_BULLETS = [
  'Instalación en 24 horas',
  'Migración de catálogo gratis',
  'Firma electrónica incluida',
  'Soporte directo por WhatsApp',
];

export function PromoHardwareSection({ onSelectPlan }: PromoHardwareSectionProps) {
  const [imgError, setImgError] = useState(false);
  const reveal = useScrollReveal(0.15);
  const { ref: parallaxRef, parallaxHandlers } = usePointerParallax<HTMLDivElement>(18);

  return (
    <section aria-label="Promoción destacada Kit POS" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div
        ref={reveal.ref}
        className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10"
      >
        <div
          ref={parallaxRef}
          {...parallaxHandlers}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left: Signature Frame A (Strict relative isolate z-0 / z-10 / z-30 layering) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative isolate w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[460px] mx-auto pt-6 pb-8 pl-3 pr-5 sm:pl-4 sm:pr-7">
              {/* Layer z-0: Solid Emerald #13D066 Geometric Backing Shape */}
              <div
                aria-hidden="true"
                className={`reveal-item reveal-scale ${reveal.isVisible ? 'is-visible' : ''} absolute z-0 pointer-events-none top-0 right-0 w-[72%] h-[88%]`}
              >
                <div
                  className="w-full h-full bg-emerald-brand rounded-3xl transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.7), calc(var(--py, 0px) * -0.7), 0)',
                  }}
                />
              </div>

              {/* Layer z-10: Clean Rounded Visual Frame (no harsh top-left cutout artifact) */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-[92%] aspect-[4/5]`}
              >
                <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-forest-deep border border-dark-outline/40">
                  {imgError ? (
                    <div
                      role="img"
                      aria-label="Emprendedor recibiendo su kit de punto de venta Maki POS"
                      className="w-full h-full bg-gradient-to-br from-forest-deep via-forest-card to-forest-deep text-surface-white px-7 py-16 flex flex-col items-center justify-center gap-3 text-center"
                    >
                      <span className="w-14 h-14 rounded-full bg-lime-electric/15 border border-lime-electric/40 text-lime-electric inline-flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                          inventory_2
                        </span>
                      </span>
                      <span className="font-title text-title-md text-surface-white">
                        Kit Emprendedor Maki
                      </span>
                      <span className="font-body text-label-sm text-sage-muted max-w-[24ch] text-pretty">
                        Emprendedor recibiendo su kit de punto de venta Maki POS
                      </span>
                    </div>
                  ) : (
                    <img
                      src={IMAGES.promoHardwareMerchant}
                      alt="Emprendedor recibiendo su kit de punto de venta Maki POS"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-[50%_15%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                    />
                  )}
                </div>
              </div>

              {/* Layer z-30: 3 Floating Electric-Lime Pills anchored cleanly on safe outer edges */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} absolute top-2 left-0 sm:top-3 sm:-left-1 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.9), calc(var(--py, 0px) * 0.8), 0)',
                  }}
                >
                  <span className="animate-float-soft inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                    OPTIMIZA
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-3 ${reveal.isVisible ? 'is-visible' : ''} absolute top-11 right-0 sm:top-14 sm:-right-1 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * 0.65), 0)',
                  }}
                >
                  <span className="animate-float-soft-delayed inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                    CRECE
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-4 ${reveal.isVisible ? 'is-visible' : ''} absolute bottom-2 right-1 sm:bottom-3 sm:right-2 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.75), calc(var(--py, 0px) * -0.65), 0)',
                  }}
                >
                  <span className="animate-float-soft inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                    GESTIONA
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Promo Copy & CTA */}
          <div
            className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} lg:col-span-6 flex flex-col items-start gap-4`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coral-accent text-forest-deep font-label text-[11px] sm:text-label-sm">
              OFERTA DE LANZAMIENTO · KIT EMPRENDEDOR
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-forest-deep text-balance">
              Equipa tu local hoy con software + hardware listo para vender
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
              Inicia tu punto de venta sin complicaciones técnicas: incluye configuración SRI, capacitación personalizada y soporte técnico local en Ecuador y Perú.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pt-1">
              {PROMO_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-forest-deep font-label text-label-lg">
                  <span className="material-symbols-outlined text-forest-deep shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 w-full sm:w-auto">
              <a
                href="#contacto"
                onClick={() => onSelectPlan('Kit Emprendedor + Software POS')}
                className="btn-sheen min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Solicitar promoción ahora</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
