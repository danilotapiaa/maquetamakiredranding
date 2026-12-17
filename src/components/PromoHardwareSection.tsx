import { IMAGES } from '../data/makiData';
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
  const reveal = useScrollReveal();

  return (
    <section aria-label="Promoción destacada Kit POS" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center`}
        >
          {/* Left: Signature Frame A (Stepped Square + Rectangle Mask) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px] mx-auto pt-4 pb-6 pr-4 sm:pr-6">
              {/* Solid Emerald Backing Block */}
              <div className="absolute top-0 right-0 w-[68%] h-[92%] bg-emerald-brand rounded-xl" />

              {/* Stepped Silhouette Photo Frame */}
              <div className="relative z-10 w-[90%] aspect-[4/5] p6-stepped-mask rounded-lg overflow-hidden shadow-2xl bg-forest-deep">
                <SafeImage
                  src={IMAGES.promoHardwareMerchant}
                  alt="Emprendedor recibiendo su kit de punto de venta Maki POS"
                  fallbackIcon="inventory_2"
                  fallbackTitle="Kit Emprendedor Maki"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 3 Floating Lime Pill Tags */}
              <span className="animate-float-soft absolute top-[24%] left-1 sm:left-0 z-20 px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                OPTIMIZA
              </span>
              <span className="animate-float-soft-delayed absolute top-[54%] left-[34%] sm:left-[38%] z-20 px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                CRECE
              </span>
              <span className="animate-float-soft absolute bottom-[12%] right-1 sm:right-0 z-20 px-3 py-1 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg">
                GESTIONA
              </span>
            </div>
          </div>

          {/* Right: Promo Copy & CTA */}
          <div className="lg:col-span-6 flex flex-col items-start gap-4">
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
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:scale-[1.02]"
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
