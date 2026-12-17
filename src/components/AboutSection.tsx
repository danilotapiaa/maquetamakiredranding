import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

function AnimatedCounter({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const duration = 900;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              setValue(Math.floor(progress * target));
              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              } else {
                setValue(target);
              }
            };
            rafId = requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return <span ref={elRef}>{value.toLocaleString('es-EC')}</span>;
}

export function AboutSection() {
  const reveal = useScrollReveal();

  return (
    <section id="nosotros" className="bg-surface-mint py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center`}
        >
          {/* Left Storytelling + KPIs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-surface-white text-forest-deep font-label text-label-sm mb-2">
                RESPALDADOS POR FENIX CORP DESDE 1997
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance mb-2.5">
                Tecnología empresarial diseñada para el ritmo real de tu comercio
              </h2>
              <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
                Nacimos de la experiencia de FENIX Corp impulsando miles de empresas en Ecuador y Perú. Maki traduce más de dos décadas de ingeniería contable y tributaria en una plataforma ágil, intuitiva y lista para escalar contigo.
              </p>
            </div>

            {/* Animated KPI Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-surface-white rounded-lg p-3.5 sm:p-4 border border-light-outline min-w-0">
                <p className="font-display text-2xl sm:text-headline-md text-forest-deep tabular-nums leading-tight">
                  <AnimatedCounter target={28} />+
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  Años de respaldo
                </p>
              </div>
              <div className="bg-surface-white rounded-lg p-3.5 sm:p-4 border border-light-outline min-w-0">
                <p className="font-display text-2xl sm:text-headline-md text-forest-deep tabular-nums leading-tight">
                  <AnimatedCounter target={4500} />+
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  Negocios activos
                </p>
              </div>
              <div className="bg-surface-white rounded-lg p-3.5 sm:p-4 border border-light-outline min-w-0">
                <p className="font-display text-2xl sm:text-headline-md text-forest-deep tabular-nums leading-tight">
                  <AnimatedCounter target={12} />M+
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  Docs SRI emitidos
                </p>
              </div>
              <div className="bg-surface-white rounded-lg p-3.5 sm:p-4 border border-light-outline min-w-0">
                <p className="font-display text-2xl sm:text-headline-md text-forest-deep tabular-nums leading-tight">
                  99.9%
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  Disponibilidad nube
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <article className="bg-surface-white rounded-lg p-4 sm:p-5 border border-light-outline">
                <h3 className="font-title text-title-md text-forest-deep mb-1">Nuestra Misión</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Empoderar a dueños de negocios centralizando ventas, contabilidad y operación diaria en una plataforma simple.
                </p>
              </article>
              <article className="bg-surface-white rounded-lg p-4 sm:p-5 border border-light-outline">
                <h3 className="font-title text-title-md text-forest-deep mb-1">Nuestra Visión</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Ser el ecosistema comercial líder para PYMES en Latinoamérica, acompañando cada paso desde la primera caja hasta múltiples sucursales.
                </p>
              </article>
            </div>
          </div>

          {/* Right Isometric Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border-2 border-forest-deep/15 bg-surface-mint shadow-lg">
              <SafeImage
                src={IMAGES.aboutIsometricHub}
                alt="Ilustración isométrica del ecosistema comercial Maki POS"
                fallbackIcon="hub"
                fallbackTitle="Ecosistema Maki POS"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              <div className="bg-forest-deep text-surface-white rounded-md py-2.5 px-1.5 sm:py-3 sm:px-2 min-w-0">
                <p className="font-label text-[11px] sm:text-label-sm text-lime-electric truncate">
                  INTEGRAL
                </p>
                <p className="font-body text-[11px] sm:text-label-sm text-sage-muted leading-snug mt-0.5">
                  Todo en un lugar
                </p>
              </div>
              <div className="bg-forest-deep text-surface-white rounded-md py-2.5 px-1.5 sm:py-3 sm:px-2 min-w-0">
                <p className="font-label text-[11px] sm:text-label-sm text-lime-electric truncate">
                  INTUITIVA
                </p>
                <p className="font-body text-[11px] sm:text-label-sm text-sage-muted leading-snug mt-0.5">
                  Cero curva larga
                </p>
              </div>
              <div className="bg-forest-deep text-surface-white rounded-md py-2.5 px-1.5 sm:py-3 sm:px-2 min-w-0">
                <p className="font-label text-[11px] sm:text-label-sm text-lime-electric truncate">
                  SEGURA
                </p>
                <p className="font-body text-[11px] sm:text-label-sm text-sage-muted leading-snug mt-0.5">
                  Respaldo continuo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
