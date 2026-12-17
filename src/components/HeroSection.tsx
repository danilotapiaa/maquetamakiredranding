import { useState, useEffect, useCallback } from 'react';
import type { CSSProperties } from 'react';
import {
  Building2,
  CheckCircle2,
  ChefHat,
  Cloud,
  Globe,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/makiData';
import { usePointerParallax } from '../hooks/useInteractiveTilt';
import { SafeImage } from './SafeImage';

const HERO_AUTOPLAY_MS = 6500;

function HeroSlideMockup({ slideId }: { slideId: number }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#123D2F] text-surface-white overflow-hidden select-none">
      {/* Subtle architectural grid & ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 20%, rgba(187, 244, 59, 0.14), transparent 52%), radial-gradient(circle at 18% 85%, rgba(19, 208, 102, 0.16), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(232, 250, 216, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(232, 250, 216, 0.5) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Safe inner viewport leaving top-left & bottom-right clear for floating metric chips */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-4 sm:px-6 pt-16 pb-4 sm:pt-[76px] sm:pb-[74px]">
        {slideId === 0 && (
          <div className="w-full rounded-xl bg-[#0B3125]/92 border border-[#1C4F3D] shadow-2xl p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1C4F3D]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                  <ReceiptText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-xs sm:text-sm text-surface-white truncate">
                    Factura Electrónica #001-002-004819
                  </p>
                  <p className="font-label text-[10px] sm:text-[11px] text-[#9DD2BA] truncate">
                    Caja 01 · Matriz Quito
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#13D066]/15 border border-[#13D066]/40 text-[#BBF43B] font-label text-[10px] sm:text-[11px] whitespace-nowrap shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#13D066]" />
                SRI en línea
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 text-[11px] sm:text-xs">
              <div className="col-span-7 flex flex-col gap-1.5">
                {[
                  { item: '2× Café Especial 250g', price: '$14.00' },
                  { item: '1× Combo Desayuno', price: '$6.50' },
                  { item: '2× Jugo Natural', price: '$4.30' },
                ].map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-[#1C4F3D]/55 border border-[#1C4F3D]/80"
                  >
                    <span className="text-[#E8FAD8] truncate">{row.item}</span>
                    <span className="font-label text-surface-white tabular-nums shrink-0">{row.price}</span>
                  </div>
                ))}
              </div>
              <div className="col-span-5 rounded-lg bg-[#1C4F3D]/70 border border-[#BBF43B]/30 p-2.5 sm:p-3 flex flex-col justify-between">
                <div className="space-y-1 text-[10px] sm:text-[11px] text-[#D6EFE3]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">$21.57</span>
                  </div>
                  <div className="flex justify-between">
                    <span>IVA 15%</span>
                    <span className="tabular-nums">$3.23</span>
                  </div>
                </div>
                <div className="pt-2 mt-2 border-t border-[#2E6B55] flex items-baseline justify-between">
                  <span className="font-label text-[11px] text-[#E8FAD8]">Total</span>
                  <span className="font-display text-lg sm:text-xl text-[#BBF43B] tabular-nums">
                    $24.80
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1C4F3D] text-[10px] sm:text-[11px] text-[#D6EFE3]">
              <span className="truncate font-label">Autorización RIDE + XML generada</span>
              <span className="px-2 py-0.5 rounded bg-[#E8FAD8] text-[#003B2A] font-label shrink-0">
                Cobro completado
              </span>
            </div>
          </div>
        )}

        {slideId === 1 && (
          <div className="w-full rounded-xl bg-[#0B3125]/92 border border-[#1C4F3D] shadow-2xl p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1C4F3D]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                  <UtensilsCrossed className="w-4 h-4" />
                </span>
                <p className="font-title text-xs sm:text-sm text-surface-white truncate">
                  Salón Principal &amp; Comanda Cocina
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#13D066]/15 border border-[#13D066]/40 text-[#E8FAD8] font-label text-[10px] sm:text-[11px] shrink-0">
                <ChefHat className="w-3.5 h-3.5 text-[#BBF43B]" />
                En preparación
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-6 grid grid-cols-2 gap-1.5">
                {[
                  { name: 'Mesa 01', status: 'Ocupada', amount: '$42.50', dot: 'bg-[#BBF43B]' },
                  { name: 'Mesa 02', status: 'Disponible', amount: 'Libre', dot: 'bg-[#13D066]' },
                  { name: 'Mesa 04', status: 'Pre-cuenta', amount: '$29.00', dot: 'bg-[#FF925A]' },
                  { name: 'Mesa 05', status: 'Comanda #104', amount: '$68.00', dot: 'bg-[#BBF43B]' },
                ].map((table) => (
                  <div
                    key={table.name}
                    className="rounded-lg bg-[#1C4F3D]/60 border border-[#2A624E]/80 p-2 flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[11px] text-surface-white">{table.name}</span>
                      <span className={`w-2 h-2 rounded-full ${table.dot}`} />
                    </div>
                    <span className="text-[10px] text-[#9DD2BA] truncate">{table.status}</span>
                    <span className="font-title text-xs text-[#E8FAD8] tabular-nums">{table.amount}</span>
                  </div>
                ))}
              </div>

              <div className="col-span-6 rounded-lg bg-[#1C4F3D]/70 border border-[#BBF43B]/35 p-2.5 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[11px] text-[#BBF43B]">COMANDA #104</span>
                  <span className="text-[10px] text-[#E8FAD8] tabular-nums">Mesa 05 · 4 min</span>
                </div>
                <div className="space-y-1 text-[11px] text-[#E8FAD8]">
                  <p className="truncate">2× Lomo Saltado</p>
                  <p className="truncate">1× Ceviche Mixto</p>
                  <p className="truncate">3× Limonada Hierbabuena</p>
                </div>
                <div className="pt-1.5 border-t border-[#2E6B55] flex items-center justify-between text-[10px] text-[#D6EFE3]">
                  <span>División de cuenta lista</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#13D066] shrink-0" />
                </div>
              </div>
            </div>
          </div>
        )}

        {slideId === 2 && (
          <div className="w-full rounded-xl bg-[#0B3125]/92 border border-[#1C4F3D] shadow-2xl p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1C4F3D]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                  <RefreshCw className="w-4 h-4" />
                </span>
                <p className="font-title text-xs sm:text-sm text-surface-white truncate">
                  Inventario Sincronizado Omnicanal
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#13D066]/20 text-[#BBF43B] font-label text-[10px] sm:text-[11px] shrink-0">
                Stock unificado
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Store, title: 'Tienda POS', metric: '148 ventas', tag: 'Caja activa' },
                { icon: Globe, title: 'E-commerce', metric: '64 pedidos', tag: 'Catálogo web' },
                { icon: Smartphone, title: 'App Móvil', metric: '39 pedidos', tag: 'Ruta y delivery' },
              ].map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.title}
                    className="rounded-lg bg-[#1C4F3D]/65 border border-[#2A624E]/80 p-2.5 flex flex-col gap-1.5"
                  >
                    <span className="w-7 h-7 rounded-md bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <p className="font-label text-[11px] text-surface-white truncate">{channel.title}</p>
                    <p className="font-title text-xs sm:text-sm text-[#BBF43B] tabular-nums truncate">
                      {channel.metric}
                    </p>
                    <p className="text-[10px] text-[#9DD2BA] truncate">{channel.tag}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg bg-[#1C4F3D]/55 border border-[#1C4F3D] p-2.5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-label text-[#E8FAD8]">1,240 productos sincronizados</span>
                <span className="font-label text-[#13D066] tabular-nums">98% disponibilidad</span>
              </div>
              <div className="h-2 rounded-full bg-[#003B2A] overflow-hidden">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#13D066] to-[#BBF43B]" />
              </div>
            </div>
          </div>
        )}

        {slideId === 3 && (
          <div className="w-full rounded-xl bg-[#0B3125]/92 border border-[#1C4F3D] shadow-2xl p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1C4F3D]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#1C4F3D] text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                  <Cloud className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-xs sm:text-sm text-surface-white truncate">
                    Estado Multi-Sucursal · FENIX Cloud
                  </p>
                  <p className="font-label text-[10px] text-[#9DD2BA] truncate">
                    Respaldo automático continuo
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#13D066]/15 border border-[#13D066]/40 text-[#BBF43B] font-label text-[10px] sm:text-[11px] shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#13D066]" />
                99.9% SLA
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {[
                { branch: 'Matriz Quito Norte', sales: '$4,820', pct: 'w-[86%]' },
                { branch: 'Sucursal Guayaquil Centro', sales: '$6,190', pct: 'w-[94%]' },
                { branch: 'Sucursal Lima Miraflores', sales: '$3,940', pct: 'w-[74%]' },
              ].map((b) => (
                <div
                  key={b.branch}
                  className="rounded-lg bg-[#1C4F3D]/60 border border-[#2A624E]/80 px-3 py-2 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-label text-surface-white truncate">
                      <Building2 className="w-3.5 h-3.5 text-[#BBF43B] shrink-0" />
                      <span className="truncate">{b.branch}</span>
                    </span>
                    <span className="font-title text-[#BBF43B] tabular-nums shrink-0">{b.sales}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#003B2A] overflow-hidden">
                    <div className={`h-full ${b.pct} rounded-full bg-gradient-to-r from-[#13D066] to-[#BBF43B]`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { ref: heroStageRef, parallaxHandlers } = usePointerParallax<HTMLElement>(14);
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, prefersReducedMotion]);

  const handleSelectSlide = useCallback(
    (idx: number) => {
      if (idx === activeIndex) return;
      setDirection(idx > activeIndex ? 'next' : 'prev');
      setActiveIndex(idx);
    },
    [activeIndex],
  );

  return (
    <section
      id="inicio"
      ref={heroStageRef}
      {...parallaxHandlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        parallaxHandlers.onPointerLeave();
      }}
      className="bg-forest-deep text-surface-white lg:min-h-[100dvh] lg:flex lg:flex-col relative isolate"
    >
      {/* Subtle architectural depth & brand ambient lighting (eliminates flat empty dark green) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 58% at 78% 44%, rgba(19, 208, 102, 0.16), transparent 70%), radial-gradient(ellipse 46% 48% at 10% 88%, rgba(187, 244, 59, 0.09), transparent 68%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(157, 210, 186, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(157, 210, 186, 0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 88% 82% at 50% 45%, black 25%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 82% at 50% 45%, black 25%, transparent 88%)',
          }}
        />
      </div>

      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-[78px] pb-7 sm:pt-[86px] sm:pb-8 lg:pt-[82px] lg:pb-6 flex-1 flex flex-col justify-between gap-6 lg:gap-5">
        {/* Main Hero Split Grid — centered vertically to occupy full desktop stage cleanly */}
        <div className="flex-1 flex items-center py-1 lg:py-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 xl:gap-12 items-center w-full">
            {/* Left Copy Column (6 cols) with choreographed stagger per slide */}
            <div
              key={`copy-${activeSlide.id}`}
              className={`lg:col-span-6 flex flex-col items-start gap-3.5 lg:gap-4 xl:gap-5 min-w-0 ${
                direction === 'next' ? 'animate-panel-right' : 'animate-panel-left'
              }`}
            >
              <span
                style={{ '--stagger-delay': '0ms' } as CSSProperties}
                className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-card/90 border border-dark-outline text-lime-electric font-label text-[11px] sm:text-label-sm shadow-sm"
              >
                <span className="relative flex w-2.5 h-2.5 shrink-0" aria-hidden="true">
                  <span className="animate-status-pulse absolute inset-0 rounded-full bg-emerald-brand opacity-75" />
                  <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-brand" />
                </span>
                <span>{activeSlide.eyebrow}</span>
              </span>

              <h1
                style={{ '--stagger-delay': '60ms' } as CSSProperties}
                className="hero-stagger font-display text-[clamp(2rem,3.75vw,3.85rem)] leading-[1.04] font-black tracking-[-0.028em] text-surface-white text-balance"
              >
                {activeSlide.title}
              </h1>

              <p
                style={{ '--stagger-delay': '120ms' } as CSSProperties}
                className="hero-stagger font-body text-[clamp(0.975rem,1.2vw,1.1875rem)] leading-relaxed text-sage-muted max-w-[54ch] text-pretty"
              >
                {activeSlide.subtitle}
              </p>

              <div
                style={{ '--stagger-delay': '180ms' } as CSSProperties}
                className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto pt-1"
              >
                <a
                  href="#contacto"
                  className="btn-sheen min-h-[48px] lg:min-h-[52px] inline-flex items-center justify-center gap-2 px-7 lg:px-8 py-3 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-[0_8px_24px_rgba(187,244,59,0.24)]"
                >
                  <span>Agendar Demo Gratis</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="#planes"
                  className="min-h-[48px] lg:min-h-[52px] inline-flex items-center justify-center gap-2 px-6 lg:px-7 py-3 rounded-full bg-forest-card/90 border border-dark-outline text-surface-white font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-forest-card hover:border-sage-muted/50"
                >
                  <span>Ver planes</span>
                </a>
              </div>

              <div
                style={{ '--stagger-delay': '240ms' } as CSSProperties}
                className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2 pt-1.5 text-[#D6EFE3]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-lime-electric text-[19px] drop-shadow-[0_0_6px_rgba(187,244,59,0.28)]"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span className="font-label text-label-sm lg:text-[13px] text-white/95">
                    Respaldo FENIX Corp desde 1997
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-lime-electric text-[19px] drop-shadow-[0_0_6px_rgba(187,244,59,0.28)]"
                    aria-hidden="true"
                  >
                    cloud_done
                  </span>
                  <span className="font-label text-label-sm lg:text-[13px] text-[#D6EFE3]">
                    Ecuador y Perú · 99.9% Uptime
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual Stage (6 cols) — Responsive viewport-scaled framing with Maki UI fallback */}
            <div className="lg:col-span-6 relative min-w-0">
              {/* Signature Maki offset lime frame accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -top-3 -right-3 w-[60%] h-[64%] transition-transform duration-300 ease-out"
                style={{
                  transform:
                    'translate3d(calc(var(--px, 0px) * -0.55), calc(var(--py, 0px) * -0.55), 0)',
                }}
              >
                <div className="animate-wireframe-drift w-full h-full rounded-xl border-2 border-lime-electric/45" />
              </div>

              <div
                className="relative rounded-xl overflow-hidden bg-forest-card border border-dark-outline/90 w-full aspect-[4/3] lg:aspect-auto lg:h-[clamp(340px,58dvh,560px)] shadow-[0_24px_60px_rgba(0,14,10,0.48)] transition-transform duration-300 ease-out"
                style={{
                  transform:
                    'translate3d(calc(var(--px, 0px) * -0.3), calc(var(--py, 0px) * -0.3), 0)',
                }}
              >
                <SafeImage
                  key={activeSlide.img}
                  src={activeSlide.img}
                  fallbackSrc={activeSlide.fallbackImg}
                  alt={activeSlide.alt}
                  className={`animate-ken-burns ${activeSlide.imgPositionClass}`}
                  fallback={<HeroSlideMockup slideId={activeSlide.id} />}
                />

                {/* Bottom dark-green gradient scrim for crisp floating chip contrast over photography */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-forest-deep/80 via-forest-deep/25 to-transparent"
                />

                {/* Floating Metric Chip 1 — Tucked cleanly at top-left with independent float drift */}
                <div
                  key={`chip1-${activeSlide.id}`}
                  style={
                    {
                      '--stagger-delay': '100ms',
                      transform:
                        'translate3d(calc(var(--px, 0px) * 0.75), calc(var(--py, 0px) * 0.75), 0)',
                    } as CSSProperties
                  }
                  className="hero-stagger absolute top-2.5 left-2.5 sm:top-4 sm:left-4 max-w-[calc(100%-20px)] transition-transform duration-300 ease-out"
                >
                  <div className="animate-drift-a bg-forest-deep/92 backdrop-blur-md border border-dark-outline rounded-md px-2.5 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-2 sm:gap-2.5 shadow-lg">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-lime-electric text-forest-deep inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[16px] sm:text-[18px]" aria-hidden="true">
                        {activeSlide.chip1Icon}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-[10px] sm:text-[11px] leading-tight text-sage-muted truncate">
                        {activeSlide.chip1Label}
                      </p>
                      <p className="font-title text-xs sm:text-sm leading-tight text-surface-white tabular-nums truncate">
                        {activeSlide.chip1Val}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Chip 2 — Out-of-phase float drift + live emerald status pulse */}
                <div
                  key={`chip2-${activeSlide.id}`}
                  style={
                    {
                      '--stagger-delay': '170ms',
                      transform:
                        'translate3d(calc(var(--px, 0px) * -0.65), calc(var(--py, 0px) * -0.65), 0)',
                    } as CSSProperties
                  }
                  className="hero-stagger hidden sm:block absolute bottom-4 right-4 transition-transform duration-300 ease-out"
                >
                  <div className="animate-drift-b bg-surface-white text-forest-deep rounded-md px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-forest-deep/10">
                    <span className="relative flex w-2.5 h-2.5 shrink-0" aria-hidden="true">
                      <span className="animate-status-pulse absolute inset-0 rounded-full bg-emerald-brand opacity-75" />
                      <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-brand" />
                    </span>
                    <div>
                      <p className="font-label text-[11px] leading-tight text-light-on-surface-variant">
                        {activeSlide.chip2Label}
                      </p>
                      <p className="font-title text-sm leading-tight text-forest-deep tabular-nums">
                        {activeSlide.chip2Val}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Banner Switcher Bar — anchored cleanly at the bottom edge of the first viewport */}
        <div
          role="tablist"
          aria-label="Banners principales"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-2.5 bg-forest-card/75 backdrop-blur-sm p-1.5 lg:p-2 rounded-lg border border-dark-outline/90 shadow-lg"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectSlide(idx)}
                className={`relative overflow-hidden text-left px-2.5 pt-2 pb-2.5 sm:px-3.5 lg:px-4 lg:pt-2.5 lg:pb-3 rounded-md transition-all duration-tab-slide cursor-pointer min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                  isSelected
                    ? 'bg-forest-deep text-surface-white shadow-sm'
                    : 'text-sage-muted hover:text-surface-white hover:bg-forest-deep/45'
                }`}
              >
                <span
                  className={`block font-label text-[11px] sm:text-label-sm leading-tight ${slide.tabColorClass} truncate`}
                >
                  {slide.tabCode}
                </span>
                <span className="block font-label text-[11px] sm:text-label-sm lg:text-[13px] leading-tight truncate mt-0.5">
                  {slide.tabTitle}
                </span>

                {/* Progress Pill Track */}
                <span
                  aria-hidden="true"
                  className="block absolute bottom-0 inset-x-0 h-[2.5px] bg-dark-outline/50 overflow-hidden"
                >
                  {isSelected && (
                    <span
                      key={`prog-${activeIndex}`}
                      style={{ '--hero-duration': `${HERO_AUTOPLAY_MS}ms` } as CSSProperties}
                      className={`block h-full w-full bg-gradient-to-r from-lime-electric to-emerald-brand hero-progress-fill ${
                        isPaused ? 'hero-progress-paused' : ''
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
