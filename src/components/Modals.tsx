import { FormEvent, useEffect, useState } from 'react';
import { MAKI_BRAND_ASSETS } from './MakiLogo';

export type ActiveModal = 'login' | 'privacidad' | 'terminos' | null;

interface ModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
}

export function Modals({ activeModal, onClose }: ModalsProps) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginStatus, setLoginStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) {
      setLoginStatus(null);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPass.trim()) return;
    setLoginStatus(`Verificando acceso para ${loginEmail.trim()}...`);
    window.setTimeout(() => {
      setLoginEmail('');
      setLoginPass('');
      setLoginStatus(null);
      onClose();
    }, 850);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={
        activeModal === 'login'
          ? 'login-modal-title'
          : activeModal === 'privacidad'
            ? 'priv-modal-title'
            : 'term-modal-title'
      }
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-modal-backdrop fixed inset-0 z-50 bg-forest-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      {activeModal === 'login' && (
        <div className="animate-modal-panel bg-surface-white rounded-xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-light-outline">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={MAKI_BRAND_ASSETS.isotipo}
                alt=""
                aria-hidden="true"
                className="w-8 h-8 object-contain rounded-[8px] shrink-0"
              />
              <h2 id="login-modal-title" className="font-headline text-title-lg text-forest-deep truncate">
                Ingresar a Maki POS
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-surface-neutral text-forest-deep inline-flex items-center justify-center hover:bg-surface-mint transition-colors cursor-pointer shrink-0"
              aria-label="Cerrar modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="login-email" className="block font-label text-label-lg text-forest-deep mb-1">
                Correo electrónico
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="usuario@tuempresa.com"
                className="w-full text-base rounded-md border border-light-outline px-4 py-2.5 text-forest-deep transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
              />
            </div>
            <div>
              <label htmlFor="login-pass" className="block font-label text-label-lg text-forest-deep mb-1">
                Contraseña
              </label>
              <input
                id="login-pass"
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                className="w-full text-base rounded-md border border-light-outline px-4 py-2.5 text-forest-deep transition-all duration-200 focus:outline-none focus:border-forest-deep focus:ring-3 focus:ring-lime-electric/45"
              />
            </div>
            {loginStatus && (
              <p className="animate-modal-panel font-body text-label-sm text-forest-deep bg-surface-mint px-3 py-2 rounded-md flex items-center gap-2">
                <span
                  className="inline-block w-3.5 h-3.5 rounded-full border-2 border-forest-deep border-t-transparent animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>{loginStatus}</span>
              </p>
            )}
            <button
              type="submit"
              className="btn-sheen min-h-[44px] w-full py-3 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg cursor-pointer transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
            >
              Acceder al panel
            </button>
          </form>
        </div>
      )}

      {activeModal === 'privacidad' && (
        <div className="animate-modal-panel bg-surface-white rounded-xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-light-outline">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 id="priv-modal-title" className="font-headline text-title-lg text-forest-deep">
              Políticas de Privacidad
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-surface-neutral text-forest-deep inline-flex items-center justify-center hover:bg-surface-mint transition-colors cursor-pointer shrink-0"
              aria-label="Cerrar modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant mb-4">
            Maki POS y FENIX Corp protegen los datos personales y tributarios de tu negocio conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador. La información enviada en formularios se utiliza exclusivamente para asesoría comercial y soporte técnico.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
          >
            Entendido
          </button>
        </div>
      )}

      {activeModal === 'terminos' && (
        <div className="animate-modal-panel bg-surface-white rounded-xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-light-outline">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 id="term-modal-title" className="font-headline text-title-lg text-forest-deep">
              Términos y Condiciones
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-surface-neutral text-forest-deep inline-flex items-center justify-center hover:bg-surface-mint transition-colors cursor-pointer shrink-0"
              aria-label="Cerrar modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant mb-4">
            Los planes anuales de Maki POS incluyen actualizaciones continuas del sistema, alojamiento seguro en la nube y soporte técnico según la modalidad contratada. Todos los precios mostrados no incluyen IVA vigente.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-forest-deep text-lime-electric font-label text-label-lg cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
