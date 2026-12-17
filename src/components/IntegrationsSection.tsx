import { INTEGRATIONS } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function IntegrationsSection() {
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal();

  return (
    <section id="integraciones" className="bg-forest-deep text-surface-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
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
          className={`reveal-item ${gridReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md`}
        >
          {INTEGRATIONS.map((item) => (
            <article
              key={item.title}
              className="bg-forest-card border border-dark-outline rounded-lg p-gutter-md flex flex-col gap-2 transition-transform duration-state-change hover:-translate-y-1"
            >
              <span className="material-symbols-outlined text-lime-electric text-[26px]" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="font-title text-title-md text-surface-white">{item.title}</h3>
              <p className="font-body text-label-sm text-sage-muted text-pretty">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
