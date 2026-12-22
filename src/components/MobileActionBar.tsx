import { ArrowUpRight, Phone } from 'lucide-react';
import { PHONE_TEL, type LocaleCopy } from '../data/content';
import { buildWhatsAppUrl } from '../utils/repairBuilder';

interface MobileActionBarProps {
  copy: LocaleCopy;
}

export function MobileActionBar({ copy }: MobileActionBarProps) {
  const whatsappUrl = buildWhatsAppUrl(copy.msgGeneral);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-canvas/96 px-4 py-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={PHONE_TEL}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-hairline bg-surface text-sm font-semibold text-ink whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
          {copy.stickyCall}
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm bg-accent text-sm font-semibold text-white whitespace-nowrap"
        >
          {copy.stickyWhatsApp}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
