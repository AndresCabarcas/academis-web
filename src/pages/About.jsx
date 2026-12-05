import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Mail, MessageCircle, ShieldCheck, Smartphone } from 'lucide-react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-[#F6F7FB] py-14 sm:py-20">
      <div className="container-custom max-w-4xl space-y-6">
        <Link to="/" className="btn-outline px-4 py-2 text-xs">
          <ArrowLeft size={15} aria-hidden="true" /> Volver al inicio
        </Link>

        <article className="folio-card space-y-6 p-6 text-sm leading-7 text-[#3E3B5B] sm:p-10">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-[#16142A] sm:text-4xl">
              Acerca de Academis
            </h1>
            <p className="mt-3 text-base text-[#524F70]">
              <strong>Academis</strong> es una plataforma colombiana de gestión escolar y evaluación académica diseñada para colegios públicos y privados de preescolar, básica y media.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] p-4">
              <Building2 size={18} className="text-[#2D1B69]" aria-hidden="true" />
              <h2 className="mt-2 font-heading text-sm font-bold text-[#16142A]">Normativa MEN</h2>
              <p className="mt-1 text-xs leading-5 text-[#524F70]">
                Decreto 1290 (SIEE), archivo plano SIMAT (.txt), Ley 1620 de convivencia y PIAR bajo Decreto 1421 de 2017.
              </p>
            </div>
            <div className="rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] p-4">
              <ShieldCheck size={18} className="text-[#047857]" aria-hidden="true" />
              <h2 className="mt-2 font-heading text-sm font-bold text-[#16142A]">Seguridad y Datos</h2>
              <p className="mt-1 text-xs leading-5 text-[#524F70]">
                Verificación QR documental (Ley 527), auditoría inmutable, proxy IA seguro y cumplimiento de Habeas Data (Ley 1581).
              </p>
            </div>
            <div className="rounded-xl border border-[#DFE3F0] bg-[#F6F7FB] p-4">
              <Smartphone size={18} className="text-[#C2410C]" aria-hidden="true" />
              <h2 className="mt-2 font-heading text-sm font-bold text-[#16142A]">Web + App + PSE</h2>
              <p className="mt-1 text-xs leading-5 text-[#524F70]">
                Portal Web para familias, aplicación móvil Android y pasarela de pagos en línea (PSE, tarjetas y billeteras) en el Plan Pro.
              </p>
            </div>
          </div>

          <section className="space-y-2 border-t border-[#EEF0F8] pt-5">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">Contacto Institucional Directo</h2>
            <p>
              Nuestro equipo acompaña la configuración del SIEE, la importación de matrículas y la capacitación docente en todo el país.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="mailto:contacto@academis.com.co" className="btn-outline px-4 py-2 text-xs">
                <Mail size={15} aria-hidden="true" />
                <span>contacto@academis.com.co</span>
              </a>
              <a
                href="https://wa.me/573216297467"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2 text-xs"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp: 321 629 7467</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
