import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ProjectProcessSection } from '../components/ProjectProcessSection';
import { Reveal } from '../components/Reveal';
import {
  BRAND_PHOTOS,
  CATEGORIES,
  COMPANY_INFO,
  FEATURED_SOLUTIONS,
  SAN_LUIS_PROJECT,
} from '../data/luterosData';

const SAN_LUIS_SHORT_LABELS = [
  'Terminada',
  'Antes',
  'Vista U/L',
  'Condimentero',
  'Cajonería',
] as const;

const RESIDENTIAL_COMPANIONS = [
  {
    id: 'res-closets',
    title: 'Closet Empotrado Piso a Techo',
    subtitle: 'Dormitorio residencial · Aprovechamiento total de vano',
    description:
      'Módulos fabricados a medida exacta del muro con puertas corredizas sobre riel de aluminio silencioso, maletero superior continuo y banca flotante con cajonería integrada.',
    specs: 'Melamina 18 mm · Riel de aluminio · Cierre suave',
    image: CATEGORIES[1].image,
    imageAlt: 'Closet blanco empotrado de piso a techo con puertas corredizas y cajonera flotante',
    catalogHref: '/servicios?cat=cat-closets',
    serviceName: 'Closets Empotrados',
  },
  {
    id: 'res-cajoneria',
    title: 'Módulos Interiores y Cajonería Telescópica',
    subtitle: 'Vestidores y dormitorios · Montaje técnico propio',
    description:
      'Fabricación e instalación de interiores modulados con repisas regulables, bloques de cajones profundos sobre correderas telescópicas de extracción total y barras reforzadas.',
    specs: 'Correderas telescópicas · División personalizada · Montaje en obra',
    image: FEATURED_SOLUTIONS[1].variants[1].image,
    imageAlt: 'Técnico de LUTEROS instalando cajonería telescópica y repisas interiores a medida',
    catalogHref: '/servicios?cat=cat-dormitorios',
    serviceName: 'Dormitorios y Tocadores',
  },
] as const;

const CORPORATE_WORKS = [
  {
    id: 'corp-oficinas',
    title: 'Implementación Integral de Oficinas',
    subtitle: 'Espacios operativos y colaborativos',
    description:
      'Mesas de trabajo multipuesto con pasacables, cerramientos en cristal templado con perfilería negra, falso cielo amaderado e iluminación arquitectónica lineal.',
    scope: 'Mobiliario operativo · Tabiquería · Iluminación',
    image: CATEGORIES[3].image,
    imageAlt: 'Oficina corporativa implementada con estaciones multipuesto, divisiones de vidrio y cielo amaderado',
    serviceName: 'Oficinas e Implementación',
  },
  {
    id: 'corp-directorio',
    title: 'Sala de Directorio Ejecutiva',
    subtitle: 'Reuniones de alta dirección',
    description:
      'Mesa de directorio a medida con conectividad integrada en cubierta, credenza lateral continua de almacenamiento, tratamiento acústico e iluminación suspendida.',
    scope: 'Mesa ejecutiva · Acústica · Puntos de datos',
    image: FEATURED_SOLUTIONS[3].variants[0].image,
    imageAlt: 'Sala de directorio corporativo con mesa ejecutiva de madera, luminaria lineal y divisiones acústicas',
    serviceName: 'Oficinas e Implementación',
  },
  {
    id: 'corp-recepcion',
    title: 'Recepción e Identidad Corporativa',
    subtitle: 'Hall de ingreso e imagen empresarial',
    description:
      'Revestimientos murales en acabado pétreo mate, logotipo volumétrico retroiluminado o metálico y counters de recepción diseñados a la medida del flujo de visitas.',
    scope: 'Muro corporativo · Señalética 3D · Recepción',
    image: BRAND_PHOTOS.corporateReception,
    imageAlt: 'Recepción corporativa con counter de listones de roble, tablero oscuro retroiluminado, muro pétreo mate y mamparas de vidrio',
    serviceName: 'Oficinas e Implementación',
  },
] as const;

