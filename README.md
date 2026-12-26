# Eskişehir Podoloji Merkezi

Podolog Ali Kadir Memişoğlu – Eskişehir Ayak Sağlığı Merkezi için statik,
mobil öncelikli tanıtım sitesi.

- **Teknoloji:** [Astro](https://astro.build) + düz CSS (framework yok)
- **Tipografi:** Fraunces (başlıklar) + Inter (metin), `@fontsource` ile kendi
  sunucumuzdan sunulur — üçüncü taraf yazı tipi bağlantısı yoktur
- **Yayın:** GitHub Pages (GitHub Actions ile otomatik)
- **Alan adı:** https://eskisehirpodolojimerkezi.com

---

## 1) Doldurulması gereken bilgiler

Tüm iletişim ve kurum bilgileri **tek bir dosyadadır:**
[`src/data/site.ts`](src/data/site.ts)

Aşağıdaki `{{...}}` yer tutucularını gerçek bilgilerle değiştirin; site
genelindeki bütün alanlar otomatik güncellenir.

| Alan | Yer tutucu | Nasıl doldurulur |
| --- | --- | --- |
| `phone` | `{{TELEFON}}` | Ekranda görünecek telefon: `0222 000 00 00` |
| `whatsapp` | `{{WHATSAPP}}` | Ülke kodlu, yalnızca rakam: `905550000000` |
| `address` | `{{ADRES}}` | Açık adres |
| `hours` | `{{SAATLER}}` | Satırlar `\n` ile ayrılır: `'Pazartesi - Cuma: 09:00 - 18:00\nCumartesi: 10:00 - 16:00'` |
| `instagram` | `{{INSTAGRAM}}` | Tam adres: `https://www.instagram.com/kullaniciadi` |
| `mapEmbed` | `{{HARITA}}` | Google Haritalar yerleştirme adresi (aşağıya bakın) |
| `logo` | `{{LOGO}}` | `/images/logo.svg` |
| `email` | `{{EPOSTA}}` | İletişim ve KVKK metinlerinde kullanılır |
| `directions` | `{{ULASIM}}` | İletişim sayfasındaki ulaşım/otopark notu |
| `dataController` | `{{VERI_SORUMLUSU}}` | KVKK metinlerindeki veri sorumlusu unvanı |
| `portrait` | `{{PORTRE}}` | Hakkında sayfasındaki portre: `/images/portre.jpg` |
| `bioEducation` | `{{EGITIM}}` | Hakkında sayfasındaki eğitim bilgisi |
| `bioExperience` | `{{DENEYIM}}` | Mesleki geçmiş |
| `bioMemberships` | `{{UYELIKLER}}` | Üyelikler |

> Mesleki bilgiler bilerek yer tutucu bırakılmıştır: doğrulanmamış eğitim,
> unvan veya tarih bilgisi yazılmamalıdır.

Yer tutucular doldurulana kadar site **bozulmaz**: harita yerine bilgilendirme
paneli görünür, Instagram bağlantı yerine düz metin olarak gösterilir, randevu
formu ise telefonla aramaya yönlendirir.

### Google Haritalar adresi nasıl alınır?

Google Haritalar → işletmeyi bulun → **Paylaş** → **Harita yerleştir** →
`<iframe src="...">` içindeki **yalnızca `src` adresini** kopyalayın.

### İsteğe bağlı alanlar

| Alan | Açıklama |
| --- | --- |
| `openingHoursSchema` | Arama motorları için makine okunur saatler: `['Mo-Fr 09:00-18:00']` |
| `ogImage` | Paylaşım görseli (varsayılan `/og.png`) |

---

## 2) Geliştirme

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ klasörüne üretim derlemesi
npm run preview   # derlenmiş sitenin önizlemesi
```

Node.js 22.23.4 veya üzeri gerekir.

---

## 3) Sayfa yapısı (20 sayfa)

```
/                                 Ana sayfa
/hizmetler/                       Hizmetler listesi
/hizmetler/batik-tirnak/          Batık Tırnak
/hizmetler/nasir/                 Nasır
/hizmetler/tirnak-mantari/        Tırnak Mantarı
/hizmetler/diyabetik-ayak/        Diyabetik Ayak Bakımı
/hizmetler/medikal-ayak-bakimi/   Medikal Ayak Bakımı
/hizmetler/topuk-catlaklari/      Topuk Çatlakları
/hizmetler/tirnak-teli/           Tırnak Teli (ortonik tel)
/hizmetler/sigil-bakimi/          Siğil: değerlendirme ve yönlendirme
/hizmetler/ayak-bakimi-onerileri/ Ayak Bakımı Önerileri
/hakkinda/                        Hakkında
/rehber/                          Ayak Sağlığı Rehberi
/rehber/tirnak-kesimi/            Yazı
/rehber/ayakkabi-secimi/          Yazı
/rehber/ayak-terlemesi/           Yazı
/iletisim/                        İletişim + randevu formu
/kvkk/                            KVKK Aydınlatma Metni
/cerez-politikasi/                Çerez Politikası
404                               Sayfa bulunamadı
```

### İçerik nerede?

| Ne | Nerede |
| --- | --- |
| Hizmet metinleri | `src/content/services/<slug>.ts` |
| Rehber yazıları | `src/content/articles/<slug>.ts` |
| Hizmet sırası, öne çıkanlar | `src/content/services/index.ts` |
| Görsel kayıtları | `src/images/index.ts` (kaynaklar: [IMAGES.md](IMAGES.md)) |
| Sayfa düzenleri | `src/pages/` |

Hizmet ve yazı sayfaları blok tabanlıdır (`p`, `h3`, `list`, `ol`, `note`,
`quote`, `image`). Yeni bir hizmet eklemek için `src/content/services/` altına
bir dosya ekleyip `index.ts` içindeki diziye koymanız yeterlidir; sayfa, menü,
site haritası ve yapısal veri otomatik oluşur.

---

## 4) Randevu formu

İletişim sayfasındaki form **sunucuya veri göndermez**. Girilen bilgilerden bir
WhatsApp mesajı taslağı oluşturur ve `wa.me` bağlantısını açar. Bu nedenle
backend, veritabanı veya üçüncü taraf form servisi gerekmez.

---

## 5) Yayınlama

`main` dalına yapılan her push, `.github/workflows/deploy.yml` üzerinden siteyi
GitHub Pages'e yayınlar.

- Özel alan adı: `public/CNAME`
- Site adresi: `astro.config.mjs` içindeki `site` alanı

---

## 6) İçerik kuralları (önemli)

Site, sağlık alanındaki tanıtım kurallarına uygun hazırlanmıştır. İçerik
eklerken:

- Yalnızca **bilgilendirme** amaçlı yazın.
- Hasta yorumu, teşekkür mesajı, referans **eklemeyin**.
- Öncesi–sonrası görseli **kullanmayın**.
- "Garanti", "kesin çözüm", "%100", "en iyi", "tek seans" gibi **sonuç vaadi**
  içeren ifadeler kullanmayın.
- Fiyat, indirim, kampanya bilgisi **paylaşmayın**.
- Başka kurum veya kişilerle **karşılaştırma yapmayın**.
- Podologun tanı koymadığını/tedavi uygulamadığını belirten bilgilendirme
  notlarını kaldırmayın. "Muayene" yerine "Değerlendirme" kullanın.

---

## 7) Kalite ölçümleri

Son derlemede ölçülen değerler (Lighthouse, mobil ayarlar):

| Sayfa | Performans | Erişilebilirlik | En İyi Uygulamalar | SEO |
| --- | --- | --- | --- | --- |
| Ana sayfa | 100 | 100 | 100 | 100 |
| Hizmet sayfası | 99 | 100 | 100 | 100 |
| İletişim | 99 | 100 | 100 | 100 |

axe-core (WCAG 2.1 A/AA): 11 sayfa × 3 ekran genişliği (390/768/1440) →
**0 ihlal**.
