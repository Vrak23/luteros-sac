import modeloIngeniero from '../assets/images/modelo-ingeniero.webp';
import oficinaImplementacion from '../assets/images/oficina-implementacion.webp';
import tallerArmado from '../assets/images/taller-armado.webp';
import carpinteriaMedida from '../assets/images/carpinteria-medida.webp';
import cortePrecision from '../assets/images/corte-precision.webp';
import closetInstalacion from '../assets/images/closet-instalacion.webp';
import closetTerminado from '../assets/images/closet-terminado.webp';
import dormitorioCajones from '../assets/images/dormitorio-cajones.webp';
import cocinaInstalacion from '../assets/images/cocina-instalacion.webp';
import cocinaAntes from '../assets/images/cocina-antes.webp';
import cocinaRemodelada from '../assets/images/cocina-remodelada.webp';
import oficinaDirectorio from '../assets/images/oficina-directorio.webp';
import disenoConcepto from '../assets/images/diseno-concepto.webp';
import dormitorio3d from '../assets/images/dormitorio-3d.webp';
import dormitorioReal from '../assets/images/dormitorio-real.webp';
import sanluisProceso from '../assets/images/sanluis-proceso.webp';
import sanluisAcabado from '../assets/images/sanluis-acabado.webp';
import sanluisVista from '../assets/images/sanluis-vista.webp';
import sanluisCondimentero from '../assets/images/sanluis-condimentero.webp';
import sanluisOrganizador from '../assets/images/sanluis-organizador.webp';
import mockupEquipoReunion from '../assets/images/mockup-equipo-reunion.webp';
import mockupEdificio from '../assets/images/mockup-edificio.webp';
import mockupRecepcionNegra from '../assets/images/mockup-recepcion-negra.webp';
import mockupMuroCorporativo from '../assets/images/mockup-muro-corporativo.webp';
import mockupSupervisor from '../assets/images/mockup-supervisor.webp';
import mockupCascoObra from '../assets/images/mockup-casco-obra.webp';

export const COMPANY_INFO = {
  name: 'LUTEROS S.A.C.',
  subtitle: 'Construcción Integral',
  slogan: 'Innovación en cada obra',
  year: '2026',
  phoneDisplay: '904 194 335',
  phoneIntl: '51904194335',
  email: 'gerencia@luteros.com',
  website: 'www.luteros.com',
  location: 'Lima y todo el Perú',
  introHeadline: 'Soluciones integrales que unen estética, practicidad y durabilidad.',
  introBody:
    'Somos una empresa dedicada a la gestión integral de proyectos. Desarrollamos obras únicas inspiradas en las últimas tendencias del mercado y nos asociamos con los mejores proveedores del mercado peruano en construcción y diseño de interiores.',
};

export interface HeroData {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  image: string;
  imageAlt: string;
}

export const HERO_DATA: HeroData = {
  eyebrow: 'FABRICACIÓN DIRECTA Y CONSTRUCCIÓN INTEGRAL · 2026',
  titleLine1: 'Muebles a medida y',
  titleHighlight: 'remodelaciones en Perú.',
  description:
    'Cocinas integrales, closets empotrados, dormitorios, tocadores e implementación de oficinas diseñados en 3D, fabricados en nuestro taller e instalados listos para usar.',
  primaryCta: 'Ver especialidades',
  primaryHref: '/servicios',
  secondaryCta: 'Cotizar a medida',
  image: mockupEquipoReunion,
  imageAlt: 'Equipo técnico y sala corporativa LUTEROS S.A.C. Construcción Integral',
};

