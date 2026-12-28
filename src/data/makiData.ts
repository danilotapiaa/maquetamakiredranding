export interface HeroSlide {
  id: number;
  tabCode: string;
  tabTitle: string;
  tabColorClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  img: string;
  fallbackImg: string;
  imgPositionClass: string;
  alt: string;
  chip1Icon: string;
  chip1Label: string;
  chip1Val: string;
}

export interface ClientLogo {
  name: string;
  slug: string;
  logoUrl: string;
  fallbackLogoUrl?: string;
  localLogoPath: string;
  wordmarkStyle?: string;
  darkOnLight?: boolean;
  invertToDark?: boolean;
  roundedLogo?: boolean;
  styleVariant?: 'roundBadge' | 'iconWithName';
  darkTile?: boolean;
}

export interface IndustryVertical {
  label: string;
  variant: 'mint' | 'neutral';
}

export type ServiceTabKey = 'pos' | 'vendor' | 'contable' | 'app' | 'delivery' | 'reseller';
export type PlanCategory = 'facturacion' | 'restaurante' | 'vendor' | 'fidelizacion';

export interface ServiceItem {
  key: ServiceTabKey;
  tabLabel: string;
  badge: string;
  brandColor: string;
  icon: string;
  title: string;
  desc: string;
  features?: [
    { title: string; desc: string },
    { title: string; desc: string },
    { title: string; desc: string },
  ];
  subCards?: [
    { icon: string; title: string; desc: string },
    { icon: string; title: string; desc: string },
  ];
  resellerCta?: {
    title: string;
    desc: string;
    buttonLabel: string;
    preselectValue: string;
    highlights: string[];
  };
  rightCard: {
    imageSrc: string;
    fallbackImageSrc: string;
    imageAlt: string;
    imagePositionClass: string;
    headline: string;
    ctaLabel: string;
    ctaHref: '#planes' | '#contacto';
    planCategory?: PlanCategory;
    preselectValue?: string;
  };
}

export interface FacturacionPlan {
  id: string;
  name: string;
  subtitle: string;
  soloPrice: string;
  firmaPrice: string;
  features: string[];
  popular?: boolean;
  preselectValue: string;
}

export interface TierPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceSuffix: string;
  features: string[];
  highlighted?: boolean;
  badgeText?: string;
  preselectValue: string;
}

export interface FidelizacionPlanFeature {
  label: string;
  included: boolean;
}

export interface FidelizacionPlan {
  id: string;
  eyebrow: string;
  name: string;
  subtitle: string;
  price: string;
  priceSuffix: string;
  features: FidelizacionPlanFeature[];
  limitNote: string;
  highlighted?: boolean;
  badgeText?: string;
  preselectValue: string;
}

export interface FidelizacionArranqueRow {
  label: string;
  inicia: string;
  crece: string;
  impulsa: string;
}

export interface Promo2Slide {
  id: number;
  tabLabel: string;
  headline: string;
  body: string;
  eyebrow: string;
  cardTitle: string;
  chips: string[];
  ctaLabel: string;
  preselectValue: string;
}

export type IntegrationSlug =
  | 'sri'
  | 'deuna'
  | 'whatsapp'
  | 'fenix'
  | 'hardware-pos'
  | 'wallet'
  | 'google-play'
  | 'app-store'
  | 'fenix-erp-odoo'
  | 'datafast'
  | 'paymentez'
  | 'payphone';

export interface IntegrationLogoAsset {
  src: string;
  alt: string;
  className: string;
  fallbackLabel: string;
  fallbackClassName?: string;
  imgFilter?: string;
}

export interface IntegrationItem {
  slug: IntegrationSlug;
  logos?: IntegrationLogoAsset[];
  isHardwareIcon?: boolean;
  showLogoDivider?: boolean;
  badgeContainerClass?: string;
  title: string;
  desc: string;
}

export interface FidelizacionSlide {
  id: number;
  src: string;
  fallbackSrc: string;
  alt: string;
  positionClass: string;
  pills: {
    topLeft: string;
    topRight: string;
    bottomRight: string;
  };
}

export interface CommunityPhotoItem {
  id: string;
  caption: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  positionClass?: string;
}

const ASSET_BASE = (() => {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
})();

export const IMAGES = {
  heroMerchantPos: 'assets/aistudio/01_hero_factura_sin_internet_6be21a80.jpg',
  heroRestaurants: 'assets/aistudio/02_hero_comandas_mesas_cocina_MOCKUP_1cc493fe.jpg',
  heroEcosystemIso: 'assets/aistudio/03_hero_pos_app_ecommerce_853afaa3.jpg',
  heroFenixCloud: 'assets/aistudio/04_hero_integrado_fenix_MOCKUP_94b21c6e.jpg',
  promoHardwareMerchant: 'assets/aistudio/fidelizacion_cashback_sellos_MOCKUP_d12cfbbf.jpg',
  aboutIsometricHub: 'assets/aistudio/galeria_equipos_crecimiento_1134ef25.jpg',
  promoWorkshopMerchant: 'assets/aistudio/implementacion_acompanamiento_6caf946a.jpg',
  promoLumoraAi: 'assets/aistudio/lumora_ia_MOCKUP_53321f82.jpg',
};

