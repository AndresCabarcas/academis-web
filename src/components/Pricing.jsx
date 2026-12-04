import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, CreditCard, Minus, Smartphone } from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

const PLANS = [
  {
    id: 'basico',
    name: 'Básico',
    badge: 'Esencial Académico',
    monthlyPrice: '$89.000',
    annualPrice: '$75.000',
    capacity: 'Hasta 250 estudiantes · 1 sede',
    desc: 'Para colegios pequeños o sedes rurales que necesitan digitalizar matrícula, planillas y boletines Decreto 1290.',
    features: [
      'Matrícula base de estudiantes y gestión de grados y áreas',
      'Carga de asignaturas y planillas de notas por periodo',
      'Preescolar cualitativo y escala SIEE (Decreto 1290)',
      'Bloqueo de periodos académicos y consolidado de notas',
      'Generación de boletines PDF estándar',
      'Soporte técnico por correo electrónico',
    ],
    excluded: 'No incluye SIMAT, PIAR, Ley 1620, Portal Familias, App Móvil ni pagos PSE.',
    cta: 'Elegir Plan Básico',
    featured: false,
  },
  {
    id: 'medio',
    name: 'Medio',
    badge: 'Completo Web',
    monthlyPrice: '$189.000',
    annualPrice: '$159.000',
    capacity: 'Estudiantes ilimitados · Multisede',
    desc: 'Todas las funcionalidades web de Academis —académico, orientación, legal y portal familias— sin incluir la App Móvil.',
    features: [
      'Todo lo del Plan Básico sin límite de estudiantes ni sedes',
      'Generador oficial de archivo plano SIMAT (.txt) e importación Excel',
      'PIAR completo (Decreto 1421), Observador Ley 1620 y Remisiones',
      'Control de asistencia diaria, nivelaciones y planillas en lote',
      'Certificados PDF oficiales y Verificación QR real (Ley 527)',
      'Portal Web para Familias, Asistentes IA seguros, Auditoría y canal ARCO (Ley 1581)',
    ],
    excluded: 'No incluye App Móvil Android ni pasarela de pagos en línea.',
    cta: 'Elegir Plan Medio',
    featured: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Todo Incluido · App + PSE',
    monthlyPrice: '$299.000',
    annualPrice: '$249.000',
    capacity: 'Estudiantes ilimitados · Multisede · Web + App',
    desc: 'Ecosistema completo con App Móvil Android para familias y pasarela de pagos online integrada para mensualidades y certificados.',
    features: [
      'Absolutamente todas las funcionalidades del Plan Medio',
      'App Móvil nativa Android para Familias y Estudiantes',
      'Solicitud y descarga digital de certificados PDF desde la App',
      'Pasarela de pagos online en la App: PSE, tarjeta débito/crédito, Nequi y Daviplata',
      'Pago de mensualidades, pensiones y certificados sin filas con recibo digital',
      'Conciliación automática en secretaría y capacitación prioritaria en vivo',
    ],
    excluded: null,
    cta: 'Elegir Plan Pro',
    featured: true,
  },
];

const COMPARISON_ROWS = [
  { feature: 'Matrícula, grados, áreas y carga docente', basico: true, medio: true, pro: true },
  { feature: 'Planillas de notas, logros y SIEE (Decreto 1290)', basico: true, medio: true, pro: true },
  { feature: 'Boletines PDF con cálculo automático', basico: true, medio: true, pro: true },
  { feature: 'Estudiantes ilimitados y multisede', basico: false, medio: true, pro: true },
  { feature: 'Archivo plano SIMAT (.txt) e importación Excel', basico: false, medio: true, pro: true },
  { feature: 'PIAR (Decreto 1421), Ley 1620 y Remisiones', basico: false, medio: true, pro: true },
  { feature: 'Certificados PDF y Verificación QR (Ley 527)', basico: false, medio: true, pro: true },
  { feature: 'Portal Web Familias, Asistentes IA y canal ARCO', basico: false, medio: true, pro: true },
  { feature: 'App Móvil Android para Familias y Certificados Móviles', basico: false, medio: false, pro: true },
  { feature: 'Pasarela de Pagos Online (PSE, Tarjeta, Nequi) en la App', basico: false, medio: false, pro: true },
];

function AvailabilityCell({ included, label }) {
  return included ? (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]" aria-label={`${label}: incluido`}>
      <Check size={15} strokeWidth={2.5} aria-hidden="true" />
    </span>
  ) : (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF0F8] text-[#767396]" aria-label={`${label}: no incluido`}>
      <Minus size={14} aria-hidden="true" />
    </span>
  );
}

