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
import oficinaRecepcion from '../assets/images/oficina-recepcion.jpg';
import disenoConcepto from '../assets/images/diseno-concepto.webp';
import dormitorio3d from '../assets/images/dormitorio-3d.webp';
import dormitorioReal from '../assets/images/dormitorio-real.webp';
import sanluisAcabado from '../assets/images/sanluis-acabado.webp';
import sanluisVista from '../assets/images/sanluis-vista.webp';
import sanluisCondimentero from '../assets/images/sanluis-condimentero.webp';
import sanluisOrganizador from '../assets/images/sanluis-organizador.webp';
import mockupEquipoReunion from '../assets/images/mockup-equipo-reunion.webp';
import mockupEdificio from '../assets/images/mockup-edificio.webp';
import mockupRecepcionNegra from '../assets/images/mockup-recepcion-negra.webp';
import heroRecepcionLuteros from '../assets/images/hero-recepcion-luteros.webp';
import mockupMuroCorporativo from '../assets/images/mockup-muro-corporativo.webp';
import mockupSupervisor from '../assets/images/mockup-supervisor.webp';
import mockupCascoObra from '../assets/images/mockup-casco-obra.webp';
import bannerCocinas from '../assets/images/services/banner-cocinas.jpg';
import bannerClosets from '../assets/images/services/banner-closets.jpg';
import bannerDormitorios from '../assets/images/services/banner-dormitorios.jpg';
import bannerOficinas from '../assets/images/services/banner-oficinas.jpg';
import bannerDiseno3d from '../assets/images/services/banner-diseno3d.jpg';
import bannerCarpinteria from '../assets/images/services/banner-carpinteria.jpg';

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
  titleLine1Accent: string;
  titleHighlight: string;
  description: string;
  features: readonly string[];
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  image: string;
  imageAlt: string;
}

export const HERO_DATA: HeroData = {
  eyebrow: 'Sistema integral · Diseño y fabricación',
  titleLine1: 'DISEÑAMOS',
  titleLine1Accent: 'EN 3D.',
  titleHighlight: 'FABRICAMOS A MEDIDA.',
  description:
    'Cocinas, closets, dormitorios y oficinas con diseño 3D previo, fabricados en nuestro taller e instalados listos para usar.',
  features: [
    'Cocinas, closets, dormitorios y oficinas',
    'Levantamiento de medidas y render 3D previo',
    'Instalación propia con garantía en obra',
  ],
  primaryCta: 'Cotizar proyecto',
  primaryHref: '/cotizar',
  secondaryCta: 'Ver especialidades',
  image: mockupEquipoReunion,
  imageAlt: 'Equipo técnico y sala corporativa LUTEROS S.A.C. Construcción Integral',
};

export interface CategoryCatalogItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  dimensionsHint: string;
  specs: string[];
  /** Agrega aquí la foto real del producto cuando esté disponible (ej. import foto from '../assets/images/...') */
  image?: string;
  imageAlt?: string;
}