export interface CategoryCard {
  id: string;
  name: string;
  tag: string;
  image: string;
  description: string;
  deliverables: string[];
}

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'cat-cocinas',
    name: 'Muebles y Remodelación de Cocina',
    tag: 'Cocinas 2026',
    image: cocinaRemodelada,
    description:
      'Transformamos cocinas tradicionales en espacios modernos con muebles altos y bajos, tableros de granito o cuarzo, enchapes y ajustes eléctricos/sanitarios.',
    deliverables: [
      'Evaluación y levantamiento de medidas en obra',
      'Muebles altos y bajos a medida',
      'Tableros en granito, cuarzo o melamina',
      'Instalación de lavadero, grifería, puntos de agua y luz',
    ],
  },
  {
    id: 'cat-closets',
    name: 'Closets Empotrados',
    tag: 'A Medida',
    image: closetTerminado,
    description:
      'Closets de piso a techo según dimensiones reales con distribución interna para colgado, cajones, zapateros y maleteros.',
    deliverables: [
      'Puertas corredizas o abatibles',
      'Herrajes cierre suave y correderas telescópicas',
      'Bisagras hidráulicas de alta durabilidad',
      'Instalación completa y limpieza final',
    ],
  },
  {
    id: 'cat-dormitorios',
    name: 'Dormitorios y Tocadores',
    tag: 'Hogar',
    image: dormitorioReal,
    description:
      'Diseñamos, fabricamos e instalamos cabeceras, reposteros aéreos, veladores y tocadores combinando estética y ergonomía.',
    deliverables: [
      'Diseño personalizado según estilo del dormitorio',
      'Carpintería especializada en taller propio',
      'Materiales, enchapes y herrajes premium',
      'Montaje completo en el espacio',
    ],
  },
  {
    id: 'cat-oficinas',
    name: 'Oficinas e Implementación',
    tag: 'Corporativo',
    image: oficinaImplementacion,
    description:
      'Equipamiento integral de oficinas, hoteles, clínicas y centros educativos con mobiliario funcional, iluminación y señalética.',
    deliverables: [
      'Estaciones de trabajo y salas de reuniones',
      'Acabados finales e iluminación técnica',
      'Señalética y decoración corporativa',
      'Puesta en marcha lista para operar',
    ],
  },
  {
    id: 'cat-diseno3d',
    name: 'Diseños Personalizados 3D',
    tag: 'Concepto Previo',
    image: dormitorio3d,
    description:
      'No trabajamos con muebles genéricos. Validamos contigo la propuesta 3D, colores y medidas exactas antes de pasar a fabricación.',
    deliverables: [
      'Análisis del espacio y rutina del cliente',
      'Estilo moderno, minimalista, hotelero o residencial',
      'Selección guiada de materiales y acabados',
      'Presentación visual 3D antes de fabricar',
    ],
  },
  {
    id: 'cat-taller',
    name: 'Carpintería y Fabricación',
    tag: 'Taller Propio',
    image: carpinteriaMedida,
    description:
      'Controlamos la calidad desde el corte escuadrado hasta el ensamblaje e instalación en obra con técnicos propios de LUTEROS.',
    deliverables: [
      'Corte y canteado de precisión',
      'Proveedores líderes del mercado peruano',
      'Supervisión técnica en cada etapa',
      'Cumplimiento estricto de plazos',
    ],
  },
];

export interface CatalogSolution {
  id: string;
  title: string;
  modality: string;
  specs: string[];
  rating: string;
  variants: {
    name: string;
    colorHex: string;
    ringHex?: string;
    image: string;
  }[];
}

export const FEATURED_SOLUTIONS: CatalogSolution[] = [
  {
    id: 'sol-cocina-sanluis',
    title: 'Cocina Integral Moderna (Altos + Bajos + Tablero)',
    modality: 'Cotización por metro lineal / proyecto integral',
    specs: ['A medida', 'Granito / Cuarzo', 'Cierre suave'],
    rating: '5.0',
    variants: [
      { name: 'Blanco & Roble (San Luis)', colorHex: '#c8a97e', ringHex: '#f4f4f5', image: sanluisAcabado },
      { name: 'Nogal & Tablero Negro', colorHex: '#4a2e1b', ringHex: '#18181b', image: cocinaRemodelada },
      { name: 'Proceso en Obra', colorHex: '#71717a', image: sanluisProceso },
    ],
  },
  {
    id: 'sol-closet-emp',
    title: 'Closet Empotrado Piso a Techo + Cajonería Telescópica',
    modality: 'Cotización por metro lineal / diseño interior',
    specs: ['Corredizo', 'Abatible', 'Melamina 18 mm'],
    rating: '5.0',
    variants: [
      { name: 'Blanco Minimalista', colorHex: '#f4f4f5', image: closetTerminado },
      { name: 'Interior Cajoneras', colorHex: '#d4d4d8', image: dormitorioCajones },
      { name: 'Amaderado Natural', colorHex: '#8b6b4a', image: closetInstalacion },
    ],
  },
  {
    id: 'sol-dormitorio-3d',
    title: 'Dormitorio Integral a Medida + Módulos Aéreos',
    modality: 'Incluye propuesta 3D previa a fabricación',
    specs: ['Render 3D', 'Veladores', 'Iluminación'],
    rating: '4.9',
    variants: [
      { name: 'Rojo, Blanco & Madera', colorHex: '#991b1b', image: dormitorioReal },
      { name: 'Vista Propuesta 3D', colorHex: '#e4e4e7', image: dormitorio3d },
      { name: 'Asesoría de Diseño', colorHex: '#27272a', image: disenoConcepto },
    ],
  },
  {
    id: 'sol-corporativo',
    title: 'Implementación de Oficinas, Recepción y Directorio',
    modality: 'Gestión integral llave en mano · Libro Abierto',
    specs: ['Oficinas', 'Señalética', 'Iluminación'],
    rating: '5.0',
    variants: [
      { name: 'Sala de Directorio', colorHex: '#a16207', image: oficinaDirectorio },
      { name: 'Oficinas Abiertas', colorHex: '#78716c', image: oficinaImplementacion },
      { name: 'Negro Corporativo', colorHex: '#18181b', image: mockupRecepcionNegra },
    ],
  },
];

