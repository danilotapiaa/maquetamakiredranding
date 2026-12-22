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
  chip2Label: string;
  chip2Val: string;
}

export interface ClientLogo {
  name: string;
  dotColorClass: string;
}

export interface IndustryVertical {
  label: string;
  variant: 'mint' | 'neutral';
}

export type ServiceTabKey = 'pos' | 'vendor' | 'contable' | 'app' | 'delivery' | 'reseller';

export interface ServiceItem {
  key: ServiceTabKey;
  tabLabel: string;
  badge: string;
  dotClass: string;
  accentHex?: string;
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

export interface IntegrationItem {
  icon: string;
  title: string;
  desc: string;
}

export const IMAGES = {
  heroMerchantPos: 'assets/aistudio/hero-pos-sri.jpg',
  heroRestaurants: 'assets/aistudio/hero-restaurantes.jpg',
  heroEcosystemIso: 'assets/aistudio/hero-omnicanal.jpg',
  heroFenixCloud: 'assets/aistudio/hero-fenix-cloud.jpg',
  promoHardwareMerchant: 'assets/aistudio/promo-kit-hardware.jpg',
  aboutIsometricHub: 'assets/aistudio/nosotros-ecosistema.jpg',
  promoWorkshopMerchant: 'assets/aistudio/promo-taller-virtual.jpg',
};

export const FALLBACK_IMAGES = {
  heroMerchantPos:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85',
  heroRestaurants:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85',
  heroEcosystemIso:
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=85',
  heroFenixCloud:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85',
  promoHardwareMerchant:
    'https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1200&q=85',
  promoWorkshopMerchant:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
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
    alt: 'Comerciante facturando y controlando su inventario con Maki POS desde web y celular',
    chip1Icon: 'receipt_long',
    chip1Label: 'FACTURACIÓN',
    chip1Val: 'Desde $4,99 al año',
    chip2Label: 'SIN INTERNET',
    chip2Val: 'Sigues facturando',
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
    imgPositionClass: 'object-[50%_25%]',
    alt: 'Mapa de mesas, comandas y monitor de cocina Maki Restaurante',
    chip1Icon: 'restaurant',
    chip1Label: 'MONITOR COCINA',
    chip1Val: 'En tiempo real',
    chip2Label: 'MAPA DE MESAS',
    chip2Val: 'Pedidos y cuentas',
  },
  {
    id: 2,
    tabCode: '03',
    tabTitle: 'POS, App y eCommerce',
    tabColorClass: 'text-lime-electric',
    eyebrow: 'ECOSISTEMA MAKI',
    title: 'POS, Contable, App y eCommerce conectados',
    subtitle:
      'Tu caja, tu tienda online y tu app de pedidos con tu marca trabajan con el mismo inventario, precios y reportes.',
    img: IMAGES.heroEcosystemIso,
    fallbackImg: FALLBACK_IMAGES.heroEcosystemIso,
    imgPositionClass: 'object-[50%_22%]',
    alt: 'Ecosistema Maki conectando caja POS, contabilidad, tienda online y app de pedidos',
    chip1Icon: 'cloud_done',
    chip1Label: 'EN LA NUBE',
    chip1Val: 'Web, iOS y Android',
    chip2Label: 'CANALES',
    chip2Val: 'Caja + Tienda + App',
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
    imgPositionClass: 'object-[50%_20%]',
    alt: 'Integración de Maki con FENIX para conectar ventas móviles y contabilidad en Ecuador y Perú',
    chip1Icon: 'hub',
    chip1Label: 'INTEGRACIÓN',
    chip1Val: 'Ventas + contabilidad',
    chip2Label: 'COBERTURA REGIONAL',
    chip2Val: 'Ecuador y Perú',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'GAIA', dotColorClass: 'bg-forest-deep' },
  { name: 'El Vaquero', dotColorClass: 'bg-emerald-brand' },
  { name: 'Altura', dotColorClass: 'bg-vertical-ecommerce' },
  { name: 'El Verde', dotColorClass: 'bg-lime-electric' },
  { name: 'Las Hamburguesas del Rusty', dotColorClass: 'bg-coral-accent' },
  { name: 'Orangine', dotColorClass: 'bg-vertical-delivery' },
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
    tabLabel: 'POS',
    badge: 'MAKI POS',
    dotClass: 'bg-vertical-pos',
    icon: 'point_of_sale',
    title: 'Punto de venta y facturación electrónica ilimitada',
    desc: 'Vende desde computadora, tablet o celular. Emite facturas y notas de crédito ilimitadas, con o sin internet, y envíalas por WhatsApp o correo.',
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
  },
  {
    key: 'vendor',
    tabLabel: 'Vendor',
    badge: 'MAKI VENDOR',
    dotClass: 'bg-vertical-vendor',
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
  },
  {
    key: 'contable',
    tabLabel: 'Contable',
    badge: 'MAKI CONTABLE',
    dotClass: 'bg-emerald-brand',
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
  },
  {
    key: 'app',
    tabLabel: 'App',
    badge: 'MAKI APP',
    dotClass: 'bg-vertical-ecommerce',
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
  },
  {
    key: 'delivery',
    tabLabel: 'Delivery',
    badge: 'MAKI DELIVERY',
    dotClass: 'bg-vertical-delivery',
    accentHex: '#FFE54A',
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
  },
  {
    key: 'reseller',
    tabLabel: 'Reseller',
    badge: 'PROGRAMA RESELLER',
    dotClass: 'bg-vertical-seller',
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

export const INTEGRATIONS: IntegrationItem[] = [
  {
    icon: 'account_balance',
    title: 'SRI Ecuador',
    desc: 'Facturación electrónica e importación de documentos',
  },
  {
    icon: 'qr_code_2',
    title: 'Deuna, Banco Pichincha',
    desc: 'Cobra con Deuna directo desde tu caja',
  },
  {
    icon: 'chat',
    title: 'WhatsApp',
    desc: 'Envía comprobantes y recibe pedidos de tus clientes',
  },
  {
    icon: 'hub',
    title: 'FENIX',
    desc: 'Integra tus ventas Maki con tu contabilidad',
  },
  {
    icon: 'print',
    title: 'Hardware POS',
    desc: 'iMin, impresoras térmicas, lectores, cajón y balanza',
  },
  {
    icon: 'wallet',
    title: 'Apple y Google Wallet',
    desc: 'Tarjetas de fidelización en el celular',
  },
  {
    icon: 'android',
    title: 'Google Play',
    desc: 'App oficial para celulares y tablets Android',
  },
  {
    icon: 'phone_iphone',
    title: 'App Store',
    desc: 'Gestiona tu negocio desde iPhone y iPad',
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
