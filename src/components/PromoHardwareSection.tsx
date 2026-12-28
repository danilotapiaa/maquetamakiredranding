import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { CheckCircle2, Gift, QrCode, Sparkles, Stamp, Wallet } from 'lucide-react';
import { FIDELIZACION_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

interface PromoHardwareSectionProps {
  onSelectPlan: (planName: string) => void;
}

const LOYALTY_BENEFITS = [
  'Cashback en cada compra',
  'Sellos digitales',
  'Gift cards y cupones',
  'Sin descargar ninguna app',
  'Tarjetas editables',
];

const CAROUSEL_INTERVAL_MS = 4000;

function LoyaltyWalletVisual() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#123D2F] text-surface-white overflow-hidden select-none">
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

      <div className="relative z-10 w-full h-full flex flex-col justify-between pt-20 pb-14 px-5 sm:px-6 gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-label text-[10px] sm:text-[11px] tracking-wider text-[#E8FAD8] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#13D066]" />
            Fidelización Maki
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#BBF43B] font-label">
            <Wallet className="w-3.5 h-3.5" />
            Apple &amp; Google Wallet
          </span>
        </div>

        <div className="w-full rounded-2xl bg-[#07261C] border-2 border-[#1C4F3D] p-3.5 shadow-xl flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#1C4F3D]">
            <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-[#E8FAD8]">
              <Sparkles className="w-3.5 h-3.5 text-[#BBF43B]" />
              Tarjeta con tu marca
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#13D066]/20 text-[#BBF43B] font-label text-[10px]">
              <CheckCircle2 className="w-3 h-3 text-[#13D066]" />
              Registro QR
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((stamp) => (
              <div
                key={stamp}
                className={`h-8 rounded-lg flex items-center justify-center border ${
                  stamp <= 4
                    ? 'bg-[#13D066]/25 border-[#BBF43B]/60 text-[#BBF43B]'
                    : 'bg-[#1C4F3D]/50 border-[#2A624E] text-[#9DD2BA]'
                }`}
              >
                <Stamp className="w-4 h-4" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-[9px] font-label text-[#9DD2BA] uppercase">Cashback acumulado</p>
              <p className="font-display text-lg text-[#BBF43B] leading-tight">Listo para canjear</p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#0B3125]/90 border border-[#1C4F3D] p-2.5 sm:p-3 flex flex-col gap-1">
            <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </span>
            <p className="font-title text-xs text-surface-white leading-tight">Gift cards y cupones</p>
          </div>
          <div className="rounded-xl bg-[#0B3125]/90 border border-[#1C4F3D] p-2.5 sm:p-3 flex flex-col gap-1">
            <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#13D066] inline-flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
            <p className="font-title text-xs text-surface-white leading-tight">Sin descargar apps</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PromoHardwareSection({ onSelectPlan }: PromoHardwareSectionProps) {
  const reveal = useScrollReveal(0.15);
  const { ref: parallaxRef, parallaxHandlers } = usePointerParallax<HTMLDivElement>(18);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FIDELIZACION_SLIDES.length);
    }, CAROUSEL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activePills = (FIDELIZACION_SLIDES[activeSlide] ?? FIDELIZACION_SLIDES[0]).pills;

  return (
    <section aria-label="Fidelización de clientes Maki" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div
        ref={reveal.ref}
        className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10"
      >
        <div
          ref={parallaxRef}
          {...parallaxHandlers}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left: Signature P6 Stepped Frame with 4-Photo Cross-Fade Carousel (strict z-0 / z-10 / z-30) */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Smooth rounded P6 stepped/L-shaped SVG clipPath carving an upper-left bay for OPTIMIZA */}
            <svg aria-hidden="true" className="absolute w-0 h-0 pointer-events-none">
              <defs>
                <clipPath id="maki-p6-step" clipPathUnits="objectBoundingBox">
                  <path d="M 0.37,0 H 0.92 Q 1,0 1,0.065 V 0.935 Q 1,1 0.92,1 H 0.08 Q 0,1 0,0.935 V 0.215 Q 0,0.155 0.075,0.155 H 0.255 Q 0.305,0.155 0.305,0.105 V 0.06 Q 0.305,0 0.37,0 Z" />
                </clipPath>
              </defs>
            </svg>

            <div className="relative isolate w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[470px] mx-auto pt-5 pb-9 px-3 sm:px-5">
              {/* Layer z-0: Emerald #13D066 Geometric Backing tucked cleanly behind bottom-left (zero right-edge stripe bleed) */}
              <div
                aria-hidden="true"
                className={`reveal-item reveal-scale ${reveal.isVisible ? 'is-visible' : ''} absolute z-0 pointer-events-none bottom-4 left-0 sm:left-1 w-[74%] h-[74%]`}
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

              {/* Layer z-10: Stepped P6 Multi-Image Cross-Fade Frame (pauses on hover, preserves smooth scale/parallax) */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} group relative z-10 w-[94%] ml-auto aspect-[4/5] drop-shadow-[0_24px_38px_rgba(0,59,42,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015]`}
              >
                <div
                  className="relative w-full h-full overflow-hidden bg-forest-deep"
                  style={{ clipPath: 'url(#maki-p6-step)' }}
                >
                  {FIDELIZACION_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <div
                        key={slide.id}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'opacity-100 scale-[1.04] z-10'
                            : 'opacity-0 scale-100 z-0 pointer-events-none'
                        }`}
                      >
                        <SafeImage
                          src={slide.src}
                          fallbackSrc={slide.fallbackSrc}
                          alt={slide.alt}
                          className={slide.positionClass}
                          fallback={<LoyaltyWalletVisual />}
                        />
                      </div>
                    );
                  })}

                  {/* Bottom dark-green scrim for discreet dot controls & pill legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent"
                  />

                  {/* Discreet minimal dot controls anchored cleanly at bottom-left of the P6 frame */}
                  <div
                    role="tablist"
                    aria-label="Galería de Fidelización Maki"
                    className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-forest-deep/65 backdrop-blur-md border border-surface-white/15"
                  >
                    {FIDELIZACION_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Ver imagen ${idx + 1} de Fidelización`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                            isActive
                              ? 'w-5 bg-lime-electric'
                              : 'w-2 bg-surface-white/55 hover:bg-surface-white'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Layer z-30: 3 Floating Electric-Lime Pills synced to active carousel slide with staggered swap */}
              <div
                className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} absolute top-6 left-1 sm:top-7 sm:left-2 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * 0.9), calc(var(--py, 0px) * 0.8), 0)',
                  }}
                >
                  <span className="animate-drift-a inline-flex items-center justify-center min-w-[96px] sm:min-w-[108px] text-center whitespace-nowrap px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-bold uppercase tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
                    <span
                      key={`tl-${activeSlide}`}
                      style={{ '--pill-delay': '0ms' } as CSSProperties}
                      className="animate-pill-swap"
                    >
                      {activePills.topLeft}
                    </span>
                  </span>
                </span>
              </div>

              <div
                className={`reveal-item reveal-delay-3 ${reveal.isVisible ? 'is-visible' : ''} absolute top-[18%] right-0 sm:top-[16%] sm:right-0 z-30`}
              >
                <span
                  className="inline-block transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * 0.65), 0)',
                  }}
                >
                  <span className="animate-drift-b inline-flex items-center justify-center min-w-[96px] sm:min-w-[108px] text-center whitespace-nowrap px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-bold uppercase tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
                    <span
                      key={`tr-${activeSlide}`}
                      style={{ '--pill-delay': '70ms' } as CSSProperties}
                      className="animate-pill-swap"
                    >
                      {activePills.topRight}
                    </span>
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
                  <span className="animate-drift-c inline-flex items-center justify-center min-w-[96px] sm:min-w-[108px] text-center whitespace-nowrap px-3.5 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-bold uppercase tracking-wider shadow-lg transition-transform duration-200 hover:scale-105 cursor-default">
                    <span
                      key={`br-${activeSlide}`}
                      style={{ '--pill-delay': '140ms' } as CSSProperties}
                      className="animate-pill-swap"
                    >
                      {activePills.bottomRight}
                    </span>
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
              NUEVO: FIDELIZACIÓN DE CLIENTES MAKI
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-forest-deep text-balance">
              Haz que tus clientes vuelvan con cashback y sellos digitales
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
              Tus clientes llevan su tarjeta en Apple Wallet o Google Wallet, con el logo de tu negocio. Se registran con un QR y acumulan en cada compra.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pt-1">
              {LOYALTY_BENEFITS.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-forest-deep font-label text-label-lg">
                  <span className="material-symbols-outlined text-forest-deep shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 w-full flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#contacto"
                onClick={() => onSelectPlan('Fidelización')}
                className="btn-sheen min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Quiero fidelizar clientes</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="bg-black border border-white/15 rounded-[10px] px-3.5 py-2 inline-flex items-center gap-2.5 shadow-sm h-[44px] hover:opacity-90 transition-opacity">
                  <img
                    src="https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Wallet_Icon.svg"
                    alt="Apple Wallet"
                    className="h-6 w-auto object-contain shrink-0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-[10px] text-white/90 font-normal leading-none">
                      Agregar a
                    </span>
                    <span className="text-[14px] text-white font-semibold tracking-tight leading-tight">
                      Apple Wallet
                    </span>
                  </div>
                </div>

                <div className="bg-[#1F1F1F] border border-white/15 rounded-full px-4 py-2 inline-flex items-center gap-2.5 shadow-sm h-[44px] hover:opacity-90 transition-opacity">
                  <img
                    src="https://commons.wikimedia.org/wiki/Special:FilePath/Google_Wallet_icon.svg"
                    alt="Google Wallet"
                    className="h-6 w-auto object-contain shrink-0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-[10px] text-white/90 font-normal leading-none">
                      Agregar a
                    </span>
                    <span className="text-[14px] text-white font-semibold tracking-tight leading-tight">
                      Google Wallet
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
