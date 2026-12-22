import { ArrowUpRight, Phone } from 'lucide-react';
import heroRepairLab from '../assets/images/hero_repair_lab_1797950569749.jpg';
import { PHONE_TEL, type Language, type LocaleCopy } from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';
import { StudioImage } from './StudioImage';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  copy: LocaleCopy;
}

export function Hero({ lang, onLanguageChange, copy }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(copy.msgGeneral);

  const specs = [
    { label: copy.specRatingLabel, value: copy.specRatingValue },
    { label: copy.specReviewsLabel, value: copy.specReviewsValue },
    { label: copy.specBrandsLabel, value: copy.specBrandsValue },
    { label: copy.specQuoteLabel, value: copy.specQuoteValue },
  ];

  return (
    <section id="top" className="border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-[1280px] px-5 pt-8 pb-12 sm:px-8 lg:px-12 lg:pt-14 lg:pb-16">
        <div className="mb-8 flex items-center justify-between gap-3 border-b border-hairline pb-4">
          <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-ink-secondary">
            <span>{copy.heroLocation}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>{copy.heroRating}</span>
          </div>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-hairline bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[30px] rounded-[2px] px-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-ink text-[#f5f5f2]'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[30px] rounded-[2px] px-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'fr'
                  ? 'bg-ink text-[#f5f5f2]'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              FR
            </button>
          </div>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-5">
              <h1 className="font-display text-[clamp(2.5rem,4.7vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
                {copy.heroHeadline}
              </h1>
              <p className="max-w-[48ch] text-pretty text-base leading-[1.6] text-ink-secondary sm:text-[17px]">
                {copy.heroLede}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
              >
                {copy.heroPrimaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PHONE_TEL}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 text-sm font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:decoration-ink whitespace-nowrap shrink-0 sm:justify-start"
              >
                <Phone className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span className="font-mono text-[13px] tabular-nums">{copy.heroSecondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-sm border border-hairline bg-surface-muted">
              <StudioImage
                src={heroRepairLab}
                alt={copy.heroImageAlt}
                fallbackLabel={copy.imageFallbackLabel}
                loading="eager"
                className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-[420px]"
              />
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-hairline pt-8 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
          {specs.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <dt className="text-xs font-medium text-ink-tertiary">{spec.label}</dt>
              <dd className="font-mono text-sm font-medium text-ink tabular-nums sm:text-[15px]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