export const FALLBACK_IMAGES = {
  heroMerchantPos: `${ASSET_BASE}assets/aistudio/01_hero_factura_sin_internet_6be21a80.jpg`,
  heroRestaurants: `${ASSET_BASE}assets/aistudio/02_hero_comandas_mesas_cocina_MOCKUP_1cc493fe.jpg`,
  heroEcosystemIso: `${ASSET_BASE}assets/aistudio/03_hero_pos_app_ecommerce_853afaa3.jpg`,
  heroFenixCloud: `${ASSET_BASE}assets/aistudio/04_hero_integrado_fenix_MOCKUP_94b21c6e.jpg`,
  promoHardwareMerchant: `${ASSET_BASE}assets/aistudio/fidelizacion_cashback_sellos_MOCKUP_d12cfbbf.jpg`,
  promoWorkshopMerchant: `${ASSET_BASE}assets/aistudio/implementacion_acompanamiento_6caf946a.jpg`,
  promoLumoraAi: `${ASSET_BASE}assets/aistudio/lumora_ia_MOCKUP_53321f82.jpg`,
  ecoPos: `${ASSET_BASE}assets/aistudio/c6966a24-3a9e-42d5-8f19-a7b0e0f9ad2f_bc53d6b6.jpeg`,
  ecoVendor: `${ASSET_BASE}assets/aistudio/eco_maki_vendor_4b58689d.jpg`,
  ecoContable: `${ASSET_BASE}assets/aistudio/eco_maki_contable_MOCKUP_0749f8ab.jpg`,
  ecoApp: `${ASSET_BASE}assets/aistudio/eco_maki_app_c9ce601f.jpg`,
  ecoDelivery: `${ASSET_BASE}assets/aistudio/eco_maki_delivery_MOCKUP_bd076b85.jpg`,
  ecoReseller: `${ASSET_BASE}assets/aistudio/eco_maki_reseller_aa9c0fe7.jpg`,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    tabCode: '01',
    tabTitle: 'Factura con o sin internet',
    tabColorClass: 'text-lime-electric',
    eyebrow: 'FACTURACIÓN ELECTRÓNICA SRI',
    title: 'Tu negocio bajo control, desde tu mano',
    subtitle:
      'Factura, vende y controla tu inventario desde la web o el celular, y sigue facturando aunque se vaya el internet.',
    img: IMAGES.heroMerchantPos,
    fallbackImg: FALLBACK_IMAGES.heroMerchantPos,
    imgPositionClass: 'object-[50%_20%]',
    alt: 'Comerciante facturando y controlando su inventario con Maki Pos desde web y celular',
    chip1Icon: 'receipt_long',
    chip1Label: 'FACTURACIÓN',
    chip1Val: 'Desde $4,99 al año',
  },
  {
    id: 1,
    tabCode: '02',
    tabTitle: 'Comandas, mesas y cocina',
    tabColorClass: 'text-vertical-vendor',
    eyebrow: 'MAKI RESTAURANTE',
    title: 'Comandas, mesas y cocina en un lugar',
    subtitle:
      'Toma pedidos en mesa, envía comandas a cocina, divide cuentas y cobra con efectivo, tarjeta, transferencia o Deuna.',
    img: IMAGES.heroRestaurants,
    fallbackImg: FALLBACK_IMAGES.heroRestaurants,
    imgPositionClass: 'object-contain object-center bg-[#F4FAF5]',
    alt: 'Mapa de mesas, comandas y monitor de cocina Maki Restaurante',
    chip1Icon: 'restaurant',
    chip1Label: 'MONITOR COCINA',
    chip1Val: 'En tiempo real',
  },
  {
    id: 2,
    tabCode: '03',
    tabTitle: 'Pos, App y eCommerce',
    tabColorClass: 'text-lime-electric',
    eyebrow: 'ECOSISTEMA MAKI',
    title: 'Pos, Contable, App y eCommerce conectados',
    subtitle:
      'Tu caja, tu tienda online y tu app de pedidos con tu marca trabajan con el mismo inventario, precios y reportes.',
    img: IMAGES.heroEcosystemIso,
    fallbackImg: FALLBACK_IMAGES.heroEcosystemIso,
    imgPositionClass: 'object-[50%_20%]',
    alt: 'Ecosistema Maki conectando caja Pos, contabilidad, tienda online y app de pedidos',
    chip1Icon: 'cloud_done',
    chip1Label: 'EN LA NUBE',
    chip1Val: 'Web, iOS y Android',
  },
  {
    id: 3,
    tabCode: '04',
    tabTitle: 'Integrado con FENIX',
    tabColorClass: 'text-vertical-delivery',
    eyebrow: 'PARTE DE GRUPO FENIX CORP',
    title: 'Suma movilidad a tu sistema FENIX hoy',
    subtitle:
      'Si ya usas FENIX, conecta punto de venta, restaurante, ventas en ruta y app de pedidos con tu contabilidad.',
    img: IMAGES.heroFenixCloud,
    fallbackImg: FALLBACK_IMAGES.heroFenixCloud,
    imgPositionClass: 'object-contain object-center bg-[#F4FAF5]',
    alt: 'Integración de Maki con FENIX para conectar ventas móviles y contabilidad en Ecuador y Perú',
    chip1Icon: 'hub',
    chip1Label: 'INTEGRACIÓN',
    chip1Val: 'Ventas + contabilidad',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: 'Balance Products',
    slug: 'balance-products',
    logoUrl: 'https://balanceproducts.com.ec/site/wp-content/uploads/2018/11/balance.web_-1.png',
    localLogoPath: '/assets/clients/balance-products.png',
    darkOnLight: false,
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[16px]',
  },
  {
    name: 'JEP Importaciones',
    slug: 'jep-importaciones',
    logoUrl: 'https://jepimportaciones.com.ec/img/logo-1767716684.jpg',
    localLogoPath: '/assets/clients/jep-importaciones.jpg',
    darkOnLight: false,
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[16px]',
  },
  {
    name: 'Disgarta',
    slug: 'disgarta',
    logoUrl: 'https://disgarta.com/wp-content/uploads/2024/05/logo-horizontal.png',
    localLogoPath: '/assets/clients/disgarta.png',
    darkOnLight: false,
    wordmarkStyle: 'uppercase tracking-[0.12em] font-extrabold text-[16px]',
  },
  {
    name: 'Paseo San Francisco',
    slug: 'paseo-san-francisco',
    logoUrl: 'https://paseosanfrancisco.ec/wp-content/uploads/2025/10/LogoPSFBlanco.svg',
    localLogoPath: '/assets/clients/paseo-san-francisco.svg',
    invertToDark: true,
    wordmarkStyle: 'uppercase tracking-[0.1em] font-bold text-[15px]',
  },
  {
    name: "Morocho D'Betico",
    slug: 'morocho-dbetico',
    logoUrl:
      'https://scontent-atl3-2.xx.fbcdn.net/v/t39.30808-1/362296261_305215868685193_5710908207897173123_n.jpg?stp=dst-jpg_tt6&cstp=mx960x960&ctp=s720x720&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=3ab345&_nc_ohc=uzsqw602W1wQ7kNvwEFtsqC&_nc_oc=AdreXjyLgIKwZvFTQzdXwWEP9j5oNyDPHYW1Z-euhLTa7q4xrV50V1P3LXvrpJnAX_g&_nc_zt=24&_nc_ht=scontent-atl3-2.xx&_nc_gid=ArQwxRyL3hkjJiJ0Dr4EKA&_nc_ss=72389&oh=00_AQXgjtsTT3zmQV0BUcS3s8CRPcN0ZspeCX-pDlKvI6GgTw&oe=6B31E4C7',
    fallbackLogoUrl:
      'https://pedidosya.dhmedia.io/image/pedidosya/restaurants/morocho-d-betico.jpg?quality=70&width=100',
    localLogoPath: '/assets/clients/morocho-dbetico.png',
    styleVariant: 'roundBadge',
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[16px]',
  },
  {
    name: 'VanService',
    slug: 'vanservice',
    logoUrl: 'https://www.vanservice.com.ec/images1/logo-vanservice.png',
    localLogoPath: '/assets/clients/vanservice.png',
    darkTile: true,
    wordmarkStyle: 'tracking-[0.06em] font-bold text-[16px]',
  },
  {
    name: 'Orangine',
    slug: 'orangine',
    logoUrl: 'https://orangine.com.ec/wp-content/uploads/2026/01/logo.png.webp',
    localLogoPath: '/assets/clients/orangine.png',
    styleVariant: 'roundBadge',
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[17px]',
  },
  {
    name: 'El Verde',
    slug: 'el-verde',
    logoUrl: 'https://restaurantelverde.com/assets/logo-BX7Ce9fO.svg',
    localLogoPath: '/assets/clients/el-verde.svg',
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[17px]',
  },
  {
    name: 'Hamburguesas de Rusty',
    slug: 'rusty',
    logoUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn0Gc2-vZSJrHdkOWmQJ7-juJMQpbrBaCWTR9jKmHL3KNpBdtpkC4QDJ9V&s=10',
    localLogoPath: '/assets/clients/rusty.png',
    styleVariant: 'iconWithName',
    wordmarkStyle: 'uppercase tracking-[0.06em] font-extrabold text-[15px]',
  },
  {
    name: 'GAIA',
    slug: 'gaia',
    logoUrl: '',
    localLogoPath: '/assets/clients/gaia.png',
    wordmarkStyle: 'uppercase tracking-[0.28em] font-semibold text-[18px]',
  },
  {
    name: 'El Vaquero',
    slug: 'el-vaquero',
    logoUrl: '',
    localLogoPath: '/assets/clients/el-vaquero.png',
    wordmarkStyle: 'tracking-[0.04em] font-bold text-[17px]',
  },
  {
    name: 'Altura',
    slug: 'altura',
    logoUrl: '',
    localLogoPath: '/assets/clients/altura.png',
    wordmarkStyle: 'uppercase tracking-[0.22em] font-bold text-[17px]',
  },
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  { label: 'Restaurantes', variant: 'mint' },
  { label: 'Cafeterías', variant: 'neutral' },
  { label: 'Panaderías', variant: 'mint' },
  { label: 'Minimarkets', variant: 'neutral' },
  { label: 'Ferreterías', variant: 'mint' },
  { label: 'Tiendas de ropa', variant: 'neutral' },
  { label: 'Distribuidoras', variant: 'mint' },
  { label: 'Talleres mecánicos', variant: 'neutral' },
];

