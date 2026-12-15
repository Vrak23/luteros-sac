import { ArrowUp, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/luterosData';

export function WhatsAppFloat() {
  const href = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
    'Hola LUTEROS S.A.C., estoy visitando su web y deseo cotizar un mueble o proyecto a medida.'
  )}`;

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5">
      <div className="group/top relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-0 mb-2.5 hidden whitespace-nowrap rounded-none border border-white/15 bg-[#16171a] px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-150 ease-out translate-y-1 group-hover/top:translate-y-0 group-hover/top:opacity-100 group-focus-within/top:translate-y-0 group-focus-within/top:opacity-100 sm:inline-flex"
        >
          Inicio de página
        </span>

        <button
          type="button"
          onClick={scrollTop}
          aria-label="Volver al inicio de la página"
          className="flex h-13 w-13 items-center justify-center rounded-none border border-white/15 bg-[#1d1f24] text-white shadow-xl transition-[transform,background-color,border-color] duration-150 ease-out hover:scale-105 hover:border-red-600 hover:bg-red-600 active:scale-[0.95]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="group/wa relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-0 mb-2.5 hidden items-center gap-1.5 whitespace-nowrap rounded-none border border-white/15 bg-[#16171a] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-150 ease-out translate-y-1 group-hover/wa:translate-y-0 group-hover/wa:opacity-100 group-focus-within/wa:translate-y-0 group-focus-within/wa:opacity-100 sm:inline-flex"
        >
          <span className="h-2 w-2 rounded-none bg-emerald-400" />
          <span>Escribir por WhatsApp</span>
        </span>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por WhatsApp a ${COMPANY_INFO.name}`}
          className="relative flex h-13 w-13 items-center justify-center rounded-none bg-[#25D366] text-white shadow-xl transition-transform duration-150 ease-out hover:scale-105 active:scale-[0.95]"
        >
          <MessageCircle className="h-6 w-6 fill-white/15" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
