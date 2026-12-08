import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Flame, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { BENTO_ROOMS, CATEGORIES, FEATURED_SOLUTIONS } from '../data/luterosData';
import { useReveal } from '../hooks/useReveal';

export function HomePage() {
  const [variantMap, setVariantMap] = useState<Record<string, number>>({});
  const [specMap, setSpecMap] = useState<Record<string, number>>({});
  const navigate = useNavigate();

  const catReveal = useReveal<HTMLDivElement>();
  const catalogReveal = useReveal<HTMLDivElement>();
  const bentoReveal = useReveal<HTMLDivElement>();

  return (
    <>
      <Hero />

      {/* 1. Category Cards matching Hero background #16171a & mimueble.pe exact proportions */}
      <section className="bg-[#16171a] py-14 sm:py-16">
        <div
          ref={catReveal.ref}
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${catReveal.className}`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
                Diseños para cada espacio
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Especialidades por categoría
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 transition-colors hover:text-red-400 sm:text-sm"
            >
              <span>Ver todas las especialidades</span>
              <ArrowRight className="h-4 w-4 text-red-500" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-[17px] sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/servicios?cat=${cat.id}`}
                className="group flex flex-col overflow-hidden rounded-[13px] border border-white/10 bg-[#1d1f24] transition-all duration-200 hover:-translate-y-1 hover:border-red-500/70 hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#111215]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="block h-full w-full object-cover transition-transform duration-250 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-1.5 px-[13px] py-[14px]">
                  <span className="text-[13px] font-bold leading-snug text-zinc-100 transition-colors group-hover:text-red-400">
                    {cat.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Catalog Cards with Finish Swatches on unified dark surface */}
      <section className="border-t border-white/10 bg-[#121316] py-14 sm:py-16">
        <div
          ref={catalogReveal.ref}
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${catalogReveal.className}`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
                Más elegidos
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Proyectos y muebles más solicitados
              </h2>
            </div>
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 transition-colors hover:text-red-400 sm:text-sm"
            >
              <span>Ver obras instaladas</span>
              <ArrowRight className="h-4 w-4 text-red-500" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SOLUTIONS.map((item) => {
              const activeVarIdx = variantMap[item.id] ?? 0;
              const activeSpecIdx = specMap[item.id] ?? 0;
              const activeVar = item.variants[activeVarIdx] ?? item.variants[0];
              const activeSpec = item.specs[activeSpecIdx] ?? item.specs[0];

              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-[16px] border border-white/10 bg-[#1d1f24] p-[12px] transition-all duration-200 hover:border-red-500/60 hover:shadow-[0_0_16px_rgba(220,38,38,0.18)]"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-[#111215]">
                    <img
                      src={activeVar.image}
                      alt={`${item.title} — ${activeVar.name}`}
                      loading="lazy"
                      className="block h-full w-full object-cover"
                    />
                    <span
                      className="absolute bottom-[10px] left-[10px] z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#16171a]/90 text-red-500 shadow-xs"
                      title="Más solicitado"
                    >
                      <Flame className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Thumbnail Finish Swatches */}
                  <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Acabados">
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
                          className={`h-[56px] w-[56px] overflow-hidden rounded-[5px] border p-[1px] transition-colors ${
                            selected
                              ? 'border-red-500 bg-red-600/20'
                              : 'border-white/15 bg-[#16171a] hover:border-red-400'
                          }`}
                        >
                          <img
                            src={v.image}
                            alt=""
                            loading="lazy"
                            className="h-full w-full rounded-[4px] object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Spec Chips */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.specs.map((spec, sIdx) => {
                      const selected = sIdx === activeSpecIdx;
                      return (
                        <button
                          key={spec}
                          type="button"
                          onClick={() => setSpecMap((p) => ({ ...p, [item.id]: sIdx }))}
                          aria-pressed={selected}
                          className={`rounded-[5px] border px-[10px] py-[4px] text-[12px] font-semibold transition-colors ${
                            selected
                              ? 'border-red-500 bg-red-600/20 text-red-400'
                              : 'border-white/15 bg-[#16171a] text-zinc-300 hover:border-white/30'
                          }`}
                        >
                          {spec}
                        </button>
                      );
                    })}
                  </div>

                  <h3 className="mt-2.5 text-sm font-extrabold leading-snug text-white">
                    {item.title}
                  </h3>

                  <div className="mt-1 flex items-center gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <p className="mt-1 text-xs font-bold text-red-400">{item.modality}</p>

                  <div className="mt-auto pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/cotizar', {
                          state: { service: `${item.title} (${activeVar.name} · ${activeSpec})` },
                        })
                      }
                      className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#111111]"
                    >
                      Cotizar esta opción
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Room Inspiration Bento Grid matched to #16171a Hero palette */}
      <section className="border-t border-white/10 bg-[#16171a] py-14 sm:py-16">
        <div
          ref={bentoReveal.ref}
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${bentoReveal.className}`}
        >
          <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
            Ideas para cada espacio
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Inspírate por ambiente
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Explora nuestras áreas especializadas y cotiza el diseño que necesita tu proyecto.
          </p>

          <div className="mt-8 grid gap-[24px] lg:h-[510px] lg:grid-cols-[58fr_42fr] lg:grid-rows-2">
            <Link
              to="/proyectos"
              className="group relative min-h-[300px] overflow-hidden rounded-[16px] border border-white/10 bg-[#111215] lg:row-span-2 lg:h-full"
            >
              <img
                src={BENTO_ROOMS.main.image}
                alt={BENTO_ROOMS.main.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
              />
              <div className="absolute bottom-[24px] left-[24px] z-[1] max-w-[calc(100%-48px)] rounded-[12px] border border-white/15 bg-[#16171a]/92 px-[20px] py-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <h3 className="text-xl font-extrabold text-white">{BENTO_ROOMS.main.title}</h3>
                <p className="mt-0.5 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors group-hover:text-red-400">
                  <span>{BENTO_ROOMS.main.subtitle}</span>
                  <ArrowRight className="h-4 w-4 text-red-500" aria-hidden="true" />
                </p>
              </div>
            </Link>

            {[
              { ...BENTO_ROOMS.topRight, to: '/servicios?cat=cat-closets' },
              { ...BENTO_ROOMS.bottomRight, to: '/servicios?cat=cat-oficinas' },
            ].map((room) => (
              <Link
                key={room.title}
                to={room.to}
                className="group relative min-h-[240px] overflow-hidden rounded-[16px] border border-white/10 bg-[#111215] lg:h-full"
              >
                <img
                  src={room.image}
                  alt={room.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                />
                <div className="absolute bottom-[24px] left-[24px] z-[1] max-w-[calc(100%-48px)] rounded-[12px] border border-white/15 bg-[#16171a]/92 px-[20px] py-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <h3 className="text-xl font-extrabold text-white">{room.title}</h3>
                  <p className="mt-0.5 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors group-hover:text-red-400">
                    <span>{room.subtitle}</span>
                    <ArrowRight className="h-4 w-4 text-red-500" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
