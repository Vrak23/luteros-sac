import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Perspective3DStage } from '../components/Perspective3DStage';
import {
  BRAND_PHOTOS,
  COMPANY_INFO,
  MISSION_VISION,
  SECTORS,
  VALUES,
} from '../data/luterosData';

const VALUE_ICONS = {
  compromiso: CheckCircle2,
  transparencia: BookOpen,
  calidad: Award,
  innovacion: Compass,
} as const;

const WORKSHOP_STAGES = [
  {
    src: BRAND_PHOTOS.workshopCut,
    alt: 'Corte de precisión de tableros en taller LUTEROS',
    tag: 'Corte de precisión',
    detail: 'Dimensionado exacto en taller propio',
    imgClass: 'object-cover',
  },
  {
    src: BRAND_PHOTOS.workshopAssemble,
    alt: 'Armado especializado de muebles en taller LUTEROS',
    tag: 'Armado en taller',
    detail: 'Preensamble y ajuste de herrajes',
    imgClass: 'object-cover',
  },
  {
    src: BRAND_PHOTOS.supervisor,
    alt: 'Supervisión técnica en obra LUTEROS',
    tag: 'Supervisión en obra',
    detail: 'Control técnico hasta la entrega',
    imgClass: 'object-cover object-top',
  },
] as const;

