import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, CreditCard, GraduationCap, HeartHandshake, Shield, Smartphone } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const ROLES = [
  {
    id: 'directivo',
    label: 'Rectoría y Secretaría',
    icon: Shield,
    headline: 'Cierres de periodo, SIMAT y certificados sin cuellos de botella',
    summary:
      'Visualiza indicadores por sede y grado, bloquea periodos vencidos, responde solicitudes móviles de certificados en un clic y audita cada cambio en el sistema.',
    bullets: [
      'Generación masiva de boletines en PDF listos para imprimir o compartir',
      'Bandeja en tiempo real de solicitudes enviadas desde la App Android',
      'Exportación directa de archivo plano SIMAT (.txt) y gestión de solicitudes ARCO',
    ],
    metricLabel: 'Emisión de boletines',
    metricValue: 'En minutos',
  },
  {
    id: 'docente',
    label: 'Docentes de Aula',
    icon: GraduationCap,
    headline: 'Menos trabajo operativo cargando planillas y logros',
    summary:
      'Registra notas numéricas o cualitativas de preescolar en cuadrículas ágiles, controla asistencia diaria y apóyate en IA segura para redactar logros alineados al MEN.',
    bullets: [
      'Cálculo instantáneo de promedios y definitiva ponderada según el SIEE',
      'Banco de logros por periodo e inclusión (PIAR) reutilizable entre grupos',
      'Registro de nivelaciones y remisiones tempranas hacia Orientación',
    ],
    metricLabel: 'Cálculo de promedios',
    metricValue: 'Automático',
  },
  {
    id: 'orientacion',
    label: 'Orientación Escolar',
    icon: HeartHandshake,
    headline: 'Seguimiento psicosocial con reserva y debido proceso',
    summary:
      'Centraliza los PIAR bajo Decreto 1421, atiende remisiones docentes y documenta el Observador Escolar (Ley 1620) con trazabilidad completa y acceso restringido.',
    bullets: [
      'Formato oficial de PIAR con Matriz de Ajustes Razonables y Acta de Acuerdo',
      'Clasificación legal de situaciones Positivo, Tipo I, Tipo II y Tipo III',
      'Reserva legal en portal familiar para casos Tipo III y acceso clínico protegido',
    ],
    metricLabel: 'Trazabilidad legal',
    metricValue: 'Decreto 1421 & 1620',
  },
  {
    id: 'familias',
    label: 'Familias y Pagos',
    icon: Smartphone,
    headline: 'Boletines, certificados y pagos escolares desde el celular',
    summary:
      'Los acudientes consultan rendimiento académico y asistencia desde web o App Android, piden constancias y, en el Plan Pro, pagan mensualidades y certificados por PSE o tarjeta.',
    bullets: [
      'Acceso con documento y fecha de nacimiento obligatoria (Ley 1581)',
      'Descarga directa en PDF de certificados emitidos por secretaría con QR',
      'Pasarela integrada PSE, tarjetas y billeteras para recaudos escolares (Plan Pro)',
    ],
    metricLabel: 'Atención a acudientes',
    metricValue: '24/7 digital',
  },
];

export default function Benefits() {
  const [selectedRoleId, setSelectedRoleId] = useState('directivo');
  const activeRole = ROLES.find((r) => r.id === selectedRoleId) || ROLES[0];
  const ActiveIcon = activeRole.icon;

  return (
    <section id="beneficios" className="border-y border-[#DFE3F0] bg-white py-20">
      <div className="container-custom">
        <Reveal className="mb-10 max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
            Diseñado alrededor de cada perfil de tu colegio
          </h2>
          <p className="mt-3 text-base leading-7 text-[#524F70]">
            Selecciona un rol para ver cómo Academis simplifica su operación cotidiana.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2.5 lg:col-span-4" role="tablist" aria-label="Roles institucionales">
            {ROLES.map((role) => {
              const Icon = role.icon;
              const isSelected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`relative flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#2D1B69] text-white'
                      : 'border-[#DFE3F0] bg-[#F6F7FB] text-[#16142A] hover:border-[#C6CDE2] hover:bg-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="benefits-role-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#2D1B69]"
                    />
                  )}
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected ? 'bg-[#432B96] text-[#7DD3FC]' : 'bg-white text-[#2D1B69]'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 font-heading text-sm font-bold">{role.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#DFE3F0] bg-[#F6F7FB] p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE3F0] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1B69] text-white">
                      <ActiveIcon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0284C7]">{activeRole.metricLabel}</p>
                      <p className="font-heading text-lg font-extrabold text-[#16142A]">
                        {activeRole.metricValue}
                      </p>
                    </div>
                  </div>
                  <a href="#precios" className="btn-outline px-4 py-2 text-xs">
                    Ver plan que lo incluye
                  </a>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-extrabold text-[#16142A]">
                  {activeRole.headline}
                </h3>
                <p className="mt-3 text-base leading-7 text-[#524F70]">{activeRole.summary}</p>

                <ul className="mt-6 space-y-3">
                  {activeRole.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-xl border border-[#DFE3F0] bg-white px-4 py-3 text-sm font-medium text-[#16142A] transition-colors hover:border-[#C6CDE2]"
                    >
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#047857]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* High-impact Pro & Migration Strip */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#2D1B69] p-8 text-white lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7DD3FC]">
                <CreditCard size={16} aria-hidden="true" />
                <span>Implementación sin fricción para el nuevo calendario académico</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-extrabold sm:text-3xl">
                ¿Migras desde Excel o un sistema anterior como ISNotas?
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#E0DCFA]">
                Acompañamos el cargue inicial de matrículas, sedes, asignaturas y SIEE para que tu colegio arranque operando el mismo día.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href="#precios" className="group btn-primary">
                <span>Ver Planes desde $89.000</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href="#contacto"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-[#1D1147] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Agendar Demo
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
