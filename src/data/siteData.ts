import heroWorkshopImg from '../assets/images/hero_workshop_suv_1795807195822.jpg';
import aboutTeamImg from '../assets/images/about_team_workshop_1795807197928.jpg';
import serviceDiagnosticoImg from '../assets/images/service_diagnostico_1795807197225.jpg';
import serviceFrenosImg from '../assets/images/service_frenos_1795807197067.jpg';
import serviceAlineacionImg from '../assets/images/service_alineacion_1795807197569.jpg';
import serviceAceiteImg from '../assets/images/service_aceite_1795807197707.jpg';

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: 'laptop' | 'handshake' | 'shield' | 'technician' | 'award';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'search-gear' | 'clipboard' | 'tools';
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: 'monitor' | 'gear' | 'brake' | 'alignment' | 'oil' | 'suspension';
  image?: string;
  fallbackImage?: string;
  artwork?: 'mecanica' | 'suspension';
  shortDescription: string;
  includes: string[];
}

export interface Testimonial {
  id: string;
  initial: string;
  avatarBg: string;
  name: string;
  rating: number;
  quote: string;
}

export const WHATSAPP_NUMBER = '526624330056';
export const WHATSAPP_DISPLAY = '(662) 433 0056';
export const PHONE_DISPLAY = '(662) 433 0056';
export const PHONE_HREF = 'tel:+526624330056';

