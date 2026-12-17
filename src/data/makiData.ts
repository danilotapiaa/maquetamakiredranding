export interface HeroSlide {
  id: number;
  tabCode: string;
  tabTitle: string;
  tabColorClass: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  img: string;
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

export type ServiceTabKey = 'pos' | 'vendor' | 'contable' | 'app' | 'reseller';

export interface ServiceItem {
  key: ServiceTabKey;
  tabLabel: string;
  badge: string;
  dotClass: string;
  icon: string;
  title: string;
  desc: string;
  features: [
    { title: string; desc: string },
    { title: string; desc: string },
    { title: string; desc: string },
  ];
  subCards: [
    { icon: string; title: string; desc: string },
    { icon: string; title: string; desc: string },
  ];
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
  date: string;
  time: string;
  badge: string;
}

export interface IntegrationItem {
  icon: string;
  title: string;
  desc: string;
}

export const IMAGES = {
  heroMerchantPos:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqwW44YIPta86txzw75gIsv-enxgOnIvfnijoUBeX1O1BeHK7fyFaDqYgfod8qNv0Kdjj-o9O6XMrY7p53mqNmAbvumZLFNhPm2uve0yqequofdHx1DZjh54KRgWX_mP_co_OxhCie13J37RcG8hWYe-WDRTCUGW80B_BdSwm7TI-DhXROMgEY6ltoEz8suxFO5xyhGqRaRfGWhxHM61sxYl5FkfYsCZEZ5f1nDA2m7uFs9eoQ8oZLMZdg',
  promoWorkshopMerchant:
    'https://lh3.googleusercontent.com/aida/ALJJyrBHx7jbVeFAnzgXo0wvslLltrLHb78WrAh1VeJVxMHOLmmo333rQCzmq2VyuyGJ4_tKn6g8sy9X_YvbXcRVFJNRMprjEZ1sQBt-ZaK8KNsDTeV6sFW7jPX5VnuagSt3xlJockq_J830fEmEb4R8uLKNpkU1E24BbwECaaToH69JMAvmN_HZlJHaq1lXupIyC7V3hooIFc7rCNQ2sZWpDkXEbBmaJVLtMgQpIgM5rLJBSNkO910MxxECEwUTaA0oCsoG',
  heroEcosystemIso:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqOga4pdcmndxzjifKfTiwk0JN2bkY9LpvXa6aHDB16C4ZnIbVlYNWWT4i9QK5_2G0AAcqMDP6LfThp1cY-GmJhKu1451pFqJP0DeSFthEcdAd_fiFHfZjiIndHzzbvvH1HN6qS8mNV7RqdHse92Pnvltu-4JNbEs4rGgz1kRbc2KtGU1S6BWsKbUDTokLBGt3gFuzKTyowA_MmG5YnGxxBCU1Olb7eYBtCwuyS7t5jeYGcghnY1vghXudBw',
  promoHardwareMerchant:
    'https://lh3.googleusercontent.com/aida/ALJJyrAFC0chc4yivjnZonC3y12GXASJ0qeiFnb7VwjUD8HERtfN3q4X4uw24Hj1ez04zgZ8eKyfF0Z18KLp_iPBpmNFdGnLm8WVbp897OBrHJ3vdwcnE83Lzu4b1-q-MVtdSdwKg9rTkARMALqowUhcJL5qpsNoAbcr7prhbx4QUYVKjdkh3w45X9OOtRz4aPWl7I6z7Oeo7SOVbeGE5cRAT2VAEdaaZawaR6V45Eo9mQOTRPXQ1JbElMT-x26_10C7N3yu',
  aboutIsometricHub:
    'https://lh3.googleusercontent.com/aida/ALJJyrBamWcF_nH7zmd62QIQz9JnFYvgYxvxnCXGEcrUZn9N7xTYRdURXsEGPIpgu5QOyRvkH7L3Dot7P_Pfw3Mukzw9DUwtzMMqE-h_SwQR3zg-GKT04fpIaIjioa9fnNzhOT6qRuhwvg_QqL0xRguP251z3uFnj0XFclAGTZPgg_3FUiUHEy00HTepoEnykKP6W9J8Hr25quJb6GWPdFot5FIpYNKKW2m-WqelLSqBwu8XgXGegqjwsLy1IVQaLw',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    tabCode: '01 · POS & SRI',
    tabTitle: 'Facturación en segundos',
    tabColorClass: 'text-lime-electric',
    eyebrow: 'FACTURACIÓN ELECTRÓNICA SRI',
    title: 'Control total de tu negocio en segundos',
    subtitle:
      'Cobra más rápido, emite facturas electrónicas autorizadas por el SRI y controla inventarios en tiempo real desde la nube.',
    img: IMAGES.heroMerchantPos,
    imgPositionClass: 'object-[50%_14%]',
    alt: 'Comerciante latinoamericano operando punto de venta Maki POS',
    chip1Icon: 'receipt_long',
    chip1Label: 'SRI AUTORIZADO',
    chip1Val: '0.8 seg / factura',
    chip2Label: 'VENTAS DEL DÍA',
    chip2Val: '+34% conversión',
  },
  {
    id: 1,
    tabCode: '02 · Restaurantes',
    tabTitle: 'Comandas y mesas sin fricción',
    tabColorClass: 'text-vertical-vendor',
    eyebrow: 'MAKI RESTAURANTES & VENDOR',
    title: 'Comandas, mesas y entregas sin fricción',
    subtitle:
      'Agiliza el servicio en salón, divide cuentas al instante y sincroniza pedidos en ruta con tu cocina y bodega central.',
    img: IMAGES.promoWorkshopMerchant,
    imgPositionClass: 'object-[50%_18%]',
    alt: 'Gestión de restaurantes y entregas con Maki POS',
    chip1Icon: 'restaurant',
    chip1Label: 'COCINA EN VIVO',
    chip1Val: 'Comandas digitales',
    chip2Label: 'ROTACIÓN DE MESAS',
    chip2Val: '2x más rápida',
  },
  {
    id: 2,
    tabCode: '03 · Omnicanal',
    tabTitle: 'POS, App y E-commerce',
    tabColorClass: 'text-lime-electric',
    eyebrow: 'ECOSISTEMA OMNICANAL',
    title: 'POS, Contabilidad, App y E-commerce unidos',
    subtitle:
      'Tu tienda física y tu catálogo digital comparten el mismo inventario, precios y reportes financieros en la nube.',
    img: IMAGES.heroEcosystemIso,
    imgPositionClass: 'object-center',
    alt: 'Ecosistema omnicanal Maki POS conectado a tienda online y aplicación móvil',
    chip1Icon: 'sync',
    chip1Label: 'SINCRONIZACIÓN',
    chip1Val: 'Nube en tiempo real',
    chip2Label: 'CANALES ACTIVOS',
    chip2Val: 'Tienda + Web + App',
  },
  {
    id: 3,
    tabCode: '04 · FENIX Corp',
    tabTitle: '+28 años de respaldo',
    tabColorClass: 'text-vertical-delivery',
    eyebrow: 'RESPALDO FENIX CORP (DESDE 1997)',
    title: 'Escala con ingeniería probada por 28 años',
    subtitle:
      'Más de 4,500 empresas en Ecuador y Perú confían su operación diaria a la solidez corporativa de FENIX Corp.',
    img: IMAGES.promoHardwareMerchant,
    imgPositionClass: 'object-[50%_15%]',
    alt: 'Comerciante con equipo de punto de venta respaldado por FENIX Corp',
    chip1Icon: 'verified_user',
    chip1Label: 'DISPONIBILIDAD',
    chip1Val: '99.9% garantizada',
    chip2Label: 'COBERTURA REGIONAL',
    chip2Val: 'Ecuador y Perú',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'FENIX Corp', dotColorClass: 'bg-forest-deep' },
  { name: 'Café Andino', dotColorClass: 'bg-emerald-brand' },
  { name: 'FarmaVida', dotColorClass: 'bg-vertical-ecommerce' },
  { name: 'Mercado Express', dotColorClass: 'bg-coral-accent' },
  { name: 'DistriNorte', dotColorClass: 'bg-vertical-vendor' },
  { name: 'Feedback', dotColorClass: 'bg-vertical-seller' },
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  { label: 'Restaurantes', variant: 'mint' },
  { label: 'Retail y Moda', variant: 'neutral' },
  { label: 'Farmacias', variant: 'mint' },
  { label: 'Minimarkets', variant: 'neutral' },
  { label: 'Ferreterías', variant: 'mint' },
  { label: 'Distribuidoras', variant: 'neutral' },
  { label: 'Cafeterías', variant: 'mint' },
  { label: 'Servicios Profesionales', variant: 'neutral' },
];

