import { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ProjectProcessSection } from '../components/ProjectProcessSection';
import { BRAND_PHOTOS, CATEGORIES, FEATURED_SOLUTIONS, SAN_LUIS_PROJECT } from '../data/luterosData';

type SectorFilter = 'todos' | 'hogar' | 'corporativo';

const PORTFOLIO_ITEMS = [
  {
    id: 'port-san-luis',
    sector: 'hogar' as const,
    title: 'Remodelación Integral Cocina San Luis',
    location: 'San Luis, Lima',
    image: SAN_LUIS_PROJECT.gallery[0].src,
    serviceName: 'Proyecto Cocina San Luis (Similar)',
  },
  {
    id: 'port-closet-blanco',
    sector: 'hogar' as const,
    title: 'Closet Empotrado Piso a Techo',
    location: 'Dormitorio Residencial',
    image: CATEGORIES[1].image,
    serviceName: 'Closets Empotrados',
  },
  {
    id: 'port-dormitorio-rojo',
    sector: 'hogar' as const,
    title: 'Dormitorio Personalizado a Medida',
    location: 'Ejecución fiel a diseño 3D',
    image: CATEGORIES[2].image,
    serviceName: 'Dormitorios y Tocadores',
  },
  {
    id: 'port-oficina',
    sector: 'corporativo' as const,
    title: 'Implementación Integral de Oficinas',
    location: 'Espacios Operativos y Colaborativos',
    image: CATEGORIES[3].image,
    serviceName: 'Oficinas e Implementación',
  },
  {
    id: 'port-directorio',
    sector: 'corporativo' as const,
    title: 'Sala de Directorio Corporativo',
    location: 'Mesa, acústica e iluminación',
    image: FEATURED_SOLUTIONS[3].variants[0].image,
    serviceName: 'Oficinas e Implementación',
  },
  {
    id: 'port-recepcion',
    sector: 'corporativo' as const,
    title: 'Recepción y Muro Corporativo',
    location: 'Señalética e imagen empresarial',
    image: BRAND_PHOTOS.corporateWall,
    serviceName: 'Oficinas e Implementación',
  },
];

const IS_PROJECTS_AVAILABLE = false;

