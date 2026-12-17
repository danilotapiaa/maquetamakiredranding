import { useState } from 'react';
import { SERVICES, ServiceTabKey } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ServicesSection() {
  const [activeKey, setActiveKey] = useState<ServiceTabKey>('pos');
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal();

  const currentService = SERVICES.find((s) => s.key === activeKey) ?? SERVICES[0];

  return (
    <section id="servicios" className="bg-surface-neutral py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} flex flex-col md:flex-row md:items-end justify-between gap-5 lg:gap-6 mb-8`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-label text-label-sm text-forest-deep bg-surface-mint px-3.5 py-1 rounded-full mb-2">
              ECOSISTEMA MODULAR
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance">
              Un sistema diseñado para cada etapa de tu operación
            </h2>
          </div>

          {/* 5 Interactive Service Tabs */}
          <div
            role="tablist"
            aria-label="Servicios de Maki POS"
            className="flex flex-wrap justify-center sm:inline-flex items-center gap-1.5 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm w-full sm:w-auto"
          >
            {SERVICES.map((srv) => {
              const isSelected = srv.key === activeKey;
              return (
                <button
                  key={srv.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(srv.key)}
                  className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-full font-label text-xs sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-tab-slide cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                    isSelected
                      ? 'bg-forest-deep text-surface-white'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  {srv.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          ref={gridReveal.ref}
          className={`reveal-item ${gridReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch`}
        >
          {/* Left Main Feature Cards (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            {/* Hero Bento Card */}
            <article className="sm:col-span-2 bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 transition-transform duration-state-change hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm mb-3">
                    <span className={`w-2 h-2 rounded-full ${currentService.dotClass}`} aria-hidden="true" />
                    <span>{currentService.badge}</span>
                  </span>
                  <h3 className="font-headline text-2xl sm:text-headline-md text-forest-deep text-balance">
                    {currentService.title}
                  </h3>
                </div>
                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-forest-deep text-lime-electric inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px] sm:text-[24px]" aria-hidden="true">
                    {currentService.icon}
                  </span>
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentService.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-light-outline">
                {currentService.features.map((feat) => (
                  <div key={feat.title} className="p-3 rounded-md bg-surface-neutral">
                    <p className="font-label text-label-lg text-forest-deep">{feat.title}</p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Secondary Bento Cards */}
            {currentService.subCards.map((sub) => (
              <article
                key={sub.title}
                className="bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-2.5 transition-transform duration-state-change hover:-translate-y-1"
              >
                <span className="material-symbols-outlined text-forest-deep text-[28px]" aria-hidden="true">
                  {sub.icon}
                </span>
                <div>
                  <h4 className="font-title text-title-md text-forest-deep mb-1">{sub.title}</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">{sub.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Right: Signature Frame C (Floating Logo Tab Card) (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative bg-forest-deep rounded-xl border-2 border-lime-electric/70 p-5 sm:p-6 pt-12 flex flex-col justify-between h-full shadow-xl mt-8 lg:mt-0">
              {/* Overlapping White Rounded Maki Logo Badge straddling top-right border */}
              <div className="absolute -top-6 right-4 sm:right-6 bg-surface-white border-2 border-forest-deep rounded-md px-4 py-2.5 flex items-center gap-2 shadow-lg">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-forest-deep">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 18V12.5C4 11.4 4.9 10.5 6 10.5C7.1 10.5 8 9.6 8 8.5V6H10.5V10.5C10.5 11.6 9.6 12.5 8.5 12.5C7.4 12.5 6.5 13.4 6.5 14.5V18H4Z"
                      fill="#BBF43B"
                    />
                    <rect x="10.75" y="10.5" width="2.5" height="7.5" rx="1.25" fill="#BBF43B" />
                    <path
                      d="M20 18V12.5C20 11.4 19.1 10.5 18 10.5C16.9 10.5 16 9.6 16 8.5V6H13.5V10.5C13.5 11.6 14.4 12.5 15.5 12.5C16.6 12.5 17.5 13.4 17.5 14.5V18H20Z"
                      fill="#BBF43B"
                    />
                  </svg>
                </span>
                <span className="font-display text-title-md text-forest-deep tracking-tight">maki</span>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl sm:text-headline-md text-surface-white leading-tight text-balance">
                  <span className="text-lime-electric">Crecemos contigo</span> para que tengas el control de tu negocio
                </h3>
                <p className="font-body text-body-md text-sage-muted">
                  Activa módulos adicionales cuando los necesites sin cambiar de plataforma ni perder tu historial.
                </p>
                <div className="pt-1">
                  <a
                    href="#planes"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:scale-[1.02]"
                  >
                    <span>Compara planes ahora</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              {/* 5 Isometric Lime Wireframe Icons */}
              <div
                className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-5 sm:pt-6 mt-6 border-t border-dark-outline"
                aria-label="Iconos del ecosistema Maki"
              >
                <div className="flex flex-col items-center gap-1" title="Ubicaciones">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="24" cy="14" r="7" />
                    <path d="M24 21V31" />
                    <polygon points="14,33 24,28 34,33 24,38" />
                    <path d="M14 33V37L24 42L34 37V33" />
                  </svg>
                </div>
                <div className="flex flex-col items-center gap-1" title="Delivery">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="14" cy="34" r="4" />
                    <circle cx="34" cy="34" r="4" />
                    <path d="M14 34L18 22H26L30 34" />
                    <path d="M26 22L29 14H33" />
                    <rect x="10" y="18" width="9" height="6" rx="1" />
                  </svg>
                </div>
                <div className="flex flex-col items-center gap-1" title="Inventario">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" />
                    <path d="M10 16L24 24L38 16" />
                    <path d="M24 24V40" />
                    <path d="M17 12L31 20" />
                    <path d="M31 12L17 20" />
                  </svg>
                </div>
                <div className="flex flex-col items-center gap-1" title="Logística">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="8,20 22,12 34,19 20,27" />
                    <path d="M8 20V31L20 38V27" />
                    <path d="M20 38L34 30V19" />
                    <path d="M34 24L40 27V33L34 36" />
                  </svg>
                </div>
                <div className="flex flex-col items-center gap-1" title="Tienda">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-8 h-8 sm:w-10 sm:h-10"
                    fill="none"
                    stroke="#BBF43B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="10,22 24,14 38,22 24,30" />
                    <path d="M10 22L14 34L24 40L34 34L38 22" />
                    <path d="M18 18V10L30 17V25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
