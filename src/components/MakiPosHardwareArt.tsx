export type HardwareDeviceKey =
  | 'imin-d4'
  | 'imin-falcon'
  | 'imin-swift-2-pro'
  | 'imin-swan'
  | 'tablets-android'
  | 'impresoras-termicas'
  | 'lectores-codigo'
  | 'cajon-balanza';

export function MakiPosHardwareArt({ device }: { device: HardwareDeviceKey }) {
  switch (device) {
    case 'imin-d4':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Desk base & stand */}
          <path d="M52 104 H128 L120 92 H60 Z" fill="#003B2A" />
          <path d="M76 74 L70 92 H110 L104 74 Z" fill="#1C4F3D" />
          {/* Main 15.6" touchscreen */}
          <rect x="28" y="20" width="96" height="58" rx="8" fill="#003B2A" stroke="#003B2A" strokeWidth="2" />
          <rect x="34" y="26" width="84" height="46" rx="4" fill="#133D30" />
          <rect x="40" y="32" width="44" height="10" rx="2" fill="#BBF43B" />
          <rect x="40" y="46" width="32" height="5" rx="2" fill="#9DD2BA" fillOpacity="0.6" />
          <rect x="40" y="55" width="40" height="5" rx="2" fill="#9DD2BA" fillOpacity="0.4" />
          <rect x="92" y="32" width="20" height="34" rx="3" fill="#BBF43B" fillOpacity="0.22" stroke="#BBF43B" strokeWidth="1.2" />
          {/* Secondary customer screen */}
          <rect x="114" y="34" width="38" height="44" rx="6" fill="#003B2A" stroke="#BBF43B" strokeWidth="1.5" />
          <rect x="119" y="39" width="28" height="34" rx="3" fill="#1C4F3D" />
          <rect x="124" y="45" width="18" height="6" rx="2" fill="#BBF43B" />
          <rect x="124" y="55" width="14" height="4" rx="1.5" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="124" y="62" width="18" height="6" rx="2" fill="#BBF43B" fillOpacity="0.45" />
        </svg>
      );
    case 'imin-falcon':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Angled compact POS stand */}
          <rect x="54" y="96" width="72" height="9" rx="4.5" fill="#003B2A" />
          <path d="M80 78 L72 96 H108 L100 78 Z" fill="#1C4F3D" />
          {/* Compact 10.1" tablet body */}
          <rect x="44" y="22" width="92" height="60" rx="10" fill="#003B2A" />
          <rect x="51" y="29" width="78" height="46" rx="5" fill="#144234" />
          <rect x="58" y="36" width="30" height="32" rx="4" fill="#1C4F3D" />
          <rect x="94" y="36" width="28" height="14" rx="3" fill="#BBF43B" />
          <rect x="94" y="54" width="28" height="14" rx="3" fill="#9DD2BA" fillOpacity="0.35" />
          {/* Integrated NFC reader badge */}
          <circle cx="122" cy="88" r="7" fill="#BBF43B" />
          <path d="M119 88 A3 3 0 0 1 125 88" stroke="#003B2A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'imin-swift-2-pro':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Paper receipt sticking out top */}
          <path d="M72 12 H108 V30 H72 Z" fill="#FFFFFF" stroke="#003B2A" strokeWidth="1.8" />
          <line x1="78" y1="19" x2="102" y2="19" stroke="#003B2A" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="24" x2="95" y2="24" stroke="#9DD2BA" strokeWidth="2" strokeLinecap="round" />
          {/* Handheld mobile POS body */}
          <rect x="64" y="26" width="52" height="84" rx="12" fill="#003B2A" />
          <rect x="70" y="34" width="40" height="58" rx="6" fill="#164637" />
          <rect x="75" y="40" width="30" height="10" rx="3" fill="#BBF43B" />
          <rect x="75" y="55" width="22" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="75" y="63" width="28" height="4" rx="2" fill="#9DD2BA" fillOpacity="0.55" />
          <rect x="75" y="75" width="30" height="11" rx="5.5" fill="#BBF43B" />
          <circle cx="90" cy="100" r="3" fill="#9DD2BA" />
        </svg>
      );
    case 'imin-swan':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Swan curved floating neck stand */}
          <ellipse cx="90" cy="103" rx="34" ry="6" fill="#003B2A" />
          <path d="M90 101 C90 86, 102 82, 98 68" stroke="#003B2A" strokeWidth="8" strokeLinecap="round" />
          {/* Flagship ultra-slim main display */}
          <rect x="26" y="18" width="102" height="56" rx="9" fill="#003B2A" />
          <rect x="31" y="23" width="92" height="46" rx="5" fill="#133D30" />
          {/* Restaurant table map motif */}
          <rect x="38" y="30" width="18" height="14" rx="3" fill="#BBF43B" />
          <rect x="61" y="30" width="18" height="14" rx="3" fill="#1C4F3D" stroke="#BBF43B" strokeWidth="1.2" />
          <rect x="38" y="48" width="18" height="14" rx="3" fill="#1C4F3D" stroke="#9DD2BA" strokeWidth="1.2" />
          <rect x="61" y="48" width="18" height="14" rx="3" fill="#BBF43B" fillOpacity="0.75" />
          <rect x="86" y="30" width="30" height="32" rx="4" fill="#1C4F3D" />
          <rect x="91" y="51" width="20" height="6" rx="3" fill="#BBF43B" />
          {/* Floating customer display */}
          <rect x="134" y="30" width="24" height="38" rx="5" fill="#003B2A" stroke="#BBF43B" strokeWidth="1.6" />
          <rect x="138" y="35" width="16" height="28" rx="2.5" fill="#1C4F3D" />
          <rect x="141" y="42" width="10" height="10" rx="2" fill="#BBF43B" />
        </svg>
      );
    case 'tablets-android':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          <rect x="32" y="20" width="116" height="80" rx="12" fill="#003B2A" />
          <rect x="40" y="27" width="100" height="66" rx="6" fill="#144234" />
          <rect x="47" y="34" width="48" height="10" rx="3" fill="#BBF43B" />
          <rect x="47" y="50" width="34" height="34" rx="5" fill="#1C4F3D" />
          <rect x="86" y="50" width="47" height="15" rx="4" fill="#1C4F3D" stroke="#9DD2BA" strokeWidth="1" />
          <rect x="86" y="69" width="47" height="15" rx="4" fill="#BBF43B" fillOpacity="0.25" stroke="#BBF43B" strokeWidth="1.2" />
          <circle cx="144" cy="60" r="2.2" fill="#9DD2BA" />
        </svg>
      );
    case 'impresoras-termicas':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Paper exiting top */}
          <path d="M62 16 H118 V46 H62 Z" fill="#FFFFFF" stroke="#003B2A" strokeWidth="2" />
          <line x1="72" y1="26" x2="108" y2="26" stroke="#003B2A" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="72" y1="33" x2="102" y2="33" stroke="#9DD2BA" strokeWidth="2" strokeLinecap="round" />
          <line x1="72" y1="40" x2="94" y2="40" stroke="#9DD2BA" strokeWidth="2" strokeLinecap="round" />
          {/* Thermal printer chassis */}
          <rect x="42" y="44" width="96" height="58" rx="12" fill="#003B2A" />
          <rect x="52" y="52" width="76" height="8" rx="4" fill="#1C4F3D" />
          <rect x="56" y="70" width="44" height="18" rx="4" fill="#144234" />
          <circle cx="118" cy="79" r="5" fill="#BBF43B" />
        </svg>
      );
    case 'lectores-codigo':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Barcode target */}
          <rect x="28" y="32" width="54" height="36" rx="6" fill="#FFFFFF" stroke="#003B2A" strokeWidth="1.8" />
          <path d="M38 40 V60 M43 40 V60 M46 40 V60 M52 40 V60 M56 40 V60 M62 40 V60 M65 40 V60 M71 40 V60" stroke="#003B2A" strokeWidth="2" strokeLinecap="round" />
          {/* Laser beam */}
          <path d="M84 50 L106 46 L106 56 Z" fill="#BBF43B" fillOpacity="0.55" />
          <line x1="34" y1="50" x2="76" y2="50" stroke="#13D066" strokeWidth="2" strokeLinecap="round" />
          {/* Scanner gun */}
          <path d="M104 34 L144 38 C150 39 154 44 152 50 L146 60 L122 58 L130 98 C131 103 127 107 122 107 H115 C111 107 108 103 108 99 L104 58 Z" fill="#003B2A" />
          <rect x="102" y="37" width="8" height="20" rx="3" fill="#BBF43B" />
        </svg>
      );
    case 'cajon-balanza':
      return (
        <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className="w-full h-full">
          {/* Cash drawer (bottom left) */}
          <rect x="20" y="64" width="84" height="38" rx="8" fill="#003B2A" />
          <rect x="28" y="74" width="68" height="20" rx="4" fill="#1C4F3D" />
          <rect x="52" y="81" width="20" height="6" rx="3" fill="#BBF43B" />
          {/* Digital scale (right) */}
          <rect x="108" y="34" width="52" height="10" rx="4" fill="#1C4F3D" />
          <path d="M114 44 H154 L160 102 H108 Z" fill="#003B2A" />
          <rect x="116" y="56" width="36" height="16" rx="4" fill="#BBF43B" />
          <text
            x="134"
            y="68"
            textAnchor="middle"
            fill="#003B2A"
            fontSize="9"
            fontWeight="800"
            fontFamily="Outfit, sans-serif"
          >
            1.25 kg
          </text>
          <rect x="118" y="80" width="10" height="6" rx="2" fill="#9DD2BA" fillOpacity="0.6" />
          <rect x="131" y="80" width="10" height="6" rx="2" fill="#9DD2BA" fillOpacity="0.6" />
          <rect x="144" y="80" width="8" height="6" rx="2" fill="#9DD2BA" fillOpacity="0.6" />
        </svg>
      );
  }
}
