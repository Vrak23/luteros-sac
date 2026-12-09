import { Link } from 'react-router-dom';
import { HERO_DATA } from '../data/luterosData';

export function Hero() {
  return (
    <section id="inicio" className="-mt-16 bg-[#16171a]">
      <div className="relative min-h-[clamp(620px,100svh,900px)] w-full overflow-hidden bg-[#16171a]">
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          fetchPriority="high"
          width={1025}
          height={1025}
          className="absolute inset-0 z-0 block h-full w-full object-cover [object-position:center_62%]"
        />

        {/* Scrim concentrates behind the left-aligned text (0-42%) while keeping the right side open */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,23,26,0.62) 0%, rgba(22,23,26,0.12) 28%, rgba(22,23,26,0.05) 62%, rgba(22,23,26,0.55) 90%, #16171a 100%), linear-gradient(90deg, rgba(22,23,26,0.94) 0%, rgba(22,23,26,0.84) 36%, rgba(22,23,26,0.22) 56%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-[2] mx-auto flex min-h-[clamp(620px,100svh,900px)] max-w-7xl items-center px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pt-24">
          <div className="max-w-xl">
            <h1 className="text-4xl font-black leading-[1.06] tracking-tight text-[#ff4245] sm:text-5xl lg:text-[3.45rem]">
              {HERO_DATA.titleLine1} {HERO_DATA.titleHighlight}
            </h1>

            <p className="mt-4 max-w-md text-[15px] font-medium leading-relaxed text-white sm:text-base">
              {HERO_DATA.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={HERO_DATA.primaryHref}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-red-600 px-7 py-3 text-sm font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
              >
                {HERO_DATA.primaryCta}
              </Link>

              <Link
                to="/servicios"
                className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-white transition-[border-color,background-color,transform] duration-150 ease-out hover:border-white hover:bg-white/10 active:scale-[0.97]"
              >
                {HERO_DATA.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
