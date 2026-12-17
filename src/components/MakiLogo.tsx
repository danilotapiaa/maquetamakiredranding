interface MakiLogoProps {
  variant?: 'header' | 'badge' | 'footer' | 'dark';
}

const BASE = import.meta.env.BASE_URL;

export const MAKI_BRAND_ASSETS = {
  isotipo: `${BASE}assets/brand/isotipo-verde.png`,
  wordmarkWhite: `${BASE}assets/brand/logo-blanco.png`,
  wordmarkGreen: `${BASE}assets/brand/logo-verde.png`,
  wordmarkBlack: `${BASE}assets/brand/logo-negro.png`,
};

export function MakiLogo({ variant = 'header' }: MakiLogoProps) {
  if (variant === 'badge') {
    return (
      <div className="inline-flex items-center gap-2.5 shrink-0">
        <img
          src={MAKI_BRAND_ASSETS.isotipo}
          alt=""
          aria-hidden="true"
          className="w-8 h-8 object-contain rounded-[8px] shrink-0"
        />
        <img
          src={MAKI_BRAND_ASSETS.wordmarkGreen}
          alt="Maki POS"
          className="h-[19px] w-auto object-contain shrink-0"
        />
      </div>
    );
  }

  if (variant === 'dark') {
    return (
      <div className="inline-flex items-center gap-2.5 shrink-0">
        <img
          src={MAKI_BRAND_ASSETS.isotipo}
          alt=""
          aria-hidden="true"
          className="w-8 h-8 object-contain rounded-[8px] shrink-0"
        />
        <img
          src={MAKI_BRAND_ASSETS.wordmarkBlack}
          alt="Maki POS"
          className="h-[19px] w-auto object-contain shrink-0"
        />
      </div>
    );
  }

  const iconSize = variant === 'footer' ? 'w-9 h-9' : 'w-9 h-9';
  const wordmarkHeight = variant === 'footer' ? 'h-[21px]' : 'h-[22px]';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <img
        src={MAKI_BRAND_ASSETS.isotipo}
        alt=""
        aria-hidden="true"
        className={`${iconSize} object-contain rounded-[10px] ring-1 ring-lime-electric/35 shrink-0`}
      />
      <img
        src={MAKI_BRAND_ASSETS.wordmarkWhite}
        alt="Maki POS"
        className={`${wordmarkHeight} w-auto object-contain shrink-0`}
      />
    </div>
  );
}
