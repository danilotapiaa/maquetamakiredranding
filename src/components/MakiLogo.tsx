interface MakiLogoProps {
  variant?: 'header' | 'badge' | 'footer';
}

export function MakiLogo({ variant = 'header' }: MakiLogoProps) {
  if (variant === 'badge') {
    return (
      <div className="inline-flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-forest-deep">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 18V12.5C4 11.4 4.9 10.5 6 10.5C7.1 10.5 8 9.6 8 8.5V6H10.5V10.5C10.5 11.6 9.6 12.5 8.5 12.5C7.4 12.5 6.5 13.4 6.5 14.5V18H4Z"
              fill="#BBF43B"
            />
            <rect x="10.75" y="10.5" width="2.5" height="7.5" rx="1.25" fill="#BBF43B" />
            <path
              d="M20 18V12.5C20 11.4 19.1 10.5 18 10.5C16.9 10.5 16 9.6 16 8.5V6H13.5V10.5C13.5 11.6 14.4 12.5 15.5 12.5C16.6 12.5 17.5 13.4 17.5 14.5V18H20Z"
              fill="#BBF43B"
            />
          </svg>
        </span>
        <span className="font-display text-title-md text-forest-deep tracking-tight">maki</span>
      </div>
    );
  }

  const sizeClass = variant === 'footer' ? 'w-8 h-8' : 'w-9 h-9';
  const svgSize = variant === 'footer' ? 18 : 22;

  return (
    <div className="flex items-center gap-2.5">
      <span className={`inline-flex items-center justify-center ${sizeClass} rounded-sm bg-lime-electric`}>
        <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 18V12.5C4 11.4 4.9 10.5 6 10.5C7.1 10.5 8 9.6 8 8.5V6H10.5V10.5C10.5 11.6 9.6 12.5 8.5 12.5C7.4 12.5 6.5 13.4 6.5 14.5V18H4Z"
            fill="#003B2A"
          />
          <rect x="10.75" y="10.5" width="2.5" height="7.5" rx="1.25" fill="#003B2A" />
          <path
            d="M20 18V12.5C20 11.4 19.1 10.5 18 10.5C16.9 10.5 16 9.6 16 8.5V6H13.5V10.5C13.5 11.6 14.4 12.5 15.5 12.5C16.6 12.5 17.5 13.4 17.5 14.5V18H20Z"
            fill="#003B2A"
          />
        </svg>
      </span>
      <span className="font-display text-title-lg text-surface-white tracking-tight">maki</span>
    </div>
  );
}
