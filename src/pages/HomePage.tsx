import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Reveal } from '../components/Reveal';
import { BENTO_ROOMS, CATEGORIES, FEATURED_SOLUTIONS, HERO_DATA } from '../data/luterosData';

const ROOM_CATEGORIES = CATEGORIES.slice(0, 4);
const PROCESS_CATEGORIES = CATEGORIES.slice(4);

export function HomePage() {
  const [variantMap, setVariantMap] = useState<Record<string, number>>({});
  const navigate = useNavigate();

  return (
    <div className="-mt-16 grid grid-cols-1 overflow-x-clip">
      {/* Sticky full-viewport backdrop stays locked behind the entire Inicio page */}
      <div
        className="pointer-events-none sticky top-0 z-0 col-start-1 row-start-1 h-[100svh] w-full self-start overflow-hidden bg-[#121316]"
        aria-hidden="true"
      >
        <img
          src={HERO_DATA.image}
          alt=""
          fetchPriority="high"
          width={1025}
          height={1025}
          className="block h-full w-full object-cover [object-position:center_62%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,23,26,0.62) 0%, rgba(22,23,26,0.12) 28%, rgba(22,23,26,0.08) 62%, rgba(22,23,26,0.58) 90%, #16171a 100%), linear-gradient(90deg, rgba(22,23,26,0.94) 0%, rgba(22,23,26,0.82) 38%, rgba(22,23,26,0.22) 58%, transparent 80%)',
          }}
        />
      </div>

      <div className="relative z-[1] col-start-1 row-start-1">
        <Hero />

      {/* 1. Four room specialties, then the two process differentiators on their own band */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-3 border border-white/15 bg-[#0c0d10]/80 px-6 py-5 backdrop-blur-md sm:flex-row sm:items-end">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Especialidades por ambiente
            </h2>
            <Link
              to="/servicios"
              className="inline-flex min-h-11 items-center text-sm font-bold text-zinc-200 transition-colors hover:text-red-600"
            >
              <span>Ver todas las especialidades</span>
            </Link>
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {ROOM_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 70} className="flex">
                <Link
                  to={`/servicios?cat=${cat.id}`}
                  className="flex w-full flex-col overflow-hidden rounded-none border border-white/10 bg-[#1d1f24]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#111215]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="block h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 items-center px-4 py-4">
                    <span className="text-sm font-bold leading-snug text-zinc-100">
                      {cat.name}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-5">
            {PROCESS_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 90}>
                <Link
                  to={`/servicios?cat=${cat.id}`}
                  className="flex items-center gap-4 overflow-hidden rounded-none border border-white/10 bg-[#121316] p-3"
                >
                  <div className="h-20 w-28 shrink-0 overflow-hidden rounded-none bg-[#111215] sm:h-24 sm:w-36">
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      className="block h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-extrabold text-white">
                      {cat.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-zinc-300">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Catalog: real finishes with visible names, informational specs, no invented ratings */}
      <section className="border-t border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-3 border border-white/15 bg-[#0c0d10]/80 px-6 py-5 backdrop-blur-md sm:flex-row sm:items-end">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Proyectos y muebles más solicitados
            </h2>
            <Link
              to="/proyectos"
              className="inline-flex min-h-11 items-center text-sm font-bold text-zinc-200 transition-colors hover:text-red-600"
            >
              <span>Ver obras instaladas</span>
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SOLUTIONS.map((item, idx) => {
              const activeVarIdx = variantMap[item.id] ?? 0;
              const activeVar = item.variants[activeVarIdx] ?? item.variants[0];

              return (
                <Reveal key={item.id} delay={idx * 70} className="flex">
                  <article className="flex w-full flex-col rounded-none border border-white/10 bg-[#1d1f24] p-3">
                  <div className="aspect-square w-full overflow-hidden rounded-none bg-[#111215]">
                    <img
                      key={activeVar.image}
                      src={activeVar.image}
                      alt={`${item.title} — ${activeVar.name}`}
                      loading="lazy"
                      className="img-settle block h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Vistas disponibles">
                    {item.variants.map((v, vIdx) => {
                      const selected = vIdx === activeVarIdx;
                      return (
                        <button
                          key={v.name}
                          type="button"
                          title={v.name}
                          aria-label={`Ver ${v.name}`}
                          aria-pressed={selected}
                          onClick={() => setVariantMap((p) => ({ ...p, [item.id]: vIdx }))}
                          className={`h-14 w-14 overflow-hidden rounded-none border p-px transition-[border-color,transform] duration-150 ease-out active:scale-[0.95] ${
                            selected
                              ? 'border-red-500 bg-red-600/20'
                              : 'border-white/15 bg-[#16171a] hover:border-red-400'
                          }`}
                        >
                          <img
                            src={v.image}
                            alt=""
                            loading="lazy"
                            className="h-full w-full rounded-none object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[13px] font-semibold text-zinc-300" aria-live="polite">
                    {activeVar.name}
                  </p>

                  <h3 className="mt-2 text-[15px] font-extrabold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-300">
                    {item.specs.join(' · ')}
                  </p>

                  <p className="font-helvetica mt-1.5 text-[13px] font-bold text-red-600">{item.modality}</p>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/cotizar', {
                          state: { service: item.title },
                        })
                      }
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-none bg-red-600 px-4 py-2 text-[13px] font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                    >
                      Cotizar esta opción
                    </button>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Room inspiration */}
      <section className="border-t border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="inline-block border border-white/15 bg-[#0c0d10]/80 px-6 py-5 backdrop-blur-md">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Inspírate por ambiente
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm text-zinc-300">
              Explora nuestras áreas especializadas y cotiza el diseño que necesita tu proyecto.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 lg:h-[510px] lg:grid-cols-[58fr_42fr] lg:grid-rows-2">
            {[
              { ...BENTO_ROOMS.main, to: '/servicios?cat=cat-cocinas', tall: true },
              { ...BENTO_ROOMS.topRight, to: '/servicios?cat=cat-closets', tall: false },
              { ...BENTO_ROOMS.bottomRight, to: '/servicios?cat=cat-oficinas', tall: false },
            ].map((room, idx) => (
              <Reveal
                key={room.title}
                delay={idx * 80}
                className={room.tall ? 'min-h-[300px] lg:row-span-2 lg:h-full' : 'min-h-[240px] lg:h-full'}
              >
                <Link
                  to={room.to}
                  className="relative block h-full w-full overflow-hidden rounded-none border border-white/10 bg-[#111215]"
                >
                  <img
                    src={room.image}
                    alt={room.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="absolute bottom-5 left-5 z-[1] max-w-[calc(100%-40px)] rounded-none border border-white/15 bg-[#16171a]/92 px-5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                    <h3 className="text-xl font-extrabold text-white">{room.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-300">
                      {room.subtitle}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
