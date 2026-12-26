/** İçerik blokları — makale gövdeleri bu bloklardan oluşur. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; title?: string; text: string; variant?: 'info' | 'warn' }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'image'; image: string; alt: string; caption?: string };

export type Section = {
  /** Bağlantı ve içindekiler listesi için kimlik */
  id: string;
  title: string;
  blocks: Block[];
};

export type FaqItem = { q: string; a: string };

export type Service = {
  slug: string;
  /** Menü ve listelerde kullanılan kısa ad */
  title: string;
  /** Sayfa başlığındaki uzun ad */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  /** Kart ve listelerdeki tek cümlelik özet */
  summary: string;
  /** Sayfa başlığı altındaki giriş cümlesi */
  lead: string;
  /** src/images/index.ts içindeki görsel anahtarı */
  image: string;
  imageAlt: string;
  sections: Section[];
  faq: FaqItem[];
  /** İlgili hizmetlerin slug listesi */
  related: string[];
};

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  lead: string;
  kicker: string;
  image: string;
  imageAlt: string;
  sections: Section[];
  faq?: FaqItem[];
};
