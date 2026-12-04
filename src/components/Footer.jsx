import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-[#DFE3F0] bg-white text-[#524F70]">
      <div className="container-custom py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="w-11" showText={true} />
            <p className="mt-4 max-w-md text-sm leading-6 text-[#524F70]">
              Ecosistema web y móvil diseñado para instituciones educativas colombianas: administración escolar, cumplimiento MEN, app para familias y recaudo digital.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#065F46]">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Alineado a Decreto 1290 · Ley 1620 · Decreto 1421 · Ley 1581 · Ley 527</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-heading text-sm font-bold text-[#16142A]">Plataforma</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="/#capturas" className="hover:text-[#2D1B69]">Capturas Reales</a></li>
              <li><a href="/#funcionalidades" className="hover:text-[#2D1B69]">Módulos Completos</a></li>
              <li><a href="/#app-pagos" className="hover:text-[#2D1B69]">App Móvil y PSE</a></li>
              <li><a href="/#precios" className="hover:text-[#2D1B69]">Planes y Precios</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-heading text-sm font-bold text-[#16142A]">Recursos</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/manual" className="hover:text-[#2D1B69]">Manual de Usuario</Link></li>
              <li><a href="/#faq" className="hover:text-[#2D1B69]">Preguntas Frecuentes</a></li>
              <li><a href="/#contacto" className="hover:text-[#2D1B69]">Agendar Demostración</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading text-sm font-bold text-[#16142A]">Marco Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/privacidad" className="hover:text-[#2D1B69]">Política de Privacidad (Ley 1581)</Link></li>
              <li><Link to="/terminos" className="hover:text-[#2D1B69]">Términos y Condiciones</Link></li>
              <li>
                <a href="/#contacto" className="inline-flex items-center gap-1 font-semibold text-[#C2410C] hover:underline">
                  Solicitar cotización
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EEF0F8] pt-6 text-xs text-[#524F70] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Academis. Plataforma de Gestión Escolar en Colombia.</p>
          <p className="text-[11px] font-medium text-[#767396]">Web + App Android + Pasarela PSE</p>
        </div>
      </div>
    </footer>
  );
}
