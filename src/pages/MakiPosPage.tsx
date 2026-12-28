import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  Check,
  ChefHat,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Factory,
  FileDown,
  Gift,
  Headphones,
  HeartHandshake,
  MessageCircle,
  Monitor,
  Pause,
  Play,
  QrCode,
  ReceiptText,
  ScanLine,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  UserCheck,
  UtensilsCrossed,
  Wallet,
  Warehouse,
  WifiOff,
} from 'lucide-react';
import heroPosVisual from '../assets/images/hero_maki_pos_showcase_1798469032933.jpg';
import videoDemoPoster from '../assets/images/video_maki_pos_demo_1798469037498.jpg';
import { MakiIsotipo } from '../components/MakiLogo';
import { MakiPosClientifyForm } from '../components/MakiPosClientifyForm';
import { HardwareDeviceKey, MakiPosHardwareArt } from '../components/MakiPosHardwareArt';

interface MakiPosPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const BUSINESS_TYPES = [
  {
    id: 'profesionales',
    title: 'Profesionales y servicios',
    desc: 'Solo necesitas facturar desde el celular.',
    targetId: 'facturacion-electronica',
    ctaLabel: 'Ver facturación',
    icon: Smartphone,
  },
  {
    id: 'comercial',
    title: 'Minimarkets, boutiques y repuestos',
    desc: 'Inventario, caja y ventas rápidas.',
    targetId: 'maki-pos-comercial',
    ctaLabel: 'Ver Maki Pos Comercial',
    icon: Store,
  },
  {
    id: 'restaurante',
    title: 'Restaurantes, cafeterías y bares',
    desc: 'Mesas, comandas, cocina y menú con QR.',
    targetId: 'maki-pos-restaurante',
    ctaLabel: 'Ver Maki Pos Restaurante',
    icon: UtensilsCrossed,
  },
  {
    id: 'fidelizacion',
    title: 'Cualquier negocio que quiere que sus clientes vuelvan',
    desc: 'Cashback y sellos.',
    targetId: 'fidelizacion-maki',
    ctaLabel: 'Ver Fidelización Maki',
    icon: HeartHandshake,
  },
] as const;

const FACTURACION_BENEFITS = [
  {
    title: 'Con o sin internet',
    desc: 'Sigues facturando y todo se sincroniza al volver la conexión.',
    icon: WifiOff,
  },
  {
    title: 'Envío inmediato',
    desc: 'Tus comprobantes llegan al cliente por WhatsApp o correo.',
    icon: Send,
  },
  {
    title: 'Consulta de RUC y cédula',
    desc: 'Los datos del cliente se llenan solos.',
    icon: UserCheck,
  },
  {
    title: 'Implementación gratis',
    desc: 'Implementación gratis en todos los planes.',
    icon: ShieldCheck,
  },
] as const;

const FACTURACION_PLANS_PAGE = [
  {
    id: 'basico',
    name: 'Básico',
    docs: '24 documentos al año',
    users: '1 usuario',
    soloPrice: '$4,99',
    firmaPrice: '$25,99',
    popular: false,
  },
  {
    id: 'promo',
    name: 'Promo',
    docs: '72 documentos al año',
    users: '1 usuario',
    soloPrice: '$15,99',
    firmaPrice: '$36,99',
    popular: false,
  },
  {
    id: 'smart',
    name: 'Smart',
    docs: '180 documentos al año',
    users: '1 usuario',
    soloPrice: '$35,99',
    firmaPrice: '$56,99',
    popular: false,
  },
  {
    id: 'platino',
    name: 'Platino',
    docs: '300 documentos al año',
    users: '2 usuarios',
    soloPrice: '$45,99',
    firmaPrice: '$66,99',
    popular: true,
  },
  {
    id: 'plus',
    name: 'Plus',
    docs: '720 documentos al año',
    users: '2 usuarios',
    soloPrice: '$65,99',
    firmaPrice: '$86,99',
    popular: false,
  },
  {
    id: 'ilimitado',
    name: 'Ilimitado',
    docs: 'Documentos ilimitados',
    users: '2 usuarios',
    soloPrice: '$89,99',
    firmaPrice: '$110,99',
    popular: false,
  },
] as const;

const COMERCIAL_BENEFITS = [
  {
    title: 'Inventario a tu medida',
    desc: 'Maneja tallas, colores y sabores, y vende por kilo, litro o metro.',
    icon: Boxes,
    isNew: false,
    spanClass: 'md:col-span-3 lg:col-span-4',
  },
  {
    title: 'Caja ordenada',
    desc: 'Apertura, cierre y arqueo de caja para saber cuánto vendiste cada día.',
    icon: Calculator,
    isNew: false,
    spanClass: 'md:col-span-3 lg:col-span-4',
  },
  {
    title: 'Compras sin digitar',
    desc: 'Importa tus documentos electrónicos del SRI directo al sistema.',
    icon: FileDown,
    isNew: false,
    spanClass: 'md:col-span-3 lg:col-span-4',
  },
  {
    title: 'Varias bodegas',
    desc: 'Transfiere mercadería entre bodegas con aprobación y toma física desde la app.',
    icon: Warehouse,
    isNew: false,
    spanClass: 'md:col-span-3 lg:col-span-6',
  },
  {
    title: 'Reportes Smart',
    desc: 'Revisa ventas, caja y servicios desde la web o tu celular.',
    icon: BarChart3,
    isNew: false,
    spanClass: 'md:col-span-6 lg:col-span-6',
  },
  {
    title: 'Producción directa',
    desc: 'Controla los insumos de lo que fabricas, como helados, chocolates o prendas.',
    icon: Factory,
    isNew: true,
    spanClass: 'md:col-span-3 lg:col-span-6',
  },
  {
    title: 'Publicidad en tu caja',
    desc: 'Muestra tus promociones en equipos de doble pantalla.',
    icon: Monitor,
    isNew: true,
    spanClass: 'md:col-span-3 lg:col-span-6',
  },
] as const;

