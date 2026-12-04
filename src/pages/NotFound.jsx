import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F6F7FB] px-4 py-20 text-center">
      <div className="folio-card max-w-md p-8 sm:p-10">
        <p className="font-heading text-5xl font-extrabold tabular-nums text-[#2D1B69]">404</p>
        <h1 className="mt-3 font-heading text-2xl font-extrabold text-[#16142A]">
          Página no encontrada
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#524F70]">
          La ruta que intentas abrir no existe o fue reubicada.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