export function AboutPage() {
  return (
    <div className="-mt-16 grid grid-cols-1 overflow-x-clip">
      {/* Sticky full-viewport backdrop stays locked behind the entire Nosotros section */}
      <div
        className="pointer-events-none sticky top-0 z-0 col-start-1 row-start-1 h-[100svh] w-full self-start overflow-hidden bg-[#121316]"
        aria-hidden="true"
      >
        <img
          src={BRAND_PHOTOS.receptionBackdrop}
          alt=""
          fetchPriority="high"
          className="about-backdrop-img block h-full w-full object-cover object-[73%_34%] brightness-[1.24] contrast-[1.06] sm:object-[63%_42%] lg:translate-x-[5%] lg:object-center"
        />

        {/* Subtle editorial scrim preserves wall texture and 3D lettering cleanly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,13,16,0.34) 0%, rgba(12,13,16,0.04) 38%, rgba(12,13,16,0.12) 78%, rgba(12,13,16,0.34) 100%), linear-gradient(90deg, rgba(12,13,16,0.58) 0%, rgba(12,13,16,0.28) 38%, rgba(12,13,16,0.05) 64%, transparent 86%)',
          }}
        />
      </div>

      {/* Studia 54-inspired architectural 3D planes floating over the fixed reception wall */}
      <div className="relative z-[1] col-start-1 row-start-1">
        {/* 1. Apertura — Sharp rectilinear 3D obsidian monolith */}
        <section className="relative">
          <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-28">
            <Perspective3DStage
              maxTilt={5.5}
              restTiltX={1.2}
              restTiltY={-2.4}
              className="w-full max-w-[35rem]"
            >
              {/* Recessed architectural hairline backplane for tangible 3D offset */}
              <div
                className="depth-back pointer-events-none absolute -bottom-3 -right-3 left-3 top-3 -z-10 border border-white/15 bg-black/50"
                aria-hidden="true"
              />

              <div className="bevel-3d-slab relative border border-white/15 bg-[#0c0d10]/80 p-6 backdrop-blur-md sm:p-8 lg:p-10">
                <div
                  className="depth-mid architectural-grid-3d pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />

                <div className="depth-front relative z-10">
                  <h1 className="font-anton text-[2.3rem] leading-[0.98] tracking-[0.04em] text-white sm:text-[3rem] lg:text-[3.45rem]">
                    {COMPANY_INFO.name}
                  </h1>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300">
                    {COMPANY_INFO.subtitle} · Diseño 3D y Ejecución · {COMPANY_INFO.location}
                  </p>

                  <div className="mt-5 border-t border-white/12 pt-5">
                    <p className="max-w-[40ch] text-base font-light leading-snug text-white sm:text-xl">
                      {COMPANY_INFO.introHeadline}
                    </p>
                    <p className="mt-3 max-w-[54ch] text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
                      {COMPANY_INFO.introBody}
                    </p>
                  </div>

                  {/* Sharp rectangular architectural action buttons (Studia 54 style) */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to="/cotizar"
                      className="inline-flex min-h-11 items-center bg-red-600 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                    >
                      <span>Solicitar reunión</span>
                    </Link>

                    <Link
                      to="/proyectos"
                      className="inline-flex min-h-11 items-center border border-white/35 bg-transparent px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-[background-color,color,border-color,transform] duration-200 ease-out hover:border-white hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                    >
                      Ver obras instaladas
                    </Link>
                  </div>
                </div>
              </div>
            </Perspective3DStage>
          </div>
        </section>

        {/* 2. Filosofía (Misión, Visión, Sectores) + Especialista 3D en plinto arquitectónico */}
        <section id="mision-vision" className="py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-7">
              <Perspective3DStage maxTilt={4} restTiltX={0.8} restTiltY={-1.4}>
                <div className="bevel-3d-slab divide-y divide-white/12 border border-white/15 bg-[#0c0d10]/82 backdrop-blur-md">
                  <article className="depth-front p-7 sm:p-10">
                    <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-red-400">
                      Misión
                    </h2>
                    <p className="mt-4 max-w-[60ch] text-base font-light leading-relaxed text-zinc-100 sm:text-lg">
                      {MISSION_VISION.mission}
                    </p>
                  </article>

                  <article className="depth-front p-7 sm:p-10">
                    <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-red-400">
                      Visión
                    </h2>
                    <p className="mt-4 max-w-[60ch] text-base font-light leading-relaxed text-zinc-200 sm:text-lg">
                      {MISSION_VISION.vision}
                    </p>
                  </article>

                  <div className="depth-mid grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-5 sm:divide-y-0">
                    {SECTORS.map((sector) => (
                      <div
                        key={sector}
                        className="px-4 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-zinc-200"
                      >
                        {sector}
                      </div>
                    ))}
                  </div>
                </div>
              </Perspective3DStage>
            </div>

            <div className="lg:col-span-5">
              <Perspective3DStage
                maxTilt={6}
                restTiltX={1.2}
                restTiltY={2}
                className="mx-auto max-w-md lg:max-w-none"
              >
                <div className="relative pt-8">
                  {/* Recessed rectilinear frame lets the reception wall remain visible behind */}
                  <div
                    className="depth-back absolute inset-x-4 bottom-0 top-12 border border-white/15 bg-[#0c0d10]/64 backdrop-blur-sm"
                    aria-hidden="true"
                  />

                  <div className="depth-float absolute left-1 top-3 z-20 border border-white/20 bg-[#0c0d10]/92 px-4 py-2 backdrop-blur-md">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                      {COMPANY_INFO.subtitle} · {COMPANY_INFO.year}
                    </p>
                  </div>

                  <div className="depth-front relative z-10 flex justify-center px-6 pt-4">
                    <img
                      src={BRAND_PHOTOS.engineerCutout}
                      alt="Especialista de LUTEROS S.A.C. con casco y planos técnicos"
                      loading="lazy"
                      className="max-h-[380px] w-auto object-contain drop-shadow-[0_26px_30px_rgba(0,0,0,0.85)]"
                    />
                  </div>

                  <div className="depth-float absolute bottom-4 right-1 z-20 border border-white/20 bg-[#0c0d10]/92 px-4 py-2.5 backdrop-blur-md">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-100">
                      Levantamiento en obra y planos 3D
                    </p>
                  </div>
                </div>
              </Perspective3DStage>
            </div>
          </div>
        </section>

        {/* 3. Valores y Política de Libro Abierto — Folio editorial con retícula 1px */}
        <section id="valores" className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Perspective3DStage maxTilt={3} restTiltX={0.6} restTiltY={-0.8}>
              <div className="bevel-3d-slab grid border border-white/15 bg-[#0c0d10]/82 backdrop-blur-md lg:grid-cols-12 lg:divide-x lg:divide-white/12">
                {/* Left architectural lead + edge-to-edge photo with dark bottom overlay */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div className="depth-front p-7 sm:p-10">
                    <h2 className="font-anton text-3xl leading-[1.02] tracking-[0.03em] text-white sm:text-4xl">
                      VALORES CORPORATIVOS
                    </h2>
                    <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-zinc-300">
                      Cada proyecto residencial o corporativo se ejecuta bajo presupuestos transparentes, fabricación propia y control técnico directo en obra.
                    </p>
                    <div className="mt-7">
                      <Link
                        to="/cotizar"
                        className="inline-flex min-h-11 items-center border border-white/35 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-[background-color,color,border-color] duration-200 hover:border-white hover:bg-white hover:text-[#0c0d10]"
                      >
                        <span>Solicitar evaluación</span>
                      </Link>
                    </div>
                  </div>

                  <div className="relative overflow-hidden border-t border-white/12">
                    <img
                      src={BRAND_PHOTOS.building}
                      alt="Edificio corporativo ejecutado bajo estándares LUTEROS Construcción Integral"
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(12,13,16,0.12) 0%, rgba(12,13,16,0.88) 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-4 left-6 right-6 text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
                      Estándar corporativo · Lima y todo el Perú
                    </p>
                  </div>
                </div>

                {/* Right 2x2 hairline matrix for the 4 corporate values */}
                <div className="grid divide-y divide-white/12 sm:grid-cols-2 sm:divide-x lg:col-span-7">
                  {VALUES.map((val, idx) => {
                    const Icon = VALUE_ICONS[val.id as keyof typeof VALUE_ICONS] ?? CheckCircle2;
                    return (
                      <article
                        key={val.id}
                        className={`depth-front flex flex-col justify-between p-7 sm:p-9 ${
                          idx >= 2 ? 'sm:border-t sm:border-white/12' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <Icon className="h-5 w-5 text-red-500" aria-hidden="true" />
                            <span className="h-px w-6 bg-white/25" aria-hidden="true" />
                          </div>
                          <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                            {val.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                            {val.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Perspective3DStage>
          </div>
        </section>

        {/* 4. Del taller a la obra — Fotografía edge-to-edge con degradado inferior (estilo Studia 54) */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="inline-block border border-white/15 bg-[#0c0d10]/80 px-7 py-6 backdrop-blur-md sm:px-9">
              <h2 className="font-anton text-3xl leading-[1.02] tracking-[0.03em] text-white sm:text-4xl">
                DEL TALLER A LA OBRA
              </h2>
              <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
                Controlamos el corte, armado e instalación en campo para que el resultado final coincida con la propuesta 3D aprobada.
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
              {WORKSHOP_STAGES.map((stage) => (
                <Perspective3DStage
                  key={stage.tag}
                  maxTilt={5}
                  restTiltX={1}
                  restTiltY={-1}
                  spotlight={false}
                >
                  <figure className="group relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#0c0d10] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.88)]">
                    <img
                      src={stage.src}
                      alt={stage.alt}
                      loading="lazy"
                      className={`block h-full w-full ${stage.imgClass}`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 38%, rgba(10,11,14,0.68) 72%, rgba(10,11,14,0.95) 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <figcaption className="depth-front absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                        {stage.tag}
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">{stage.detail}</p>
                    </figcaption>
                  </figure>
                </Perspective3DStage>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cierre tipo asesoría privada (Studia 54 Concierge) */}
        <section className="pb-24 pt-6 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Perspective3DStage maxTilt={3.5} restTiltX={0.8} restTiltY={-1}>
              <div className="bevel-3d-slab flex flex-col justify-between gap-8 border border-white/15 bg-[#0c0d10]/84 p-8 backdrop-blur-md sm:p-12 lg:flex-row lg:items-center">
                <div className="depth-front max-w-2xl">
                  <h2 className="font-anton text-3xl leading-[1.04] tracking-[0.03em] text-white sm:text-4xl">
                    PROYECTA TU ESPACIO EN 3D ANTES DE FABRICAR
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
                    Agenda una evaluación técnica en Lima o provincia para revisar medidas, materiales y presupuesto detallado bajo política de libro abierto.
                  </p>
                </div>

                <div className="depth-float flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/cotizar"
                    className="inline-flex min-h-12 items-center bg-red-600 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                  >
                    <span>Agendar visita técnica</span>
                  </Link>
                  <a
                    href={`tel:+${COMPANY_INFO.phoneIntl}`}
                    className="inline-flex min-h-12 items-center gap-2 border border-white/35 bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-[background-color,color,border-color,transform] duration-200 ease-out hover:border-white hover:bg-white hover:text-[#0c0d10] active:scale-[0.98]"
                  >
                    <Phone className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Perspective3DStage>
          </div>
        </section>
      </div>
    </div>
  );
}
