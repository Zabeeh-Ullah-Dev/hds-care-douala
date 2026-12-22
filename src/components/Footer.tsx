import {
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  type Language,
  type LocaleCopy,
} from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  copy: LocaleCopy;
}

export function Footer({ lang, onLanguageChange, copy }: FooterProps) {
  const popular = SERVICES[lang].slice(0, 5);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian pb-20 pt-14 text-[#f5f5f2] md:pb-12 lg:pt-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-obsidian-line pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-[-0.03em] text-[#f5f5f2]"
            >
              HDS Care
            </a>
            <p className="max-w-[38ch] text-sm leading-[1.6] text-[#a5abb5]">{copy.footerAbout}</p>
            <p className="font-mono text-xs text-[#a5abb5] tabular-nums">
              {copy.heroRating} · {copy.footerLocation}
            </p>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-semibold text-[#f5f5f2]">{copy.footerContact}</h3>
            <ul className="space-y-2 text-sm text-[#b4b8bf]">
              <li>
                <a
                  href={PHONE_TEL}
                  className="inline-flex min-h-[36px] items-center font-mono text-[13px] transition-colors duration-150 hover:text-white tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(copy.msgGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-white"
                >
                  WhatsApp · {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="#quote"
                  className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-white"
                >
                  {copy.footerLocation}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-[#f5f5f2]">{copy.footerPopular}</h3>
            <ul className="space-y-1.5 text-sm text-[#b4b8bf]">
              {popular.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildWhatsAppUrl(copy.msgService(item.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center transition-colors duration-150 hover:text-white"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-[#9ca3af] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {year} HDS Care</span>
            <span aria-hidden="true">·</span>
            <span>{copy.footerNote}</span>
          </div>

          <div className="inline-flex items-center gap-3">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] font-medium transition-colors duration-150 ${
                lang === 'en' ? 'text-white underline underline-offset-4' : 'hover:text-white'
              }`}
            >
              English
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[32px] font-medium transition-colors duration-150 ${
                lang === 'fr' ? 'text-white underline underline-offset-4' : 'hover:text-white'
              }`}
            >
              Français
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
