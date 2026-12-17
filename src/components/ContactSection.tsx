import { FormEvent, useEffect, useState } from 'react';
import { PLAN_OPTIONS } from '../data/makiData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  selectedPlan: string;
  planPulseTick: number;
  onChangeSelectedPlan: (plan: string) => void;
}

interface FormErrors {
  nombre?: string;
  empresa?: string;
  correo?: string;
  telefono?: string;
}

export function ContactSection({
  selectedPlan,
  planPulseTick,
  onChangeSelectedPlan,
}: ContactSectionProps) {
  const reveal = useScrollReveal();
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPlan, setSubmittedPlan] = useState<string | null>(null);
  const [isPlanPulsing, setIsPlanPulsing] = useState(false);

  useEffect(() => {
    if (planPulseTick === 0) return;
    setIsPlanPulsing(false);
    const rafId = window.requestAnimationFrame(() => {
      setIsPlanPulsing(true);
    });
    const timer = window.setTimeout(() => setIsPlanPulsing(false), 1200);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [planPulseTick]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!nombre.trim()) nextErrors.nombre = 'Ingresa tu nombre completo.';
    if (!empresa.trim()) nextErrors.empresa = 'Ingresa el nombre de tu empresa o negocio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.';
    }
    const digits = telefono.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.telefono = 'Ingresa un número de teléfono o WhatsApp válido.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedPlan(null);
    setIsSubmitting(true);

    const chosenPlan = selectedPlan;
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedPlan(chosenPlan);
      setNombre('');
      setEmpresa('');
      setCorreo('');
      setTelefono('');
      setMensaje('');
    }, 650);
  };

  return (
    <section id="contacto" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start`}
        >
          {/* Left Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm mb-2">
                ASESORÍA PERSONALIZADA
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance mb-2.5">
                Agenda tu demo gratuita hoy
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Conversa con un especialista de Maki y descubre cómo simplificar tus ventas, inventarios y facturación electrónica.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-surface-mint text-forest-deep inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-md text-forest-deep">Oficinas Ecuador</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Quito y Latacunga · Atención presencial y remota en todo Ecuador y Perú.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-surface-mint text-forest-deep inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    schedule
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-md text-forest-deep">Horario de atención</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Lunes a Viernes de 08:30 a 18:00 · Soporte técnico continuo.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1 w-full sm:w-auto">
              <a
                href="https://wa.me/593990765575"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-brand text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  chat
                </span>
                <span>Escribir por WhatsApp directo</span>
              </a>
            </div>
          </div>

          {/* Right Lead-Capture Form (Clientify) (7 cols) */}
          <div className="lg:col-span-7">
            <form
              id="clientify-lead-form"
              data-clientify-endpoint="https://api.clientify.net/web-marketing"
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface-neutral border border-light-outline rounded-xl p-5 sm:p-6 md:p-8 flex flex-col gap-4 shadow-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-nombre" className="block font-label text-label-lg text-forest-deep mb-1.5">
                    Nombre completo *
                  </label>
                  <input
                    id="lead-nombre"
                    name="nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (errors.nombre) setErrors((prev) => ({ ...prev, nombre: undefined }));
                    }}
                    placeholder="Ej. Valeria Mendoza"
                    className="w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
                  />
                  {errors.nombre && (
                    <p className="mt-1 font-body text-label-sm text-vertical-go">{errors.nombre}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lead-empresa" className="block font-label text-label-lg text-forest-deep mb-1.5">
                    Empresa o negocio *
                  </label>
                  <input
                    id="lead-empresa"
                    name="empresa"
                    type="text"
                    required
                    value={empresa}
                    onChange={(e) => {
                      setEmpresa(e.target.value);
                      if (errors.empresa) setErrors((prev) => ({ ...prev, empresa: undefined }));
                    }}
                    placeholder="Ej. Café Andino S.A."
                    className="w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
                  />
                  {errors.empresa && (
                    <p className="mt-1 font-body text-label-sm text-vertical-go">{errors.empresa}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-correo" className="block font-label text-label-lg text-forest-deep mb-1.5">
                    Correo electrónico *
                  </label>
                  <input
                    id="lead-correo"
                    name="correo"
                    type="email"
                    required
                    value={correo}
                    onChange={(e) => {
                      setCorreo(e.target.value);
                      if (errors.correo) setErrors((prev) => ({ ...prev, correo: undefined }));
                    }}
                    placeholder="tu@empresa.com"
                    className="w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
                  />
                  {errors.correo && (
                    <p className="mt-1 font-body text-label-sm text-vertical-go">{errors.correo}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lead-telefono" className="block font-label text-label-lg text-forest-deep mb-1.5">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="lead-telefono"
                    name="telefono"
                    type="tel"
                    required
                    value={telefono}
                    onChange={(e) => {
                      setTelefono(e.target.value);
                      if (errors.telefono) setErrors((prev) => ({ ...prev, telefono: undefined }));
                    }}
                    placeholder="+593 99 000 0000"
                    className="w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
                  />
                  {errors.telefono && (
                    <p className="mt-1 font-body text-label-sm text-vertical-go">{errors.telefono}</p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="lead-plan" className="block font-label text-label-lg text-forest-deep">
                    Plan o solución de interés
                  </label>
                  {isPlanPulsing && (
                    <span className="animate-price-pop font-label text-label-sm text-forest-deep bg-lime-electric px-2.5 py-0.5 rounded-full">
                      Plan seleccionado
                    </span>
                  )}
                </div>
                <select
                  id="lead-plan"
                  name="plan"
                  value={selectedPlan}
                  onChange={(e) => onChangeSelectedPlan(e.target.value)}
                  className={`w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45 ${
                    isPlanPulsing ? 'animate-plan-pulse' : ''
                  }`}
                >
                  {PLAN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-mensaje" className="block font-label text-label-lg text-forest-deep mb-1.5">
                  Cuéntanos sobre tu negocio
                </label>
                <textarea
                  id="lead-mensaje"
                  name="mensaje"
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Número de sucursales, cajas o requerimientos especiales..."
                  className="w-full text-base rounded-md border border-light-outline bg-surface-white text-forest-deep px-4 py-2.5 transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-sheen min-h-[48px] w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-wait cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="inline-block w-4 h-4 rounded-full border-2 border-lime-electric border-t-transparent animate-spin"
                      aria-hidden="true"
                    />
                    <span>Enviando solicitud...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar solicitud de demo</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      send
                    </span>
                  </>
                )}
              </button>

              {submittedPlan && (
                <div
                  role="status"
                  className="animate-modal-panel rounded-md bg-surface-mint border border-emerald-brand p-4 flex items-center gap-3 text-forest-deep"
                >
                  <span className="material-symbols-outlined text-forest-deep shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <p className="font-body text-body-md">
                    ¡Gracias! Recibimos tu solicitud para <strong>{submittedPlan}</strong>. Un asesor de Maki te contactará muy pronto.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