export const SERVICES: ServiceItem[] = [
  {
    key: 'pos',
    tabLabel: 'Maki Pos',
    badge: 'Maki Pos',
    brandColor: '#BBF43B',
    icon: 'point_of_sale',
    title: 'Punto de venta y facturación electrónica ilimitada',
    desc: 'Vende desde tu equipo Pos, computadora o celular. Emite facturas y notas de crédito ilimitadas, con o sin internet, y envíalas por WhatsApp o correo.',
    features: [
      { title: 'Caja ordenada', desc: 'Apertura, cierre y arqueo' },
      { title: 'Inventario', desc: 'Tallas, colores y unidades' },
      { title: 'Bodegas', desc: 'Transferencias con aprobación' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Reportes Smart',
        desc: 'Revisa tus ventas, caja y servicios desde la web o tu celular, cuando lo necesites',
      },
      {
        icon: 'devices',
        title: 'Compatible con tu equipo',
        desc: 'Funciona con iMin, tablets Android, impresoras térmicas, lectores, cajón y balanza',
      },
    ],
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/c6966a24-3a9e-42d5-8f19-a7b0e0f9ad2f_bc53d6b6.jpeg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoPos,
      imageAlt: 'Punto de venta Maki Pos operando en caja comercial',
      imagePositionClass: 'object-cover object-[50%_20%]',
      headline: 'Maki Pos crece contigo y te da el control de tu negocio.',
      ctaLabel: 'Explorar planes Pos',
      ctaHref: '#planes',
      planCategory: 'facturacion',
    },
  },
  {
    key: 'vendor',
    tabLabel: 'Maki Vendor',
    badge: 'Maki Vendor',
    brandColor: '#68EAC8',
    icon: 'route',
    title: 'Fuerza de ventas en ruta y toma de pedidos móvil',
    desc: 'Tus vendedores toman pedidos, envían cotizaciones y cobran desde el celular, con rutas, zonas y ubicación en tiempo real.',
    features: [
      { title: 'Pedidos móviles', desc: 'Desde el celular' },
      { title: 'Rutas y zonas', desc: 'Por vendedor' },
      { title: 'Tracking', desc: 'Del pedido a la entrega' },
    ],
    subCards: [
      {
        icon: 'payments',
        title: 'Cobros en campo',
        desc: 'Registra los pagos de tus clientes y mantén tus cuentas por cobrar al día',
      },
      {
        icon: 'description',
        title: 'Cotizaciones al instante',
        desc: 'Genera y envía cotizaciones profesionales frente al cliente',
      },
    ],
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/eco_maki_vendor_4b58689d.jpg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoVendor,
      imageAlt: 'Vendedor tomando pedidos móviles en ruta con Maki Vendor',
      imagePositionClass: 'object-[50%_20%]',
      headline: 'Maki Vendor impulsa a tu fuerza de ventas en cada ruta.',
      ctaLabel: 'Cotizar Maki Vendor',
      ctaHref: '#planes',
      planCategory: 'vendor',
      preselectValue: 'Vendor',
    },
  },
  {
    key: 'contable',
    tabLabel: 'Maki Contable',
    badge: 'Maki Contable',
    brandColor: '#FF7373',
    icon: 'account_balance_wallet',
    title: 'Contabilidad multiempresa conectada a tu punto de venta',
    desc: 'Lo que vendes en caja también vive en tu contabilidad. Un contador puede llevar a varios clientes desde una sola cuenta.',
    features: [
      { title: 'Multiempresa', desc: 'Varios clientes' },
      { title: 'Conectado', desc: 'Con tu punto de venta' },
      { title: 'Web y app', desc: 'Desde donde estés' },
    ],
    subCards: [
      {
        icon: 'person_check',
        title: 'Usuario para tu contador',
        desc: 'Incluye un usuario web para quien lleva tu contabilidad',
      },
      {
        icon: 'corporate_fare',
        title: 'Pensado para contadores',
        desc: 'Gestiona la contabilidad de tus clientes Maki en un solo lugar',
      },
    ],
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/eco_maki_contable_MOCKUP_0749f8ab.jpg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoContable,
      imageAlt: 'Gestión financiera y contabilidad multiempresa con Maki Contable',
      imagePositionClass: 'object-cover object-center',
      headline: 'Maki Contable ordena tus finanzas y conecta tu operación.',
      ctaLabel: 'Conocer Maki Contable',
      ctaHref: '#contacto',
      preselectValue: 'Contable',
    },
  },
  {
    key: 'app',
    tabLabel: 'Maki App',
    badge: 'Maki App',
    brandColor: '#71A4FF',
    icon: 'smartphone',
    title: 'Tu app de pedidos y tienda online con tu propia marca',
    desc: 'Tus clientes piden desde tu app o tu tienda online, y tú controlas pedidos, stock y facturas en Maki.',
    features: [
      { title: 'Marca blanca', desc: 'Tu logo, colores y nombre' },
      { title: 'Pedidos WhatsApp', desc: 'Directo a ti' },
      { title: 'iOS y Android', desc: 'Publicada en las tiendas' },
    ],
    subCards: [
      {
        icon: 'tune',
        title: 'Autoadministrable',
        desc: 'Cambia banners, promociones y productos destacados cuando quieras',
      },
      {
        icon: 'credit_card',
        title: 'Pagos integrados',
        desc: 'Cobra en línea con botón de pagos y controla despachos',
      },
    ],
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/eco_maki_app_c9ce601f.jpg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoApp,
      imageAlt: 'Pedidos desde celular con Maki App y tienda online marca blanca',
      imagePositionClass: 'object-center',
      headline: 'Maki App lleva tu tienda y marca al celular de tus clientes.',
      ctaLabel: 'Lanzar mi App Maki',
      ctaHref: '#contacto',
      preselectValue: 'App',
    },
  },
  {
    key: 'delivery',
    tabLabel: 'Maki Delivery',
    badge: 'Maki Delivery',
    brandColor: '#FFE54A',
    icon: 'two_wheeler',
    title: 'Controla tus entregas y motorizados en vivo',
    desc: 'Asigna pedidos a tus motorizados, sigue su ubicación y el estado de cada entrega, y registra los cobros a domicilio.',
    features: [
      { title: 'Motorizados', desc: 'Ubicación en tiempo real' },
      { title: 'Despachos', desc: 'Control de rutas y entregas' },
      { title: 'Tracking', desc: 'Estado de cada pedido' },
    ],
    subCards: [
      {
        icon: 'receipt_long',
        title: 'Cobros a domicilio',
        desc: 'Registra lo que cobra cada motorizado y cuadra al final del día',
      },
      {
        icon: 'trending_up',
        title: 'Crece a tu ritmo',
        desc: 'Empieza con un motorizado y suma más cuando tu operación crezca',
      },
    ],
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/eco_maki_delivery_MOCKUP_bd076b85.jpg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoDelivery,
      imageAlt: 'Repartidor y control de entregas a domicilio con Maki Delivery',
      imagePositionClass: 'object-cover object-center',
      headline: 'Maki Delivery controla cada envío y motorizado en vivo.',
      ctaLabel: 'Activar Maki Delivery',
      ctaHref: '#contacto',
      preselectValue: 'Delivery',
    },
  },
  {
    key: 'reseller',
    tabLabel: 'Maki Reseller',
    badge: 'Maki Reseller',
    brandColor: '#FF88C1',
    icon: 'handshake',
    title: 'Crece como distribuidor autorizado de Maki',
    desc: 'Genera ingresos comercializando Maki en tu ciudad o gremio, con el respaldo comercial y técnico de Grupo Fenix Corp.',
    resellerCta: {
      title: 'Conviértete en distribuidor autorizado',
      desc: 'Conversemos sobre el alcance en tu ciudad o gremio y recibe las condiciones comerciales del programa con acompañamiento directo de nuestro equipo.',
      buttonLabel: 'Solicitar información del programa',
      preselectValue: 'Reseller',
      highlights: [
        'Respaldo comercial y técnico de Grupo Fenix Corp',
        'Acompañamiento para demos e implementación a tus clientes',
        'Presencia y soporte en Ecuador y Perú',
      ],
    },
    rightCard: {
      imageSrc: `${ASSET_BASE}assets/aistudio/eco_maki_reseller_aa9c0fe7.jpg`,
      fallbackImageSrc: FALLBACK_IMAGES.ecoReseller,
      imageAlt: 'Alianza comercial de distribuidores autorizados Maki Reseller',
      imagePositionClass: 'object-[50%_20%]',
      headline: 'Maki Reseller te respalda para distribuir y crecer en tu ciudad.',
      ctaLabel: 'Ser aliado Maki',
      ctaHref: '#contacto',
      preselectValue: 'Reseller',
    },
  },
];