export const FABRICATION_STEPS = [
  {
    num: '1',
    title: 'Visita y medidas',
    text: 'Evaluamos tu espacio en obra y tomamos medidas exactas al milímetro.',
  },
  {
    num: '2',
    title: 'Diseño 3D previo',
    text: 'Presentamos la distribución, colores y materiales antes de fabricar.',
  },
  {
    num: '3',
    title: 'Corte de precisión',
    text: 'Procesamos tableros y acabados premium con maquinaria especializada.',
  },
  {
    num: '4',
    title: 'Armado y herrajes',
    text: 'Integramos correderas telescópicas, bisagras hidráulicas y cierre suave.',
  },
  {
    num: '5',
    title: 'Ajustes técnicos',
    text: 'Realizamos enchapes y adecuaciones eléctricas o sanitarias necesarias.',
  },
  {
    num: '6',
    title: 'Instalación final',
    text: 'Montamos, nivelamos y entregamos tu ambiente limpio y listo para usar.',
  },
];

export const SAN_LUIS_PROJECT = {
  badge: 'PROYECTO INSTALADO · CASO REAL',
  title: 'Proyecto Cocina San Luis',
  subtitle: 'Transformación integral residencial — De tradicional a cocina moderna optimizada',
  description:
    'La Cocina San Luis fue desarrollada para transformar un espacio tradicional en una cocina moderna, funcional y altamente optimizada, entregada lista para operar con muebles personalizados, accesorios extraíbles y acabados profesionales.',
  deliverables: [
    'Diseño y distribución optimizada al máximo',
    'Muebles altos y bajos fabricados a medida',
    'Instalación de tablero, lavadero y grifería',
    'Enchapes cerámicos y acabados finales',
    'Ajustes eléctricos y puntos sanitarios',
    'Accesorios extraíbles: condimentero y organizador de cubiertos',
  ],
  gallery: [
    { src: sanluisAcabado, alt: 'Cocina San Luis terminada con horno y campana empotrados', label: 'Cocina Terminada', date: 'San Luis · Lima' },
    { src: sanluisProceso, alt: 'Técnicos de LUTEROS instalando muebles altos en Cocina San Luis', label: 'Instalación LUTEROS', date: 'Montaje en obra' },
    { src: sanluisVista, alt: 'Vista completa de Cocina San Luis con despensa lateral', label: 'Distribución en U/L', date: 'Optimización total' },
    { src: sanluisCondimentero, alt: 'Módulo extraíble condimentero instalado junto al horno', label: 'Condimentero Extraíble', date: 'Herraje interior' },
    { src: sanluisOrganizador, alt: 'Cajón con organizador interno y correderas telescópicas', label: 'Cajonería Telescópica', date: 'Cierre suave' },
    { src: cocinaAntes, alt: 'Estado previo de cocina antes de remodelación', label: 'Antes de Remodelar', date: 'Estado inicial' },
  ],
};

