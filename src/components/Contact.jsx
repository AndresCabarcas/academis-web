import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export default function Contact({ selectedPlan = 'Pro' }) {
  const [formState, setFormState] = useState({
    nombre: '',
    cargo: 'Rectoría / Dirección',
    colegio: '',
    estudiantes: '250 - 600 estudiantes',
    plan: selectedPlan || 'Pro',
    correo: '',
    telefono: '',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setFormState((prev) => ({ ...prev, plan: selectedPlan }));
      setSubmitted(false);
    }
  }, [selectedPlan]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="border-t border-[#DFE3F0] bg-white py-20 sm:py-24">
      <div className="container-custom">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
              Agenda una demostración para tu institución
            </h2>
            <p className="mt-4 text-base leading-7 text-[#524F70]">
              Revisamos contigo el tamaño de tu matrícula, tu SIEE y definimos si tu colegio inicia con el plan <strong>Básico</strong>, <strong>Medio</strong> o <strong>Pro</strong>.
            </p>

            <div className="mt-6 grid gap-2.5">
              <a
                href="mailto:contacto@academis.com.co"
                className="flex items-center gap-3 rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] p-3.5 transition-colors hover:border-[#2D1B69]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0284C7]">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#524F70]">Correo directo</p>
                  <p className="truncate text-xs font-bold text-[#16142A]">contacto@academis.com.co</p>
                </div>
              </a>
              <a
                href="https://wa.me/573216297467"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 transition-colors hover:border-[#047857]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#047857] text-white">
                  <MessageCircle size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#065F46]">WhatsApp directo</p>
                  <p className="text-xs font-bold tabular-nums text-[#065F46]">+57 321 629 7467</p>
                </div>
              </a>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-[#524F70]">
              <Phone size={13} className="text-[#2D1B69]" aria-hidden="true" />
              <span>Línea telefónica / WhatsApp comercial:</span>
              <a href="tel:+573216297467" className="font-semibold text-[#2D1B69] hover:underline">
                321 629 7467
              </a>
            </p>

            <ol className="mt-6 space-y-5 border-t border-[#EEF0F8] pt-6">
              <li className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFEBF9] text-xs font-bold tabular-nums text-[#2D1B69]">
                  01
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#16142A]">
                    Recorrido guiado en vivo (30 min)
                  </h3>
                  <p className="mt-0.5 text-xs leading-5 text-[#524F70]">
                    Vemos planillas, SIMAT, boletines QR, PIAR y el funcionamiento de la App Android + pagos PSE.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-xs font-bold tabular-nums text-[#0284C7]">
                  02
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#16142A]">
                    Configuración de SIEE y matrícula
                  </h3>
                  <p className="mt-0.5 text-xs leading-5 text-[#524F70]">
                    Ajustamos tus periodos, escalas de valoración y migración inicial desde Excel.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-xs font-bold tabular-nums text-[#C2410C]">
                  03
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#16142A]">
                    Puesta en marcha inmediata
                  </h3>
                  <p className="mt-0.5 text-xs leading-5 text-[#524F70]">
                    Entregamos accesos para rectoría, docentes, orientación y familias en el mismo día.
                  </p>
                </div>
              </li>
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="rounded-2xl border border-[#DFE3F0] bg-[#F6F7FB] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-6 text-[#065F46]">
                <p className="flex items-center gap-2 font-heading text-lg font-bold">
                  <CheckCircle2 size={20} aria-hidden="true" />
                  Solicitud de demo registrada
                </p>
                <p className="mt-2 text-sm leading-6">
                  Gracias, <strong>{formState.nombre}</strong>. Preparamos la propuesta para{' '}
                  <strong>{formState.colegio}</strong> en el <strong>Plan {formState.plan}</strong> ({formState.estudiantes}) y te contactaremos a{' '}
                  <strong>{formState.correo}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-royal mt-5 text-xs"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-nombre" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      Nombre completo *
                    </label>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      required
                      value={formState.nombre}
                      onChange={handleChange}
                      placeholder="Nombre del rector o coordinador"
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-cargo" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      Cargo institucional
                    </label>
                    <select
                      id="contact-cargo"
                      name="cargo"
                      value={formState.cargo}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                    >
                      <option value="Rectoría / Dirección">Rectoría / Dirección</option>
                      <option value="Coordinación Académica">Coordinación Académica</option>
                      <option value="Secretaría / Tesorería">Secretaría / Tesorería</option>
                      <option value="Docente / TI">Docente / Soporte TI</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-colegio" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      Institución Educativa *
                    </label>
                    <input
                      id="contact-colegio"
                      name="colegio"
                      type="text"
                      required
                      value={formState.colegio}
                      onChange={handleChange}
                      placeholder="Nombre del colegio o institución"
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-plan" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      Plan de interés *
                    </label>
                    <select
                      id="contact-plan"
                      name="plan"
                      value={formState.plan}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm font-semibold text-[#2D1B69]"
                    >
                      <option value="Básico">Plan Básico ($89.000 / mes)</option>
                      <option value="Medio">Plan Medio ($189.000 / mes)</option>
                      <option value="Pro">Plan Pro — App + Pagos PSE ($299.000 / mes)</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-correo" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      Correo institucional *
                    </label>
                    <input
                      id="contact-correo"
                      name="correo"
                      type="email"
                      required
                      value={formState.correo}
                      onChange={handleChange}
                      placeholder="rectoria@colegio.edu.co"
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-telefono" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                      WhatsApp / Teléfono *
                    </label>
                    <input
                      id="contact-telefono"
                      name="telefono"
                      type="tel"
                      required
                      value={formState.telefono}
                      onChange={handleChange}
                      placeholder="+57 300 000 0000"
                      className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-mensaje" className="mb-1.5 block text-xs font-semibold text-[#16142A]">
                    Comentarios o requerimientos
                  </label>
                  <textarea
                    id="contact-mensaje"
                    name="mensaje"
                    rows={3}
                    value={formState.mensaje}
                    onChange={handleChange}
                    placeholder="Cuéntanos cantidad de sedes, si necesitas migración histórica o activación de pagos PSE..."
                    className="w-full rounded-xl border border-[#C6CDE2] bg-white px-4 py-2.5 text-sm text-[#16142A]"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Solicitar Demostración ({formState.plan})
                  <Send size={15} aria-hidden="true" />
                </button>

                <p className="text-center text-xs text-[#524F70]">
                  Al enviar aceptas nuestra{' '}
                  <Link to="/privacidad" className="font-semibold text-[#0284C7] hover:underline">
                    Política de Tratamiento de Datos (Ley 1581)
                  </Link>
                  .
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