export const FACTURACION_PLANS: FacturacionPlan[] = [
  {
    id: 'basico',
    name: 'Básico',
    subtitle: '24 documentos al año',
    soloPrice: '$4,99',
    firmaPrice: '$25,99',
    features: ['24 documentos anuales', '1 usuario', 'Implementación gratis'],
    preselectValue: 'Facturación',
  },
  {
    id: 'promo',
    name: 'Promo',
    subtitle: '72 documentos al año',
    soloPrice: '$15,99',
    firmaPrice: '$36,99',
    features: ['72 documentos anuales', '1 usuario', 'Implementación gratis'],
    preselectValue: 'Facturación',
  },
  {
    id: 'smart',
    name: 'Smart',
    subtitle: '180 documentos al año',
    soloPrice: '$35,99',
    firmaPrice: '$56,99',
    features: ['180 documentos anuales', '1 usuario', 'Implementación gratis'],
    preselectValue: 'Facturación',
  },
  {
    id: 'platino',
    name: 'Platino',
    subtitle: '300 documentos al año',
    soloPrice: '$45,99',
    firmaPrice: '$66,99',
    features: ['300 documentos anuales', '2 usuarios', 'Implementación gratis'],
    popular: true,
    preselectValue: 'Facturación',
  },
  {
    id: 'plus',
    name: 'Plus',
    subtitle: '720 documentos al año',
    soloPrice: '$65,99',
    firmaPrice: '$86,99',
    features: ['720 documentos anuales', '2 usuarios', 'Implementación gratis'],
    preselectValue: 'Facturación',
  },
  {
    id: 'ilimitado',
    name: 'Ilimitado',
    subtitle: 'Sin límite de documentos',
    soloPrice: '$89,99',
    firmaPrice: '$110,99',
    features: ['Documentos ilimitados', '2 usuarios', 'Implementación gratis'],
    preselectValue: 'Facturación',
  },
];

