import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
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
            Política de Privacidad y Habeas Data (Ley 1581 de 2012)
          </h1>
          <p>
            En Academis aplicamos los principios de la <strong>Ley Estatutaria 1581 de 2012</strong>, el <strong>Decreto 1377 de 2013</strong> y la <strong>Ley 1098 de 2006</strong> para la protección integral de los datos personales tratados por cada institución educativa cliente.
          </p>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">1. Datos tratados y finalidad</h2>
            <p>
              Cada colegio actúa como Responsable del Tratamiento de los registros académicos, matrícula SIMAT, asistencia, evaluaciones Decreto 1290, convivencia Ley 1620, PIAR Decreto 1421, certificados y recaudos escolares. Academis opera como Encargado tecnológico bajo estrictas medidas de aislamiento por rol.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">2. Protección reforzada de menores y datos sensibles</h2>
            <p>
              Los datos de niños, niñas y adolescentes, así como diagnósticos de salud o convivencia escolar Tipo II/III, requieren autorización previa del acudiente legal y permanecen restringidos exclusivamente al personal autorizado de la institución.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-[#16142A]">3. Derechos ARCO y seguridad</h2>
            <p>
              Los titulares pueden ejercer sus derechos a Conocer, Actualizar, Rectificar y Suprimir información mediante el canal ARCO institucional (plazos legales de 10 y 15 días hábiles). Toda transmisión se realiza cifrada mediante TLS/HTTPS y cabeceras HTTP de seguridad.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
