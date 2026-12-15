import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SECTORS } from '../data/luterosData';
import { LuterosLogo } from './LuterosLogo';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer>
      <div className="border-t border-white/10 bg-[#0e0f12] text-zinc-300">
        <Reveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 text-center md:grid-cols-3 md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <LuterosLogo variant="dark" className="h-9 w-auto" />
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-zinc-400">
                Especialistas en gestión integral de proyectos, remodelación de cocinas, closets empotrados, dormitorios e implementación corporativa a medida en el Perú.
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold text-red-600">Empresa</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-zinc-300">
                <li>
                  <Link to="/nosotros#mision-vision" className="hover:text-red-600">
                    Misión, Visión y Enfoque
                  </Link>
                </li>
                <li>
                  <Link to="/nosotros#valores" className="hover:text-red-600">
                    Política de “Libro Abierto”
                  </Link>
                </li>
                <li>
                  <Link to="/proyectos#proceso" className="hover:text-red-600">
                    Proceso de Fabricación 3D
                  </Link>
                </li>
                <li>
                  <Link to="/cotizar#faq" className="hover:text-red-600">
                    Preguntas frecuentes
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-red-600">Navegación</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] font-medium text-zinc-300">
                <li>
                  <Link to="/servicios?cat=cat-cocinas" className="hover:text-red-600">
                    Remodelación de Cocinas
                  </Link>
                </li>
                <li>
                  <Link to="/servicios?cat=cat-closets" className="hover:text-red-600">
                    Closets Empotrados y Dormitorios
                  </Link>
                </li>
                <li>
                  <Link to="/proyectos" className="hover:text-red-600">
                    Proyecto Cocina San Luis
                  </Link>
                </li>
                <li>
                  <Link to="/cotizar" className="hover:text-red-600">
                    Cotizar Proyecto
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-y border-white/10 py-5">
            <p className="text-center text-[13px] font-semibold tracking-wide text-zinc-400">
              <span className="text-zinc-200">Sectores:</span>{' '}
              {SECTORS.join(' · ')}
              <span className="mx-2 text-zinc-600" aria-hidden="true">|</span>
              <span className="text-zinc-200">Diseño 3D previo · Libro Abierto</span>
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 pb-16 text-[13px] text-zinc-400 sm:flex-row sm:pb-0">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-bold text-white">
              <a href={`tel:+${COMPANY_INFO.phoneIntl}`} className="hover:text-red-600">
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">·</span>
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-red-600">
                {COMPANY_INFO.email}
              </a>
              <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">·</span>
              <span className="text-zinc-300">{COMPANY_INFO.website}</span>
            </div>

            <div className="flex items-center gap-3 sm:pr-32">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <ShieldCheck className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>Hecho en Perú</span>
              </span>
              <span className="text-zinc-600">|</span>
              <span>
                © {COMPANY_INFO.year} | {COMPANY_INFO.name}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
