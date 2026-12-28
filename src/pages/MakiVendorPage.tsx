import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  FileText,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Radar,
  Route,
  Smartphone,
  Truck,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { MakiIsotipo } from '../components/MakiLogo';
import { MakiVendorClientifyForm } from '../components/MakiVendorClientifyForm';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { useCountUp } from '../hooks/useCountUp';

interface MakiVendorPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const ASSET_BASE = (() => {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
})();

const vendorAsset = (filename: string) => `${ASSET_BASE}assets/maki-vendor/${filename}`;
const FALLBACK_VENDOR_PHOTO = `${ASSET_BASE}assets/aistudio/eco_maki_vendor_4b58689d.jpg`;

const MEDIA = {
  // Canva lifestyle photos (clean local paths with fallback to eco_maki_vendor.jpg)
  fotoBanner: vendorAsset('foto_banner.jpg'),
  fotoVendedores: vendorAsset('foto_vendedores.jpg'),
  fotoRepartidores: vendorAsset('foto_repartidores.jpg'),
  fotoCobradores: vendorAsset('foto_cobradores.jpg'),
  fotoAppVendedor: vendorAsset('foto_app_vendedor.jpg'),
  fotoControlWeb: vendorAsset('foto_control_web.jpg'),
  fotoComoEmpiezas: vendorAsset('foto_como_empiezas.jpg'),
  // Official Maki Vendor UI PNG mockups & transparent floating cards
  mockupRutasZonas: vendorAsset('04a_beneficios_rutas_zonas.png'),
  mockupRepartoCobranza: vendorAsset('04c_beneficios_reparto_cobranza.png'),
  portadaVideo: vendorAsset('05_portada_video.png'),
  formularioTarjetas: vendorAsset('10_formulario_tarjetas.png'),
  tarjetaCheckIn: vendorAsset('tarjeta_check_in.png'),
  tarjetaCliente: vendorAsset('tarjeta_cliente.png'),
} as const;

const HERO_TRUST_BADGES = [
  { label: 'Rutas inteligentes', icon: Route },
  { label: 'Trabaja en ruta sin internet', icon: WifiOff },
  { label: 'Vendedores, repartidores y cobradores', icon: Users },
] as const;

const ROLE_CARDS = [
  {
    id: 'vendedores',
    title: 'Vendedores',
    desc: 'Visitan clientes por zona y toman pedidos desde el celular.',
    image: MEDIA.fotoVendedores,
    imagePosition: 'object-[50%_20%]',
    alt: 'Vendedor en ruta tomando pedidos desde su celular con Maki Vendor',
    icon: Smartphone,
  },
  {
    id: 'repartidores',
    title: 'Repartidores',
    desc: 'Entregan por rutas de reparto con hoja de carga y orden de paradas.',
    image: MEDIA.fotoRepartidores,
    imagePosition: 'object-[50%_25%]',
    alt: 'Repartidor organizando entregas por paradas con hoja de carga Maki Vendor',
    icon: Truck,
  },
  {
    id: 'cobradores',
    title: 'Cobradores',
    desc: 'Recorren su ruta de cartera y registran cada cobro en el sitio.',
    image: MEDIA.fotoCobradores,
    imagePosition: 'object-[50%_20%]',
    alt: 'Cobrador registrando cobros de cartera directamente durante la visita',
    icon: Wallet,
  },
] as const;

type BenefitTabKey = 'rutas' | 'app' | 'reparto' | 'web';

interface BenefitItem {
  title: string;
  desc: string;
  note?: string;
  icon: typeof Route;
}

interface BenefitTabData {
  key: BenefitTabKey;
  label: string;
  visualType: 'mockup' | 'photo-overlay' | 'photo';
  image: string;
  overlayImage?: string;
  imageAlt: string;
  overlayAlt?: string;
  items: BenefitItem[];
}

