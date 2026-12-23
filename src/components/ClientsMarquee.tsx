import { useMemo, useState } from 'react';
import { CLIENT_LOGOS, ClientLogo, INDUSTRY_VERTICALS } from '../data/makiData';

function resolveLocalAssetPath(localPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${localPath.replace(/^\.?\//, '')}`;
}

function ClientLogoCard({ client }: { client: ClientLogo }) {
  const sources = useMemo(() => {
    const list: string[] = [];
    if (client.logoUrl.trim()) list.push(client.logoUrl.trim());
    if (client.fallbackLogoUrl?.trim()) list.push(client.fallbackLogoUrl.trim());
    if (client.localLogoPath.trim()) list.push(resolveLocalAssetPath(client.localLogoPath.trim()));
    return list;
  }, [client.logoUrl, client.fallbackLogoUrl, client.localLogoPath]);

  const [sourceIndex, setSourceIndex] = useState(0);
  const activeSrc = sourceIndex < sources.length ? sources[sourceIndex] : '';

  const tileThemeClass = client.darkTile
    ? 'bg-[#003B2A] border border-[#003B2A]/20 px-6 hover:border-[#003B2A]/45 hover:shadow-md'
    : client.styleVariant === 'iconWithName'
      ? 'bg-white border border-[#003B2A]/10 px-5 gap-3 hover:border-[#003B2A]/25 hover:shadow-sm'
      : 'bg-white border border-[#003B2A]/10 px-7 hover:border-[#003B2A]/25 hover:shadow-sm';

  const handleImageError = () => {
    setSourceIndex((prev) => prev + 1);
  };

  const renderContent = () => {
    if (!activeSrc) {
      return (
        <span
          className={`font-display whitespace-nowrap leading-none transition-opacity duration-300 opacity-90 group-hover:opacity-100 ${
            client.darkTile ? 'text-white' : 'text-[#003B2A]'
          } ${client.wordmarkStyle ?? 'tracking-[0.04em] font-bold text-[17px]'}`}
        >
          {client.name}
        </span>
      );
    }

    if (client.styleVariant === 'roundBadge') {
      return (
        <img
          src={activeSrc}
          alt={client.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="h-12 w-12 rounded-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      );
    }

    if (client.styleVariant === 'iconWithName') {
      return (
        <>
          <img
            src={activeSrc}
            alt={client.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="h-11 w-11 rounded-xl object-cover shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <span className="font-bold text-sm text-[#003B2A] whitespace-nowrap">
            {client.name}
          </span>
        </>
      );
    }

    if (client.darkTile) {
      return (
        <img
          src={activeSrc}
          alt={client.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="max-h-12 max-w-[160px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      );
    }

    const imageToneClass = client.invertToDark
      ? 'brightness-0 opacity-85 group-hover:opacity-100'
      : 'opacity-90 group-hover:opacity-100';
    const imageShapeClass = client.roundedLogo ? 'rounded-full' : '';

    return (
      <img
        src={activeSrc}
        alt={client.name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className={`max-h-11 max-w-[165px] w-auto object-contain transition-all duration-300 group-hover:scale-[1.03] ${imageToneClass} ${imageShapeClass}`.trim()}
      />
    );
  };

  return (
    <div
      className={`group h-[72px] rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${tileThemeClass}`}
    >
      {renderContent()}
    </div>
  );
}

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
      <div className="marquee-wrapper marquee-fade-mask flex flex-col gap-3 py-1">
        {/* Row 1: Uniform 72px Client Logo Tiles */}
        <div className="marquee-track-left py-1">
          {[0, 1].map((halfIdx) => (
            <div
              key={`clients-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? true : undefined}
              className="min-w-max shrink-0 flex items-center gap-4 pr-4"
            >
              {[0, 1].map((rep) =>
                CLIENT_LOGOS.map((client) => (
                  <ClientLogoCard key={`${client.slug}-${halfIdx}-${rep}`} client={client} />
                )),
              )}
            </div>
          ))}
        </div>

        {/* Row 2: Visually Lighter Industry Vertical Pills */}
        <div className="marquee-track-right py-1">
          {[0, 1].map((halfIdx) => (
            <div
              key={`industries-half-${halfIdx}`}
              aria-hidden={halfIdx === 1 ? true : undefined}
              className="min-w-max shrink-0 flex items-center gap-3.5 pr-3.5"
            >
              {[0, 1, 2].map((rep) =>
                INDUSTRY_VERTICALS.map((item) => (
                  <span
                    key={`${item.label}-${halfIdx}-${rep}`}
                    className={`px-3.5 py-1 rounded-full font-label text-xs whitespace-nowrap shrink-0 opacity-80 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:opacity-100 hover:-translate-y-0.5 ${
                      item.variant === 'mint'
                        ? 'bg-surface-mint/70 text-[#003B2A]/85 border border-[#003B2A]/10 hover:border-emerald-brand/45'
                        : 'bg-surface-neutral/80 border border-light-outline/80 text-[#003B2A]/80 hover:border-[#003B2A]/25 hover:bg-surface-white'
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
