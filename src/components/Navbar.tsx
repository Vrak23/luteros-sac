import { useEffect, useState } from 'react';
import { FileText, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../data/luterosData';
import { LuterosLogo } from './LuterosLogo';

const PAGE_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/nosotros', label: 'Nosotros' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { pathname, search } = useLocation();

  // The drawer is open only for the path it was opened on, so any navigation closes it
  const menuOpen = openPath === pathname;
  const hasServiceCategory =
    pathname === '/servicios' && Boolean(new URLSearchParams(search).get('cat'));
  const isHeroBackdrop =
    pathname === '/' ||
    pathname === '/nosotros' ||
    pathname === '/proyectos' ||
    (pathname === '/servicios' && !hasServiceCategory);
  const transparentOverHero = isHeroBackdrop && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        transparentOverHero
          ? 'bg-transparent text-white'
          : 'border-b border-white/10 bg-[#16171a]/95 text-white backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="LUTEROS Construcción Integral, inicio" className="flex shrink-0 items-center">
            <LuterosLogo variant="dark" className="h-9 w-auto sm:h-10" />
          </Link>

          <nav aria-label="Navegación de páginas" className="hidden items-center gap-9 lg:flex">
            {PAGE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-bold uppercase tracking-wider transition-colors duration-150 ${
                    isActive
                      ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-red-600'
                      : 'text-zinc-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <a
              href={`tel:+${COMPANY_INFO.phoneIntl}`}
              className="hidden min-h-11 items-center gap-1.5 text-[13px] font-bold text-white transition-colors hover:text-red-600 md:inline-flex"
            >
              <Phone className="h-4 w-4 text-red-600" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/cotizar"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-none bg-red-600 px-5 py-2 text-[13px] font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Cotizar</span>
            </Link>

            <button
              type="button"
              onClick={() => setOpenPath(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-none text-white transition-colors hover:bg-white/10 active:scale-[0.95] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#16171a] px-4 pb-5 pt-3 text-white lg:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {PAGE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-none px-4 text-sm font-bold ${
                    isActive
                      ? 'bg-red-600/20 text-red-600'
                      : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a
            href={`tel:+${COMPANY_INFO.phoneIntl}`}
            className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-none border border-white/20 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4 text-red-600" aria-hidden="true" />
            <span>Llamar {COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      )}
    </header>
  );
}