const BENEFIT_TABS: BenefitTabData[] = [
  {
    key: 'rutas',
    label: 'Rutas y zonas',
    visualType: 'mockup',
    image: MEDIA.mockupRutasZonas,
    imageAlt: 'Mapa de zonas por color, lista de áreas y asistente para iniciar ruta en Maki Vendor',
    items: [
      {
        title: 'Zonas por color',
        desc: 'Dibuja las zonas de cada ciudad y asígnalas a vendedores, repartidores o cobradores.',
        icon: MapPin,
      },
      {
        title: 'Asistente de ruta',
        desc: 'Ármala a mano, desde un punto inicial o automática con solo inicio y final.',
        icon: Route,
      },
      {
        title: 'Clientes nuevos',
        desc: 'El sistema los detecta y te sugiere la ruta reordenada que los incluye.',
        icon: Compass,
      },
    ],
  },
  {
    key: 'app',
    label: 'App del vendedor',
    visualType: 'photo-overlay',
    image: MEDIA.fotoAppVendedor,
    overlayImage: MEDIA.tarjetaCliente,
    imageAlt: 'Vendedor tomando pedidos y registrando check-in desde la app móvil Maki Vendor',
    overlayAlt: 'Tarjeta de cliente con opciones Llegar, Detalle y Check-In en Maki Vendor',
    items: [
      {
        title: 'Pedidos desde el celular',
        desc: 'Con precios, listas por cliente y control del cupo de crédito.',
        icon: Smartphone,
      },
      {
        title: 'Check-in en el mapa',
        desc: 'El vendedor marca su visita desde la ubicación del cliente, con foto.',
        icon: MapPin,
      },
      {
        title: 'Sin internet en ruta',
        desc: 'Check-in, foto y pedido se guardan y se sincronizan al volver la señal.',
        note: 'Aplica a rutas; el pedido suelto requiere conexión.',
        icon: WifiOff,
      },
      {
        title: 'Clientes ubicados en segundos',
        desc: 'La app toma la ubicación del teléfono o la saca del RUC.',
        icon: Radar,
      },
    ],
  },
  {
    key: 'reparto',
    label: 'Reparto y cobranza',
    visualType: 'mockup',
    image: MEDIA.mockupRepartoCobranza,
    imageAlt: 'Lista de pedidos por entregar y pantalla de Check-out en Maki Vendor',
    items: [
      {
        title: 'Rutas de reparto',
        desc: 'Agrupa zonas y saca la hoja de carga por producto antes de salir.',
        icon: Truck,
      },
      {
        title: 'Reporte de entrega',
        desc: 'Pedidos por cliente y paradas en el orden en que se entregan.',
        icon: ClipboardList,
      },
      {
        title: 'Rutas de cartera',
        desc: 'El cobrador ve lo que debe cada cliente y registra el cobro.',
        note: 'Las cuentas por cobrar funcionan en línea.',
        icon: Wallet,
      },
    ],
  },
  {
    key: 'web',
    label: 'Control desde la web',
    visualType: 'photo',
    image: MEDIA.fotoControlWeb,
    imageAlt: 'Supervisor revisando avance de rutas y dashboard de pedidos en el panel web de Maki Vendor',
    items: [
      {
        title: 'Avance en tiempo real',
        desc: 'Mira qué clientes se visitaron y cuáles faltan en cada ruta.',
        icon: Radar,
      },
      {
        title: 'Dashboard de pedidos',
        desc: 'Ventas por día, top de vendedores y reparto por vendedor.',
        icon: BarChart3,
      },
      {
        title: 'Pedidos con o sin ruta',
        desc: 'Con filtros y exportables a Excel.',
        icon: FileSpreadsheet,
      },
      {
        title: 'Cotizaciones electrónicas al instante',
        desc: 'Desde la app y frente al cliente.',
        icon: FileText,
      },
    ],
  },
];

const VIDEO_CHAPTERS = [
  {
    id: 'zona-ruta',
    label: 'Zona y ruta automática',
    time: '0:00',
    headline: 'Dibuja zonas por color y genera la ruta óptima en segundos',
    detail:
      'Asigna sectores por ciudad y deja que el asistente ordene cada parada según punto de inicio y cierre.',
  },
  {
    id: 'ruta-celular',
    label: 'Ruta en celular',
    time: '0:18',
    headline: 'Tu vendedor inicia la ruta del día desde su teléfono Android',
    detail:
      'Ve el mapa de paradas, los datos de cada cliente y el orden sugerido para aprovechar mejor la jornada.',
  },
  {
    id: 'check-in-foto',
    label: 'Check-in con foto',
    time: '0:36',
    headline: 'Registra cada visita en el punto exacto con respaldo fotográfico',
    detail:
      'La app captura fecha, hora, ubicación GPS, comentario y fotografía obligatoria de la visita.',
  },
  {
    id: 'modo-sin-senal',
    label: 'Modo sin señal',
    time: '0:54',
    headline: 'Sigue vendiendo en ruta incluso sin cobertura móvil',
    detail:
      'El check-in, la foto y el pedido quedan guardados en la app y se sincronizan al recuperar la señal.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard en tiempo real',
    time: '1:12',
    headline: 'Supervisa visitas, ventas del día y avance por vendedor desde la web',
    detail:
      'Identifica clientes atendidos, pendientes y el rendimiento comercial de cada ruta al instante.',
  },
  {
    id: 'hoja-carga',
    label: 'Hoja de carga y reparto',
    time: '1:30',
    headline: 'Agrupa zonas y genera la hoja de carga lista para despachar',
    detail:
      'Bodega consolida productos por ruta y el repartidor recibe las entregas ordenadas parada por parada.',
  },
  {
    id: 'cobros-cartera',
    label: 'Cobros de cartera',
    time: '1:46',
    headline: 'Controla cuentas por cobrar y registra abonos en el sitio',
    detail:
      'El cobrador consulta el saldo en línea de cada cliente y deja el pago aplicado sin papeleo.',
  },
] as const;

const PRICING_MATRIX_ROWS = [
  {
    users: '1 a 3',
    tier1: '$170 + IVA',
    tier2: '$190 + IVA',
    tier3: '$210 + IVA',
    bestVolume: false,
  },
  {
    users: '4 a 6',
    tier1: '$160 + IVA',
    tier2: '$180 + IVA',
    tier3: '$200 + IVA',
    bestVolume: false,
  },
  {
    users: '7 a 19',
    tier1: '$150 + IVA',
    tier2: '$170 + IVA',
    tier3: '$190 + IVA',
    bestVolume: false,
  },
  {
    users: '20 a 99',
    tier1: '$140 + IVA',
    tier2: '$160 + IVA',
    tier3: '$180 + IVA',
    bestVolume: true,
  },
] as const;

