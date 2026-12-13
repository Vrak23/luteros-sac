import { Box, CircleDot, Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_DATA } from '../data/luterosData';

const FEATURE_ICONS = [Compass, Box, ShieldCheck] as const;

const CORNER_POSITIONS = [
  'left-2.5 top-2',
  'right-2.5 top-2',
  'bottom-2 left-2.5',
  'bottom-2 right-2.5',
] as const;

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

        {/* Scrim concentrates behind the left-aligned panel while keeping the right side open */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,23,26,0.62) 0%, rgba(22,23,26,0.12) 28%, rgba(22,23,26,0.05) 62%, rgba(22,23,26,0.55) 90%, #16171a 100%), linear-gradient(90deg, rgba(22,23,26,0.94) 0%, rgba(22,23,26,0.82) 38%, rgba(22,23,26,0.22) 58%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-[2] mx-auto flex min-h-[clamp(620px,100svh,900px)] max-w-7xl items-center px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pt-24">
          <div className="relative w-full max-w-[33rem] overflow-hidden rounded-xl border border-white/12 bg-[#141518]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            {/* Crimson vertical left accent bar */}
            <span
              className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-red-600 shadow-[0_0_16px_rgba(220,38,38,0.65)]"
              aria-hidden="true"
            />

            {/* Subtle concentric architectural drafting rings (Diagram inspiration) */}
            <svg
              viewBox="0 0 420 360"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <circle cx="310" cy="185" r="78" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
              <circle
                cx="310"
                cy="185"
                r="134"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle cx="310" cy="185" r="192" fill="none" stroke="rgba(220,38,38,0.12)" strokeWidth="1" />
              <circle cx="310" cy="185" r="252" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="310" y1="0" x2="310" y2="360" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="40" y1="185" x2="420" y2="185" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </svg>

            {/* Drafting corner crosshairs */}
            {CORNER_POSITIONS.map((pos) => (
              <svg
                key={pos}
                viewBox="0 0 10 10"
                className={`pointer-events-none absolute h-2.5 w-2.5 text-white/25 ${pos}`}
                aria-hidden="true"
              >
                <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
              </svg>
            ))}

            <div className="relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600 sm:text-xs">
                {HERO_DATA.eyebrow}
              </p>

              <h1 className="font-anton mt-3 text-[2.35rem] leading-[1.04] tracking-[0.02em] sm:text-[3rem] lg:text-[3.25rem]">
                <span className="text-white">{HERO_DATA.titleLine1} </span>
                <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                  {HERO_DATA.titleLine1Accent}
                </span>
                <span className="mt-1 block text-red-600">{HERO_DATA.titleHighlight}</span>
              </h1>

              <ul className="mt-5 space-y-3" aria-label="Pilares del servicio">
                {HERO_DATA.features.map((feature, index) => {
                  const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
                  return (
                    <li key={feature} className="flex items-center gap-3 text-[13px] font-medium text-zinc-200 sm:text-sm">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-red-600/45 bg-red-600/10 text-red-600">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={HERO_DATA.primaryHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_28px_-8px_rgba(220,38,38,0.65)] transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
                >
                  <CircleDot className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{HERO_DATA.primaryCta}</span>
                </Link>

                <Link
                  to="/servicios"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-bold text-white transition-[border-color,background-color,transform] duration-150 ease-out hover:border-white/50 hover:bg-white/10 active:scale-[0.97]"
                >
                  {HERO_DATA.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
