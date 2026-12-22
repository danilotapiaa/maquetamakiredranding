import { useState, useRef, useLayoutEffect, useCallback, useEffect } from 'react';
import {
  FACTURACION_PLANS,
  RESTAURANTE_PLANS,
  VENDOR_PLANS,
  FacturacionPlan,
  PlanCategory,
  TierPlan,
} from '../data/makiData';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
  requestedCategory?: { category: PlanCategory; tick: number } | null;
}

const PLAN_TABS: { key: PlanCategory; label: string }[] = [
  { key: 'facturacion', label: 'Facturación' },
  { key: 'restaurante', label: 'Restaurante' },
  { key: 'vendor', label: 'Vendor' },
];

function FacturacionCard({
  plan,
  withFirma,
  onSelectPlan,
}: {
  plan: FacturacionPlan;
  withFirma: boolean;
  onSelectPlan: (planName: string) => void;
}) {
  const { ref: cardRef, tiltHandlers } = useInteractiveTilt<HTMLElement>({
    maxTilt: 2.2,
    enableTilt: false,
  });
  const displayPrice = withFirma ? plan.firmaPrice : plan.soloPrice;

  if (plan.popular) {
    return (
      <article
        ref={cardRef}
        {...tiltHandlers}
        className="spotlight-card bg-forest-deep text-surface-white border-2 border-lime-electric rounded-lg p-5 flex flex-col justify-between gap-5 shadow-xl relative transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,59,42,0.28)]"
      >
        <div>
          <span className="badge-shimmer inline-block px-3 py-1 rounded-full bg-lime-electric text-forest-deep font-label text-label-sm mb-2">
            MÁS POPULAR
          </span>
          <h3 className="font-title text-title-md text-surface-white">{plan.name}</h3>
          <p className="font-body text-label-sm text-sage-muted mb-3">{plan.subtitle}</p>
          <p className="font-display text-3xl xl:text-[32px] leading-tight text-lime-electric tabular-nums whitespace-nowrap">
            <span key={`${plan.id}-${withFirma ? 'firma' : 'solo'}`} className="animate-price-pop">
              {displayPrice}
            </span>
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
          className="btn-sheen min-h-[44px] inline-flex items-center justify-center w-full text-center py-2.5 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Elegir plan
        </a>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      {...tiltHandlers}
      className="spotlight-card spotlight-card-light bg-surface-white border border-light-outline rounded-lg p-5 flex flex-col justify-between gap-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg hover:border-emerald-brand/60"
    >
      <div>
        <h3 className="font-title text-title-md text-forest-deep">{plan.name}</h3>
        <p className="font-body text-label-sm text-light-on-surface-variant mb-3">
          {plan.subtitle}
        </p>
        <p className="font-display text-3xl xl:text-[32px] leading-tight text-forest-deep tabular-nums whitespace-nowrap">
          <span key={`${plan.id}-${withFirma ? 'firma' : 'solo'}`} className="animate-price-pop">
            {displayPrice}
          </span>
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
}

function TierCard({
  plan,
  onSelectPlan,
}: {
  plan: TierPlan;
  onSelectPlan: (planName: string) => void;
}) {
  const { ref: cardRef, tiltHandlers } = useInteractiveTilt<HTMLElement>({
    maxTilt: 2.2,
    enableTilt: false,
  });

  if (plan.highlighted) {
    return (
      <article
        ref={cardRef}
        {...tiltHandlers}
        className="spotlight-card bg-forest-deep text-surface-white border-2 border-lime-electric rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,59,42,0.28)]"
      >
        <div>
          {plan.badgeText && (
            <span className="badge-shimmer inline-block px-3 py-1 rounded-full bg-lime-electric text-forest-deep font-label text-label-sm mb-2">
              {plan.badgeText}
            </span>
          )}
          <h3 className="font-title text-title-lg text-surface-white">{plan.name}</h3>
          <p className="font-body text-body-md text-sage-muted mb-4">{plan.subtitle}</p>
          <p className="font-display text-3xl xl:text-[34px] leading-tight text-lime-electric tabular-nums whitespace-nowrap">
            {plan.price}
          </p>
          <p className="font-label text-label-sm text-sage-muted mb-5">{plan.priceSuffix}</p>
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
          className="btn-sheen min-h-[44px] inline-flex items-center justify-center w-full text-center py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Solicitar demo
        </a>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      {...tiltHandlers}
      className="spotlight-card spotlight-card-light bg-surface-white border border-light-outline rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg hover:border-emerald-brand/60"
    >
      <div>
        <h3 className="font-title text-title-lg text-forest-deep">{plan.name}</h3>
        <p className="font-body text-body-md text-light-on-surface-variant mb-4">{plan.subtitle}</p>
        <p className="font-display text-3xl xl:text-[34px] leading-tight text-forest-deep tabular-nums whitespace-nowrap">
          {plan.price}
        </p>
        <p className="font-label text-label-sm text-light-on-surface-variant mb-5">{plan.priceSuffix}</p>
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
  );
}

export function PlansSection({ onSelectPlan, requestedCategory }: PlansSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PlanCategory>('facturacion');
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const [withFirma, setWithFirma] = useState(false);
  const reveal = useScrollReveal();

  useEffect(() => {
    if (!requestedCategory) return;
    setActiveCategory((prev) => {
      if (prev === requestedCategory.category) return prev;
      const prevIdx = PLAN_TABS.findIndex((t) => t.key === prev);
      const nextIdx = PLAN_TABS.findIndex((t) => t.key === requestedCategory.category);
      setDirection(nextIdx >= prevIdx ? 'right' : 'left');
      return requestedCategory.category;
    });
  }, [requestedCategory]);

  // Sliding active tab indicator for the 3 categories
  const catListRef = useRef<HTMLDivElement | null>(null);
  const catRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [catPill, setCatPill] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const updateCatPill = useCallback(() => {
    const el = catRefs.current[activeCategory];
    if (!el) return;
    setCatPill({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      ready: true,
    });
  }, [activeCategory]);

  useLayoutEffect(() => {
    updateCatPill();
    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateCatPill();
      });
    }

    const listEl = catListRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateCatPill);
      return () => {
        cancelled = true;
        window.removeEventListener('resize', updateCatPill);
      };
    }

    const ro = new ResizeObserver(updateCatPill);
    ro.observe(listEl);
    PLAN_TABS.forEach((tab) => {
      const btn = catRefs.current[tab.key];
      if (btn) ro.observe(btn);
    });

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [updateCatPill]);

  // Sliding thumb for Solo Facturación vs Facturación + Firma Electrónica
  const toggleRef = useRef<HTMLDivElement | null>(null);
  const soloBtnRef = useRef<HTMLButtonElement | null>(null);
  const firmaBtnRef = useRef<HTMLButtonElement | null>(null);
  const [toggleThumb, setToggleThumb] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const updateToggleThumb = useCallback(() => {
    const activeBtn = withFirma ? firmaBtnRef.current : soloBtnRef.current;
    if (!activeBtn) return;
    setToggleThumb({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [withFirma]);

  useLayoutEffect(() => {
    if (activeCategory !== 'facturacion') return;
    updateToggleThumb();
    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateToggleThumb();
      });
    }

    const el = toggleRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateToggleThumb);
      return () => {
        cancelled = true;
        window.removeEventListener('resize', updateToggleThumb);
      };
    }

    const ro = new ResizeObserver(updateToggleThumb);
    ro.observe(el);
    if (soloBtnRef.current) ro.observe(soloBtnRef.current);
    if (firmaBtnRef.current) ro.observe(firmaBtnRef.current);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [activeCategory, updateToggleThumb]);

  const currentIdx = PLAN_TABS.findIndex((t) => t.key === activeCategory);

  const handleCategoryChange = (nextKey: PlanCategory, nextIdx: number) => {
    if (nextKey === activeCategory) return;
    setDirection(nextIdx > currentIdx ? 'right' : 'left');
    setActiveCategory(nextKey);
  };

  return (
    <section id="planes" className="bg-surface-neutral py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-7 sm:mb-8`}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm mb-2">
            PLANES CLAROS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance mb-2.5">
            Elige el plan ideal para la etapa de tu negocio
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Precios anuales en USD (+ IVA). Cambia de categoría para comparar Facturación Electrónica, Restaurante o Vendor.
          </p>

          {/* 3 Plan Tabs with pixel-exact gliding active pill */}
          <div
            ref={catListRef}
            role="tablist"
            aria-label="Categorías de planes"
            className="relative isolate flex flex-wrap justify-center sm:inline-flex items-center gap-1.5 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm mt-6 w-full sm:w-auto max-w-full"
          >
            {catPill.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 z-0 rounded-xl sm:rounded-full bg-forest-deep shadow-sm transition-[transform,width,top,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  top: `${catPill.top}px`,
                  width: `${catPill.width}px`,
                  height: `${catPill.height}px`,
                  transform: `translateX(${catPill.left}px)`,
                }}
              />
            )}
            {PLAN_TABS.map((tab, idx) => {
              const isSelected = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    catRefs.current[tab.key] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(tab.key, idx)}
                  className={`relative z-10 flex-1 sm:flex-initial min-h-[42px] px-5 py-2 rounded-xl sm:rounded-full font-label text-xs sm:text-label-lg text-center whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                    isSelected
                      ? 'text-surface-white'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PANEL 1: FACTURACIÓN */}
        {activeCategory === 'facturacion' && (
          <div
            key="panel-facturacion"
            className={direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'}
          >
            {/* Fluid Sliding Toggle: Solo facturación vs Con firma electrónica */}
            <div className="flex justify-center mb-7 sm:mb-8">
              <div
                ref={toggleRef}
                className="relative isolate flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-1.5 sm:gap-2 bg-surface-white p-1.5 rounded-2xl sm:rounded-full border border-light-outline shadow-sm"
              >
                {toggleThumb.ready && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 z-0 rounded-xl sm:rounded-full bg-lime-electric shadow-sm transition-[transform,width,top,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      top: `${toggleThumb.top}px`,
                      width: `${toggleThumb.width}px`,
                      height: `${toggleThumb.height}px`,
                      transform: `translateX(${toggleThumb.left}px)`,
                    }}
                  />
                )}
                <button
                  ref={soloBtnRef}
                  type="button"
                  aria-pressed={!withFirma}
                  onClick={() => setWithFirma(false)}
                  className={`relative z-10 w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full font-label text-label-lg text-center sm:whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    !withFirma
                      ? 'text-forest-deep'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  <span className="relative z-10">Solo facturación</span>
                </button>
                <button
                  ref={firmaBtnRef}
                  type="button"
                  aria-pressed={withFirma}
                  onClick={() => setWithFirma(true)}
                  className={`relative z-10 w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full font-label text-label-lg text-center sm:whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    withFirma
                      ? 'text-forest-deep'
                      : 'text-light-on-surface-variant hover:text-forest-deep'
                  }`}
                >
                  <span className="relative z-10">Con firma electrónica</span>
                </button>
              </div>
            </div>

            {/* 6 Facturación Cards in a balanced 3x2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
              {FACTURACION_PLANS.map((plan) => (
                <FacturacionCard
                  key={plan.id}
                  plan={plan}
                  withFirma={withFirma}
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </div>

            <p className="mt-6 text-center font-body text-label-sm text-light-on-surface-variant">
              Usuario adicional $15 + IVA (pago anual). Aplican términos y condiciones.
            </p>
          </div>
        )}

        {/* PANEL 2: RESTAURANTE (4 cards) */}
        {activeCategory === 'restaurante' && (
          <div
            key="panel-restaurante"
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch ${
              direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'
            }`}
          >
            {RESTAURANTE_PLANS.map((plan) => (
              <TierCard key={plan.id} plan={plan} onSelectPlan={onSelectPlan} />
            ))}
          </div>
        )}

        {/* PANEL 3: VENDOR (3 cards + footnote) */}
        {activeCategory === 'vendor' && (
          <div
            key="panel-vendor"
            className={direction === 'right' ? 'animate-panel-right' : 'animate-panel-left'}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
              {VENDOR_PLANS.map((plan) => (
                <TierCard key={plan.id} plan={plan} onSelectPlan={onSelectPlan} />
              ))}
            </div>
            <p className="mt-6 text-center font-body text-label-sm text-light-on-surface-variant">
              El precio varía según el número de ítems. Arranque único de $200 a $500 + IVA.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