export default function Pricing({ onSelectPlan }) {
  const [annualBilling, setAnnualBilling] = useState(true);

  const handleChoosePlan = (planName) => {
    if (onSelectPlan) {
      onSelectPlan(planName);
    }
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="precios" className="border-t border-[#DFE3F0] bg-white py-20 sm:py-24">
      <div className="container-custom">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-[#16142A] sm:text-4xl">
              Precios justos y transparentes para colegios en Colombia
            </h2>
            <p className="mt-3 text-base leading-7 text-[#524F70]">
              Valores institucionales mensuales en pesos colombianos (COP), sin costos ocultos por estudiante ni cláusulas de permanencia.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#DFE3F0] bg-[#EEF0F8] p-1" role="group" aria-label="Periodicidad de pago">
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                !annualBilling ? 'text-white' : 'text-[#524F70] hover:text-[#16142A]'
              }`}
            >
              {!annualBilling && (
                <motion.span
                  layoutId="billing-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#2D1B69]"
                />
              )}
              <span className="relative z-10">Pago Mensual</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                annualBilling ? 'text-white' : 'text-[#524F70] hover:text-[#16142A]'
              }`}
            >
              {annualBilling && (
                <motion.span
                  layoutId="billing-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#2D1B69]"
                />
              )}
              <span className="relative z-10">Plan Anual (-15%)</span>
            </button>
          </div>
        </Reveal>

        {/* 3 Plan Cards */}
        <StaggerGrid className="grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const currentPrice = annualBilling ? plan.annualPrice : plan.monthlyPrice;
            return (
              <StaggerItem key={plan.id} className="flex">
                <article
                  className={`flex w-full flex-col justify-between rounded-2xl p-6 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 sm:p-8 ${
                    plan.featured
                      ? 'border-2 border-[#2D1B69] bg-[#1D1147] text-white hover:shadow-[0_20px_40px_-20px_rgba(45,27,105,0.55)]'
                      : 'border border-[#DFE3F0] bg-[#F6F7FB] text-[#16142A] hover:shadow-[0_16px_32px_-20px_rgba(22,20,42,0.16)]'
                  }`}
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-2xl font-extrabold">{plan.name}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        plan.featured
                          ? 'bg-[#C2410C] text-white'
                          : 'border border-[#DFE3F0] bg-white text-[#2D1B69]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className={`mt-2 text-xs font-semibold ${plan.featured ? 'text-[#7DD3FC]' : 'text-[#0284C7]'}`}>
                    {plan.capacity}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-extrabold tabular-nums">
                      {currentPrice}
                    </span>
                    <span className={`text-xs font-medium ${plan.featured ? 'text-[#C8BFF6]' : 'text-[#524F70]'}`}>
                      COP / mes {annualBilling ? '(facturado anual)' : ''}
                    </span>
                  </div>

                  <p className={`mt-3 text-sm leading-6 ${plan.featured ? 'text-[#E0DCFA]' : 'text-[#524F70]'}`}>
                    {plan.desc}
                  </p>

                  <ul className={`mt-6 space-y-3 border-t pt-6 ${plan.featured ? 'border-white/15' : 'border-[#DFE3F0]'}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          size={16}
                          className={`mt-0.5 shrink-0 ${plan.featured ? 'text-[#34D399]' : 'text-[#047857]'}`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {plan.excluded && (
                    <p className="mb-4 rounded-xl border border-[#DFE3F0] bg-white px-3.5 py-2.5 text-xs text-[#524F70]">
                      {plan.excluded}
                    </p>
                  )}

                  {plan.featured && (
                    <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/15 bg-[#2D1B69] px-3.5 py-2.5 text-xs text-[#E0DCFA]">
                      <Smartphone size={15} className="shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                      <CreditCard size={15} className="shrink-0 text-[#FB923C]" aria-hidden="true" />
                      <span>Incluye App Android + pagos PSE, tarjeta, Nequi y Daviplata.</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleChoosePlan(plan.name)}
                    className={`w-full ${plan.featured ? 'btn-primary' : 'btn-royal'}`}
                  >
                    {plan.cta}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#DFE3F0] bg-white">
          <div className="border-b border-[#DFE3F0] bg-[#F6F7FB] px-6 py-4">
            <h3 className="font-heading text-lg font-bold text-[#16142A]">
              Comparativa detallada por funcionalidad
            </h3>
          </div>
          <div role="region" aria-label="Comparativa de planes Academis" tabIndex={0} className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Comparación de módulos incluidos en Plan Básico, Plan Medio y Plan Pro</caption>
              <thead>
                <tr className="bg-[#2D1B69] text-white">
                  <th scope="col" className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider">Módulo / Capacidad</th>
                  <th scope="col" className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider">Básico</th>
                  <th scope="col" className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider">Medio</th>
                  <th scope="col" className="px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F8]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F6F7FB]/70">
                    <th scope="row" className="px-6 py-3.5 font-medium text-[#16142A]">
                      {row.feature}
                    </th>
                    <td className="px-4 py-3.5 text-center">
                      <AvailabilityCell included={row.basico} label={`${row.feature} en Básico`} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <AvailabilityCell included={row.medio} label={`${row.feature} en Medio`} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <AvailabilityCell included={row.pro} label={`${row.feature} en Pro`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
