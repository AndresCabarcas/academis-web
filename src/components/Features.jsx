import React from 'react';
import {
  BookOpenCheck,
  Building2,
  Check,
  FileSpreadsheet,
  HeartHandshake,
  QrCode,
  ShieldCheck,
} from 'lucide-react';

const CAPTURES = [
  {
    title: 'Ingreso Institucional y Descarga Android',
    subtitle: 'Acceso unificado para personal autorizado, Portal para Familias y descarga directa del instalador Android (.apk).',
    image: '/img/academis-login.png',
    tag: 'Web + Móvil',
  },
  {
    title: 'Portal Web para Familias y Estudiantes',
    subtitle: 'Consulta por año lectivo con documento oficial y fecha de nacimiento obligatoria bajo Ley 1581.',
    image: '/img/academis-portal-familias.png',
    tag: 'Doble Validación',
  },
  {
    title: 'Validación Documental por Código QR',
    subtitle: 'Comprobación pública contra registro oficial para boletines y certificados emitidos por la institución.',
    image: '/img/academis-qr-verify.png',
    tag: 'Ley 527 de 1999',
  },
  {
    title: 'Centro Legal, Privacidad y Canal ARCO',
    subtitle: 'Política de datos de menores, términos de uso y radicación en línea con seguimiento en rectoría.',
    image: '/img/academis-legal.png',
    tag: 'Ley 1581 / ARCO',
  },
];

const MODULE_PILLARS = [
  {
    span: 'lg:col-span-7',
    icon: Building2,
    tint: 'bg-[#EFEBF9] text-[#2D1B69]',
    title: 'Dirección Académica, Matrícula y SIMAT MEN',
    desc: 'Gobierno total de sedes, grados, áreas fundamentales, asignación docente y archivo plano oficial para el Ministerio de Educación.',
    items: [
      'Matrícula completa con documento oficial o provisional (NES/PROV) e importación masiva Excel',
      'Generador estandarizado de archivo plano SIMAT (.txt) validado por sede y año',
      'Apertura guiada de nuevos años lectivos y promoción histórica sin pérdida de registros',
      'Bloqueo granular por periodo para proteger cierres y auditoría inmutable por usuario',
    ],
  },
  {
    span: 'lg:col-span-5',
    icon: FileSpreadsheet,
    tint: 'bg-[#E0F2FE] text-[#0284C7]',
    title: 'SIEE Decreto 1290 y Reportes PDF',
    desc: 'Configura la escala institucional, pesos por periodo y criterios de promoción antes de emitir documentos oficiales.',
    items: [
      'Boletines Formal y Moderno con cálculo automático de promedio, puesto y fallas',
      'Certificados de estudio (1°-5°, 6°-9°, 10°-11°), matrícula, paz y salvo y laborales',
      'Planillas auxiliares, consolidado editable por grado y verificación QR real (Ley 527)',
    ],
  },
  {
    span: 'lg:col-span-5',
    icon: BookOpenCheck,
    tint: 'bg-[#FFF3EB] text-[#C2410C]',
    title: 'Aula Docente, Preescolar e IA Segura',
    desc: 'Herramientas rápidas para que el docente cargue notas y asistencia desde cualquier computador o tablet.',
    items: [
      'Planilla de notas tipo hoja de cálculo para básica/media y escala cualitativa en preescolar',
      'Control diario de asistencia, actas de nivelación y dirección de grupo',
      'Asistente IA de logros MEN (Saber, Hacer, Ser e inclusión) protegido en servidor Node.js',
    ],
  },
  {
    span: 'lg:col-span-7',
    icon: HeartHandshake,
    tint: 'bg-[#ECFDF5] text-[#047857]',
    title: 'Orientación, Cumplimiento Legal, App Android y Pagos PSE',
    desc: 'Protección integral al estudiante y conectividad directa con los padres mediante portal web, app nativa y pasarela de pagos.',
    items: [
      'Observador Escolar Ley 1620 (Positivo, Tipo I, II y III con reserva legal en portal familiar)',
      'PIAR completo bajo Decreto 1421/2017 con Matriz de Ajustes Razonables y Acta de Acuerdo',
      'Bandeja de remisiones entre docentes y Orientación Escolar con seguimiento clínico reservado',
      'App móvil Android para familias, solicitudes de certificados y pagos online PSE / Tarjeta (Plan Pro)',
    ],
  },
];

export default function Features() {
  return (
    <>
      {/* Capturas Actualizadas */}
      <section id="capturas" className="border-b border-[#DFE3F0] bg-white py-20">
        <div className="container-custom">
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
                Capturas reales del sistema actualizado
              </h2>
              <p className="mt-3 text-base leading-7 text-[#524F70]">
                Interfaz renovada, limpia y lista para uso diario en rectoría, coordinación, docentes y familias colombianas.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] px-4 py-2 text-xs font-semibold text-[#2D1B69]">
              <QrCode size={16} aria-hidden="true" />
              <span>Capturas directas de producción</span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CAPTURES.map((cap) => (
              <article
                key={cap.title}
                className="overflow-hidden rounded-2xl border border-[#DFE3F0] bg-[#F6F7FB]"
              >
                <div className="border-b border-[#DFE3F0] bg-white p-3">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#DFE3F0]">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-[#16142A]">{cap.title}</h3>
                    <span className="shrink-0 rounded-full border border-[#DFE3F0] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2D1B69]">
                      {cap.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">{cap.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Funcionalidades Completas de Academis */}
      <section id="funcionalidades" className="bg-[#F6F7FB] py-20 sm:py-24">
        <div className="container-custom">
          <div className="mb-12 max-w-3xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
              Todas las herramientas que opera tu institución, organizadas por rol
            </h2>
            <p className="mt-3 text-base leading-7 text-[#524F70]">
              Sin módulos improvisados: cada flujo responde a las exigencias reales de un colegio colombiano desde el primer día de matrícula hasta el acta final de promoción.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {MODULE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`${pillar.span} flex flex-col justify-between rounded-2xl border border-[#DFE3F0] bg-white p-6 sm:p-8`}
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${pillar.tint}`}
                      >
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-[#16142A]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#524F70]">{pillar.desc}</p>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-[#EEF0F8] pt-5">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#16142A]">
                          <Check
                            size={16}
                            className="mt-1 shrink-0 text-[#047857]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#DDD6FE] bg-[#EFEBF9] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <ShieldCheck size={24} className="mt-0.5 shrink-0 text-[#2D1B69]" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-base font-bold text-[#16142A]">
                  Cumplimiento jurídico y protección de datos desde la arquitectura
                </h3>
                <p className="mt-0.5 text-sm text-[#524F70]">
                  Cierre automático por inactividad (30 min), autorización de datos del menor en matrícula (Ley 1581), reserva clínica en PIAR/Tipo III y cabeceras HTTP de seguridad.
                </p>
              </div>
            </div>
            <a href="#precios" className="btn-royal shrink-0">
              Comparar Planes
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