export const RESTAURANTE_PLANS: TierPlan[] = [
  {
    id: 'rest-light',
    name: 'Light',
    subtitle: 'Para fast food',
    price: '$150',
    priceSuffix: '+ IVA / año',
    features: [
      '1 administrador y 1 cajero',
      'Impresión de comandas',
      'Facturación ilimitada y envío por WhatsApp',
    ],
    preselectValue: 'Restaurante',
  },
  {
    id: 'rest-smart',
    name: 'Smart',
    subtitle: 'Restaurantes medianos',
    price: '$250',
    priceSuffix: '+ IVA / año',
    features: [
      'Mapa de mesas y recetas',
      'División de cuentas',
      'Cobros con Deuna',
      'Inventario incluido',
    ],
    highlighted: true,
    badgeText: 'MÁS POPULAR',
    preselectValue: 'Restaurante',
  },
  {
    id: 'rest-silver',
    name: 'Silver',
    subtitle: 'Restaurantes medianos',
    price: '$550',
    priceSuffix: '+ IVA / año',
    features: ['3 meseros', 'Compras e inventario', 'Cuentas por cobrar y pagar'],
    preselectValue: 'Restaurante',
  },
  {
    id: 'rest-gold',
    name: 'Gold',
    subtitle: 'Restaurantes avanzados',
    price: '$950',
    priceSuffix: '+ IVA / año',
    features: [
      '2 cajeros y 6 meseros',
      'Monitor de cocina incluido',
      'Recetas compuestas',
      'Administrador móvil',
    ],
    preselectValue: 'Restaurante',
  },
];