export function ProjectsPage() {
  const [selectedSanLuisIdx, setSelectedSanLuisIdx] = useState(0);
  const [filter, setFilter] = useState<SectorFilter>('todos');
  const viewerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  if (!IS_PROJECTS_AVAILABLE) {
    return (
      <section className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <span className="inline-flex items-center border border-red-600/40 bg-red-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
          Próximamente
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Sección de Proyectos en actualización
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          Esta sección aún no está disponible. Estamos actualizando nuestro portafolio de obras instaladas.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/servicios"
            className="inline-flex min-h-11 items-center rounded-none bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
          >
            Ver servicios
          </Link>
          <Link
            to="/cotizar"
            className="inline-flex min-h-11 items-center rounded-none border border-white/25 px-6 py-2.5 text-sm font-bold text-white transition-[border-color,background-color,transform] duration-150 ease-out hover:border-white hover:bg-white/10 active:scale-[0.97]"
          >
            Cotizar proyecto
          </Link>
        </div>
      </section>
    );
  }

  const activeSanLuisPhoto =
    SAN_LUIS_PROJECT.gallery[selectedSanLuisIdx] ?? SAN_LUIS_PROJECT.gallery[0];

  const visiblePortfolio =
    filter === 'todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.sector === filter);

  const handleSelectPhoto = (idx: number) => {
    setSelectedSanLuisIdx(idx);
    if (viewerRef.current) {
      const rect = viewerRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        viewerRef.current.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }
    }
  };

  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Proyectos Instalados
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Evidencia real de remodelaciones residenciales, mobiliario empotrado e implementación corporativa en Lima y el Perú.
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={viewerRef}
            className="grid items-stretch overflow-hidden rounded-none border border-white/10 bg-[#1d1f24] lg:grid-cols-12"
          >
            {/* Bounded dark stage keeps real field photos crisp without upscaling small shots across 600px+ */}
            <div className="relative min-h-[420px] w-full overflow-hidden bg-[#111215] sm:min-h-[520px] lg:col-span-7 lg:min-h-[600px]">
              <img
                key={activeSanLuisPhoto.label}
                src={activeSanLuisPhoto.src}
                alt={activeSanLuisPhoto.alt}
                className="img-settle absolute inset-0 h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-4 right-4 rounded-none border border-white/10 bg-[#16171a]/90 px-3 py-1 text-[13px] font-medium text-white backdrop-blur-xs">
                {activeSanLuisPhoto.label} · {activeSanLuisPhoto.date}
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
              <span className="font-helvetica inline-block w-fit rounded-none bg-red-600 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white">
                {SAN_LUIS_PROJECT.badge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white">
                {SAN_LUIS_PROJECT.title}
              </h2>
              <p className="mt-1 text-[13px] font-bold text-red-600">
                {SAN_LUIS_PROJECT.subtitle}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                {SAN_LUIS_PROJECT.description}
              </p>

              <ul className="mt-5 space-y-2">
                {SAN_LUIS_PROJECT.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/cotizar', {
                      state: { service: 'Proyecto Cocina San Luis (Similar)' },
                    })
                  }
                  className="inline-flex min-h-11 items-center rounded-none bg-red-600 px-6 py-3 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                >
                  <span>Cotizar remodelación similar</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-extrabold text-white">
              Galería real del proyecto ({SAN_LUIS_PROJECT.gallery.length} vistas)
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Selecciona cualquier vista para inspeccionar el antes, la distribución final y los herrajes instalados.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {SAN_LUIS_PROJECT.gallery.map((photo, idx) => {
                const selected = idx === selectedSanLuisIdx;
                return (
                  <button
                    key={photo.label}
                    type="button"
                    onClick={() => handleSelectPhoto(idx)}
                    aria-label={`Ampliar ${photo.label}`}
                    aria-pressed={selected}
                    className={`group relative aspect-[4/5] w-full overflow-hidden rounded-none bg-[#111215] text-left shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.98] ${
                      selected
                        ? 'ring-2 ring-red-500 ring-offset-2 ring-offset-[#16171a]'
                        : ''
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-2.5 pt-6 text-[13px] font-semibold text-white">
                      {photo.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Obras por segmento
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Filtra entre proyectos residenciales para hogar y soluciones corporativas para empresas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 rounded-none border border-white/15 bg-[#1d1f24] p-1.5 sm:inline-flex sm:rounded-none">
              {[
                { id: 'todos' as const, label: 'Todos' },
                { id: 'hogar' as const, label: 'Hogar · Residencial' },
                { id: 'corporativo' as const, label: 'Oficinas · Corporativo' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={filter === tab.id}
                  className={`min-h-10 whitespace-nowrap rounded-none px-4 py-2 text-xs font-bold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                    filter === tab.id
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePortfolio.map((item) => (
              <Link
                key={item.id}
                to="/cotizar"
                state={{ service: item.serviceName }}
                className="relative block min-h-[300px] overflow-hidden rounded-none border border-white/10 bg-[#111215] sm:min-h-[320px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                <span
                  className={`absolute left-5 top-5 z-[1] rounded-none px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white ${
                    item.sector === 'hogar' ? 'bg-red-600' : 'bg-[#16171a]/90 border border-white/15'
                  }`}
                >
                  {item.sector === 'hogar' ? 'Hogar · Residencial' : 'Oficinas · Corporativo'}
                </span>

                <div className="absolute bottom-5 left-5 right-5 z-[1] rounded-none border border-white/15 bg-[#16171a]/92 px-4 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                  <p className="mt-1 text-[13px] font-semibold text-zinc-300">
                    {item.location} · Cotizar similar
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProjectProcessSection />
    </>
  );
}
