import { useState } from 'react';
import { Globe, Mail, MapPin, Minus, Phone, Plus } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { BRAND_PHOTOS, COMPANY_INFO, FAQS } from '../data/luterosData';

export function QuotePage() {
  const location = useLocation();
  const state = (location.state as { service?: string } | null) ?? null;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <section className="border-b border-white/10 bg-[#121316] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Cotizar Proyecto y Contacto
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Envíanos las medidas aproximadas o solicita una visita técnica con el equipo de {COMPANY_INFO.name}
          </p>
        </div>
      </section>

      <section className="bg-[#16171a] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Quote form leads first on mobile (<lg) so users reach the primary conversion action immediately */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <ContactSection
              key={state?.service ?? 'default'}
              preselectedService={state?.service ?? ''}
              embedded
            />
          </div>

          <div className="order-2 space-y-4 lg:order-1 lg:col-span-5">
            <a
              href={`https://wa.me/${COMPANY_INFO.phoneIntl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift flex items-center gap-4 rounded-[16px] border border-white/10 bg-[#1d1f24] p-5 transition-[transform,border-color] duration-150 ease-out hover:border-red-500 active:scale-[0.985]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  WhatsApp y Consultas Directas
                </p>
                <p className="text-lg font-extrabold text-white">{COMPANY_INFO.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover-lift flex items-center gap-4 rounded-[16px] border border-white/10 bg-[#1d1f24] p-5 transition-[transform,border-color] duration-150 ease-out hover:border-red-500 active:scale-[0.985]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#111215] text-red-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Correo Corporativo
                </p>
                <p className="text-base font-bold text-white">{COMPANY_INFO.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-[16px] border border-white/10 bg-[#1d1f24] p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#111215] text-red-400">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Web y Cobertura
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-bold text-white">
                  <span>{COMPANY_INFO.website}</span>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span>{COMPANY_INFO.location}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="relative h-60 overflow-hidden rounded-[16px] border border-white/10 bg-[#111215]">
              <img
                src={BRAND_PHOTOS.workshopAssemble}
                alt="Armado especializado de muebles a medida en taller LUTEROS S.A.C."
                loading="lazy"
                className="block h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-[12px] border border-white/15 bg-[#16171a]/92 px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <p className="text-sm font-extrabold text-white">Visita técnica y diseño 3D previo</p>
                <p className="text-[13px] text-zinc-300">Fabricación en taller propio · Lima Metropolitana y Perú</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-white/10 bg-[#121316] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-white">
                Preguntas frecuentes antes de cotizar
              </h2>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-zinc-300">
                Resolvemos las dudas habituales sobre visitas de medición, materiales, diseño 3D y nuestra política de Libro Abierto.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const expanded = openFaq === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={faq.q} className="rounded-[16px] border border-white/10 bg-[#1d1f24]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(expanded ? null : idx)}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] active:scale-[0.995]"
                    >
                      <span className="text-sm font-extrabold text-white sm:text-[15px]">{faq.q}</span>
                      <span className="shrink-0 text-red-400">
                        {expanded ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {expanded && (
                      <div
                        id={panelId}
                        className="border-t border-white/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <p className="max-w-[65ch]">{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