export const SERVICES: ServiceItem[] = [
  {
    key: 'pos',
    tabLabel: 'POS',
    badge: 'MAKI POS',
    dotClass: 'bg-vertical-pos',
    icon: 'point_of_sale',
    title: 'Punto de venta ágil con facturación SRI instantánea',
    desc: 'Opera en caja desde computadora, tablet o celular. Emite facturas, notas de crédito y retenciones sin demoras, incluso si tu conexión es intermitente.',
    features: [
      { title: 'Caja ultrarrápida', desc: 'Cobros mixtos y QR' },
      { title: 'Stock en vivo', desc: 'Alertas de reposición' },
      { title: 'Multisucursal', desc: 'Cierres centralizados' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Reportes gerenciales',
        desc: 'Visualiza utilidad bruta, productos estrella y rendimiento por cajero en segundos.',
      },
      {
        icon: 'devices',
        title: 'Compatible con tu hardware',
        desc: 'Conecta impresoras térmicas de 58mm/80mm, gavetas de dinero y lectores de barras.',
      },
    ],
  },
  {
    key: 'vendor',
    tabLabel: 'Vendor',
    badge: 'MAKI VENDOR',
    dotClass: 'bg-vertical-vendor',
    icon: 'local_shipping',
    title: 'Fuerza de ventas en ruta y toma de pedidos móvil',
    desc: 'Empodera a tus vendedores externos con catálogo digital, listas de precios diferenciadas, cobranza en sitio y seguimiento GPS.',
    features: [
      { title: 'Pedidos offline', desc: 'Sincroniza al reconectar' },
      { title: 'Rutas con GPS', desc: 'Control de visitas' },
      { title: 'Despacho directo', desc: 'Bodega conectada' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Cartera al día',
        desc: 'Consulta saldos vencidos, límites de crédito y registra abonos al instante.',
      },
      {
        icon: 'devices',
        title: 'Catálogo visual',
        desc: 'Muestra promociones, combos y stock disponible frente al cliente.',
      },
    ],
  },
  {
    key: 'contable',
    tabLabel: 'Contable',
    badge: 'MAKI CONTABLE',
    dotClass: 'bg-vertical-delivery',
    icon: 'account_balance_wallet',
    title: 'Contabilidad automatizada y anexos tributarios al día',
    desc: 'Cada venta, compra o retención genera su asiento contable automáticamente para mantener tus estados financieros listos.',
    features: [
      { title: 'Anexos ATS', desc: 'Listos para el SRI' },
      { title: 'Bancos y caja', desc: 'Conciliación ágil' },
      { title: 'Balance en vivo', desc: 'Estado de resultados' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Cero digitación doble',
        desc: 'Olvídate de pasar facturas a hojas de cálculo al final del mes.',
      },
      {
        icon: 'devices',
        title: 'Acceso para tu contador',
        desc: 'Roles y permisos seguros para tu equipo contable externo o interno.',
      },
    ],
  },
  {
    key: 'app',
    tabLabel: 'App',
    badge: 'MAKI APP & E-COMMERCE',
    dotClass: 'bg-vertical-ecommerce',
    icon: 'smartphone',
    title: 'Tu tienda online y app móvil conectadas a tu inventario',
    desc: 'Vende 24/7 por internet y WhatsApp sin descuadrar tu stock físico. Recibe pedidos directamente en tu caja Maki.',
    features: [
      { title: 'Tienda en minutos', desc: 'Dominio y catálogo propio' },
      { title: 'Pedidos WhatsApp', desc: 'Flujo automatizado' },
      { title: 'iOS y Android', desc: 'Control desde el móvil' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Stock unificado',
        desc: 'Si vendes en tienda física, se descuenta automáticamente de tu catálogo web.',
      },
      {
        icon: 'devices',
        title: 'Pagos digitales',
        desc: 'Acepta tarjetas, transferencias y pago contra entrega.',
      },
    ],
  },
  {
    key: 'reseller',
    tabLabel: 'Reseller',
    badge: 'PROGRAMA RESELLER',
    dotClass: 'bg-vertical-seller',
    icon: 'handshake',
    title: 'Crece como distribuidor autorizado de Maki POS',
    desc: 'Genera ingresos recurrentes comercializando la plataforma líder de facturación y punto de venta en tu ciudad o gremio.',
    features: [
      { title: 'Comisiones atractivas', desc: 'Ingresos recurrentes' },
      { title: 'Capacitación continua', desc: 'Certificación oficial' },
      { title: 'Panel de aliados', desc: 'Gestión de clientes' },
    ],
    subCards: [
      {
        icon: 'analytics',
        title: 'Respaldo FENIX Corp',
        desc: 'Acompañamiento comercial y técnico para cerrar cuentas corporativas.',
      },
      {
        icon: 'devices',
        title: 'Material de marca',
        desc: 'Acceso a demos, presentaciones y kits comerciales listos para usar.',
      },
    ],
  },
];