export const VENDOR_PLANS: TierPlan[] = [
  {
    id: 'vendor-despegar',
    name: 'Despegar',
    subtitle: 'De 1 a 3 vendedores',
    price: 'Desde $170',
    priceSuffix: '+ IVA / usuario / año',
    features: [
      'Pedidos y cotizaciones desde el celular',
      'Rutas y zonas',
      'Cobros en campo',
    ],
    preselectValue: 'Vendor',
  },
  {
    id: 'vendor-emprendedor',
    name: 'Emprendedor',
    subtitle: 'De 4 a 6 vendedores',
    price: 'Desde $160',
    priceSuffix: '+ IVA / usuario / año',
    features: [
      'Todo lo anterior',
      'Geoposición de vendedores',
      'Tracking de pedidos',
    ],
    highlighted: true,
    badgeText: 'DESTACADO',
    preselectValue: 'Vendor',
  },
  {
    id: 'vendor-mega',
    name: 'Mega',
    subtitle: '7 vendedores o más',
    price: 'Desde $140',
    priceSuffix: '+ IVA / usuario / año',
    features: [
      'Todo lo anterior',
      'Integración con FENIX',
      '3 horas de capacitación virtual',
    ],
    preselectValue: 'Vendor',
  },
];

export const FIDELIZACION_PLANS: FidelizacionPlan[] = [
  {
    id: 'fid-inicia',
    eyebrow: 'PLAN',
    name: 'Inicia',
    subtitle: 'Sellos de lealtad',
    price: '$12',
    priceSuffix: '+ IVA / mes',
    features: [
      { label: 'Sellos de lealtad', included: true },
      { label: 'No necesita Maki Pos', included: true },
    ],
    limitNote: 'Hasta 500 tarjetas y 4 tarjetas diferentes',
    preselectValue: 'Fidelización',
  },
  {
    id: 'fid-crece',
    eyebrow: 'PLAN',
    name: 'Crece',
    subtitle: 'Cashback por puntos',
    price: '$20',
    priceSuffix: '+ IVA / mes',
    features: [
      { label: 'Cashback por puntos', included: true },
      { label: 'Sellos, gift cards y cupones', included: false },
    ],
    limitNote: 'Hasta 500 clientes con cashback',
    preselectValue: 'Fidelización',
  },
  {
    id: 'fid-impulsa',
    eyebrow: 'PLAN',
    name: 'Impulsa',
    subtitle: 'Todo incluido',
    price: '$25',
    priceSuffix: '+ IVA / mes',
    features: [
      { label: 'Cashback por puntos', included: true },
      { label: 'Sellos de lealtad', included: true },
      { label: 'Gift cards', included: true },
      { label: 'Cupones', included: true },
    ],
    limitNote: 'Hasta 500 clientes, 500 tarjetas, 500 gift cards y 500 cupones',
    highlighted: true,
    badgeText: 'MÁS COMPLETO',
    preselectValue: 'Fidelización',
  },
];

export const FIDELIZACION_ARRANQUE_ROWS: FidelizacionArranqueRow[] = [
  {
    label: 'Ya eres cliente Maki',
    inicia: '$50',
    crece: '$80',
    impulsa: '$80',
  },
  {
    label: 'Cliente nuevo · Silver, Gold, E-commerce o Maki App',
    inicia: 'Gratis',
    crece: 'Gratis',
    impulsa: '$30',
  },
];

export const PROMO2_SLIDES: Promo2Slide[] = [
  {
    id: 0,
    tabLabel: 'Implementación',
    headline: 'Empieza a facturar con acompañamiento',
    body: 'Configuramos tu sistema, creamos tus usuarios, activamos tu facturación electrónica y te capacitamos para que arranques sin complicaciones.',
    eyebrow: 'IMPLEMENTACIÓN GUIADA',
    cardTitle: 'Arranca sin complicaciones',
    chips: ['4 H DE CAPACITACIÓN', 'VIRTUAL'],
    ctaLabel: 'Agendar demo',
    preselectValue: 'Asesoría general',
  },
  {
    id: 1,
    tabLabel: 'Lumora IA',
    headline: 'Conoce Lumora, la inteligencia artificial de Maki',
    body: 'Pide reportes en tiempo real desde tu celular, o crea facturas y mueve stock entre bodegas escribiendo como hablas.',
    eyebrow: 'LUMORA IA',
    cardTitle: 'Tu negocio te responde',
    chips: ['REPORTES', 'EN TIEMPO REAL', 'NUEVO'],
    ctaLabel: 'Conocer más',
    preselectValue: 'Asesoría general',
  },
];

