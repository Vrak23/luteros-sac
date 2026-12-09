import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/luterosData';

export function WhatsAppFloat() {
  const href = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
    'Hola LUTEROS S.A.C., estoy visitando su web y deseo cotizar un mueble o proyecto a medida.'
  )}`;

  return (
    <div className="group fixed bottom-4 right-4 z-50 flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="pointer-events-none hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#16171a] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-150 ease-out translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 sm:inline-flex"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span>Escribir por WhatsApp</span>
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir por WhatsApp a ${COMPANY_INFO.name}`}
        className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-150 ease-out hover:scale-105 active:scale-[0.95]"
      >
        <MessageCircle className="h-6 w-6 fill-white/15" aria-hidden="true" />
      </a>
    </div>
  );
}
