import { IMAGES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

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
          {/* Left: Signature Frame A (Stepped Square + Rectangle Mask) with layered reveal & pointer parallax */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px] mx-auto pt-4 pb-6 pr-4 sm:pr-6">
              {/* Solid Emerald Backing Block */}
              <div
                className={`reveal-item reveal-scale ${reveal.isVisible ? 'is-visible' : ''} absolute top-0 right-0 w-[68%] h-[92%]`}
              >
                <div
                  className="w-full h-full bg-emerald-brand rounded-xl transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.7), calc(var(--py, 0px) * -0.7), 0)',
                  }}
                />
              </div>

              {/* Stepped Silhouette Photo Frame */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-[90%] aspect-[4/5]`}
              >
                <div className="w-full h-full p6-stepped-mask rounded-lg overflow-hidden shadow-2xl bg-forest-deep">
                  <SafeImage
                    src={IMAGES.promoHardwareMerchant}
                    alt="Emprendedor recibiendo su kit de punto de venta Maki POS"
                    fallbackIcon="inventory_2"
                    fallbackTitle="Kit Emprendedor Maki"
                    className="w-full h-full object-cover object-[50%_15%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* 3 Floating Lime Pill Tags with staggered entrance & parallax separation */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} absolute top-[24%] left-1 sm:left-0 z-20`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.9), calc(var(--py, 0px) * 0.8), 0)',
                  }}
                >
                  <span className="animate-float-soft inline-block px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                    OPTIMIZA
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-3 ${reveal.isVisible ? 'is-visible' : ''} absolute top-[54%] left-[34%] sm:left-[38%] z-20`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * 0.65), 0)',
                  }}
                >
                  <span className="animate-float-soft-delayed inline-block px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                    CRECE
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-4 ${reveal.isVisible ? 'is-visible' : ''} absolute bottom-[12%] right-1 sm:right-0 z-20`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.75), calc(var(--py, 0px) * -0.65), 0)',
                  }}
                >
                  <span className="animate-float-soft inline-block px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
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
