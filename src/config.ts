export const SITE_CONFIG = {
  brand: 'IRLEC',
  priceAnchor: 50000,
  currency: '₸',
  ownerName: 'Назар',
  telegramUsername: 'irlec',
  whatsappNumber: '77471897066',
  whatsappDisplay: '+7 747 189 7066',
  // Optional production endpoint returning 2xx JSON. Leave unset for local demo mode:
  orderEndpoint: (import.meta.env.VITE_ORDER_ENDPOINT as string | undefined) || '',
};

export const CASE_MEDIA = {
  'wishing-tree': {
    slug: 'wishing-tree',
    poster: `${import.meta.env.BASE_URL}posters/wishing-tree.webp`,
    demoUrl: `${import.meta.env.BASE_URL}demos/wishing-tree/index.html`,
  },
  auvane: {
    slug: 'auvane',
    poster: `${import.meta.env.BASE_URL}posters/auvane.webp`,
    demoUrl: `${import.meta.env.BASE_URL}demos/auvane/index.html`,
  },
  nocturne: {
    slug: 'nocturne',
    poster: `${import.meta.env.BASE_URL}posters/nocturne.webp`,
    demoUrl: `${import.meta.env.BASE_URL}demos/nocturne/index.html`,
  },
} as const;

export type CaseId = keyof typeof CASE_MEDIA;

export const CASE_ORDER: CaseId[] = ['wishing-tree', 'auvane', 'nocturne'];

export const ADDONS = [
  { id: 'scene', price: 25000 },
  { id: 'page', price: 15000 },
  { id: 'seo', price: 15000 },
  { id: 'express', price: 20000 },
] as const;

export type AddonId = (typeof ADDONS)[number]['id'];

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₸`;
}

export function buildTelegramUrl(text: string) {
  if (SITE_CONFIG.telegramUsername) {
    return `https://t.me/${SITE_CONFIG.telegramUsername}`;
  }
  const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://irlec.studio';
  return `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
}

export function buildWhatsappUrl(text: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
