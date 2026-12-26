export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: 'nail' | 'callus' | 'fungus' | 'diabetes' | 'care';
  metaTitle: string;
  metaDescription: string;
};

/** Site genelinde kullanılan hizmet listesi (menü, kartlar, şema, site haritası). */
export const services: Service[] = [
  {
    slug: 'batik-tirnak',
    title: 'Batık Tırnak',
    short:
      'Tırnak kenarının deriye baskı yapmasıyla ortaya çıkan ağrılı durumda, hijyenik koşullarda podolojik bakım ve doğru tırnak kesimi bilgilendirmesi.',
    icon: 'nail',
    metaTitle: 'Batık Tırnak Bakımı – Eskişehir Podolog',
    metaDescription:
      'Eskişehir’de batık tırnak nedir, neden oluşur ve podolojik bakımda neler yapılır? Bilgilendirme amaçlı rehber ve iletişim bilgileri.',
  },
  {
    slug: 'nasir',
    title: 'Nasır',
    short:
      'Basınç ve sürtünmeye bağlı sertleşmiş dokunun podolojik bakımı ile basıncı azaltmaya yönelik genel öneriler.',
    icon: 'callus',
    metaTitle: 'Nasır Bakımı – Eskişehir Podolog',
    metaDescription:
      'Eskişehir’de nasır neden oluşur, podolojik bakım nasıl ilerler ve ne zaman hekime başvurulmalı? Bilgilendirme amaçlı rehber.',
  },
  {
    slug: 'tirnak-mantari',
    title: 'Tırnak Mantarı',
    short:
      'Tırnakta kalınlaşma ve renk değişikliği durumlarında hekim değerlendirmesine destek olan bakım uygulamaları ve hijyen önerileri.',
    icon: 'fungus',
    metaTitle: 'Tırnak Mantarı ve Podolojik Bakım – Eskişehir Podolog',
    metaDescription:
      'Eskişehir’de tırnak mantarı belirtileri, tanının neden hekim tarafından konulduğu ve podolojik bakımın rolü hakkında bilgilendirme.',
  },
  {
    slug: 'diyabetik-ayak',
    title: 'Diyabetik Ayak Bakımı',
    short:
      'Diyabetli bireylerde düzenli ayak kontrolü, dikkatli tırnak ve nasır bakımı ile günlük bakım alışkanlıklarına yönelik bilgilendirme.',
    icon: 'diabetes',
    metaTitle: 'Diyabetik Ayak Bakımı – Eskişehir Podolog',
    metaDescription:
      'Eskişehir’de diyabetik ayak bakımı: düzenli kontrolün önemi, dikkat edilmesi gerekenler ve hekim takibinin rolü hakkında bilgilendirme.',
  },
  {
    slug: 'medikal-ayak-bakimi',
    title: 'Medikal Ayak Bakımı',
    short:
      'Tırnak ve ayak derisinin sağlığına odaklanan, steril aletlerle yapılan kapsamlı ayak bakımı uygulaması.',
    icon: 'care',
    metaTitle: 'Medikal Ayak Bakımı – Eskişehir Podolog',
    metaDescription:
      'Eskişehir’de medikal ayak bakımı nedir, kimler için uygundur ve hangi adımlardan oluşur? Bilgilendirme amaçlı rehber.',
  },
];

export const serviceBySlug = (slug: string): Service => {
  const found = services.find((s) => s.slug === slug);
  if (!found) throw new Error(`Hizmet bulunamadı: ${slug}`);
  return found;
};

export const servicePath = (slug: string): string => `/hizmetler/${slug}/`;
