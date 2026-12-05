import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Building2,
  Check,
  Expand,
  FileSpreadsheet,
  HeartHandshake,
  Lock,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

const CAPTURES = [
  {
    title: 'Tablero Directivo e Indicadores Institucionales',
    subtitle:
      'Vista consolidada de matrícula activa, planta docente, asignaturas y promedios comparativos por grado.',
    image: '/img/academis-directivo-dashboard.png',
    tag: 'Rectoría y Admin',
    censored: true,
  },
  {
    title: 'Planilla Interactiva de Calificaciones (SIEE)',
    subtitle:
      'Registro docente rápido por periodos e informe final con cálculo automático de definitiva y desempeño Decreto 1290.',
    image: '/img/academis-docente-notas.png',
    tag: 'Aula Docente',
    censored: true,
  },
  {
    title: 'Gestión de Logros Pedagógicos y Asistente IA',
    subtitle:
      'Generación inteligente de logros Saber/Hacer/Ser e inclusión PIAR desde proxy backend protegido.',
    image: '/img/academis-docente-logros.png',
    tag: 'IA Segura',
    censored: true,
  },
  {
    title: 'Auditoría y Archivo Plano SIMAT (MEN)',
    subtitle:
      'Detección de campos requeridos faltantes por expediente y exportación estandarizada delimitada por barras (.txt).',
    image: '/img/academis-directivo-simat.png',
    tag: 'SIMAT Oficial',
    censored: true,
  },
  {
    title: 'Inclusión y Matriz PIAR (Decreto 1421/2017)',
    subtitle:
      'Directorio estudiantil con seguimiento de planes individuales de ajustes razonables y acta oficial para rectoría.',
    image: '/img/academis-directivo-piar.png',
    tag: 'Orientación Escolar',
    censored: true,
  },
  {
    title: 'Portal Web Familias y Verificación QR (Ley 527)',
    subtitle:
      'Consulta pública protegida por documento y fecha de nacimiento, integrada con validación QR de boletines.',
    image: '/img/academis-portal-familias.png',
    tag: 'Familias y QR',
    censored: false,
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
  const [zoomedCapture, setZoomedCapture] = useState(null);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomedCapture && !dialog.open) {
      dialog.showModal();
    } else if (!zoomedCapture && dialog.open) {
      dialog.close();
    }
  }, [zoomedCapture]);

  const isOutsideDialog = (e, dialog) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <>
      {/* Capturas Reales de Producción */}
      <section id="capturas" className="border-b border-[#DFE3F0] bg-white py-20">
        <div className="container-custom">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
                Capturas reales del sistema actualizado
              </h2>
              <p className="mt-3 text-base leading-7 text-[#524F70]">
                Módulos reales de Directivo, Docente y Portal de Familias en operación. Haz clic en cualquier pantalla para ampliarla.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] px-4 py-2 text-xs font-semibold text-[#2D1B69]">
              <QrCode size={16} aria-hidden="true" />
              <span>Datos sensibles censurados por privacidad</span>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPTURES.map((cap) => (
              <StaggerItem key={cap.title}>
                <article className="folio-card group flex h-full flex-col overflow-hidden bg-[#F6F7FB] hover:-translate-y-0.5">
                  <button
                    type="button"
                    onClick={() => setZoomedCapture(cap)}
                    aria-label={`Ampliar captura: ${cap.title}`}
                    className="relative block w-full border-b border-[#DFE3F0] bg-white p-2.5 text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#DFE3F0]">
                      <img
                        src={cap.image}
                        alt={cap.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg border border-[#DFE3F0] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#2D1B69] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Expand size={12} aria-hidden="true" />
                        <span>Ampliar</span>
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#DFE3F0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2D1B69]">
                          {cap.tag}
                        </span>
                        {cap.censored && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#524F70]">
                            <Lock size={11} className="text-[#0284C7]" aria-hidden="true" />
                            Privacidad aplicada
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-heading text-base font-bold leading-snug text-[#16142A]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-[#524F70]">{cap.subtitle}</p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Funcionalidades Completas de Academis */}
      <section id="funcionalidades" className="bg-[#F6F7FB] py-20 sm:py-24">
        <div className="container-custom">
          <Reveal className="mb-12 max-w-3xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
              Todas las herramientas que opera tu institución, organizadas por rol
            </h2>
            <p className="mt-3 text-base leading-7 text-[#524F70]">
              Sin módulos improvisados: cada flujo responde a las exigencias reales de un colegio colombiano desde el primer día de matrícula hasta el acta final de promoción.
            </p>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-12">
            {MODULE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className={pillar.span}>
                  <article className="folio-card flex h-full flex-col justify-between p-6 hover:-translate-y-0.5 sm:p-8">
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
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal delay={0.1}>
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
          </Reveal>
        </div>
      </section>

      {/* Native <dialog> Screenshot Lightbox */}
      <dialog
        ref={dialogRef}
        {...{ closedby: 'any' }}
        aria-labelledby="capture-zoom-title"
        onClose={() => setZoomedCapture(null)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e, e.currentTarget);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e, e.currentTarget)) {
            setZoomedCapture(null);
          }
          pressedOutsideRef.current = false;
        }}
        className="academis-dialog"
      >
        {zoomedCapture && (
          <div className="overflow-hidden rounded-2xl border border-[#DFE3F0] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DFE3F0] bg-[#1D1147] px-5 py-3.5 text-white">
              <div>
                <h2 id="capture-zoom-title" className="font-heading text-sm font-bold sm:text-base">
                  {zoomedCapture.title}
                </h2>
                <p className="text-xs text-[#C8BFF6]">{zoomedCapture.subtitle}</p>
              </div>
              <button
                type="button"
                autoFocus
                aria-label="Cerrar captura ampliada"
                onClick={() => setZoomedCapture(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            <div className="bg-[#F6F7FB] p-3 sm:p-4">
              <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#DFE3F0] bg-white">
                <img
                  src={zoomedCapture.image}
                  alt={zoomedCapture.title}
                  className="h-full w-full object-contain object-top"
                />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