const RESTAURANTE_BENEFITS = [
  {
    title: 'Mesas y comandas',
    desc: 'Crea mesas y pisos, y trabaja con un pedido por mesa o uno por cliente.',
    icon: UtensilsCrossed,
    isNew: false,
  },
  {
    title: 'Monitor de cocina',
    desc: 'Sigue cada comanda, su estado y sus tiempos de preparación y entrega.',
    icon: ChefHat,
    isNew: false,
  },
  {
    title: 'Menú digital con QR',
    desc: 'Créalo desde el administrador, edítalo cuando quieras y ponlo en tus mesas.',
    icon: QrCode,
    isNew: true,
  },
  {
    title: 'Cuentas y cobros',
    desc: 'Divide cuentas, registra la propina y cobra con efectivo, tarjeta o Deuna.',
    icon: CreditCard,
    isNew: false,
  },
] as const;

const RESTAURANTE_PLANS_PAGE = [
  {
    id: 'light',
    name: 'Light',
    idealFor: 'Fast food',
    price: '$150',
    features: [
      '1 administrador y 1 cajero',
      'Impresión de comandas',
      'Facturación ilimitada y envío por WhatsApp',
    ],
    popular: false,
  },
  {
    id: 'smart',
    name: 'Smart',
    idealFor: 'Restaurantes medianos',
    price: '$250',
    features: [
      'Mapa de mesas y recetas',
      'División de cuentas',
      'Cobros con Deuna',
      'Inventario incluido',
    ],
    popular: true,
  },
  {
    id: 'silver',
    name: 'Silver',
    idealFor: 'Restaurantes medianos',
    price: '$550',
    features: [
      '3 meseros',
      'Creación de mesas desde la app',
      'Compras e inventario',
      'Cuentas por cobrar y pagar',
    ],
    popular: false,
  },
  {
    id: 'gold',
    name: 'Gold',
    idealFor: 'Restaurantes avanzados',
    price: '$950',
    features: [
      '2 cajeros y 6 meseros',
      'Monitor de cocina incluido',
      'Recetas compuestas',
      'Administrador móvil',
    ],
    popular: false,
  },
] as const;

const FIDELIZACION_BENEFITS = [
  {
    title: 'Cashback y sellos',
    desc: 'Tus clientes acumulan puntos o sellos en cada compra y canjean premios.',
    icon: Sparkles,
  },
  {
    title: 'Tarjeta en el celular',
    desc: 'Con tu logo, sin descargar apps. Se registran con un QR.',
    icon: Wallet,
  },
  {
    title: 'Gift cards y cupones',
    desc: 'Monto fijo o libre, descuentos por días u horarios, por WhatsApp o impresos.',
    icon: Gift,
  },
] as const;

const FIDELIZACION_STEPS = [
  {
    num: '01',
    title: 'Guarda',
    desc: 'Escanea el QR y guarda su tarjeta',
    icon: QrCode,
  },
  {
    num: '02',
    title: 'Acumula',
    desc: 'Cada factura suma puntos o sellos',
    icon: ReceiptText,
  },
  {
    num: '03',
    title: 'Canjea',
    desc: 'Muestra su QR y recibe su premio',
    icon: ScanLine,
  },
] as const;

const FIDELIZACION_PLANS = [
  {
    id: 'todo',
    name: 'Todo',
    price: '$25',
    summary: 'Cashback, sellos, gift cards y cupones',
    limit: 'Límite: 500 clientes, 500 tarjetas, 500 gift cards y 500 cupones',
    favorite: true,
  },
  {
    id: 'cashback',
    name: 'Solo Cashback',
    price: '$20',
    summary: 'Cashback por puntos',
    limit: 'Límite: 500 clientes',
    favorite: false,
  },
  {
    id: 'sellos',
    name: 'Solo Sellos',
    price: '$12',
    summary: 'Sellos de lealtad; no necesita Maki Pos',
    limit: 'Límite: 500 tarjetas y 4 tarjetas diferentes',
    favorite: false,
  },
] as const;

const VIDEO_CHAPTERS = [
  {
    id: 'abrir-caja',
    label: 'Abrir caja',
    time: '0:00',
    headline: 'Abre turno en segundos con control de efectivo inicial',
    detail: 'Registra tu fondo de caja, selecciona usuario y deja todo listo para vender desde la web, tablet o terminal iMin.',
  },
  {
    id: 'factura-sri',
    label: 'Factura SRI',
    time: '0:18',
    headline: 'Consulta RUC o cédula y emite tu factura al instante',
    detail: 'Los datos del cliente se completan solos y el comprobante autorizado llega por WhatsApp o correo electrónico.',
  },
  {
    id: 'modo-offline',
    label: 'Modo sin internet',
    time: '0:36',
    headline: 'Sigue vendiendo aunque se vaya la señal',
    detail: 'Maki Pos guarda tus facturas en cola local y las sincroniza automáticamente con el SRI apenas vuelve la conexión.',
  },
  {
    id: 'inventario',
    label: 'Inventario',
    time: '0:54',
    headline: 'Stock actualizado por bodega, talla, color o unidad',
    detail: 'Cada venta descuenta inventario en vivo e importa tus compras electrónicas del SRI sin digitación manual.',
  },
  {
    id: 'restaurante-qr',
    label: 'Restaurante QR',
    time: '1:12',
    headline: 'Mapa de mesas, comandas a cocina y menú con QR',
    detail: 'Toma pedidos por mesa o cliente, divide cuentas fácilmente y cobra en efectivo, tarjeta o Deuna.',
  },
  {
    id: 'fidelizacion-wallet',
    label: 'Fidelización Wallet',
    time: '1:28',
    headline: 'Tarjetas de cashback y sellos directo en Apple y Google Wallet',
    detail: 'Tus clientes escanean un QR, acumulan beneficios en cada factura y vuelven por sus premios.',
  },
  {
    id: 'reportes-smart',
    label: 'Reportes Smart',
    time: '1:44',
    headline: 'Cierra caja y revisa tus ventas desde el celular',
    detail: 'Consulta arqueos, productos más vendidos y el estado de tu operación en tiempo real desde cualquier lugar.',
  },
] as const;

