import galleryData from '@/data/gallery.json';

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
export const thumb = (n: number | string) => asset(`/images/thumbs/nvp-${String(n).padStart(2, '0')}.jpg`);
export const full = (n: number | string) => asset(`/images/full/nvp-${String(n).padStart(2, '0')}.jpg`);

export const PHONE_DISPLAY = '+1 (770) 878-2506';
export const WA_NUMBER = '17708782506';
export const WA = `https://wa.me/${WA_NUMBER}`;
export const WA_BOOK = `${WA}?text=${encodeURIComponent("Hi Naushad Virani Pictures! I'd like to book / check availability for my wedding or event.")}`;
export const IG = 'https://instagram.com/naushadviranipictures';
export const IG_DM = 'https://ig.me/m/naushadviranipictures';
export const HANDLE = '@naushadviranipictures';

export type Cat = 'nikah' | 'mehndi' | 'white' | 'details';
export type Photo = { file: string; w: number; h: number; cats: Cat[]; id: string };

export const PHOTOS = galleryData as Photo[];

export const CAT_LABEL: Record<Cat, string> = {
  nikah: 'Nikah',
  mehndi: 'Mehndi',
  white: 'White Wedding',
  details: 'Details & Decor',
};

export const altFor = (p: Photo) =>
  `${CAT_LABEL[p.cats.includes('details') ? 'details' : p.cats[0]]} photo by Naushad Virani Pictures`;
