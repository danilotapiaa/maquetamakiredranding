import { MakiLogo } from './MakiLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export function Footer({ onOpenPrivacy, onOpenTerms }: FooterProps) {
  return (
    <footer className="bg-forest-deep text-surface-white border-t border-dark-outline py-10 sm:py-12">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-dark-outline">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <MakiLogo variant="footer" />
            <p className="font-body text-body-md text-sage-muted max-w-sm">
              Tu negocio bajo control, en la palma de tu mano. Punto de venta, facturación electrónica y gestión comercial de Grupo Fenix Corp.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-label text-label-sm text-lime-electric uppercase tracking-wider mb-3">
              Navegación
            </h3>
            <ul className="grid grid-cols-2 gap-2 font-body text-body-md text-sage-muted">
              <li>
                <a href="#inicio" className="hover:text-surface-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-surface-white transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-surface-white transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#planes" className="hover:text-surface-white transition-colors">
                  Planes
                </a>
              </li>
              <li>
                <a href="#integraciones" className="hover:text-surface-white transition-colors">
                  Integraciones
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-surface-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <h3 className="font-label text-label-sm text-lime-electric uppercase tracking-wider mb-1">
              Contacto directo
            </h3>
            <p className="font-body text-body-md text-sage-muted">Quito y Latacunga, Ecuador</p>
            <a
              href="https://wa.me/593984462763"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-lg text-lime-electric hover:underline"
            >
              +593 98 446 2763
            </a>
            <a
              href="mailto:ventas@makipos.la"
              className="font-body text-label-sm text-sage-muted hover:text-surface-white transition-colors"
            >
              ventas@makipos.la
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-sage-muted font-body text-label-sm">
          <p>© 2026 Maki. Parte de Grupo Fenix Corp. Todos los derechos reservados.</p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-surface-white cursor-pointer transition-colors"
            >
              Políticas de Privacidad
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-surface-white cursor-pointer transition-colors"
            >
              Términos y Condiciones
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
