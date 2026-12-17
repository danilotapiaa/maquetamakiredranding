import type { CSSProperties } from 'react';
import { INTEGRATIONS, IntegrationItem } from '../data/makiData';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';

function IntegrationCard({
  item,
  index,
  isVisible,
}: {
  item: IntegrationItem;
  index: number;
  isVisible: boolean;
}) {
  const { ref: cardRef, tiltHandlers } = useInteractiveTilt<HTMLElement>({
    enableTilt: false,
  });

  return (
    <div
      style={{ '--reveal-delay': `${index * 55}ms` } as CSSProperties}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} h-full`}
    >
      <article
        ref={cardRef}
        {...tiltHandlers}
        className="spotlight-card group bg-forest-card border border-dark-outline rounded-lg p-gutter-md flex flex-col gap-2.5 h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-lime-electric/75 hover:shadow-[0_14px_30px_rgba(19,208,102,0.2)]"
      >
        <span className="w-10 h-10 rounded-lg bg-forest-deep/85 border border-dark-outline inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-lime-electric/65 group-hover:bg-lime-electric/15 group-hover:shadow-[0_0_16px_rgba(187,244,59,0.28)]">
          <span
            className="material-symbols-outlined text-lime-electric text-[24px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-115 group-hover:-rotate-6 group-hover:drop-shadow-[0_0_8px_rgba(187,244,59,0.65)]"
            aria-hidden="true"
          >
            {item.icon}
          </span>
        </span>
        <h3 className="font-title text-title-md text-surface-white transition-colors duration-200 group-hover:text-lime-electric">
          {item.title}
        </h3>
        <p className="font-body text-label-sm text-sage-muted text-pretty">{item.desc}</p>
      </article>
    </div>
  );
}

export function IntegrationsSection() {
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal(0.1);

  return (
    <section id="integraciones" className="bg-forest-deep text-surface-white py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-7 sm:mb-8`}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-forest-card border border-dark-outline text-lime-electric font-label text-label-sm mb-gutter-sm">
            CONECTIVIDAD TOTAL
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-surface-white text-balance mb-gutter-sm">
            Integrado con las herramientas y hardware que ya usas
          </h2>
          <p className="font-body text-body-md text-sage-muted">
            Conecta tu operación comercial con facturación tributaria, tiendas online, mensajería, bancos y periféricos de punto de venta.
          </p>
        </div>

        <div
          ref={gridReveal.ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
        >
          {INTEGRATIONS.map((item, idx) => (
            <IntegrationCard
              key={item.title}
              item={item}
              index={idx}
              isVisible={gridReveal.isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