export interface CategoryCard {
  id: string;
  name: string;
  tag: string;
  image: string;
  bannerImage: string;
  description: string;
  deliverables: string[];
  catalogItems: CategoryCatalogItem[];
}

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'cat-cocinas',
    name: 'Muebles y Remodelación de Cocina',
    tag: 'Cocinas 2026',
    image: cocinaRemodelada,
    bannerImage: bannerCocinas,
    description:
      'Transformamos cocinas tradicionales en espacios modernos con muebles altos y bajos, tableros de granito o cuarzo, enchapes y ajustes eléctricos/sanitarios.',
    deliverables: [
      'Evaluación y levantamiento de medidas en obra',
      'Muebles altos y bajos a medida',
      'Tableros en granito, cuarzo o melamina',
      'Instalación de lavadero, grifería, puntos de agua y luz',
    ],
    catalogItems: [
      {
        id: 'coc-l-granito',
        code: 'COC-01',
        name: 'Cocina en L con Tablero de Granito',
        summary: 'Muebles altos y bajos a medida con tablero en granito negro absoluto, campana empotrada y cajonería telescópica.',
        dimensionsHint: 'Desde 2.8 m lineales',
        specs: ['Granito natural', 'Cierre suave', 'Melamina RH'],
        image: sanluisAcabado,
        imageAlt: 'Cocina en L con muebles altos blancos, bajos amaderados y tablero de granito negro',
      },
      {
        id: 'coc-nogal-cuarzo',
        code: 'COC-02',
        name: 'Cocina Nogal con Horno en Torre',
        summary: 'Acabado amaderado cálido con torre de horno empotrado, iluminación LED bajo repisa y enchape cerámico.',
        dimensionsHint: 'Desde 3.2 m lineales',
        specs: ['Torre de horno', 'Luz LED cálida', 'Herrajes hidráulicos'],
        image: cocinaRemodelada,
        imageAlt: 'Cocina remodelada en acabado nogal con horno empotrado',
      },
      {
        id: 'coc-isla-central',
        code: 'COC-03',
        name: 'Cocina con Isla Central y Barra',
        summary: 'Distribución abierta con isla de trabajo, desayunador en cuarzo y puntos eléctricos ocultos en península.',
        dimensionsHint: 'Espacios desde 12 m²',
        specs: ['Cuarzo / Sinterizado', 'Isla multifunción', 'Cajones profundos'],
        // TODO: reemplazar image con foto real del catálogo de cocinas con isla
      },
      {
        id: 'coc-despensero-extraible',
        code: 'COC-04',
        name: 'Alacena Alta y Condimenteros Extraíbles',
        summary: 'Módulos verticales de piso a techo con canastillas cromadas, condimentero junto al horno y cubertero interno.',
        dimensionsHint: 'Ancho 30 – 60 cm',
        specs: ['Canastillas extraíbles', 'Corredera total', 'Organizador interno'],
        // TODO: reemplazar image con foto real en alta resolución de despensero
      },
      {
        id: 'coc-lineal-depto',
        code: 'COC-05',
        name: 'Cocina Lineal Compacta para Departamento',
        summary: 'Solución optimizada en un solo muro para departamentos modernos con microondas aéreo y lavadero submontar.',
        dimensionsHint: '1.8 m – 2.6 m lineales',
        specs: ['Compacta', 'Puertas sin tirador', 'Melamina 18 mm'],
        // TODO: reemplazar image con foto real de cocina lineal
      },
      {
        id: 'coc-remodelacion-llave',
        code: 'COC-06',
        name: 'Remodelación Integral Llave en Mano',
        summary: 'Cambio completo de enchapes, porcelanato, gasfitería, tablero y mobiliario desde el estado original.',
        dimensionsHint: 'A medida en obra',
        specs: ['Obra civil + mueble', 'Puntos agua/luz', 'Entrega lista'],
        image: cocinaInstalacion,
        imageAlt: 'Técnicos de LUTEROS realizando instalación de muebles y grifería en cocina',
      },
    ],
  },
  {
    id: 'cat-closets',
    name: 'Closets Empotrados',
    tag: 'A Medida',
    image: closetTerminado,
    bannerImage: bannerClosets,
    description:
      'Closets de piso a techo según dimensiones reales con distribución interna para colgado, cajones, zapateros y maleteros.',
    deliverables: [
      'Puertas corredizas o abatibles',
      'Herrajes cierre suave y correderas telescópicas',
      'Bisagras hidráulicas de alta durabilidad',
      'Instalación completa y limpieza final',
    ],
    catalogItems: [
      {
        id: 'clo-corredizo-minimal',
        code: 'CLO-01',
        name: 'Closet Empotrado Puertas Corredizas',
        summary: 'Rieles silenciosos de aluminio, maletero superior de piso a techo y división interior según prendas.',
        dimensionsHint: '1.80 m – 3.50 m ancho',
        specs: ['Riel aluminio', 'Piso a techo', 'Maletero superior'],
        image: closetTerminado,
        imageAlt: 'Closet empotrado blanco minimalista instalado de piso a techo',
      },
      {
        id: 'clo-walk-in',
        code: 'CLO-02',
        name: 'Walk-in Closet Vestidor Abierto',
        summary: 'Módulos en U o paralelos con iluminación LED vertical integrada, pantaloneros extraíbles y zapatera inclinada.',
        dimensionsHint: 'Ambientes desde 4 m²',
        specs: ['Iluminación LED', 'Pantalonero', 'Isla central opcional'],
        // TODO: reemplazar image con foto real de walk-in closet
      },
      {
        id: 'clo-cajonera-interna',
        code: 'CLO-03',
        name: 'Módulo de Cajonería Telescópica y Joyero',
        summary: 'Bloque interno de cajones con frentes biselados, divisor superior para accesorios y correderas cierre suave.',
        dimensionsHint: 'Módulos 60 – 90 cm',
        specs: ['Cierre suave', 'Divisor accesorios', 'Fondo 55 cm'],
        image: dormitorioCajones,
        imageAlt: 'Módulo interno de cajoneras de melamina con correderas telescópicas',
      },
      {
        id: 'clo-abatible-espejo',
        code: 'CLO-04',
        name: 'Closet Abatible con Puerta Espejo',
        summary: 'Bisagras hidráulicas 110° con apertura total y hoja central con espejo biselado de cuerpo completo.',
        dimensionsHint: '1.40 m – 2.80 m ancho',
        specs: ['Bisagra hidráulica', 'Espejo integrado', 'Tirador perfil'],
        // TODO: reemplazar image con foto real de closet abatible con espejo
      },
      {
        id: 'clo-amaderado-natural',
        code: 'CLO-05',
        name: 'Closet Acabado Roble / Nogal Texturizado',
        summary: 'Tableros con veta sincronizada de alto tráfico, zapateras inferiores y barras cromadas reforzadas.',
        dimensionsHint: 'A medida del nicho',
        specs: ['Melamina texturizada', 'Barra oval cromada', 'Canto grueso'],
        image: closetInstalacion,
        imageAlt: 'Instalación de closet amaderado a medida en obra',
      },
      {
        id: 'clo-esquinero-l',
        code: 'CLO-06',
        name: 'Closet Esquinero para Dormitorios Compactos',
        summary: 'Aprovechamiento total de esquinas difíciles con colgadores en ángulo y repisas regulables en altura.',
        dimensionsHint: 'Desde 1.20 × 1.20 m',
        specs: ['Esquinero en L', 'Repisas móviles', 'Máximo volumen'],
        // TODO: reemplazar image con foto real de closet esquinero
      },
    ],
  },
  {
    id: 'cat-dormitorios',
    name: 'Dormitorios y Tocadores',
    tag: 'Hogar',
    image: dormitorioReal,
    bannerImage: bannerDormitorios,
    description:
      'Diseñamos, fabricamos e instalamos cabeceras, reposteros aéreos, veladores y tocadores combinando estética y ergonomía.',
    deliverables: [
      'Diseño personalizado según estilo del dormitorio',
      'Carpintería especializada en taller propio',
      'Materiales, enchapes y herrajes premium',
      'Montaje completo en el espacio',
    ],
    catalogItems: [
      {
        id: 'dor-integral-aereo',
        code: 'DOR-01',
        name: 'Dormitorio Integral con Módulos Aéreos',
        summary: 'Conjunto completo de cabecera, puente superior cerrado, ropero lateral y veladores a juego.',
        dimensionsHint: 'Para cama 2 plz / Queen / King',
        specs: ['Diseño 3D previo', 'Puente aéreo', 'Veladores integrados'],
        image: dormitorioReal,
        imageAlt: 'Dormitorio integral fabricado e instalado en acabado rojo, blanco y madera',
      },
      {
        id: 'dor-cabecera-listones',
        code: 'DOR-02',
        name: 'Cabecera Listonada con Luz Ambiental',
        summary: 'Panel muro con listones en madera natural, perfil LED cálido indirecto y puntos de interruptor empotrados.',
        dimensionsHint: 'Ancho 2.20 m – 3.40 m',
        specs: ['Listones MDF/Madera', 'LED indirecto', 'Tomas integradas'],
        // TODO: reemplazar image con foto real de cabecera listonada
      },
      {
        id: 'dor-tocador-espejo',
        code: 'DOR-03',
        name: 'Tocador Flotante con Espejo Retroiluminado',
        summary: 'Consola suspendida con cajones organizadores de maquillaje y espejo orgánico o rectangular con luz LED.',
        dimensionsHint: '90 cm – 1.40 m ancho',
        specs: ['Montaje flotante', 'Espejo LED', 'Divisores internos'],
        // TODO: reemplazar image con foto real de tocador
      },
      {
        id: 'dor-juvenil-estudio',
        code: 'DOR-04',
        name: 'Dormitorio Juvenil con Escritorio Integrado',
        summary: 'Cama con cajonera inferior, estantería vertical y escritorio ergonómico continuo en el mismo lenguaje.',
        dimensionsHint: 'Para 1.5 plz / 2 plz',
        specs: ['Escritorio continuo', 'Cajones bajo cama', 'Pasacables oculto'],
        // TODO: reemplazar image con foto real de dormitorio juvenil
      },
      {
        id: 'dor-centro-entretenimiento',
        code: 'DOR-05',
        name: 'Muro TV y Cómoda Empotrada para Habitación',
        summary: 'Panel para televisor con canaleta oculta de cables, repisa flotante y cómoda de 4 a 6 cajones.',
        dimensionsHint: '1.60 m – 2.60 m ancho',
        specs: ['Cables ocultos', 'Corredera telescópica', 'Acabado mate'],
        // TODO: reemplazar image con foto real de muro TV
      },
      {
        id: 'dor-veladores-par',
        code: 'DOR-06',
        name: 'Veladores Flotantes o de Piso a Medida',
        summary: 'Juego de veladores en melamina o enchapado con altura exacta al colchón y tiradores ocultos.',
        dimensionsHint: '45 – 60 cm por pieza',
        specs: ['Par a medida', 'Frente biselado', 'Cierre suave'],
        // TODO: reemplazar image con foto real de veladores
      },
    ],
  },
  {
    id: 'cat-oficinas',
    name: 'Oficinas e Implementación',
    tag: 'Corporativo',
    image: oficinaImplementacion,
    bannerImage: bannerOficinas,
    description:
      'Equipamiento integral de oficinas, hoteles, clínicas y centros educativos con mobiliario funcional, iluminación y señalética.',
    deliverables: [
      'Estaciones de trabajo y salas de reuniones',
      'Acabados finales e iluminación técnica',
      'Señalética y decoración corporativa',
      'Puesta en marcha lista para operar',
    ],
    catalogItems: [
      {
        id: 'ofi-sala-directorio',
        code: 'OFI-01',
        name: 'Sala de Directorio y Mesa de Reuniones',
        summary: 'Mesas ejecutivas de gran formato con cajas electrificadas de red/energía y credenza archivadora lateral.',
        dimensionsHint: '6 a 16 personas',
        specs: ['Cajas de energía', 'Tablero 36 mm', 'Acústica opcional'],
        image: oficinaDirectorio,
        imageAlt: 'Sala de directorio corporativa implementada por LUTEROS',
      },
      {
        id: 'ofi-estaciones-operativas',
        code: 'OFI-02',
        name: 'Estaciones Operativas y Escritorios Lineales',
        summary: 'Islas de trabajo colaborativas con separadores acústicos, canaletas de cableado y cajoneras rodantes.',
        dimensionsHint: 'Módulos 1.20 – 1.60 m/puesto',
        specs: ['Gestión de cables', 'Melamina alto tránsito', 'Cajonera con llave'],
        image: oficinaImplementacion,
        imageAlt: 'Oficina abierta con estaciones de trabajo e iluminación técnica',
      },
      {
        id: 'ofi-recepcion-corporativa',
        code: 'OFI-03',
        name: 'Counter de Recepción y Muro Corporativo',
        summary: 'Mostrador de atención a medida con revestimiento posterior en listones o piedra y logotipo volumétrico.',
        dimensionsHint: '1.80 m – 4.00 m frente',
        specs: ['Identidad de marca', 'Luz perimetral', 'Acabado premium'],
        image: mockupRecepcionNegra,
        imageAlt: 'Recepción corporativa negra con señalética LUTEROS',
      },
      {
        id: 'ofi-gerencia-privada',
        code: 'OFI-04',
        name: 'Oficina Gerencial en L y Librero Posterior',
        summary: 'Escritorio ejecutivo en escuadra con mueble archivador posterior, vitrina iluminada y tablero biselado.',
        dimensionsHint: '1.80 – 2.20 m principal',
        specs: ['Archivador llave', 'Puertas vidrio', 'Diseño ejecutivo'],
        // TODO: reemplazar image con foto real de oficina gerencial
      },
      {
        id: 'ofi-hoteles-clinicas',
        code: 'OFI-05',
        name: 'Mobiliario para Hoteles, Clínicas y Aulas',
        summary: 'Fabricación en serie de estaciones de enfermería, escritorios clínicos, lockers y muebles hoteleros.',
        dimensionsHint: 'Por proyecto / lote',
        specs: ['Superficies lavables', 'Alta durabilidad', 'Cumplimiento de plazos'],
        // TODO: reemplazar image con foto real de proyecto institucional
      },
      {
        id: 'ofi-kitchenette-comedor',
        code: 'OFI-06',
        name: 'Kitchenette Corporativo y Zona Break',
        summary: 'Muebles para comedor de colaboradores, barra de café, lockers personales y revestimientos acústicos.',
        dimensionsHint: 'A medida del área',
        specs: ['Tablero resistente', 'Lockers numerados', 'Zona café'],
        // TODO: reemplazar image con foto real de kitchenette corporativo
      },
    ],
  },
  {
    id: 'cat-taller',
    name: 'Carpintería y Fabricación',
    tag: 'Taller Propio',
    image: carpinteriaMedida,
    bannerImage: bannerCarpinteria,
    description:
      'Controlamos la calidad desde el corte escuadrado hasta el ensamblaje e instalación en obra con técnicos propios de LUTEROS.',
    deliverables: [
      'Corte y canteado de precisión',
      'Proveedores líderes del mercado peruano',
      'Supervisión técnica en cada etapa',
      'Cumplimiento estricto de plazos',
    ],
    catalogItems: [
      {
        id: 'tal-corte-escuadrado',
        code: 'TAL-01',
        name: 'Corte de Precisión y Canteado PVC',
        summary: 'Corte escuadrado limpio y sellado de cantos gruesos para proteger tableros frente a humedad y golpes.',
        dimensionsHint: 'Tableros 15 / 18 / 36 mm',
        specs: ['Canto PVC 2 mm', 'Corte limpio', 'Control dimensional'],
        image: cortePrecision,
        imageAlt: 'Corte de precisión de tableros en el taller LUTEROS',
      },
      {
        id: 'tal-armado-modulos',
        code: 'TAL-02',
        name: 'Pre-armado y Control de Calidad en Taller',
        summary: 'Ensamblamos y verificamos escuadras, nivelación y holguras de puertas antes de trasladar a tu domicilio.',
        dimensionsHint: 'Taller propio Lima',
        specs: ['Pre-ensamble', 'Menos ruido en obra', 'Limpieza garantizada'],
        image: tallerArmado,
        imageAlt: 'Carpintero realizando armado especializado en taller LUTEROS',
      },
      {
        id: 'tal-herrajes-premium',
        code: 'TAL-03',
        name: 'Integración de Herrajes Cierre Suave',
        summary: 'Trabajamos con bisagras hidráulicas, correderas telescópicas de extracción total y sistemas elevables.',
        dimensionsHint: 'Estándar LUTEROS',
        specs: ['Extracción total', 'Cierre amortiguado', 'Alta carga'],
        // TODO: reemplazar image con foto real de herrajes y bisagras en taller
      },
      {
        id: 'tal-carpinteria-medida',
        code: 'TAL-04',
        name: 'Carpintería Especializada y Enchapados',
        summary: 'Piezas a medida en melamina RH, MDF lacado o madera enchapada con acabados uniformes en obra.',
        dimensionsHint: 'Proyectos especiales',
        specs: ['MDF / Enchapado', 'Melamina RH', 'Acabado fino'],
        image: carpinteriaMedida,
        imageAlt: 'Trabajo de carpintería especializada a medida en taller',
      },
      {
        id: 'tal-supervision-obra',
        code: 'TAL-05',
        name: 'Supervisión Técnica y Montaje Propio',
        summary: 'Personal propio de LUTEROS instala, nivela, sella bordes contra pared y deja el espacio listo para usar.',
        dimensionsHint: 'Lima y provincias',
        specs: ['Equipo propio', 'Sellado sanitario', 'Entrega limpia'],
        image: mockupSupervisor,
        imageAlt: 'Supervisión técnica de obra LUTEROS S.A.C.',
      },
      {
        id: 'tal-postventa-garantia',
        code: 'TAL-06',
        name: 'Calibración y Soporte Post-Entrega',
        summary: 'Verificación final de puertas, cajones y herrajes junto al cliente al concluir la instalación.',
        dimensionsHint: 'Al cierre de obra',
        specs: ['Regulación final', 'Prueba de carga', 'Garantía directa'],
        // TODO: reemplazar image con foto real de entrega final
      },
    ],
  },
  {
    id: 'cat-diseno3d',
    name: 'Diseños Personalizados 3D',
    tag: 'Concepto Previo',
    image: dormitorio3d,
    bannerImage: bannerDiseno3d,
    description:
      'No trabajamos con muebles genéricos. Validamos contigo la propuesta 3D, colores y medidas exactas antes de pasar a fabricación.',
    deliverables: [
      'Análisis del espacio y rutina del cliente',
      'Estilo moderno, minimalista, hotelero o residencial',
      'Selección guiada de materiales y acabados',
      'Presentación visual 3D antes de fabricar',
    ],
    catalogItems: [
      {
        id: '3d-modelado-ambiente',
        code: '3D-01',
        name: 'Modelado 3D a Escala del Ambiente',
        summary: 'Levantamiento milimétrico en obra trasladado a modelo 3D real respetando puntos de agua, luz y vigas.',
        dimensionsHint: '1 ambiente o vivienda',
        specs: ['Medidas reales', 'Ergonomía validada', 'Vistas interiores'],
        image: dormitorio3d,
        imageAlt: 'Modelo 3D de dormitorio con muebles a medida previo a fabricación',
      },
      {
        id: '3d-asesoria-materiales',
        code: '3D-02',
        name: 'Asesoría de Texturas, Colores y Tableros',
        summary: 'Combinamos muestras físicas de melamina, granito, cuarzo y herrajes directamente en tu iluminación real.',
        dimensionsHint: 'Muestrario en visita',
        specs: ['Muestras reales', 'Contraste cromático', 'Proveedores líderes'],
        image: disenoConcepto,
        imageAlt: 'Revisión de propuesta de diseño interior y acabados con cliente',
      },
      {
        id: '3d-renders-iluminacion',
        code: '3D-03',
        name: 'Renders Fotorrealistas con Iluminación',
        summary: 'Visualiza cómo lucen las tiras LED, sombras y reflejos antes de cortar una sola plancha en taller.',
        dimensionsHint: 'Previo a fabricación',
        specs: ['Iluminación real', 'Aprobación visual', 'Cero sorpresas'],
        // TODO: reemplazar image con render 3D fotorrealista de cocina/oficina
      },
      {
        id: '3d-despiece-tecnico',
        code: '3D-04',
        name: 'Planos Constructivos y Puntos Técnicos',
        summary: 'Entregamos esquema claro de ubicación de tomacorrientes, desagües y luminarias para coordinación en obra.',
        dimensionsHint: 'Plano técnico PDF',
        specs: ['Puntos eléctricos', 'Puntos sanitarios', 'Cotas exactas'],
        // TODO: reemplazar image con muestra de plano técnico constructivo
      },
      {
        id: '3d-optimizacion-espacios',
        code: '3D-05',
        name: 'Propuesta de Optimización para Espacios Reducidos',
        summary: 'Soluciones de almacenamiento vertical, módulos abatibles y herrajes ocultos para ganar espacio útil.',
        dimensionsHint: 'Departamentos / Estudios',
        specs: ['Doble función', 'Módulos altos', 'Circulación libre'],
        // TODO: reemplazar image con comparativa 3D de optimización
      },
      {
        id: '3d-presupuesto-abierto',
        code: '3D-06',
        name: 'Presupuesto Desglosado “Libro Abierto”',
        summary: 'Cada propuesta 3D se acompaña de detalle claro de materiales, herrajes, plazos y costos transparentes.',
        dimensionsHint: 'Incluido al cotizar',
        specs: ['Transparencia total', 'Partidas claras', 'Sin costos ocultos'],
        // TODO: reemplazar image con visual de ficha técnica Libro Abierto
      },
    ],
  },
];

