import { useState, useEffect } from 'react';
import { MakiLogo } from './MakiLogo';

interface NavbarProps {
  onOpenLogin: () => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'planes', label: 'Planes' },
  { id: 'integraciones', label: 'Integraciones' },
  { id: 'contacto', label: 'Contacto' },
];

export function Navbar({ onOpenLogin }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = (id?: string) => {
    if (id) setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-forest-deep/95 backdrop-blur-md border-b border-dark-outline transition-colors duration-state-change">
      <div className="max-w-[1240px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={() => handleMobileLinkClick('inicio')}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric rounded-sm"
          aria-label="Maki POS Inicio"
        >
          <MakiLogo variant="header" />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7 xl:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-lime-electric hover:text-lime-electric'
                    : 'text-sage-muted hover:text-surface-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center justify-center px-4 lg:px-5 py-2 rounded-full border border-dark-outline text-surface-white font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-forest-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
          >
            Ingresar
          </button>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-4 lg:px-5 py-2 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-white"
          >
            Agendar Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-forest-card text-surface-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 top-16 z-40 bg-forest-deep/50 backdrop-blur-[2px]"
          />
          <div className="lg:hidden fixed inset-x-0 top-16 z-50 bg-forest-deep border-b border-dark-outline px-4 sm:px-6 py-4 max-h-[calc(100dvh-64px)] overflow-y-auto shadow-2xl">
            <nav aria-label="Menú móvil" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleMobileLinkClick(item.id)}
                  className={`min-h-[44px] flex items-center px-3 rounded-md font-label text-label-lg transition-colors ${
                    activeSection === item.id
                      ? 'text-lime-electric bg-forest-card/60'
                      : 'text-sage-muted hover:text-surface-white hover:bg-forest-card/40'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-2.5 pt-4 mt-3 border-t border-dark-outline">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-dark-outline text-surface-white font-label text-label-lg hover:bg-forest-card transition-colors cursor-pointer"
              >
                Ingresar
              </button>
              <a
                href="#contacto"
                onClick={() => handleMobileLinkClick('contacto')}
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg text-center"
              >
                Agendar Demo
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
