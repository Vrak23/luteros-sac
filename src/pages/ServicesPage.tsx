import { useEffect, useState } from 'react';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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

  const initialCat = searchParams.get('cat') || CATEGORIES[0].id;
  const [activeCatId, setActiveCatId] = useState(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : CATEGORIES[0].id
  );
  const [showRealExecution, setShowRealExecution] = useState(true);

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveCatId(paramCat);
    }
  }, [searchParams]);

  const activeCategory = CATEGORIES.find((c) => c.id === activeCatId) ?? CATEGORIES[0];
  const render3dImg = CATEGORIES[4].image;
  const realInstalledImg = FEATURED_SOLUTIONS[2].variants[0].image;

  const selectCategory = (id: string) => {
    setActiveCatId(id);
    setSearchParams({ cat: id }, { replace: true });
  };

  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
            Especialidades & Carpintería
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Servicios y Proceso de Trabajo
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Conoce el detalle técnico incluido en cada especialidad de LUTEROS S.A.C. y cómo llevamos tu proyecto desde el diseño 3D hasta la entrega final.
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const selected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.id)}
                  aria-pressed={selected}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    selected
                      ? 'bg-red-600 text-white'
                      : 'border border-white/15 bg-[#1d1f24] text-zinc-300 hover:border-red-500 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid items-stretch overflow-hidden rounded-[18px] border border-white/10 bg-[#1d1f24] lg:grid-cols-[480px_1fr]">
            <div className="min-h-[320px] w-full overflow-hidden bg-[#111215]">
              <img
                src={activeCategory.image}
                alt={activeCategory.name}
                className="block h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <span className="inline-block w-fit rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {activeCategory.tag}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                {activeCategory.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeCategory.description}
              </p>

              <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                ¿Qué incluye este servicio?
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeCategory.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-zinc-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600/20 text-red-500">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/cotizar', { state: { service: activeCategory.name } })
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#111111] sm:text-sm"
                >
                  <span>Cotizar {activeCategory.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[16px] border border-white/10 bg-[#1d1f24]">
                <img
                  src={showRealExecution ? realInstalledImg : render3dImg}
                  alt={
                    showRealExecution
                      ? 'Dormitorio real fabricado e instalado por LUTEROS S.A.C.'
                      : 'Diseño 3D previo a la fabricación'
                  }
                  loading="lazy"
                  className="block aspect-[4/3] w-full object-cover"
                />
                <span className="absolute bottom-[14px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold text-white shadow">
                  {showRealExecution ? '✓ Instalado y listo para usar' : '✓ Propuesta 3D a medida'}
                </span>
              </div>

              <div className="mt-4 flex justify-center">
                <div className="inline-flex rounded-full border border-white/15 bg-[#1d1f24] p-1">
                  <button
                    type="button"
                    onClick={() => setShowRealExecution(false)}
                    aria-pressed={!showRealExecution}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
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
              <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
                Del diseño 3D a tu espacio
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Cómo desarrollamos tu proyecto
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                En LUTEROS S.A.C. no trabajamos con medidas estándar: validamos el concepto en 3D y ejecutamos la fabricación e instalación completa.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {PROCESS_PILLARS.map((step) => (
                  <article
                    key={step.num}
                    className="rounded-[14px] border border-white/10 bg-[#1d1f24] px-[17px] py-[14px]"
                  >
                    <span className="font-anton text-2xl leading-none text-red-500">{step.num}</span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-white">{step.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{step.text}</p>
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
