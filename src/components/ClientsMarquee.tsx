import { CLIENT_LOGOS, INDUSTRY_VERTICALS } from '../data/makiData';

export function ClientsMarquee() {
  return (
    <section
      aria-label="Clientes y sectores"
      className="bg-surface-white py-8 sm:py-10 border-b border-light-outline overflow-x-clip"
    >
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 mb-gutter-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
        <p className="font-label text-label-lg text-light-on-surface-variant">
          Empresas e industrias que crecen con Maki en Ecuador y Perú
        </p>
        <span className="font-label text-label-sm text-forest-deep bg-surface-mint px-3 py-1 rounded-full self-start sm:self-auto whitespace-nowrap shrink-0">
          +15.000 USUARIOS ACTIVOS
        </span>
      </div>

      {/* Dual-Row Seamless Infinite Marquee (two identical >100vw halves per row) */}
      <div className="marquee-wrapper marquee-fade-mask flex flex-col gap-gutter-sm py-1">
        {/* Row 1: Interactive Client Logo Cards */}
        <div className="marquee-track-left py-1">
          {[0, 1].map((halfIdx) => (
            <div
              key={`clients-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? true : undefined}
              className="min-w-max shrink-0 flex items-center gap-4 pr-4"
            >
              {[0, 1, 2].map((rep) =>
                CLIENT_LOGOS.map((client) => (
                  <div
                    key={`${client.name}-${halfIdx}-${rep}`}
                    className="px-6 py-3 rounded-md bg-surface-neutral border border-light-outline flex items-center gap-2.5 shrink-0 opacity-85 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:-translate-y-1 hover:bg-surface-white hover:border-lime-electric hover:shadow-[0_6px_18px_rgba(187,244,59,0.28)]"
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${client.dotColorClass}`}
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md text-forest-deep whitespace-nowrap">
                      {client.name}
                    </span>
                  </div>
                )),
              )}
            </div>
          ))}
        </div>

        {/* Row 2: Industry Vertical Pills */}
        <div className="marquee-track-right py-1">
          {[0, 1].map((halfIdx) => (
            <div
              key={`industries-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? true : undefined}
              className="min-w-max shrink-0 flex items-center gap-4 pr-4"
            >
              {[0, 1, 2].map((rep) =>
                INDUSTRY_VERTICALS.map((item) => (
                  <span
                    key={`${item.label}-${halfIdx}-${rep}`}
                    className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 opacity-90 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(19,208,102,0.18)] ${
                      item.variant === 'mint'
                        ? 'bg-surface-mint text-forest-deep border border-transparent hover:border-emerald-brand/50'
                        : 'bg-surface-neutral border border-light-outline text-forest-deep hover:border-lime-electric hover:bg-surface-white'
                    }`}
                  >
                    {item.label}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
