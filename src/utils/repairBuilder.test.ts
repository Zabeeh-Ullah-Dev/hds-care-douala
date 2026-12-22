import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRepairMessage,
  buildWhatsAppUrl,
  filterServices,
  formatBrandButtonLabel,
  formatDeviceLabel,
  getProblemIndexForService,
  normalizeModelInput,
} from './repairBuilder';

test('normalizeModelInput collapses whitespace and trims ends', () => {
  assert.equal(normalizeModelInput('  Galaxy   A54  '), 'Galaxy A54');
  assert.equal(normalizeModelInput('   '), '');
});

test('formatDeviceLabel avoids duplicating brand prefix and localizes Other brand', () => {
  assert.equal(formatDeviceLabel('iPhone', ''), 'iPhone');
  assert.equal(formatDeviceLabel('Samsung', 'Galaxy A54'), 'Samsung Galaxy A54');
  assert.equal(formatDeviceLabel('iPhone', 'iPhone 13 Pro'), 'iPhone 13 Pro');
  assert.equal(formatDeviceLabel('Other', '', 'en'), 'phone');
  assert.equal(formatDeviceLabel('Other', '', 'fr'), 'téléphone');
  assert.equal(formatDeviceLabel('Other', 'Pixel 8', 'fr'), 'Pixel 8');
  assert.equal(formatBrandButtonLabel('Other', 'fr'), 'Autre');
  assert.equal(formatBrandButtonLabel('Other', 'en'), 'Other');
});

test('buildRepairMessage formats English and French messages with urgency flag', () => {
  const en = buildRepairMessage({
    lang: 'en',
    problemIndex: 0,
    brand: 'iPhone',
    model: ' 12  mini ',
    urgency: 'standard',
  });
  assert.equal(
    en,
    'Hello HDS Care, my iPhone 12 mini has a problem: Cracked screen. Please can you tell me the price and how long the repair takes? Thank you.'
  );

  const fr = buildRepairMessage({
    lang: 'fr',
    problemIndex: 1,
    brand: 'Samsung',
    model: 'Galaxy A54',
    urgency: 'urgent',
  });
  assert.equal(
    fr,
    'Bonjour HDS Care, mon Samsung Galaxy A54 a un problème : Batterie se décharge vite (demande urgente). Pouvez-vous me dire le prix et le délai de réparation ? Merci.'
  );
});

test('buildRepairMessage safely clamps out-of-range problem indices', () => {
  const msg = buildRepairMessage({
    lang: 'en',
    problemIndex: 99,
    brand: 'Tecno',
    model: '',
    urgency: 'standard',
  });
  assert.ok(msg.includes('Cracked screen'));
});

test('buildWhatsAppUrl encodes text and strips non-digits from phone number', () => {
  const url = buildWhatsAppUrl('Hello HDS Care!', '+237 6 96 21 67 17');
  assert.equal(url, 'https://wa.me/237696216717?text=Hello%20HDS%20Care!');
});

test('filterServices partitions hardware and diagnostics services accurately', () => {
  assert.equal(filterServices('en', 'all').length, 8);
  assert.equal(filterServices('en', 'hardware').length, 5);
  assert.equal(filterServices('fr', 'diagnostics').length, 3);
});

test('getProblemIndexForService maps service IDs to matching builder indices', () => {
  assert.equal(getProblemIndexForService('en', 'battery'), 1);
  assert.equal(getProblemIndexForService('fr', 'charge'), 2);
  assert.equal(getProblemIndexForService('en', 'water'), 6);
});