const ONBOARDING_STEPS = [
  {
    num: '01',
    title: 'Agenda tu demo',
    desc: 'Te mostramos Maki Pos con los procesos de tu negocio.',
  },
  {
    num: '02',
    title: 'Implementación guiada',
    desc: 'Configuramos tu sistema, activamos tu facturación y te capacitamos 4 horas en línea.',
  },
  {
    num: '03',
    title: 'Vende',
    desc: 'Empiezas a facturar y el Help Desk con IA te acompaña.',
  },
] as const;

const HARDWARE_ITEMS: {
  key: HardwareDeviceKey;
  name: string;
  category: string;
  note?: string;
}[] = [
  {
    key: 'imin-d4',
    name: 'iMin D4',
    category: 'Terminal de escritorio doble pantalla',
  },
  {
    key: 'imin-falcon',
    name: 'iMin Falcon',
    category: 'Terminal compacto de mostrador',
  },
  {
    key: 'imin-swift-2-pro',
    name: 'iMin Swift 2 Pro',
    category: 'Terminal portátil con impresora',
    note: 'Comercio y facturación; no aplica para Restaurante',
  },
  {
    key: 'imin-swan',
    name: 'iMin Swan',
    category: 'Terminal premium de alto rendimiento',
    note: 'Requerido para Restaurante Silver y Gold',
  },
  {
    key: 'tablets-android',
    name: 'Tablets Android',
    category: 'Movilidad para caja y meseros',
  },
  {
    key: 'impresoras-termicas',
    name: 'Impresoras térmicas',
    category: 'Tickets, facturas y comandas 58 mm / 80 mm',
  },
  {
    key: 'lectores-codigo',
    name: 'Lectores de código de barras',
    category: 'Cobro ágil e inventario rápido',
  },
  {
    key: 'cajon-balanza',
    name: 'Cajón de dinero y balanza',
    category: 'Integración directa para venta por peso',
  },
];

const OFFICIAL_INTEGRATIONS = [
  {
    id: 'sri',
    title: 'SRI',
    subtitle: 'Comprobantes electrónicos e importación directa',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/SRI.svg',
        alt: 'Logo oficial del SRI Ecuador',
        label: 'SRI',
        className: 'h-7 w-auto max-w-[92px] object-contain',
      },
    ],
  },
  {
    id: 'deuna',
    title: 'Deuna',
    subtitle: 'Cobros ágiles desde tu caja',
    logos: [
      {
        src: 'https://www.deuna.ec/_astro/logo-deuna-new.NKgWk8TW.svg',
        alt: 'Logo oficial de Deuna',
        label: 'Deuna',
        className: 'h-6 w-auto max-w-[104px] object-contain',
      },
    ],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    subtitle: 'Envío inmediato de facturas y cupones',
    logos: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
        alt: 'Logo oficial de WhatsApp',
        label: 'WhatsApp',
        className: 'h-7 w-7 object-contain',
      },
    ],
  },
  {
    id: 'wallets',
    title: 'Apple Wallet y Google Wallet',
    subtitle: 'Tarjetas de fidelización en el celular',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Wallet_Icon.svg',
        alt: 'Logo oficial de Apple Wallet',
        label: 'Apple Wallet',
        className: 'h-7 w-auto object-contain',
      },
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google_Wallet_icon.svg',
        alt: 'Logo oficial de Google Wallet',
        label: 'Google Wallet',
        className: 'h-6 w-auto object-contain',
      },
    ],
  },
  {
    id: 'fenix',
    title: 'FENIX',
    subtitle: 'Respaldo y conexión con tu contabilidad',
    logos: [
      {
        src: 'https://fenixcorp.fenixerp.com/web/image/website/1/logo/ADS%20SOFTWARE%20CIA.%20LTDA?unique=b9ed220',
        alt: 'Logo oficial de FENIX',
        label: 'FENIX',
        className: 'h-7 w-auto max-w-[116px] object-contain',
      },
    ],
  },
] as const;

const FAQ_ITEMS = [
  {
    q: '¿Funciona sin internet?',
    a: 'Sí. Maki Pos sigue facturando sin conexión y sincroniza la información cuando vuelve el internet.',
  },
  {
    q: '¿Es difícil de usar?',
    a: 'No. Está diseñado para aprender rápido, y la implementación es guiada con capacitación virtual de 4 horas.',
  },
  {
    q: '¿Mi negocio es pequeño, me sirve?',
    a: 'Sí. Maki se adapta desde negocios pequeños y crece contigo.',
  },
  {
    q: '¿Puedo empezar solo con facturación?',
    a: 'Sí. Empiezas con un plan de facturación y sumas inventario, restaurante o fidelización cuando lo necesites.',
  },
  {
    q: '¿Qué necesito para empezar?',
    a: 'RUC activo, firma electrónica vigente y un correo para enviar y recibir comprobantes.',
  },
  {
    q: '¿Funciona en mi celular?',
    a: 'Sí. Trabajas desde la web o con la app para Android e iOS.',
  },
  {
    q: '¿Puedo pasar mi información desde otro sistema?',
    a: 'Sí. Te acompañamos en la configuración inicial y la carga de tus productos.',
  },
  {
    q: '¿Qué soporte tengo?',
    a: 'Help Desk con IA, base de conocimiento, webinars de actualización y acompañamiento después de la implementación.',
  },
] as const;

