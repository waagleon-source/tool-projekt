export function greet(name) {
  return `<p>Hallo, ${name}! Willkommen im Tool-Projekt.</p>`;
}

export function formatPrice(cents, currency = 'EUR') {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
  }).format(cents / 100);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[äöüß]/g, (m) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' })[m])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
