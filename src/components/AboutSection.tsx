import type { ReactNode } from 'react';
import { IMAGES } from '../data/makiData';
import { useCountUp } from '../hooks/useCountUp';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

interface KpiCardProps {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  delayClass: string;
  isVisible: boolean;
}

function KpiCard({ target, suffix, decimals = 0, label, delayClass, isVisible }: KpiCardProps) {
  const { ref: countRef, displayValue } = useCountUp({
    target,
    suffix,
    decimals,
    duration: 1200,
    trigger: isVisible,
  });
  const { ref: tiltRef, tiltHandlers } = useInteractiveTilt<HTMLDivElement>({
    maxTilt: 3.2,
    enableTilt: true,
    scaleOnHover: 1.015,
  });

  return (
    <div className={`reveal-item ${delayClass} ${isVisible ? 'is-visible' : ''} min-w-0`}>
      <div
        ref={tiltRef}
        {...tiltHandlers}
        className="spotlight-card spotlight-card-light bg-surface-white rounded-lg p-3.5 sm:p-4 border border-light-outline h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-emerald-brand/55 hover:shadow-md"
      >
        <p className="font-display text-2xl sm:text-headline-md text-forest-deep tabular-nums leading-tight">
          <span ref={countRef}>{displayValue}</span>
        </p>
        <p className="font-label text-label-sm text-light-on-surface-variant mt-1">{label}</p>
      </div>
    </div>
  );
}

interface DarkPillarCardProps {
  title: string;
  subtitle: string;
  delayClass: string;
  isVisible: boolean;
}

function DarkPillarCard({ title, subtitle, delayClass, isVisible }: DarkPillarCardProps) {
  const { ref: tiltRef, tiltHandlers } = useInteractiveTilt<HTMLDivElement>({
    maxTilt: 3.5,
    enableTilt: true,
    scaleOnHover: 1.02,
  });

  return (
    <div className={`reveal-item ${delayClass} ${isVisible ? 'is-visible' : ''} min-w-0`}>
      <div
        ref={tiltRef}
        {...tiltHandlers}
        className="spotlight-card bg-forest-deep text-surface-white rounded-md py-2.5 px-1.5 sm:py-3 sm:px-2 border border-dark-outline/70 h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-lime-electric/60 hover:shadow-lg"
      >
        <p className="font-label text-[11px] sm:text-label-sm text-lime-electric truncate">
          {title}
        </p>
        <p className="font-body text-[11px] sm:text-label-sm text-sage-muted leading-snug mt-0.5">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function TiltFeatureArticle({
  children,
  delayClass,
  isVisible,
}: {
  children: ReactNode;
  delayClass: string;
  isVisible: boolean;
}) {
  const { ref: tiltRef, tiltHandlers } = useInteractiveTilt<HTMLElement>({
    maxTilt: 2.4,
    enableTilt: true,
    scaleOnHover: 1.01,
  });

  return (
    <div className={`reveal-item ${delayClass} ${isVisible ? 'is-visible' : ''}`}>
      <article
        ref={tiltRef}
        {...tiltHandlers}
        className="spotlight-card spotlight-card-light bg-surface-white rounded-lg p-4 sm:p-5 border border-light-outline h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-emerald-brand/50 hover:shadow-md"
      >
        {children}
      </article>
    </div>
  );
}

export function AboutSection() {
  const reveal = useScrollReveal(0.12);

  return (
    <section id="nosotros" className="bg-surface-mint py-10 sm:py-14 lg:py-16">
      <div ref={reveal.ref} className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Storytelling + KPIs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''}`}>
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

            {/* Animated KPI Counters with cursor spotlight & interactive tilt */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <KpiCard
                target={28}
                suffix="+"
                label="Años de respaldo"
                delayClass="reveal-delay-1"
                isVisible={reveal.isVisible}
              />
              <KpiCard
                target={4500}
                suffix="+"
                label="Negocios activos"
                delayClass="reveal-delay-2"
                isVisible={reveal.isVisible}
              />
              <KpiCard
                target={12}
                suffix="M+"
                label="Docs SRI emitidos"
                delayClass="reveal-delay-3"
                isVisible={reveal.isVisible}
              />
              <KpiCard
                target={99.9}
                decimals={1}
                suffix="%"
                label="Disponibilidad nube"
                delayClass="reveal-delay-4"
                isVisible={reveal.isVisible}
              />
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TiltFeatureArticle delayClass="reveal-delay-2" isVisible={reveal.isVisible}>
                <h3 className="font-title text-title-md text-forest-deep mb-1">Nuestra Misión</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Empoderar a dueños de negocios centralizando ventas, contabilidad y operación diaria en una plataforma simple.
                </p>
              </TiltFeatureArticle>
              <TiltFeatureArticle delayClass="reveal-delay-3" isVisible={reveal.isVisible}>
                <h3 className="font-title text-title-md text-forest-deep mb-1">Nuestra Visión</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Ser el ecosistema comercial líder para PYMES en Latinoamérica, acompañando cada paso desde la primera caja hasta múltiples sucursales.
                </p>
              </TiltFeatureArticle>
            </div>
          </div>

          {/* Right Isometric Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div
              className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} rounded-xl overflow-hidden border-2 border-forest-deep/15 bg-surface-mint shadow-lg`}
            >
              <SafeImage
                src={IMAGES.aboutIsometricHub}
                alt="Ilustración isométrica del ecosistema comercial Maki POS"
                fallbackIcon="hub"
                fallbackTitle="Ecosistema Maki POS"
                className="w-full h-auto object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              <DarkPillarCard
                title="INTEGRAL"
                subtitle="Todo en un lugar"
                delayClass="reveal-delay-2"
                isVisible={reveal.isVisible}
              />
              <DarkPillarCard
                title="INTUITIVA"
                subtitle="Cero curva larga"
                delayClass="reveal-delay-3"
                isVisible={reveal.isVisible}
              />
              <DarkPillarCard
                title="SEGURA"
                subtitle="Respaldo continuo"
                delayClass="reveal-delay-4"
                isVisible={reveal.isVisible}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
