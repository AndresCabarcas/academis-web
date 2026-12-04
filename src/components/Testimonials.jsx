import React from 'react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Equipo Directivo · I.E. San José',
    role: 'Puerto Ánchica, Montelíbano - Córdoba',
    content:
      'Pasamos de consolidar planillas manuales durante semanas a generar los boletines de todas las sedes con código QR en minutos, además de atender solicitudes de certificados directo desde la app.',
    tag: 'Implementación real',
  },
  {
    name: 'Coordinación Académica',
    role: 'Básica Secundaria y Media',
    content:
      'El control de bloqueo por periodos, las actas del Decreto 1290 y la validación del archivo plano SIMAT redujeron casi a cero los reprocesos en cada cierre académico.',
    tag: 'Decreto 1290 & SIMAT',
  },
  {
    name: 'Docencia y Orientación Escolar',
    role: 'Aula e Inclusión PIAR',
    content:
      'Los docentes cargan logros y notas desde cualquier navegador, mientras Orientación lleva el Observador Ley 1620 y las matrices PIAR con la reserva legal que exige la norma.',
    tag: 'PIAR 1421 & Ley 1620',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-[#F6F7FB] py-20">
      <div className="container-custom">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
            Impacto comprobado en la gestión escolar diaria
          </h2>
          <p className="mt-3 text-base leading-7 text-[#524F70]">
            Diseñado y afinado en operación real con directivos, docentes y orientadores escolares en Colombia.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-[#DFE3F0] bg-white p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote size={22} className="text-[#C2410C]" aria-hidden="true" />
                  <span className="rounded-full border border-[#DFE3F0] bg-[#F6F7FB] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2D1B69]">
                    {item.tag}
                  </span>
                </div>
                <blockquote className="text-sm leading-6 text-[#16142A]">
                  &ldquo;{item.content}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#EEF0F8] pt-4">
                <p className="font-heading text-sm font-bold text-[#16142A]">{item.name}</p>
                <p className="text-xs text-[#524F70]">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
