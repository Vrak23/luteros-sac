import { ArrowRight, Building2, Layers, ShieldCheck, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BRAND_PHOTOS,
  COMPANY_INFO,
  MISSION_VISION,
  SECTORS,
  VALUES,
} from '../data/luterosData';

export function AboutPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
            Respaldo Corporativo
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Sobre {COMPANY_INFO.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {COMPANY_INFO.slogan}. Gestión integral de diseño, construcción e implementación de proyectos en todo el Perú.
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch overflow-hidden rounded-[18px] border border-white/10 bg-[#1d1f24] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-7 sm:p-11 lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {COMPANY_INFO.introHeadline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {COMPANY_INFO.introBody}
              </p>

              <div className="mt-6">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                  <Building2 className="h-4 w-4 text-red-500" aria-hidden="true" />
                  <span>Sectores atendidos en el Perú</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SECTORS.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-white/15 bg-[#16171a] px-3.5 py-1.5 text-xs font-bold text-white"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[14px] border border-white/10 bg-[#16171a] p-5">
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-red-500" aria-hidden="true" />
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                      Misión
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {MISSION_VISION.mission}
                  </p>
                </div>

                <div className="rounded-[14px] border border-white/10 bg-[#16171a] p-5">
                  <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-red-500" aria-hidden="true" />
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                      Visión
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {MISSION_VISION.vision}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-end bg-[#0f1012] px-6 pt-8 text-center text-white lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-red-500">
                Construcción Integral · {COMPANY_INFO.year}
              </p>
              <p className="mt-1 text-base font-extrabold">{COMPANY_INFO.name}</p>
              <img
                src={BRAND_PHOTOS.engineerCutout}
                alt="Especialista de LUTEROS S.A.C. con casco y planos técnicos"
                className="mx-auto mt-4 max-h-96 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
                Cultura de trabajo
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-white">
                Nuestros Valores Corporativos
              </h2>
            </div>
            <Link
              to="/cotizar"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#111111]"
            >
              <span>Solicitar reunión o visita</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <article key={val.id} className="rounded-[16px] border border-white/10 bg-[#1d1f24] p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600/20 text-red-500">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-white">{val.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{val.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-[20px] md:grid-cols-3">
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
                className="relative aspect-[4/3] overflow-hidden rounded-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="block h-full w-full object-cover"
                />
                <span className="absolute bottom-[15px] right-[15px] rounded-[4px] bg-black/75 px-[9px] py-[2px] text-[13px] font-medium text-white">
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
