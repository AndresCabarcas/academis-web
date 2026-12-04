import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Smartphone, X } from 'lucide-react';

const HERO_SCREENS = [
  {
    id: 'login',
    label: 'Acceso y App Android',
    url: 'academis.edu.co/login',
    image: '/img/academis-login.png',
    caption: 'Acceso institucional unificado con descarga directa de App Android y entrada al Portal de Familias.',
  },
  {
    id: 'portal',
    label: 'Portal Familias',
    url: 'academis.edu.co/portal-familias',
    image: '/img/academis-portal-familias.png',
    caption: 'Consulta segura con doble validación (documento + fecha de nacimiento) bajo Ley 1581.',
  },
  {
    id: 'qr',
    label: 'Verificación QR',
    url: 'academis.edu.co/verificar/ACAD-2026',
    image: '/img/academis-qr-verify.png',
    caption: 'Validación instantánea de boletines y certificados electrónicos contra registro oficial.',
  },
  {
    id: 'legal',
    label: 'Centro Habeas Data',
    url: 'academis.edu.co/privacidad',
    image: '/img/academis-legal.png',
    caption: 'Política de tratamiento de datos de menores, términos y radicación de solicitudes ARCO.',
  },
];

export default function Hero() {
  const [activeScreenId, setActiveScreenId] = useState('login');
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const activeScreen = HERO_SCREENS.find((item) => item.id === activeScreenId) || HERO_SCREENS[0];

  return (
    <section className="border-b border-[#DFE3F0] bg-[#F6F7FB] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Thesis Column */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#16142A] sm:text-5xl lg:text-[3.35rem]">
              Gestión escolar completa, app móvil y pagos en línea en un solo sistema.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-7 text-[#524F70] sm:text-lg">
              Centraliza matrícula SIMAT, notas SIEE (Decreto 1290), boletines con QR verificable, observador Ley 1620, PIAR y certificados desde el celular con recaudo PSE y tarjeta.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#precios" className="btn-primary">
                Ver Planes y Precios
                <ArrowRight size={16} aria-hidden="true" />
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
                Video Demo
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#DFE3F0] pt-6 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <CheckCircle2 size={15} className="text-[#0284C7]" aria-hidden="true" />
                  Normativa MEN
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  SIMAT plano, Decreto 1290, Ley 1620 y PIAR Decreto 1421.
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <ShieldCheck size={15} className="text-[#047857]" aria-hidden="true" />
                  Legal y QR (Ley 527)
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  Habeas Data ARCO, auditoría y validación QR en tiempo real.
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#16142A]">
                  <Smartphone size={15} className="text-[#C2410C]" aria-hidden="true" />
                  App + Pagos PSE
                </dt>
                <dd className="mt-1 text-xs leading-5 text-[#524F70]">
                  App Android para familias y recaudo en el Plan Pro.
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Live Screenshot Stage */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#DFE3F0] bg-white p-3 sm:p-4">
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
                      className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? 'bg-[#2D1B69] text-white'
                          : 'text-[#524F70] hover:bg-white/75 hover:text-[#16142A]'
                      }`}
                    >
                      {screen.label}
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
                  <span className="font-mono text-[11px] text-[#524F70]">{activeScreen.url}</span>
                  <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#047857]">
                    En vivo
                  </span>
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F7FB]">
                  <img
                    src={activeScreen.image}
                    alt={`Captura real de ${activeScreen.label} en Academis`}
                    className="h-full w-full object-cover object-top"
                  />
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
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16142A]/80 p-4 backdrop-blur-sm"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1D1147] px-5 py-3 text-white">
              <h2 id="demo-video-title" className="font-heading text-sm font-bold">
                Recorrido en video por Academis
              </h2>
              <button
                type="button"
                aria-label="Cerrar video"
                onClick={() => setIsVideoOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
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
          </div>
        </div>
      )}
    </section>
  );
}
