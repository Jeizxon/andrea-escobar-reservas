export type ServiceAreaId = 'unas' | 'cabello' | 'depilacion' | 'maquillaje';

export interface ServiceItem {
  id: string;
  areaId: ServiceAreaId;
  name: string;
  description: string;
  duration: string;
  priceRange: string;
  badge?: string;
}

export interface SpecialtyGroup {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export interface ServiceArea {
  id: ServiceAreaId;
  label: string;
  tagline: string;
  countLabel: string;
  groups: SpecialtyGroup[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  serviceName: string;
  areaId: ServiceAreaId;
  categoryLabel: string;
  duration: string;
  priceRange: string;
  image: string;
  aspect: 'portrait' | 'square';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  serviceLabel: string;
  areaLabel: string;
  visitNote: string;
}

export interface BookingContext {
  mode: 'single' | 'package';
  areaId?: ServiceAreaId;
  serviceName?: string;
  priceRange?: string;
  duration?: string;
  lookImage?: string;
}

export const BRAND_INFO = {
  fullName: 'Andrea Escobar — Arte y Cuidado',
  name: 'ANDREA ESCOBAR',
  tagline: 'ARTE Y CUIDADO',
  whatsappDisplay: '324 373 8872',
  whatsappUrl: 'https://wa.me/573243738872',
  instagramHandle: '@andreaescobarsalon',
  instagramUrl: 'https://instagram.com/andreaescobarsalon',
} as const;

export const MARQUEE_ITEMS = [
  'Especialistas en Belleza Integral',
  'Productos Profesionales',
  'Atención Personalizada',
  'Reserva en Línea 24/7',
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'unas',
    label: 'Uñas',
    tagline: 'Cuidado minucioso de cutícula, arquitectura natural y acabados de larga duración.',
    countLabel: '8 procedimientos',
    groups: [
      {
        title: 'Cuidado & Bienestar',
        subtitle: 'Preparación experta e hidratación profunda',
        services: [
          {
            id: 'unas-manicure',
            areaId: 'unas',
            name: 'Manicure Boutique & Ruso',
            description:
              'Limpieza precisa de cutícula, limado anatómico e hidratación con aceites botánicos para unas manos impecables.',
            duration: '45 min',
            priceRange: '$28 – $38',
          },
          {
            id: 'unas-pedicure',
            areaId: 'unas',
            name: 'Pedicure Clínico & Estético',
            description:
              'Cuidado completo de uñas y talones, exfoliación mineral suave y masaje relajante con acabado pulido.',
            duration: '55 min',
            priceRange: '$35 – $48',
          },
          {
            id: 'unas-spa',
            areaId: 'unas',
            name: 'Spa de Manos y Pies',
            description:
              'Ritual sensorial con sales botánicas, mascarilla nutritiva tibia y masaje descontracturante con manteca de karité.',
            duration: '75 min',
            priceRange: '$55 – $72',
            badge: 'Ritual',
          },
        ],
      },
      {
        title: 'Esmaltado, Extensiones & Arte',
        subtitle: 'Durabilidad impecable con estética editorial',
        services: [
          {
            id: 'unas-semipermanente',
            areaId: 'unas',
            name: 'Esmaltado Semipermanente',
            description:
              'Nivelación con base rubber protectora y color de alto brillo resistente hasta 21 días sin perder luminosidad.',
            duration: '60 min',
            priceRange: '$40 – $52',
            badge: 'Más solicitado',
          },
          {
            id: 'unas-acrilicas',
            areaId: 'unas',
            name: 'Uñas Acrílicas Esculpidas',
            description:
              'Estructura elegante y ultraresistente esculpida a medida según la forma natural de tus manos y estilo diario.',
            duration: '1h 50 min',
            priceRange: '$70 – $95',
          },
          {
            id: 'unas-poligel',
            areaId: 'unas',
            name: 'Polígel Ultra Natural',
            description:
              'Extensión o recubrimiento ligero y flexible con sensación liviana, ideal para alargar sin dañar la lámina natural.',
            duration: '1h 40 min',
            priceRange: '$68 – $90',
          },
          {
            id: 'unas-press-on',
            areaId: 'unas',
            name: 'Press-on a Medida',
            description:
              'Sistema de uñas personalizadas de aplicación ágil y acabado de salón, listas para eventos especiales o viajes.',
            duration: '50 min',
            priceRange: '$48 – $65',
          },
          {
            id: 'unas-nail-art',
            areaId: 'unas',
            name: 'Nail Art Minimalista & Personalizado',
            description:
              'Micro French, efecto glaseado, lámina de oro o trazos editoriales diseñados a mano alzada por nuestras especialistas.',
            duration: '+20 – 40 min',
            priceRange: 'Desde $15',
            badge: 'A medida',
          },
        ],
      },
    ],
  },
  {
    id: 'cabello',
    label: 'Cabello',
    tagline: 'Salud capilar, color dimensional y diseño que respeta el movimiento natural de tu melena.',
    countLabel: '5 especialidades',
    groups: [
      {
        title: 'Diseño & Colorimetría',
        subtitle: 'Diagnóstico de visagismo y fórmulas de bajo impacto',
        services: [
          {
            id: 'cabello-corte',
            areaId: 'cabello',
            name: 'Corte y Diseño con Visagismo',
            description:
              'Estudio de tus facciones y textura capilar, lavado relajante con masaje craneal y corte estructurado con acabado.',
            duration: '60 min',
            priceRange: '$45 – $65',
          },
          {
            id: 'cabello-balayage',
            areaId: 'cabello',
            name: 'Colorimetría y Balayage',
            description:
              'Iluminaciones a mano alzada, babylights o cobertura de canas con protectores de enlaces para un brillo espejo.',
            duration: '3h – 4h',
            priceRange: '$130 – $220',
            badge: 'Signature',
          },
        ],
      },
      {
        title: 'Alisados, Salud & Styling',
        subtitle: 'Fibra fuerte, sedosa y lista para cualquier ocasión',
        services: [
          {
            id: 'cabello-keratina',
            areaId: 'cabello',
            name: 'Alisados y Keratina Orgánica',
            description:
              'Control de frizz y suavidad prolongada con aminoácidos y queratina libre de formol que protege la elasticidad.',
            duration: '2h 30 min',
            priceRange: '$120 – $195',
            badge: 'Más solicitado',
          },
          {
            id: 'cabello-tratamientos',
            areaId: 'cabello',
            name: 'Tratamientos Capilares Intensivos',
            description:
              'Terapia personalizada de hidratación profunda, nutrición lipídica o reconstrucción molecular con vapor ozono.',
            duration: '50 min',
            priceRange: '$55 – $85',
          },
          {
            id: 'cabello-peinados',
            areaId: 'cabello',
            name: 'Cepillado y Peinados de Evento',
            description:
              'Brushing con volumen natural, ondas pulidas o recogidos editoriales para bodas, galas y celebraciones.',
            duration: '50 – 75 min',
            priceRange: '$40 – $85',
          },
        ],
      },
    ],
  },
  {
    id: 'depilacion',
    label: 'Depilación',
    tagline: 'Técnicas suaves respetuosas con la piel sensible y arquitectura precisa para tu mirada.',
    countLabel: '4 especialidades',
    groups: [
      {
        title: 'Depilación de Precisión',
        subtitle: 'Ceras botánicas hipoalergénicas y técnica con hilo',
        services: [
          {
            id: 'depilacion-cera',
            areaId: 'depilacion',
            name: 'Depilación Facial y Corporal con Cera',
            description:
              'Cera tibia botánica de baja temperatura con azuleno y manzanilla que calma la piel y minimiza el enrojecimiento.',
            duration: '20 – 60 min',
            priceRange: '$18 – $65',
          },
          {
            id: 'depilacion-hilo',
            areaId: 'depilacion',
            name: 'Depilación con Hilo Orgánico',
            description:
              'Extracción limpia desde la raíz ideal para rostro y pieles reactivas, logrando líneas definidas sin tracción térmica.',
            duration: '25 min',
            priceRange: '$20 – $35',
            badge: 'Piel sensible',
          },
        ],
      },
      {
        title: 'Arquitectura de Cejas',
        subtitle: 'Armonía facial a partir de la forma natural',
        services: [
          {
            id: 'depilacion-laminado',
            areaId: 'depilacion',
            name: 'Diseño y Laminado de Cejas',
            description:
              'Mapeo geométrico, direccionamiento del vello con efecto orgánico peinado y nutrición con queratina y vitamina E.',
            duration: '50 min',
            priceRange: '$48 – $62',
            badge: 'Más solicitado',
          },
          {
            id: 'depilacion-perfilado',
            areaId: 'depilacion',
            name: 'Perfilado de Cejas + Sombreado',
            description:
              'Depilación milimétrica con pinza o hilo acompañada de tinte suave o henna botánica para mayor densidad.',
            duration: '35 min',
            priceRange: '$28 – $40',
          },
        ],
      },
    ],
  },
  {
    id: 'maquillaje',
    label: 'Maquillaje',
    tagline: 'Piel luminosa de acabado real, larga duración y técnicas que realzan tu esencia.',
    countLabel: '5 especialidades',
    groups: [
      {
        title: 'Social, Novias & Editorial',
        subtitle: 'Preparación dermatológica previa y alta fijación',
        services: [
          {
            id: 'maquillaje-social',
            areaId: 'maquillaje',
            name: 'Maquillaje Social',
            description:
              'Preparación de piel efecto glow y diseño armónico a prueba de lágrimas y fotografía para cualquier celebración.',
            duration: '70 min',
            priceRange: '$75 – $95',
            badge: 'Más solicitado',
          },
          {
            id: 'maquillaje-novias',
            areaId: 'maquillaje',
            name: 'Novias y Eventos Especiales',
            description:
              'Experiencia completa con prueba previa, asesoría de paleta de color, skincare de lujo y kit de retoque exclusivo.',
            duration: '2h (incl. prueba)',
            priceRange: '$180 – $290',
            badge: 'Signature',
          },
          {
            id: 'maquillaje-editorial',
            areaId: 'maquillaje',
            name: 'Maquillaje Editorial & Fotografía',
            description:
              'Acabado de alta definición pensado para campañas, retratos de marca personal, pasarela y producción audiovisual.',
            duration: '90 min',
            priceRange: '$110 – $155',
          },
        ],
      },
      {
        title: 'Formación & Mirada',
        subtitle: 'Aprende a dominar tu estilo o enmarca tu expresión',
        services: [
          {
            id: 'maquillaje-automaquillaje',
            areaId: 'maquillaje',
            name: 'Clase de Automaquillaje Personalizado',
            description:
              'Sesión 1 a 1 donde auditamos tu cosmetiquera y aprendes técnicas prácticas para día y noche según tu tipo de piel.',
            duration: '2h',
            priceRange: '$95 – $125',
          },
          {
            id: 'maquillaje-pestanas',
            areaId: 'maquillaje',
            name: 'Pestañas (Lifting & Extensiones)',
            description:
              'Lifting de curvatura natural con nutrición o extensiones pelo a pelo efecto wispy para una mirada descansada.',
            duration: '75 – 110 min',
            priceRange: '$55 – $95',
          },
        ],
      },
    ],
  },
];

export const PACKAGE_HIGHLIGHTS = [
  {
    name: 'Ritual Belleza Integral',
    details: 'Semipermanente + Cepillado + Perfilado de cejas',
  },
  {
    name: 'Experiencia Novia & Invitada',
    details: 'Maquillaje + Peinado + Manicure boutique',
  },
  {
    name: 'Renovación Completa',
    details: 'Balayage + Tratamiento capilar + Spa de manos',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'look-1',
    title: 'Milky Blush & Detalle en Oro',
    serviceName: 'Esmaltado Semipermanente + Nail Art',
    areaId: 'unas',
    categoryLabel: 'Uñas',
    duration: '75 min',
    priceRange: '$52 – $68',
    image: '/images/portfolio-nails-1.png',
    aspect: 'portrait',
  },
  {
    id: 'look-2',
    title: 'Balayage Honey Beige & Ondas',
    serviceName: 'Colorimetría y Balayage',
    areaId: 'cabello',
    categoryLabel: 'Cabello',
    duration: '3h 30 min',
    priceRange: '$155 – $210',
    image: '/images/portfolio-hair-1.png',
    aspect: 'portrait',
  },
  {
    id: 'look-3',
    title: 'Cejas Orgánicas Laminadas',
    serviceName: 'Diseño y Laminado de Cejas',
    areaId: 'depilacion',
    categoryLabel: 'Depilación',
    duration: '50 min',
    priceRange: '$48 – $62',
    image: '/images/portfolio-brows.png',
    aspect: 'portrait',
  },
  {
    id: 'look-4',
    title: 'Soft Glam Luminoso de Novia',
    serviceName: 'Novias y Eventos Especiales',
    areaId: 'maquillaje',
    categoryLabel: 'Maquillaje',
    duration: '90 min',
    priceRange: '$180 – $260',
    image: '/images/portfolio-makeup-1.png',
    aspect: 'portrait',
  },
  {
    id: 'look-5',
    title: 'Micro French & Spa Botánico',
    serviceName: 'Manicure Boutique + Spa de Manos',
    areaId: 'unas',
    categoryLabel: 'Uñas',
    duration: '75 min',
    priceRange: '$55 – $70',
    image: '/images/portfolio-nails-2.png',
    aspect: 'square',
  },
  {
    id: 'look-6',
    title: 'Recogido Bajo Esculpido',
    serviceName: 'Peinados Sociales y de Novia',
    areaId: 'cabello',
    categoryLabel: 'Cabello',
    duration: '70 min',
    priceRange: '$65 – $85',
    image: '/images/portfolio-hair-2.png',
    aspect: 'square',
  },
  {
    id: 'look-7',
    title: 'Ritual Depilación Botánica',
    serviceName: 'Depilación Facial y Corporal con Cera',
    areaId: 'depilacion',
    categoryLabel: 'Depilación',
    duration: '40 min',
    priceRange: '$28 – $55',
    image: '/images/portfolio-waxing-spa.png',
    aspect: 'square',
  },
  {
    id: 'look-8',
    title: 'Mirada Wispy & Satin Editorial',
    serviceName: 'Maquillaje Editorial & Pestañas',
    areaId: 'maquillaje',
    categoryLabel: 'Maquillaje',
    duration: '90 min',
    priceRange: '$110 – $145',
    image: '/images/portfolio-makeup-2.png',
    aspect: 'square',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Llevo más de un año confiando mi cabello y mis uñas a Andrea y su equipo. Antes de cada colorimetría hacen un diagnóstico real sin afán; salgo siempre con el cabello sano y un tono exacto.',
    clientName: 'Valentina Restrepo',
    serviceLabel: 'Balayage & Semipermanente',
    areaLabel: 'Cabello · Uñas',
    visitNote: 'Clienta frecuente',
  },
  {
    id: 'test-2',
    quote:
      'Me preparé aquí para mi boda con el paquete de novia: maquillaje, recogido bajo y manicure. El ambiente es tan tranquilo y limpio que se sintió como un refugio antes de la ceremonia.',
    clientName: 'Camila Mendoza',
    serviceLabel: 'Paquete Novia Completo',
    areaLabel: 'Maquillaje · Cabello',
    visitNote: 'Reserva verificada',
  },
  {
    id: 'test-3',
    quote:
      'Tengo piel muy sensible y es el único lugar donde la depilación facial y el laminado de cejas me dejan cero irritación. Además poder agendar en línea en un minuto hace toda la diferencia.',
    clientName: 'Sofía Arbeláez',
    serviceLabel: 'Laminado de Cejas & Hilo',
    areaLabel: 'Depilación',
    visitNote: 'Reserva verificada',
  },
];

export const AVAILABLE_DAYS = [
  { id: 'hoy', label: 'Jue', date: '15', month: 'May' },
  { id: 'manana', label: 'Vie', date: '16', month: 'May' },
  { id: 'sab', label: 'Sáb', date: '17', month: 'May' },
  { id: 'lun', label: 'Lun', date: '19', month: 'May' },
  { id: 'mar', label: 'Mar', date: '20', month: 'May' },
];

export const AVAILABLE_TIMES = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
];
