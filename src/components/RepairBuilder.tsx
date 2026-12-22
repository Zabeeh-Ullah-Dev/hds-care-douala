import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  BRANDS,
  PHONE_DISPLAY,
  PROBLEMS,
  type Language,
  type LocaleCopy,
} from '../data/content';
import {
  buildRepairMessage,
  buildWhatsAppUrl,
  formatBrandButtonLabel,
  formatDeviceLabel,
  type RepairUrgency,
} from '../utils/repairBuilder';

interface RepairBuilderProps {
  lang: Language;
  copy: LocaleCopy;
  problemIndex: number;
  onProblemChange: (index: number) => void;
}

export function RepairBuilder({
  lang,
  copy,
  problemIndex,
  onProblemChange,
}: RepairBuilderProps) {
  const [brand, setBrand] = useState<string>(BRANDS[0]);
  const [model, setModel] = useState<string>('');
  const [urgency, setUrgency] = useState<RepairUrgency>('standard');
  const [copied, setCopied] = useState<boolean>(false);

  const problems = PROBLEMS[lang];
  const deviceLabel = formatDeviceLabel(brand, model, lang);
  const message = buildRepairMessage({
    lang,
    problemIndex,
    brand,
    model,
    urgency,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  }

  return (
    <section id="quote" className="bg-obsidian py-16 text-[#f5f5f2] lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl space-y-3 border-b border-obsidian-line pb-8">
          <p className="font-mono text-xs font-medium text-[#9ca3af]">{copy.builderIndex}</p>
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#f5f5f2]">
            {copy.builderTitle}
          </h2>
          <p className="text-base leading-[1.6] text-[#b4b8bf]">{copy.builderSubtitle}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-[#f5f5f2]">
                <span aria-hidden="true" className="mr-2 font-mono text-xs text-[#9ca3af]">
                  01
                </span>
                {copy.builderStepProblem}
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {problems.map((problem, index) => {
                  const active = problemIndex === index;
                  return (
                    <button
                      key={problem}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onProblemChange(index)}
                      className={`min-h-[44px] rounded-sm border px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                        active
                          ? 'border-[#f5f5f2] bg-[#f5f5f2] text-obsidian'
                          : 'border-obsidian-line bg-obsidian-surface text-[#d8dce2] hover:border-[#f5f5f2]/40 hover:text-white'
                      }`}
                    >
                      {problem}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-[#f5f5f2]">
                <span aria-hidden="true" className="mr-2 font-mono text-xs text-[#9ca3af]">
                  02
                </span>
                {copy.builderStepBrand}
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BRANDS.map((item) => {
                  const active = brand === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBrand(item)}
                      className={`min-h-[42px] rounded-sm border px-3 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                        active
                          ? 'border-[#f5f5f2] bg-[#f5f5f2] text-obsidian'
                          : 'border-obsidian-line bg-obsidian-surface text-[#d8dce2] hover:border-[#f5f5f2]/40 hover:text-white'
                      }`}
                    >
                      {formatBrandButtonLabel(item, lang)}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-12">
              <div className="space-y-2 sm:col-span-8">
                <label
                  htmlFor="phone-model-input"
                  className="block text-sm font-semibold text-[#f5f5f2]"
                >
                  <span aria-hidden="true" className="mr-2 font-mono text-xs text-[#9ca3af]">
                    03
                  </span>
                  {copy.builderStepModel}
                </label>
                <input
                  id="phone-model-input"
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder={copy.builderModelPlaceholder}
                  maxLength={80}
                  className="min-h-[48px] w-full rounded-sm border border-obsidian-line bg-obsidian-surface px-4 py-3 text-sm text-white placeholder-[#7d8490] transition-colors duration-150 focus:border-[#19a974] focus:outline-none"
                />
                <p className="text-xs text-[#9ca3af]">{copy.builderModelHint}</p>
              </div>

              <fieldset className="space-y-2 sm:col-span-4">
                <legend className="text-sm font-semibold text-[#f5f5f2]">
                  <span aria-hidden="true" className="mr-2 font-mono text-xs text-[#9ca3af]">
                    04
                  </span>
                  {copy.builderUrgencyLabel}
                </legend>
                <div className="grid grid-cols-2 rounded-sm border border-obsidian-line bg-obsidian-surface p-0.5">
                  <button
                    type="button"
                    aria-pressed={urgency === 'standard'}
                    onClick={() => setUrgency('standard')}
                    className={`min-h-[42px] rounded-[2px] px-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      urgency === 'standard'
                        ? 'bg-[#f5f5f2] text-obsidian'
                        : 'text-[#b4b8bf] hover:text-white'
                    }`}
                  >
                    {copy.builderUrgencyStandard}
                  </button>
                  <button
                    type="button"
                    aria-pressed={urgency === 'urgent'}
                    onClick={() => setUrgency('urgent')}
                    className={`min-h-[42px] rounded-[2px] px-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      urgency === 'urgent'
                        ? 'bg-[#f5f5f2] text-obsidian'
                        : 'text-[#b4b8bf] hover:text-white'
                    }`}
                  >
                    {copy.builderUrgencyUrgent}
                  </button>
                </div>
              </fieldset>
            </div>
          </div>

          <aside className="rounded-sm border border-obsidian-line bg-obsidian-surface p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
            <div className="border-b border-obsidian-line pb-4">
              <h3 className="font-display text-lg font-semibold text-[#f5f5f2]">
                {copy.builderTicketTitle}
              </h3>
            </div>

            <dl className="divide-y divide-obsidian-line border-b border-obsidian-line text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9ca3af]">{copy.builderTicketTo}</dt>
                <dd className="font-mono text-xs text-[#f5f5f2] tabular-nums">{PHONE_DISPLAY}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9ca3af]">{copy.builderTicketDevice}</dt>
                <dd className="max-w-[220px] truncate font-medium text-[#f5f5f2]">{deviceLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9ca3af]">{copy.builderTicketIssue}</dt>
                <dd className="text-right font-medium text-[#f5f5f2]">{problems[problemIndex]}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9ca3af]">{copy.builderTicketPriority}</dt>
                <dd className="font-mono text-xs text-[#f5f5f2]">
                  {urgency === 'urgent' ? copy.builderUrgencyUrgent : copy.builderUrgencyStandard}
                </dd>
              </div>
            </dl>

            <div className="my-6 rounded-sm border border-obsidian-line bg-obsidian p-4">
              <p className="font-mono text-[13px] leading-[1.65] text-[#e5e7eb]">{message}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-accent-bright px-5 py-3 text-sm font-semibold text-obsidian transition-colors duration-150 hover:bg-[#22c086] whitespace-nowrap"
              >
                {copy.builderSendCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-obsidian-line px-4 py-3 text-sm font-medium text-[#f5f5f2] transition-colors duration-150 hover:border-[#f5f5f2]/50 whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent-bright" aria-hidden="true" />
                    {copy.builderCopiedCta}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    {copy.builderCopyCta}
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