export const BENTO_ROOMS = {
  main: {
    title: 'Cocinas Integrales',
    subtitle: 'Explorar remodelación completa',
    image: cocinaInstalacion,
    serviceName: 'Muebles y Remodelación de Cocina',
  },
  topRight: {
    title: 'Closets y Dormitorios',
    subtitle: 'Ver soluciones a medida',
    image: closetInstalacion,
    serviceName: 'Closets Empotrados',
  },
  bottomRight: {
    title: 'Oficinas y Corporativo',
    subtitle: 'Implementación llave en mano',
    image: mockupEquipoReunion,
    serviceName: 'Oficinas e Implementación',
  },
};

export const MISSION_VISION = {
  mission:
    'Brindar soluciones integrales en diseño, construcción e implementación de proyectos, ofreciendo un servicio de alta calidad basado en la transparencia, eficiencia y compromiso, creando espacios funcionales, innovadores y duraderos que superen las expectativas de nuestros clientes.',
  vision:
    'Ser una empresa líder en el sector de la construcción integral en el Perú, reconocida por nuestra excelencia, innovación y cumplimiento, consolidándonos como el socio estratégico de confianza en proyectos de oficinas, residencial, hotelero, salud y educativo.',
};

export const VALUES = [
  {
    id: 'compromiso',
    title: 'Compromiso',
    description: 'Cumplimos con nuestros plazos, estándares de calidad y responsabilidades asumidas.',
  },
  {
    id: 'transparencia',
    title: 'Transparencia “Libro Abierto”',
    description: 'Garantizamos total claridad en presupuestos, procesos constructivos y costos.',
  },
  {
    id: 'calidad',
    title: 'Calidad Técnica',
    description: 'Aplicamos altos estándares constructivos y nos asociamos con los mejores proveedores del Perú.',
  },
  {
    id: 'innovacion',
    title: 'Innovación Continua',
    description: 'Incorporamos tendencias actuales, diseño 3D y tecnologías modernas en cada obra.',
  },
];

export const SECTORS = ['Oficinas', 'Residencial', 'Hotelero', 'Salud', 'Educativo'];

export const FAQS = [
  {
    q: '¿Dónde realizan proyectos e instalaciones?',
    a: 'Atendemos en todos los distritos de Lima Metropolitana (San Luis, San Borja, Surco, Miraflores, San Isidro, La Molina, entre otros) y ejecutamos proyectos integrales residenciales y corporativos a nivel nacional en el Perú.',
  },
  {
    q: '¿Puedo ver cómo quedará mi mueble o cocina antes de fabricar?',
    a: 'Sí. En LUTEROS S.A.C. no trabajamos con medidas estándar ni muebles genéricos: realizamos el levantamiento de medidas en obra y te presentamos la propuesta de concepto y diseño 3D antes de iniciar la fabricación.',
  },
  {
    q: '¿Qué incluye la remodelación integral de una cocina?',
    a: 'Incluye evaluación y medidas, propuesta de distribución, fabricación e instalación de muebles altos y bajos, renovación de tablero (granito, cuarzo o melamina), lavadero y grifería, enchapes/porcelanato y ajustes eléctricos y sanitarios listos para usar.',
  },
  {
    q: '¿Qué tipo de herrajes y materiales utilizan?',
    a: 'Trabajamos con los mejores proveedores del mercado peruano, tableros y acabados de alta durabilidad, y herrajes premium como bisagras hidráulicas de cierre suave, correderas telescópicas y organizadores extraíbles.',
  },
  {
    q: '¿Qué significa su política de “libro abierto”?',
    a: 'Es nuestro valor de Transparencia: detallamos con total claridad cada partida de materiales, procesos y costos desde la planificación hasta la entrega final, sin sorpresas.',
  },
];

export const BRAND_PHOTOS = {
  engineerCutout: modeloIngeniero,
  workshopCut: cortePrecision,
  workshopAssemble: tallerArmado,
  supervisor: mockupSupervisor,
  building: mockupEdificio,
  hardhat: mockupCascoObra,
  corporateWall: mockupMuroCorporativo,
};

export const QUOTE_DISTRICTS = [
  'San Luis',
  'San Borja',
  'Surco',
  'Miraflores',
  'San Isidro',
  'La Molina',
  'Jesús María / Lince / Magdalena',
  'Lima Norte / Lima Sur / Callao',
  'Provincia / Otro distrito',
];
