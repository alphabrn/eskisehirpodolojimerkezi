// Bu dosya otomatik olarak oluşturuldu: npm paketleri değil, src/images/stock içindeki
// fotoğrafları Astro'nun görsel iyileştirme hattına bağlar.
// Lisans ve kaynak bilgileri için bkz. IMAGES.md
import type { ImageMetadata } from 'astro';

import heroClinic from './stock/hero-clinic.jpg';
import handsCare from './stock/hands-care.jpg';
import instruments from './stock/instruments.jpg';
import clinicInterior from './stock/clinic-interior.jpg';
import healthyFeet from './stock/healthy-feet.jpg';
import footwear from './stock/footwear.jpg';
import diabetesCare from './stock/diabetes-care.jpg';
import running from './stock/running.jpg';
import elderlyCare from './stock/elderly-care.jpg';
import towelSoak from './stock/towel-soak.jpg';
import nailCare from './stock/nail-care.jpg';
import consultation from './stock/consultation.jpg';
import cream from './stock/cream.jpg';
import walking from './stock/walking.jpg';
import reception from './stock/reception.jpg';
import texture from './stock/texture.jpg';

export const images: Record<string, ImageMetadata> = {
  heroClinic,
  handsCare,
  instruments,
  clinicInterior,
  healthyFeet,
  footwear,
  diabetesCare,
  running,
  elderlyCare,
  towelSoak,
  nailCare,
  consultation,
  cream,
  walking,
  reception,
  texture,
};

/** Anahtara karşılık gelen görseli döndürür; bulunamazsa hata verir. */
export function img(name: string): ImageMetadata {
  const found = images[name];
  if (!found) throw new Error(`Görsel bulunamadı: ${name}`);
  return found;
}

/** Tüm stok fotoğraflar temsilidir; alt yazılarda bu not kullanılır. */
export const STOCK_NOTE = 'Temsili görseldir';