const ONBOARDING_STEPS = [
  {
    num: '01',
    title: 'Agenda tu demo',
    desc: 'Te mostramos Maki Vendor con tu forma de vender.',
  },
  {
    num: '02',
    title: 'Configuramos tu operación',
    desc: 'Zonas, rutas, listas de precios y usuarios, con 3 horas de capacitación.',
  },
  {
    num: '03',
    title: 'Sal a vender',
    desc: 'Tu equipo trabaja desde el celular y tú lo sigues en tiempo real.',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: '¿Funciona sin internet?',
    a: 'Sí, en ruta. El check-in, la foto y el pedido se guardan en la app y se sincronizan al volver la señal.',
  },
  {
    q: '¿Qué celular necesito?',
    a: 'Un celular Android para cada usuario y conexión a internet para sincronizar.',
  },
  {
    q: '¿Un vendedor también puede cobrar?',
    a: 'Sí. Un mismo usuario puede tener una zona de ventas y una zona de cartera.',
  },
  {
    q: '¿Puedo ver dónde están mis vendedores?',
    a: 'Sí. Ves el avance de cada ruta, los check-in y los clientes no visitados en el mapa.',
  },
  {
    q: '¿Cómo se arma una ruta?',
    a: 'A mano, desde un punto inicial con el cliente más cercano sugerido, o automática con inicio y final.',
  },
  {
    q: '¿Funciona con mi sistema contable?',
    a: 'Trabaja con Maki Pos y se integra con FENIX, para que los pedidos no se digiten dos veces.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Desde $140 + IVA por usuario al año, según usuarios e ítems, más un arranque único desde $200.',
  },
] as const;

function ResilientImage({
  src,
  fallbackSrc = FALLBACK_VENDOR_PHOTO,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Maki Vendor',
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>('primary');

  useEffect(() => {
    setCurrentSrc(src);
    setStage('primary');
  }, [src]);

  if (stage === 'failed') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#003B2A] via-[#0F4C3A] to-[#003B2A] text-white p-6 text-center"
      >
        <MakiIsotipo bgColor="#68EAC8" markColor="#003B2A" className="w-11 h-11" />
        <span className="font-title text-sm font-bold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc && fallbackSrc !== currentSrc) {
          setCurrentSrc(fallbackSrc);
          setStage('fallback');
        } else {
          setStage('failed');
        }
      }}
      className={className}
    />
  );
}

