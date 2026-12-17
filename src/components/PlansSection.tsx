import { useState } from 'react';
import { FACTURACION_PLANS, RESTAURANTE_PLANS, VENDOR_PLANS, TierPlan } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';

type PlanCategory = 'facturacion' | 'restaurante' | 'vendor';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

const PLAN_TABS: { key: PlanCategory; label: string }[] = [
  { key: 'facturacion', label: 'Facturación' },
  { key: 'restaurante', label: 'Restaurante' },
  { key: 'vendor', label: 'Vendor' },
];

function TierPlansGrid({
  plans,
  onSelectPlan,
}: {
  plans: TierPlan[];
  onSelectPlan: (planName: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
      {plans.map((plan) =>
        plan.highlighted ? (
          <article
            key={plan.id}
            className="bg-forest-deep text-surface-white border-2 border-lime-electric rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-xl transition-transform duration-state-change hover:-translate-y-1"
          >
            <div>
              {plan.badgeText && (
                <span className="inline-block px-3 py-1 rounded-full bg-lime-electric text-forest-deep font-label text-label-sm mb-2">
                  {plan.badgeText}
                </span>
              )}
              <h3 className="font-title text-title-lg text-surface-white">{plan.name}</h3>
              <p className="font-body text-body-md text-sage-muted mb-4">{plan.subtitle}</p>
              <p className="font-display text-display-lg-mobile lg:text-display-lg text-lime-electric tabular-nums whitespace-nowrap">
                {plan.price}
              </p>
              <p className="font-label text-label-sm text-sage-muted mb-5">+ IVA / año</p>
              <ul className="space-y-2.5 text-body-md text-sage-muted">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-[18px] text-lime-electric shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#contacto"
              onClick={() => onSelectPlan(plan.preselectValue)}
              className="min-h-[44px] inline-flex items-center justify-center w-full text-center py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              Solicitar demo
            </a>
          </article>
        ) : (
          <article
            key={plan.id}
            className="bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6 transition-transform duration-state-change hover:-translate-y-1"
          >
            <div>
              <h3 className="font-title text-title-lg text-forest-deep">{plan.name}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant mb-4">{plan.subtitle}</p>
              <p className="font-display text-display-lg-mobile lg:text-display-lg text-forest-deep tabular-nums whitespace-nowrap">
                {plan.price}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant mb-5">+ IVA / año</p>
              <ul className="space-y-2.5 text-body-md text-light-on-surface-variant">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-[18px] text-forest-deep shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#contacto"
              onClick={() => onSelectPlan(plan.preselectValue)}
              className="min-h-[44px] inline-flex items-center justify-center w-full text-center py-3 rounded-full border border-forest-deep text-forest-deep font-label text-label-lg hover:bg-surface-mint transition-colors"
            >
              Solicitar demo
            </a>
          </article>
        ),
      )}
    </div>
  );
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PlanCategory>('facturacion');
  const [withFirma, setWithFirma] = useState(false);
  const reveal = useScrollReveal();

  return (
    <section id="planes" className="bg-surface-neutral py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-7 sm:mb-8`}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm mb-2">
            PLANES TRANSPARENTES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance mb-2.5">
            Elige el plan ideal para la etapa de tu negocio
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Precios claros en USD (+ IVA). Cambia de categoría para comparar Facturación Electrónica, Restaurantes o Vendor.
          </p>

          {/* 3 Plan Tabs */}
          <div
            role="tablist"
            aria-label="Categorías de planes"
            className="flex flex-wrap justify-center sm:inline-flex items-center gap-1.5 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm mt-6 w-full sm:w-auto max-w-full"
          >
            {PLAN_TABS.map((tab) => {
              const isSelected = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`flex-1 sm:flex-initial min-h-[42px] px-3 sm:px-5 py-2 rounded-xl sm:rounded-full font-label text-xs sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-tab-slide cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                    isSelected
                      ? 'bg-forest-deep text-surface-white'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PANEL 1: FACTURACIÓN */}
        {activeCategory === 'facturacion' && (
          <div>
            {/* Pill Toggle: Solo Facturación vs Facturación + Firma Electrónica */}
            <div className="flex justify-center mb-7 sm:mb-8">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-1.5 sm:gap-2 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm">
                <button
                  type="button"
                  aria-pressed={!withFirma}
                  onClick={() => setWithFirma(false)}
                  className={`w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 sm:px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full font-label text-label-lg text-center sm:whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    !withFirma
                      ? 'bg-lime-electric text-forest-deep'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  Solo Facturación
                </button>
                <button
                  type="button"
                  aria-pressed={withFirma}
                  onClick={() => setWithFirma(true)}
                  className={`w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 sm:px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full font-label text-label-lg text-center sm:whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    withFirma
                      ? 'bg-lime-electric text-forest-deep'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  Facturación + Firma Electrónica
                </button>
              </div>
            </div>

            {/* 5 Facturación Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5 items-stretch">
              {FACTURACION_PLANS.map((plan) => {
                const displayPrice = withFirma ? plan.firmaPrice : plan.soloPrice;
                if (plan.popular) {
                  return (
                    <article
                      key={plan.id}
                      className="bg-forest-deep text-surface-white border-2 border-lime-electric rounded-lg p-5 flex flex-col justify-between gap-5 shadow-xl relative transition-transform duration-state-change hover:-translate-y-1"
                    >
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-lime-electric text-forest-deep font-label text-label-sm mb-2">
                          MÁS POPULAR
                        </span>
                        <h3 className="font-title text-title-md text-surface-white">{plan.name}</h3>
                        <p className="font-body text-label-sm text-sage-muted mb-3">{plan.subtitle}</p>
                        <p className="font-display text-3xl xl:text-[32px] leading-tight text-lime-electric tabular-nums whitespace-nowrap">
                          {displayPrice}
                        </p>
                        <p className="font-label text-label-sm text-sage-muted mb-4">+ IVA / año</p>
                        <ul className="space-y-2 text-body-md text-sage-muted">
                          {plan.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span
                                className="material-symbols-outlined text-[16px] text-lime-electric shrink-0 mt-1"
                                aria-hidden="true"
                              >
                                check
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href="#contacto"
                        onClick={() => onSelectPlan(plan.preselectValue)}
                        className="min-h-[44px] inline-flex items-center justify-center w-full text-center py-2.5 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg hover:opacity-95 transition-opacity"
                      >
                        Elegir plan
                      </a>
                    </article>
                  );
                }

                return (
                  <article
                    key={plan.id}
                    className="bg-surface-white border border-light-outline rounded-lg p-5 flex flex-col justify-between gap-5 transition-transform duration-state-change hover:-translate-y-1"
                  >
                    <div>
                      <h3 className="font-title text-title-md text-forest-deep">{plan.name}</h3>
                      <p className="font-body text-label-sm text-light-on-surface-variant mb-3">
                        {plan.subtitle}
                      </p>
                      <p className="font-display text-3xl xl:text-[32px] leading-tight text-forest-deep tabular-nums whitespace-nowrap">
                        {displayPrice}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant mb-4">+ IVA / año</p>
                      <ul className="space-y-2 text-body-md text-light-on-surface-variant">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span
                              className="material-symbols-outlined text-[16px] text-forest-deep shrink-0 mt-1"
                              aria-hidden="true"
                            >
                              check
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href="#contacto"
                      onClick={() => onSelectPlan(plan.preselectValue)}
                      className="min-h-[44px] inline-flex items-center justify-center w-full text-center py-2.5 rounded-full border border-forest-deep text-forest-deep font-label text-label-lg hover:bg-surface-mint transition-colors"
                    >
                      Elegir plan
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* PANEL 2: RESTAURANTE */}
        {activeCategory === 'restaurante' && (
          <TierPlansGrid plans={RESTAURANTE_PLANS} onSelectPlan={onSelectPlan} />
        )}

        {/* PANEL 3: VENDOR */}
        {activeCategory === 'vendor' && (
          <TierPlansGrid plans={VENDOR_PLANS} onSelectPlan={onSelectPlan} />
        )}
      </div>
    </section>
  );
}
