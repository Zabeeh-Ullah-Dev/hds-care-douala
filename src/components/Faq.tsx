import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, type Language, type LocaleCopy } from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';

interface FaqProps {
  lang: Language;
  copy: LocaleCopy;
}

export function Faq({ lang, copy }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const items = FAQ_ITEMS[lang];
  const whatsappUrl = buildWhatsAppUrl(copy.msgGeneral);

  return (
    <section id="faq" className="bg-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-mono text-xs font-medium text-ink-tertiary">{copy.faqIndex}</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              {copy.faqTitle}
            </h2>
            <p className="text-sm leading-[1.6] text-ink-secondary">{copy.faqSubtitle}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-accent underline decoration-accent/35 underline-offset-4 transition-colors duration-150 hover:text-accent-hover hover:decoration-accent whitespace-nowrap"
            >
              {copy.faqContactAction}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-accent"
                  >
                    <span className="font-display text-base font-semibold tracking-[-0.015em] text-ink sm:text-lg">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-ink-secondary" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-accent" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-6 pr-8">
                      <p className="max-w-[65ch] text-sm leading-[1.65] text-ink-secondary sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
