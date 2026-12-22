import {
  PROBLEMS,
  SERVICES,
  WHATSAPP_NUMBER,
  type Language,
  type ServiceCategory,
  type ServiceItem,
} from '../data/content';

export type RepairUrgency = 'standard' | 'urgent';
export type ServiceFilter = 'all' | ServiceCategory;

export interface RepairDraft {
  lang: Language;
  problemIndex: number;
  brand: string;
  model: string;
  urgency: RepairUrgency;
}

export function normalizeModelInput(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

export function formatDeviceLabel(
  brand: string,
  rawModel: string,
  lang: Language = 'en',
): string {
  const cleanBrand = brand.trim() || 'Other';
  const cleanModel = normalizeModelInput(rawModel);
  const isOther = cleanBrand.toLowerCase() === 'other';

  if (isOther) {
    if (cleanModel) {
      return cleanModel;
    }
    return lang === 'fr' ? 'téléphone' : 'phone';
  }
  if (!cleanModel) {
    return cleanBrand;
  }
  const lowerModel = cleanModel.toLowerCase();
  if (lowerModel.startsWith(cleanBrand.toLowerCase() + ' ')) {
    return cleanModel;
  }
  return `${cleanBrand} ${cleanModel}`;
}

export function formatBrandButtonLabel(brand: string, lang: Language): string {
  if (lang === 'fr' && brand === 'Other') {
    return 'Autre';
  }
  return brand;
}

export function buildRepairMessage(draft: RepairDraft): string {
  const problems = PROBLEMS[draft.lang];
  const safeIndex =
    draft.problemIndex >= 0 && draft.problemIndex < problems.length ? draft.problemIndex : 0;
  const problemLabel = problems[safeIndex];
  const device = formatDeviceLabel(draft.brand, draft.model, draft.lang);

  if (draft.lang === 'fr') {
    const urgencyNote = draft.urgency === 'urgent' ? ' (demande urgente)' : '';
    return `Bonjour HDS Care, mon ${device} a un problème : ${problemLabel}${urgencyNote}. Pouvez-vous me dire le prix et le délai de réparation ? Merci.`;
  }

  const urgencyNote = draft.urgency === 'urgent' ? ' (urgent)' : '';
  return `Hello HDS Care, my ${device} has a problem: ${problemLabel}${urgencyNote}. Please can you tell me the price and how long the repair takes? Thank you.`;
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = WHATSAPP_NUMBER): string {
  const digits = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function filterServices(lang: Language, filter: ServiceFilter): readonly ServiceItem[] {
  const items = SERVICES[lang];
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.category === filter);
}

export function getProblemIndexForService(lang: Language, serviceId: ServiceItem['id']): number {
  const match = SERVICES[lang].find((item) => item.id === serviceId);
  return match ? match.problemIndex : 0;
}
