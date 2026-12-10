export type PageView = 'inicio' | 'servicios' | 'planes';

export interface ServiceSubItem {
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  rate: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  items: ServiceSubItem[];
}

export interface PlanItem {
  id: string;
  tierLabel: string;
  name: string;
  targetAudience: string;
  hours: string;
  hoursCount: number;
  price: string;
  description: string;
  featured?: boolean;
  bonus?: string;
  features: string[];
  whatsappText: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  brandName: 'Soledad Asistente Virtual',
  email: 'soledadcaferatta.av@gmail.com',
  phoneDisplay: '+54 9 261 270-6520',
  phoneRaw: '5492612706520',
  hours: 'Lun - Vie · 10:00 a 19:00',
  address: {
    street: 'Av. San Martín 973',
    postalCode: 'M5500EOK',
    city: 'Mendoza',
    region: 'Mendoza',
    country: 'Argentina',
    note: 'Solo para reuniones presenciales con cita previa. El servicio se brinda 100% online.',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+San+Mart%C3%ADn+973%2C+M5500EOK+Mendoza%2C+Argentina',
  instagramUrl: 'https://instagram.com/soledadcaferatta.av',
  linkedinUrl: 'https://www.linkedin.com/in/soledad-asistente-virtual-5317a73a9',
  whatsappDefaultUrl:
    'https://wa.me/5492612706520?text=Hola%20Soledad%2C%20quisiera%20consultar%20por%20tus%20servicios',
  whatsappPricingUrl:
    'https://wa.me/5492612706520?text=Hola%20Soledad%2C%20quisiera%20recibir%20la%20lista%20actualizada%20de%20precios',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_workspace_editorial_1796626382245.jpg',
  adminDesk: '/src/assets/images/service_admin_desk_1796626383112.jpg',
  socialStudio: '/src/assets/images/service_social_studio_1796626383212.jpg',
  marketingAtelier: '/src/assets/images/service_marketing_atelier_1796626384076.jpg',
  commerceLogistics: '/src/assets/images/service_commerce_logistics_1796628014515.jpg',
  calmDetail: '/src/assets/images/about_calm_detail_1796626384592.jpg',
};

export const HERO_METRICS = [
  { label: 'Tiempo de respuesta', value: '< 24 hs', detail: 'Atención prioritaria y ágil' },
  { label: 'Lista de precios', value: 'Por WhatsApp', detail: 'Valores actualizados al día' },
  { label: 'Acuerdo NDA', value: 'Confidencial', detail: 'Resguardo estricto de datos' },
  { label: 'Flujo de entrega', value: 'Cero pendientes', detail: 'Orden metodológico diario' },
];

export const PILLARS: PillarItem[] = [
  {
    index: '01.',
    title: 'Flexibilidad sin ataduras',
    description:
      'Trabajas con horas a demanda o paquetes mensuales adaptables. No requieres contratos rígidos de largo plazo ni pasivos laborales; activas el soporte según la estacionalidad de tu negocio.',
  },
  {
    index: '02.',
    title: 'Reporte detallado de horas',
    description:
      'Transparencia minuto a minuto. Cada tarea completada queda asentada con registro cronometrado y descripción de entregable, para que siempre sepas en qué se invierte tu presupuesto.',
  },
  {
    index: '03.',
    title: 'Confidencialidad desde el día uno',
    description:
      'Firma previa de Acuerdo de No Divulgación (NDA) y manejo seguro de credenciales mediante gestores cifrados, salvaguardando accesos bancarios, bases de clientes y correspondencia sensible.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'administrativo',
    index: '01.',
    eyebrow: 'Operativo diario',
    title: 'Soporte Administrativo y Organización',
    rate: 'Lista de precios por WhatsApp',
    summary:
      'Optimización minuciosa de tu flujo de trabajo diario. Ideal para dueños de negocios y profesionales que necesitan ordenar carpetas, despejar su casilla de correo y tener su agenda bajo control.',
    image: IMAGES.adminDesk,
    imageAlt: 'Escritorio ejecutivo ordenado con carpetas de archivo en lino, cuaderno y lapicera sobre piedra travertino',
    highlights: [
      'Clasificación de correos y filtros inteligentes',
      'Facturación, emisión y control de cobros',
      'Citas médicas, reservas y viajes corporativos',
      'Gestión estructurada de archivos en la nube',
    ],
    items: [
      {
        title: 'Gestión de Correo (Inbox Zero)',
        description:
          'Limpieza, categorización por etiquetas prioritarias y redacción de respuestas atentas y cordiales a consultas recurrentes.',
      },
      {
        title: 'Manejo de Agenda y Calendario',
        description:
          'Coordinación de reuniones con clientes o colaboradores, fijación de descansos y recordatorios automáticos sin superposiciones.',
      },
      {
        title: 'Digitalización y Documentos',
        description:
          'Maquetación impecable en Word, Excel, PowerPoint y Google Docs o Sheets: presupuestos, informes limpios y presentaciones ejecutivas.',
      },
      {
        title: 'Archivos en la Nube y Proveedores',
        description:
          'Estructuración limpia en Google Drive o Dropbox, pedidos de cotizaciones, seguimiento de envíos y control de facturas entrantes.',
      },
    ],
  },
  {
    id: 'redes-atencion',
    index: '02.',
    eyebrow: 'Redes y atención',
    title: 'Redes Sociales y Atención al Cliente',
    rate: 'Lista de precios por WhatsApp',
    summary:
      'Tus canales siempre activos y atendidos con calidez y rapidez. Mantenemos a tu comunidad informada y cuidada, proyectando una imagen profesional y cercana sin consumir tus tardes.',
    image: IMAGES.socialStudio,
    imageAlt: 'Estudio luminoso con florero cerámico con ramas de eucalipto, textil de lino y cuaderno sobre escritorio de roble',
    highlights: [
      'Respuesta ágil en menos de 15 minutos en WhatsApp',
      'Diseño y programación mensual de publicaciones',
      'Seguimiento activo a presupuestos y consultas',
      'Moderación cordial de comentarios e interacciones',
    ],
    items: [
      {
        title: 'Atención Multicanal Cálida',
        description:
          'Respuesta inmediata y atenta por WhatsApp Business, correo electrónico y mensajes directos, resolviendo dudas frecuentes con tono empático.',
      },
      {
        title: 'Programación de Contenidos',
        description:
          'Calendarización estratégica y subida programada de publicaciones en Instagram, LinkedIn y Facebook en horarios óptimos.',
      },
      {
        title: 'Moderación y Monitoreo',
        description:
          'Seguimiento continuo de comentarios e interacciones para cuidar la reputación de tu marca y filtrar spam de manera constante.',
      },
      {
        title: 'Edición Básica y Métricas',
        description:
          'Ajustes visuales de piezas en Canva, actualización de biografías y entrega de resúmenes de rendimiento mensual legibles.',
      },
    ],
  },
  {
    id: 'marketing-comercial',
    index: '03.',
    eyebrow: 'Marketing digital',
    title: 'Marketing Digital y E-commerce',
    rate: 'Lista de precios por WhatsApp',
    summary:
      'Alineación de tus herramientas de venta y presencia digital para potenciar la captación y fidelización de clientes. Soporte confiable para tu tienda online y campañas promocionales.',
    image: IMAGES.marketingAtelier,
    imageAlt: 'Mesa de trabajo arquitectónica con papel artesanal, jarra de cristal y sombras botánicas suaves en pared clara',
    highlights: [
      'Configuración de campañas básicas en Meta Ads',
      'Carga de productos y actualización de tienda online',
      'Atención posventa y seguimiento de valoraciones',
      'Soporte operativo en lanzamientos y promociones',
    ],
    items: [
      {
        title: 'Publicidad Básica en Redes',
        description:
          'Configuración de campañas en Meta Ads, definición de públicos segmentados y supervisión periódica del presupuesto publicitario.',
      },
      {
        title: 'Soporte en E-commerce y Web',
        description:
          'Carga y actualización de productos, descripciones claras, reemplazo de banners de temporada y control de inventario.',
      },
      {
        title: 'Atención Posventa y Fidelización',
        description:
          'Gestión de consultas posteriores a la compra, cambios o reembolsos cordiales y seguimiento para propiciar valoraciones positivas.',
      },
      {
        title: 'Promociones y Lanzamientos',
        description:
          'Preparación de piezas esenciales, cupones promocionales y soporte operativo durante fechas comerciales especiales.',
      },
    ],
  },
  {
    id: 'comercial-logistica',
    index: '04.',
    eyebrow: 'Comercial y logística',
    title: 'Soporte Comercial, Finanzas y Logística',
    rate: 'Lista de precios por WhatsApp',
    summary:
      'Pensado para comercios y tiendas online de Mendoza y todo el país. Ordenamos tu operación comercial de punta a punta: desde cuentas corrientes y proveedores hasta la coordinación diaria con transportes y despachos.',
    image: IMAGES.commerceLogistics,
    imageAlt: 'Mesa de trabajo con libro de cuentas en lino, lapicera dorada y paquete embalado con hilo natural bajo luz de mañana',
    highlights: [
      'Seguimiento de cuentas corrientes y conciliación de cobros',
      'Relación con proveedores, cotizaciones y órdenes de compra',
      'Contacto con transportes, despacho y retiro de mercadería',
      'Control de envíos, guías de seguimiento y entregas',
    ],
    items: [
      {
        title: 'Cuentas Corrientes y Finanzas',
        description:
          'Más allá de la facturación: seguimiento ordenado de saldos de clientes, vencimientos, conciliación de transferencias y flujo de cobranzas.',
      },
      {
        title: 'Gestión de Proveedores y Compras',
        description:
          'Solicitud de listas de precios, comparación de presupuestos, emisión de órdenes de compra y control puntual de pagos a proveedores.',
      },
      {
        title: 'Contacto con Transportes y Despacho',
        description:
          'Coordinación directa con expresos, correos y mensajerías en Mendoza para programar retiros, preparar rótulos y asegurar despachos a término.',
      },
      {
        title: 'Control y Trazabilidad de Envíos',
        description:
          'Seguimiento activo de guías de envío, comunicación oportuna al comprador y gestión de incidencias o reprogramaciones de entrega.',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Diagnóstico breve',
    description:
      'Coordinamos una llamada de 15 minutos o una conversación por WhatsApp para mapear tus cuellos de botella y prioridades operativas más urgentes.',
  },
  {
    index: '02.',
    title: 'Plan y canales',
    description:
      'Definimos el paquete de horas mensuales o modalidad adecuada, estableciendo canales de comunicación oficiales (Slack, WhatsApp, Correo o Trello).',
  },
  {
    index: '03.',
    title: 'Comienzo con reportes',
    description:
      'Iniciamos las tareas de inmediato. Recibes registros de tiempo transparentes y reportes de progreso semanales para monitorear cada logro con calma.',
  },
];

export const PLANS: PlanItem[] = [
  {
    id: 'esencia',
    tierLabel: 'Soporte inicial',
    name: 'Plan Esencia',
    targetAudience: 'Ideal para Profesionales Independientes',
    hours: '10 horas / mes',
    hoursCount: 10,
    price: 'Consultar por WhatsApp',
    description:
      'Ideal para profesionales independientes y emprendedores que necesitan asistencia puntual y soporte administrativo clave.',
    features: [
      'Reunión mensual de sincronización (30 min)',
      'Tiempo de respuesta garantizado: 24 a 48 hs',
      'Hasta 3 servicios básicos de soporte administrativo',
      'Gestión de correo, agenda y organización de documentos',
      'Reporte mensual de horas dedicadas',
    ],
    whatsappText:
      'Hola Soledad, quisiera consultar por el Plan Esencia (10h/mes) de Asistencia Virtual.',
  },
  {
    id: 'equilibrio',
    tierLabel: 'Opción más elegida',
    name: 'Plan Equilibrio',
    targetAudience: 'Ideal para Emprendedores y Marcas en Crecimiento',
    hours: '20 horas / mes',
    hoursCount: 20,
    price: 'Consultar por WhatsApp',
    description:
      'Para negocios en crecimiento que buscan consistencia en su operativa diaria y comunicación fluida en redes.',
    featured: true,
    bonus: 'Incluye 2 diseños simples en Canva al mes sin cargo',
    features: [
      'Reuniones de seguimiento quincenales',
      'Tiempo de respuesta prioritario: 12 a 24 hs',
      '4 servicios ejecutivos + 3 servicios básicos por mes',
      'Soporte en redes sociales y atención al cliente',
      'Reporte mensual detallado de actividad',
    ],
    whatsappText:
      'Hola Soledad, quisiera consultar por el Plan Equilibrio (20h/mes) de Asistencia Virtual.',
  },
  {
    id: 'plenitud',
    tierLabel: 'Soporte integral',
    name: 'Plan Plenitud',
    targetAudience: 'Ideal para Pymes y Equipos Comerciales',
    hours: '30 horas / mes',
    hoursCount: 30,
    price: 'Consultar por WhatsApp',
    description:
      'Para negocios consolidados o directivos que requieren máxima disponibilidad y delegación constante.',
    features: [
      'Reunión semanal estratégica de planificación',
      'Tiempo de respuesta ágil: menos de 12 hs',
      '5 servicios empresariales + 4 ejecutivos + 3 básicos',
      'Soporte prioritario por WhatsApp y correo',
      'Gestión completa de redes, clientes y marketing',
      'Reporte semanal de métricas y tareas concluidas',
    ],
    whatsappText:
      'Hola Soledad, quisiera consultar por el Plan Plenitud (30h/mes) de Asistencia Virtual.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'unused-hours',
    question: '¿Qué pasa si no utilizo todas las horas del mes?',
    answer:
      'Los paquetes mensuales están dimensionados para reservar una franja exclusiva de disponibilidad dentro de mi semana laboral. En caso de saldos de horas menores, conversamos previamente para reprogramar o acumular un remanente razonable para el ciclo siguiente según mutuo acuerdo.',
  },
  {
    id: 'daily-communication',
    question: '¿Cómo nos comunicamos en el día a día?',
    answer:
      'Nos adaptamos a tu canal predilecto: WhatsApp para avisos puntuales y urgentes, Slack para colaboración en equipo, y correo electrónico o Trello para seguimiento formal de entregables.',
  },
  {
    id: 'payment-method',
    question: '¿Cómo se realiza el pago del servicio?',
    answer:
      'Los pagos se realizan del 1 al 5 de cada mes por transferencia bancaria directa (en pesos argentinos) o a través de plataformas digitales con emisión de factura correspondiente.',
  },
];
