/**
 * TÜM İLETİŞİM VE KURUM BİLGİLERİ BU DOSYADADIR.
 * ----------------------------------------------
 * Aşağıdaki {{...}} alanlarını gerçek bilgilerle değiştirmeniz yeterlidir;
 * site genelindeki tüm telefon, WhatsApp, adres, saat, harita, e-posta ve
 * yasal metin alanları otomatik olarak güncellenir.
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
  // --- Kimlik ---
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

  // --- İletişim sayfası ve yasal metinler için ---
  email: '{{EPOSTA}}',
  /** Ulaşım / otopark notu. Örn. 'Tramvay ... durağına 3 dakika; sokak içi otopark mevcuttur.' */
  directions: '{{ULASIM}}',
  /** KVKK metinlerinde geçen veri sorumlusu unvanı */
  dataController: '{{VERI_SORUMLUSU}}',
  /** Hakkında sayfasındaki portre fotoğrafı: '/images/portre.jpg' */
  portrait: '{{PORTRE}}',

  // --- Hakkında sayfasındaki mesleki bilgiler ---
  // Uydurma bilgi yazılmaması için yer tutucu bırakıldı.
  // Doldurulmayan alanlar sayfada gösterilmez değil, yer tutucu olarak görünür.
  bioEducation: '{{EGITIM}}',
  bioExperience: '{{DENEYIM}}',
  bioMemberships: '{{UYELIKLER}}',

  // Paylaşım görseli (WhatsApp / Facebook / X önizlemesi)
  ogImage: '/og.png',

  // Arama motorları için makine okunur çalışma saatleri (isteğe bağlı).
  // Boş bırakılırsa yapısal veriye eklenmez. Biçim: 'Mo-Fr 09:00-18:00'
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

export const whatsappText = 'Merhaba, randevu hakkında bilgi almak istiyorum.';

/** WhatsApp bağlantısı. Özel metin verilebilir (randevu formu bunu kullanır). */
export function whatsappLink(message: string = whatsappText): string {
  if (isPlaceholder(site.whatsapp)) return `https://wa.me/${site.whatsapp}`;
  return `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const whatsappHref: string = whatsappLink();

/** Google Haritalar'da adresi açan bağlantı (adres doldurulduysa). */
export const mapsHref: string | null = isPlaceholder(site.address)
  ? null
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address}, ${site.city}`)}`;

/** Çalışma saatlerini satır satır döndürür (satır sonu \n ile ayrılır). */
export function hoursLines(): string[] {
  return site.hours.split('\n').map((line) => line.trim()).filter(Boolean);
}

/** 'Pazartesi - Cuma: 09:00 - 18:00' satırını etiket/değer olarak ayırır. */
export function hoursRows(): { label: string; value: string }[] {
  return hoursLines().map((line) => {
    const index = line.indexOf(':');
    if (index === -1) return { label: line, value: '' };
    return { label: line.slice(0, index).trim(), value: line.slice(index + 1).trim() };
  });
}

/** Mutlak (canonical) adres üretir. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}
