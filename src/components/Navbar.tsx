import { useEffect, useState } from 'react';
import { FileText, Menu, Phone, Search, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../data/luterosData';
import { LuterosLogo } from './LuterosLogo';

const PAGE_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/cotizar', label: 'Cotizar' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHome = pathname === '/';
  const transparentOverHero = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.toLowerCase().trim();
    if (!q) return;

    if (q.includes('san luis') || q.includes('proyecto') || q.includes('obra')) {
      navigate('/proyectos');
    } else if (q.includes('nosotros') || q.includes('mision') || q.includes('vision')) {
      navigate('/nosotros');
    } else if (q.includes('cotiz') || q.includes('precio') || q.includes('duda')) {
      navigate('/cotizar');
    } else if (q.includes('closet')) {
      navigate('/servicios?cat=cat-closets');
    } else if (q.includes('dormitorio') || q.includes('tocador')) {
      navigate('/servicios?cat=cat-dormitorios');
    } else if (q.includes('oficina')) {
      navigate('/servicios?cat=cat-oficinas');
    } else {
      navigate('/servicios');
    }
    setSearchQuery('');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        transparentOverHero
          ? 'bg-transparent text-white'
          : 'border-b border-white/10 bg-[#16171a]/95 text-white shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-16 grid-cols-3 items-center gap-3">
          {/* Left: Quick Search */}
          <div className="flex items-center">
            <form onSubmit={handleSearchSubmit} className="hidden w-full max-w-56 lg:block">
              <label htmlFor="header-search" className="sr-only">
                Buscar mueble o servicio
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-2.5 h-4 w-4 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  id="header-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cocina, closet, oficina..."
                  className="w-full rounded-full border border-white/15 bg-white/10 py-1.5 pl-8 pr-3 text-xs font-medium text-white placeholder:text-zinc-400 backdrop-blur-xs focus:border-red-500 focus:bg-[#111215]"
                />
              </div>
            </form>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex flex-col items-center justify-center">
            <Link to="/" className="group flex flex-col items-center">
              <LuterosLogo variant="dark" className="h-8 w-auto sm:h-9" />
              <span
                className="mt-1 hidden h-1.5 w-36 items-center justify-between sm:flex"
                aria-hidden="true"
              >
                <span className="h-2 w-px bg-red-600" />
                <span className="h-px flex-1 bg-red-600/80" />
                <span className="h-2 w-px bg-red-600" />
              </span>
            </Link>
          </div>

          {/* Right: Phone & Cotizar */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <a
              href={`tel:+${COMPANY_INFO.phoneIntl}`}
              className="hidden items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-red-400 md:inline-flex"
            >
              <Phone className="h-4 w-4 text-red-500" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/cotizar"
              className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-white hover:text-[#111111]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cotizar</span>
            </Link>
          </div>
        </div>

        {/* Row 2: 5-Page Navigation Tabs */}
        <nav
          aria-label="Navegación de páginas"
          className={`hidden items-center justify-center gap-8 py-2.5 lg:flex ${
            transparentOverHero ? '' : 'border-t border-white/10'
          }`}
        >
          {PAGE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:bg-red-600'
                    : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#16171a] px-4 pb-5 pt-3 text-white lg:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {PAGE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-bold ${
                    isActive
                      ? 'bg-red-600/20 text-red-400'
                      : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
            <a
              href={`tel:+${COMPANY_INFO.phoneIntl}`}
              className="flex-1 rounded-full border border-white/20 py-2.5 text-center text-xs font-bold text-white"
            >
              Llamar {COMPANY_INFO.phoneDisplay}
            </a>
            <Link
              to="/cotizar"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-full bg-red-600 py-2.5 text-center text-xs font-bold text-white"
            >
              Cotizar ahora
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
