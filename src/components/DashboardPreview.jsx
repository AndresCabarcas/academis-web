import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Landmark,
  QrCode,
  ShieldAlert,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const WORKSPACE_TABS = [
  {
    id: 'directivo',
    label: 'Directivo & SIMAT',
    title: 'Gobierno Institucional y Reportes Oficiales',
    subtitle: 'Control de matrícula, SIEE (Decreto 1290), bloqueo de periodos y exportación SIMAT.',
    metrics: [
      { label: 'Estudiantes matriculados', value: '642', tone: 'text-[#0284C7]' },
      { label: 'Boletines con QR', value: '100%', tone: 'text-[#047857]' },
      { label: 'Solicitudes móviles hoy', value: '14', tone: 'text-[#C2410C]' },
    ],
    rows: [
      { col1: 'Archivo Plano SIMAT 2026', col2: 'Validado MEN · 0 errores', badge: 'Listo (.txt)' },
      { col1: 'Cierre Periodo 2 · Básica y Media', col2: 'Bloqueado por Rectoría', badge: 'Auditoria OK' },
      { col1: 'Paz y Salvo · Solicitud Android #418', col2: 'PDF firmado en Storage', badge: 'Entregado' },
    ],
  },
  {
    id: 'docente',
    label: 'Docente & IA Logros',
    title: 'Planilla Ágil, Asistencia e Inteligencia Pedagógica',
    subtitle: 'Digitación masiva sin recargas, nivelaciones y logros MEN generados desde proxy seguro.',
    metrics: [
      { label: 'Cursos asignados', value: '8', tone: 'text-[#2D1B69]' },
      { label: 'Logros periodo activos', value: '24', tone: 'text-[#0284C7]' },
      { label: 'Escala Decreto 1290', value: '1.0 - 5.0', tone: 'text-[#047857]' },
    ],
    rows: [
      { col1: 'Matemáticas · Grado 9°', col2: '32 calificaciones guardadas en tiempo real', badge: 'Prom: 4.1' },
      { col1: 'Asistente IA de Logros MEN', col2: 'Generación Saber / Hacer / Ser + inclusión', badge: 'Proxy Seguro' },
      { col1: 'Acta de Nivelación Final', col2: 'Superación de desempeño bajo registrada', badge: 'Firmada' },
    ],
  },
  {
    id: 'orientacion',
    label: 'PIAR & Ley 1620',
    title: 'Convivencia Escolar e Inclusión con Reserva Legal',
    subtitle: 'Protocolos Tipo I/II/III, remisiones psicosociales y matriz PIAR (Decreto 1421).',
    metrics: [
      { label: 'PIAR vigentes', value: '19', tone: 'text-[#0284C7]' },
      { label: 'Remisiones atendidas', value: '94%', tone: 'text-[#047857]' },
      { label: 'Reserva Tipo III', value: 'Activa', tone: 'text-[#C2410C]' },
    ],
    rows: [
      { col1: 'Situación Tipo II · Seguimiento', col2: 'Citación a acudiente y acuerdos firmados', badge: 'En proceso' },
      { col1: 'PIAR Grado 5° · Ajustes razonables', col2: 'Acta de Acuerdo con consentimiento Ley 1581', badge: 'Vigente' },
      { col1: 'Control de privacidad clínica', col2: 'Lectura restringida a Orientación y Directivos', badge: 'Protegido' },
    ],
  },
];

