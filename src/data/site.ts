/**
 * TÜM İLETİŞİM BİLGİLERİ BU DOSYADADIR.
 * -------------------------------------
 * Aşağıdaki {{...}} alanlarını gerçek bilgilerle değiştirmeniz yeterlidir;
 * site genelindeki tüm telefon, WhatsApp, adres, saat ve harita alanları
 * otomatik olarak güncellenir. Başka hiçbir dosyaya dokunmanız gerekmez.
 *
 * Örnek doldurma:
 *   phone:     '0222 000 00 00'
 *   whatsapp:  '905550000000'          (ülke kodu ile, sadece rakam)
 *   address:   'Mahalle, Cadde No:1, Odunpazarı/Eskişehir'
 *   hours:     'Pazartesi - Cuma: 09:00 - 18:00\nCumartesi: 10:00 - 16:00\nPazar: Kapalı'
 *   instagram: 'https://www.instagram.com/kullaniciadi'
 *   mapEmbed:  Google Haritalar > Paylaş > Harita yerleştir > iframe src="..." içindeki adres
 *   logo:      '/images/logo.svg'      (dosyayı public/images/ içine koyun)
 */
export const site = {
  // --- Kimlik (gerekirse düzenleyin) ---
  personName: 'Ali Kadir Memişoğlu',
  role: 'Podolog',
  clinicName: 'Eskişehir Ayak Sağlığı Merkezi',
  businessName: 'Podolog Ali Kadir Memişoğlu – Eskişehir Ayak Sağlığı Merkezi',
  city: 'Eskişehir',
  url: 'https://eskisehirpodolojimerkezi.com',

  // --- DOLDURULACAK ALANLAR ---
  phone: '{{TELEFON}}',
  whatsapp: '{{WHATSAPP}}',
  address: '{{ADRES}}',
  hours: '{{SAATLER}}',
  instagram: '{{INSTAGRAM}}',
  mapEmbed: '{{HARITA}}',
  logo: '{{LOGO}}',

  // --- İsteğe bağlı görsel alanları ---
  // Boş bırakılırsa nötr bir görsel alanı gösterilir.
  // Dosyayı public/images/ içine koyup '/images/dosya.jpg' şeklinde yazın.
  heroImage: '',
  aboutImage: '',

  // Paylaşım görseli (WhatsApp / Facebook / X önizlemesi)
  ogImage: '/og.png',

  // Arama motorları için makine okunur çalışma saatleri (isteğe bağlı).
  // Boş bırakılırsa yapısal veriye eklenmez. Biçim: 'Mo-Fr 09:00-18:00'
  // Örnek: ['Mo-Fr 09:00-18:00', 'Sa 10:00-16:00']
  openingHoursSchema: [] as string[],
};

/** '{{ORNEK}}' biçimindeki doldurulmamış alanları tespit eder. */
export function isPlaceholder(value: string): boolean {
  return /^\{\{[A-ZÇĞİÖŞÜ_]+\}\}$/.test(value.trim());
}

/** Telefon: tel: bağlantısı için sadece rakam ve + işareti bırakır. */
export const telHref: string = isPlaceholder(site.phone)
  ? `tel:${site.phone}`
  : `tel:${site.phone.replace(/[^\d+]/g, '')}`;

/** WhatsApp: wa.me bağlantısı, hazır mesaj metniyle. */
export const whatsappText = 'Merhaba, randevu hakkında bilgi almak istiyorum.';
export const whatsappHref: string = isPlaceholder(site.whatsapp)
  ? `https://wa.me/${site.whatsapp}`
  : `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappText)}`;

/** Google Haritalar'da adresi açan bağlantı (adres doldurulduysa). */
export const mapsHref: string | null = isPlaceholder(site.address)
  ? null
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address}, ${site.city}`)}`;

/** Çalışma saatlerini satır satır döndürür (satır sonu \n ile ayrılır). */
export function hoursLines(): string[] {
  return site.hours.split('\n').map((line) => line.trim()).filter(Boolean);
}

/** Mutlak (canonical) adres üretir. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}
