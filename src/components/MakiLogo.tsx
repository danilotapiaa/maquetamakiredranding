import type { ServiceTabKey } from '../data/makiData';

interface MakiIsotipoProps {
  bgColor?: string;
  markColor?: string;
  className?: string;
}

interface MakiLogoProps {
  variant?: 'header' | 'badge' | 'footer' | 'dark';
  isotipoBgColor?: string;
  isotipoMarkColor?: string;
}

const BASE = import.meta.env.BASE_URL;

export const MAKI_BRAND_ASSETS = {
  isotipo: `${BASE}assets/brand/isotipo-verde.png`,
  wordmarkWhite: `${BASE}assets/brand/logo-blanco.png`,
  wordmarkGreen: `${BASE}assets/brand/logo-verde.png`,
  wordmarkBlack: `${BASE}assets/brand/logo-negro.png`,
};

export const MAKI_VERTICAL_ISOTIPOS: Record<
  ServiceTabKey,
  { bgColor: string; markColor: string }
> = {
  pos: { bgColor: '#BBF43B', markColor: '#003B2A' },
  vendor: { bgColor: '#68EAC8', markColor: '#003B2A' },
  contable: { bgColor: '#FF7373', markColor: '#003B2A' },
  app: { bgColor: '#71A4FF', markColor: '#003B2A' },
  delivery: { bgColor: '#FFE54A', markColor: '#003B2A' },
  reseller: { bgColor: '#FF88C1', markColor: '#003B2A' },
};

export function MakiIsotipo({
  bgColor = '#003B2A',
  markColor = '#BBF43B',
  className = 'w-8 h-8',
}: MakiIsotipoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="100" height="100" rx="26" fill={bgColor} />
      <g transform="translate(18.75, 25) scale(0.625)">
        <path
          d="M20 0 H40 V35 C40 42 36 46 29 46 H26 C22 46 20 48 20 52 V80 H0 V45 C0 38 4 34 11 34 H14 C18 34 20 32 20 28 Z"
          fill={markColor}
        />
        <path d="M40 50 A10 10 0 0 1 60 50 V80 H40 Z" fill={markColor} />
        <path
          d="M60 0 H80 V28 C80 32 82 34 86 34 H89 C96 34 100 38 100 45 V80 H80 V52 C80 48 78 46 74 46 H71 C64 46 60 42 60 35 Z"
          fill={markColor}
        />
      </g>
    </svg>
  );
}

export function MakiLogo({
  variant = 'header',
  isotipoBgColor,
  isotipoMarkColor,
}: MakiLogoProps) {
  if (variant === 'badge') {
    return (
      <div className="inline-flex items-center gap-2.5 shrink-0">
        <MakiIsotipo
          bgColor={isotipoBgColor ?? '#003B2A'}
          markColor={isotipoMarkColor ?? '#BBF43B'}
          className="w-8 h-8 shrink-0 transition-colors duration-500"
        />
        <img
          src={MAKI_BRAND_ASSETS.wordmarkGreen}
          alt="Maki Pos"
          className="h-[19px] w-auto object-contain shrink-0"
        />
      </div>
    );
  }

  if (variant === 'dark') {
    return (
      <div className="inline-flex items-center gap-2.5 shrink-0">
        <MakiIsotipo
          bgColor={isotipoBgColor ?? '#003B2A'}
          markColor={isotipoMarkColor ?? '#BBF43B'}
          className="w-8 h-8 shrink-0"
        />
        <img
          src={MAKI_BRAND_ASSETS.wordmarkBlack}
          alt="Maki Pos"
          className="h-[19px] w-auto object-contain shrink-0"
        />
      </div>
    );
  }

  const wordmarkHeight = variant === 'footer' ? 'h-[21px]' : 'h-[22px]';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <MakiIsotipo
        bgColor={isotipoBgColor ?? '#003B2A'}
        markColor={isotipoMarkColor ?? '#BBF43B'}
        className="w-9 h-9 rounded-[10px] ring-1 ring-lime-electric/35 shrink-0"
      />
      <img
        src={MAKI_BRAND_ASSETS.wordmarkWhite}
        alt="Maki Pos"
        className={`${wordmarkHeight} w-auto object-contain shrink-0`}
      />
    </div>
  );
}
