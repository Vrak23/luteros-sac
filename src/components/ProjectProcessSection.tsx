import { Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Reveal } from './Reveal';
import { CATEGORIES, COMPANY_INFO, FEATURED_SOLUTIONS } from '../data/luterosData';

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
] as const;

export function ProjectProcessSection() {
  const navigate = useNavigate();

  const render3dImg =
    CATEGORIES.find((c) => c.id === 'cat-diseno3d')?.image ?? CATEGORIES[0].image;
  const realInstalledImg = FEATURED_SOLUTIONS[2].variants[0].image;

  return (
    <section id="proceso" className="pb-24 pt-14 lg:pb-28 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="inline-block border border-white/15 bg-[#0c0d10]/86 px-7 py-6 backdrop-blur-md sm:px-9">
          <h2 className="font-anton text-3xl leading-[1.02] tracking-[0.03em] text-white sm:text-4xl">
            ¿CÓMO DESARROLLAMOS TU PROYECTO?
          </h2>
          <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
            No trabajamos con medidas estándar: validamos la propuesta digital 3D contigo antes de cortar en nuestro taller e instalar en obra.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <div className="bevel-3d-slab divide-y divide-white/12 border border-white/15 bg-[#0c0d10]/90 backdrop-blur-md">
            {/* 1:1 Side-by-side architectural proof: 3D proposal vs real installed execution */}
            <div className="grid divide-y divide-white/12 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <figure className="flex flex-col bg-[#090a0d]">
                <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#08090c] p-4 sm:p-6">
                  <img
                    src={render3dImg}
                    alt="Modelo 3D de dormitorio con módulos aéreos, veladores flotantes y panel listonado previo a la fabricación"
                    loading="lazy"
                    className="relative z-[1] max-h-full w-auto max-w-full border border-white/10 object-contain shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 bg-[#0c0d10] px-6 py-4">
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      Propuesta 3D validada con el cliente
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Modelado previo a escala real del dormitorio y puntos eléctricos
                    </p>
                  </div>
                  <span className="border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-200">
                    Etapa previa
                  </span>
                </figcaption>
              </figure>

              <figure className="flex flex-col bg-[#090a0d]">
                <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#08090c] p-4 sm:p-6">
                  <img
                    src={realInstalledImg}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
                  />
                  <img
                    src={realInstalledImg}
                    alt="Dormitorio real fabricado e instalado por LUTEROS S.A.C. con los mismos módulos aéreos, veladores y panel listonado"
                    loading="lazy"
                    className="relative z-[1] max-h-full w-auto max-w-full border border-white/10 object-contain shadow-[0_18px_40px_rgba(0,0,0,0.8)]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 bg-[#0c0d10] px-6 py-4">
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      Ejecución real instalada en obra
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Mobiliario terminado con fidelidad 1:1 frente al diseño aprobado
                    </p>
                  </div>
                  <span className="bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    Obra entregada
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Sequential 4-stage execution matrix */}
            <ol
              role="list"
              className="grid divide-y divide-white/12 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0"
            >
              {PROCESS_PILLARS.map((step, idx) => (
                <li
                  key={step.num}
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    idx >= 2 ? 'sm:border-t sm:border-white/12 lg:border-t-0' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-anton text-2xl leading-none tracking-[0.04em] text-red-400">
                        {step.num}
                      </span>
                      <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-300">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Concierge action bar */}
            <div className="flex flex-col justify-between gap-5 bg-[#090a0d]/85 px-6 py-6 sm:px-9 lg:flex-row lg:items-center">
              <p className="max-w-[58ch] text-sm leading-relaxed text-zinc-200">
                Agenda el levantamiento de medidas en tu domicilio o empresa y recibe tu propuesta 3D con presupuesto detallado bajo política de libro abierto.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:min-w-[26rem]">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/cotizar', { state: { service: 'Diseños Personalizados 3D' } })
                  }
                  className="inline-flex min-h-11 w-full items-center justify-center bg-red-600 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                >
                  <span>Cotizar con diseño 3D</span>
                </button>

                <a
                  href={`tel:+${COMPANY_INFO.phoneIntl}`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-white/30 bg-transparent px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-white transition-[background-color,color,border-color,transform] duration-200 ease-out hover:border-white hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                >
                  <Phone className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
