import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from './Logo';

const NAV_LINKS = [
  { href: '/#capturas', label: 'Capturas' },
  { href: '/#funcionalidades', label: 'Módulos' },
  { href: '/#app-pagos', label: 'App y Pagos PSE' },
  { href: '/#precios', label: 'Planes' },
  { to: '/acerca', label: 'Acerca' },
  { to: '/manual', label: 'Manual' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-[#DFE3F0] bg-white/95 backdrop-blur-md'
          : 'border-[#DFE3F0]/70 bg-[#F6F7FB]/95 backdrop-blur-sm'
      }`}
    >
      <div className="container-custom flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link to="/" aria-label="Inicio de Academis" className="shrink-0">
          <Logo className="w-10" showText={true} />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm font-medium text-[#524F70] transition-colors hover:text-[#2D1B69]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#524F70] transition-colors hover:text-[#2D1B69]"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="/#precios" className="btn-outline px-4 py-2 text-xs">
            Ver Planes
          </a>
          <a href="/#contacto" className="btn-primary px-5 py-2.5 text-xs">
            Solicitar Demo
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFE3F0] bg-white text-[#16142A] lg:hidden"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-[#DFE3F0] bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#16142A] hover:bg-[#F6F7FB]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#16142A] hover:bg-[#F6F7FB]"
                >
                  {item.label}
                </a>
              )
            )}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#EEF0F8] pt-3">
              <a
                href="/#precios"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-outline w-full text-xs"
              >
                Planes
              </a>
              <a
                href="/#contacto"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary w-full text-xs"
              >
                Solicitar Demo
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
