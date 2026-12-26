import type { Service } from '../types';

export const tirnakTeli: Service = {
  slug: 'tirnak-teli',
  title: 'Tırnak Teli',
  heading: 'Tırnak teli (ortonik tel) uygulaması',
  metaTitle: 'Tırnak Teli (Ortonik Tel) Uygulaması – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de tırnak teli uygulaması nedir, kimler için değerlendirilir ve süreç nasıl ilerler? Kıvrımlı tırnak yapısında basınç yönetimi hakkında bilgilendirme.',
  summary:
    'Kenarları içe doğru kıvrımlı tırnak yapılarında, tırnak üzerindeki gerilimi dağıtmaya yönelik podolojik bir uygulama.',
  lead:
    'Bazı tırnaklar doğal olarak kenarlarından içe doğru kıvrılır. Tırnak teli, bu yapıda oluşan basıncı tırnağın geneline dağıtmayı amaçlayan bir uygulamadır.',
  image: 'instruments',
  imageAlt: 'Steril bir yüzeyde düzenli biçimde duran ince bakım aletleri.',
  sections: [
    {
      id: 'nedir',
      title: 'Tırnak teli nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Tırnak teli — podolojide ortonik tel olarak da anılır — tırnak plağına yerleştirilen ince, esnek bir tel ya da şerit yardımıyla tırnağın kenarlarındaki gerilimi yeniden dağıtmayı amaçlayan bir uygulamadır. Kenarları içe doğru kıvrımlı tırnaklarda, kenarın çevre dokuya yaptığı basıncı azaltmaya yönelik olarak değerlendirilir.',
        },
        {
          type: 'p',
          text: 'Uygulama, tırnağın kendisini kesmeye ya da çıkarmaya dayanmaz. Tel, tırnağın yüzeyine sabitlenir ve tırnak uzadıkça etkisini sürdürür. Bu nedenle süreç tek bir randevuyla tamamlanmaz; belirli aralıklarla kontrol ve gerektiğinde telin yenilenmesi gerekir.',
        },
        {
          type: 'p',
          text: 'Tırnak teli her tırnağa ve her kişiye uygun değildir. Tırnağın kalınlığı, uzunluğu, yüzeyinin durumu ve çevre dokudaki bulgular uygulamanın yapılıp yapılamayacağını belirler. Bu değerlendirme uygulama öncesinde yapılır.',
        },
        {
          type: 'note',
          title: 'Bilgilendirme',
          text: 'Tırnak teli bir tıbbi tedavi yöntemi değildir ve cerrahi bir işlemin yerine geçmez. Uygulamanın uygun olup olmadığı kişiye göre değerlendirilir; enfeksiyon düşündüren bulgular varsa uygulama yapılmaz ve hekime yönlendirme yapılır.',
        },
      ],
    },
    {
      id: 'kimler',
      title: 'Hangi durumlarda değerlendirilir?',
      blocks: [
        {
          type: 'list',
          items: [
            'Kenarları içe doğru kıvrımlı, çevre dokuya baskı yapan tırnak yapısı',
            'Aynı tırnakta tekrarlayan batık tırnak şikâyeti',
            'Tırnak kenarının deriye sürekli baskı yaptığı, ayakkabı giymeyi zorlaştıran durumlar',
            'Tırnak formunun zamanla daralarak kıvrımın belirginleştiği durumlar',
            'Diğer bakım yaklaşımlarıyla rahatlama sağlanamayan, yapısal nedene bağlı basınç',
          ],
        },
        { type: 'h3', text: 'Uygulamanın uygun olmadığı durumlar' },
        {
          type: 'list',
          items: [
            'Tırnak çevresinde enfeksiyon düşündüren bulgular (kızarıklık, şişlik, akıntı)',
            'Telin tutunamayacağı kadar kısa, ince ya da kırılgan tırnaklar',
            'Tırnak yüzeyinde belirgin bozulma ya da yapısal hasar',
            'Hekim değerlendirmesi gerektiren tırnak değişiklikleri',
            'Diyabet, dolaşım bozukluğu veya his kaybı gibi durumlarda hekim görüşü alınmadan',
          ],
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Süreç nasıl ilerler?',
      blocks: [
        {
          type: 'ol',
          items: [
            'Değerlendirme: Tırnağın formu, kalınlığı, uzunluğu ve çevre dokunun durumu incelenir. Kişinin genel sağlık durumu ve kullandığı ilaçlar sorulur.',
            'Hazırlık: Tırnak yüzeyi ve kenarları steril aletlerle temizlenir, uygulamaya uygun hâle getirilir.',
            'Uygulama: Tırnağın yapısına uygun tel seçilir, ölçülendirilir ve tırnak yüzeyine sabitlenir. İşlem sırasında deriye girişim yapılmaz.',
            'Bilgilendirme: Günlük yaşamda nelere dikkat edileceği, telin ne kadar süreyle kalabileceği ve hangi durumlarda başvurulması gerektiği anlatılır.',
            'Kontrol: Tırnak uzadıkça telin konumu değişir. Belirli aralıklarla kontrol edilir ve gerektiğinde yenilenir.',
          ],
        },
        {
          type: 'p',
          text: 'Sürecin uzunluğu tırnağın uzama hızına, kıvrımın derecesine ve kişinin günlük alışkanlıklarına göre değişir. Bu nedenle baştan belirli bir süre ya da sonuç taahhüdü verilmez; süreç kontrollerle birlikte değerlendirilir.',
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
            'Tırnağınızı çok kısa kesmeyin; telin yerleştirilebilmesi için belirli bir uzunluk gerekir.',
            'Oje ve kalıcı tırnak uygulamalarını çıkarın.',
            'Tırnak çevresinde kızarıklık, şişlik ya da akıntı varsa randevudan önce bildirin.',
            'Kullandığınız ilaçları ve varsa diyabet, dolaşım bozukluğu gibi durumlarınızı paylaşın.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'İlk günlerde ayağı sıkan, ucu dar ayakkabılardan kaçının.',
            'Kalın ve sıkı çoraplar telin takılmasına yol açabilir; rahat çoraplar tercih edin.',
            'Tırnağı kendiniz kesmeyin; kesim zamanını kontrol randevusunda değerlendirin.',
            'Tel yerinden oynar, gevşer ya da takılırsa kendiniz çıkarmaya çalışmayın; bilgi verin.',
            'Ağrı artışı, kızarıklık ya da akıntı olursa hekime başvurun.',
            'Önerilen kontrol aralığına uyun; uygulamanın sürdürülebilirliği buna bağlıdır.',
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
            'Ayakları günlük olarak yıkayın ve parmak aralarını iyice kurulayın.',
            'Tırnak bölgesini zorlayacak darbelerden kaçının.',
            'Ayağın enine rahat ettiği ayakkabılar kullanın.',
            'Spor ayakkabısını ayağa uygun numarada seçin; parmak ucunda bir miktar boşluk bırakın.',
            'Havuz, deniz ve ortak alanlarda kendi terliğinizi kullanın.',
            'Telin görünümünde ya da konumunda değişiklik fark ederseniz bir sonraki kontrolü beklemeden bilgi verin.',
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
            'Tırnak çevresinde kızarıklık, şişlik, ısı artışı veya akıntı',
            'Giderek artan, dinlenmekle geçmeyen ağrı',
            'Tırnakta renk değişikliği ya da yapısal bozulma',
            'Diyabet, dolaşım bozukluğu veya his kaybı bulunan kişilerde uygulama öncesi değerlendirme',
            'Tekrarlayan şikâyetlerin bakımla yönetilememesi',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Tırnak teli ağrı verir mi?',
      a: 'Uygulama tırnak yüzeyine yapılır ve deriye girişim içermez. Hissedilenler kişiye ve tırnak çevresindeki hassasiyete göre değişir. Belirgin bir rahatsızlık oluşursa uygulama durdurulur ve durum değerlendirilir.',
    },
    {
      q: 'Tel ne kadar süre kalır?',
      a: 'Süre; tırnağın uzama hızına, telin konumuna ve günlük alışkanlıklara göre değişir. Tırnak uzadıkça telin konumu değişeceğinden belirli aralıklarla kontrol gerekir. Herkes için geçerli tek bir süre yoktur.',
    },
    {
      q: 'Telle birlikte ayakkabı giyebilir miyim, spor yapabilir miyim?',
      a: 'Genellikle günlük yaşam sürdürülebilir. Ancak ayağı sıkan ayakkabılardan ve tırnak bölgesine darbe gelebilecek aktivitelerden kaçınmak önerilir. Size özel bilgilendirme uygulama sonrasında yapılır.',
    },
    {
      q: 'Tel görünür mü?',
      a: 'Tel ince yapıdadır ve tırnak yüzeyine yerleştirilir. Görünürlüğü tırnağın rengine ve telin tipine göre değişir. Bu konuda randevu sırasında bilgi alabilirsiniz.',
    },
    {
      q: 'Herkese uygulanabilir mi?',
      a: 'Hayır. Tırnağın kalınlığı, uzunluğu ve yüzeyinin durumu belirleyicidir. Enfeksiyon düşündüren bulgular, çok kısa ya da kırılgan tırnaklar ve hekim değerlendirmesi gerektiren durumlar uygulamaya engel olabilir.',
    },
    {
      q: 'Uygulama sonrası batık tırnak bir daha olmaz mı?',
      a: 'Böyle bir sonuç taahhüdü verilemez. Tırnak formu, ayakkabı alışkanlıkları ve ayağa binen yük şikâyetin seyrini etkiler. Amaç, basıncı yönetmek ve düzenli kontrolle durumu izlemektir.',
    },
  ],
  related: ['batik-tirnak', 'medikal-ayak-bakimi', 'ayak-bakimi-onerileri'],
};
