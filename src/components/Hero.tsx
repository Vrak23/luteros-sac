import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, HERO_DATA } from '../data/luterosData';

export function Hero() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
    `Hola ${COMPANY_INFO.name}, deseo cotizar un mueble o proyecto a medida.`
  )}`;

  return (
    <section id="inicio" className="-mt-16 bg-[#16171a] lg:-mt-[106px]">
      {/* Single static Hero background with the exact requested team + LUTEROS wall image */}
      <div className="relative h-[clamp(580px,95svh,840px)] w-full overflow-hidden bg-[#16171a]">
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          fetchPriority="high"
          width={1530}
          height={860}
          className="absolute inset-0 z-0 block h-full w-full object-cover object-center"
        />

        {/* Directional dark matte scrim blending smoothly into #16171a left, top & bottom edge */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,23,26,0.84) 0%, rgba(22,23,26,0.36) 20%, transparent 40%, rgba(22,23,26,0.25) 85%, #16171a 100%), linear-gradient(90deg, #16171a 0%, rgba(22,23,26,0.88) 28%, rgba(22,23,26,0.45) 54%, transparent 82%)',
          }}
          aria-hidden="true"
        />

        {/* Hero Copy Overlay */}
        <div className="relative z-[2] mx-auto flex h-full max-w-7xl items-center px-4 pb-10 pt-20 sm:px-6 lg:px-8 lg:pt-[118px]">
          <div className="max-w-xl">
            <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.16em] text-red-500">
              {HERO_DATA.eyebrow}
            </p>

            <h1 className="mt-3 text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.45rem]">
              <span className="block text-white">{HERO_DATA.titleLine1}</span>
              <span className="block text-red-500">{HERO_DATA.titleHighlight}</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
              {HERO_DATA.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to={HERO_DATA.primaryHref}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-red-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition-colors hover:bg-white hover:text-[#111111]"
              >
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-white pb-0.5 text-sm font-bold text-white transition-colors hover:border-red-500 hover:text-red-400"
              >
                <span>{HERO_DATA.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
