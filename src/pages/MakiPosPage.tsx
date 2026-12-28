import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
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
  UserCheck,
  UtensilsCrossed,
  Wallet,
  Warehouse,
  WifiOff,
} from 'lucide-react';
import { MakiIsotipo } from '../components/MakiLogo';
import { MakiPosClientifyForm } from '../components/MakiPosClientifyForm';
import { HardwareDeviceKey, MakiPosHardwareArt } from '../components/MakiPosHardwareArt';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { useCountUp } from '../hooks/useCountUp';

interface MakiPosPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const ASSET_BASE = (() => {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
})();

const makiPosMedia = (filename: string) => `${ASSET_BASE}assets/aistudio/${filename}`;

const MEDIA = {
  heroMockup: makiPosMedia('01_banner_MOCKUP_31e6520c.jpg'),
  bizProfesionales: makiPosMedia('03a_negocio_profesionales_servicios_COLLAGE_d1cd0534.jpg'),
  bizComercial: makiPosMedia('03b_negocio_minimarkets_boutiques_33689bc1.jpg'),
  bizRestaurante: makiPosMedia('03c_opcion3_platos_a_la_carta_3258ca9a.jpg'),
  bizFidelizacion: makiPosMedia('03d_negocio_fidelizacion_e51c2fa2.jpg'),
  facturacionMockup: makiPosMedia('04_facturacion_electronica_MOCKUP_46f83b4b.jpg'),
  comercialPhoto: makiPosMedia('05_pos_comercial_contable_b59f05f2.jpg'),
  contableMockup: makiPosMedia('05b_bloque_maki_contable_MOCKUP_0749f8ab.jpg'),
  restauranteMockup: makiPosMedia('06_restaurante_MOCKUP_1cc493fe.jpg'),
  fidelizacionPhoto: makiPosMedia('07_fidelizacion_60ecf6b6.jpg'),
  videoPoster: makiPosMedia('08_video_portada_ae0ef032.jpg'),
  pasosPhoto: makiPosMedia('09_empieza_3_pasos_6caf946a.jpg'),
  equiposBanner: makiPosMedia('10_equipos_integraciones_77007d5b.jpg'),
  asesoraPhoto: makiPosMedia('12_formulario_asesora_34cf92da.jpg'),
} as const;