export const FACTURACION_PLANS: FacturacionPlan[] = [
  {
    id: 'promo',
    name: 'Promo',
    subtitle: 'Para iniciar hoy',
    soloPrice: '$15.99',
    firmaPrice: '$36.99',
    features: ['50 comprobantes SRI', '1 usuario web y móvil', 'Catálogo básico'],
    preselectValue: 'Facturación — Plan Promo',
  },
  {
    id: 'smart',
    name: 'Smart',
    subtitle: 'Profesionales y servicios',
    soloPrice: '$35.99',
    firmaPrice: '$59.99',
    features: ['300 comprobantes SRI', '2 usuarios activos', 'Reportes de ventas'],
    preselectValue: 'Facturación — Plan Smart',
  },
  {
    id: 'platino',
    name: 'Platino',
    subtitle: 'Comercios en expansión',
    soloPrice: '$45.99',
    firmaPrice: '$66.99',
    features: ['1,000 comprobantes SRI', 'Control de inventario', 'Soporte prioritario'],
    popular: true,
    preselectValue: 'Facturación — Plan Platino',
  },
  {
    id: 'plus',
    name: 'Plus',
    subtitle: 'Alto volumen diario',
    soloPrice: '$65.99',
    firmaPrice: '$86.99',
    features: ['2,500 comprobantes SRI', 'Múltiples bodegas', 'Cuentas por cobrar'],
    preselectValue: 'Facturación — Plan Plus',
  },
  {
    id: 'ilimitado',
    name: 'Ilimitado',
    subtitle: 'Sin límite de emisión',
    soloPrice: '$89.99',
    firmaPrice: '$110.99',
    features: ['Comprobantes ilimitados', 'Usuarios y cajas libres', 'API e integraciones'],
    preselectValue: 'Facturación — Plan Ilimitado',
  },
];

