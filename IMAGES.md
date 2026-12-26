# Görseller ve lisanslar

Sitedeki fotoğrafların tamamı ücretsiz ticari kullanıma izin veren lisanslarla
indirilmiştir ve depoda yerel olarak saklanır. Dosyalar `src/images/stock/`
klasöründedir; Astro `<Image>` / `<Picture>` bileşenleriyle AVIF ve WebP
biçimlerine dönüştürülerek sunulur.

> **Not:** Tamamı temsilî görsellerdir ve klinikte çekilmemiştir. Bu nedenle her
> görselin altında "Temsili görseldir" ibaresi yer alır. Gerçek klinik fotoğrafları
> eklendiğinde bu dosyalar değiştirilebilir; o durumda bu ibare kaldırılmalıdır.

| Dosya | Boyut | İçerik | Kaynak | Fotoğrafçı | Lisans |
| --- | --- | --- | --- | --- | --- |
| `hero-clinic.jpg` | 2400×1600 | Empty, bright, minimal clinic treatment room: a white padded examination/treatment couch on the | [Pexels](https://www.pexels.com/photo/special-medical-bed-desk-and-chairs-in-medical-cabinet-7789616/) | Ivan Babydov | Pexels License |
| `hands-care.jpg` | 2400×3600 | Close-up of two grey-gloved professional hands working on a client's big toenail with a small m | [Pexels](https://www.pexels.com/photo/close-up-of-a-person-getting-pedicure-done-17056221/) | Andrea Mosti | Pexels License |
| `instruments.jpg` | 2400×1600 | Flat-lay of sterile stainless steel medical/dental instruments neatly arranged on a pale mint-b | [Pexels](https://www.pexels.com/photo/stainless-steel-dental-tools-on-the-white-surface-4270967/) | Cedric Fauntleroy | Pexels License |
| `clinic-interior.jpg` | 2400×1600 | Interior of a modern aesthetic/treatment clinic: a height-adjustable white treatment couch with | [Pexels](https://www.pexels.com/photo/interior-of-an-aesthetic-clinic-10521230/) | Deane Bayas | Pexels License |
| `healthy-feet.jpg` | 2400×1600 | A person's healthy bare feet and lower legs resting on crisp white bed linen, wearing cream kni | [Pexels](https://www.pexels.com/photo/a-person-in-beige-pants-lying-on-the-bed-6968256/) | Mikhail Nilov | Pexels License |
| `footwear.jpg` | 2400×1600 | Still life of a pair of tan/cognac leather cap-toe Oxford dress shoes standing on a dark wooden | [Pexels](https://www.pexels.com/photo/pair-of-brown-leather-casual-shoes-on-table-298863/) | Terje Sollie | Pexels License |
| `diabetes-care.jpg` | 2400×1600 | A hand in a white latex glove holding a small black blood-glucose meter (glucometer) with a bla | [Pexels](https://www.pexels.com/photo/a-person-in-latex-gloves-holding-a-glucometer-device-8669879/) | Mikhail Nilov | Pexels License |
| `running.jpg` | 2400×1600 | Low-angle crop of a runner's lower legs in mid-stride on grey asphalt: muscular calves, dark gr | [Pexels](https://www.pexels.com/photo/photo-of-person-walking-4719924/) | Ketut Subiyanto | Pexels License |
| `elderly-care.jpg` | 2400×1600 | Close-up of an elderly woman's weathered hands resting one over the other on the curved wooden  | [Pexels](https://www.pexels.com/photo/a-person-holding-a-wooden-cane-8677826/) | Юлия (Yuliya) | Pexels License |
| `towel-soak.jpg` | 2400×1600 | Overhead view of a foot-soak setup: a man's bare feet resting in a dark ceramic basin of water  | [Pexels](https://www.pexels.com/photo/man-soaking-feet-in-spa-19695948/) | Jonathan Borba | Pexels License |
| `nail-care.jpg` | 2400×1600 | Close-up of a person trimming their own toenails with small stainless steel nail scissors, both | [Pexels](https://www.pexels.com/photo/person-cutting-finger-nails-on-foot-6448562/) | Bulat Khamitov | Pexels License |
| `consultation.jpg` | 2400×1350 | Torso-level crop of a health professional in a white coat over a light blue shirt, with a steth | [Pexels](https://www.pexels.com/photo/doctor-writing-on-clipboard-in-medical-office-39192378/) | Vitaly Gariev | Pexels License |
| `cream.jpg` | 2400×1600 | Close-up of a woman's two hands massaging white moisturiser into the back of one hand, on a pal | [Pexels](https://www.pexels.com/photo/close-up-photo-of-hands-with-lotion-7219915/) | Thirdman | Pexels License |
| `walking.jpg` | 2400×1600 | Low, knee-height view of two people walking barefoot across a glossy off-white tiled floor in a | [Pexels](https://www.pexels.com/photo/person-near-chair-1204474/) | Cats Coming | Pexels License |
| `reception.jpg` | 2400×1600 | A quiet waiting-area corner: two rounded light grey upholstered tub armchairs facing each other | [Pexels](https://www.pexels.com/photo/two-armchairs-in-a-room-8066334/) | Inspirative Studio | Pexels License |
| `texture.jpg` | 2400×1863 | Flat, evenly lit close-up of natural beige linen fabric filling the whole frame - fine warm san | [Unsplash](https://unsplash.com/photos/beige-linen-fabric-texture-background-xTaOPMa6wAE) | Annie Spratt | Unsplash License |

## Lisans özeti

- **Unsplash License** — ücretsiz, ticari kullanıma açık, atıf zorunlu değildir.
- **Pexels License** — ücretsiz, ticari kullanıma açık, atıf zorunlu değildir.

Atıf yasal olarak zorunlu olmasa da fotoğrafçılar bu tabloda belirtilmiştir.

## Gerçek klinik fotoğraflarıyla değiştirme

1. Fotoğrafları `src/images/stock/` içine aynı dosya adlarıyla koyun (ya da yeni adlar
   verip `src/images/index.ts` içindeki import satırlarını güncelleyin).
2. İçerik dosyalarındaki `imageAlt` metinlerini gerçek fotoğrafa göre güncelleyin.
3. `src/images/index.ts` içindeki `STOCK_NOTE` sabitini boş bırakırsanız
   "Temsili görseldir" ibaresi tüm sitede kaldırılır.
