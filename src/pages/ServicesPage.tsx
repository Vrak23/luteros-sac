import { ArrowLeft, Check, Ruler } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ProjectProcessSection } from '../components/ProjectProcessSection';
import { Reveal } from '../components/Reveal';
import { CATEGORIES, COMPANY_INFO } from '../data/luterosData';

const IS_CATEGORY_CATALOG_AVAILABLE = false;

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const paramCat = searchParams.get('cat');
  const selectedCategory = paramCat
    ? CATEGORIES.find((c) => c.id === paramCat) ?? null
    : null;

  const selectCategory = (id: string) => {
    setSearchParams({ cat: id });
  };

  /* ── Category Detail + Expanded Catalog View (/servicios?cat=<id>) ── */
  if (selectedCategory) {
    if (!IS_CATEGORY_CATALOG_AVAILABLE) {
      return (
        <section className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
          <span className="inline-flex items-center border border-red-600/40 bg-red-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
            Próximamente
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Catálogo de {selectedCategory.name}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            El catálogo de esta categoría aún no está disponible. Estamos actualizando los modelos y especificaciones.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/servicios"
              className="inline-flex min-h-11 items-center rounded-none bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
            >
              Ver todos los servicios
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

    const isDiseno3d = selectedCategory.id === 'cat-diseno3d';

    return (
      <>
        <div className="border-b border-white/10 bg-[#121316]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/servicios"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-zinc-200 transition-colors hover:text-red-600"
              >
                <ArrowLeft className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>Todas las categorías de productos</span>
              </Link>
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
                    className={`flex min-h-10 items-center justify-center rounded-none px-3 py-2 text-center text-xs font-bold leading-snug transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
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
                  'linear-gradient(90deg, rgba(18,19,22,0.72) 0%, rgba(18,19,22,0.48) 38%, rgba(18,19,22,0.12) 64%, transparent 82%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-[1] mx-auto flex min-h-[clamp(280px,42svh,440px)] max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
              <h1 className="max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
                {selectedCategory.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                {selectedCategory.description}
              </p>
            </div>
          </div>
        </section>

        {isDiseno3d && <ProjectProcessSection />}

        {/* Expanded Category Catalog (omitted for Diseños Personalizados 3D) & Deliverables */}
        <section className="bg-[#16171a] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {!isDiseno3d && (
              <>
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
                  {selectedCategory.catalogItems.map((item, idx) => (
                    <Reveal key={item.id} delay={(idx % 3) * 70} className="flex">
                      <article className="flex w-full flex-col overflow-hidden rounded-none border border-white/10 bg-[#1d1f24]">
                      {item.image ? (
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111215]">
                          <img
                            src={item.image}
                            alt={item.imageAlt ?? item.name}
                            loading="lazy"
                            className="block h-full w-full object-cover"
                          />
                          <span className="font-anton absolute left-3 top-3 rounded-none bg-[#16171a]/88 px-2.5 py-1 text-sm tracking-wider text-zinc-200 backdrop-blur-xs">
                            {item.code}
                          </span>
                        </div>
                      ) : (
                        /* Prepared architectural slot ready for real product photo upload */
                        <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-white/10 bg-[#121316] p-5">
                          <div className="flex items-center justify-between">
                            <span className="font-anton rounded-none border border-white/15 bg-[#1d1f24] px-2.5 py-1 text-sm tracking-wider text-white">
                              {item.code}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400">
                              <Ruler className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                              <span>{item.dimensionsHint}</span>
                            </span>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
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
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-none bg-red-600 px-4 py-2 text-[13px] font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                          >
                            <span>Cotizar este modelo</span>
                          </button>
                        </div>
                      </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </>
            )}

            {/* Deliverables summary */}
            <div className={`${isDiseno3d ? '' : 'mt-12 '}rounded-none border border-white/10 bg-[#121316] p-7 sm:p-10`}>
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
                      className="flex items-start gap-2.5 rounded-none border border-white/10 bg-[#1d1f24] p-3.5 text-sm font-medium text-zinc-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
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

  const heroBackdropImg =
    CATEGORIES.find((c) => c.id === 'cat-taller')?.bannerImage ?? CATEGORIES[0].bannerImage;

  /* ── Default /servicios Overview: Full-Width Product Category Banners ── */
  return (
    <>
      <section className="relative -mt-16 overflow-hidden border-b border-white/10 bg-[#121316] pb-12 pt-28 sm:pt-32 lg:pb-16">
        <img
          src={heroBackdropImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          width={1344}
          height={756}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[0.82] contrast-[1.05]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,13,16,0.72) 0%, rgba(12,13,16,0.44) 38%, rgba(12,13,16,0.64) 78%, rgba(12,13,16,0.92) 100%), linear-gradient(90deg, rgba(12,13,16,0.86) 0%, rgba(12,13,16,0.52) 48%, rgba(12,13,16,0.34) 100%)',
          }}
        />

        <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bevel-3d-slab relative w-full border border-white/15 bg-[#0c0d10]/88 p-7 backdrop-blur-md sm:p-10">
            <h1 className="font-anton text-[2.35rem] leading-[0.98] tracking-[0.04em] text-white sm:text-[3.1rem] lg:text-[3.55rem]">
              SERVICIOS Y CATÁLOGO DE PRODUCTOS
            </h1>
            <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
              {COMPANY_INFO.name} · Fabricación a medida y diseño 3D · {COMPANY_INFO.location}
            </p>

            <div className="mt-5 border-t border-white/12 pt-5">
              <p className="max-w-[74ch] text-sm leading-relaxed text-zinc-200 sm:text-base">
                Explora nuestras especialidades a pantalla completa y entra en cualquier categoría para ver sus modelos a medida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width edge-to-edge product showcases for every category */}
      <section aria-label="Categorías de productos y servicios" className="w-full bg-[#16171a]">
        <div className="flex w-full flex-col">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.id} delay={(idx % 2) * 70}>
              <Link
                to={`/servicios?cat=${cat.id}`}
                className="group relative block min-h-[320px] w-full overflow-hidden border-b border-white/10 bg-[#111215] sm:min-h-[420px] lg:min-h-[500px]"
              >
              <img
                src={cat.bannerImage}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Directional dark matte gradient keeps category title crisp while showcasing the product */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(16,17,20,0.72) 0%, rgba(16,17,20,0.48) 38%, rgba(16,17,20,0.12) 64%, transparent 82%)',
                }}
                aria-hidden="true"
              />

              {/* Subtle top and bottom edge shading to visually separate category banners */}
              <div
                className="pointer-events-none absolute inset-0 shadow-[inset_0_18px_22px_-12px_rgba(0,0,0,0.75),inset_0_-18px_22px_-12px_rgba(0,0,0,0.75)]"
                aria-hidden="true"
              />

              <div className="relative z-[1] mx-auto flex min-h-[320px] max-w-7xl flex-col justify-center px-4 py-9 sm:min-h-[420px] sm:px-6 sm:py-12 lg:min-h-[500px] lg:px-8 lg:py-14">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-black tracking-tight text-white transition-colors duration-150 group-hover:text-red-600 sm:text-4xl lg:text-5xl">
                    {cat.name}
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {cat.description}
                  </p>

                  <span className="mt-5 inline-flex min-h-11 items-center rounded-none border border-white/25 bg-[#16171a]/80 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition-[background-color,border-color,color] duration-150 group-hover:border-red-500 group-hover:bg-red-600">
                    <span>Ver catálogo</span>
                  </span>
                </div>
              </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
