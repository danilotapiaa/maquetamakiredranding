import type { ReactNode } from 'react';
import { IMAGES } from '../data/makiData';
import { useCountUp } from '../hooks/useCountUp';
import { useInteractiveTilt } from '../hooks/useInteractiveTilt';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

function MakiIsometricScene() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#002D20] via-[#003B2A] to-[#0D4433] text-surface-white overflow-hidden select-none">
      {/* Ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 46%, rgba(187, 244, 59, 0.16), transparent 52%), radial-gradient(circle at 82% 18%, rgba(19, 208, 102, 0.22), transparent 46%)',
        }}
      />

      {/* Top status bar */}
      <div className="absolute top-3 inset-x-3.5 sm:top-4 sm:inset-x-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07261C]/85 border border-[#BBF43B]/35 text-[#E8FAD8] font-label text-[10px] tracking-wider backdrop-blur-sm">
          <span className="relative flex w-2 h-2 shrink-0">
            <span className="animate-status-pulse absolute inset-0 rounded-full bg-[#13D066] opacity-75" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-[#13D066]" />
          </span>
          ECOSISTEMA ISOMÉTRICO MAKI
        </span>
        <span className="font-label text-[10px] text-[#BBF43B] bg-[#07261C]/80 border border-[#1C4F3D] px-2.5 py-1 rounded-full">
          Nube 24/7
        </span>
      </div>

      {/* Multi-Layer Isometric Vector Brand Illustration */}
      <svg
        viewBox="0 0 560 360"
        className="w-full h-full block"
        fill="none"
        role="img"
        aria-label="Ilustración isométrica del ecosistema Maki POS conectando tienda, nube SRI, carrito online y delivery"
      >
        <defs>
          <linearGradient id="makiIsoFloor" x1="100" y1="120" x2="460" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1C4F3D" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#07261C" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="makiIsoRoof" x1="210" y1="115" x2="350" y2="195" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BBF43B" />
            <stop offset="100%" stopColor="#13D066" />
          </linearGradient>
          <linearGradient id="makiIsoCloud" x1="360" y1="52" x2="470" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E8FAD8" />
          </linearGradient>
        </defs>

        {/* Isometric Base Diamond Platform & Subtle Grid */}
        <polygon
          points="280,92 496,204 280,322 64,204"
          fill="url(#makiIsoFloor)"
          stroke="#13D066"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <polygon
          points="280,322 496,204 496,216 280,334 64,216 64,204"
          fill="#052118"
          stroke="#1C4F3D"
          strokeWidth="1"
        />
        <g stroke="#E8FAD8" strokeOpacity="0.1" strokeWidth="1">
          <line x1="172" y1="148" x2="388" y2="263" />
          <line x1="226" y1="120" x2="442" y2="233" />
          <line x1="118" y1="176" x2="334" y2="292" />
          <line x1="388" y1="148" x2="172" y2="263" />
          <line x1="334" y1="120" x2="118" y2="233" />
          <line x1="442" y1="176" x2="226" y2="292" />
        </g>

        {/* Animated Dashed Data-Flow Paths Connecting All Ecosystem Nodes */}
        {/* Storefront -> Cloud SRI (top-right) */}
        <path
          d="M 308 164 L 382 126"
          stroke="#BBF43B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-iso-flow"
        />
        {/* Storefront -> E-commerce Basket (top-left) */}
        <path
          d="M 244 166 L 154 126"
          stroke="#13D066"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-iso-flow-reverse"
        />
        {/* Storefront -> Delivery Truck (bottom-right) */}
        <path
          d="M 326 226 L 392 260"
          stroke="#BBF43B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-iso-flow"
        />
        {/* Storefront -> POS Terminal Pad (bottom-left) */}
        <path
          d="M 224 232 L 154 266"
          stroke="#13D066"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-iso-flow-reverse"
        />

        {/* Central Isometric Storefront / Hub */}
        <g>
          {/* Ground shadow */}
          <polygon points="280,256 352,218 280,180 208,218" fill="#001D14" fillOpacity="0.65" />
          {/* Left wall */}
          <polygon points="218,162 280,196 280,248 218,214" fill="#1C4F3D" stroke="#BBF43B" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Right wall */}
          <polygon points="280,196 342,162 342,214 280,248" fill="#0B3125" stroke="#13D066" strokeOpacity="0.6" strokeWidth="1.2" />
          {/* Storefront glowing glass window (left) */}
          <polygon points="230,182 268,203 268,232 230,211" fill="#E8FAD8" fillOpacity="0.92" />
          <polygon points="236,188 262,202 262,210 236,196" fill="#13D066" />
          {/* Storefront door & display (right) */}
          <polygon points="292,202 314,190 314,229 292,241" fill="#13D066" fillOpacity="0.88" />
          <polygon points="320,186 334,178 334,204 320,212" fill="#BBF43B" fillOpacity="0.85" />
          {/* Roof base */}
          <polygon points="280,124 352,162 280,200 208,162" fill="url(#makiIsoRoof)" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" />
          {/* Awning front rim */}
          <polygon points="208,162 280,200 280,208 208,170" fill="#003B2A" />
          <polygon points="280,200 352,162 352,170 280,208" fill="#07261C" />
          {/* Maki geometric crown emblem on roof */}
          <polygon points="280,144 304,157 280,170 256,157" fill="#003B2A" />
          <path d="M 271 159 L 271 152 L 280 157 L 289 152 L 289 159" stroke="#BBF43B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Levitating Node 1 (Top-Right): Cloud SRI & Sync Node */}
        <g className="animate-iso-levitate">
          {/* Isometric floating base tile */}
          <polygon points="418,128 474,98 418,68 362,98" fill="#1C4F3D" stroke="#BBF43B" strokeWidth="1.4" />
          <polygon points="362,98 418,128 418,136 362,106" fill="#07261C" />
          <polygon points="418,128 474,98 474,106 418,136" fill="#0B3125" />
          {/* Crisp white/mint cloud glyph */}
          <path
            d="M 396 102 H 441 C 447 102 451 97 451 92 C 451 87 447 83 442 82 C 440 73 432 67 422 67 C 413 67 406 72 403 80 C 396 80 390 85 390 92 C 390 98 393 102 396 102 Z"
            fill="url(#makiIsoCloud)"
            stroke="#003B2A"
            strokeWidth="1.6"
          />
          {/* SRI check badge */}
          <circle cx="445" cy="79" r="9" fill="#13D066" stroke="#003B2A" strokeWidth="1.5" />
          <path d="M 441 79 L 444 82 L 449 76" stroke="#003B2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="380" y="142" width="76" height="19" rx="9.5" fill="#07261C" stroke="#13D066" strokeOpacity="0.65" />
          <text x="418" y="154.5" textAnchor="middle" fill="#E8FAD8" fontSize="9.5" fontWeight="700" fontFamily="Mulish, sans-serif">
            NUBE SRI
          </text>
        </g>

        {/* Levitating Node 2 (Top-Left): Floating Shopping Basket / E-commerce */}
        <g className="animate-iso-levitate-delayed">
          {/* Isometric floating base tile */}
          <polygon points="132,134 186,105 132,76 78,105" fill="#1C4F3D" stroke="#13D066" strokeWidth="1.4" />
          <polygon points="78,105 132,134 132,142 78,113" fill="#07261C" />
          <polygon points="132,134 186,105 186,113 132,142" fill="#0B3125" />
          {/* Isometric Shopping Basket */}
          <polygon points="108,86 156,86 149,112 115,112" fill="#BBF43B" stroke="#003B2A" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 118 86 L 125 71 H 139 L 146 86" stroke="#E8FAD8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="122" y1="93" x2="124" y2="106" stroke="#003B2A" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="132" y1="93" x2="132" y2="106" stroke="#003B2A" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="142" y1="93" x2="140" y2="106" stroke="#003B2A" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="87" y="147" width="90" height="19" rx="9.5" fill="#07261C" stroke="#BBF43B" strokeOpacity="0.6" />
          <text x="132" y="159.5" textAnchor="middle" fill="#BBF43B" fontSize="9.5" fontWeight="700" fontFamily="Mulish, sans-serif">
            TIENDA ONLINE
          </text>
        </g>

        {/* Node 3 (Bottom-Right): Isometric Delivery Truck */}
        <g>
          {/* Cargo box */}
          <polygon points="384,244 422,224 452,240 414,260" fill="#E8FAD8" stroke="#003B2A" strokeWidth="1.2" />
          <polygon points="384,244 414,260 414,284 384,268" fill="#13D066" stroke="#003B2A" strokeWidth="1.2" />
          <polygon points="414,260 452,240 452,264 414,284" fill="#1C4F3D" stroke="#003B2A" strokeWidth="1.2" />
          {/* Truck cabin */}
          <polygon points="452,248 470,258 452,268 434,258" fill="#BBF43B" stroke="#003B2A" strokeWidth="1.2" />
          <polygon points="452,268 470,258 470,274 452,284" fill="#BBF43B" stroke="#003B2A" strokeWidth="1.2" />
          <polygon points="434,258 452,268 452,284 434,274" fill="#0B3125" stroke="#003B2A" strokeWidth="1.2" />
          {/* Wheels */}
          <ellipse cx="401" cy="279" rx="5.5" ry="6.5" fill="#003B2A" stroke="#BBF43B" strokeWidth="1.6" />
          <ellipse cx="442" cy="282" rx="5.5" ry="6.5" fill="#003B2A" stroke="#BBF43B" strokeWidth="1.6" />
          <rect x="384" y="294" width="84" height="19" rx="9.5" fill="#07261C" stroke="#13D066" strokeOpacity="0.65" />
          <text x="426" y="306.5" textAnchor="middle" fill="#E8FAD8" fontSize="9.5" fontWeight="700" fontFamily="Mulish, sans-serif">
            LOGÍSTICA
          </text>
        </g>

        {/* Node 4 (Bottom-Left): Isometric POS Terminal Pad */}
        <g>
          <polygon points="134,288 182,263 134,238 86,263" fill="#0B3125" stroke="#BBF43B" strokeWidth="1.5" />
          <polygon points="86,263 134,288 134,296 86,271" fill="#052118" />
          <polygon points="134,288 182,263 182,271 134,296" fill="#1C4F3D" />
          {/* Angled POS Screen */}
          <polygon points="114,258 148,240 156,258 122,276" fill="#E8FAD8" stroke="#003B2A" strokeWidth="1.4" />
          <polygon points="122,258 144,247 148,255 126,266" fill="#13D066" />
          <circle cx="136" cy="272" r="3" fill="#BBF43B" />
          <rect x="92" y="302" width="84" height="19" rx="9.5" fill="#07261C" stroke="#BBF43B" strokeOpacity="0.6" />
          <text x="134" y="314.5" textAnchor="middle" fill="#BBF43B" fontSize="9.5" fontWeight="700" fontFamily="Mulish, sans-serif">
            POS · CAJA
          </text>
        </g>
      </svg>
    </div>
  );
}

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
        className="spotlight-card bg-forest-deep text-surface-white rounded-md py-2.5 px-1.5 sm:py-3 sm:px-2 border border-dark-outline/70 h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-lime-electric hover:shadow-[0_10px_24px_rgba(187,244,59,0.22)]"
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
              className={`reveal-item reveal-delay-1 ${reveal.isVisible ? 'is-visible' : ''} aspect-[16/11] rounded-xl overflow-hidden border-2 border-forest-deep/15 bg-forest-deep shadow-lg`}
            >
              <SafeImage
                src={IMAGES.aboutIsometricHub}
                alt="Ilustración isométrica del ecosistema comercial conectado Maki POS"
                className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                fallback={<MakiIsometricScene />}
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
