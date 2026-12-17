import { CheckCircle2, Monitor, Printer, QrCode, Wifi } from 'lucide-react';
import { FALLBACK_IMAGES, IMAGES } from '../data/makiData';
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

function HardwareKitVisual() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#123D2F] text-surface-white overflow-hidden select-none">
      {/* Ambient emerald & lime lighting + subtle dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 18%, rgba(19, 208, 102, 0.2), transparent 52%), radial-gradient(circle at 80% 82%, rgba(187, 244, 59, 0.14), transparent 54%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(232, 250, 216, 0.8) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Safe inner margins so OPTIMIZA, CRECE, and GESTIONA z-30 pills never touch text */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between pt-20 pb-14 px-5 sm:px-6 gap-3.5">
        {/* Top hardware kit label */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-label text-[10px] sm:text-[11px] tracking-wider text-[#E8FAD8] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#13D066]" />
            Kit Emprendedor Maki
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#BBF43B] font-label">
            <Wifi className="w-3.5 h-3.5" />
            Plug &amp; Play
          </span>
        </div>

        {/* Center: Sleek POS Terminal Visual */}
        <div className="flex flex-col items-center">
          <div className="w-full rounded-2xl bg-[#07261C] border-2 border-[#1C4F3D] p-3 sm:p-3.5 shadow-xl">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#1C4F3D]">
              <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-[#E8FAD8]">
                <Monitor className="w-3.5 h-3.5 text-[#BBF43B]" />
                Terminal POS Táctil
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#13D066]/20 text-[#BBF43B] font-label text-[10px]">
                <CheckCircle2 className="w-3 h-3 text-[#13D066]" />
                SRI OK
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-7 space-y-1.5">
                <div className="h-2.5 w-4/5 rounded bg-[#1C4F3D]" />
                <div className="h-2 w-3/5 rounded bg-[#1C4F3D]/80" />
                <div className="flex gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-[#1C4F3D] text-[10px] font-label text-[#E8FAD8]">
                    Efectivo
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#13D066]/20 text-[10px] font-label text-[#BBF43B]">
                    QR / Tarjeta
                  </span>
                </div>
              </div>
              <div className="col-span-5 rounded-xl bg-[#1C4F3D]/80 border border-[#BBF43B]/35 p-2 text-right">
                <p className="text-[9px] font-label text-[#9DD2BA] uppercase">Cobro listo</p>
                <p className="font-display text-lg sm:text-xl text-[#BBF43B] tabular-nums leading-tight">
                  $48.50
                </p>
              </div>
            </div>
          </div>
          {/* Minimal terminal stand */}
          <div className="w-12 h-2.5 bg-[#1C4F3D] rounded-b-md" />
          <div className="w-24 h-1.5 bg-[#2A624E] rounded-full" />
        </div>

        {/* Bottom: 80mm Thermal Printer + QR Scanner Companion Modules */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#0B3125]/90 border border-[#1C4F3D] p-2.5 sm:p-3 flex flex-col gap-1.5">
            <span className="w-8 h-8 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center">
              <Printer className="w-4 h-4" />
            </span>
            <p className="font-title text-xs text-surface-white leading-tight">Térmica 80mm</p>
            <p className="text-[10px] text-[#9DD2BA] leading-snug">Corte automático · USB/LAN</p>
          </div>

          <div className="rounded-xl bg-[#0B3125]/90 border border-[#1C4F3D] p-2.5 sm:p-3 flex flex-col gap-1.5">
            <span className="w-8 h-8 rounded-lg bg-[#1C4F3D] text-[#13D066] inline-flex items-center justify-center">
              <QrCode className="w-4 h-4" />
            </span>
            <p className="font-title text-xs text-surface-white leading-tight">Lector QR / 2D</p>
            <p className="text-[10px] text-[#9DD2BA] leading-snug">Escaneo rápido de barras</p>
          </div>
        </div>
      </div>
    </div>
  );
}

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
          {/* Left: Signature P6 Stepped Frame A (Strict relative isolate z-0 / z-10 / z-30 layering) */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Smooth rounded P6 stepped/L-shaped SVG clipPath carving an upper-left bay for OPTIMIZA */}
            <svg aria-hidden="true" className="absolute w-0 h-0 pointer-events-none">
              <defs>
                <clipPath id="maki-p6-step" clipPathUnits="objectBoundingBox">
                  <path d="M 0.37,0 H 0.92 Q 1,0 1,0.065 V 0.935 Q 1,1 0.92,1 H 0.08 Q 0,1 0,0.935 V 0.215 Q 0,0.155 0.075,0.155 H 0.255 Q 0.305,0.155 0.305,0.105 V 0.06 Q 0.305,0 0.37,0 Z" />
                </clipPath>
              </defs>
            </svg>

            <div className="relative isolate w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[470px] mx-auto pt-6 pb-8 pl-3 pr-5 sm:pl-4 sm:pr-7">
              {/* Layer z-0: Solid Emerald #13D066 Geometric Backing Shape with breathing shift */}
              <div
                aria-hidden="true"
                className={`reveal-item reveal-scale ${reveal.isVisible ? 'is-visible' : ''} absolute z-0 pointer-events-none top-0 right-0 w-[72%] h-[88%]`}
              >
                <div
                  className="w-full h-full transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.7), calc(var(--py, 0px) * -0.7), 0)',
                  }}
                >
                  <div className="animate-backing-breathe w-full h-full bg-emerald-brand rounded-3xl shadow-md" />
                </div>
              </div>

              {/* Layer z-10: Stepped P6 Photo Frame with real merchant photo + Ken Burns motion */}
              <div
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} relative z-10 w-[92%] aspect-[4/5] drop-shadow-[0_24px_38px_rgba(0,59,42,0.22)]`}
              >
                <div
                  className="relative w-full h-full overflow-hidden bg-forest-deep"
                  style={{ clipPath: 'url(#maki-p6-step)' }}
                >
                  <SafeImage
                    src={IMAGES.promoHardwareMerchant}
                    fallbackSrc={FALLBACK_IMAGES.promoHardwareMerchant}
                    alt="Emprendedor operando su punto de venta Maki POS con sonrisa y control total"
                    className="animate-ken-burns object-[50%_15%]"
                    fallback={<HardwareKitVisual />}
                  />
                  {/* Subtle bottom dark-green scrim to anchor bottom pill */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/55 via-forest-deep/15 to-transparent"
                  />
                </div>
              </div>

              {/* Layer z-30: 3 Floating Electric-Lime Pills with independent phase-offset drifts & tactile hover pop */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} absolute top-6 left-0 sm:top-7 sm:left-0 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.9), calc(var(--py, 0px) * 0.8), 0)',
                  }}
                >
                  <span className="animate-drift-a inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
                    OPTIMIZA
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-3 ${reveal.isVisible ? 'is-visible' : ''} absolute top-[18%] right-0 sm:top-[16%] sm:-right-1 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * 0.65), 0)',
                  }}
                >
                  <span className="animate-drift-b inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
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
                  <span className="animate-drift-c inline-block px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-lime-electric text-forest-deep font-label tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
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
