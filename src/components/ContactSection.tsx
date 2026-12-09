import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Ruler, Send, ShieldCheck } from 'lucide-react';
import { CATEGORIES, COMPANY_INFO, QUOTE_DISTRICTS } from '../data/luterosData';

interface ContactSectionProps {
  preselectedService: string;
  embedded?: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  district?: string;
  customCity?: string;
  message?: string;
}

interface DraftState {
  fullName: string;
  phone: string;
  service: string;
  district: string;
  customCity: string;
  noMeasuresYet: boolean;
  message: string;
}

const DRAFT_STORAGE_KEY = 'luteros_quote_draft_v1';

function readSavedDraft(): Partial<DraftState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<DraftState>) : {};
  } catch {
    return {};
  }
}

export function ContactSection({ preselectedService, embedded = false }: ContactSectionProps) {
  const initialDraft = readSavedDraft();

  const [fullName, setFullName] = useState(initialDraft.fullName ?? '');
  const [phone, setPhone] = useState(initialDraft.phone ?? '');
  const [service, setService] = useState(
    preselectedService || initialDraft.service || CATEGORIES[0].name
  );
  const [district, setDistrict] = useState(initialDraft.district ?? '');
  const [customCity, setCustomCity] = useState(initialDraft.customCity ?? '');
  const [noMeasuresYet, setNoMeasuresYet] = useState(Boolean(initialDraft.noMeasuresYet));
  const [message, setMessage] = useState(initialDraft.message ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormErrors, boolean>>>({});
  const [submissionState, setSubmissionState] = useState<{
    type: 'whatsapp' | 'whatsapp-blocked' | 'email';
    text: string;
    whatsappUrl: string;
    summary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const districtRef = useRef<HTMLSelectElement>(null);
  const customCityRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const draft: DraftState = {
        fullName,
        phone,
        service,
        district,
        customCity,
        noMeasuresYet,
        message,
      };
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [fullName, phone, service, district, customCity, noMeasuresYet, message]);

  const needsCustomCity = district === 'Provincia / Otro distrito';

  const validateField = (
    field: keyof FormErrors,
    value: string,
    overrideNoMeasures = noMeasuresYet,
    overrideDistrict = district
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === 'fullName' && trimmed.length < 2) {
      return 'Ingresa tu nombre o empresa (mínimo 2 caracteres).';
    }
    if (field === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      const repeatedDigit = /^(\d)\1+$/.test(digits);
      if (digits.length < 7 || repeatedDigit || (digits.startsWith('9') && digits.length < 9)) {
        return 'Ingresa un celular de 9 dígitos o teléfono fijo válido (ej. 904 194 335).';
      }
    }
    if (field === 'district' && !trimmed) {
      return 'Selecciona el distrito o ciudad de tu proyecto.';
    }
    if (field === 'customCity' && overrideDistrict === 'Provincia / Otro distrito' && trimmed.length < 2) {
      return 'Indica la ciudad o distrito donde se realizará el proyecto.';
    }
    if (field === 'message' && !overrideNoMeasures && trimmed.length < 6) {
      return 'Indica medidas aproximadas o marca "Aún no tengo medidas exactas".';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submissionState) setSubmissionState(null);
  };

  const buildSummaryMessage = () => {
    const locationLabel =
      needsCustomCity && customCity.trim() ? `${district} (${customCity.trim()})` : district;
    const detailLine = noMeasuresYet
      ? message.trim()
        ? `Solicita visita de medición en obra. Nota: ${message.trim()}`
        : 'Solicita visita técnica de levantamiento de medidas en obra.'
      : message.trim();

    return [
      `Hola *${COMPANY_INFO.name}*, deseo cotizar un proyecto:`,
      `• *Nombre:* ${fullName.trim()}`,
      `• *Teléfono:* ${phone.trim()}`,
      `• *Especialidad:* ${service}`,
      `• *Ubicación:* ${locationLabel}`,
      `• *Detalle:* ${detailLine}`,
    ].join('\n');
  };

  const runFullValidation = (): boolean => {
    const nextErrors: FormErrors = {
      fullName: validateField('fullName', fullName),
      phone: validateField('phone', phone),
      district: validateField('district', district),
      customCity: validateField('customCity', customCity),
      message: validateField('message', message),
    };
    setErrors(nextErrors);
    setTouched({
      fullName: true,
      phone: true,
      district: true,
      customCity: true,
      message: true,
    });

    if (nextErrors.fullName) {
      nameRef.current?.focus();
      return false;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return false;
    }
    if (nextErrors.district) {
      districtRef.current?.focus();
      return false;
    }
    if (nextErrors.customCity) {
      customCityRef.current?.focus();
      return false;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!runFullValidation()) return;

    const summary = buildSummaryMessage();
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
      summary
    )}`;
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (popup) {
      setSubmissionState({
        type: 'whatsapp',
        text: 'Resumen listo en WhatsApp. Si no se abrió la pestaña, usa el enlace directo o copia el resumen.',
        whatsappUrl,
        summary,
      });
    } else {
      setSubmissionState({
        type: 'whatsapp-blocked',
        text: 'Tu navegador bloqueó la ventana emergente. Ábrelo desde el botón directo o copia el resumen.',
        whatsappUrl,
        summary,
      });
    }
  };

  const handleEmailFallback = () => {
    if (!runFullValidation()) return;

    const summary = buildSummaryMessage();
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
      summary
    )}`;
    const subject = `Cotización ${service} — ${fullName.trim()}`;
    const body = summary.replace(/\*/g, '');
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmissionState({
      type: 'email',
      text: `Intentando abrir tu gestor de correo hacia ${COMPANY_INFO.email}. También puedes copiar el resumen aquí.`,
      whatsappUrl,
      summary,
    });
  };

  const handleCopySummary = async () => {
    if (!submissionState) return;
    try {
      await navigator.clipboard.writeText(submissionState.summary.replace(/\*/g, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const formElement = (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      className="rounded-3xl border border-white/10 bg-[#1d1f24] p-6 sm:p-10"
    >
      <div className={embedded ? 'text-left' : 'text-center'}>
        <h2 id="contact-form-title" className="text-2xl font-extrabold text-white sm:text-3xl">
          Solicita la cotización de <span className="text-red-500">tu proyecto</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          Coordinamos visita técnica y propuesta 3D al{' '}
          <strong className="font-bold text-white">{COMPANY_INFO.phoneDisplay}</strong>.
        </p>
      </div>

      <div className="mt-7 space-y-4">
        <div>
          <label htmlFor="quote-name" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Nombre completo o empresa <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id="quote-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError('fullName');
            }}
            onBlur={(e) => handleBlur('fullName', e.target.value)}
            aria-invalid={errors.fullName ? 'true' : undefined}
            aria-describedby={errors.fullName ? 'quote-name-error' : undefined}
            placeholder="Tu nombre o razón social"
            className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-400"
          />
          {errors.fullName && (
            <p id="quote-name-error" className="mt-1.5 text-xs font-semibold text-red-400">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Celular / WhatsApp <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            ref={phoneRef}
            id="quote-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            onBlur={(e) => handleBlur('phone', e.target.value)}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
            placeholder="Ej. 904 194 335"
            className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-400"
          />
          {errors.phone && (
            <p id="quote-phone-error" className="mt-1.5 text-xs font-semibold text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-service" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Ambiente o servicio a cotizar
          </label>
          <select
            id="quote-service"
            name="service"
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              if (submissionState) setSubmissionState(null);
            }}
            className="min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white"
          >
            {preselectedService &&
              !CATEGORIES.some((c) => c.name === preselectedService) && (
                <option value={preselectedService}>{preselectedService}</option>
              )}
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="Proyecto Cocina San Luis (Similar)">
              Remodelación integral tipo Cocina San Luis
            </option>
            <option value="Proyecto Hogar – Residencial">Proyecto Hogar – Residencial</option>
            <option value="Proyecto Oficinas – Corporativo">Proyecto Oficinas – Corporativo</option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-district" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Distrito o ciudad <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <select
            ref={districtRef}
            id="quote-district"
            name="district"
            required
            value={district}
            onChange={(e) => {
              const nextVal = e.target.value;
              setDistrict(nextVal);
              clearFieldError('district');
              if (nextVal !== 'Provincia / Otro distrito') {
                clearFieldError('customCity');
              }
            }}
            onBlur={(e) => handleBlur('district', e.target.value)}
            aria-invalid={errors.district ? 'true' : undefined}
            aria-describedby={errors.district ? 'quote-district-error' : undefined}
            className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white"
          >
            <option value="">Selecciona tu distrito o ciudad</option>
            {QUOTE_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
          {errors.district && (
            <p id="quote-district-error" className="mt-1.5 text-xs font-semibold text-red-400">
              {errors.district}
            </p>
          )}
        </div>

        {needsCustomCity && (
          <div>
            <label htmlFor="quote-custom-city" className="mb-1.5 block text-sm font-bold text-zinc-200">
              Ciudad o distrito específico <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              ref={customCityRef}
              id="quote-custom-city"
              name="customCity"
              type="text"
              required
              value={customCity}
              onChange={(e) => {
                setCustomCity(e.target.value);
                clearFieldError('customCity');
              }}
              onBlur={(e) => handleBlur('customCity', e.target.value)}
              aria-invalid={errors.customCity ? 'true' : undefined}
              aria-describedby={errors.customCity ? 'quote-custom-city-error' : undefined}
              placeholder="Ej. Arequipa, Trujillo, Chorrillos..."
              className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-400"
            />
            {errors.customCity && (
              <p id="quote-custom-city-error" className="mt-1.5 text-xs font-semibold text-red-400">
                {errors.customCity}
              </p>
            )}
          </div>
        )}

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="quote-message" className="text-sm font-bold text-zinc-200">
              Medidas aproximadas o detalles{' '}
              {!noMeasuresYet && <span className="text-red-400" aria-hidden="true">*</span>}
            </label>

            <button
              type="button"
              onClick={() => {
                const next = !noMeasuresYet;
                setNoMeasuresYet(next);
                if (next) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                } else if (touched.message) {
                  setErrors((prev) => ({
                    ...prev,
                    message: validateField('message', message, false),
                  }));
                }
              }}
              aria-pressed={noMeasuresYet}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                noMeasuresYet
                  ? 'border-red-500 bg-red-600/20 text-white'
                  : 'border-white/15 bg-[#121316] text-zinc-300 hover:border-white/35'
              }`}
            >
              <Ruler className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              <span>Aún no tengo medidas exactas</span>
            </button>
          </div>

          <textarea
            ref={messageRef}
            id="quote-message"
            name="message"
            rows={4}
            required={!noMeasuresYet}
            enterKeyHint="done"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            onBlur={(e) => handleBlur('message', e.target.value)}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'quote-message-error' : undefined}
            placeholder={
              noMeasuresYet
                ? 'Opcional: cuéntanos qué ambiente quieres remodelar o cuándo podemos visitarte.'
                : 'Ej. Cocina en L de 3.2m x 2.4m con tablero de cuarzo, o closet empotrado de 2.6m...'
            }
            className="field-control w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-400"
          />
          {errors.message && (
            <p id="quote-message-error" className="mt-1.5 text-xs font-semibold text-red-400">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-extrabold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-[#111111] active:scale-[0.97]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enviar Cotización por WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={handleEmailFallback}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#121316] px-6 py-3 text-sm font-bold text-white transition-[border-color,background-color,transform] duration-150 ease-out hover:border-red-500 active:scale-[0.97]"
        >
          <Send className="h-4 w-4 text-red-400" aria-hidden="true" />
          <span>Enviar por Correo</span>
        </button>
      </div>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-medium text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-red-400" aria-hidden="true" />
          <span>Presupuesto bajo Política Libro Abierto</span>
        </span>
        <span className="text-zinc-500" aria-hidden="true">·</span>
        <span>Diseño 3D previo sin sorpresas</span>
      </p>

      {submissionState && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 rounded-2xl border p-4 text-sm ${
            submissionState.type === 'whatsapp-blocked'
              ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
          }`}
        >
          <p className="font-semibold">{submissionState.text}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <a
              href={submissionState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-500 active:scale-[0.97]"
            >
              <span>Abrir WhatsApp ahora</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 bg-[#121316] px-4 py-2 text-xs font-bold text-white transition-[border-color,transform] duration-150 ease-out hover:border-white active:scale-[0.97]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Resumen copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar resumen</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );

  if (embedded) return formElement;

  return (
    <section id="cotizar" className="border-t border-white/10 bg-[#16171a] py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {formElement}
      </div>
    </section>
  );
}
