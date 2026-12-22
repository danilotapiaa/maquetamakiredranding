import { useEffect, useRef, useState } from 'react';
import { COMMUNITY_PHOTOS } from '../data/makiData';
import { CountUpEasing, useCountUp } from '../hooks/useCountUp';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

interface MetricBarCardProps {
  target: number;
  suffix: string;
  label: string;
  contextLabel: string;
  barPercent: number;
  accentColor: string;
  duration: number;
  easing: CountUpEasing;
  delayClass: string;
  isVisible: boolean;
}

function MetricBarCard({
  target,
  suffix,
  label,
  contextLabel,
  barPercent,
  accentColor,
  duration,
  easing,
  delayClass,
  isVisible,
}: MetricBarCardProps) {
  const { ref: countRef, displayValue } = useCountUp({
    target,
    suffix,
    duration,
    easing,
    trigger: isVisible,
    thousandsSeparator: '.',
    threshold: 0.25,
  });
  const { ref: tiltRef, tiltHandlers } = useInteractiveTilt<HTMLDivElement>({
    maxTilt: 2.8,
    enableTilt: true,
    scaleOnHover: 1.015,
  });

  return (
    <div className={`reveal-item ${delayClass} ${isVisible ? 'is-visible' : ''} min-w-0 h-full`}>
      <div
        ref={tiltRef}
        {...tiltHandlers}
        className="spotlight-card spotlight-card-light group bg-surface-white rounded-xl p-4 sm:p-5 border border-light-outline h-full flex flex-col justify-between gap-3.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-emerald-brand/65 hover:shadow-[0_14px_30px_rgba(0,59,42,0.1)]"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-3xl sm:text-[36px] text-forest-deep tabular-nums leading-none tracking-tight">
              <span ref={countRef}>{displayValue}</span>
            </p>
            <p className="font-title text-sm sm:text-base text-forest-deep mt-1.5 leading-snug">
              {label}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        {/* Didactic Animated Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center text-[11px] font-label text-light-on-surface-variant">
            <span>{contextLabel}</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-surface-neutral border border-light-outline/60 overflow-hidden">
            <div
              className="h-full rounded-full transition-[width,transform,filter] duration-[2000ms] ease-out origin-left group-hover:scale-y-115 group-hover:brightness-105"
              style={{
                width: isVisible ? `${barPercent}%` : '0%',
                background: `linear-gradient(90deg, #003B2A 0%, ${accentColor} 100%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const reveal = useScrollReveal(0.1);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (metricsVisible) return;
    const el = metricsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setMetricsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [metricsVisible]);

  return (
    <section id="nosotros" className="bg-surface-mint py-10 sm:py-14 lg:py-16 overflow-x-clip">
      <div ref={reveal.ref} className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Part 1: Compact Editorial Header */}
        <div
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-7 sm:mb-9`}
        >
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 rounded-full bg-surface-white text-forest-deep font-label text-label-sm mb-2.5 shadow-2xs">
              PARTE DE GRUPO FENIX CORP
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance">
              Más control, mejor atención y menos errores en tu negocio
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
              Maki es parte de Grupo Fenix Corp. Ayudamos a los negocios a facturar, vender y administrar su día a día de forma rápida, simple y moderna. No es solo un punto de venta: es más control y una mejor atención para tus clientes.
            </p>
          </div>
        </div>

        {/* Interactive Didactic Metric Bars (triggered at threshold 0.25 when metric cards enter viewport) */}
        <div
          ref={metricsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10"
        >
          <MetricBarCard
            target={25}
            suffix=""
            label="Años de FENIX"
            contextLabel="Trayectoria corporativa"
            barPercent={88}
            accentColor="#13D066"
            duration={2400}
            easing="gentleEaseOut"
            delayClass="reveal-delay-1"
            isVisible={metricsVisible}
          />
          <MetricBarCard
            target={15000}
            suffix="+"
            label="Usuarios activos"
            contextLabel="Comunidad activa"
            barPercent={96}
            accentColor="#BBF43B"
            duration={2200}
            easing="easeOut"
            delayClass="reveal-delay-2"
            isVisible={metricsVisible}
          />
          <MetricBarCard
            target={12}
            suffix="+"
            label="Módulos individuales"
            contextLabel="Ecosistema modular"
            barPercent={82}
            accentColor="#68EAC8"
            duration={2400}
            easing="linear"
            delayClass="reveal-delay-3"
            isVisible={metricsVisible}
          />
          <MetricBarCard
            target={2}
            suffix=""
            label="Países: Ecuador y Perú"
            contextLabel="Cobertura regional"
            barPercent={74}
            accentColor="#FF925A"
            duration={1800}
            easing="discrete"
            delayClass="reveal-delay-4"
            isVisible={metricsVisible}
          />
        </div>
      </div>

      {/* Part 2: Compact, Dynamic People-Photo Marquee Strip */}
      <div
        className={`reveal-item reveal-delay-2 ${reveal.isVisible ? 'is-visible' : ''} marquee-wrapper marquee-fade-mask py-2`}
        aria-label="Comunidad de negocios y emprendedores Maki"
      >
        <div className="marquee-track-left py-1.5">
          {[0, 1].map((halfIdx) => (
            <div
              key={`community-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? true : undefined}
              className="min-w-max shrink-0 flex items-center gap-4 pr-4"
            >
              {[0, 1].map((rep) =>
                COMMUNITY_PHOTOS.map((photo) => (
                  <figure
                    key={`${photo.id}-${halfIdx}-${rep}`}
                    className="group relative h-28 sm:h-36 w-44 sm:w-56 rounded-2xl overflow-hidden border border-forest-deep/12 bg-forest-deep shadow-sm shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-lg hover:border-forest-deep/30"
                  >
                    <SafeImage
                      src={photo.src}
                      fallbackSrc={photo.fallbackSrc}
                      alt={photo.alt}
                      className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${photo.positionClass ?? 'object-center'}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-transparent"
                    />
                    <figcaption className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-white/92 backdrop-blur-sm text-forest-deep font-label text-[11px] shadow-xs truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand shrink-0" aria-hidden="true" />
                        <span className="truncate">{photo.caption}</span>
                      </span>
                    </figcaption>
                  </figure>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