export const HERO_IMAGE = 'https://generamx.com/wp-content/uploads/2026/11/hero.webp';
export const HERO_FALLBACK_IMAGE = heroWorkshopImg;
export const ABOUT_TEAM_IMAGE = 'https://generamx.com/wp-content/uploads/2026/11/personal.webp';
export const ABOUT_TEAM_FALLBACK_IMAGE = aboutTeamImg;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 'diagnostico',
    title: 'Diagnóstico preciso',
    description: 'Tecnología y equipo especializado.',
    icon: 'laptop',
  },
  {
    id: 'atencion',
    title: 'Atención honesta',
    description: 'Te explicamos y cotizamos con claridad.',
    icon: 'handshake',
  },
  {
    id: 'garantia',
    title: 'Garantía en trabajos',
    description: 'Respaldo en refacciones y mano de obra.',
    icon: 'shield',
  },
  {
    id: 'tecnicos',
    title: 'Técnicos especializados',
    description: 'Personal capacitado y con experiencia.',
    icon: 'technician',
  },
  {
    id: 'confiable',
    title: 'Servicio confiable',
    description: 'Calidad, seguridad y tranquilidad en cada visita.',
    icon: 'award',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Diagnosticar',
    description: 'Revisamos tu vehículo con equipo especializado para identificar la falla.',
    icon: 'search-gear',
  },
  {
    number: '2',
    title: 'Autorizar y presupuestar',
    description: 'Te explicamos el diagnóstico, te damos un presupuesto claro y tú decides.',
    icon: 'clipboard',
  },
  {
    number: '3',
    title: 'Reparar con garantía',
    description: 'Realizamos el servicio con refacciones de calidad y te entregamos tu auto listo y seguro.',
    icon: 'tools',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostico-computarizado',
    title: 'Diagnóstico Computarizado',
    icon: 'monitor',
    image: 'https://generamx.com/wp-content/uploads/2026/11/diagnostico-computarizado.webp',
    fallbackImage: serviceDiagnosticoImg,
    shortDescription:
      'Escaneo electrónico avanzado e interpretación de fallas en motor, transmisión, ABS, bolsas de aire y sistemas eléctricos.',
    includes: [
      'Escaneo OBD-II multimarca de última generación',
      'Lectura de códigos de falla y datos en tiempo real',
      'Pruebas de sensores, actuadores y sistema de carga',
      'Reporte técnico claro antes de autorizar cualquier reparación',
    ],
  },
  {
    id: 'mecanica-general',
    title: 'Mecánica General',
    icon: 'gear',
    image: 'https://generamx.com/wp-content/uploads/2026/11/mecanica-general.webp',
    artwork: 'mecanica',
    shortDescription:
      'Reparación y mantenimiento correctivo y preventivo para motor, enfriamiento, banda de distribución y transmisión.',
    includes: [
      'Afinación mayor y menor con refacciones originales o OEM',
      'Revisión y reparación de sistema de enfriamiento y radiador',
      'Servicio de bandas, bombas de agua y empaques de motor',
      'Inspección multipunto de seguridad en cada ingreso',
    ],
  },
  {
    id: 'frenos',
    title: 'Frenos',
    icon: 'brake',
    image: 'https://generamx.com/wp-content/uploads/2026/11/frenos.webp',
    fallbackImage: serviceFrenosImg,
    shortDescription:
      'Inspección, cambio de balatas, rectificado de discos, purga de líquido y servicio completo al sistema de frenado.',
    includes: [
      'Cambio de balatas delanteras y traseras de cerámica o semimetálicas',
      'Rectificado o reemplazo de discos y tambores',
      'Revisión de calipers, líneas de freno y cilindro maestro',
      'Diagnóstico de sistema ABS y cambio de líquido de frenos',
    ],
  },
  {
    id: 'alineacion-balanceo',
    title: 'Alineación y Balanceo',
    icon: 'alignment',
    image: 'https://generamx.com/wp-content/uploads/2026/11/alineacion-y-balanceo.webp',
    fallbackImage: serviceAlineacionImg,
    shortDescription:
      'Ajuste preciso de geometría y balanceo computarizado para evitar vibraciones y prolongar la vida útil de tus llantas.',
    includes: [
      'Alineación de precisión en ejes delantero y trasero',
      'Balanceo electrónico computarizado de ruedas',
      'Rotación de llantas y calibración de presión recomendada',
      'Revisión de desgaste irregular y terminales de dirección',
    ],
  },
  {
    id: 'cambio-aceite',
    title: 'Cambio de Aceite y Mantenimiento',
    icon: 'oil',
    image: 'https://generamx.com/wp-content/uploads/2026/11/cambio-de-aceite.webp',
    fallbackImage: serviceAceiteImg,
    shortDescription:
      'Lubricantes sintéticos y semisintéticos de alta calidad junto con cambio de filtros y revisión de fluidos esenciales.',
    includes: [
      'Aceite sintético o semisintético según especificación del fabricante',
      'Reemplazo de filtro de aceite, aire y cabina',
      'Relleno y revisión de anticongelante, dirección y limpiaparabrisas',
      'Revisión visual de fugas, batería y mangueras',
    ],
  },
  {
    id: 'suspension',
    title: 'Suspensión',
    icon: 'suspension',
    image: 'https://generamx.com/wp-content/uploads/2026/11/suspension.webp',
    artwork: 'suspension',
    shortDescription:
      'Diagnóstico y reemplazo de amortiguadores, horquillas, rótulas, bujes y soportes para un manejo estable y seguro.',
    includes: [
      'Cambio de amortiguadores, bases y resortes helicoidales',
      'Reemplazo de rótulas, terminales, bieletas y bujes de horquilla',
      'Inspección de flechas homocinéticas y cubrepolvos',
      'Prueba de estabilidad y confort en camino tras el servicio',
    ],
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Experiencia y profesionalismo',
  'Atención personalizada',
  'Compromiso con tu seguridad',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sofia',
    initial: 'S',
    avatarBg: 'bg-[#1D6FE8]',
    name: 'Sofía Ramírez',
    rating: 5,
    quote:
      '“Excelente servicio y muy claros con el diagnóstico. Repararon mi camioneta en tiempo y quedó como nueva. 100% recomendable.”',
  },
  {
    id: 'raul',
    initial: 'R',
    avatarBg: 'bg-[#5B52D6]',
    name: 'Raúl López',
    rating: 5,
    quote:
      '“Profesionales, honestos y con gran atención. Me explicaron todo el proceso y la cotización fue justa. Sin duda volveré.”',
  },
  {
    id: 'carlos',
    initial: 'C',
    avatarBg: 'bg-[#0F766E]',
    name: 'Carlos Mendoza',
    rating: 5,
    quote:
      '“Llevé mi carro por ruido en la suspensión y frenos. Me mostraron exactamente las piezas dañadas antes de cambiar nada. Trabajo garantizado.”',
  },
  {
    id: 'maria',
    initial: 'M',
    avatarBg: 'bg-[#1E40AF]',
    name: 'María Fernanda Cruz',
    rating: 5,
    quote:
      '“Muy buena atención desde que mandas mensaje por WhatsApp. Cumplieron con la hora de entrega y el presupuesto sin cargos sorpresa.”',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hola Genera Automotriz, me gustaría agendar una cita para servicio de mi vehículo.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
