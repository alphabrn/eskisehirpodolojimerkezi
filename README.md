# Eskişehir Podoloji Merkezi

Podolog Ali Kadir Memişoğlu – Eskişehir Ayak Sağlığı Merkezi için statik,
mobil öncelikli tanıtım sitesi.

- **Teknoloji:** [Astro](https://astro.build) + düz CSS (framework yok)
- **Yayın:** GitHub Pages (GitHub Actions ile otomatik)
- **Alan adı:** https://eskisehirpodolojimerkezi.com

---

## 1) Doldurulması gereken bilgiler

Tüm iletişim bilgileri **tek bir dosyadadır:** [`src/data/site.ts`](src/data/site.ts)

Aşağıdaki alanlardaki `{{...}}` yer tutucularını gerçek bilgilerle değiştirin.
Site genelindeki bütün telefon, WhatsApp, adres, saat ve harita alanları
otomatik güncellenir; başka hiçbir dosyaya dokunmanız gerekmez.

| Alan | Yer tutucu | Nasıl doldurulur | Örnek |
| --- | --- | --- | --- |
| `phone` | `{{TELEFON}}` | Ekranda görünecek telefon numarası | `0222 000 00 00` |
| `whatsapp` | `{{WHATSAPP}}` | Ülke kodlu, yalnızca rakam | `905550000000` |
| `address` | `{{ADRES}}` | Açık adres | `... Mah. ... Cad. No:1, Odunpazarı/Eskişehir` |
| `hours` | `{{SAATLER}}` | Çalışma saatleri. Her satır `\n` ile ayrılır | `'Pazartesi - Cuma: 09:00 - 18:00\nCumartesi: 10:00 - 16:00\nPazar: Kapalı'` |
| `instagram` | `{{INSTAGRAM}}` | Tam Instagram adresi | `https://www.instagram.com/kullaniciadi` |
| `mapEmbed` | `{{HARITA}}` | Google Haritalar yerleştirme adresi (aşağıya bakın) | `https://www.google.com/maps/embed?pb=...` |
| `logo` | `{{LOGO}}` | Logo dosyasının yolu | `/images/logo.svg` |

### Google Haritalar adresi nasıl alınır?

Google Haritalar → işletmeyi bulun → **Paylaş** → **Harita yerleştir** →
`<iframe src="...">` içindeki **yalnızca `src` adresini** kopyalayıp `mapEmbed`
alanına yapıştırın. Adres eklenene kadar harita yerine bilgilendirme kutusu görünür.

### İsteğe bağlı alanlar

| Alan | Açıklama |
| --- | --- |
| `heroImage` | Ana sayfadaki görsel alanı. Boşsa nötr bir marka paneli görünür. |
| `aboutImage` | Hakkında sayfasındaki görsel alanı. |
| `openingHoursSchema` | Arama motorları için makine okunur saatler. Örn. `['Mo-Fr 09:00-18:00']` |
| `ogImage` | Paylaşım görseli (varsayılan: `/og.png`) |

Görselleri `public/images/` klasörüne koyup yolu `/images/dosya.jpg` biçiminde yazın.

---

## 2) Geliştirme

```bash
npm install       # bağımlılıklar
npm run dev       # http://localhost:4321
npm run build     # dist/ klasörüne üretim derlemesi
npm run preview   # derlenmiş sitenin önizlemesi
```

Node.js 22.23.4 veya üzeri gerekir.

---

## 3) Sayfa yapısı

```
/                              Ana sayfa
/hizmetler/                    Hizmetler listesi
/hizmetler/batik-tirnak/       Batık Tırnak
/hizmetler/nasir/              Nasır
/hizmetler/tirnak-mantari/     Tırnak Mantarı
/hizmetler/diyabetik-ayak/     Diyabetik Ayak Bakımı
/hizmetler/medikal-ayak-bakimi/ Medikal Ayak Bakımı
/hakkinda/                     Hakkında
/iletisim/                     İletişim
404                            Sayfa bulunamadı
```

Hizmet başlıkları ve kart metinleri: `src/data/services.ts`
Sayfa içerikleri: `src/pages/` altındaki ilgili `.astro` dosyası.

---

## 4) Yayınlama

`main` dalına yapılan her push, `.github/workflows/deploy.yml` üzerinden
siteyi otomatik olarak GitHub Pages'e yayınlar.

- Özel alan adı `public/CNAME` dosyasında tanımlıdır.
- Site adresi `astro.config.mjs` içindeki `site` alanındadır.

---

## 5) İçerik kuralları (önemli)

Site, sağlık alanındaki tanıtım kurallarına uygun olacak şekilde hazırlanmıştır.
İçerik eklerken şunlara dikkat edin:

- Yalnızca **bilgilendirme** amaçlı metin yazın.
- Hasta yorumu, teşekkür mesajı veya referans **eklemeyin**.
- Öncesi–sonrası görseli **kullanmayın**.
- "Garanti", "kesin çözüm", "%100", "en iyi", "tek seferde" gibi **sonuç vaadi
  içeren ifadeler kullanmayın**.
- Fiyat, indirim ve kampanya bilgisi **paylaşmayın**.
- Başka kurum veya kişilerle **karşılaştırma yapmayın**.
- Podolojinin tanı ve tedavi yerine geçmediğini belirten bilgilendirme
  notlarını kaldırmayın.