const BUSINESS_TYPES = [
  {
    id: 'profesionales',
    title: 'Profesionales y servicios',
    desc: 'Solo necesitas facturar desde el celular.',
    tag: 'Desde $4,99 / año',
    targetId: 'facturacion-electronica',
    ctaLabel: 'Ver facturación',
    image: MEDIA.bizProfesionales,
    imageAlt: 'Médica, abogado y transportista emitiendo facturas electrónicas desde el celular con Maki Pos',
    imagePosition: 'object-top',
  },
  {
    id: 'comercial',
    title: 'Minimarkets, boutiques y repuestos',
    desc: 'Inventario, caja y ventas rápidas.',
    tag: 'Maki Pos Comercial',
    targetId: 'maki-pos-comercial',
    ctaLabel: 'Ver Maki Pos Comercial',
    image: MEDIA.bizComercial,
    imageAlt: 'Comerciante escaneando productos y cobrando en caja con Maki Pos Comercial',
    imagePosition: 'object-center',
  },
  {
    id: 'restaurante',
    title: 'Restaurantes, cafeterías y bares',
    desc: 'Mesas, comandas, cocina y menú con QR.',
    tag: 'Desde $150 / año',
    targetId: 'maki-pos-restaurante',
    ctaLabel: 'Ver Maki Pos Restaurante',
    image: MEDIA.bizRestaurante,
    imageAlt: 'Mesera tomando pedido en mesa familiar con Maki Pos Restaurante',
    imagePosition: 'object-center',
  },
  {
    id: 'fidelizacion',
    title: 'Cualquier negocio que quiere que sus clientes vuelvan',
    desc: 'Cashback y sellos.',
    tag: 'Desde $12 / mes',
    targetId: 'fidelizacion-maki',
    ctaLabel: 'Ver Fidelización Maki',
    image: MEDIA.bizFidelizacion,
    imageAlt: 'Barista atendiendo a una cliente frecuente en mostrador con Fidelización Maki',
    imagePosition: 'object-top',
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
    spanClass: 'sm:col-span-1 lg:col-span-3',
  },
  {
    title: 'Caja ordenada',
    desc: 'Apertura, cierre y arqueo de caja para saber cuánto vendiste cada día.',
    icon: Calculator,
    isNew: false,
    spanClass: 'sm:col-span-1 lg:col-span-3',
  },
  {
    title: 'Compras sin digitar',
    desc: 'Importa tus documentos electrónicos del SRI directo al sistema.',
    icon: FileDown,
    isNew: false,
    spanClass: 'sm:col-span-1 lg:col-span-3',
  },
  {
    title: 'Varias bodegas',
    desc: 'Transfiere mercadería entre bodegas con aprobación y toma física desde la app.',
    icon: Warehouse,
    isNew: false,
    spanClass: 'sm:col-span-1 lg:col-span-3',
  },
  {
    title: 'Reportes Smart',
    desc: 'Revisa ventas, caja y servicios desde la web o tu celular.',
    icon: BarChart3,
    isNew: false,
    spanClass: 'sm:col-span-2 lg:col-span-4',
  },
  {
    title: 'Producción directa',
    desc: 'Controla los insumos de lo que fabricas, como helados, chocolates o prendas.',
    icon: Factory,
    isNew: true,
    spanClass: 'sm:col-span-1 lg:col-span-4',
  },
  {
    title: 'Publicidad en tu caja',
    desc: 'Muestra tus promociones en equipos de doble pantalla.',
    icon: Monitor,
    isNew: true,
    spanClass: 'sm:col-span-1 lg:col-span-4',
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
    detail:
      'Registra tu fondo de caja, selecciona usuario y deja todo listo para vender desde la web, tablet o terminal iMin.',
  },
  {
    id: 'factura-sri',
    label: 'Factura SRI',
    time: '0:18',
    headline: 'Consulta RUC o cédula y emite tu factura al instante',
    detail:
      'Los datos del cliente se completan solos y el comprobante autorizado llega por WhatsApp o correo electrónico.',
  },
  {
    id: 'modo-offline',
    label: 'Modo sin internet',
    time: '0:36',
    headline: 'Sigue vendiendo aunque se vaya la señal',
    detail:
      'Maki Pos guarda tus facturas en cola local y las sincroniza automáticamente con el SRI apenas vuelve la conexión.',
  },
  {
    id: 'inventario',
    label: 'Inventario',
    time: '0:54',
    headline: 'Stock actualizado por bodega, talla, color o unidad',
    detail:
      'Cada venta descuenta inventario en vivo e importa tus compras electrónicas del SRI sin digitación manual.',
  },
  {
    id: 'restaurante-qr',
    label: 'Restaurante QR',
    time: '1:12',
    headline: 'Mapa de mesas, comandas a cocina y menú con QR',
    detail:
      'Toma pedidos por mesa o cliente, divide cuentas fácilmente y cobra en efectivo, tarjeta o Deuna.',
  },
  {
    id: 'fidelizacion-wallet',
    label: 'Fidelización Wallet',
    time: '1:28',
    headline: 'Tarjetas de cashback y sellos directo en Apple y Google Wallet',
    detail:
      'Tus clientes escanean un QR, acumulan beneficios en cada factura y vuelven por sus premios.',
  },
  {
    id: 'reportes-smart',
    label: 'Reportes Smart',
    time: '1:44',
    headline: 'Cierra caja y revisa tus ventas desde el celular',
    detail:
      'Consulta arqueos, productos más vendidos y el estado de tu operación en tiempo real desde cualquier lugar.',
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
  pillText: string;
  highlighted?: boolean;
}[] = [
  {
    key: 'imin-d4',
    name: 'iMin D4',
    pillText: 'Escritorio doble pantalla',
  },
  {
    key: 'imin-falcon',
    name: 'iMin Falcon',
    pillText: 'Compacto todo en uno',
  },
  {
    key: 'imin-swift-2-pro',
    name: 'iMin Swift 2 Pro',
    pillText: 'Portátil · No aplica Restaurante',
    highlighted: true,
  },
  {
    key: 'imin-swan',
    name: 'iMin Swan',
    pillText: 'Requerido para Silver y Gold',
    highlighted: true,
  },
  {
    key: 'tablets-android',
    name: 'Tablets Android',
    pillText: 'Caja y meseros móviles',
  },
  {
    key: 'impresoras-termicas',
    name: 'Impresoras térmicas',
    pillText: 'Tickets y comandas 58/80 mm',
  },
  {
    key: 'lectores-codigo',
    name: 'Lectores de código de barras',
    pillText: 'Cobro ágil e inventario',
  },
  {
    key: 'cajon-balanza',
    name: 'Cajón de dinero y balanza',
    pillText: 'Venta por peso integrada',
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
    title: 'Apple y Google Wallet',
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ShowcaseImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Maki Pos',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[160px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#003B2A] via-[#1C4F3D] to-[#003B2A] text-white p-6 text-center"
      >
        <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-12 h-12" />
        <span className="font-title text-base font-bold">{fallbackTitle}</span>
      </div>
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

export function MakiPosPage({ onNavigateHome }: MakiPosPageProps) {
  const [withFirma, setWithFirma] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const carouselRef = useRef<HTMLDivElement | null>(null);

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

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const container = carouselRef.current;
    if (!container) return;
    const step = Math.max(260, Math.round(container.clientWidth * 0.72));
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
      <section className="relative bg-[#003B2A] text-white pt-22 sm:pt-26 pb-14 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#BBF43B]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-10%] w-[440px] h-[440px] rounded-full bg-[#13D066]/14 blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="mb-5 sm:mb-6">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#BBF43B]/15 border border-[#BBF43B]/35 text-[#BBF43B] font-label text-xs font-bold tracking-wider mb-4">
                Maki Pos · Punto de venta
              </span>

              <h1 className="font-display text-[32px] sm:text-[42px] xl:text-[50px] font-black leading-[1.08] tracking-[-0.025em] text-white text-balance mb-4">
                Vende, factura y fideliza a tus clientes en un solo lugar
              </h1>

              <p className="font-body text-base sm:text-lg text-[#CBE8DA] leading-relaxed max-w-xl mb-7">
                Facturación electrónica, inventario, caja, restaurante y fidelización desde la web o el celular, aunque se vaya el internet.
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-7">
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-white/12 w-full">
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

            {/* Right Mockup Showcase Frame (01_banner_MOCKUP.jpg — no colliding edge pills) */}
            <div className="lg:col-span-6">
              <div className="group rounded-3xl bg-white/95 p-2 shadow-2xl shadow-black/35 transition-transform duration-500 ease-out hover:-translate-y-1.5">
                <div className="rounded-[20px] overflow-hidden bg-[#F4FAF5]">
                  <ShowcaseImage
                    src={MEDIA.heroMockup}
                    alt="Panel web, punto de venta y facturación móvil de Maki Pos funcionando juntos"
                    className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    fallbackTitle="Maki Pos"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — FRANJA DE CONFIANZA (COMPACT + COUNT-UP)
         ============================================================ */}
      <section className="bg-[#F4FAF5] border-y border-[#003B2A]/10 py-7 sm:py-8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <p className="font-label text-xs sm:text-[13px] font-extrabold tracking-[0.12em] uppercase text-[#2D5446] text-center lg:text-left">
                NEGOCIOS QUE YA VENDEN CON MAKI
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-[#003B2A]/12 flex-1 lg:max-w-3xl">
                <div className="flex flex-col items-center lg:items-start sm:px-6 first:sm:pl-0">
                  <span
                    ref={usersCount.ref}
                    className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tabular-nums tracking-tight"
                  >
                    {usersCount.displayValue}
                  </span>
                  <span className="font-body text-sm text-[#2D5446]">usuarios activos</span>
                </div>
                <div className="flex flex-col items-center lg:items-start sm:px-6">
                  <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tabular-nums tracking-tight">
                    <span ref={modulesCount.ref}>{modulesCount.displayValue}</span> módulos
                  </span>
                  <span className="font-body text-sm text-[#2D5446]">en un solo ecosistema</span>
                </div>
                <div className="flex flex-col items-center lg:items-start sm:px-6 last:sm:pr-0">
                  <span className="font-display text-2xl sm:text-[28px] font-black text-[#003B2A] tracking-tight">
                    Ecuador y Perú
                  </span>
                  <span className="font-body text-sm text-[#2D5446]">presencia regional</span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — ¿PARA QUÉ NEGOCIO? (4 RICH VISUAL PHOTO CARDS)
         ============================================================ */}
      <section id="para-tu-negocio" className="bg-white py-14 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <RevealOnScroll className="max-w-2xl mb-8 sm:mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
              PARA TU NEGOCIO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
              Elige la solución para tu tipo de negocio
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUSINESS_TYPES.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 60} className="h-full">
                <button
                  type="button"
                  onClick={() => scrollToSection(item.targetId)}
                  className="group w-full h-full text-left rounded-3xl overflow-hidden bg-white border border-[#003B2A]/10 hover:border-[#003B2A]/30 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#003B2A]/10 transition-all duration-300 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
                >
                  <div className="h-40 w-full overflow-hidden bg-[#F4FAF5] shrink-0">
                    <ShowcaseImage
                      src={item.image}
                      alt={item.imageAlt}
                      className={`w-full h-full object-cover ${item.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                      fallbackTitle={item.title}
                    />
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-[11px] font-bold mb-2.5 tabular-nums">
                        {item.tag}
                      </span>
                      <h3 className="font-title text-[18px] font-bold text-[#003B2A] leading-snug mb-1.5">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-label text-sm font-bold text-[#003B2A] group-hover:text-[#004E38]">
                      <span>{item.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — FACTURACIÓN ELECTRÓNICA (2-COL TOP + 6 ALIGNED PLANS)
         ============================================================ */}
      <section
        id="facturacion-electronica"
        className="bg-gradient-to-b from-[#F4FAF5] via-[#FAFDFB] to-white py-14 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Balanced 2-Column Top Split: Header + 2x2 Benefits LEFT, Mockup RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <RevealOnScroll className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                  FACTURACIÓN ELECTRÓNICA
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                  Factura desde tu celular, desde $4,99 al año
                </h2>
                <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed max-w-2xl">
                  Emite facturas y notas de crédito autorizadas por el SRI, con o sin internet, y envíalas por WhatsApp o correo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {FACTURACION_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="bg-white border border-[#003B2A]/10 rounded-2xl p-4 flex items-start gap-3.5"
                    >
                      <span
                        className="w-10 h-10 rounded-xl bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-title text-[15px] font-bold text-[#003B2A] mb-0.5">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm text-[#2D5446] leading-snug">{item.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-5">
              <div className="group rounded-3xl bg-[#F4FAF5] border border-[#003B2A]/10 p-2.5 shadow-lg overflow-hidden">
                <div className="rounded-[20px] overflow-hidden bg-white">
                  <ShowcaseImage
                    src={MEDIA.facturacionMockup}
                    alt="Facturación electrónica móvil autorizada por el SRI con envío por WhatsApp en Maki Pos"
                    className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-105"
                    fallbackTitle="Facturación electrónica SRI"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Interactive Toggle Switch: Solo facturación vs Con firma electrónica */}
          <div className="flex justify-center mb-9">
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
                className={`font-label text-sm whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:underline ${
                  withFirma
                    ? 'font-bold text-[#003B2A]'
                    : 'font-medium text-[#2D5446]/65 hover:text-[#003B2A]'
                }`}
              >
                Con firma electrónica
              </button>
            </div>
          </div>

          {/* 6 Facturación Pricing Cards — Uniform Top/Title/Price/Button Baseline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1200px] mx-auto items-stretch pt-3">
            {FACTURACION_PLANS_PAGE.map((plan, idx) => {
              const displayPrice = withFirma ? plan.firmaPrice : plan.soloPrice;
              const priceKey = `${plan.id}-${withFirma ? 'firma' : 'solo'}`;

              return (
                <RevealOnScroll key={plan.id} delayMs={idx * 60} className="h-full">
                  <article
                    className={`relative h-full rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
                      plan.popular
                        ? 'bg-[#003B2A] text-white border-2 border-[#BBF43B] shadow-xl shadow-[#003B2A]/20'
                        : 'bg-white text-[#003B2A] border border-[#003B2A]/10 hover:shadow-xl hover:border-[#003B2A]/25'
                    }`}
                  >
                    {plan.popular && (
                      <span className="badge-shimmer absolute -top-3.5 right-6 z-10 inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                        MÁS POPULAR
                      </span>
                    )}

                    <div>
                      <h3
                        className={`font-title text-[22px] font-bold tracking-tight ${
                          plan.popular ? 'text-white' : 'text-[#003B2A]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      <p
                        className={`font-body text-sm mt-1 ${
                          plan.popular ? 'text-[#9DD2BA]' : 'text-[#2D5446]'
                        }`}
                      >
                        {plan.docs}
                      </p>

                      <div className="mt-4">
                        <p
                          className={`font-display text-[36px] font-extrabold leading-none tabular-nums tracking-tight ${
                            plan.popular ? 'text-[#BBF43B]' : 'text-[#003B2A]'
                          }`}
                        >
                          <span key={priceKey} className="animate-price-pop">
                            {displayPrice}
                          </span>
                        </p>
                        <p
                          className={`font-label text-xs font-semibold mt-1.5 ${
                            plan.popular ? 'text-[#9DD2BA]' : 'text-[#2D5446]/75'
                          }`}
                        >
                          + IVA / año
                        </p>
                      </div>

                      <div
                        className={`h-px w-full my-4 ${
                          plan.popular ? 'bg-white/12' : 'bg-[#003B2A]/8'
                        }`}
                      />

                      <ul
                        className={`space-y-2.5 text-[15px] ${
                          plan.popular ? 'text-white/90' : 'text-[#2D5446]'
                        }`}
                      >
                        <li className="flex items-center gap-2.5">
                          <span
                            className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                              plan.popular
                                ? 'bg-[#BBF43B]/20 text-[#BBF43B]'
                                : 'bg-[#E8FAD8] text-[#003B2A]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span>{plan.docs}</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                              plan.popular
                                ? 'bg-[#BBF43B]/20 text-[#BBF43B]'
                                : 'bg-[#E8FAD8] text-[#003B2A]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                          </span>
                          <span>{plan.users}</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span
                            className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                              plan.popular
                                ? 'bg-[#BBF43B]/20 text-[#BBF43B]'
                                : 'bg-[#E8FAD8] text-[#003B2A]'
                            }`}
                          >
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
                      className={
                        plan.popular
                          ? 'btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]'
                          : 'min-h-[46px] inline-flex items-center justify-center w-full px-5 py-2.5 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2'
                      }
                    >
                      <span>Elegir plan</span>
                      {plan.popular && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          <p className="mt-7 text-center font-body text-xs sm:text-sm text-[#2D5446]/80">
            Usuario adicional $15 + IVA (pago anual) · Aplican términos y condiciones.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 5 — MAKI POS COMERCIAL + MAKI CONTABLE
         ============================================================ */}
      <section
        id="maki-pos-comercial"
        className="bg-white py-14 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Balanced 2-Column Top Split: Header & CTA LEFT, Photo RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <RevealOnScroll className="lg:col-span-6 flex flex-col items-start">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider mb-3">
                Maki Pos Comercial
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                Tu punto de venta y tu contabilidad, en un solo sistema
              </h2>
              <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed mb-6">
                Factura, controla tu inventario y tu caja, y lo que vendes pasa directo a tu contabilidad con Maki Contable.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('demo-maki-pos')}
                className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#003B2A] hover:bg-[#004E38] text-[#BBF43B] font-label text-[15px] font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-6">
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#003B2A]/10 bg-[#F4FAF5] aspect-[16/10]">
                <ShowcaseImage
                  src={MEDIA.comercialPhoto}
                  alt="Emprendedora revisando inventario y ventas de su tienda desde el celular con Maki Pos Comercial"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle="Maki Pos Comercial"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* Tight, Well-Proportioned 7-Card Bento Grid (4 + 3 on Desktop, Zero Oversized Empty Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 mb-7">
            {COMERCIAL_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll
                  key={item.title}
                  delayMs={idx * 60}
                  className={`${item.spanClass} h-full`}
                >
                  <article className="h-full bg-[#FAFDFB] border border-[#003B2A]/10 rounded-2xl p-5 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:bg-white hover:border-[#003B2A]/25 hover:shadow-md">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="w-10 h-10 rounded-xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      {item.isNew && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#BBF43B] text-[#003B2A] font-label text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap">
                          NUEVO
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-title text-[17px] font-bold text-[#003B2A] mb-1">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Sleek 2-Column Bloque Maki Contable Highlight Card + Compact Soporte Callout */}
          <RevealOnScroll>
            <div className="rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-[#FFF4F2] via-[#FAFDFB] to-[#F4FAF5] border border-[#FF7373]/30 mb-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col items-start gap-4">
                  <div className="inline-flex items-center gap-3">
                    <MakiIsotipo
                      bgColor="#FF7373"
                      markColor="#003B2A"
                      className="w-11 h-11 shrink-0 rounded-2xl"
                    />
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF7373]/15 text-[#003B2A] font-label text-xs font-extrabold tracking-wider">
                      Maki Contable integrado
                    </span>
                  </div>
                  <h3 className="font-title text-xl sm:text-2xl font-bold text-[#003B2A] leading-snug">
                    Tu caja y tu contabilidad, siempre conectadas
                  </h3>
                  <p className="font-body text-[15px] sm:text-base text-[#2D5446] leading-relaxed">
                    Lo que vendes en caja también vive en tu contabilidad. Tu contador trabaja en la misma plataforma, con su propio usuario.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="group rounded-2xl bg-white p-1.5 border border-[#003B2A]/10 shadow-md overflow-hidden">
                    <ShowcaseImage
                      src={MEDIA.contableMockup}
                      alt="Módulo Maki Contable con libro diario, asientos automáticos desde ventas y declaraciones SRI"
                      className="w-full h-auto block rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      fallbackTitle="Maki Contable"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl px-5 py-4 bg-[#F4FAF5] border border-[#003B2A]/12 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <span
                className="w-10 h-10 rounded-xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Headphones className="w-5 h-5" />
              </span>
              <p className="font-body text-sm sm:text-[15px] text-[#003B2A] leading-relaxed font-medium">
                <strong className="font-label font-bold">Acompañamiento incluido:</strong>{' '}
                Capacitación virtual de 4 horas, Help Desk con IA, base de conocimiento y consultas de RUC ilimitadas.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 6 — MAKI POS RESTAURANTE (2-COL TOP + 4 ALIGNED PLANS)
         ============================================================ */}
      <section
        id="maki-pos-restaurante"
        className="bg-gradient-to-b from-[#F4FAF5] via-[#FAFDFB] to-white py-14 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* 2-Column Top Split: Header + 2x2 Benefits LEFT, Table Map & Kitchen Mockup RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <RevealOnScroll className="lg:col-span-6 flex flex-col gap-6">
              <div>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {RESTAURANTE_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="bg-white border border-[#003B2A]/10 rounded-2xl p-4 flex flex-col gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className="w-9 h-9 rounded-xl bg-[#E8FAD8] text-[#003B2A] inline-flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        {item.isNew && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#BBF43B] text-[#003B2A] font-label text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap">
                            NUEVO
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-title text-[15px] font-bold text-[#003B2A] mb-0.5">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm text-[#2D5446] leading-snug">{item.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-6">
              <div className="group rounded-3xl bg-white border border-[#003B2A]/10 p-2 shadow-lg overflow-hidden">
                <div className="rounded-[20px] overflow-hidden bg-[#F4FAF5]">
                  <ShowcaseImage
                    src={MEDIA.restauranteMockup}
                    alt="Mapa de mesas y monitor de cocina con comandas en tiempo real en Maki Pos Restaurante"
                    className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle="Maki Pos Restaurante"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* 4 Annual Plan Comparison Cards — Uniform Horizontal Baseline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch pt-3">
            {RESTAURANTE_PLANS_PAGE.map((plan, idx) => (
              <RevealOnScroll key={plan.id} delayMs={idx * 60} className="h-full">
                <article
                  className={`relative h-full rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
                    plan.popular
                      ? 'bg-[#003B2A] text-white border-2 border-[#BBF43B] shadow-xl shadow-[#003B2A]/20'
                      : 'bg-white text-[#003B2A] border border-[#003B2A]/10 hover:shadow-xl hover:border-[#003B2A]/25'
                  }`}
                >
                  {plan.popular && (
                    <span className="badge-shimmer absolute -top-3.5 right-5 z-10 inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                      MÁS POPULAR
                    </span>
                  )}

                  <div>
                    <h3
                      className={`font-title text-[22px] font-bold ${
                        plan.popular ? 'text-white' : 'text-[#003B2A]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`font-body text-sm mt-1 ${
                        plan.popular ? 'text-[#9DD2BA]' : 'text-[#2D5446]'
                      }`}
                    >
                      Ideal para: {plan.idealFor}
                    </p>

                    <div className="mt-4">
                      <p
                        className={`font-display text-[36px] font-extrabold leading-none tabular-nums tracking-tight ${
                          plan.popular ? 'text-[#BBF43B]' : 'text-[#003B2A]'
                        }`}
                      >
                        {plan.price}
                      </p>
                      <p
                        className={`font-label text-xs font-semibold mt-1.5 ${
                          plan.popular ? 'text-[#9DD2BA]' : 'text-[#2D5446]/75'
                        }`}
                      >
                        + IVA / año
                      </p>
                    </div>

                    <div
                      className={`h-px w-full my-4 ${
                        plan.popular ? 'bg-white/12' : 'bg-[#003B2A]/8'
                      }`}
                    />

                    <ul
                      className={`space-y-2.5 text-sm sm:text-[15px] ${
                        plan.popular ? 'text-white/90' : 'text-[#2D5446]'
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                              plan.popular
                                ? 'bg-[#BBF43B]/20 text-[#BBF43B]'
                                : 'bg-[#E8FAD8] text-[#003B2A]'
                            }`}
                          >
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
                    className={
                      plan.popular
                        ? 'btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]'
                        : 'min-h-[46px] inline-flex items-center justify-center w-full px-5 py-2.5 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2'
                    }
                  >
                    <span>Elegir plan</span>
                    {plan.popular && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                </article>
              </RevealOnScroll>
            ))}
          </div>

          <p className="mt-7 text-center font-body text-xs sm:text-sm text-[#2D5446]/85">
            Silver y Gold funcionan únicamente en el equipo iMin Swan. El plan Light no incluye arranque.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 7 — FIDELIZACIÓN MAKI (2-COL TOP + FLOW + 3 ALIGNED PLANS)
         ============================================================ */}
      <section
        id="fidelizacion-maki"
        className="bg-white py-14 lg:py-20 border-t border-[#003B2A]/8"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* 2-Column Top Split: Header, Wallets & 3 Benefits LEFT; Photo RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <RevealOnScroll className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                  FIDELIZACIÓN MAKI
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                  Dale a tus clientes una razón para volver
                </h2>
                <p className="font-body text-base sm:text-[17px] text-[#2D5446] leading-relaxed mb-4">
                  Cashback, sellos, gift cards y cupones en Apple Wallet, Google Wallet o tarjeta física, integrados a tu Maki Pos.
                </p>

                {/* Official Apple Wallet & Google Wallet Badges */}
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="bg-black border border-white/15 rounded-[10px] px-3.5 py-2 inline-flex items-center gap-2.5 shadow-sm h-[44px] hover:opacity-90 transition-opacity">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Wallet_Icon.svg"
                      alt="Apple Wallet"
                      className="h-6 w-auto object-contain shrink-0"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col leading-tight text-left">
                      <span className="text-[10px] text-white/90 font-normal leading-none">
                        Agregar a
                      </span>
                      <span className="text-[14px] text-white font-semibold tracking-tight leading-tight">
                        Apple Wallet
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#1F1F1F] border border-white/15 rounded-full px-4 py-2 inline-flex items-center gap-2.5 shadow-sm h-[44px] hover:opacity-90 transition-opacity">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Google_Wallet_icon.svg"
                      alt="Google Wallet"
                      className="h-6 w-auto object-contain shrink-0"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col leading-tight text-left">
                      <span className="text-[10px] text-white/90 font-normal leading-none">
                        Agregar a
                      </span>
                      <span className="text-[14px] text-white font-semibold tracking-tight leading-tight">
                        Google Wallet
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Compact Benefit Items */}
              <div className="space-y-3">
                {FIDELIZACION_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="bg-[#FAFDFB] border border-[#003B2A]/10 rounded-2xl p-4 flex items-start gap-3.5"
                    >
                      <span
                        className="w-10 h-10 rounded-xl bg-[#003B2A] text-[#BBF43B] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-title text-[16px] font-bold text-[#003B2A] mb-0.5">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm text-[#2D5446] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-5">
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#003B2A]/10 bg-[#F4FAF5] aspect-[4/5] max-h-[470px] w-full">
                <ShowcaseImage
                  src={MEDIA.fidelizacionPhoto}
                  alt="Cliente mostrando tarjeta digital de sellos con QR en su celular al cobrar en cafetería"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle="Fidelización Maki"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* Compact 3-Step Horizontal Flow with Directional Arrows */}
          <RevealOnScroll className="rounded-3xl bg-[#F4FAF5] border border-[#003B2A]/10 p-5 sm:p-7 mb-10">
            <h3 className="font-title text-base sm:text-lg font-bold text-[#003B2A] mb-5">
              Cómo funciona
            </h3>
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {FIDELIZACION_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="contents">
                    <div className="flex items-start gap-3.5 flex-1">
                      <span className="w-10 h-10 rounded-2xl bg-[#003B2A] text-[#BBF43B] font-display text-sm font-extrabold tabular-nums inline-flex items-center justify-center shrink-0">
                        {step.num}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <Icon className="w-4 h-4 text-[#003B2A]" aria-hidden="true" />
                          <h4 className="font-title text-base font-bold text-[#003B2A]">
                            {step.title}
                          </h4>
                        </div>
                        <p className="font-body text-sm text-[#2D5446] leading-snug">{step.desc}</p>
                      </div>
                    </div>

                    {idx < FIDELIZACION_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center text-[#003B2A]/35 shrink-0"
                      >
                        <ArrowRight className="hidden md:block w-5 h-5" />
                        <ArrowDown className="md:hidden w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* 3 Monthly Launch Plan Cards — Tight Padding & Uniform Baseline */}
          <div className="text-center mb-6">
            <h3 className="font-headline text-2xl sm:text-[26px] font-extrabold text-[#003B2A]">
              Precios de lanzamiento
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1120px] mx-auto items-stretch pt-3">
            {FIDELIZACION_PLANS.map((plan, idx) => (
              <RevealOnScroll key={plan.id} delayMs={idx * 60} className="h-full">
                <article
                  className={`relative h-full rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
                    plan.favorite
                      ? 'bg-[#003B2A] text-white border-2 border-[#BBF43B] shadow-xl shadow-[#003B2A]/20'
                      : 'bg-white text-[#003B2A] border border-[#003B2A]/10 hover:shadow-xl hover:border-[#003B2A]/25'
                  }`}
                >
                  {plan.favorite && (
                    <span className="badge-shimmer absolute -top-3.5 right-5 z-10 inline-flex items-center px-3 py-1 rounded-full bg-[#BBF43B] text-[#003B2A] font-label font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap shadow-md">
                      EL FAVORITO
                    </span>
                  )}

                  <div>
                    <h4
                      className={`font-title text-[22px] font-bold ${
                        plan.favorite ? 'text-white' : 'text-[#003B2A]'
                      }`}
                    >
                      {plan.name}
                    </h4>

                    <div className="mt-3.5">
                      <p
                        className={`font-display text-[36px] font-extrabold leading-none tabular-nums tracking-tight ${
                          plan.favorite ? 'text-[#BBF43B]' : 'text-[#003B2A]'
                        }`}
                      >
                        {plan.price}
                      </p>
                      <p
                        className={`font-label text-xs font-semibold mt-1.5 ${
                          plan.favorite ? 'text-[#9DD2BA]' : 'text-[#2D5446]/75'
                        }`}
                      >
                        + IVA / mes
                      </p>
                    </div>

                    <div
                      className={`h-px w-full my-4 ${
                        plan.favorite ? 'bg-white/12' : 'bg-[#003B2A]/8'
                      }`}
                    />

                    <p
                      className={`font-body text-[15px] font-semibold mb-2 ${
                        plan.favorite ? 'text-white' : 'text-[#003B2A]'
                      }`}
                    >
                      {plan.summary}
                    </p>
                    <p
                      className={`font-body text-sm leading-relaxed ${
                        plan.favorite ? 'text-[#CBE8DA]' : 'text-[#2D5446]'
                      }`}
                    >
                      {plan.limit}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-maki-pos')}
                    className={
                      plan.favorite
                        ? 'btn-sheen min-h-[46px] inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full bg-[#BBF43B] hover:bg-[#c8fa52] text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-transform duration-200 hover:scale-[1.015] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBF43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003B2A]'
                        : 'min-h-[46px] inline-flex items-center justify-center w-full px-5 py-2.5 rounded-full border border-[#003B2A]/25 bg-white text-[#003B2A] font-label font-bold text-sm whitespace-nowrap transition-all duration-200 hover:bg-[#003B2A] hover:text-white hover:border-[#003B2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A] focus-visible:ring-offset-2'
                    }
                  >
                    <span>{plan.favorite ? 'Activar fidelización' : 'Elegir plan'}</span>
                    {plan.favorite && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                </article>
              </RevealOnScroll>
            ))}
          </div>

          <p className="mt-7 max-w-4xl mx-auto text-center font-body text-xs sm:text-sm text-[#2D5446]/85 leading-relaxed">
            Arranque (pago único): clientes Maki actuales $80 (Todo y Cashback) o $50 (Sellos). Clientes nuevos Silver, Gold, e-commerce o Maki App: $30 en Todo, gratis en los otros. Clientes nuevos Light, Smart o TPV: gratis pagando 3 meses por adelantado ($75 Todo, $60 Cashback, $36 Sellos).
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — VIDEO EXPLICATIVO (OPTICALLY CENTERED 16:9 + 7 PILLS)
         ============================================================ */}
      <section className="bg-[#003B2A] text-white py-14 lg:py-18">
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#BBF43B]/15 border border-[#BBF43B]/35 text-[#BBF43B] font-label text-xs font-bold tracking-wider mb-3">
              Conoce Maki Pos
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance mb-3">
              Mira cómo funciona Maki Pos en menos de 2 minutos
            </h2>
            <p className="font-body text-base sm:text-[17px] text-[#CBE8DA]">
              Desde abrir la caja hasta revisar tus reportes: así es un día de ventas con Maki Pos.
            </p>
          </RevealOnScroll>

          {/* Optically Centered 16:9 Interactive Video Showcase */}
          <RevealOnScroll className="max-w-[960px] mx-auto">
            <div className="group relative rounded-3xl overflow-hidden border border-[#BBF43B]/30 bg-[#0D2E22] shadow-2xl shadow-black/40 mb-5">
              <div className="relative aspect-video w-full">
                <ShowcaseImage
                  src={MEDIA.videoPoster}
                  alt="Portada de video explicativo mostrando cómo funciona Maki Pos en menos de 2 minutos"
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    isTourPlaying ? 'scale-[1.03]' : 'group-hover:scale-[1.02]'
                  }`}
                  fallbackTitle="Video Maki Pos"
                />

                {/* Clickable overlay surface */}
                <button
                  type="button"
                  onClick={() => setIsTourPlaying((prev) => !prev)}
                  aria-label={
                    isTourPlaying
                      ? 'Pausar recorrido interactivo de Maki Pos'
                      : 'Reproducir recorrido interactivo de Maki Pos'
                  }
                  className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#BBF43B]"
                >
                  <span className="sr-only">
                    {isTourPlaying ? 'Pausar recorrido' : 'Reproducir recorrido'}
                  </span>
                </button>

                {/* Active playing HUD overlay (fades in cleanly when user clicks play or a chapter) */}
                <div
                  className={`pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 transition-opacity duration-300 ${
                    isTourPlaying
                      ? 'opacity-100 bg-gradient-to-t from-[#003B2A]/95 via-[#003B2A]/55 to-[#003B2A]/45'
                      : 'opacity-0 group-hover:opacity-100 bg-gradient-to-t from-[#003B2A]/75 via-transparent to-[#003B2A]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#003B2A]/90 backdrop-blur-md border border-white/15 font-label text-xs font-bold text-white">
                      <MakiIsotipo bgColor="#BBF43B" markColor="#003B2A" className="w-4 h-4 shrink-0" />
                      <span>
                        Capítulo {activeChapterIdx + 1} de {VIDEO_CHAPTERS.length} ·{' '}
                        {activeChapter.label}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#003B2A]/90 backdrop-blur-md border border-white/15 font-label text-xs font-bold text-[#BBF43B] tabular-nums">
                      {isTourPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-[#BBF43B]" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-[#BBF43B]" aria-hidden="true" />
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
                              idx <= activeChapterIdx ? 'w-full bg-[#BBF43B]' : 'w-0'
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

            {/* 7 Optically Centered Chapter Pills */}
            <div
              role="tablist"
              aria-label="Capítulos del recorrido de Maki Pos"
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
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 9 — EMPIEZA EN 3 PASOS (2-COL PHOTO + VERTICAL TIMELINE)
         ============================================================ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Framed Photo (09_empieza_3_pasos.jpg) */}
            <RevealOnScroll className="lg:col-span-6">
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#003B2A]/10 bg-[#F4FAF5]">
                <ShowcaseImage
                  src={MEDIA.pasosPhoto}
                  alt="Especialista Maki guiando la implementación en línea junto a un dueño de negocio"
                  className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle="Implementación guiada Maki Pos"
                />
              </div>
            </RevealOnScroll>

            {/* Right Connected Vertical 3-Step Timeline */}
            <RevealOnScroll delayMs={100} className="lg:col-span-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                ASÍ DE FÁCIL
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-7">
                Empieza a vender con Maki Pos en 3 pasos
              </h2>

              <div className="relative space-y-6 mb-7">
                {/* Continuous vertical connector line linking 01 -> 02 -> 03 */}
                <div
                  aria-hidden="true"
                  className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#BBF43B] via-[#13D066] to-[#003B2A]/20"
                />

                {ONBOARDING_STEPS.map((step) => (
                  <div key={step.num} className="relative flex items-start gap-4 sm:gap-5">
                    <span className="relative z-10 w-12 h-12 rounded-2xl bg-[#003B2A] text-[#BBF43B] font-display text-base font-extrabold tabular-nums inline-flex items-center justify-center shrink-0 shadow-md shadow-[#003B2A]/15 ring-4 ring-white">
                      {step.num}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-title text-lg sm:text-xl font-bold text-[#003B2A] mb-1">
                        {step.title}
                      </h3>
                      <p className="font-body text-[15px] text-[#2D5446] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Qué necesitas Requirement Pill */}
              <div className="inline-flex items-start sm:items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl bg-[#F4FAF5] border border-[#003B2A]/12 text-[#003B2A] text-sm font-body">
                <ShieldCheck className="w-5 h-5 text-[#003B2A] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>
                  <strong className="font-label font-bold">Qué necesitas:</strong> RUC activo, firma electrónica vigente y un correo para tus comprobantes.
                </span>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — EQUIPOS E INTEGRACIONES (BANNER + UNIFIED CARDS)
         ============================================================ */}
      <section className="bg-[#F4FAF5] py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-7">
            <RevealOnScroll className="max-w-2xl">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                EQUIPOS E INTEGRACIONES
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance">
                Funciona con tus equipos y se conecta con lo que ya usas
              </h2>
            </RevealOnScroll>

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

          {/* Crisp Wide Product Showcase Banner (10_equipos_integraciones.jpg) */}
          <RevealOnScroll className="mb-6">
            <div className="group rounded-3xl bg-white p-4 border border-[#003B2A]/10 shadow-sm overflow-hidden">
              <ShowcaseImage
                src={MEDIA.equiposBanner}
                alt="Línea completa de equipos compatibles con Maki Pos: terminales de escritorio, kiosco, portátil, impresora térmica, cajón de dinero y lector de código de barras"
                className="w-full max-h-[300px] sm:max-h-[340px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                fallbackTitle="Equipos compatibles Maki Pos"
              />
            </div>
          </RevealOnScroll>

          {/* Compact Unified Horizontal Equipment Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {HARDWARE_ITEMS.map((device) => (
              <article
                key={device.key}
                className="snap-start shrink-0 w-[240px] sm:w-[258px] bg-white border border-[#003B2A]/10 rounded-3xl p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:border-[#003B2A]/25 hover:shadow-md"
              >
                <div>
                  <div className="h-[108px] rounded-2xl bg-[#FAFDFB] border border-[#003B2A]/8 p-2.5 mb-3 flex items-center justify-center">
                    <MakiPosHardwareArt device={device.key} />
                  </div>
                  <h3 className="font-title text-base font-bold text-[#003B2A]">{device.name}</h3>
                </div>

                <span
                  className={`inline-flex items-center w-fit max-w-full px-3 py-1.5 rounded-xl font-label text-xs font-semibold leading-snug ${
                    device.highlighted
                      ? 'bg-[#BBF43B]/45 text-[#003B2A]'
                      : 'bg-[#F4FAF5] text-[#2D5446]'
                  }`}
                >
                  {device.pillText}
                </span>
              </article>
            ))}
          </div>

          <p className="mt-3 mb-10 font-body text-sm sm:text-[15px] text-[#2D5446] text-center sm:text-left">
            ¿No tienes equipo? Te asesoramos para elegir el ideal para tu negocio.
          </p>

          {/* Official Integrations Row — Uniform h-10 Logo Box Baseline & Immediate SVG Rendering */}
          <RevealOnScroll className="pt-8 border-t border-[#003B2A]/10">
            <h3 className="font-label text-xs font-extrabold tracking-[0.1em] uppercase text-[#2D5446] mb-5">
              Integraciones oficiales
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {OFFICIAL_INTEGRATIONS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#003B2A]/10 rounded-2xl p-5 flex flex-col"
                >
                  <div className="h-10 flex items-center justify-start gap-2.5 mb-3 shrink-0">
                    {item.logos.map((logo, logoIdx) => (
                      <div key={logo.src} className="inline-flex items-center gap-2.5">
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
                  <h4 className="font-title text-base font-bold text-[#003B2A] leading-snug">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs sm:text-[13px] text-[#2D5446] mt-1 leading-snug">
                    {item.subtitle}
                  </p>
                </article>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ============================================================
          SECTION 11 — PREGUNTAS FRECUENTES (2-COLUMN STICKY LAYOUT)
         ============================================================ */}
      <section className="bg-white py-14 lg:py-20 border-t border-[#003B2A]/8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Column */}
            <RevealOnScroll className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E8FAD8] text-[#003B2A] font-label text-xs font-bold tracking-wider uppercase mb-3">
                RESUELVE TUS DUDAS
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#003B2A] text-balance mb-3">
                Preguntas frecuentes
              </h2>
              <p className="font-body text-[15px] text-[#2D5446] leading-relaxed mb-6">
                ¿Tienes alguna duda puntual sobre planes, equipos o migración de tus productos? Nuestro equipo te responde rápido.
              </p>
              <a
                href="https://wa.me/593984462763"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F4FAF5] hover:bg-[#E8FAD8] border border-[#003B2A]/15 text-[#003B2A] font-label text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003B2A]"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#003B2A]" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </RevealOnScroll>

            {/* Right Accordion Column */}
            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;
                return (
                  <RevealOnScroll key={item.q} delayMs={Math.min(idx * 45, 240)}>
                    <div
                      className={`rounded-2xl border transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#FAFDFB] border-[#003B2A]/25 shadow-sm'
                          : 'bg-white border-[#003B2A]/10 hover:border-[#003B2A]/25'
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

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 sm:px-6 pb-5 pt-0 font-body text-[15px] text-[#2D5446] leading-relaxed">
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
          SECTION 12 — FORMULARIO CLIENTIFY 311924 (id="demo-maki-pos")
         ============================================================ */}
      <section
        id="demo-maki-pos"
        className="bg-gradient-to-b from-[#FAFDFB] to-white py-14 lg:py-20 border-t border-[#003B2A]/10"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Header + Warm Advisor Card + WhatsApp CTA + Privacy Note */}
            <RevealOnScroll className="lg:col-span-5 flex flex-col gap-5">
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

              {/* Warm Advisor Card featuring 12_formulario_asesora.jpg */}
              <div className="group flex items-center gap-4 p-3.5 rounded-2xl bg-[#F4FAF5] border border-[#003B2A]/10">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-[#003B2A]/10 bg-white">
                  <ShowcaseImage
                    src={MEDIA.asesoraPhoto}
                    alt="Especialista Maki brindando asesoría personalizada en vivo"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    fallbackTitle="Asesora Maki"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-title text-base font-bold text-[#003B2A] leading-snug">
                    Asesoría personalizada en vivo
                  </p>
                  <p className="font-body text-sm text-[#2D5446] mt-0.5 leading-snug">
                    Te mostramos Maki Pos con los flujos reales de tu negocio en Ecuador o Perú.
                  </p>
                </div>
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

            {/* Right Column: Official Clientify 311924 Embed (responsive auto-height 440-950px) */}
            <RevealOnScroll delayMs={100} className="lg:col-span-7 w-full min-w-0">
              <MakiPosClientifyForm />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
