import { useEffect, useState } from 'react';
import { ArrowRight, Check, Gift, Minus, ReceiptText, Truck, UtensilsCrossed } from 'lucide-react';
import {
  FACTURACION_PLANS,
  FIDELIZACION_ARRANQUE_ROWS,
  FIDELIZACION_PLANS,
  RESTAURANTE_PLANS,
  VENDOR_PLANS,
  FacturacionPlan,
  FidelizacionPlan,
  PlanCategory,
  TierPlan,
} from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
  requestedCategory?: { category: PlanCategory; tick: number } | null;
}

interface CategoryOption {
  key: PlanCategory;
  title: string;
  description: string;
  startingPrice: string;
  accent: 'lime' | 'mint';
  icon: typeof ReceiptText;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    key: 'facturacion',
    title: 'Facturación Electrónica',
    description: 'Emprendedores y comercios que emiten al SRI',
    startingPrice: 'Desde $4,99/año',
    accent: 'lime',
    icon: ReceiptText,
  },
  {
    key: 'restaurante',
    title: 'Restaurantes y Cafeterías',
    description: 'Mesas, comandas a cocina, caja e inventario',
    startingPrice: 'Desde $150/año',
    accent: 'lime',
    icon: UtensilsCrossed,
  },
  {
    key: 'vendor',
    title: 'Maki Vendor',
    description: 'Distribuidoras y vendedores en ruta con pedidos',
    startingPrice: 'Desde $140/usuario',
    accent: 'mint',
    icon: Truck,
  },
  {
    key: 'fidelizacion',
    title: 'Fidelización',
    description: 'Cashback, sellos, gift cards y cupones en Wallet',
    startingPrice: 'Desde $12/mes',
    accent: 'lime',
    icon: Gift,
  },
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
  const displayPrice = withFirma ? plan.firmaPrice : plan.soloPrice;
  const priceKey = `${plan.id}-${withFirma ? 'firma' : 'solo'}`;

  if (plan.popular) {
    return (
      <article className="relative bg-[#003B2A] text-white border-2 border-[#BBF43B] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 md:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-[#003B2A]/30">
        {/* Subtle inner ambient sheen clipped to card radius */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden"
        >
          <div className="absolute -top-20 -right-16 w-48 h-48 rounded-full bg-[#BBF43B]/12 blur-2xl" />
        </div>

        {/* Floating spotlight pill */}
        <span className="badge-shimmer absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center px-4 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
          MÁS ELEGIDO
        </span>

        <div className="relative z-10 pt-1">
          <h3 className="font-title text-[21px] font-bold text-white tracking-tight">
            {plan.name}
          </h3>
          <p className="font-body text-sm text-[#9DD2BA] mt-1">{plan.subtitle}</p>

          <div className="mt-5">
            <p className="font-display text-[36px] xl:text-[40px] font-extrabold leading-none text-[#BBF43B] tabular-nums tracking-tight whitespace-nowrap">
              <span key={priceKey} className="animate-price-pop">
                {displayPrice}
              </span>
            </p>
            <p className="font-label text-xs font-semibold text-[#9DD2BA] mt-1.5">
              + IVA / año
            </p>
          </div>

          <div className="h-px w-full bg-white/12 my-5" />

          <ul className="space-y-3 text-[15px] text-white/90">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 w-5 h-5 rounded-full bg-[#BBF43B]/18 text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>
                <span className="leading-snug">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#contacto"
          onClick={() => onSelectPlan(plan.preselectValue)}
          className="btn-sheen relative z-10 min-h-[46px] inline-flex items-center justify-center gap-2 w-full text-center px-5 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:scale-[1.015] active:scale-[0.985] shadow-md shadow-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
        >
          <span>Elegir plan</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </article>
    );
  }

  return (
    <article className="relative bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25">
      <div>
        <h3 className="font-title text-[21px] font-bold text-[#003B2A] tracking-tight">
          {plan.name}
        </h3>
        <p className="font-body text-sm text-[#2D5446] mt-1">{plan.subtitle}</p>

        <div className="mt-5">
          <p className="font-display text-[36px] xl:text-[40px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight whitespace-nowrap">
            <span key={priceKey} className="animate-price-pop">
              {displayPrice}
            </span>
          </p>
          <p className="font-label text-xs font-semibold text-[#2D5446]/75 mt-1.5">
            + IVA / año
          </p>
        </div>

        <div className="h-px w-full bg-[#003B2A]/8 my-5" />

        <ul className="space-y-3 text-[15px] text-[#2D5446]">
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <span
                className="mt-0.5 w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.75]" />
              </span>
              <span className="leading-snug">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#contacto"
        onClick={() => onSelectPlan(plan.preselectValue)}
        className="min-h-[46px] inline-flex items-center justify-center w-full text-center px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
      >
        Elegir plan
      </a>
    </article>
  );
}

function TierCard({
  plan,
  accent,
  onSelectPlan,
}: {
  plan: TierPlan;
  accent: 'lime' | 'mint';
  onSelectPlan: (planName: string) => void;
}) {
  const isMint = accent === 'mint';

  if (plan.highlighted) {
    return (
      <article
        className={`relative bg-[#003B2A] text-white border-2 ${
          isMint ? 'border-[#68EAC8]' : 'border-[#BBF43B]'
        } rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 md:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-[#003B2A]/30`}
      >
        {/* Subtle inner ambient sheen clipped to card radius */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden"
        >
          <div
            className={`absolute -top-20 -right-16 w-48 h-48 rounded-full blur-2xl ${
              isMint ? 'bg-[#68EAC8]/14' : 'bg-[#BBF43B]/12'
            }`}
          />
        </div>

        {/* Floating spotlight pill */}
        <span
          className={`badge-shimmer absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center px-4 py-1 rounded-full ${
            isMint ? 'bg-[#68EAC8]' : 'bg-[#BBF43B]'
          } text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md`}
        >
          MÁS ELEGIDO
        </span>

        <div className="relative z-10 pt-1">
          <h3 className="font-title text-[22px] font-bold text-white tracking-tight">
            {plan.name}
          </h3>
          <p className="font-body text-sm text-[#9DD2BA] mt-1">{plan.subtitle}</p>

          <div className="mt-5">
            <p
              className={`font-display text-[32px] xl:text-[36px] font-extrabold leading-none tabular-nums tracking-tight whitespace-nowrap ${
                isMint ? 'text-[#68EAC8]' : 'text-[#BBF43B]'
              }`}
            >
              {plan.price}
            </p>
            <p className="font-label text-xs font-semibold text-[#9DD2BA] mt-1.5">
              {plan.priceSuffix}
            </p>
          </div>

          <div className="h-px w-full bg-white/12 my-5" />

          <ul className="space-y-3 text-[15px] text-white/90">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                    isMint
                      ? 'bg-[#68EAC8]/20 text-[#68EAC8]'
                      : 'bg-[#BBF43B]/18 text-[#BBF43B]'
                  }`}
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>
                <span className="leading-snug">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#contacto"
          onClick={() => onSelectPlan(plan.preselectValue)}
          className={`btn-sheen relative z-10 min-h-[46px] inline-flex items-center justify-center gap-2 w-full text-center px-5 py-3 rounded-full ${
            isMint
              ? 'bg-[#68EAC8] hover:bg-[#82f2d5] focus-visible:ring-[#68EAC8]'
              : 'bg-[#BBF43B] hover:bg-[#c8fa52] focus-visible:ring-[#BBF43B]'
          } text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:scale-[1.015] active:scale-[0.985] shadow-md shadow-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]`}
        >
          <span>Solicitar demo</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </article>
    );
  }

  return (
    <article className="relative bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25">
      <div>
        <h3 className="font-title text-[22px] font-bold text-[#003B2A] tracking-tight">
          {plan.name}
        </h3>
        <p className="font-body text-sm text-[#2D5446] mt-1">{plan.subtitle}</p>

        <div className="mt-5">
          <p className="font-display text-[32px] xl:text-[36px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight whitespace-nowrap">
            {plan.price}
          </p>
          <p className="font-label text-xs font-semibold text-[#2D5446]/75 mt-1.5">
            {plan.priceSuffix}
          </p>
        </div>

        <div className="h-px w-full bg-[#003B2A]/8 my-5" />

        <ul className="space-y-3 text-[15px] text-[#2D5446]">
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                  isMint
                    ? 'bg-[#68EAC8]/25 text-[#003B2A]'
                    : 'bg-[#E8FAD8] text-[#003B2A]'
                }`}
                aria-hidden="true"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.75]" />
              </span>
              <span className="leading-snug">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#contacto"
        onClick={() => onSelectPlan(plan.preselectValue)}
        className="min-h-[46px] inline-flex items-center justify-center w-full text-center px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
      >
        Solicitar demo
      </a>
    </article>
  );
}

