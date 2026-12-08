import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, SAN_LUIS_PROJECT } from '../data/luterosData';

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
    location: 'Salas de Directorio y Trabajo',
    image: CATEGORIES[3].image,
    serviceName: 'Oficinas e Implementación',
  },
];

export function ProjectsPage() {
  const [selectedSanLuisIdx, setSelectedSanLuisIdx] = useState(0);
  const [filter, setFilter] = useState<SectorFilter>('todos');
  const navigate = useNavigate();

  const activeSanLuisPhoto =
    SAN_LUIS_PROJECT.gallery[selectedSanLuisIdx] ?? SAN_LUIS_PROJECT.gallery[0];

  const visiblePortfolio =
    filter === 'todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.sector === filter);

  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
            Portafolio y Obras Reales
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Proyectos Instalados
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Evidencia real de remodelaciones residenciales, mobiliario empotrado e implementación corporativa en Lima y el Perú.
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch overflow-hidden rounded-[18px] border border-white/10 bg-[#1d1f24] lg:grid-cols-12">
            <div className="relative h-[340px] w-full overflow-hidden bg-[#111215] sm:h-[420px] lg:col-span-6 lg:h-full lg:min-h-[480px]">
              <img
                src={activeSanLuisPhoto.src}
                alt={activeSanLuisPhoto.alt}
                className="absolute inset-0 block h-full w-full object-cover"
              />
              <span className="absolute bottom-[15px] right-[15px] rounded-[4px] bg-black/75 px-[9px] py-[2px] text-[13px] font-medium text-white">
                {activeSanLuisPhoto.label} · {activeSanLuisPhoto.date}
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-11 lg:col-span-6">
              <span className="inline-block w-fit rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {SAN_LUIS_PROJECT.badge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white">
                {SAN_LUIS_PROJECT.title}
              </h2>
              <p className="mt-1 text-xs font-bold text-red-400">
                {SAN_LUIS_PROJECT.subtitle}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                {SAN_LUIS_PROJECT.description}
              </p>

              <ul className="mt-5 space-y-2">
                {SAN_LUIS_PROJECT.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#111111] sm:text-sm"
                >
                  <span>Cotizar remodelación similar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-extrabold text-white">
              Galería del proceso y entrega ({SAN_LUIS_PROJECT.gallery.length} vistas)
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-[20px] sm:grid-cols-3 lg:grid-cols-6">
              {SAN_LUIS_PROJECT.gallery.map((photo, idx) => {
                const selected = idx === selectedSanLuisIdx;
                return (
                  <button
                    key={photo.label}
                    type="button"
                    onClick={() => setSelectedSanLuisIdx(idx)}
                    aria-label={`Ampliar ${photo.label}`}
                    aria-pressed={selected}
                    className={`group relative aspect-[4/5] w-full overflow-hidden rounded-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-all ${
                      selected
                        ? 'ring-2 ring-red-500 ring-offset-2 ring-offset-[#16171a]'
                        : 'hover:-translate-y-0.5'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-[15px] right-[15px] rounded-[4px] bg-black/75 px-[9px] py-[2px] text-[12px] font-medium tracking-[0.1px] text-white">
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

            <div className="inline-flex rounded-full border border-white/15 bg-[#1d1f24] p-1">
              {[
                { id: 'todos' as const, label: 'Todos' },
                { id: 'hogar' as const, label: 'Hogar – Residencial' },
                { id: 'corporativo' as const, label: 'Oficinas – Corporativo' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={filter === tab.id}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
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

          <div className="mt-8 grid gap-[24px] sm:grid-cols-2">
            {visiblePortfolio.map((item) => (
              <article
                key={item.id}
                onClick={() =>
                  navigate('/cotizar', { state: { service: item.serviceName } })
                }
                className="group relative min-h-[300px] cursor-pointer overflow-hidden rounded-[16px] border border-white/10 bg-[#111215] sm:min-h-[340px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                />

                <span
                  className={`absolute left-[24px] top-[20px] z-[1] rounded-[6px] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${
                    item.sector === 'hogar' ? 'bg-red-600' : 'bg-[#111111]'
                  }`}
                >
                  {item.sector === 'hogar' ? 'Hogar – Residencial' : 'Oficinas – Corporativo'}
                </span>

                <div className="absolute bottom-[24px] left-[24px] z-[1] max-w-[calc(100%-48px)] rounded-[12px] border border-white/15 bg-[#16171a]/92 px-[20px] py-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="mt-0.5 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 transition-colors group-hover:text-red-400 sm:text-sm">
                    <span>{item.location} · Cotizar similar</span>
                    <ArrowRight className="h-4 w-4 text-red-500" aria-hidden="true" />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
