import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/luterosData';

export function WhatsAppFloat() {
  const href = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
    'Hola LUTEROS S.A.C., estoy visitando su web y deseo cotizar un mueble o proyecto a medida.'
  )}`;

  return (
    <div className="group fixed bottom-4 right-4 z-50 flex items-center gap-2.5">
      {/* Tooltip revealed cleanly on hover/focus so it does not cover page content */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-none hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#16171a] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 sm:inline-flex"
      >
        <span className="h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />
        <span>¡Estamos online!</span>
      </a>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir WhatsApp de ${COMPANY_INFO.name}`}
        className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6 fill-white/15" aria-hidden="true" />
        <span
          className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-extrabold text-white shadow"
          aria-hidden="true"
        >
          1
        </span>
      </a>
    </div>
  );
}
