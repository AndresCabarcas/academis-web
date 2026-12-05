import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Smartphone, X } from 'lucide-react';

const HERO_SCREENS = [
  {
    id: 'directivo',
    label: 'Panel Rectoría',
    url: 'app.academis.com.co/directivo',
    image: '/img/academis-directivo-dashboard.png',
    caption: 'Control institucional en tiempo real: matrícula activa, docentes vinculados y rendimiento por grado.',
  },
  {
    id: 'notas',
    label: 'Planilla Docente',
    url: 'app.academis.com.co/docente/notas',
    image: '/img/academis-docente-notas.png',
    caption: 'Planilla interactiva con cálculo SIEE automático y datos estudiantiles censurados para demostración.',
  },
  {
    id: 'logros',
    label: 'Logros IA',
    url: 'app.academis.com.co/docente/logros',
    image: '/img/academis-docente-logros.png',
    caption: 'Gestión de logros generales e inclusión (PIAR) asistida por IA segura desde el servidor.',
  },
  {
    id: 'portal',
    label: 'Portal Familias',
    url: 'app.academis.com.co/portal-familias',
    image: '/img/academis-portal-familias.png',
    caption: 'Consulta segura con doble validación (documento + fecha de nacimiento) bajo Ley 1581.',
  },
];

export default function Hero() {
  const [activeScreenId, setActiveScreenId] = useState('directivo');
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const activeScreen = HERO_SCREENS.find((item) => item.id === activeScreenId) || HERO_SCREENS[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isVideoOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isVideoOpen && dialog.open) {
      dialog.close();
    }
  }, [isVideoOpen]);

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
    <section className="border-b border-[#DFE3F0] bg-[#F6F7FB] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Thesis Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#16142A] sm:text-5xl lg:text-[3.35rem]">
              Gestión escolar completa, app móvil y pagos en línea en un solo sistema.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-7 text-[#524F70] sm:text-lg">
              Centraliza matrícula SIMAT, notas SIEE (Decreto 1290), boletines con QR verificable, observador Ley 1620, PIAR y certificados desde el celular con recaudo PSE y tarjeta.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#precios" className="group btn-primary">
                <span>Ver Planes y Precios</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href="#contacto" className="btn-royal">
                Solicitar Demostración
              </a>
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="btn-outline"
              >
                <Play size={15} className="fill-current" aria-hidden="true" />
                <span>Video Demo</span>
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#DFE3F0] pt-6 sm:grid-cols-3">
              <div className="rounded-xl p-2 transition-colors hover:bg-white/70">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <CheckCircle2 size={15} className="text-[#0284C7]" aria-hidden="true" />
                  <span>Normativa MEN</span>
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  SIMAT plano, Decreto 1290, Ley 1620 y PIAR Decreto 1421.
                </dd>
              </div>
              <div className="rounded-xl p-2 transition-colors hover:bg-white/70">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <ShieldCheck size={15} className="text-[#047857]" aria-hidden="true" />
                  <span>Legal y QR (Ley 527)</span>
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  Habeas Data ARCO, auditoría y validación QR en tiempo real.
                </dd>
              </div>
              <div className="rounded-xl p-2 transition-colors hover:bg-white/70">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <Smartphone size={15} className="text-[#C2410C]" aria-hidden="true" />
                  <span>App + Pagos PSE</span>
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  App Android para familias y recaudo en el Plan Pro.
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Live Screenshot Stage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="folio-card p-3 sm:p-4">
              <div
                className="mb-3 flex flex-wrap gap-1.5 rounded-xl border border-[#DFE3F0] bg-[#EEF0F8] p-1"
                role="tablist"
                aria-label="Vistas reales de Academis"
              >
                {HERO_SCREENS.map((screen) => {
                  const isActive = screen.id === activeScreen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScreenId(screen.id)}
                      className={`relative flex-1 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        isActive ? 'text-white' : 'text-[#524F70] hover:text-[#16142A]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#2D1B69]"
                        />
                      )}
                      <span className="relative z-10">{screen.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#DFE3F0] bg-[#F6F7FB]">
                <div className="flex items-center justify-between border-b border-[#DFE3F0] bg-white px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DFE3F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DFE3F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#DFE3F0]" />
                  </div>
                  <span className="text-[11px] font-medium tabular-nums text-[#524F70]">
                    {activeScreen.url}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#047857]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" aria-hidden="true" />
                    En vivo
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F7FB]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeScreen.id}
                      src={activeScreen.image}
                      alt={`Captura real de ${activeScreen.label} en Academis`}
                      initial={{ opacity: 0, scale: 1.01 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-3 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
                <p className="text-xs leading-5 text-[#524F70]">{activeScreen.caption}</p>
                <Link
                  to="/manual"
                  className="shrink-0 text-xs font-semibold text-[#0284C7] hover:underline"
                >
                  Ver manual &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Native <dialog> Modal (modern-web-guidance) */}
      <dialog
        ref={dialogRef}
        {...{ closedby: 'any' }}
        aria-labelledby="demo-video-title"
        onClose={() => setIsVideoOpen(false)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e, e.currentTarget);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e, e.currentTarget)) {
            setIsVideoOpen(false);
          }
          pressedOutsideRef.current = false;
        }}
        className="academis-dialog"
      >
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1D1147] px-5 py-3 text-white">
            <h2 id="demo-video-title" className="font-heading text-sm font-bold">
              Recorrido en video por Academis
            </h2>
            <button
              type="button"
              autoFocus
              aria-label="Cerrar video"
              onClick={() => setIsVideoOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
          {isVideoOpen && (
            <div className="aspect-video w-full">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/tGv5k410k-Y?si=plIZRziBqmF1NAa9&autoplay=1"
                title="Video Demostración Academis"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
