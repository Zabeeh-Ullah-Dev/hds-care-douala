import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import detailScreenSwap from '../assets/images/detail_screen_swap_1797950569918.jpg';
import detailBatteryModule from '../assets/images/detail_battery_module_1797950572067.jpg';
import detailWorkbenchMacro from '../assets/images/detail_workbench_macro_1797950570934.jpg';
import type { Language, LocaleCopy, ServiceId } from '../data/content';
import { filterServices, type ServiceFilter } from '../utils/repairBuilder';
import { StudioImage } from './StudioImage';

interface CapabilitiesProps {
  lang: Language;
  copy: LocaleCopy;
  onSelectService: (serviceId: ServiceId) => void;
}

const FEATURED_MEDIA: Partial<Record<ServiceId, { src: string; altEn: string; altFr: string }>> = {
  screen: {
    src: detailScreenSwap,
    altEn: 'Black OLED smartphone display resting beside a brushed titanium frame and precision calibration tool',
    altFr: "Écran OLED noir posé à côté d'un châssis en titane brossé et d'un outil de précision",
  },
  battery: {
    src: detailBatteryModule,
    altEn: 'Precision smartphone lithium battery cell, copper flex ribbons, and charging boards arranged neatly',
    altFr: 'Batterie lithium, nappes en cuivre et cartes de charge disposées proprement',
  },
  charge: {
    src: detailWorkbenchMacro,
    altEn: 'Technician hands in dark nitrile gloves connecting a smartphone internal ribbon cable with tweezers',
    altFr: "Mains d'un technicien connectant une nappe interne de smartphone à la pince de précision",
  },
};

export function Capabilities({ lang, copy, onSelectService }: CapabilitiesProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');
  const services = filterServices(lang, filter);

  const featured = services.filter((s) => s.id in FEATURED_MEDIA);
  const secondary = services.filter((s) => !(s.id in FEATURED_MEDIA));

  const filterTabs: { id: ServiceFilter; label: string }[] = [
    { id: 'all', label: copy.filterAll },
    { id: 'hardware', label: copy.filterHardware },
    { id: 'diagnostics', label: copy.filterDiagnostics },
  ];

  return (
    <section id="services" className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium text-ink-tertiary">{copy.servicesIndex}</p>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              {copy.servicesTitle}
            </h2>
            <p className="max-w-[54ch] text-base leading-[1.6] text-ink-secondary">
              {copy.servicesSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.servicesTitle}
            className="inline-flex self-start rounded-sm border border-hairline bg-surface p-1 lg:self-end"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] rounded-[2px] px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-ink text-[#f5f5f2]'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((service, index) => {
              const media = FEATURED_MEDIA[service.id]!;
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-hairline bg-surface transition-colors duration-200 hover:border-ink/30"
                >
                  <div className="overflow-hidden border-b border-hairline bg-surface-muted">
                    <StudioImage
                      src={media.src}
                      alt={lang === 'fr' ? media.altFr : media.altEn}
                      fallbackLabel={copy.imageFallbackLabel}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-2.5">
                      <p className="font-mono text-xs text-ink-tertiary tabular-nums">
                        {String(index + 1).padStart(2, '0')} · {service.specLabel}
                      </p>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-[1.6] text-ink-secondary">
                        {service.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover whitespace-nowrap"
                    >
                      {copy.serviceCta}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {secondary.length > 0 && (
          <div className={featured.length > 0 ? 'mt-8 border-t border-hairline' : 'mt-6'}>
            <div className="divide-y divide-hairline border-b border-hairline">
              {secondary.map((service, index) => {
                const displayNumber = String(featured.length + index + 1).padStart(2, '0');
                return (
                  <article
                    key={service.id}
                    className="grid gap-4 py-6 transition-colors duration-150 hover:bg-surface/70 md:grid-cols-12 md:items-center md:px-4"
                  >
                    <div className="flex items-baseline gap-4 md:col-span-4">
                      <span className="font-mono text-xs text-ink-tertiary tabular-nums">
                        {displayNumber}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                          {service.title}
                        </h3>
                        <p className="font-mono text-xs text-ink-tertiary">{service.specLabel}</p>
                      </div>
                    </div>

                    <p className="text-sm leading-[1.6] text-ink-secondary md:col-span-5">
                      {service.description}
                    </p>

                    <div className="md:col-span-3 md:flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent whitespace-nowrap shrink-0"
                      >
                        {copy.serviceCta}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
