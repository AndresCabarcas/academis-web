import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-[#F6F7FB] py-14 sm:py-20">
      <div className="container-custom max-w-4xl space-y-6">
        <Link to="/" className="btn-outline px-4 py-2 text-xs">
          <ArrowLeft size={15} aria-hidden="true" /> Volver al inicio
        </Link>

        <article className="folio-card space-y-5 p-6 text-sm leading-7 text-[#3E3B5B] sm:p-10">
          <h1 className="font-heading text-3xl font-extrabold text-[#16142A]">
            Términos y Condiciones del Servicio
          </h1>
          <p>
            El acceso y contratación de la plataforma <strong>Academis</strong> en sus planes <strong>Básico</strong>, <strong>Medio</strong> o <strong>Pro</strong> se rige por las siguientes condiciones aplicables a instituciones educativas y usuarios autorizados.
          </p>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">1. Alcance de los planes</h2>
            <p>
              El <strong>Plan Básico</strong> habilita los módulos académicos esenciales (hasta 250 estudiantes, 1 sede). El <strong>Plan Medio</strong> incluye todas las herramientas web (SIMAT, PIAR, Ley 1620, Certificados QR, Portal Familias e IA) sin App Móvil. El <strong>Plan Pro</strong> incorpora adicionalmente la App Móvil Android y la pasarela de pagos en línea (PSE, tarjetas y billeteras).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">2. Pagos en línea y pasarela PSE (Plan Pro)</h2>
            <p>
              Las transacciones de mensualidades y certificados procesadas mediante pasarelas aliadas (PSE, tarjetas o billeteras digitales) se rigen por las validaciones de la entidad financiera correspondiente y generan comprobante electrónico de recaudo para el colegio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">3. Validez documental y uso responsable</h2>
            <p>
              Los boletines y certificados con código QR cuentan con registro de validación bajo la <strong>Ley 527 de 1999</strong>. Cada institución es responsable de la veracidad de las calificaciones cargadas y la custodia de sus credenciales administrativas.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