export const RESTAURANTE_PLANS: TierPlan[] = [
  {
    id: 'rest-despegar',
    name: 'Despegar',
    subtitle: 'Cafeterías y food trucks',
    price: '$569.99',
    features: [
      'Gestión de hasta 15 mesas',
      'Comandas digitales a cocina',
      'Facturación SRI ilimitada',
    ],
    preselectValue: 'Restaurante — Plan Despegar ($569.99)',
  },
  {
    id: 'rest-emprendedor',
    name: 'Emprendedor',
    subtitle: 'Restaurantes y bares activos',
    price: '$769.99',
    features: [
      'Mesas y salones ilimitados',
      'División de cuentas y propinas',
      'Control de recetas e insumos',
    ],
    highlighted: true,
    badgeText: 'DESTACADO',
    preselectValue: 'Restaurante — Plan Emprendedor ($769.99)',
  },
  {
    id: 'rest-mega',
    name: 'Mega',
    subtitle: 'Cadenas y franquicias',
    price: '$1,069.99',
    features: [
      'Múltiples sucursales y cocinas',
      'Integración delivery y menú QR',
      'Contabilidad y costos avanzados',
    ],
    preselectValue: 'Restaurante — Plan Mega ($1,069.99)',
  },
];

export const VENDOR_PLANS: TierPlan[] = [
  {
    id: 'vendor-despegar',
    name: 'Despegar',
    subtitle: 'Equipos de venta en ruta',
    price: '$569.99',
    features: [
      'Hasta 3 vendedores móviles',
      'Toma de pedidos offline',
      'Catálogo con precios por cliente',
    ],
    preselectValue: 'Vendor — Plan Despegar ($569.99)',
  },
  {
    id: 'vendor-emprendedor',
    name: 'Emprendedor',
    subtitle: 'Distribuidoras en crecimiento',
    price: '$769.99',
    features: [
      'Hasta 10 vendedores con GPS',
      'Cobranza y recibos en sitio',
      'Rutas y metas por zona',
    ],
    highlighted: true,
    badgeText: 'DESTACADO',
    preselectValue: 'Vendor — Plan Emprendedor ($769.99)',
  },
  {
    id: 'vendor-mega',
    name: 'Mega',
    subtitle: 'Operación mayorista nacional',
    price: '$1,069.99',
    features: [
      'Fuerza de ventas ilimitada',
      'Despacho y logística integrada',
      'Sincronización con FENIX ERP',
    ],
    preselectValue: 'Vendor — Plan Mega ($1,069.99)',
  },
];

