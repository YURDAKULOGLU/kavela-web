// The business record, mirrored from the piece's piece.yaml (the one source for site, films and ads).
export const site = {
  name: 'Kavela',
  descriptor: 'Mobilya atölyesi ve mağazası',
  tagline: 'Hazırı mağazada, ölçüye özeli atölyede.',
  band: 'Konsept çalışma. Gerçek bir işletme değildir.',
  city: 'İstanbul',
  district: 'Kadıköy',
  address: 'Rende Sokağı No: 12, Hasanpaşa, Kadıköy / İstanbul',
  hours: 'Pazartesi - Cumartesi 10:00 - 19:00',
  hoursShort: 'Pzt - Cmt 10:00 - 19:00',
  closed: 'Pazar kapalı',
  phone: '+90 000 000 00 00',
  phoneHref: 'tel:+900000000000',
  whatsapp: '+90 000 000 00 01',
  whatsappNumber: '900000000001',
  founded: 1994,
  readyDays: 3,
  drawingDays: 3,
  customWeeks: '4-6',
  warrantyYears: 5,
  depositPercent: 40,
  studio: { name: 'Yurdakul Studio', url: 'https://yurdakul.net.tr/' },
} as const;

export const nav = [
  { href: 'koleksiyon/', label: 'Koleksiyon' },
  { href: 'ozel-uretim/', label: 'Özel Üretim' },
  { href: 'atolye/', label: 'Atölye ve Mağaza' },
] as const;

const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
/** A site-internal URL under the mount path: url('koleksiyon/') -> /kavela/koleksiyon/ */
export const url = (path = '') => base + path.replace(/^\//, '');

export const tl = (n: number) => n.toLocaleString('tr-TR') + ' TL';

export const waHref = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