function LogoWithFallback({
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
      <span className="font-label text-xs font-bold text-[#003B2A] whitespace-nowrap">
        {label}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function MakiPosPage({ onNavigateHome }: MakiPosPageProps) {
  const [withFirma, setWithFirma] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [videoImgFailed, setVideoImgFailed] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);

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

  // Interactive video tour playback advancing smoothly across chapters when playing
  useEffect(() => {
    if (!isTourPlaying) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % VIDEO_CHAPTERS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isTourPlaying]);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const container = carouselRef.current;
    if (!container) return;
    const step = Math.max(280, Math.round(container.clientWidth * 0.72));
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const activeChapter = VIDEO_CHAPTERS[activeChapterIdx] ?? VIDEO_CHAPTERS[0];

  return (
    <div className="bg-white text-[#003B2A] overflow-x-clip">
      {/* ============================================================
          SECTION 1 — BANNER DE ENTRADA (DARK #003B2A HERO)
         ============================================================ */}
      <section className="relative bg-[#003B2A] text-white pt-24 sm:pt-28 pb-14 sm:pb-20 lg:pb-24 overflow-hidden">
        {/* Subtle ambient lime & emerald architectural gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#BBF43B]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-10%] w-[440px] h-[440px] rounded-full bg-[#13D066]/14 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Subtle back link to Home */}
          <div className="mb-6 sm:mb-8">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('inicio');
              }}
              className="inline-flex items-center gap-2 text-sm font-label font-semibold text-[#9DD2BA] hover:text-[#BBF43B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] rounded-md py-1"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Volver al inicio</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#BBF43B]/15 border border-[#BBF43B]/35 text-[#BBF43B] font-label text-xs font-bold tracking-wider mb-5">
                Maki Pos · Punto de venta
              </span>

              <h1 className="font-display text-[34px] sm:text-[44px] xl:text-[52px] font-black leading-[1.08] tracking-[-0.025em] text-white text-balance mb-5">
                Vende, factura y fideliza a tus clientes en un solo lugar
              </h1>

              <p className="font-body text-base sm:text-lg text-[#CBE8DA] leading-relaxed max-w-xl mb-8">
                Facturación electrónica, inventario, caja, restaurante y fidelización desde la web o el celular, aunque se vaya el internet.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-8">
                <button
                  type="button"
                  onClick={() => scrollToSection('demo-maki-pos')}
                  className="btn-sheen min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                >
                  <span>Agendar demo gratis</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('para-tu-negocio')}
                  className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 bg-white/5 hover:bg-white/12 text-white font-label text-sm sm:text-[15px] font-bold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B]"
                >
                  <span>Ver soluciones</span>
                </button>
              </div>

              {/* 3 Clean Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-6 border-t border-white/12 w-full">
                {[
                  { label: 'Factura con o sin internet', icon: WifiOff },
                  { label: 'Web, Android e iOS', icon: Smartphone },
                  { label: '+15.000 usuarios activos', icon: ShieldCheck },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2.5 text-[#E8F6EF]">
                      <span
                        className="w-8 h-8 rounded-lg bg-[#BBF43B]/15 text-[#BBF43B] inline-flex items-center justify-center shrink-0"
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

            {/* Right Sleek Hero Visual */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="relative rounded-3xl p-2 sm:p-2.5 bg-gradient-to-br from-[#BBF43B]/45 via-white/10 to-[#13D066]/35 shadow-2xl shadow-black/35">
                <div className="relative rounded-[20px] overflow-hidden bg-[#12382B] aspect-[4/3]">
                  {!heroImgFailed ? (
                    <img
                      src={heroPosVisual}
                      alt="Terminal Maki Pos de doble pantalla y celular en punto de venta moderno"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#003B2A] via-[#1C4F3D] to-[#003B2A] p-8 text-center">
                      <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-16 h-16" />
                      <p className="font-headline text-xl text-white">Maki Pos</p>
                    </div>
                  )}

                  {/* Subtle dark bottom scrim for crisp Maki Pos corner mark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#003B2A]/85 via-[#003B2A]/35 to-transparent"
                  />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#003B2A]/90 backdrop-blur-md border border-[#BBF43B]/35">
                      <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-7 h-7 shrink-0" />
                      <div className="leading-tight">
                        <p className="font-label text-xs font-bold text-white">Maki Pos</p>
                        <p className="font-body text-[11px] text-[#9DD2BA]">
                          Caja, facturación y fidelización
                        </p>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-[#BBF43B] text-[#003B2A] font-label text-xs font-extrabold tabular-nums">
                      Desde $4,99 / año
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — FRANJA DE CONFIANZA
         ============================================================ */}
      <section className="bg-[#F4FAF5] border-y border-[#003B2A]/10 py-8 sm:py-10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p className="font-label text-xs sm:text-[13px] font-extrabold tracking-[0.12em] uppercase text-[#2D5446] text-center lg:text-left">
              NEGOCIOS QUE YA VENDEN CON MAKI
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-[#003B2A]/12 flex-1 lg:max-w-3xl">
              <div className="flex flex-col items-center lg:items-start sm:px-6 first:sm:pl-0">
                <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tabular-nums tracking-tight">
                  +15.000
                </span>
                <span className="font-body text-sm text-[#2D5446]">usuarios activos</span>
              </div>
              <div className="flex flex-col items-center lg:items-start sm:px-6">
                <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tabular-nums tracking-tight">
                  +12 módulos
                </span>
                <span className="font-body text-sm text-[#2D5446]">en un solo ecosistema</span>
              </div>
              <div className="flex flex-col items-center lg:items-start sm:px-6 last:sm:pr-0">
                <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tracking-tight">
                  Ecuador y Perú
                </span>
                <span className="font-body text-sm text-[#2D5446]">acompañamiento regional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — ¿PARA QUÉ NEGOCIO?
         ============================================================ */}
      <section id="para-tu-negocio" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              PARA TU NEGOCIO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Elige la solución para tu tipo de negocio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUSINESS_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.targetId)}
                  className="group text-left bg-[#FAFDFB] hover:bg-white border border-[#003B2A]/10 hover:border-[#003B2A]/30 rounded-3xl p-6 flex flex-col justify-between gap-6 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#003B2A]/8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                >
                  <div>
                    <span
                      className="w-12 h-12 rounded-2xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </span>
                    <h3 className="font-title text-[19px] font-bold text-[#003B2A] leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 font-label text-sm font-bold text-[#003B2A] group-hover:text-[#004E38]">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — FACTURACIÓN ELECTRÓNICA
         ============================================================ */}
      <section
        id="facturacion-electronica"
        className="bg-gradient-to-b from-[#F4FAF5] via-[#FAFDFB] to-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              FACTURACIÓN ELECTRÓNICA
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Factura desde tu celular, desde $4,99 al año
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Emite facturas y notas de crédito autorizadas por el SRI, con o sin internet, y envíalas por WhatsApp o correo.
            </p>
          </div>

          {/* 4 Concise Benefit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {FACTURACION_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white border border-[#003B2A]/10 rounded-2xl p-5 flex flex-col gap-3"
                >
                  <span
                    className="w-10 h-10 rounded-xl bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-title text-base font-bold text-[#003B2A] mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-[#2D5446] leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Toggle Switch: Solo facturación vs Con firma electrónica */}
          <div className="flex justify-center mb-10">
            <div className="bg-white border border-[#003B2A]/12 rounded-full px-4 sm:px-5 py-2.5 shadow-sm inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 max-w-full">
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
                    withFirma ? 'translate-x-6 bg-[#003B2A]' : 'translate-x-0 bg-white'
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
              </button>
            </div>
          </div>

          {/* 6 Facturación Pricing Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1200px] mx-auto items-stretch">
            {FACTURACION_PLANS_PAGE.map((plan) => {
              const displayPrice = withFirma ? plan.firmaPrice : plan.soloPrice;
              const priceKey = `${plan.id}-${withFirma ? 'firma' : 'solo'}`;

              if (plan.popular) {
                return (
                  <article
                    key={plan.id}
                    className="relative bg-[#003B2A] text-white border-2 border-[#BBF43B] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                  >
                    <span className="badge-shimmer absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center px-4 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                      MÁS POPULAR
                    </span>

                    <div className="pt-1">
                      <h3 className="font-title text-[22px] font-bold text-white tracking-tight">
                        {plan.name}
                      </h3>
                      <p className="font-body text-sm text-[#9DD2BA] mt-1">{plan.docs}</p>

                      <div className="mt-5">
                        <p className="font-display text-[38px] font-extrabold leading-none text-[#BBF43B] tabular-nums tracking-tight">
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
                        <li className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#BBF43B]/20 text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span>{plan.docs}</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#BBF43B]/20 text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span>{plan.users}</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#BBF43B]/20 text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span>
                            {withFirma ? 'Incluye firma electrónica' : 'Implementación gratis'}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('demo-maki-pos')}
                      className="btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                    >
                      <span>Elegir plan</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={plan.id}
                  className="bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25"
                >
                  <div>
                    <h3 className="font-title text-[22px] font-bold text-[#003B2A] tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="font-body text-sm text-[#2D5446] mt-1">{plan.docs}</p>

                    <div className="mt-5">
                      <p className="font-display text-[38px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight">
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
                      <li className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </span>
                        <span>{plan.docs}</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </span>
                        <span>{plan.users}</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </span>
                        <span>
                          {withFirma ? 'Incluye firma electrónica' : 'Implementación gratis'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-maki-pos')}
                    className="min-h-[46px] inline-flex items-center justify-center w-full px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                  >
                    Elegir plan
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-center font-body text-xs sm:text-sm text-[#2D5446]/80">
            Usuario adicional $15 + IVA (pago anual) · Aplican términos y condiciones.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 5 — MAKI POS COMERCIAL + MAKI CONTABLE
         ============================================================ */}
      <section id="maki-pos-comercial" className="bg-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider mb-3">
              Maki Pos Comercial
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Tu punto de venta y tu contabilidad, en un solo sistema
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Factura, controla tu inventario y tu caja, y lo que vendes pasa directo a tu contabilidad con Maki Contable.
            </p>
          </div>

          {/* 7 Benefit Cards in Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 mb-7">
            {COMERCIAL_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`${item.spanClass} bg-[#FAFDFB] border border-[#003B2A]/10 rounded-3xl p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:bg-white hover:border-[#003B2A]/25 hover:shadow-lg hover:shadow-[#003B2A]/6`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="w-11 h-11 rounded-2xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    {item.isNew && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap">
                        NUEVO
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-title text-[19px] font-bold text-[#003B2A] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 2 Highlighted Callouts Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
            <article className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#FFF4F2] via-[#FAFDFB] to-[#F4FAF5] border border-[#FF7373]/30 flex items-start gap-4">
              <MakiIsotipo
                bgColor="#FF7373"
                markColor="#003B2A"
                className="w-12 h-12 shrink-0 rounded-2xl"
              />
              <div>
                <p className="font-label text-xs font-extrabold tracking-wider text-[#003B2A] mb-1.5">
                  Maki Contable integrado
                </p>
                <p className="font-body text-[15px] sm:text-base text-[#003B2A] leading-relaxed font-medium">
                  Lo que vendes en caja también vive en tu contabilidad. Tu contador trabaja en la misma plataforma, con su propio usuario.
                </p>
              </div>
            </article>

            <article className="rounded-3xl p-6 sm:p-7 bg-[#F4FAF5] border border-[#003B2A]/12 flex items-start gap-4">
              <span
                className="w-12 h-12 rounded-2xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Headphones className="w-6 h-6" />
              </span>
              <div>
                <p className="font-label text-xs font-extrabold tracking-wider uppercase text-[#003B2A] mb-1.5">
                  Acompañamiento y soporte
                </p>
                <p className="font-body text-[15px] sm:text-base text-[#003B2A] leading-relaxed font-medium">
                  Capacitación virtual de 4 horas, Help Desk con IA, base de conocimiento y consultas de RUC ilimitadas.
                </p>
              </div>
            </article>
          </div>

          <div>
            <button
              type="button"
              onClick={() => scrollToSection('demo-maki-pos')}
              className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#003B2A] hover:bg-[#004E38] text-[#BBF43B] font-label text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6 — MAKI POS RESTAURANTE
         ============================================================ */}
      <section
        id="maki-pos-restaurante"
        className="bg-gradient-to-b from-[#F4FAF5] via-[#FAFDFB] to-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider mb-3">
              Maki Pos Restaurante
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
              Tu restaurante bajo control, de la mesa a la cocina
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
              Toma pedidos, envía comandas a cocina, divide cuentas y cobra rápido, con facturación electrónica ilimitada.
            </p>
          </div>

          {/* 4 Benefit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {RESTAURANTE_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white border border-[#003B2A]/10 rounded-3xl p-6 flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="w-11 h-11 rounded-2xl bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    {item.isNew && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap">
                        NUEVO
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-title text-lg font-bold text-[#003B2A] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm sm:text-[15px] text-[#2D5446] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4 Annual Plan Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch pt-2">
            {RESTAURANTE_PLANS_PAGE.map((plan) => {
              if (plan.popular) {
                return (
                  <article
                    key={plan.id}
                    className="relative bg-[#003B2A] text-white border-2 border-[#BBF43B] rounded-3xl p-6 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                  >
                    <span className="badge-shimmer absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center px-4 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                      MÁS POPULAR
                    </span>

                    <div className="pt-1">
                      <h3 className="font-title text-[22px] font-bold text-white">{plan.name}</h3>
                      <p className="font-body text-sm text-[#9DD2BA] mt-1">
                        Ideal para: {plan.idealFor}
                      </p>

                      <div className="mt-5">
                        <p className="font-display text-[36px] font-extrabold leading-none text-[#BBF43B] tabular-nums tracking-tight">
                          {plan.price}
                        </p>
                        <p className="font-label text-xs font-semibold text-[#9DD2BA] mt-1.5">
                          + IVA / año
                        </p>
                      </div>

                      <div className="h-px w-full bg-white/12 my-5" />

                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-white/90">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#BBF43B]/20 text-[#BBF43B] inline-flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                            </span>
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('demo-maki-pos')}
                      className="btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                    >
                      <span>Elegir plan</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={plan.id}
                  className="bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25"
                >
                  <div>
                    <h3 className="font-title text-[22px] font-bold text-[#003B2A]">{plan.name}</h3>
                    <p className="font-body text-sm text-[#2D5446] mt-1">
                      Ideal para: {plan.idealFor}
                    </p>

                    <div className="mt-5">
                      <p className="font-display text-[36px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight">
                        {plan.price}
                      </p>
                      <p className="font-label text-xs font-semibold text-[#2D5446]/75 mt-1.5">
                        + IVA / año
                      </p>
                    </div>

                    <div className="h-px w-full bg-[#003B2A]/8 my-5" />

                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#2D5446]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-maki-pos')}
                    className="min-h-[46px] inline-flex items-center justify-center w-full px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                  >
                    Elegir plan
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-center font-body text-xs sm:text-sm text-[#2D5446]/85">
            Silver y Gold funcionan únicamente en el equipo iMin Swan. El plan Light no incluye arranque.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 7 — FIDELIZACIÓN DE CLIENTES
         ============================================================ */}
      <section id="fidelizacion-maki" className="bg-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                FIDELIZACIÓN MAKI
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                Dale a tus clientes una razón para volver
              </h2>
              <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
                Cashback, sellos, gift cards y cupones en Apple Wallet, Google Wallet o tarjeta física, integrados a tu Maki Pos.
              </p>
            </div>

            {/* Official Apple Wallet & Google Wallet Badge */}
            <div className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#FAFDFB] border border-[#003B2A]/10 w-fit shrink-0">
              <div className="inline-flex items-center gap-2">
                <LogoWithFallback
                  src="https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Wallet_Icon.svg"
                  alt="Logo oficial de Apple Wallet"
                  label="Apple Wallet"
                  className="h-7 w-auto object-contain"
                />
                <span className="font-label text-xs font-bold text-[#003B2A] whitespace-nowrap">
                  Apple Wallet
                </span>
              </div>
              <span aria-hidden="true" className="h-5 w-px bg-[#003B2A]/15" />
              <div className="inline-flex items-center gap-2">
                <LogoWithFallback
                  src="https://commons.wikimedia.org/wiki/Special:FilePath/Google_Wallet_icon.svg"
                  alt="Logo oficial de Google Wallet"
                  label="Google Wallet"
                  className="h-6 w-auto object-contain"
                />
                <span className="font-label text-xs font-bold text-[#003B2A] whitespace-nowrap">
                  Google Wallet
                </span>
              </div>
            </div>
          </div>

          {/* 3 Benefit Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {FIDELIZACION_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-[#FAFDFB] border border-[#003B2A]/10 rounded-3xl p-6 flex flex-col gap-4"
                >
                  <span
                    className="w-11 h-11 rounded-2xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-title text-lg font-bold text-[#003B2A] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3-Step Visual Flow: Cómo funciona */}
          <div className="rounded-3xl bg-[#F4FAF5] border border-[#003B2A]/10 p-6 sm:p-8 mb-12">
            <h3 className="font-title text-lg sm:text-xl font-bold text-[#003B2A] mb-6">
              Cómo funciona
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FIDELIZACION_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="flex items-start gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-11 h-11 rounded-2xl bg-[#003B2A] text-[#BBF43B] font-display text-base font-extrabold tabular-nums inline-flex items-center justify-center">
                        {step.num}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-[#003B2A]" aria-hidden="true" />
                        <h4 className="font-title text-[17px] font-bold text-[#003B2A]">
                          {step.title}
                        </h4>
                      </div>
                      <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Monthly Launch Plan Cards: Precios de lanzamiento */}
          <div className="text-center mb-7">
            <h3 className="font-headline text-2xl sm:text-[26px] font-extrabold text-[#003B2A]">
              Precios de lanzamiento
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1120px] mx-auto items-stretch pt-2">
            {FIDELIZACION_PLANS.map((plan) => {
              if (plan.favorite) {
                return (
                  <article
                    key={plan.id}
                    className="relative bg-[#003B2A] text-white border-2 border-[#BBF43B] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl shadow-[#003B2A]/20 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                  >
                    <span className="badge-shimmer absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center px-4 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                      EL FAVORITO
                    </span>

                    <div className="pt-1">
                      <h4 className="font-title text-[22px] font-bold text-white">{plan.name}</h4>
                      <div className="mt-4">
                        <p className="font-display text-[38px] font-extrabold leading-none text-[#BBF43B] tabular-nums tracking-tight">
                          {plan.price}
                        </p>
                        <p className="font-label text-xs font-semibold text-[#9DD2BA] mt-1.5">
                          + IVA / mes
                        </p>
                      </div>

                      <div className="h-px w-full bg-white/12 my-5" />

                      <p className="font-body text-[15px] text-white font-semibold mb-3">
                        {plan.summary}
                      </p>
                      <p className="font-body text-sm text-[#CBE8DA] leading-relaxed">
                        {plan.limit}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('demo-maki-pos')}
                      className="btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
                    >
                      <span>Activar fidelización</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={plan.id}
                  className="bg-white text-[#003B2A] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-xl hover:border-[#003B2A]/25"
                >
                  <div>
                    <h4 className="font-title text-[22px] font-bold text-[#003B2A]">{plan.name}</h4>
                    <div className="mt-4">
                      <p className="font-display text-[38px] font-extrabold leading-none text-[#003B2A] tabular-nums tracking-tight">
                        {plan.price}
                      </p>
                      <p className="font-label text-xs font-semibold text-[#2D5446]/75 mt-1.5">
                        + IVA / mes
                      </p>
                    </div>

                    <div className="h-px w-full bg-[#003B2A]/8 my-5" />

                    <p className="font-body text-[15px] text-[#003B2A] font-semibold mb-3">
                      {plan.summary}
                    </p>
                    <p className="font-body text-sm text-[#2D5446] leading-relaxed">{plan.limit}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-maki-pos')}
                    className="min-h-[46px] inline-flex items-center justify-center w-full px-5 py-3 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                  >
                    Elegir plan
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-8 max-w-4xl mx-auto text-center font-body text-xs sm:text-sm text-[#2D5446]/85 leading-relaxed">
            Arranque (pago único): clientes Maki actuales $80 (Todo y Cashback) o $50 (Sellos). Clientes nuevos Silver, Gold, e-commerce o Maki App: $30 en Todo, gratis en los otros. Clientes nuevos Light, Smart o TPV: gratis pagando 3 meses por adelantado ($75 Todo, $60 Cashback, $36 Sellos).
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — VIDEO EXPLICATIVO
         ============================================================ */}
      <section className="bg-[#003B2A] text-white py-14 sm:py-16 lg:py-20">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="text-center max-w-3xl mx-auto mb-9">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#BBF43B]/15 border border-[#BBF43B]/35 text-[#BBF43B] font-label text-xs font-bold tracking-wider mb-3">
              Conoce Maki Pos
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-3">
              Mira cómo funciona Maki Pos en menos de 2 minutos
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#CBE8DA]">
              Desde abrir la caja hasta revisar tus reportes: así es un día de ventas con Maki Pos.
            </p>
          </div>

          {/* 16:9 Interactive Video Showcase Card */}
          <div className="relative rounded-3xl overflow-hidden border border-[#BBF43B]/30 bg-[#0D2E22] shadow-2xl shadow-black/40 mb-6">
            <div className="relative aspect-video w-full">
              {!videoImgFailed ? (
                <img
                  src={videoDemoPoster}
                  alt="Demostración de un día de ventas con Maki Pos en mostrador comercial"
                  referrerPolicy="no-referrer"
                  onError={() => setVideoImgFailed(true)}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isTourPlaying ? 'scale-[1.03]' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#003B2A] via-[#1C4F3D] to-[#003B2A]" />
              )}

              {/* Measured readability scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003B2A]/95 via-[#003B2A]/45 to-[#003B2A]/35"
              />

              {/* Top chapter index & time */}
              <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#003B2A]/85 backdrop-blur-md border border-white/15 font-label text-xs font-bold text-white">
                  <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-4 h-4 shrink-0" />
                  <span>
                    Capítulo {activeChapterIdx + 1} de {VIDEO_CHAPTERS.length} · {activeChapter.label}
                  </span>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#003B2A]/85 backdrop-blur-md border border-white/15 font-label text-xs font-bold text-[#BBF43B] tabular-nums">
                  {activeChapter.time} / 1:58
                </span>
              </div>

              {/* Center Play/Pause Trigger */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsTourPlaying((prev) => !prev)}
                  aria-label={isTourPlaying ? 'Pausar recorrido de Maki Pos' : 'Reproducir recorrido de Maki Pos'}
                  className="group w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] inline-flex items-center justify-center shadow-2xl shadow-black/40 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                >
                  {isTourPlaying ? (
                    <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-[#003B2A]" />
                  ) : (
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#003B2A] translate-x-0.5" />
                  )}
                </button>
              </div>

              {/* Bottom Active Chapter Copy & Scrubber */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <div className="max-w-2xl mb-3">
                  <h3 className="font-title text-lg sm:text-2xl font-bold text-white leading-snug">
                    {activeChapter.headline}
                  </h3>
                  <p className="hidden sm:block font-body text-sm text-[#CBE8DA] mt-1 leading-relaxed">
                    {activeChapter.detail}
                  </p>
                </div>

                {/* Progress bar across the 7 chapters */}
                <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
                  {VIDEO_CHAPTERS.map((ch, idx) => (
                    <div
                      key={ch.id}
                      className="h-1.5 rounded-full bg-white/20 overflow-hidden"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          idx <= activeChapterIdx ? 'w-full bg-[#BBF43B]' : 'w-0 bg-transparent'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile active chapter detail */}
          <p className="sm:hidden font-body text-sm text-[#CBE8DA] text-center mb-5 px-2">
            {activeChapter.detail}
          </p>

          {/* Interactive Chapter Selector Buttons */}
          <div
            role="tablist"
            aria-label="Capítulos del recorrido de Maki Pos"
            className="flex flex-wrap items-center justify-center gap-2 mb-9"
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
                  className={`min-h-[40px] px-4 py-2 rounded-full font-label text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] ${
                    isSelected
                      ? 'bg-[#BBF43B] text-[#003B2A] shadow-md'
                      : 'bg-[#1C4F3D] text-[#CBE8DA] border border-white/10 hover:text-white hover:border-[#BBF43B]/45'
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
              onClick={() => scrollToSection('demo-maki-pos')}
              className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]"
            >
              <span>Agendar demo gratis</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 9 — CÓMO EMPIEZAS EN 3 PASOS
         ============================================================ */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              ASÍ DE FÁCIL
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Empieza a vender con Maki Pos en 3 pasos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {ONBOARDING_STEPS.map((step) => (
              <article
                key={step.num}
                className="bg-[#FAFDFB] border border-[#003B2A]/10 rounded-3xl p-6 sm:p-7 flex flex-col gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#003B2A] text-[#BBF43B] font-display text-lg font-extrabold tabular-nums inline-flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-title text-xl font-bold text-[#003B2A] mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl sm:rounded-full bg-[#F4FAF5] border border-[#003B2A]/12 text-[#003B2A] text-sm font-body">
              <ShieldCheck className="w-5 h-5 text-[#003B2A] shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-label font-bold">Qué necesitas:</strong> RUC activo, firma electrónica vigente y un correo para tus comprobantes.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — EQUIPOS (CARRUSEL) E INTEGRACIONES
         ============================================================ */}
      <section className="bg-[#F4FAF5] py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                EQUIPOS E INTEGRACIONES
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
                Funciona con tus equipos y se conecta con lo que ya usas
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Ver equipos anteriores"
                className="w-11 h-11 rounded-full bg-white border border-[#003B2A]/15 text-[#003B2A] hover:bg-[#003B2A] hover:text-[#BBF43B] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Ver más equipos"
                className="w-11 h-11 rounded-full bg-white border border-[#003B2A]/15 text-[#003B2A] hover:bg-[#003B2A] hover:text-[#BBF43B] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Horizontal Equipment Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {HARDWARE_ITEMS.map((device) => (
              <article
                key={device.key}
                className="snap-start shrink-0 w-[268px] sm:w-[290px] bg-white border border-[#003B2A]/10 rounded-3xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:border-[#003B2A]/25 hover:shadow-md"
              >
                <div>
                  <div className="h-[132px] rounded-2xl bg-[#FAFDFB] border border-[#003B2A]/8 p-3 mb-4 flex items-center justify-center">
                    <MakiPosHardwareArt device={device.key} />
                  </div>
                  <h3 className="font-title text-lg font-bold text-[#003B2A]">{device.name}</h3>
                  <p className="font-body text-sm text-[#2D5446] mt-1">{device.category}</p>
                </div>

                {device.note && (
                  <p className="font-label text-xs font-semibold text-[#003B2A] bg-[#E8FAD8] rounded-xl px-3 py-2 leading-snug">
                    {device.note}
                  </p>
                )}
              </article>
            ))}
          </div>

          <p className="mt-3 mb-12 font-body text-sm sm:text-[15px] text-[#2D5446] text-center sm:text-left">
            ¿No tienes equipo? Te asesoramos para elegir el ideal para tu negocio.
          </p>

          {/* Official Integrations Row */}
          <div className="pt-8 border-t border-[#003B2A]/10">
            <h3 className="font-label text-xs font-extrabold tracking-[0.1em] uppercase text-[#2D5446] mb-5">
              Integraciones oficiales
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {OFFICIAL_INTEGRATIONS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#003B2A]/10 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="h-12 flex items-center gap-3">
                    {item.logos.map((logo, logoIdx) => (
                      <div key={logo.src} className="inline-flex items-center gap-3">
                        {logoIdx > 0 && (
                          <span aria-hidden="true" className="h-5 w-px bg-[#003B2A]/15" />
                        )}
                        <LogoWithFallback
                          src={logo.src}
                          alt={logo.alt}
                          label={logo.label}
                          className={logo.className}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="font-title text-base font-bold text-[#003B2A]">{item.title}</h4>
                    <p className="font-body text-xs sm:text-[13px] text-[#2D5446] mt-1 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 11 — PREGUNTAS FRECUENTES (INTERACTIVE ACCORDION)
         ============================================================ */}
      <section className="bg-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              RESUELVE TUS DUDAS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#FAFDFB] border-[#003B2A]/25'
                      : 'bg-white border-[#003B2A]/10 hover:border-[#003B2A]/20'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                      className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] rounded-2xl"
                    >
                      <span className="font-title text-base sm:text-[17px] font-bold text-[#003B2A]">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-[#003B2A] text-[#BBF43B] rotate-180'
                            : 'bg-[#F4FAF5] text-[#003B2A]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 sm:px-6 pb-5 pt-0"
                    >
                      <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 12 — FORMULARIO CLIENTIFY 311924 (id="demo-maki-pos")
         ============================================================ */}
      <section
        id="demo-maki-pos"
        className="bg-gradient-to-b from-[#FAFDFB] to-white py-14 sm:py-16 lg:py-20 border-t border-[#003B2A]/10"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Title, Subtitle, WhatsApp CTA & Privacy Note */}
            <div className="lg:col-span-5 flex flex-col gap-5 lg:pt-2">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                  ASESORÍA PERSONALIZADA
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                  Agenda tu demo gratuita de Maki Pos
                </h2>
                <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed">
                  Cuéntanos sobre tu negocio y un especialista te mostrará cómo Maki Pos se adapta a ti.
                </p>
              </div>

              <div className="pt-1">
                <a
                  href="https://wa.me/593984462763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#13D066] hover:bg-[#11be5d] text-[#003B2A] font-label text-sm sm:text-[15px] font-bold transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>o escríbenos por WhatsApp (+593 98 446 2763)</span>
                </a>
              </div>

              <p className="font-body text-sm text-[#2D5446]/80 leading-relaxed max-w-md">
                Te contactamos por WhatsApp en horario laboral. Tus datos solo se usan para atender tu solicitud.
              </p>
            </div>

            {/* Right Column: Official Clientify 311924 Embed */}
            <div className="lg:col-span-7 w-full min-w-0">
              <MakiPosClientifyForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
