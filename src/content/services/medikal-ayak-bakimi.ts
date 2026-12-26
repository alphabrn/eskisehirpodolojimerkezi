import type { Service } from '../types';

export const medikalAyakBakimi: Service = {
  slug: 'medikal-ayak-bakimi',
  title: 'Medikal Ayak Bakımı',
  heading: 'Medikal ayak bakımı',
  metaTitle: 'Medikal Ayak Bakımı – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de medikal ayak bakımı nedir, kimler için uygundur ve hangi adımlardan oluşur? Hijyen, sterilizasyon ve evde bakım önerileri.',
  summary:
    'Ayak derisi ve tırnakların sağlığına odaklanan, steril aletlerle yapılan kapsamlı bakım uygulaması.',
  lead:
    'Kozmetik bir işlem değil, ayağın bütününü gözeten bir bakım. Tırnaktan deriye, basınç noktalarından ayakkabı alışkanlıklarına kadar.',
  image: 'towelSoak',
  imageAlt: 'Ayak bakımı için hazırlanmış temiz havlu ve bakım malzemeleri.',
  sections: [
    {
      id: 'nedir',
      title: 'Medikal ayak bakımı nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Medikal ayak bakımı; tırnakların düzenlenmesi, kalınlaşmış tırnakların inceltilmesi, sertleşmiş doku ve nasırların değerlendirilmesi ile ayak derisinin bakımını kapsayan bütünlüklü bir uygulamadır. Kozmetik amaçlı bakımdan ayrıldığı nokta, çıkış noktasının görünüm değil ayak sağlığı olmasıdır.',
        },
        {
          type: 'p',
          text: 'Uygulama bir değerlendirmeyle başlar. Tırnakların yapısı, derinin durumu, basıncın yoğunlaştığı bölgeler, parmak dizilimi ve kişinin ayakkabı alışkanlıkları gözden geçirilir. Bu değerlendirme, hangi adımların uygun olduğunu ve hangilerinden kaçınılması gerektiğini belirler.',
        },
        {
          type: 'p',
          text: 'Uygulamanın bir diğer ayırt edici yanı hijyen düzenidir. Kullanılan aletler her kişi için sterilizasyon sürecinden geçirilir, uygun olan malzemelerde tek kullanımlık ürünler tercih edilir ve çalışma yüzeyleri randevular arasında dezenfekte edilir.',
        },
      ],
    },
    {
      id: 'kimler',
      title: 'Kimler için uygundur?',
      blocks: [
        {
          type: 'list',
          items: [
            'Tırnaklarını kesmekte zorlanan kişiler; hareket kısıtlılığı, görme azlığı ya da tırnak kalınlığı nedeniyle',
            'Kalınlaşmış, şekil değiştirmiş veya kırılgan tırnakları olanlar',
            'Ayak tabanında ya da parmaklarda sertleşmiş doku, nasır oluşan kişiler',
            'Gün boyu ayakta çalışanlar, çok yürüyenler ve düzenli spor yapanlar',
            'Ayak derisinde kuruluk, çatlama eğilimi olanlar',
            'İleri yaştaki bireyler ve tırnak bakımı desteğe ihtiyaç duyanlar',
            'Düzenli ayak bakımını bir alışkanlık hâline getirmek isteyenler',
          ],
        },
        {
          type: 'p',
          text: 'Diyabet, dolaşım bozukluğu ya da ayakta his kaybı bulunan kişilerde bakım daha temkinli bir yaklaşımla ve hekim takibiyle uyumlu biçimde planlanır.',
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Uygulama neleri kapsar?',
      blocks: [
        {
          type: 'p',
          text: 'Her uygulama kişiye göre şekillenir. Değerlendirmenin ardından aşağıdaki adımlardan uygun olanlar gerçekleştirilir:',
        },
        {
          type: 'list',
          items: [
            'Ayağın ve tırnakların ayrıntılı biçimde değerlendirilmesi',
            'Tırnakların uygun uzunlukta ve biçimde kesilmesi, kenarların törpülenmesi',
            'Kalınlaşmış tırnakların kontrollü biçimde inceltilmesi',
            'Tırnak kenarlarının ve tırnak çevresindeki derinin düzenlenmesi',
            'Sertleşmiş doku ve nasırların değerlendirilerek bakımı',
            'Topuk bölgesindeki kuruluk ve çatlakların gözden geçirilmesi',
            'Parmak aralarının kontrolü',
            'Nemlendirme, hijyen ve günlük bakım konusunda bilgilendirme',
            'Gerektiğinde kontrol aralığının planlanması',
          ],
        },
        {
          type: 'note',
          title: 'Bilgilendirme',
          text: 'Medikal ayak bakımı; tıbbi tanı koyma ya da tedavi uygulama anlamına gelmez. Değerlendirme sırasında hekim görüşü gerektiren bir bulgu görüldüğünde işlem yapılmaz ve ilgili uzmana yönlendirme yapılır.',
        },
        {
          type: 'image',
          image: 'clinicInterior',
          alt: 'Sade ve aydınlık bir uygulama odası.',
          caption: 'Uygulama alanı her randevu arasında dezenfekte edilir.',
        },
      ],
    },
    {
      id: 'hijyen',
      title: 'Hijyen ve sterilizasyon',
      blocks: [
        {
          type: 'p',
          text: 'Ayak bakımında kullanılan aletlerin hijyeni, uygulamanın ayrılmaz bir parçasıdır. Çalışma düzeni aşağıdaki esaslara göre kurulur:',
        },
        {
          type: 'list',
          items: [
            'Eldiven, maske ve tek kullanımlık törpü başlığı gibi malzemeler her kişi için yenilenir.',
            'Tekrar kullanılan aletler önce temizlenir, ardından sterilizasyon sürecinden geçirilir.',
            'Sterilize edilen aletler kullanım anına kadar kapalı ortamda saklanır.',
            'Çalışma yüzeyleri ve cihazların dış yüzeyleri randevular arasında dezenfekte edilir.',
            'Uygulama sırasında ortaya çıkan tozun ortama yayılmasını azaltmaya yönelik önlemler alınır.',
            'Randevular, kişiler arasında yeterli zaman kalacak şekilde planlanır.',
          ],
        },
      ],
    },
    {
      id: 'seans',
      title: 'Seans öncesi ve sonrası',
      blocks: [
        { type: 'h3', text: 'Randevudan önce' },
        {
          type: 'list',
          items: [
            'Oje kullanıyorsanız çıkarmanız, tırnağın değerlendirilebilmesi için gereklidir.',
            'Randevudan hemen önce tırnaklarınızı kesmeyin; mevcut durumun görülmesi daha yararlıdır.',
            'Kullandığınız ilaçları ve varsa diyabet, dolaşım bozukluğu gibi durumlarınızı paylaşın.',
            'Günlük kullandığınız ayakkabıyı getirmeniz değerlendirmeyi kolaylaştırır.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'Önerilen nemlendirme rutinine uyun.',
            'İlk gün ayağı sıkan ayakkabılardan kaçının.',
            'Parmak aralarını nemli bırakmayın.',
            'Önerilen kontrol aralığını not edin; düzenli bakım, sorunların erken fark edilmesini sağlar.',
          ],
        },
      ],
    },
    {
      id: 'evde',
      title: 'Evde koruyucu öneriler',
      blocks: [
        {
          type: 'list',
          items: [
            'Ayaklarınızı her gün yıkayın ve parmak aralarını iyice kurulayın.',
            'Ayak derisini düzenli nemlendirin; parmak aralarına krem uygulamayın.',
            'Tırnakları düz kesin, köşeleri oymayın.',
            'Nem tutmayan çoraplar kullanın ve her gün değiştirin.',
            'Ayakkabılarınızı havalandırın, mümkünse dönüşümlü kullanın.',
            'Ayağınızda yeni bir değişiklik fark ettiğinizde beklemeden değerlendirilmesini sağlayın.',
          ],
        },
      ],
    },
    {
      id: 'hekim',
      title: 'Ne zaman hekime başvurulmalı?',
      blocks: [
        {
          type: 'list',
          items: [
            'Ayakta yara, akıntı veya iyileşmeyen bir çatlak bulunması',
            'Kızarıklık, şişlik, ısı artışı gibi enfeksiyon düşündüren bulgular',
            'Tırnakta hızla ilerleyen renk ya da yapı değişikliği',
            'Diyabet, dolaşım bozukluğu veya ayakta his kaybı bulunması durumunda ilk değerlendirme',
            'Ayakta süregelen, nedeni bilinmeyen ağrı',
            'Ayak şeklinde ya da parmak diziliminde belirgin değişiklik',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Medikal ayak bakımı ile kozmetik bakım arasındaki fark nedir?',
      a: 'Medikal ayak bakımında çıkış noktası ayak ve tırnak sağlığıdır. Uygulama bir değerlendirmeyle başlar, steril veya tek kullanımlık malzemelerle yapılır ve kişinin ayak yapısına göre şekillenir. Değerlendirme sırasında tıbbi bir bulgu görülürse işlem yapılmaz, hekime yönlendirme yapılır.',
    },
    {
      q: 'Uygulama ne kadar sürer?',
      a: 'Süre; ayağın durumuna, tırnak yapısına ve yapılacak bakımın kapsamına göre değişir. Randevu sırasında süreç hakkında bilgi verilir.',
    },
    {
      q: 'Ağrılı bir uygulama mıdır?',
      a: 'Bakım, deri bütünlüğünü koruyarak ve kontrollü biçimde yapılır. Hissedilenler kişiye ve ayağın durumuna göre değişir. Rahatsızlık hissi oluştuğunda uygulama durdurulur ve durum değerlendirilir.',
    },
    {
      q: 'Ne sıklıkla yaptırmak gerekir?',
      a: 'Sıklık; tırnakların uzama hızına, deri yapısına, günlük hareket düzenine ve varsa ek sağlık durumlarına göre kişiden kişiye değişir. Değerlendirme sonrasında uygun bir aralık önerilir.',
    },
    {
      q: 'Hamilelikte uygun mudur?',
      a: 'Gebelik döneminde ayaklarda ödem ve basınç değişiklikleri görülebilir; tırnak bakımı da öne eğilmenin zorlaşmasıyla güçleşebilir. Bu dönemde bakım planlanırken hekiminizin görüşünü almanız önerilir.',
    },
    {
      q: 'Bakım sırasında kullanılan aletler güvenli mi?',
      a: 'Tekrar kullanılan aletler her uygulamadan önce temizlik ve sterilizasyon sürecinden geçirilir; uygun olan malzemelerde tek kullanımlık ürünler tercih edilir. Hijyen düzeni hakkında randevu sırasında bilgi alabilirsiniz.',
    },
  ],
  related: ['ayak-bakimi-onerileri', 'nasir', 'batik-tirnak'],
};
