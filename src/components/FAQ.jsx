import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const FAQS = [
  {
    question: '¿Cuál es la diferencia exacta entre el Plan Básico, Medio y Pro?',
    answer:
      'El Plan Básico cubre matrícula, grados, asignaturas, planillas de notas, SIEE Decreto 1290 y boletines PDF estándar para colegios hasta de 250 estudiantes en 1 sede. El Plan Medio desbloquea estudiantes ilimitados, multisede y todas las herramientas web (SIMAT .txt, PIAR Decreto 1421, Observador Ley 1620, remisiones, certificados QR, Portal Familias, IA de logros y canal ARCO) sin App Móvil. El Plan Pro incluye absolutamente todo lo del Plan Medio más la App Móvil nativa Android y la pasarela de pagos en línea (PSE, tarjeta, Nequi) para pagar mensualidades y certificados desde el celular.',
  },
  {
    question: '¿Cómo funcionan los pagos de mensualidades y certificados desde la app?',
    answer:
      'En el Plan Pro, los padres o acudientes visualizan sus conceptos pendientes (pensión mensual o derechos de certificados) dentro de la App Android de Academis y pagan al instante mediante PSE, tarjeta débito/crédito o billeteras digitales, generando comprobante inmediato y conciliación automática para secretaría.',
  },
  {
    question: '¿Cumple Academis con la Ley 1581 de Habeas Data y protección de menores?',
    answer:
      'Sí. Incorpora consentimiento de tratamiento de datos del menor al matricular, doble validación en Portal Familias (documento + fecha de nacimiento obligatoria), reserva legal para situaciones Tipo III de convivencia y diagnósticos PIAR, bitácora de auditoría inmutable y canal radicado para solicitudes ARCO.',
  },
  {
    question: '¿Los boletines y certificados tienen verificación contra falsificación?',
    answer:
      'Sí (en los planes Medio y Pro). Cada boletín o certificado oficial incluye un código único y código QR que valida su autenticidad contra el registro oficial de la institución bajo la Ley 527 de 1999.',
  },
  {
    question: '¿Debemos instalar servidores o comprar equipos especiales?',
    answer:
      'No. Directivos, docentes y orientadores ingresan desde cualquier navegador moderno, y las familias acceden desde el Portal Web o descargando la App Android en el Plan Pro.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#F6F7FB] py-20">
      <Reveal className="container-custom max-w-4xl">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base leading-7 text-[#524F70]">
            Respuestas claras sobre normativa MEN, seguridad de datos, planes y puesta en marcha.
          </p>
        </div>

        <section
          aria-labelledby="faq-list-label"
          className="faq-accordion divide-y divide-[#DFE3F0] rounded-2xl border border-[#DFE3F0] bg-white px-6"
        >
          <span id="faq-list-label" className="sr-only">
            Lista de preguntas frecuentes sobre Academis
          </span>

          {FAQS.map((item, idx) => (
            <details key={item.question} open={idx === 0} className="group py-5">
              <summary className="flex items-center gap-3 font-heading text-base font-bold text-[#16142A] transition-colors hover:text-[#2D1B69]">
                <ChevronRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#C2410C] transition-transform duration-200 group-open:rotate-90"
                />
                <span>{item.question}</span>
              </summary>
              <div className="pl-7 pt-3 text-sm leading-6 text-[#524F70]">
                {item.answer}
              </div>
            </details>
          ))}
        </section>
      </Reveal>
    </section>
  );
}
