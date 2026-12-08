import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { CATEGORIES, COMPANY_INFO, QUOTE_DISTRICTS } from '../data/luterosData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  preselectedService: string;
  embedded?: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({ preselectedService, embedded = false }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || CATEGORIES[0].name);
  const [district, setDistrict] = useState(QUOTE_DISTRICTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusNote, setStatusNote] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const reveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'fullName' && trimmed.length < 2) {
      return 'Ingresa tu nombre o empresa (mínimo 2 caracteres).';
    }
    if (field === 'phone' && trimmed.replace(/\D/g, '').length < 7) {
      return 'Ingresa un número de teléfono o WhatsApp válido.';
    }
    if (field === 'message' && trimmed.length < 6) {
      return 'Indica brevemente el mueble, ambiente o medidas aproximadas.';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    if (!value) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (statusNote) setStatusNote('');
  };

  const buildSummaryMessage = () =>
    [
      `Hola *${COMPANY_INFO.name}*, deseo cotizar un proyecto:`,
      `• *Nombre:* ${fullName.trim()}`,
      `• *Teléfono:* ${phone.trim()}`,
      `• *Especialidad:* ${service}`,
      `• *Ubicación:* ${district}`,
      `• *Detalle:* ${message.trim()}`,
    ].join('\n');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      fullName: validateField('fullName', fullName),
      phone: validateField('phone', phone),
      message: validateField('message', message),
    };
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const url = `https://wa.me/${COMPANY_INFO.phoneIntl}?text=${encodeURIComponent(
      buildSummaryMessage()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatusNote('Abriendo WhatsApp con el resumen de tu cotización...');
  };

  const handleEmailFallback = () => {
    const subject = `Cotización ${service} — ${fullName.trim() || 'Web LUTEROS'}`;
    const body = buildSummaryMessage().replace(/\*/g, '');
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const formElement = (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      className="rounded-3xl border border-white/10 bg-[#1d1f24] p-6 sm:p-10"
    >
      <div className={embedded ? 'text-left' : 'text-center'}>
        <p className="font-helvetica text-[11px] font-bold uppercase tracking-[0.18em] text-red-500">
          Cotización directa
        </p>
        <h2 id="contact-form-title" className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
          Solicita la cotización de <span className="text-red-500">tu proyecto</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Coordinamos levantamiento de medidas al{' '}
          <strong className="font-bold text-white">{COMPANY_INFO.phoneDisplay}</strong>.
        </p>
      </div>

      <div className="mt-7 space-y-4">
        <div>
          <label htmlFor="quote-name" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Nombre completo o empresa <span className="text-red-500" aria-hidden="true">*</span>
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
            className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-500"
          />
          {errors.fullName && (
            <p id="quote-name-error" className="mt-1 text-xs font-semibold text-red-400">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Celular / WhatsApp <span className="text-red-500" aria-hidden="true">*</span>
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
            placeholder="Ej. 999 888 777"
            className="field-control min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-500"
          />
          {errors.phone && (
            <p id="quote-phone-error" className="mt-1 text-xs font-semibold text-red-400">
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
            onChange={(e) => setService(e.target.value)}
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
            Distrito o ciudad
          </label>
          <select
            id="quote-district"
            name="district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white"
          >
            {QUOTE_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quote-message" className="mb-1.5 block text-sm font-bold text-zinc-200">
            Medidas aproximadas o detalles <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="quote-message"
            name="message"
            rows={4}
            required
            enterKeyHint="done"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            onBlur={(e) => handleBlur('message', e.target.value)}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'quote-message-error' : undefined}
            placeholder="Ej. Cocina en L de 3.2m x 2.4m con tablero de cuarzo, o closet empotrado de 2.6m..."
            className="field-control w-full rounded-xl border border-white/15 bg-[#121316] px-4 py-3 text-base text-white placeholder:text-zinc-500"
          />
          {errors.message && (
            <p id="quote-message-error" className="mt-1 text-xs font-semibold text-red-400">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-white hover:text-[#111111]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enviar Cotización por WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={handleEmailFallback}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#121316] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-red-500"
        >
          <Send className="h-4 w-4 text-red-500" aria-hidden="true" />
          <span>Enviar por Correo</span>
        </button>
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-center text-xs font-bold text-emerald-400">
        {statusNote}
      </p>
    </form>
  );

  if (embedded) return formElement;

  return (
    <section id="cotizar" className="border-t border-white/10 bg-[#16171a] py-16 lg:py-20">
      <div
        ref={reveal.ref}
        className={`mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 ${reveal.className}`}
      >
        {formElement}
      </div>
    </section>
  );
}