export const FIDELIZACION_SLIDES: FidelizacionSlide[] = [
  {
    id: 0,
    src: `${ASSET_BASE}assets/aistudio/fidelizacion_cashback_sellos_MOCKUP_d12cfbbf.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/fidelizacion_cashback_sellos_MOCKUP_d12cfbbf.jpg`,
    alt: 'Tarjeta digital de cashback y sellos en Apple Wallet y Google Wallet con Maki',
    positionClass: 'object-cover object-center',
    pills: { topLeft: 'OPTIMIZA', topRight: 'CRECE', bottomRight: 'GESTIONA' },
  },
  {
    id: 1,
    src: `${ASSET_BASE}assets/aistudio/fidelizacion_cashback_sellos_60ecf6b6.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/fidelizacion_cashback_sellos_60ecf6b6.jpg`,
    alt: 'Escaneo de código QR en tienda para acumular cashback y sellos digitales',
    positionClass: 'object-[50%_20%]',
    pills: { topLeft: 'FIDELIZA', topRight: 'PREMIA', bottomRight: 'CONECTA' },
  },
  {
    id: 2,
    src: `${ASSET_BASE}assets/aistudio/galeria_cafeterias_e51c2fa2.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_cafeterias_e51c2fa2.jpg`,
    alt: 'Cliente frecuente sonriendo en cafetería al canjear beneficios de fidelización',
    positionClass: 'object-[50%_20%]',
    pills: { topLeft: 'CASHBACK', topRight: 'SELLOS', bottomRight: 'CUPONES' },
  },
  {
    id: 3,
    src: `${ASSET_BASE}assets/aistudio/03_hero_pos_app_ecommerce_853afaa3.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/03_hero_pos_app_ecommerce_853afaa3.jpg`,
    alt: 'Experiencia de recompensas y tarjetas digitales en comercio local',
    positionClass: 'object-[50%_20%]',
    pills: { topLeft: 'ESCANEA', topRight: 'ACUMULA', bottomRight: 'VUELVE' },
  },
];

export const COMMUNITY_PHOTOS: CommunityPhotoItem[] = [
  {
    id: 'cafeterias',
    caption: 'Cafeterías',
    src: `${ASSET_BASE}assets/aistudio/galeria_cafeterias_e51c2fa2.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_cafeterias_e51c2fa2.jpg`,
    alt: 'Barista atendiendo pedidos en cafetería',
    positionClass: 'object-[50%_20%]',
  },
  {
    id: 'retail',
    caption: 'Retail',
    src: `${ASSET_BASE}assets/aistudio/galeria_retail_b59f05f2.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_retail_b59f05f2.jpg`,
    alt: 'Emprendedora en punto de venta retail',
    positionClass: 'object-[50%_18%]',
  },
  {
    id: 'restaurantes',
    caption: 'Restaurantes',
    src: `${ASSET_BASE}assets/aistudio/galeria_restaurantes_c60d089b.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_restaurantes_c60d089b.jpg`,
    alt: 'Equipo de cocina y salón en restaurante',
    positionClass: 'object-[50%_22%]',
  },
  {
    id: 'minimarkets',
    caption: 'Minimarkets',
    src: `${ASSET_BASE}assets/aistudio/galeria_minimarkets_33689bc1.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_minimarkets_33689bc1.jpg`,
    alt: 'Atención y cobro rápido en minimarket con Maki Pos',
    positionClass: 'object-[50%_20%]',
  },
  {
    id: 'panaderias',
    caption: 'Panaderías',
    src: `${ASSET_BASE}assets/aistudio/galeria_panaderias_10412f73.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_panaderias_10412f73.jpg`,
    alt: 'Mostrador artesanal de panadería',
    positionClass: 'object-[50%_20%]',
  },
  {
    id: 'comercio-local',
    caption: 'Comercio local',
    src: `${ASSET_BASE}assets/aistudio/galeria_comercio_local_56b98bad.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_comercio_local_56b98bad.jpg`,
    alt: 'Comerciante sonriendo al atender a sus clientes',
    positionClass: 'object-[50%_20%]',
  },
  {
    id: 'equipos',
    caption: 'Equipos en crecimiento',
    src: `${ASSET_BASE}assets/aistudio/galeria_equipos_crecimiento_1134ef25.jpg`,
    fallbackSrc: `${ASSET_BASE}assets/aistudio/galeria_equipos_crecimiento_1134ef25.jpg`,
    alt: 'Equipo empresarial colaborando con herramientas digitales',
    positionClass: 'object-[50%_20%]',
  },
];