export default function DashboardPreview() {
  const [activeWorkspace, setActiveWorkspace] = useState('directivo');
  const [mobileScreen, setMobileScreen] = useState('pagos');
  const [paymentMethod, setPaymentMethod] = useState('pse');
  const [paidDone, setPaidDone] = useState(false);

  const currentTab = WORKSPACE_TABS.find((t) => t.id === activeWorkspace) || WORKSPACE_TABS[0];

  return (
    <section id="app-pagos" className="bg-[#1D1147] py-20 text-white sm:py-24">
      <div className="container-custom">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
              Panel administrativo web conectado en tiempo real con la App Móvil y pagos en línea.
            </h2>
            <p className="mt-3 text-base leading-7 text-[#C8BFF6]">
              Mientras directivos, docentes y orientadores operan desde la web, las familias consultan boletines, solicitan certificados y pagan mensualidades desde su celular.
            </p>
          </div>
          <p className="w-fit rounded-xl border border-white/15 bg-[#2D1B69] px-4 py-2.5 text-xs font-semibold text-[#E0DCFA]">
            Simulador interactivo con datos demostrativos
          </p>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Desktop Authenticated Preview */}
          <Reveal className="rounded-2xl border border-white/15 bg-[#251758] p-4 sm:p-6 lg:col-span-7">
            <div
              className="mb-5 flex flex-wrap gap-1.5 rounded-xl bg-[#190E3F] p-1.5"
              role="tablist"
              aria-label="Módulos internos de Academis"
            >
              {WORKSPACE_TABS.map((tab) => {
                const selected = tab.id === activeWorkspace;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveWorkspace(tab.id)}
                    className={`relative flex-1 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      selected ? 'text-white' : 'text-[#C8BFF6] hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="workspace-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#C2410C]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] p-5 text-[#16142A]"
              >
                <div className="border-b border-[#DFE3F0] pb-4">
                  <h3 className="font-heading text-lg font-bold text-[#16142A]">{currentTab.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#524F70]">{currentTab.subtitle}</p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {currentTab.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#DFE3F0] bg-white p-3.5 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <p className="text-[11px] font-medium text-[#524F70]">{m.label}</p>
                      <p className={`mt-1 font-heading text-2xl font-extrabold tabular-nums ${m.tone}`}>
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2.5">
                  {currentTab.rows.map((row) => (
                    <div
                      key={row.col1}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-[#DFE3F0] bg-white px-4 py-3 transition-colors hover:border-[#C6CDE2] sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#16142A]">{row.col1}</p>
                        <p className="text-xs text-[#524F70]">{row.col2}</p>
                      </div>
                      <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-[#BAE6FD] bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#075985]">
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#1D1147]/70 p-3.5">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-white">IA de Logros Segura</p>
                  <p className="mt-0.5 text-xs text-[#C8BFF6]">
                    Proxy backend autenticado sin exponer llaves privadas ni datos de estudiantes.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#1D1147]/70 p-3.5">
                <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#FB923C]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-white">Cumplimiento Ley 1581</p>
                  <p className="mt-0.5 text-xs text-[#C8BFF6]">
                    Consentimientos de matrícula, auditoría inmutable y radicación ARCO incluida.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Android App + PSE Payments Phone Frame (Plan Pro Spotlight) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-[32px] border-[6px] border-[#3B2A7A] bg-[#F6F7FB] p-4 text-[#16142A] transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <Smartphone size={15} className="text-[#2D1B69]" aria-hidden="true" />
                  <span className="font-heading text-xs font-bold text-[#16142A]">
                    Academis Móvil (Plan Pro)
                  </span>
                </div>
                <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[10px] font-bold text-[#C2410C]">
                  Android + PSE
                </span>
              </div>

              <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl border border-[#DFE3F0] bg-[#EEF0F8] p-1">
                {[
                  { id: 'pagos', label: 'Pagos PSE' },
                  { id: 'certificados', label: 'Certificados' },
                  { id: 'boletin', label: 'Boletín QR' },
                ].map((mTab) => {
                  const active = mobileScreen === mTab.id;
                  return (
                    <button
                      key={mTab.id}
                      type="button"
                      onClick={() => setMobileScreen(mTab.id)}
                      className={`relative rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        active ? 'text-white' : 'text-[#524F70] hover:text-[#16142A]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobile-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#2D1B69]"
                        />
                      )}
                      <span className="relative z-10">{mTab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {mobileScreen === 'pagos' && (
                  <motion.div
                    key="pagos"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    <div className="rounded-xl bg-[#2D1B69] p-4 text-white">
                      <p className="text-[11px] text-[#C8BFF6]">Estudiante Demo · Grado 8°</p>
                      <p className="mt-1 font-heading text-xl font-extrabold tabular-nums">
                        $197.000 COP
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#7DD3FC]">
                        Pensión mensual ($185.000) + Certificado ($12.000)
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold text-[#524F70]">Medio de pago en línea</p>
                      {[
                        { id: 'pse', label: 'PSE · Transferencia bancaria inmediata', icon: Landmark },
                        { id: 'card', label: 'Tarjeta débito o crédito (Visa / Master)', icon: CreditCard },
                        { id: 'wallet', label: 'Nequi / Daviplata desde la app', icon: Smartphone },
                      ].map((opt) => {
                        const Icon = opt.icon;
                        const active = paymentMethod === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPaymentMethod(opt.id);
                              setPaidDone(false);
                            }}
                            className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#2D1B69] bg-[#EFEBF9] text-[#16142A]'
                                : 'border-[#DFE3F0] bg-white text-[#524F70] hover:border-[#C6CDE2]'
                            }`}
                          >
                            <Icon size={15} className={active ? 'text-[#2D1B69]' : 'text-[#767396]'} aria-hidden="true" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paidDone ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-xs text-[#065F46]"
                      >
                        <p className="flex items-center gap-1.5 font-bold">
                          <CheckCircle2 size={15} aria-hidden="true" />
                          Pago aprobado · Ref. #PSE-904821
                        </p>
                        <p className="mt-0.5 text-[11px]">
                          Comprobante enviado al correo y conciliado en tesorería escolar.
                        </p>
                      </motion.div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPaidDone(true)}
                        className="btn-primary w-full py-2.5 text-xs"
                      >
                        Pagar en línea ahora
                      </button>
                    )}
                  </motion.div>
                )}

                {mobileScreen === 'certificados' && (
                  <motion.div
                    key="certificados"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2.5"
                  >
                    <div className="rounded-xl border border-[#DFE3F0] bg-white p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#16142A]">Certificado de Notas 2026</span>
                        <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#047857]">
                          LISTO
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#524F70]">
                        Emitido por rectoría en PDF con firma y código QR verificable.
                      </p>
                      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#F6F7FB] px-2.5 py-1.5 text-[10px] font-semibold tabular-nums text-[#2D1B69]">
                        <span>CERT-2026-9A3F</span>
                        <span className="font-bold text-[#0284C7]">Descargar PDF</span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#DFE3F0] bg-white p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#16142A]">Paz y Salvo Institucional</span>
                        <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[10px] font-bold text-[#0284C7]">
                          EN PROCESO
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#524F70]">
                        Solicitud enviada desde la app directo a la bandeja de secretaría.
                      </p>
                    </div>
                  </motion.div>
                )}

                {mobileScreen === 'boletin' && (
                  <motion.div
                    key="boletin"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3 rounded-xl border border-[#DFE3F0] bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEF0F8] pb-2.5">
                      <div>
                        <p className="text-xs font-bold text-[#16142A]">Periodo 2 · Grado 8°</p>
                        <p className="text-[11px] text-[#524F70]">Promedio: 4.3 · Puesto: 3 / 34</p>
                      </div>
                      <QrCode size={28} className="text-[#2D1B69]" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 text-xs">
                      {[
                        { mat: 'Matemáticas', nota: '4.5', nivel: 'Alto' },
                        { mat: 'Lengua Castellana', nota: '4.6', nivel: 'Superior' },
                        { mat: 'Ciencias Naturales', nota: '4.1', nivel: 'Alto' },
                      ].map((row) => (
                        <div key={row.mat} className="flex items-center justify-between rounded-lg bg-[#F6F7FB] px-2.5 py-1.5">
                          <span className="font-medium text-[#16142A]">{row.mat}</span>
                          <span className="font-bold tabular-nums text-[#2D1B69]">
                            {row.nota} ({row.nivel})
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#047857]">
                      <FileCheck2 size={14} aria-hidden="true" />
                      <span>Asistencia: 98% · Observador al día</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
