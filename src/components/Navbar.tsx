import { useState, useEffect, useRef, useCallback } from 'react';
import { MakiLogo } from './MakiLogo';
import { useScrollProgress } from '../hooks/useScrollProgress';

interface NavbarProps {
  onOpenLogin: () => void;
  currentRoute?: 'home' | 'maki-pos' | 'maki-vendor';
  onNavigateHome?: (sectionId?: string) => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'planes', label: 'Planes' },
  { id: 'integraciones', label: 'Integraciones' },
  { id: 'contacto', label: 'Contacto' },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({
  onOpenLogin,
  currentRoute = 'home',
  onNavigateHome,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { progress, isScrolled, activeSection, setActiveSection } = useScrollProgress(NAV_IDS, 24);
  const effectiveActiveSection = currentRoute !== 'home' ? 'servicios' : activeSection;

  const navContainerRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const updateIndicator = useCallback(() => {
    const activeEl = linkRefs.current[effectiveActiveSection];
    if (!activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [effectiveActiveSection]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    if (currentRoute !== 'home' && onNavigateHome) {
      event.preventDefault();
      onNavigateHome(id);
    }
  };

  const handleDemoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (currentRoute === 'maki-pos' || currentRoute === 'maki-vendor') {
      event.preventDefault();
      const targetId = currentRoute === 'maki-pos' ? 'demo-maki-pos' : 'demo-maki-vendor';
      const target = document.getElementById(targetId);
      if (target) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    } else {
      setActiveSection('contacto');
    }
  };

  const demoHref =
    currentRoute === 'maki-pos'
      ? '#demo-maki-pos'
      : currentRoute === 'maki-vendor'
        ? '#demo-maki-vendor'
        : '#contacto';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
        isScrolled
          ? 'h-[60px] bg-forest-deep/96 backdrop-blur-xl border-dark-outline/90 shadow-[0_8px_28px_rgba(0,18,12,0.34)]'
          : 'h-16 bg-forest-deep/88 backdrop-blur-md border-dark-outline/60'
      }`}
    >
      <div className="w-full max-w-[1520px] mx-auto h-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4">
        <a
          href={currentRoute === 'home' ? '#inicio' : '#/'}
          onClick={(e) => handleNavClick(e, 'inicio')}
          className="shrink-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric rounded-sm"
          aria-label="Maki Pos Inicio"
        >
          <MakiLogo variant="header" />
        </a>

        {/* Center Navigation Links with gliding active pill/underline */}
        <nav
          ref={navContainerRef}
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-2 xl:gap-4 relative py-1"
        >
          {indicator.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-forest-card/85 border border-lime-electric/25 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            >
              <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-lime-electric to-emerald-brand" />
            </span>
          )}
          {NAV_ITEMS.map((item) => {
            const isActive = effectiveActiveSection === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={currentRoute === 'home' ? `#${item.id}` : '#/'}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative z-10 px-3.5 py-1.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-lime-electric'
                    : 'text-sage-muted hover:text-surface-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions (2 exact buttons) */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center justify-center px-4 lg:px-5 py-2 rounded-full border border-dark-outline text-surface-white font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-forest-card hover:border-sage-muted/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
          >
            Ingresar
          </button>
          <a
            href={demoHref}
            onClick={handleDemoClick}
            className="btn-sheen inline-flex items-center justify-center px-4 lg:px-5 py-2 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-white"
          >
            Agendar demo
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-forest-card text-surface-white cursor-pointer transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
        >
          <span className="material-symbols-outlined transition-transform duration-200">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* 2px Scroll Progress Bar along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-lime-electric to-emerald-brand transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Animated Mobile Drawer Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
        className={`lg:hidden fixed inset-0 top-16 z-40 bg-forest-deep/55 backdrop-blur-[2px] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Animated Mobile Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-x-0 top-16 z-50 bg-forest-deep border-b border-dark-outline px-4 sm:px-6 py-4 max-h-[calc(100dvh-64px)] overflow-y-auto shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <nav aria-label="Menú móvil" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={currentRoute === 'home' ? `#${item.id}` : '#/'}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{
                transitionDelay: mobileMenuOpen ? `${idx * 35}ms` : '0ms',
              }}
              className={`min-h-[44px] flex items-center px-3 rounded-md font-label text-label-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
              } ${
                effectiveActiveSection === item.id
                  ? 'text-lime-electric bg-forest-card/70'
                  : 'text-sage-muted hover:text-surface-white hover:bg-forest-card/40'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div
          style={{ transitionDelay: mobileMenuOpen ? '210ms' : '0ms' }}
          className={`grid grid-cols-2 gap-2.5 pt-4 mt-3 border-t border-dark-outline transition-all duration-300 ${
            mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <button
            type="button"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLogin();
            }}
            className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-dark-outline text-surface-white font-label text-label-lg hover:bg-forest-card transition-colors cursor-pointer"
          >
            Ingresar
          </button>
          <a
            href={demoHref}
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={handleDemoClick}
            className="btn-sheen min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-lime-electric text-forest-deep font-label text-label-lg text-center"
          >
            Agendar demo
          </a>
        </div>
      </div>
    </header>
  );
}
