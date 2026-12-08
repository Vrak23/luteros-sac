import { BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SECTORS } from '../data/luterosData';
import { LuterosLogo } from './LuterosLogo';

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer>
      <button
        type="button"
        onClick={scrollTop}
        className="block w-full border-t border-white/10 bg-[#1b1d22] py-3.5 text-center text-xs font-semibold text-zinc-300 transition-colors hover:bg-[#23262d] hover:text-white"
      >
        Inicio de Página
      </button>

      <div className="bg-[#0e0f12] text-zinc-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 text-center md:grid-cols-3 md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <LuterosLogo variant="dark" className="h-9 w-auto" />
              <span
                className="mt-1.5 flex h-1.5 w-36 items-center justify-between"
                aria-hidden="true"
              >
                <span className="h-2 w-px bg-red-600" />
                <span className="h-px flex-1 bg-red-600/80" />
                <span className="h-2 w-px bg-red-600" />
              </span>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-400">
                Somos especialistas en gestión integral de proyectos, remodelación de cocinas, closets empotrados, dormitorios e implementación corporativa a medida en el Perú.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-base font-semibold text-red-500">Empresa</h2>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-zinc-300">
                <li>
                  <Link to="/nosotros" className="hover:text-red-400">
                    Misión, Visión y Valores
                  </Link>
                </li>
                <li>
                  <Link to="/nosotros" className="hover:text-red-400">
                    Política de “Libro Abierto”
                  </Link>
                </li>
                <li>
                  <Link to="/servicios" className="hover:text-red-400">
                    Proceso de Fabricación 3D
                  </Link>
                </li>
                <li>
                  <Link to="/proyectos" className="hover:text-red-400">
                    Cobertura en Lima y Perú
                  </Link>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <h2 className="text-base font-semibold text-red-500">Navegación</h2>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-zinc-300">
                <li>
                  <Link to="/servicios?cat=cat-cocinas" className="hover:text-red-400">
                    Remodelación de Cocinas
                  </Link>
                </li>
                <li>
                  <Link to="/servicios?cat=cat-closets" className="hover:text-red-400">
                    Closets Empotrados y Dormitorios
                  </Link>
                </li>
                <li>
                  <Link to="/proyectos" className="hover:text-red-400">
                    Proyecto Cocina San Luis
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cotizar"
                    className="inline-flex items-center justify-center gap-1.5 hover:text-red-400"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
                    <span>Cotizar Proyecto</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-y border-white/10 py-6">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="rounded-lg border border-white/15 bg-[#16171a] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-200"
                >
                  {sector}
                </span>
              ))}
              <span className="rounded-lg bg-red-600 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Diseño 3D
              </span>
              <span className="rounded-lg border border-white/15 bg-[#16171a] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-200">
                Libro Abierto
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-zinc-400 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-4 font-bold text-white">
              <a href={`tel:+${COMPANY_INFO.phoneIntl}`} className="hover:text-red-400">
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="text-zinc-600">·</span>
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-red-400">
                {COMPANY_INFO.email}
              </a>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-300">{COMPANY_INFO.website}</span>
            </div>

            <div className="flex items-center gap-3 sm:pr-16">
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <ShieldCheck className="h-4 w-4 text-red-500" aria-hidden="true" />
                <span>Hecho en Perú</span>
              </span>
              <span className="text-zinc-600">|</span>
              <span>
                © {COMPANY_INFO.year} | {COMPANY_INFO.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
