import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Layers, Ruler } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CATEGORIES, FEATURED_SOLUTIONS } from '../data/luterosData';

const PROCESS_PILLARS = [
  {
    num: '01',
    title: 'Planificación y medidas',
    text: 'Levantamiento exacto en obra y presupuesto claro bajo política de “libro abierto”.',
  },
  {
    num: '02',
    title: 'Diseño 3D previo',
    text: 'Validamos contigo la distribución, texturas y acabados antes de fabricar.',
  },
  {
    num: '03',
    title: 'Fabricación propia',
    text: 'Corte de precisión, herrajes de cierre suave y acabados en nuestro taller.',
  },
  {
    num: '04',
    title: 'Instalación llave en mano',
    text: 'Montaje completo, ajustes eléctricos/sanitarios y entrega lista para usar.',
  },
];

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const paramCat = searchParams.get('cat');
  const selectedCategory = paramCat
    ? CATEGORIES.find((c) => c.id === paramCat) ?? null
    : null;

  const [showRealExecution, setShowRealExecution] = useState(false);

  const render3dImg = CATEGORIES[4].image;
  const realInstalledImg = FEATURED_SOLUTIONS[2].variants[0].image;

  const selectCategory = (id: string) => {
    setSearchParams({ cat: id });
  };

  /* ── Category Detail + Expanded Catalog View (/servicios?cat=<id>) ── */
  if (selectedCategory) {
    return (
      <>
        <div className="border-b border-white/10 bg-[#121316]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/servicios"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-zinc-200 transition-colors hover:text-red-400"
              >
                <ArrowLeft className="h-4 w-4 text-red-400" aria-hidden="true" />
                <span>Todas las categorías de productos</span>
              </Link>
              <span className="text-[13px] font-semibold text-zinc-400">
                {selectedCategory.catalogItems.length} modelos preparados en esta categoría
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {CATEGORIES.map((cat) => {
                const isActive = cat.id === selectedCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-10 items-center justify-center rounded-xl px-3 py-2 text-center text-xs font-bold leading-snug transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                      isActive
                        ? 'bg-red-600 text-white'
                        : 'border border-white/15 bg-[#1d1f24] text-zinc-300 hover:border-red-500 hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-bleed banner of the active category */}
        <section className="relative w-full overflow-hidden border-b border-white/10 bg-[#111215]">
          <div className="relative min-h-[clamp(280px,42svh,440px)] w-full">
            <img
              key={selectedCategory.id}
              src={selectedCategory.bannerImage}
              alt={selectedCategory.name}
              className="img-settle absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(18,19,22,0.92) 0%, rgba(18,19,22,0.72) 45%, rgba(18,19,22,0.22) 100%), linear-gradient(180deg, rgba(18,19,22,0.18) 0%, rgba(18,19,22,0.82) 100%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-[1] mx-auto flex min-h-[clamp(280px,42svh,440px)] max-w-7xl flex-col justify-end px-4 py-10 sm:px-6 lg:px-8">
              <span className="inline-block w-fit rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {selectedCategory.tag}
              </span>
              <h1 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
                {selectedCategory.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                {selectedCategory.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/cotizar', { state: { service: selectedCategory.name } })
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                >
                  <span>Cotizar {selectedCategory.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Expanded Category Catalog (prepared for future per-item photos) */}
        <section className="bg-[#16171a] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Catálogo de {selectedCategory.name}
                </h2>
                <p className="mt-1.5 max-w-[65ch] text-sm text-zinc-300">
                  Explora las configuraciones y modelos fabricados a medida. Cada opción se adapta en dimensiones, tablero y herrajes a tu espacio.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {selectedCategory.catalogItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-white/10 bg-[#1d1f24] transition-colors duration-150 hover:border-red-500/50"
                >
                  {item.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111215]">
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.name}
                        loading="lazy"
                        className="block h-full w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-[6px] bg-[#16171a]/88 px-2.5 py-1 text-xs font-bold tracking-wider text-zinc-200 backdrop-blur-xs">
                        {item.code}
                      </span>
                    </div>
                  ) : (
                    /* Prepared architectural slot ready for real product photo upload */
                    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-white/10 bg-[#121316] p-5">
                      <div className="flex items-center justify-between">
                        <span className="rounded-[6px] border border-white/15 bg-[#1d1f24] px-2.5 py-1 text-xs font-bold tracking-wider text-white">
                          {item.code}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400">
                          <Ruler className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                          <span>{item.dimensionsHint}</span>
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                          Diseño a medida LUTEROS
                        </p>
                        <p className="mt-1 text-sm font-bold text-zinc-200">
                          Ficha técnica preparada · Modelo personalizable en 3D
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-400">
                      <span>{selectedCategory.tag}</span>
                      <span>{item.dimensionsHint}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-300">
                      {item.summary}
                    </p>

                    <p className="mt-3 text-[13px] font-semibold text-zinc-200">
                      {item.specs.join(' · ')}
                    </p>

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/cotizar', {
                            state: { service: `${selectedCategory.name} — ${item.name}` },
                          })
                        }
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 text-[13px] font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                      >
                        <span>Cotizar este modelo</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Deliverables summary */}
            <div className="mt-12 rounded-[18px] border border-white/10 bg-[#121316] p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                    ¿Qué incluye {selectedCategory.name}?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Todos los modelos incluyen visita técnica de medidas, propuesta 3D previa y fabricación con herrajes garantizados.
                  </p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {selectedCategory.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#1d1f24] p-3.5 text-sm font-medium text-zinc-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  /* ── Default /servicios Overview: Full-Width Product Category Banners ── */
  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Servicios y Catálogo de Productos
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Explora nuestras especialidades a pantalla completa y entra en cualquier categoría para ver sus modelos a medida.
          </p>
        </div>
      </section>

      {/* Full-width edge-to-edge product showcases for every category */}
      <section aria-label="Categorías de productos y servicios" className="w-full bg-[#16171a]">
        <div className="flex w-full flex-col">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/servicios?cat=${cat.id}`}
              className="group relative block min-h-[320px] w-full overflow-hidden border-b border-white/10 bg-[#111215] sm:min-h-[420px] lg:min-h-[500px]"
            >
              <img
                src={cat.bannerImage}
                alt={cat.name}
                loading="lazy"
                className="hover-zoom absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Directional dark matte gradient keeps category title crisp while showcasing the product */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(16,17,20,0.92) 0%, rgba(16,17,20,0.68) 42%, rgba(16,17,20,0.18) 100%), linear-gradient(180deg, rgba(16,17,20,0.12) 0%, rgba(16,17,20,0.78) 100%)',
                }}
                aria-hidden="true"
              />

              <div className="relative z-[1] mx-auto flex min-h-[320px] max-w-7xl flex-col justify-end px-4 py-9 sm:min-h-[420px] sm:px-6 sm:py-12 lg:min-h-[500px] lg:px-8 lg:py-14">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {cat.tag}
                  </span>

                  <h2 className="mt-3 text-3xl font-black tracking-tight text-white transition-colors duration-150 group-hover:text-red-400 sm:text-4xl lg:text-5xl">
                    {cat.name}
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {cat.description}
                  </p>

                  <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-[#16171a]/80 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition-[background-color,border-color,color] duration-150 group-hover:border-red-500 group-hover:bg-red-600">
                    <span>Ver catálogo ({cat.catalogItems.length} modelos)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="proceso" className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#1d1f24]">
                <img
                  key={showRealExecution ? 'real' : '3d'}
                  src={showRealExecution ? realInstalledImg : render3dImg}
                  alt={
                    showRealExecution
                      ? 'Dormitorio real fabricado e instalado por LUTEROS S.A.C.'
                      : 'Diseño 3D previo a la fabricación'
                  }
                  loading="lazy"
                  className="img-settle block aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[13px] font-semibold text-zinc-200">
                  <span>
                    {showRealExecution
                      ? 'Dormitorio instalado en obra'
                      : 'Propuesta 3D validada con el cliente'}
                  </span>
                  <span className="text-red-400">
                    {showRealExecution ? 'Paso 2 · Real' : 'Paso 1 · 3D'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <div className="inline-flex rounded-full border border-white/15 bg-[#1d1f24] p-1">
                  <button
                    type="button"
                    onClick={() => setShowRealExecution(false)}
                    aria-pressed={!showRealExecution}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                      !showRealExecution
                        ? 'bg-white text-[#111111]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>1. Diseño 3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRealExecution(true)}
                    aria-pressed={showRealExecution}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                      showRealExecution
                        ? 'bg-red-600 text-white'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>2. Instalación real</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Cómo desarrollamos tu proyecto
              </h2>
              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-zinc-300">
                En LUTEROS S.A.C. no trabajamos con medidas estándar: validamos el concepto en 3D y ejecutamos la fabricación e instalación completa.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {PROCESS_PILLARS.map((step) => (
                  <article
                    key={step.num}
                    className="rounded-[14px] border border-white/10 bg-[#1d1f24] px-4 py-4"
                  >
                    <span className="font-anton text-2xl leading-none text-red-400">{step.num}</span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-white">{step.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-300">{step.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
