import React, { useEffect } from 'react';
import {
  Book,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  Lock,
  Settings,
  Smartphone,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '#acceso', icon: Lock, label: '1. Acceso y Seguridad' },
  { href: '#estudiantes', icon: GraduationCap, label: '2. Matrícula y SIMAT' },
  { href: '#docentes', icon: Briefcase, label: '3. Docentes y Sedes' },
  { href: '#asignaturas', icon: Book, label: '4. Áreas y Asignaturas' },
  { href: '#carga-academica', icon: LayoutDashboard, label: '5. Carga Académica' },
  { href: '#anos-periodos', icon: Settings, label: '6. SIEE, Años y Periodos' },
  { href: '#notas', icon: Calculator, label: '7. Notas, Logros IA y Nivelaciones' },
  { href: '#informes', icon: FileText, label: '8. Boletines y Certificados QR' },
  { href: '#orientacion', icon: HeartHandshake, label: '9. PIAR (1421) y Ley 1620' },
  { href: '#movil-pagos', icon: Smartphone, label: '10. App Móvil y Pagos PSE (Pro)' },
];

export default function Manual() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F6F7FB] pb-20 pt-12">
      <div className="container-custom">
        {/* Header */}
        <section className="mb-12 rounded-2xl border border-[#221354] bg-[#2D1B69] p-6 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1D1147] px-3 py-1.5 text-xs font-semibold text-[#7DD3FC]">
                <BookOpen size={15} aria-hidden="true" />
                <span>Documentación Oficial Academis</span>
              </div>
              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
                Manual de Usuario Institucional
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#E0DCFA] sm:text-base">
                Guía práctica paso a paso para Directivos, Secretaría, Docentes, Orientación Escolar y Familias sobre cada módulo de la plataforma.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-video overflow-hidden rounded-xl border border-white/20 bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/tGv5k410k-Y?si=plIZRziBqmF1NAa9"
                  title="Video Tutorial Academis"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Sticky Navigation */}
          <aside className="lg:sticky lg:top-24 lg:col-span-3">
            <div className="folio-card p-5">
              <h2 className="mb-3 px-2 font-heading text-xs font-bold uppercase tracking-wider text-[#524F70]">
                Contenido
              </h2>
              <nav aria-label="Índice del manual" className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#524F70] transition-colors hover:bg-[#F6F7FB] hover:text-[#2D1B69]"
                    >
                      <Icon size={15} className="shrink-0 text-[#2D1B69]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Content Sections */}
          <div className="space-y-10 lg:col-span-9">
            <ManualSection id="acceso" title="1. Acceso, Seguridad y Cierre por Inactividad" icon={Lock}>
              <div className="folio-card grid items-center gap-6 p-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h3 className="font-heading text-lg font-bold text-[#16142A]">
                    Ingreso diferenciado por rol y protección de sesión
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Personal directivo, docente y de orientación accede con su correo institucional. Tras 30 minutos de inactividad, la sesión se cierra automáticamente para proteger equipos compartidos.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-[#16142A]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#047857]" aria-hidden="true" />
                      Entrada directa al Portal de Familias y descarga del APK Android en el Plan Pro
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#047857]" aria-hidden="true" />
                      Enlaces visibles a Política de Privacidad (Ley 1581), Términos y canal ARCO
                    </li>
                  </ul>
                </div>
                <div className="overflow-hidden rounded-xl border border-[#DFE3F0] md:col-span-5">
                  <img
                    src="/img/academis-login.png"
                    alt="Pantalla de acceso de Academis"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </ManualSection>

            <ManualSection id="estudiantes" title="2. Matrícula, Autorización Ley 1581 y SIMAT" icon={GraduationCap}>
              <div className="folio-card space-y-4 p-6">
                <StepCard
                  number="01"
                  title="Registro o importación masiva desde Excel"
                  description="Ingresa fichas completas o usa código provisional (NES/PROV). Cada matrícula nueva registra la confirmación de autorización de tratamiento de datos del menor (Ley 1581 de 2012)."
                />
                <StepCard
                  number="02"
                  title="Exportación oficial SIMAT (.txt)"
                  description="Desde el módulo SIMAT filtra por año lectivo y sede para validar campos obligatorios y descargar el archivo plano delimitado por barras (|) listo para subir al MEN."
                />
              </div>
            </ManualSection>

            <ManualSection id="docentes" title="3. Gestión de Docentes, Sedes y Permisos" icon={Briefcase}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Perfiles y roles</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Crea cuentas para Docentes y Orientadores Escolares con activación/desactivación inmediata y restablecimiento de contraseña desde rectoría.
                  </p>
                </div>
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Multisede y consolidados</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Organiza sede principal y sedes anexas, y autoriza docentes específicos para revisar o editar consolidados cuando sea necesario.
                  </p>
                </div>
              </div>
            </ManualSection>

            <ManualSection id="asignaturas" title="4. Áreas Fundamentales y Asignaturas" icon={Book}>
              <div className="folio-card p-6">
                <p className="text-sm leading-6 text-[#524F70]">
                  Estructura las áreas fundamentales de la Ley 115 con su ponderación porcentual y vincula cada asignatura para reflejar cálculos exactos en los boletines.
                </p>
              </div>
            </ManualSection>

            <ManualSection id="carga-academica" title="5. Asignación de Carga Académica" icon={LayoutDashboard}>
              <div className="rounded-2xl border border-[#221354] bg-[#2D1B69] p-6 text-white">
                <h3 className="font-heading text-lg font-bold">Vínculo Docente + Asignatura + Grado</h3>
                <p className="mt-2 text-sm leading-6 text-[#E0DCFA]">
                  Cada asignación habilita automáticamente al docente para digitar notas, logros y asistencia únicamente en los cursos que orienta.
                </p>
              </div>
            </ManualSection>

            <ManualSection id="anos-periodos" title="6. SIEE (Decreto 1290), Años y Bloqueo de Periodos" icon={Settings}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Configuración SIEE</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Define escala numérica, nota mínima aprobatoria, porcentajes por periodo y criterios de promoción final conforme al acuerdo del Consejo Académico.
                  </p>
                </div>
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Apertura de año y bloqueos</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Promueve estudiantes al nuevo año lectivo y bloquea periodos cerrados desde Herramientas Admin para evitar ediciones posteriores sin autorización.
                  </p>
                </div>
              </div>
            </ManualSection>

            <ManualSection id="notas" title="7. Notas, Asistente IA de Logros y Nivelaciones" icon={Calculator}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Básica, Media y Preescolar</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Planillas numéricas (1.0 a 5.0) con cálculo en tiempo real y valoración cualitativa en preescolar (`S`, `LAS`, `LAA`, `LA`, `EP`).
                  </p>
                </div>
                <div className="folio-card p-6">
                  <h3 className="font-heading text-base font-bold text-[#16142A]">Logros IA y Nivelaciones</h3>
                  <p className="mt-2 text-sm leading-6 text-[#524F70]">
                    Genera logros generales o de inclusión vía proxy seguro `/api/groq` y documenta actas de nivelación al cierre de cada ciclo.
                  </p>
                </div>
              </div>
            </ManualSection>

            <ManualSection id="informes" title="8. Boletines PDF, Certificados y Verificación QR" icon={FileText}>
              <div className="folio-card space-y-3 p-6">
                <p className="text-sm leading-6 text-[#524F70]">
                  Genera boletines en lote o individuales en diseño Formal y Moderno, además de certificados de estudio, matrícula, paz y salvo y constancias laborales. Cada documento registra un código verificable en `/verificar/:codigo` bajo la Ley 527 de 1999.
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 text-xs font-medium text-[#075985]">
                  <Database size={16} aria-hidden="true" />
                  <span>Toda emisión, descarga SIMAT, cambio en observador o PIAR queda registrado en Auditoría de Cambios.</span>
                </div>
              </div>
            </ManualSection>

            <ManualSection id="orientacion" title="9. Orientación Escolar: PIAR (1421) y Observador Ley 1620" icon={HeartHandshake}>
              <div className="folio-card p-6">
                <p className="text-sm leading-6 text-[#524F70]">
                  Registra anotaciones del Observador con descargos del estudiante, compromisos y citaciones; remite casos a Orientación Escolar y diligencia el PIAR completo (Decreto 1421) con reserva clínica protegida en base de datos y ocultamiento de detalles Tipo III en el portal familiar.
                </p>
              </div>
            </ManualSection>

            <ManualSection id="movil-pagos" title="10. App Móvil Android y Pagos Online PSE (Plan Pro)" icon={Smartphone}>
              <div className="folio-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#16142A]">
                    Conectividad directa y recaudo sin filas
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#524F70]">
                    En el Plan Pro, los acudientes descargan la App Android desde el Login, solicitan certificados con entrega en PDF y pagan mensualidades o certificados en línea mediante PSE, tarjeta débito/crédito o Nequi/Daviplata.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FFF3EB] px-4 py-2 text-xs font-bold text-[#C2410C]">
                  <CreditCard size={16} aria-hidden="true" />
                  Plan Pro
                </span>
              </div>
            </ManualSection>
          </div>
        </div>
      </div>
    </div>
  );
}

function ManualSection({ id, title, icon: Icon, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFE3F0] bg-white text-[#2D1B69]">
          <Icon size={20} aria-hidden="true" />
        </span>
        <h2 className="font-heading text-xl font-extrabold text-[#16142A] sm:text-2xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function StepCard({ number, title, description }) {
  return (
    <div className="flex items-start gap-3.5 rounded-xl border border-[#EEF0F8] bg-[#F6F7FB] p-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2D1B69] text-xs font-bold tabular-nums text-white">
        {number}
      </span>
      <div>
        <h3 className="font-heading text-sm font-bold text-[#16142A]">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-[#524F70]">{description}</p>
      </div>
    </div>
  );
}
