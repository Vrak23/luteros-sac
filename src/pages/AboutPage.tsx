import { ArrowRight, Award, BookOpen, Building2, CheckCircle2, Compass, Layers, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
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

export function AboutPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Sobre {COMPANY_INFO.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {COMPANY_INFO.slogan}. Gestión integral de diseño, construcción e implementación de proyectos en todo el Perú.
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch overflow-hidden rounded-[18px] border border-white/10 bg-[#1d1f24] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-7 sm:p-11 lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {COMPANY_INFO.introHeadline}
              </h2>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
                {COMPANY_INFO.introBody}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-zinc-300">
                  <Building2 className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>Sectores atendidos en el Perú</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-zinc-200">
                  {SECTORS.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-end bg-[#0f1012] px-6 pt-6 text-center text-white lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                Construcción Integral · {COMPANY_INFO.year}
              </p>
              <p className="mt-1 text-base font-extrabold">{COMPANY_INFO.name}</p>
              <img
                src={BRAND_PHOTOS.engineerCutout}
                alt="Especialista de LUTEROS S.A.C. con casco y planos técnicos"
                className="mx-auto mt-3 max-h-80 w-auto object-contain"
              />
            </div>
          </div>

          {/* Flat sibling cards avoid nested boxes inside the profile card */}
          <div id="mision-vision" className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-[16px] border border-white/10 bg-[#1d1f24] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Target className="h-5 w-5 text-red-400" aria-hidden="true" />
                <h2 className="text-base font-extrabold uppercase tracking-wider text-white">
                  Misión
                </h2>
              </div>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-zinc-300">
                {MISSION_VISION.mission}
              </p>
            </article>

            <article className="rounded-[16px] border border-white/10 bg-[#1d1f24] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-red-400" aria-hidden="true" />
                <h2 className="text-base font-extrabold uppercase tracking-wider text-white">
                  Visión
                </h2>
              </div>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-zinc-300">
                {MISSION_VISION.vision}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="valores" className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-extrabold text-white">
              Nuestros Valores Corporativos
            </h2>
            <Link
              to="/cotizar"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
            >
              <span>Solicitar reunión o visita</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = VALUE_ICONS[val.id as keyof typeof VALUE_ICONS] ?? CheckCircle2;
              return (
                <article key={val.id} className="rounded-[16px] border border-white/10 bg-[#1d1f24] p-6">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                    <h3 className="text-base font-extrabold text-white">{val.title}</h3>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-zinc-300">{val.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                src: BRAND_PHOTOS.workshopCut,
                alt: 'Corte de precisión de tableros en taller LUTEROS',
                tag: 'Corte de precisión',
              },
              {
                src: BRAND_PHOTOS.workshopAssemble,
                alt: 'Armado especializado de muebles en taller LUTEROS',
                tag: 'Armado en taller',
              },
              {
                src: BRAND_PHOTOS.supervisor,
                alt: 'Supervisión técnica en obra LUTEROS',
                tag: 'Supervisión en obra',
              },
            ].map((item) => (
              <div
                key={item.tag}
                className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover"
                />
                <span className="absolute bottom-3.5 right-3.5 rounded-[6px] bg-black/80 px-2.5 py-1 text-[13px] font-medium text-white">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
