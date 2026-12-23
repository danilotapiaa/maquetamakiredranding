import { Fragment, useState } from 'react';
import type { CSSProperties } from 'react';
import { Printer } from 'lucide-react';
import { INTEGRATIONS, IntegrationItem, IntegrationLogoAsset } from '../data/makiData';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';

function OfficialBrandImage({ logo }: { logo: IntegrationLogoAsset }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={
          logo.fallbackClassName ??
          'font-label text-xs font-bold text-forest-deep whitespace-nowrap'
        }
      >
        {logo.fallbackLabel}
      </span>
    );
  }

  return (
    <img
      src={logo.src}
      alt={logo.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={logo.imgFilter ? { filter: logo.imgFilter } : undefined}
      className={logo.className}
    />
  );
}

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

  const badgeContainerClass =
    item.badgeContainerClass ??
    'h-12 px-3.5 rounded-2xl bg-white shadow-sm flex items-center justify-center gap-2.5 w-fit';

  return (
    <div
      style={{ '--reveal-delay': `${index * 45}ms` } as CSSProperties}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} h-full`}
    >
      <article
        ref={cardRef}
        {...tiltHandlers}
        className="spotlight-card group bg-forest-card border border-dark-outline rounded-lg p-gutter-md flex flex-col gap-3 h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-lime-electric/75 hover:shadow-[0_14px_30px_rgba(19,208,102,0.2)]"
      >
        <div
          className={`${badgeContainerClass} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:shadow-[0_6px_18px_rgba(187,244,59,0.28)]`}
        >
          {item.isHardwareIcon ? (
            <Printer className="w-6 h-6 text-[#003B2A]" aria-hidden="true" />
          ) : (
            item.logos?.map((logo, logoIdx) => (
              <Fragment key={logo.src}>
                {item.showLogoDivider && logoIdx > 0 && (
                  <span aria-hidden="true" className="h-5 w-px bg-gray-200 mx-1 shrink-0" />
                )}
                <OfficialBrandImage logo={logo} />
              </Fragment>
            ))
          )}
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-title text-title-md text-surface-white transition-colors duration-200 group-hover:text-lime-electric">
            {item.title}
          </h3>
          <p className="font-body text-label-sm text-sage-muted text-pretty">{item.desc}</p>
        </div>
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
            INTEGRACIONES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-surface-white text-balance mb-gutter-sm">
            Integrado con las herramientas y equipos que ya usas
          </h2>
          <p className="font-body text-body-md text-sage-muted">
            Conecta tu negocio con el SRI, medios de pago, mensajería, tu contabilidad y los equipos de tu punto de venta, sin complicaciones.
          </p>
        </div>

        <div
          ref={gridReveal.ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
        >
          {INTEGRATIONS.map((item, idx) => (
            <IntegrationCard
              key={item.slug}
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