export const PROMO2_SLIDES: Promo2Slide[] = [
  {
    id: 0,
    tabLabel: 'Taller en Vivo',
    headline: 'Gestiona tu negocio sin complicaciones',
    body: 'Participa en nuestros talleres virtuales en vivo, descubre nuevas automatizaciones tributarias y optimiza tus márgenes con expertos de Maki.',
    eyebrow: 'TALLER VIRTUAL',
    cardTitle: 'Gestiona tu negocio sin complicaciones',
    date: 'TODOS LOS JUEVES',
    time: '17H00',
    badge: 'GRATUITO',
  },
  {
    id: 1,
    tabLabel: 'Migración SRI',
    headline: 'Migra tu facturación SRI sin detener tus ventas',
    body: 'Te acompañamos paso a paso en la transición desde tu sistema actual hacia Maki POS, importando clientes y productos en menos de 24 horas.',
    eyebrow: 'MIGRACIÓN ASISTIDA',
    cardTitle: 'Cambia de sistema sin perder historial',
    date: 'EN 24 HORAS',
    time: '100% NUBE',
    badge: 'INCLUIDO',
  },
  {
    id: 2,
    tabLabel: 'Aliados',
    headline: 'Conviértete en aliado comercial de Maki POS',
    body: 'Únete a nuestra red de distribuidores en Ecuador y Perú y ofrece una plataforma robusta respaldada por FENIX Corp.',
    eyebrow: 'PROGRAMA ALIADOS',
    cardTitle: 'Impulsa negocios en tu ciudad',
    date: 'ECUADOR & PERÚ',
    time: 'RESELLERS',
    badge: 'NUEVO',
  },
];

export const INTEGRATIONS: IntegrationItem[] = [
  {
    icon: 'account_balance',
    title: 'SRI Ecuador',
    desc: 'Emisión y autorización electrónica en tiempo real.',
  },
  {
    icon: 'shopping_bag',
    title: 'Shopify & WooCommerce',
    desc: 'Sincroniza catálogo, precios y pedidos online.',
  },
  {
    icon: 'chat',
    title: 'WhatsApp Business',
    desc: 'Envía comprobantes y recibe pedidos directos.',
  },
  {
    icon: 'hub',
    title: 'FENIX ERP',
    desc: 'Contabilidad corporativa y anexos automáticos.',
  },
  {
    icon: 'print',
    title: 'Hardware POS',
    desc: 'Impresoras térmicas, lectores QR, Bluetooth y RFID.',
  },
  {
    icon: 'credit_card',
    title: 'Bancos y Pagos',
    desc: 'Conciliación de tarjetas, transferencias y cobros.',
  },
  {
    icon: 'android',
    title: 'Google Play',
    desc: 'App oficial para Android smartphones y tablets.',
  },
  {
    icon: 'phone_iphone',
    title: 'App Store',
    desc: 'Gestión móvil nativa en iPhone y iPad.',
  },
];

export const PLAN_OPTIONS: string[] = [
  'Asesoría general Maki POS',
  'Kit Emprendedor + Software POS',
  'Facturación — Plan Promo',
  'Facturación — Plan Smart',
  'Facturación — Plan Platino',
  'Facturación — Plan Plus',
  'Facturación — Plan Ilimitado',
  'Restaurante — Plan Despegar ($569.99)',
  'Restaurante — Plan Emprendedor ($769.99)',
  'Restaurante — Plan Mega ($1,069.99)',
  'Vendor — Plan Despegar ($569.99)',
  'Vendor — Plan Emprendedor ($769.99)',
  'Vendor — Plan Mega ($1,069.99)',
];
