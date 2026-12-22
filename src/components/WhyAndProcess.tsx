import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, WHY_ITEMS, type Language, type LocaleCopy } from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';

interface WhyAndProcessProps {
  lang: Language;
  copy: LocaleCopy;
}

export function WhyAndProcess({ lang, copy }: WhyAndProcessProps) {
  const whyItems = WHY_ITEMS[lang];
  const processSteps = PROCESS_STEPS[lang];
  const priceUrl = buildWhatsAppUrl(copy.msgPrice);

  return (
    <section id="process" className="border-b border-hairline bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8">
          <div className="order-1 space-y-3 lg:order-none lg:col-span-5">
            <p className="font-mono text-xs font-medium text-ink-tertiary">{copy.whyIndex}</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              {copy.whyTitle}
            </h2>
          </div>

          <div className="order-3 space-y-3 pt-4 lg:order-none lg:col-span-7 lg:pt-0">
            <p className="font-mono text-xs font-medium text-ink-tertiary">{copy.processIndex}</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              {copy.processTitle}
            </h2>
          </div>

          <div className="order-2 lg:order-none lg:col-span-5">
            <div className="divide-y divide-hairline border-y border-hairline">
              {whyItems.map((item, idx) => (
                <div key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-6">
                  <span className="font-mono text-xs text-ink-tertiary tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-ink-secondary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-4 flex flex-col justify-between gap-8 lg:order-none lg:col-span-7">
            <ol className="grid gap-6 sm:grid-cols-3">
              {processSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex flex-col justify-between gap-6 border-t border-ink/25 pt-5"
                >
                  <div className="space-y-2.5">
                    <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-ink-secondary">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col justify-between gap-6 rounded-sm border border-hairline bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-lg space-y-2">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                  {copy.bannerTitle}
                </h3>
                <p className="text-sm leading-[1.6] text-ink-secondary">{copy.bannerBody}</p>
              </div>
              <a
                href={priceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-semibold text-[#f5f5f2] transition-colors duration-150 hover:bg-accent whitespace-nowrap shrink-0"
              >
                {copy.bannerCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
