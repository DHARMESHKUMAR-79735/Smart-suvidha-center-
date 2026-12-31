import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/business';
import {
  buildBookingMessage,
  buildBookingWhatsAppUrl,
  buildChecklistWhatsAppUrl,
  buildServiceWhatsAppUrl,
  filterServices,
  getCenterStatus,
  normalizeIndianMobile,
  validateBookingForm,
} from './suvidha';

test('filterServices filters accurately by category and search query', () => {
  assert.equal(filterServices(SERVICES, 'all').length, 17);
  assert.equal(filterServices(SERVICES, 'id-govt').length, 4);
  assert.equal(filterServices(SERVICES, 'punjab-seva').length, 6);
  assert.equal(filterServices(SERVICES, 'travel-utility').length, 3);
  assert.equal(filterServices(SERVICES, 'print-office').length, 4);

  const panSearch = filterServices(SERVICES, 'all', 'PAN');
  assert.ok(panSearch.some((s) => s.id === 'pan-card'));

  const fastagInTravel = filterServices(SERVICES, 'travel-utility', 'FASTag');
  assert.equal(fastagInTravel.length, 1);
  assert.equal(fastagInTravel[0].id, 'fastag-recharge');

  const noMatch = filterServices(SERVICES, 'print-office', 'Passport');
  assert.equal(noMatch.length, 0);
});

test('buildServiceWhatsAppUrl includes target WhatsApp number and exact service name', () => {
  const url = buildServiceWhatsAppUrl('PAN Card (New / Correction)');
  assert.ok(url.startsWith('https://wa.me/917973453468?text='));
  assert.ok(decodeURIComponent(url).includes('PAN Card (New / Correction)'));
});

test('buildChecklistWhatsAppUrl handles checked and unchecked items clearly', () => {
  const emptyUrl = buildChecklistWhatsAppUrl('Passport', [], 6);
  assert.ok(decodeURIComponent(emptyUrl).includes('Passport'));
  assert.ok(decodeURIComponent(emptyUrl).includes('preparing documents'));

  const partialUrl = buildChecklistWhatsAppUrl(
    'PAN Card',
    ['Aadhaar Card', '2 photos'],
    5
  );
  const decoded = decodeURIComponent(partialUrl);
  assert.ok(decoded.includes('2 of 5 documents ready'));
  assert.ok(decoded.includes('Aadhaar Card'));
  assert.ok(decoded.includes('2 photos'));
});

test('normalizeIndianMobile strips country code, leading zero, and spacing', () => {
  assert.equal(normalizeIndianMobile('+91 79734 53468'), '7973453468');
  assert.equal(normalizeIndianMobile('07973453468'), '7973453468');
  assert.equal(normalizeIndianMobile('79734-53468'), '7973453468');
});

test('validateBookingForm catches missing and invalid fields', () => {
  const emptyErrors = validateBookingForm({
    name: '',
    mobile: '',
    service: '',
    preferredTime: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.preferredTime);

  const badPhone = validateBookingForm({
    name: 'Harpreet Singh',
    mobile: '12345',
    service: 'PAN Card',
    preferredTime: 'Morning (9:00 AM – 11:30 AM)',
  });
  assert.equal(badPhone.name, undefined);
  assert.ok(badPhone.mobile);

  const valid = validateBookingForm({
    name: 'Simran Kaur',
    mobile: '+91 98765 43210',
    service: 'Passport Application Assistance',
    preferredTime: 'Afternoon (2:00 PM – 4:00 PM)',
  });
  assert.deepEqual(valid, {});
});

test('buildBookingMessage and URL format details cleanly', () => {
  const input = {
    name: 'Simran Kaur',
    mobile: '09876543210',
    service: 'Passport Application Assistance',
    preferredTime: 'Afternoon (2:00 PM – 4:00 PM)',
  };
  const message = buildBookingMessage(input);
  assert.ok(message.includes('Simran Kaur'));
  assert.ok(message.includes('+91 9876543210'));
  assert.ok(message.includes('Passport Application Assistance'));
  assert.ok(message.includes('Afternoon (2:00 PM – 4:00 PM)'));

  const url = buildBookingWhatsAppUrl(input);
  assert.ok(url.startsWith('https://wa.me/917973453468?text='));
});

test('getCenterStatus computes accurate IST status for Mon-Sat and Sunday', () => {
  // Wednesday 10:30 AM IST = 05:00 UTC
  const wedOpen = new Date('2026-12-30T05:00:00Z');
  assert.equal(getCenterStatus(wedOpen).isOpen, true);
  assert.equal(getCenterStatus(wedOpen).headline, 'Open Today • Closes 6 PM');

  // Wednesday 7:30 PM IST = 14:00 UTC
  const wedClosed = new Date('2026-12-30T14:00:00Z');
  assert.equal(getCenterStatus(wedClosed).isOpen, false);
  assert.equal(getCenterStatus(wedClosed).headline, 'Opens Tomorrow • 9 AM');

  // Sunday 9:30 AM IST = 04:00 UTC (opens at 10 AM on Sunday)
  const sunBeforeOpen = new Date('2026-12-27T04:00:00Z');
  assert.equal(getCenterStatus(sunBeforeOpen).isOpen, false);
  assert.equal(getCenterStatus(sunBeforeOpen).headline, 'Opens Today • 10 AM');

  // Sunday 11:00 AM IST = 05:30 UTC
  const sunOpen = new Date('2026-12-27T05:30:00Z');
  assert.equal(getCenterStatus(sunOpen).isOpen, true);
  assert.equal(getCenterStatus(sunOpen).detail, 'Sunday 10 AM – 6 PM');

  // Saturday 7:00 PM IST = 13:30 UTC -> Tomorrow is Sunday 10 AM
  const satEvening = new Date('2026-12-26T13:30:00Z');
  assert.equal(getCenterStatus(satEvening).isOpen, false);
  assert.equal(getCenterStatus(satEvening).headline, 'Opens Tomorrow • 10 AM');
});