function IntegrationLogoImg({
  src,
  alt,
  label,
  className,
}: {
  src: string;
  alt: string;
  label: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-title text-base font-extrabold text-[#003B2A] tracking-tight whitespace-nowrap">
        {label}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function MakiVendorPage({ onNavigateHome }: MakiVendorPageProps) {
  const [activeBenefitTab, setActiveBenefitTab] = useState<BenefitTabKey>('rutas');
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [showPricingMatrix, setShowPricingMatrix] = useState(true);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const usersCount = useCountUp({
    target: 15000,
    prefix: '+',
    thousandsSeparator: '.',
    duration: 1300,
    threshold: 0.2,
  });

  const modulesCount = useCountUp({
    target: 12,
    prefix: '+',
    duration: 1000,
    easing: 'gentleEaseOut',
    threshold: 0.2,
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    if (!isTourPlaying) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % VIDEO_CHAPTERS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isTourPlaying]);

  const currentBenefit =
    BENEFIT_TABS.find((tab) => tab.key === activeBenefitTab) ?? BENEFIT_TABS[0];
  const activeChapter = VIDEO_CHAPTERS[activeChapterIdx] ?? VIDEO_CHAPTERS[0];

  return (
    <div className="bg-white text-[#003B2A] overflow-x-clip">
      {/* ============================================================
          SECTION 1 — BANNER DE ENTRADA (DARK #003B2A + #68EAC8 MINT)
         ============================================================ */}
      <section className="relative bg-[#003B2A] text-white pt-22 sm:pt-26 pb-14 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#68EAC8]/16 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-10%] w-[440px] h-[440px] rounded-full bg-[#68EAC8]/10 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="mb-5 sm:mb-6">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('inicio');
              }}
              className="inline-flex items-center gap-2 text-sm font-label font-semibold text-[#A7DEC8] hover:text-[#68EAC8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68EAC8] rounded-md py-1"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Volver al inicio</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#68EAC8]/20 border border-[#68EAC8]/30 text-[#68EAC8] font-label text-xs font-bold tracking-wider uppercase mb-4">
                <MakiIsotipo bgColor="#68EAC8" markColor="#003B2A" className="w-4 h-4 shrink-0" />
                <span>MAKI VENDOR 2.0 · VENTAS EN RUTA</span>
              </span>

              <h1 className="font-display text-[32px] sm:text-[42px] xl:text-[50px] font-black leading-[1.08] tracking-[-0.025em] text-white text-balance mb-4">
                Tu fuerza de ventas, reparto y cobranza bajo control
              </h1>

              <p className="font-body text-base sm:text-lg text-[#CBE8DA] leading-relaxed max-w-xl mb-7">
                Tus vendedores toman pedidos, cobran y siguen sus rutas desde el celular. Tú lo ves todo en tiempo real.
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-7">
                <button
                  type="button"
                  onClick={() => scrollToSection('demo-maki-vendor')}
                  className="btn-sheen min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#68EAC8] hover:bg-[#53DFBA] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                >
                  <span>Agendar demo gratis</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('planes-vendor')}
                  className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 bg-white/5 hover:bg-white/12 text-white font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68EAC8]"
                >
                  <span>Ver precios</span>
                </button>
              </div>

              {/* 3 Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-white/12 w-full">
                {HERO_TRUST_BADGES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2.5 text-[#E8F6EF]">
                      <span
                        className="w-8 h-8 rounded-lg bg-[#68EAC8]/18 text-[#68EAC8] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-label text-xs sm:text-[13px] font-semibold leading-snug">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Visual: Photo + Floating Real Check-in App Card PNG */}
            <div className="lg:col-span-6 pb-4 sm:pb-6">
              <div className="group relative">
                <div className="rounded-3xl p-2 bg-gradient-to-br from-[#68EAC8]/45 via-[#68EAC8]/20 to-white/10 shadow-2xl shadow-black/35">
                  <div className="relative rounded-[20px] overflow-hidden bg-[#0A2D22] aspect-[4/3]">
                    <ResilientImage
                      src={MEDIA.fotoBanner}
                      fallbackSrc={FALLBACK_VENDOR_PHOTO}
                      alt="Vendedor tomando pedidos y realizando check-in en ruta con Maki Vendor"
                      className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackTitle="Maki Vendor 2.0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003B2A]/45 via-transparent to-transparent"
                    />
                  </div>
                </div>

                {/* Floating transparent PNG tarjeta_check_in.png at bottom-right (28-32% width, clears face) */}
                <div className="pointer-events-none absolute -bottom-5 right-3 sm:right-5 w-[29%] sm:w-[30%] min-w-[110px] max-w-[190px] z-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
                  <img
                    src={MEDIA.tarjetaCheckIn}
                    alt="Tarjeta real de Check-in con fecha, ubicación y fotografía en Maki Vendor"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block drop-shadow-2xl select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — FRANJA DE CONFIANZA
         ============================================================ */}
      <section className="bg-[#F4FCFA] border-y border-[#003B2A]/10 py-7 sm:py-8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <p className="font-label text-xs sm:text-[13px] font-extrabold tracking-[0.12em] uppercase text-[#2D5446] text-center lg:text-left">
                NEGOCIOS QUE YA VENDEN CON MAKI
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 lg:gap-10">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <span
                    ref={usersCount.ref}
                    className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] leading-none tabular-nums"
                  >
                    {usersCount.displayValue}
                  </span>
                  <span className="font-label text-xs sm:text-[13px] font-semibold text-[#2D5446] mt-1">
                    usuarios activos
                  </span>
                </div>

                <div className="flex flex-col items-center lg:items-start text-center lg:text-left sm:border-l sm:border-[#003B2A]/12 sm:pl-6 lg:pl-8">
                  <span
                    ref={modulesCount.ref}
                    className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] leading-none tabular-nums"
                  >
                    {modulesCount.displayValue}
                  </span>
                  <span className="font-label text-xs sm:text-[13px] font-semibold text-[#2D5446] mt-1">
                    módulos
                  </span>
                </div>

                <div className="flex flex-col items-center lg:items-start text-center lg:text-left sm:border-l sm:border-[#003B2A]/12 sm:pl-6 lg:pl-8">
                  <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] leading-none">
                    Ecuador y Perú
                  </span>
                  <span className="font-label text-xs sm:text-[13px] font-semibold text-[#2D5446] mt-1">
                    soporte y presencia local
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — ¿PARA QUIÉN ES? (3 ROLE CARDS)
         ============================================================ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              PARA TU EQUIPO DE CAMPO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Un mismo sistema para todo tu equipo en la calle
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Maki Vendor organiza el trabajo de campo en tres roles. Un mismo usuario puede tener más de uno.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
            {ROLE_CARDS.map((role, idx) => {
              const Icon = role.icon;
              return (
                <RevealOnScroll key={role.id} delayMs={idx * 65} className="h-full">
                  <article className="group h-full rounded-3xl overflow-hidden bg-white border border-[#003B2A]/10 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl hover:border-[#68EAC8]">
                    <div className="relative h-44 w-full overflow-hidden bg-[#EFFDF8]">
                      <ResilientImage
                        src={role.image}
                        fallbackSrc={FALLBACK_VENDOR_PHOTO}
                        alt={role.alt}
                        className={`w-full h-full object-cover ${role.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                        fallbackTitle={role.title}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003B2A]/45 via-transparent to-transparent"
                      />
                      <span
                        className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-[#68EAC8] text-[#003B2A] inline-flex items-center justify-center shadow-md"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-title text-xl font-bold text-[#003B2A] mb-2">
                        {role.title}
                      </h3>
                      <p className="font-body text-sm sm:text-[15px] text-[#2D5446] leading-relaxed">
                        {role.desc}
                      </p>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          <RevealOnScroll className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-5 py-3 rounded-2xl sm:rounded-full bg-[#EFFDF8] border border-[#68EAC8]/55 text-center">
              <span className="font-label text-xs font-extrabold uppercase tracking-wider text-[#003B2A]">
                Ideal para:
              </span>
              <span className="font-body text-xs sm:text-sm font-semibold text-[#2D5446]">
                Distribuidoras · Mayoristas · Comercializadoras · Empresas con preventa y vendedores externos
              </span>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — BENEFICIOS (4 INTERACTIVE TABS + REAL MOCKUPS)
         ============================================================ */}
      <section className="bg-gradient-to-b from-[#EFFDF8] to-white py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll className="max-w-3xl mx-auto text-center mb-8">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              BENEFICIOS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Menos papel, más visitas y pedidos sin errores
            </h2>
          </RevealOnScroll>

          {/* 4 Interactive Tab Pills */}
          <div className="flex justify-center mb-8 lg:mb-10">
            <div
              role="tablist"
              aria-label="Beneficios de Maki Vendor"
              className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl sm:rounded-full bg-white border border-[#003B2A]/12 shadow-sm"
            >
              {BENEFIT_TABS.map((tab) => {
                const isSelected = tab.key === activeBenefitTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveBenefitTab(tab.key)}
                    className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-xl sm:rounded-full font-label text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] ${
                      isSelected
                        ? 'bg-[#003B2A] text-[#68EAC8] shadow-md'
                        : 'text-[#2D5446] hover:text-[#003B2A] hover:bg-[#EFFDF8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Content Swap */}
          <div
            key={currentBenefit.key}
            className="animate-panel-right grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center max-w-6xl mx-auto"
          >
            {/* Left: Benefit List Cards (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {currentBenefit.items.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-white border border-[#003B2A]/10 p-5 flex items-start gap-4 transition-all duration-200 hover:border-[#68EAC8] hover:shadow-md"
                  >
                    <span
                      className="w-10 h-10 rounded-xl bg-[#68EAC8]/25 text-[#003B2A] inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-title text-base font-bold text-[#003B2A] leading-snug mb-1">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                        {item.desc}
                      </p>
                      {item.note && (
                        <p className="font-body text-xs text-[#2D5446]/70 mt-1.5 italic">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right: Real App Mockup or Photo + Floating PNG Card (7 cols) */}
            <div className="lg:col-span-7">
              {currentBenefit.visualType === 'mockup' && (
                <div className="rounded-3xl bg-[#F4FCFA] border border-[#003B2A]/10 p-3 sm:p-4 shadow-lg">
                  <img
                    src={currentBenefit.image}
                    alt={currentBenefit.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[500px] object-contain rounded-2xl shadow-lg block mx-auto"
                  />
                </div>
              )}

              {currentBenefit.visualType === 'photo-overlay' && (
                <div className="group relative pb-5">
                  <div className="rounded-3xl overflow-hidden border border-[#003B2A]/12 bg-[#0A2D22] shadow-lg aspect-[4/3]">
                    <ResilientImage
                      src={currentBenefit.image}
                      fallbackSrc={FALLBACK_VENDOR_PHOTO}
                      alt={currentBenefit.imageAlt}
                      className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                      fallbackTitle="App del vendedor"
                    />
                  </div>
                  {currentBenefit.overlayImage && (
                    <div className="pointer-events-none absolute -bottom-2 right-3 sm:right-5 w-[33%] sm:w-[35%] min-w-[135px] max-w-[240px] z-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
                      <img
                        src={currentBenefit.overlayImage}
                        alt={currentBenefit.overlayAlt ?? 'Tarjeta de cliente Maki Vendor'}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block drop-shadow-2xl select-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {currentBenefit.visualType === 'photo' && (
                <div className="group rounded-3xl overflow-hidden border border-[#003B2A]/12 bg-[#0A2D22] shadow-lg aspect-[4/3]">
                  <ResilientImage
                    src={currentBenefit.image}
                    fallbackSrc={FALLBACK_VENDOR_PHOTO}
                    alt={currentBenefit.imageAlt}
                    className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                    fallbackTitle="Control desde la web"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5 — VIDEO EXPLICATIVO (DARK #003B2A STRIP)
         ============================================================ */}
      <section className="bg-[#003B2A] text-white py-14 lg:py-18">
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/20 border border-[#68EAC8]/35 text-[#68EAC8] font-label text-xs font-bold tracking-wider uppercase mb-3">
              CONOCE MAKI VENDOR
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-3">
              Así trabaja tu equipo de campo con Maki Vendor
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#CBE8DA]">
              De armar la ruta en la oficina a entregar el pedido: mira un día completo en menos de 2 minutos.
            </p>
          </RevealOnScroll>

          {/* Centered 16:9 Interactive Video Showcase using 05_portada_video.png */}
          <RevealOnScroll className="max-w-[960px] mx-auto">
            <div className="group relative rounded-3xl overflow-hidden border border-[#68EAC8]/35 bg-[#092B20] shadow-2xl shadow-black/40 mb-5">
              <div className="relative aspect-video w-full">
                <ResilientImage
                  src={MEDIA.portadaVideo}
                  fallbackSrc={FALLBACK_VENDOR_PHOTO}
                  alt="Portada de video explicativo de Maki Vendor mostrando mapa de ruta y recorrido del equipo de campo"
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    isTourPlaying ? 'scale-[1.03]' : 'group-hover:scale-[1.02]'
                  }`}
                  fallbackTitle="Video Maki Vendor"
                />

                {/* Full-frame Play/Pause Clickable Surface */}
                <button
                  type="button"
                  onClick={() => setIsTourPlaying((prev) => !prev)}
                  aria-label={
                    isTourPlaying
                      ? 'Pausar recorrido interactivo de Maki Vendor'
                      : 'Reproducir recorrido interactivo de Maki Vendor'
                  }
                  className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#68EAC8]"
                >
                  <span className="sr-only">
                    {isTourPlaying ? 'Pausar recorrido' : 'Reproducir recorrido'}
                  </span>
                </button>

                {/* Interactive Playing HUD Overlay (clean poster when idle, rich HUD on hover/play) */}
                <div
                  className={`pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 transition-opacity duration-300 ${
                    isTourPlaying
                      ? 'opacity-100 bg-gradient-to-t from-[#003B2A]/95 via-[#003B2A]/55 to-[#003B2A]/45'
                      : 'opacity-0 group-hover:opacity-100 bg-gradient-to-t from-[#003B2A]/80 via-transparent to-[#003B2A]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#003B2A]/90 backdrop-blur-md border border-[#68EAC8]/30 font-label text-xs font-bold text-white">
                      <MakiIsotipo bgColor="#68EAC8" markColor="#003B2A" className="w-4 h-4 shrink-0" />
                      <span>
                        Capítulo {activeChapterIdx + 1} de {VIDEO_CHAPTERS.length} ·{' '}
                        {activeChapter.label}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#003B2A]/90 backdrop-blur-md border border-white/15 font-label text-xs font-bold text-[#68EAC8] tabular-nums">
                      {isTourPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-[#68EAC8]" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-[#68EAC8]" aria-hidden="true" />
                      )}
                      <span>{activeChapter.time} / 1:58</span>
                    </span>
                  </div>

                  <div>
                    <div className="max-w-2xl mb-3">
                      <h3 className="font-title text-base sm:text-xl font-bold text-white leading-snug">
                        {activeChapter.headline}
                      </h3>
                      <p className="hidden sm:block font-body text-sm text-[#CBE8DA] mt-1 leading-relaxed">
                        {activeChapter.detail}
                      </p>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
                      {VIDEO_CHAPTERS.map((ch, idx) => (
                        <div key={ch.id} className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              idx <= activeChapterIdx ? 'w-full bg-[#68EAC8]' : 'w-0'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {isTourPlaying && (
              <p className="sm:hidden font-body text-sm text-[#CBE8DA] text-center mb-4 px-2">
                {activeChapter.detail}
              </p>
            )}

            {/* 7 Interactive Chapter Pills */}
            <div
              role="tablist"
              aria-label="Capítulos del recorrido de Maki Vendor"
              className="flex flex-wrap items-center justify-center gap-2 mb-7"
            >
              {VIDEO_CHAPTERS.map((chapter, idx) => {
                const isSelected = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveChapterIdx(idx);
                      setIsTourPlaying(true);
                    }}
                    className={`min-h-[40px] px-4 py-2 rounded-full font-label text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68EAC8] ${
                      isSelected
                        ? 'bg-[#68EAC8] text-[#003B2A] shadow-md'
                        : 'bg-[#124938] text-[#CBE8DA] border border-white/10 hover:text-white hover:border-[#68EAC8]/50'
                    }`}
                  >
                    {chapter.label}
                  </button>
                );
              })}
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => scrollToSection('demo-maki-vendor')}
                className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#68EAC8] hover:bg-[#53DFBA] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
              >
                <span>Agendar demo gratis</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 6 — PLANES Y PRECIOS (id="planes-vendor" — MATRIX)
         ============================================================ */}
      <section
        id="planes-vendor"
        className="bg-gradient-to-b from-[#F4FCFA] to-white py-14 lg:py-20"
      >
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              PRECIOS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Paga solo por los usuarios que necesitas
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Precio anual por usuario. Mientras más usuarios, menor el precio de cada uno.
            </p>
          </RevealOnScroll>

          {/* Highlighted Dark #003B2A Spotlight Summary Card */}
          <RevealOnScroll className="rounded-3xl bg-[#003B2A] text-white border-2 border-[#68EAC8]/60 p-6 sm:p-8 lg:p-10 shadow-xl shadow-[#003B2A]/15 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-wider text-[#68EAC8] mb-2">
                  <MakiIsotipo bgColor="#68EAC8" markColor="#003B2A" className="w-4 h-4 shrink-0" />
                  <span>Tarifa por volumen de usuarios</span>
                </span>
                <p className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black leading-tight text-white tabular-nums">
                  Desde <span className="text-[#68EAC8]">$140 + IVA</span>{' '}
                  <span className="text-lg sm:text-xl font-bold text-[#CBE8DA]">
                    por usuario al año
                  </span>
                </p>

                <ul className="mt-5 space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#E8F6EF]">
                    <span
                      className="w-5 h-5 rounded-full bg-[#68EAC8]/20 text-[#68EAC8] inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                    </span>
                    <span>
                      Arranque desde $200 + IVA, pago único, según la implementación (hasta $500)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#E8F6EF]">
                    <span
                      className="w-5 h-5 rounded-full bg-[#68EAC8]/20 text-[#68EAC8] inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                    </span>
                    <span>Incluye 3 horas de capacitación virtual</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={() => scrollToSection('demo-maki-vendor')}
                  className="btn-sheen min-h-[48px] w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#68EAC8] hover:bg-[#53DFBA] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                >
                  <span>Cotizar para mi equipo</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-expanded={showPricingMatrix}
                  aria-controls="vendor-pricing-matrix"
                  onClick={() => setShowPricingMatrix((prev) => !prev)}
                  className="min-h-[46px] w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/25 bg-white/8 hover:bg-white/14 text-white font-label text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68EAC8]"
                >
                  <span>Ver tabla completa por usuarios e ítems</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#68EAC8] transition-transform duration-300 ${
                      showPricingMatrix ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Expandable Exact 4x3 Pricing Matrix */}
          {showPricingMatrix && (
            <div
              id="vendor-pricing-matrix"
              className="rounded-3xl bg-white border border-[#003B2A]/12 shadow-sm overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[#003B2A] text-white">
                      <th
                        scope="col"
                        className="py-4 px-5 sm:px-6 font-label text-xs sm:text-sm font-bold uppercase tracking-wider"
                      >
                        Usuarios
                      </th>
                      <th
                        scope="col"
                        className="py-4 px-5 sm:px-6 font-label text-xs sm:text-sm font-bold uppercase tracking-wider"
                      >
                        Hasta 1.000 ítems
                      </th>
                      <th
                        scope="col"
                        className="py-4 px-5 sm:px-6 font-label text-xs sm:text-sm font-bold uppercase tracking-wider"
                      >
                        2.000 a 3.000 ítems
                      </th>
                      <th
                        scope="col"
                        className="py-4 px-5 sm:px-6 font-label text-xs sm:text-sm font-bold uppercase tracking-wider"
                      >
                        3.001 a 5.000 ítems
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#003B2A]/10">
                    {PRICING_MATRIX_ROWS.map((row) => (
                      <tr
                        key={row.users}
                        className={
                          row.bestVolume
                            ? 'bg-[#EFFDF8] font-semibold'
                            : 'bg-white hover:bg-[#F4FCFA]/70 transition-colors'
                        }
                      >
                        <th
                          scope="row"
                          className="py-4 px-5 sm:px-6 font-title text-sm sm:text-base font-bold text-[#003B2A] whitespace-nowrap"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="tabular-nums">{row.users}</span>
                            {row.bestVolume && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#68EAC8] text-[#003B2A] font-label text-[11px] font-extrabold tracking-wide uppercase">
                                Mejor tarifa
                              </span>
                            )}
                          </div>
                        </th>
                        <td className="py-4 px-5 sm:px-6 font-display text-sm sm:text-base font-extrabold text-[#003B2A] tabular-nums whitespace-nowrap">
                          {row.tier1}
                        </td>
                        <td className="py-4 px-5 sm:px-6 font-display text-sm sm:text-base font-extrabold text-[#003B2A] tabular-nums whitespace-nowrap">
                          {row.tier2}
                        </td>
                        <td className="py-4 px-5 sm:px-6 font-display text-sm sm:text-base font-extrabold text-[#003B2A] tabular-nums whitespace-nowrap">
                          {row.tier3}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 sm:px-6 py-3.5 bg-[#F4FCFA] border-t border-[#003B2A]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-[#2D5446]">
                <span>Valores anuales por usuario en USD. No incluyen IVA.</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('demo-maki-vendor')}
                  className="font-label font-bold text-[#003B2A] hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  <span>Solicitar cotización personalizada</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          SECTION 7 — CÓMO EMPIEZAS EN 3 PASOS
         ============================================================ */}
      <section className="bg-white py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll className="max-w-3xl mx-auto text-center mb-10 lg:mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              ASÍ DE FÁCIL
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Tu equipo vendiendo con Maki Vendor en 3 pasos
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto mb-8">
            {/* Left Photo (5 cols) */}
            <RevealOnScroll className="lg:col-span-5">
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#003B2A]/10 bg-[#EFFDF8] aspect-[4/3]">
                <ResilientImage
                  src={MEDIA.fotoComoEmpiezas}
                  fallbackSrc={FALLBACK_VENDOR_PHOTO}
                  alt="Equipo comercial configurando Maki Vendor junto a un especialista de implementación"
                  className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle="Implementación Maki Vendor"
                />
              </div>
            </RevealOnScroll>

            {/* Right Connected Vertical Timeline 01 -> 02 -> 03 (7 cols) */}
            <div className="lg:col-span-7 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-6 top-8 bottom-8 w-0.5 bg-[#68EAC8]"
              />
              <ol className="space-y-5">
                {ONBOARDING_STEPS.map((step, idx) => (
                  <RevealOnScroll key={step.num} delayMs={idx * 70}>
                    <li className="relative flex items-start gap-4 sm:gap-5 rounded-2xl bg-[#F4FCFA] border border-[#003B2A]/10 p-5 sm:p-6 transition-all duration-200 hover:border-[#68EAC8] hover:shadow-md">
                      <span className="relative z-10 w-12 h-12 rounded-2xl bg-[#003B2A] text-[#68EAC8] font-display text-base font-extrabold tabular-nums inline-flex items-center justify-center shrink-0 shadow-sm">
                        {step.num}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="font-title text-lg font-bold text-[#003B2A] mb-1">
                          {step.title}
                        </h3>
                        <p className="font-body text-sm sm:text-[15px] text-[#2D5446] leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  </RevealOnScroll>
                ))}
              </ol>
            </div>
          </div>

          {/* Requirement Pill Below */}
          <RevealOnScroll className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-5 py-3 rounded-2xl sm:rounded-full bg-[#EFFDF8] border border-[#68EAC8]/55 text-center">
              <Smartphone className="w-4 h-4 text-[#003B2A] shrink-0" aria-hidden="true" />
              <span className="font-label text-xs sm:text-sm font-bold text-[#003B2A]">
                Qué necesitas:
              </span>
              <span className="font-body text-xs sm:text-sm text-[#2D5446]">
                Celulares Android para tu equipo y conexión a internet para sincronizar.
              </span>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — SE CONECTA CON TU SISTEMA (INTEGRACIONES)
         ============================================================ */}
      <section className="bg-gradient-to-b from-[#F4FCFA] to-white py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              INTEGRACIONES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Tus pedidos llegan directo a tu sistema
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Maki Vendor trabaja con Maki Pos y se integra con FENIX: los pedidos del campo entran sin volver a digitarlos.
            </p>
          </RevealOnScroll>

          {/* 3 Uniformly Aligned Logo Cards (consistent h-10 logo box height) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <RevealOnScroll delayMs={0} className="h-full">
              <article className="h-full rounded-2xl bg-white border border-[#003B2A]/10 p-6 flex flex-col items-center text-center gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#68EAC8]">
                <div className="h-10 flex items-center justify-center gap-2.5">
                  <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-9 h-9 shrink-0" />
                  <span className="font-display text-xl font-black text-[#003B2A] tracking-tight">
                    Maki Pos
                  </span>
                </div>
                <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                  Facturación electrónica, inventario y despacho conectados al instante.
                </p>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={65} className="h-full">
              <article className="h-full rounded-2xl bg-white border border-[#003B2A]/10 p-6 flex flex-col items-center text-center gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#68EAC8]">
                <div className="h-10 flex items-center justify-center">
                  <IntegrationLogoImg
                    src="https://fenixcorp.fenixerp.com/web/image/website/1/logo/ADS%20SOFTWARE%20CIA.%20LTDA?unique=b9ed220"
                    alt="Logo oficial de FENIX"
                    label="FENIX"
                    className="h-8 w-auto max-w-[140px] object-contain"
                  />
                </div>
                <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                  Sincroniza pedidos, clientes, cartera y contabilidad sin doble digitación.
                </p>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={130} className="h-full">
              <article className="h-full rounded-2xl bg-white border border-[#003B2A]/10 p-6 flex flex-col items-center text-center gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#68EAC8]">
                <div className="h-10 flex items-center justify-center gap-2.5">
                  <IntegrationLogoImg
                    src="https://commons.wikimedia.org/wiki/Special:FilePath/Google_Play_2022_icon.svg"
                    alt="Logo oficial de Google Play para App Android"
                    label="App Android"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="font-title text-base font-bold text-[#003B2A] whitespace-nowrap">
                    App Android
                  </span>
                </div>
                <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                  Aplicación liviana para tus vendedores, repartidores y cobradores en ruta.
                </p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 9 — PREGUNTAS FRECUENTES (2-COL STICKY + 7 FAQS)
         ============================================================ */}
      <section className="bg-white py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
            {/* Left Sticky Column (4 cols) */}
            <RevealOnScroll className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col items-start gap-4">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase">
                PREGUNTAS FRECUENTES
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
                Preguntas frecuentes
              </h2>
              <p className="font-body text-sm sm:text-[15px] text-[#2D5446] leading-relaxed">
                ¿Tienes dudas sobre rutas, celulares compatibles o integración con tu sistema? Conversa con nuestro equipo.
              </p>
              <a
                href="https://wa.me/593984462763"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#003B2A] hover:bg-[#004E38] text-[#68EAC8] font-label text-sm font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </RevealOnScroll>

            {/* Right Accordion Column (8 cols) */}
            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <RevealOnScroll key={item.q} delayMs={idx * 40}>
                    <div
                      className={`rounded-2xl border transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#EFFDF8] border-[#68EAC8]'
                          : 'bg-white border-[#003B2A]/10 hover:border-[#68EAC8]/70'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#003B2A] rounded-2xl"
                      >
                        <span className="font-title text-base sm:text-[17px] font-bold text-[#003B2A] leading-snug">
                          {item.q}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-200 ${
                            isOpen
                              ? 'bg-[#003B2A] text-[#68EAC8] rotate-180'
                              : 'bg-[#68EAC8]/25 text-[#003B2A]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 sm:px-6 pb-5 font-body text-sm sm:text-[15px] text-[#2D5446] leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — FORMULARIO CLIENTIFY 311947 (id="demo-maki-vendor")
         ============================================================ */}
      <section
        id="demo-maki-vendor"
        className="bg-gradient-to-b from-[#FAFDFB] to-white py-14 lg:py-20 border-t border-[#003B2A]/10"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column (5 cols) */}
            <RevealOnScroll className="lg:col-span-5 flex flex-col gap-4">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#68EAC8]/25 border border-[#68EAC8]/55 text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                  ASESORÍA PERSONALIZADA
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                  Agenda tu demo gratuita de Maki Vendor
                </h2>
                <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
                  Cuéntanos cómo vende tu equipo y te mostramos cómo organizarlo con Maki Vendor.
                </p>
              </div>

              {/* Clean Visual Showcase of 10_formulario_tarjetas.png */}
              <div className="rounded-2xl overflow-hidden bg-[#F4FCFA] border border-[#003B2A]/10 shadow-sm my-2">
                <img
                  src={MEDIA.formularioTarjetas}
                  alt="Vista previa de tarjetas reales de visita y check-in en Maki Vendor"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain"
                />
              </div>

              <div>
                <a
                  href="https://wa.me/593984462763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#13D066] hover:bg-[#11be5d] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Escríbenos por WhatsApp (+593 98 446 2763)</span>
                </a>
              </div>

              <p className="font-body text-sm text-[#2D5446]/80 leading-relaxed max-w-md">
                Te contactamos por WhatsApp en horario laboral. Tus datos solo se usan para atender tu solicitud.
              </p>
            </RevealOnScroll>

            {/* Right Column: Official Clientify 311947 Embed (7 cols) */}
            <RevealOnScroll delayMs={100} className="lg:col-span-7 w-full min-w-0">
              <MakiVendorClientifyForm />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
