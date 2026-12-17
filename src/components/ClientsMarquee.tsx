import { CLIENT_LOGOS, INDUSTRY_VERTICALS } from '../data/makiData';

export function ClientsMarquee() {
  return (
    <section
      aria-label="Clientes y sectores"
      className="bg-surface-white py-8 sm:py-10 border-b border-light-outline overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-gutter-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
        <p className="font-label text-label-lg text-light-on-surface-variant">
          Empresas e industrias que crecen con Maki en Ecuador y Perú
        </p>
        <span className="font-label text-label-sm text-forest-deep bg-surface-mint px-3 py-1 rounded-full self-start sm:self-auto whitespace-nowrap shrink-0">
          +4,500 NEGOCIOS ACTIVOS
        </span>
      </div>

      {/* Dual-Row Marquee */}
      <div className="marquee-wrapper flex flex-col gap-gutter-sm">
        {/* Row 1: Client Logo Cards */}
        <div className="marquee-track-left gap-gutter-md">
          <div className="flex items-center gap-gutter-md pr-gutter-md">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="px-6 py-3 rounded-md bg-surface-neutral border border-light-outline flex items-center gap-2.5 shrink-0"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${client.dotColorClass}`} aria-hidden="true" />
                <span className="font-title text-title-md text-forest-deep whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-gutter-md pr-gutter-md" aria-hidden="true">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={`${client.name}-dup`}
                className="px-6 py-3 rounded-md bg-surface-neutral border border-light-outline flex items-center gap-2.5 shrink-0"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${client.dotColorClass}`} />
                <span className="font-title text-title-md text-forest-deep whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Industry Vertical Pills */}
        <div className="marquee-track-right gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm pr-gutter-sm">
            {INDUSTRY_VERTICALS.map((item) => (
              <span
                key={item.label}
                className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
                  item.variant === 'mint'
                    ? 'bg-surface-mint text-forest-deep'
                    : 'bg-surface-neutral border border-light-outline text-forest-deep'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-gutter-sm pr-gutter-sm" aria-hidden="true">
            {INDUSTRY_VERTICALS.map((item) => (
              <span
                key={`${item.label}-dup`}
                className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
                  item.variant === 'mint'
                    ? 'bg-surface-mint text-forest-deep'
                    : 'bg-surface-neutral border border-light-outline text-forest-deep'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