function FidelizacionPlanCard({
  plan,
  onSelectPlan,
}: {
  plan: FidelizacionPlan;
  onSelectPlan: (planName: string) => void;
}) {
  if (plan.highlighted) {
    return (
      <article className="relative bg-[#003B2A] text-white border-2 border-[#BBF43B] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 md:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-[#003B2A]/30">
        {/* Subtle inner ambient sheen clipped to card radius */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden"
        >
          <div className="absolute -top-20 -right-16 w-48 h-48 rounded-full bg-[#BBF43B]/12 blur-2xl" />
        </div>

        {/* Floating top pill anchored cleanly on top-right so titles and prices stay aligned */}
        <span className="badge-shimmer absolute -top-3.5 right-6 z-10 inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
          {plan.badgeText ?? 'MÁS COMPLETO'}
        </span>

        <div className="relative z-10 flex flex-col flex-1">
          <span className="font-label text-[11px] font-bold uppercase tracking-wider text-[#9DD2BA]">
            {plan.eyebrow}
          </span>
          <h3 className="font-title text-[22px] font-bold text-white tracking-tight mt-0.5">
            {plan.name}
          </h3>
          <p className="font-body text-sm text-[#9DD2BA] mt-1">{plan.subtitle}</p>

          <div className="mt-5">
            <p className="font-display text-[36px] xl:text-[40px] font-extrabold leading-none text-[#BBF43B] tabular-nums tracking-tight whitespace-nowrap">
              {plan.price}
            </p>
            <p className="font-label text-xs font-semibold text-[#9DD2BA] mt-1.5">
              {plan.priceSuffix}
            </p>
          </div>

          <div className="h-px w-full bg-white/12 my-5" />

          <ul className="space-y-3 text-[15px] text-white/90">
            {plan.features.map((feat) => (
              <li key={feat.label} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 w-5 h-5 rounded-full bg-[#BBF43B]/18 text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>
                <span className="leading-snug">{feat.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <div className="bg-[#BBF43B]/20 text-[#BBF43B] border border-[#BBF43B]/30 text-xs font-semibold rounded-xl px-3.5 py-2 leading-snug">
              {plan.limitNote}
            </div>
          </div>
        </div>

        <a
          href="#contacto"
          onClick={() => onSelectPlan(plan.preselectValue)}
          className="btn-sheen relative z-10 min-h-[46px] inline-flex items-center justify-center gap-2 w-full text-center px-5 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:scale-[1.015] active:scale-[0.985] shadow-md shadow-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
        >
          <span>Elegir plan</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </article>
    );
  }

  return (
    <article className="relative bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25">
      <div className="flex flex-col flex-1">
        <span className="font-label text-[11px] font-bold uppercase tracking-wider text-[#2D5446]/70">
          {plan.eyebrow}
        </span>
        <h3 className="font-title text-[22px] font-bold text-[#003B2A] tracking-tight mt-0.5">
          {plan.name}
        </h3>
        <p className="font-body text-sm text-[#2D5446] mt-1">{plan.subtitle}</p>

        <div className="mt-5">
          <p className="font-display text-[36px] xl:text-[40px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight whitespace-nowrap">
            {plan.price}
          </p>
          <p className="font-label text-xs font-semibold text-[#2D5446]/75 mt-1.5">
            {plan.priceSuffix}
          </p>
        </div>

        <div className="h-px w-full bg-[#003B2A]/8 my-5" />

        <ul className="space-y-3 text-[15px] text-[#2D5446]">
          {plan.features.map((feat) => (
            <li key={feat.label} className="flex items-start gap-2.5">
              {feat.included ? (
                <span
                  className="mt-0.5 w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>
              ) : (
                <span
                  className="mt-0.5 w-5 h-5 rounded-full bg-[#003B2A]/8 text-[#2D5446]/50 inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              )}
              <span
                className={
                  feat.included
                    ? 'leading-snug'
                    : 'leading-snug text-[#2D5446]/55 line-through'
                }
              >
                {feat.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="bg-[#BBF43B]/25 text-[#003B2A] text-xs font-semibold rounded-xl px-3.5 py-2 leading-snug">
            {plan.limitNote}
          </div>
        </div>
      </div>

      <a
        href="#contacto"
        onClick={() => onSelectPlan(plan.preselectValue)}
        className="min-h-[46px] inline-flex items-center justify-center w-full text-center px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
      >
        Elegir plan
      </a>
    </article>
  );
}

export function PlansSection({ onSelectPlan, requestedCategory }: PlansSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PlanCategory>('facturacion');
  const [withFirma, setWithFirma] = useState(false);
  const reveal = useScrollReveal();

  useEffect(() => {
    if (!requestedCategory) return;
    setActiveCategory(requestedCategory.category);
  }, [requestedCategory]);

  const isVendorActive = activeCategory === 'vendor';

  return (
    <section
      id="planes"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4FAF5] via-[#FAFDFB] to-white py-14 sm:py-16 lg:py-20"
    >
      {/* Soft radial lime/mint ambient glow behind the pricing grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[240px] flex justify-center"
      >
        <div
          className={`w-[980px] max-w-[92vw] h-[520px] rounded-full blur-[110px] transition-colors duration-500 ${
            isVendorActive
              ? 'bg-[radial-gradient(ellipse_at_center,rgba(104,234,200,0.24)_0%,rgba(187,244,59,0.1)_48%,transparent_75%)]'
              : 'bg-[radial-gradient(ellipse_at_center,rgba(187,244,59,0.22)_0%,rgba(104,234,200,0.13)_48%,transparent_75%)]'
          }`}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section header */}
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-8 sm:mb-10`}
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-label-sm tracking-wider uppercase mb-3">
            PLANES CLAROS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
            Elige el plan ideal para la etapa de tu negocio
          </h2>
          <p className="font-body text-body-md text-[#2D5446]">
            Precios en USD (+ IVA). Selecciona tu tipo de operación para ver los planes diseñados para ti.
          </p>
        </div>

        {/* 4 Guided Visual Category Selector Cards */}
        <div
          role="tablist"
          aria-label="Categorías de planes"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-10"
        >
          {CATEGORY_OPTIONS.map((category) => {
            const isSelected = activeCategory === category.key;
            const isMint = category.accent === 'mint';
            const IconComponent = category.icon;

            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.key)}
                className={`group text-left rounded-2xl p-5 border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2 ${
                  isSelected
                    ? `bg-[#003B2A] text-white border-[#003B2A] shadow-lg shadow-[#003B2A]/15 ${
                        isMint
                          ? 'ring-1 ring-[#68EAC8]/50'
                          : 'ring-1 ring-[#BBF43B]/45'
                      }`
                    : 'bg-white text-[#003B2A] border-[#003B2A]/12 hover:border-[#003B2A]/30 hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isSelected
                        ? isMint
                          ? 'bg-[#68EAC8] text-[#003B2A]'
                          : 'bg-[#BBF43B] text-[#003B2A]'
                        : 'bg-[#EFF8F2] text-[#003B2A] group-hover:bg-[#E4F6EA]'
                    }`}
                    aria-hidden="true"
                  >
                    <IconComponent className="w-5 h-5 stroke-[2.2]" />
                  </span>

                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-[11px] font-bold whitespace-nowrap tabular-nums transition-colors duration-200 ${
                      isSelected
                        ? isMint
                          ? 'bg-[#68EAC8]/18 text-[#68EAC8]'
                          : 'bg-[#BBF43B]/18 text-[#BBF43B]'
                        : 'bg-[#F2F8F4] text-[#003B2A]/85'
                    }`}
                  >
                    {category.startingPrice}
                  </span>
                </div>

                <h3
                  className={`font-title text-[17px] font-bold leading-snug tracking-tight ${
                    isSelected ? 'text-white' : 'text-[#003B2A]'
                  }`}
                >
                  {category.title}
                </h3>
                <p
                  className={`font-body text-[13px] leading-relaxed mt-1 ${
                    isSelected ? 'text-[#CBE8DA]' : 'text-[#2D5446]/85'
                  }`}
                >
                  {category.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* PANEL 1: FACTURACIÓN */}
        {activeCategory === 'facturacion' && (
          <div key="panel-facturacion" className="animate-pricing-enter">
            {/* Sleek SaaS Toggle Switch: Solo facturación / Con firma electrónica */}
            <div className="flex justify-center mb-10">
              <div className="bg-white/90 border border-[#003B2A]/10 rounded-full px-4 sm:px-5 py-2.5 shadow-sm inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 max-w-full">
                <button
                  type="button"
                  onClick={() => setWithFirma(false)}
                  className={`font-label text-sm whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:underline ${
                    !withFirma
                      ? 'font-bold text-[#003B2A]'
                      : 'font-medium text-[#2D5446]/65 hover:text-[#003B2A]'
                  }`}
                >
                  Solo facturación
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={withFirma}
                  aria-label="Alternar entre Solo facturación y Con firma electrónica"
                  onClick={() => setWithFirma((prev) => !prev)}
                  className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full p-1 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2 ${
                    withFirma ? 'bg-[#BBF43B]' : 'bg-[#003B2A]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      withFirma
                        ? 'translate-x-6 bg-[#003B2A]'
                        : 'translate-x-0 bg-white'
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setWithFirma(true)}
                  className="inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  <span
                    className={`font-label text-sm transition-colors duration-150 ${
                      withFirma
                        ? 'font-bold text-[#003B2A]'
                        : 'font-medium text-[#2D5446]/65 hover:text-[#003B2A]'
                    }`}
                  >
                    Con firma electrónica
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-[11px] font-bold whitespace-nowrap transition-colors duration-200 ${
                      withFirma
                        ? 'bg-[#BBF43B] text-[#003B2A]'
                        : 'bg-[#E8FAD8] text-[#003B2A]'
                    }`}
                  >
                    Incluye firma
                  </span>
                </button>
              </div>
            </div>

            {/* 6 Facturación Cards in a balanced 3x2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 items-stretch max-w-[1200px] mx-auto">
              {FACTURACION_PLANS.map((plan) => (
                <FacturacionCard
                  key={plan.id}
                  plan={plan}
                  withFirma={withFirma}
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </div>

            <p className="mt-8 text-center font-body text-label-sm text-[#2D5446]/80">
              Usuario adicional $15 + IVA (pago anual). Aplican términos y condiciones.
            </p>
          </div>
        )}

        {/* PANEL 2: RESTAURANTE (4 cards) */}
        {activeCategory === 'restaurante' && (
          <div key="panel-restaurante" className="animate-pricing-enter">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 items-stretch max-w-[1320px] mx-auto">
              {RESTAURANTE_PLANS.map((plan) => (
                <TierCard
                  key={plan.id}
                  plan={plan}
                  accent="lime"
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </div>
            <p className="mt-8 text-center font-body text-label-sm text-[#2D5446]/80">
              Usuario adicional $15 + IVA (pago anual). Aplican términos y condiciones.
            </p>
          </div>
        )}

        {/* PANEL 3: VENDOR (3 cards + footnote) */}
        {activeCategory === 'vendor' && (
          <div key="panel-vendor" className="animate-pricing-enter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 items-stretch max-w-[1120px] mx-auto">
              {VENDOR_PLANS.map((plan) => (
                <TierCard
                  key={plan.id}
                  plan={plan}
                  accent="mint"
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </div>
            <p className="mt-8 text-center font-body text-label-sm text-[#2D5446]/80">
              El precio varía según el número de ítems. Arranque único de $200 a $500 + IVA.
            </p>
          </div>
        )}

        {/* PANEL 4: FIDELIZACIÓN (3 monthly launch cards + Arranque table) */}
        {activeCategory === 'fidelizacion' && (
          <div key="panel-fidelizacion" className="animate-pricing-enter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 items-stretch max-w-5xl mx-auto">
              {FIDELIZACION_PLANS.map((plan) => (
                <FidelizacionPlanCard
                  key={plan.id}
                  plan={plan}
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </div>

            {/* Compact Arranque one-time onboarding table */}
            <div className="max-w-5xl mx-auto mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-[#003B2A]/10 shadow-sm">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-4">
                <h3 className="font-title text-lg font-bold text-[#003B2A]">Arranque</h3>
                <span className="font-body text-sm text-[#2D5446]/75">
                  implementación y capacitación, pago único
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[480px]">
                  <thead>
                    <tr className="border-b border-[#003B2A]/12 text-xs font-label uppercase tracking-wider text-[#2D5446]/75">
                      <th scope="col" className="py-2.5 pr-4 font-bold">
                        Tipo de cliente
                      </th>
                      <th scope="col" className="py-2.5 px-3 text-center font-bold text-[#003B2A]">
                        Inicia
                      </th>
                      <th scope="col" className="py-2.5 px-3 text-center font-bold text-[#003B2A]">
                        Crece
                      </th>
                      <th scope="col" className="py-2.5 pl-3 text-center font-bold text-[#003B2A]">
                        Impulsa
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#003B2A]/8 text-sm font-body">
                    {FIDELIZACION_ARRANQUE_ROWS.map((row) => (
                      <tr key={row.label}>
                        <td className="py-3 pr-4 text-[#003B2A] font-medium">{row.label}</td>
                        <td className="py-3 px-3 text-center tabular-nums">
                          <span
                            className={
                              row.inicia === 'Gratis'
                                ? 'font-bold text-emerald-600'
                                : 'font-semibold text-[#003B2A]'
                            }
                          >
                            {row.inicia}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center tabular-nums">
                          <span
                            className={
                              row.crece === 'Gratis'
                                ? 'font-bold text-emerald-600'
                                : 'font-semibold text-[#003B2A]'
                            }
                          >
                            {row.crece}
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-center tabular-nums">
                          <span
                            className={
                              row.impulsa === 'Gratis'
                                ? 'font-bold text-emerald-600'
                                : 'font-semibold text-[#003B2A]'
                            }
                          >
                            {row.impulsa}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-6 text-center font-body text-label-sm text-[#2D5446]/80">
              Valores mensuales en USD (+ IVA). Precios de lanzamiento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
