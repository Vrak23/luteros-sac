import { Check, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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

export function ProjectProcessSection() {
  const navigate = useNavigate();

  const render3dImg =
    CATEGORIES.find((c) => c.id === 'cat-diseno3d')?.image ?? CATEGORIES[0].image;
  const realInstalledImg = FEATURED_SOLUTIONS[2].variants[0].image;

  return (
    <section id="proceso" className="border-t border-white/10 bg-[#16171a] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered top header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            ¿Cómo desarrollamos tu proyecto?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            En LUTEROS S.A.C. no trabajamos con medidas estándar: validamos el diseño digital 3D contigo antes de fabricar e instalar en obra.
          </p>
        </div>

        {/* Dominant 70/30 staggered visual showcase + clean vertical steps */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left visual stage (~67% width): chronological 1 -> 2 on mobile, staggered 3D + Real on sm+ */}
          <div className="relative flex flex-col-reverse gap-4 sm:block lg:col-span-8">
            {/* Visual bridge connecting 3D validation to real execution on sm+ */}
            <div
              className="pointer-events-none absolute left-3 top-28 z-[1] hidden w-[25%] flex-col gap-1.5 sm:flex lg:top-36"
              aria-hidden="true"
            >
              <span className="text-xs font-semibold tracking-wide text-zinc-300">
                Validación a realidad
              </span>
              <svg
                viewBox="0 0 160 72"
                className="h-16 w-full overflow-visible"
                fill="none"
              >
                <path
                  d="M 22 66 L 22 22 Q 22 10 34 10 L 148 10"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 142 5 L 150 10 L 142 15"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="22" cy="66" r="4" fill="#dc2626" />
              </svg>
            </div>

            {/* Primary large frame: Real installed execution */}
            <div className="relative z-[1] ml-auto w-full overflow-hidden rounded-none border border-white/15 bg-[#1d1f24] shadow-[0_22px_50px_rgba(0,0,0,0.45)] sm:w-[70%]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111215] sm:aspect-[5/4]">
                <img
                  src={realInstalledImg}
                  alt="Dormitorio real fabricado e instalado por LUTEROS S.A.C."
                  loading="lazy"
                  className="block h-full w-full object-cover object-[center_20%]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121316]/88 via-[#121316]/35 to-transparent"
                  aria-hidden="true"
                />
                <span className="font-helvetica absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-none bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md sm:left-4 sm:top-4">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>2. Instalación real</span>
                </span>
                <p className="absolute bottom-3.5 right-4 text-xs font-semibold text-zinc-100 sm:text-[13px]">
                  Proyecto terminado e instalado en obra
                </p>
              </div>
            </div>

            {/* Secondary overlapping frame: 3D design render */}
            <div className="relative z-[2] w-full rounded-none border border-white/15 bg-[#121316] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] sm:-mt-32 sm:w-[54%] lg:-mt-36">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-none bg-[#1d1f24]">
                <img
                  src={render3dImg}
                  alt="Diseño 3D previo a la fabricación"
                  loading="lazy"
                  className="block h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121316]/88 via-[#121316]/40 to-transparent"
                  aria-hidden="true"
                />
                <span className="font-helvetica absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-none border border-red-500/60 bg-[#121316]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                  <Layers className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
                  <span>1. Diseño 3D previo</span>
                </span>
                <p className="absolute bottom-3 left-3.5 text-xs font-semibold text-zinc-100">
                  Propuesta 3D validada con el cliente
                </p>
              </div>
            </div>
          </div>

          {/* Right process column (~33% width): clean vertical list + CTA */}
          <div className="lg:col-span-4">
            <div className="divide-y divide-white/10">
              {PROCESS_PILLARS.map((step) => (
                <article key={step.num} className="flex items-start gap-4 py-4 first:pt-0">
                  <span className="font-anton w-9 shrink-0 pt-0.5 text-2xl leading-none text-red-600">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-white sm:text-[15px]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-300">
                      {step.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  navigate('/cotizar', { state: { service: 'Diseños Personalizados 3D' } })
                }
                className="inline-flex min-h-11 w-full items-center justify-center rounded-none bg-red-600 px-6 py-3 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97] sm:w-auto"
              >
                <span>Cotizar con diseño 3D</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
