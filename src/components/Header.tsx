import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { LocaleCopy } from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';

interface HeaderProps {
  copy: LocaleCopy;
}

export function Header({ copy }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(copy.msgGeneral);

  const navItems = [
    { href: '#services', label: copy.navServices },
    { href: '#quote', label: copy.navRepair },
    { href: '#process', label: copy.navProcess },
    { href: '#faq', label: copy.navFaq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-[-0.03em] text-ink whitespace-nowrap shrink-0"
        >
          HDS Care
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-sm bg-ink px-4 py-2 text-sm font-medium text-[#f5f5f2] transition-colors duration-150 hover:bg-accent md:inline-flex whitespace-nowrap shrink-0"
          >
            {copy.navAction}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.menuCloseLabel : copy.menuOpenLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline text-ink md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-hairline bg-canvas px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