export const INTEGRATIONS: IntegrationItem[] = [
  {
    slug: 'sri',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/SRI.svg',
        alt: 'Logo oficial del SRI Ecuador',
        className: 'h-7 w-auto max-w-[96px] object-contain',
        fallbackLabel: 'SRI',
      },
    ],
    title: 'SRI Ecuador',
    desc: 'Facturación electrónica e importación de documentos',
  },
  {
    slug: 'fenix',
    logos: [
      {
        src: 'https://fenixcorp.fenixerp.com/web/image/website/1/logo/ADS%20SOFTWARE%20CIA.%20LTDA?unique=b9ed220',
        alt: 'Logo oficial de FENIX',
        className: 'h-7 w-auto max-w-[120px] object-contain',
        fallbackLabel: 'FENIX',
      },
    ],
    title: 'FENIX',
    desc: 'Integra tus ventas Maki con tu contabilidad',
  },
  {
    slug: 'fenix-erp-odoo',
    badgeContainerClass:
      'bg-white px-4 h-12 rounded-full shadow-sm inline-flex items-center justify-center w-fit',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odoo_logo.svg',
        alt: 'Odoo',
        className: 'max-h-7 w-auto object-contain',
        fallbackLabel: 'Odoo',
      },
    ],
    title: 'FENIX ERP Odoo',
    desc: 'Sincroniza tus ventas, inventario y facturación con FENIX ERP y Odoo',
  },
  {
    slug: 'whatsapp',
    badgeContainerClass:
      'bg-white px-3.5 h-12 rounded-full shadow-sm inline-flex items-center justify-center gap-2.5 w-fit',
    logos: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
        alt: 'WhatsApp',
        className: 'h-7 w-7 object-contain',
        fallbackLabel: 'WhatsApp',
      },
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/WhatsApp_Business_icon.png',
        alt: 'WhatsApp Business',
        className: 'h-7 w-7 object-contain',
        fallbackLabel: 'WhatsApp Business',
      },
    ],
    title: 'WhatsApp',
    desc: 'Envía comprobantes y recibe pedidos de tus clientes',
  },
  {
    slug: 'wallet',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Wallet_Icon.svg',
        alt: 'Logo oficial de Apple Wallet',
        className: 'h-7 w-auto object-contain',
        fallbackLabel: 'Apple Wallet',
      },
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google_Wallet_icon.svg',
        alt: 'Logo oficial de Google Wallet',
        className: 'h-6 w-auto object-contain',
        fallbackLabel: 'Google Wallet',
      },
    ],
    title: 'Apple y Google Wallet',
    desc: 'Tarjetas de fidelización en el celular',
  },
  {
    slug: 'google-play',
    logos: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Google_Play_2022_icon.svg',
        alt: 'Logo oficial de Google Play',
        className: 'h-7 w-7 object-contain',
        fallbackLabel: 'Google Play',
      },
    ],
    title: 'Google Play',
    desc: 'App oficial para celulares y tablets Android',
  },
  {
    slug: 'app-store',
    logos: [
      {
        src: 'https://cdn.simpleicons.org/appstore/0D96F6',
        alt: 'Logo oficial de App Store',
        className: 'h-7 w-7 object-contain',
        fallbackLabel: 'App Store',
      },
    ],
    title: 'App Store',
    desc: 'Gestiona tu negocio desde iPhone y iPad',
  },
  {
    slug: 'hardware-pos',
    badgeContainerClass:
      'bg-white px-4 h-12 rounded-full shadow-sm inline-flex items-center justify-center w-fit',
    logos: [
      {
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlQ-2B8sOoDkThhVZGgQQXjii_VbBWFp3h9G2ebTAWmASRk-ze0X3_zBo&s=10',
        alt: 'iMin Mobile Pos',
        className: 'max-h-8 max-w-[130px] w-auto object-contain',
        fallbackLabel: 'iMin Mobile Pos',
      },
    ],
    title: 'Hardware Pos',
    desc: 'iMin, impresoras térmicas, lectores, cajón y balanza',
  },
  {
    slug: 'deuna',
    logos: [
      {
        src: 'https://www.deuna.ec/_astro/logo-deuna-new.NKgWk8TW.svg',
        alt: 'Logo oficial de Deuna, Banco Pichincha',
        className: 'h-6 w-auto max-w-[110px] object-contain',
        fallbackLabel: 'Deuna',
      },
    ],
    title: 'Deuna, Banco Pichincha',
    desc: 'Cobra con Deuna directo desde tu caja',
  },
  {
    slug: 'datafast',
    badgeContainerClass:
      'bg-white px-4 h-12 rounded-full shadow-sm inline-flex items-center justify-center w-fit',
    logos: [
      {
        src: 'https://www.datafast.com.ec/images/logo.png',
        alt: 'Datafast',
        className: 'max-h-7 w-auto object-contain',
        imgFilter:
          'brightness(0) saturate(100%) invert(32%) sepia(89%) saturate(1352%) hue-rotate(128deg) brightness(92%) contrast(101%)',
        fallbackLabel: 'Datafast',
        fallbackClassName:
          'font-label text-sm font-bold text-[#008542] tracking-tight whitespace-nowrap',
      },
    ],
    title: 'Datafast',
    desc: 'Acepta pagos con tarjetas de crédito y débito directo desde tu punto de venta',
  },
  {
    slug: 'paymentez',
    badgeContainerClass:
      'bg-white px-4 h-12 rounded-full shadow-sm inline-flex items-center justify-center w-fit',
    logos: [
      {
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3YjZwc2lWpHxzi9dDPkgIh_Sce9mtnX4a2znOjnD2hQ&s=10',
        alt: 'Paymentez',
        className: 'max-h-8 max-w-[140px] w-auto object-contain',
        fallbackLabel: 'Paymentez',
      },
    ],
    title: 'Paymentez',
    desc: 'Procesa pagos en línea y cobros con tarjeta de forma segura en Ecuador',
  },
  {
    slug: 'payphone',
    badgeContainerClass:
      'bg-[#FE541D] px-4 h-12 rounded-full shadow-sm inline-flex items-center justify-center gap-2 w-fit',
    logos: [
      {
        src: 'https://cdn.prod.website-files.com/68013add215ea6b316cbe481/68487a4f8d35fc4edbd61921_LogoPayphoneWhite.png',
        alt: 'Payphone',
        className: 'h-6 w-auto max-w-[125px] object-contain',
        fallbackLabel: 'Payphone',
        fallbackClassName: 'font-label text-sm font-bold text-white tracking-tight whitespace-nowrap',
      },
    ],
    title: 'Payphone',
    desc: 'Cobra con tarjeta desde el celular, links de pago y códigos QR',
  },
];

export const PLAN_OPTIONS: string[] = [
  'Asesoría general',
  'Facturación',
  'Restaurante',
  'Vendor',
  'Contable',
  'App',
  'Delivery',
  'Fidelización',
  'Reseller',
];