export interface CatalogSolution {
  id: string;
  title: string;
  modality: string;
  specs: string[];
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
    variants: [
      { name: 'Blanco & Roble (San Luis)', colorHex: '#c8a97e', ringHex: '#f4f4f5', image: sanluisAcabado },
      { name: 'Nogal & Tablero Negro', colorHex: '#4a2e1b', ringHex: '#18181b', image: cocinaRemodelada },
      { name: 'Instalación en Obra', colorHex: '#71717a', image: cocinaInstalacion },
    ],
  },
  {
    id: 'sol-closet-emp',
    title: 'Closet Empotrado Piso a Techo + Cajonería Telescópica',
    modality: 'Cotización por metro lineal / diseño interior',
    specs: ['Corredizo', 'Abatible', 'Melamina 18 mm'],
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
    variants: [
      { name: 'Sala de Directorio', colorHex: '#a16207', image: oficinaDirectorio },
      { name: 'Oficinas Abiertas', colorHex: '#78716c', image: oficinaImplementacion },
      { name: 'Negro Corporativo', colorHex: '#18181b', image: mockupRecepcionNegra },
    ],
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
    { src: sanluisAcabado, alt: 'Cocina San Luis terminada con horno y campana empotrados', label: 'Cocina Terminada', date: 'San Luis · Lima', compact: true },
    { src: cocinaAntes, alt: 'Estado previo de la cocina antes de la remodelación integral', label: 'Antes de Remodelar', date: 'Estado inicial', compact: true },
    { src: sanluisVista, alt: 'Vista completa de Cocina San Luis con despensa lateral y granito negro', label: 'Distribución en U/L', date: 'Optimización total', compact: true },
    { src: sanluisCondimentero, alt: 'Módulo extraíble condimentero instalado junto al horno', label: 'Condimentero Extraíble', date: 'Herraje interior', compact: true },
    { src: sanluisOrganizador, alt: 'Cajón con organizador interno y correderas telescópicas', label: 'Cajonería Telescópica', date: 'Cierre suave', compact: true },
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
    image: oficinaDirectorio,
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
  corporateReception: oficinaRecepcion,
  blackReception: mockupRecepcionNegra,
  receptionBackdrop: heroRecepcionLuteros,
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