export function ProjectsPage() {
  const [selectedSanLuisIdx, setSelectedSanLuisIdx] = useState(0);
  const navigate = useNavigate();

  const activeSanLuisPhoto =
    SAN_LUIS_PROJECT.gallery[selectedSanLuisIdx] ?? SAN_LUIS_PROJECT.gallery[0];

  const backdropImg =
    CATEGORIES.find((c) => c.id === 'cat-diseno3d')?.bannerImage ?? CATEGORIES[0].bannerImage;

  return (
    <div className="-mt-16 grid grid-cols-1 overflow-x-clip">
      {/* Sticky full-viewport architectural backdrop coherent with Nosotros and Inicio */}
      <div
        className="pointer-events-none sticky top-0 z-0 col-start-1 row-start-1 h-[100svh] w-full self-start overflow-hidden bg-[#121316]"
        aria-hidden="true"
      >
        <img
          src={backdropImg}
          alt=""
          fetchPriority="high"
          width={1344}
          height={756}
          className="block h-full w-full object-cover object-center brightness-[0.82] contrast-[1.05]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,13,16,0.72) 0%, rgba(12,13,16,0.44) 38%, rgba(12,13,16,0.64) 78%, rgba(12,13,16,0.92) 100%), linear-gradient(90deg, rgba(12,13,16,0.86) 0%, rgba(12,13,16,0.52) 48%, rgba(12,13,16,0.34) 100%)',
          }}
        />
      </div>

      {/* Rectilinear architectural folios floating over the studio backdrop */}
      <div className="relative z-[1] col-start-1 row-start-1">
        {/* Apertura Editorial */}
        <section className="pb-12 pt-28 sm:pt-32 lg:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bevel-3d-slab relative w-full border border-white/15 bg-[#0c0d10]/88 p-7 backdrop-blur-md sm:p-10">
              <div className="relative z-[1]">
                <h1 className="font-anton text-[2.35rem] leading-[0.98] tracking-[0.04em] text-white sm:text-[3.1rem] lg:text-[3.55rem]">
                  PROYECTOS INSTALADOS
                </h1>
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
                  {COMPANY_INFO.name} · Evidencia en obra · {COMPANY_INFO.location}
                </p>

                <div className="mt-5 border-t border-white/12 pt-5">
                  <p className="max-w-[74ch] text-sm leading-relaxed text-zinc-200 sm:text-base">
                    Obras residenciales y corporativas ejecutadas a medida en nuestro taller e instaladas listas para operar. Explora nuestros proyectos organizados por especialidad y conoce el proceso de validación 3D detrás de cada entrega.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capítulo 1: Obras Residenciales y a Medida */}
        <section id="residencial" className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="w-full border border-white/15 bg-[#0c0d10]/86 px-7 py-6 backdrop-blur-md sm:px-9">
              <h2 className="font-anton text-3xl leading-[1.02] tracking-[0.03em] text-white sm:text-4xl">
                OBRAS RESIDENCIALES Y A MEDIDA
              </h2>
              <p className="mt-2.5 max-w-[72ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
                Remodelación integral de cocinas, closets de piso a techo y módulos interiores diseñados para cada centímetro disponible.
              </p>
            </Reveal>

            {/* Caso Principal Integrado: Cocina San Luis (visor + tira de 5 vistas + ficha técnica en un solo monolito) */}
            <Reveal delay={70} className="mt-8">
              <article className="bevel-3d-slab grid border border-white/15 bg-[#0c0d10]/90 backdrop-blur-md lg:grid-cols-12 lg:divide-x lg:divide-white/12">
                {/* Columna izquierda: Escenario de inspección sin recortes + selector acoplado */}
                <div className="flex flex-col divide-y divide-white/12 lg:col-span-7">
                  <div className="relative flex min-h-[340px] flex-1 items-center justify-center overflow-hidden bg-[#08090c] p-4 sm:min-h-[430px] sm:p-7">
                    <img
                      src={activeSanLuisPhoto.src}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-22 blur-2xl"
                    />

                    <img
                      key={activeSanLuisPhoto.label}
                      src={activeSanLuisPhoto.src}
                      alt={activeSanLuisPhoto.alt}
                      className="img-settle relative z-[1] max-h-[380px] w-auto max-w-full border border-white/12 object-contain shadow-[0_22px_48px_rgba(0,0,0,0.82)] sm:max-h-[420px]"
                    />

                    <div className="absolute bottom-3 left-3 right-3 z-[2] flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-[#0c0d10]/92 px-3.5 py-2 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4">
                      <span className="text-xs font-bold text-white sm:text-[13px]">
                        {activeSanLuisPhoto.label}
                      </span>
                      <span className="text-xs font-medium text-zinc-300">
                        {activeSanLuisPhoto.date} · Vista {selectedSanLuisIdx + 1} de{' '}
                        {SAN_LUIS_PROJECT.gallery.length}
                      </span>
                    </div>
                  </div>

                  {/* Tira acoplada de 5 vistas dentro del mismo bloque arquitectónico */}
                  <div
                    role="group"
                    aria-label="Vistas reales del Proyecto Cocina San Luis"
                    className="grid grid-cols-5 divide-x divide-white/12 bg-[#0c0d10]"
                  >
                    {SAN_LUIS_PROJECT.gallery.map((photo, idx) => {
                      const selected = idx === selectedSanLuisIdx;
                      const shortLabel = SAN_LUIS_SHORT_LABELS[idx] ?? photo.label;
                      return (
                        <button
                          key={photo.label}
                          type="button"
                          onClick={() => setSelectedSanLuisIdx(idx)}
                          aria-pressed={selected}
                          aria-label={`${shortLabel} — ${photo.label}`}
                          className={`group relative flex flex-col items-center p-2 text-center transition-colors duration-150 sm:p-2.5 ${
                            selected
                              ? 'bg-red-600/18 text-white ring-2 ring-inset ring-red-500'
                              : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden bg-[#08090c]">
                            <img
                              src={photo.src}
                              alt=""
                              loading="lazy"
                              className={`block h-full w-full object-cover transition-opacity duration-150 ${
                                selected ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
                              }`}
                            />
                          </div>
                          <span className="mt-1.5 line-clamp-1 text-[11px] font-bold tracking-tight sm:text-xs">
                            {shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Columna derecha: Ficha técnica y entregables */}
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {SAN_LUIS_PROJECT.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.16em] text-red-400">
                      San Luis, Lima · Caso real antes y después
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {SAN_LUIS_PROJECT.description}
                    </p>

                    <ul
                      role="list"
                      className="mt-6 space-y-2.5 border-t border-white/12 pt-5"
                    >
                      {SAN_LUIS_PROJECT.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-zinc-200 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/12 pt-6 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/cotizar', {
                          state: { service: 'Proyecto Cocina San Luis (Similar)' },
                        })
                      }
                      className="inline-flex min-h-11 w-full items-center justify-center bg-red-600 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                    >
                      <span>Cotizar cocina similar</span>
                    </button>

                    <Link
                      to="/servicios?cat=cat-cocinas"
                      className="inline-flex min-h-11 w-full items-center justify-center border border-white/30 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white transition-[background-color,color,border-color] duration-200 hover:border-white hover:bg-white hover:text-[#0c0d10]"
                    >
                      Ver catálogo cocinas
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Dúo Complementario Residencial (sin repetir Cocina San Luis ni el dormitorio del proceso 3D) */}
            <Reveal delay={110} className="mt-6">
              <div className="bevel-3d-slab grid divide-y divide-white/12 border border-white/15 bg-[#0c0d10]/88 backdrop-blur-md lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                {RESIDENTIAL_COMPANIONS.map((work) => (
                  <article key={work.id} className="flex flex-col">
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/12 bg-[#090a0d]">
                      <img
                        src={work.image}
                        alt={work.imageAlt}
                        loading="lazy"
                        className="block h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight text-white">
                          {work.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300">
                          {work.subtitle}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                          {work.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/12 pt-4">
                        <p className="text-xs font-semibold text-zinc-300">
                          {work.specs}
                        </p>
                        <div className="mt-4 flex flex-col gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              navigate('/cotizar', { state: { service: work.serviceName } })
                            }
                            className="inline-flex min-h-11 w-full items-center justify-center bg-red-600 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.15em] text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                          >
                            <span>Cotizar {work.serviceName.toLowerCase()}</span>
                          </button>

                          <Link
                            to={work.catalogHref}
                            className="inline-flex min-h-11 w-full items-center justify-center border border-white/25 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.15em] text-zinc-200 transition-[background-color,color,border-color] duration-200 hover:border-white hover:bg-white hover:text-[#0c0d10]"
                          >
                            Modelos {work.serviceName.split(' ')[0].toLowerCase()}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Capítulo 2: Implementación Corporativa y Oficinas */}
        <section id="corporativo" className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-4 border border-white/15 bg-[#0c0d10]/86 px-7 py-6 backdrop-blur-md sm:flex-row sm:items-end sm:px-9">
              <div>
                <h2 className="font-anton text-3xl leading-[1.02] tracking-[0.03em] text-white sm:text-4xl">
                  IMPLEMENTACIÓN CORPORATIVA Y OFICINAS
                </h2>
                <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Gestión llave en mano de ambientes empresariales, salas ejecutivas y recepciones corporativas con transparencia de costos.
                </p>
              </div>

              <Link
                to="/servicios?cat=cat-oficinas"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center border border-white/30 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-white transition-[background-color,color,border-color] duration-200 hover:border-white hover:bg-white hover:text-[#0c0d10] sm:w-auto"
              >
                Catálogo corporativo
              </Link>
            </Reveal>

            {/* Tríptico Corporativo Unificado con retícula de 1px */}
            <Reveal delay={80} className="mt-8">
              <div className="bevel-3d-slab grid divide-y divide-white/12 border border-white/15 bg-[#0c0d10]/90 backdrop-blur-md lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {CORPORATE_WORKS.map((item) => (
                  <article key={item.id} className="flex flex-col">
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/12 bg-[#090a0d]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="block h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-red-400">
                          {item.subtitle}
                        </p>
                        <p className="mt-3 text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/12 pt-4">
                        <p className="text-xs font-semibold text-zinc-300">
                          {item.scope}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            navigate('/cotizar', {
                              state: { service: `${item.serviceName} — ${item.title}` },
                            })
                          }
                          className="mt-4 inline-flex min-h-11 w-full items-center justify-center border border-white/25 bg-white/[0.03] px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.15em] text-white transition-[background-color,color,border-color] duration-200 hover:border-red-500 hover:bg-red-600"
                        >
                          <span>Solicitar propuesta: {item.title.split(' ')[0]}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Capítulo 3: ¿Cómo desarrollamos tu proyecto? */}
        <ProjectProcessSection />
      </div>
    </div>
  );
}
