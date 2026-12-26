import type { Service } from '../types';

export const tirnakMantari: Service = {
  slug: 'tirnak-mantari',
  title: 'Tırnak Mantarı',
  heading: 'Tırnak mantarı ve podolojik bakım',
  metaTitle: 'Tırnak Mantarı ve Podolojik Bakım – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de tırnak mantarı belirtileri, tanının neden hekim tarafından konulduğu ve podolojik bakımın destekleyici rolü hakkında bilgilendirme.',
  summary:
    'Tırnakta renk değişikliği, kalınlaşma ve ufalanma ile seyredebilen; tanısı ve tedavisi hekim tarafından yürütülen bir durum.',
  lead:
    'Tırnaktaki renk ve yapı değişikliklerinin tek bir nedeni yoktur. Bu nedenle ilk adım, değişikliğin kaynağının hekim tarafından belirlenmesidir.',
  image: 'nailCare',
  imageAlt: 'Temiz bir yüzeyde düzenli biçimde duran tırnak bakım aletleri.',
  sections: [
    {
      id: 'nedir',
      title: 'Tırnak mantarı nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Tıp dilinde onikomikoz olarak adlandırılan tırnak mantarı, tırnak plağını ve altındaki yatağı etkileyen mantar kaynaklı bir durumdur. Ayak tırnaklarında el tırnaklarına göre daha sık görülür; bunun başlıca nedeni ayakların kapalı, sıcak ve nemli bir ortamda uzun süre kalmasıdır.',
        },
        {
          type: 'p',
          text: 'Burada önemli bir ayrım vardır: tırnakta görülen her renk ve yapı değişikliği mantar kaynaklı değildir. Tırnağa gelen bir darbe, bazı cilt hastalıkları, tırnak yatağındaki değişiklikler ya da uzun süreli oje kullanımı benzer görünümlere yol açabilir. Bu görünümler birbirine o kadar benzeyebilir ki, yalnızca bakarak ayrım yapmak güvenilir değildir.',
        },
        {
          type: 'p',
          text: 'Bu nedenle tanı, hekim değerlendirmesiyle ve gerektiğinde tırnaktan alınan örneğin laboratuvarda incelenmesiyle konur. Tedavi kararı, ilaç seçimi ve sürecin takibi de hekime aittir. Podolojik bakım bu sürecin yerini almaz; tırnağın bakımına ve günlük hijyen alışkanlıklarına odaklanan destekleyici bir rol üstlenir.',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Belirtiler',
      blocks: [
        {
          type: 'p',
          text: 'Tırnakta aşağıdaki değişiklikler fark edildiğinde bir hekime başvurulması önerilir:',
        },
        {
          type: 'list',
          items: [
            'Tırnakta beyaz, sarımsı, kahverengimsi ya da donuk bir renk değişikliği',
            'Tırnak plağında kalınlaşma ve ayakkabı içinde baskı hissi',
            'Tırnak kenarlarında ufalanma, kırılganlık, pürüzlü yüzey',
            'Tırnağın yatağından ayrılması ya da altında boşluk oluşması',
            'Tırnak yüzeyinde çizgilenme, matlaşma, parlaklığın kaybolması',
            'Tırnak çevresinde kuruluk, pullanma ya da kaşıntı',
            'Birden fazla tırnağın benzer biçimde etkilenmesi',
          ],
        },
        {
          type: 'p',
          text: 'Belirtiler genellikle yavaş ilerler ve uzun süre fark edilmeyebilir. Ayak parmak aralarındaki kaşıntı, pullanma ya da nemlenme gibi deri bulguları da aynı dönemde görülebilir.',
        },
      ],
    },
    {
      id: 'nedenleri',
      title: 'Hangi durumlarda daha sık görülür?',
      blocks: [
        {
          type: 'list',
          items: [
            'Ayakların uzun süre nemli kalması ve terlemenin fazla olması',
            'Havuz, sauna, hamam, spor salonu soyunma odası gibi ortak kullanım alanları',
            'Hava almayan ayakkabılar ve nem tutan sentetik çoraplar',
            'Tırnağa gelen darbeler ve tekrarlayan mikro travmalar; sporcularda sık görülür',
            'Tırnak makası, törpü, terlik ve havlu gibi malzemelerin ortak kullanılması',
            'Diyabet, dolaşım bozukluğu ve bağışıklık sistemini etkileyen durumlar',
            'İleri yaşla birlikte tırnak uzama hızının yavaşlaması',
            'Daha önce ayakta deri kaynaklı mantar şikâyeti yaşanmış olması',
          ],
        },
        {
          type: 'p',
          text: 'Bu etkenler riski artırabilir; ancak hiçbiri tek başına tanı anlamına gelmez. Tırnaktaki değişikliğin nedeni yalnızca hekim değerlendirmesiyle belirlenir.',
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojik uygulamalar',
      blocks: [
        {
          type: 'p',
          text: 'Podolojik bakımın bu süreçteki rolü sınırlı ve tanımlıdır. Amaç, tırnağın ve çevresindeki derinin bakımını yaparak günlük konforu desteklemek ve hekim tarafından yürütülen sürece uyumlu bir bakım düzeni kurmaktır.',
        },
        {
          type: 'list',
          items: [
            'Tırnağın ve çevresindeki derinin görünümünün değerlendirilmesi; hekim başvurusu gerekip gerekmediğinin belirlenmesi',
            'Kalınlaşmış tırnağın steril aletlerle kontrollü biçimde inceltilerek ayakkabı içindeki basıncın azaltılması',
            'Tırnak kenarlarının düzenlenmesi ve kırılgan kenarların bakımı',
            'Tırnak altındaki birikimlerin dikkatli biçimde temizlenmesi',
            'Hekim tarafından başlanmış bir tedavi varsa, bakımın bu süreçle uyumlu şekilde planlanması',
            'Ayakkabı, çorap ve ayak hijyeni konusunda ayrıntılı bilgilendirme',
            'Her kişi için tek kullanımlık ya da sterilizasyon sürecinden geçirilmiş malzeme kullanımı',
          ],
        },
        {
          type: 'note',
          title: 'Önemli',
          text: 'Podoloji; mantar tanısı koyma ya da tedavi uygulama alanı değildir. Bu sayfadaki bilgiler hekim değerlendirmesinin yerine geçmez. Tırnağınızda bir değişiklik fark ettiyseniz öncelikle bir hekime başvurun.',
          variant: 'warn',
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
            'Oje ve kalıcı tırnak uygulamalarını çıkarın; tırnağın görünümünün değerlendirilebilmesi için gereklidir.',
            'Hekiminiz tarafından başlanmış bir tedavi ya da kullandığınız bir ürün varsa bilgi verin.',
            'Daha önce yapılmış bir laboratuvar incelemesi varsa sonucunu paylaşmanız yararlı olur.',
            'Tırnağı kendiniz kesmeye ya da kazımaya çalışmayın.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'Hekiminizin önerdiği tedaviyi aksatmadan sürdürün; bakım bu tedavinin yerine geçmez.',
            'Ayakları yıkadıktan sonra, özellikle parmak aralarını iyice kurulayın.',
            'Çorabınızı her gün değiştirin; ayakkabılarınızı havalandırın ve mümkünse dönüşümlü kullanın.',
            'Kişisel malzemelerinizi (tırnak makası, törpü, havlu, terlik) kimseyle paylaşmayın.',
            'Önerilen kontrol aralığına uyun; tırnağın uzamasıyla birlikte bakımın tekrarlanması gerekebilir.',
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
            'Ortak kullanım alanlarında (havuz, duş, soyunma odası) kendi terliğinizi kullanın.',
            'Ayaklarınızı her gün yıkayın ve parmak aralarını kurulamayı ihmal etmeyin.',
            'Nem tutmayan, günlük değiştirilen çoraplar tercih edin.',
            'Ayakkabılarınızı kapalı bir dolapta nemli hâlde bırakmayın; havalanmalarını sağlayın.',
            'Tırnak makası ve törpüyü yalnızca kendiniz kullanın; kullandıktan sonra temizleyin.',
            'Tırnaklarınızı düz kesin ve çok kısaltmayın.',
            'Ayağınızda kaşıntı, pullanma ya da renk değişikliği fark ederseniz beklemeden bir hekime başvurun.',
          ],
        },
      ],
    },
    {
      id: 'hekim',
      title: 'Ne zaman hekime başvurulmalı?',
      blocks: [
        {
          type: 'p',
          text: 'Tırnak mantarından şüphelenilen her durumda ilk adım hekim başvurusudur. Aşağıdaki durumlarda gecikmeden değerlendirme gerekir:',
        },
        {
          type: 'list',
          items: [
            'Tırnakta renk değişikliği, kalınlaşma veya ufalanma fark edildiğinde — nedenin belirlenmesi için',
            'Tırnak çevresinde kızarıklık, şişlik, ısı artışı veya akıntı olduğunda',
            'Diyabet, dolaşım bozukluğu ya da bağışıklık sistemini etkileyen bir durum bulunuyorsa',
            'Değişiklik hızla ilerliyor ya da birden fazla tırnağa yayılıyorsa',
            'Tırnak altında koyu renkli, giderek büyüyen bir alan varsa',
            'Ağrı, basma güçlüğü ya da tırnağın yatağından ayrılması söz konusuysa',
          ],
        },
        {
          type: 'p',
          text: 'Tırnak değişikliklerinin değerlendirilmesi genellikle dermatoloji uzmanlığının ilgi alanındadır. Gerekli görüldüğünde tırnaktan örnek alınarak laboratuvar incelemesi yapılır.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Tırnağımdaki renk değişikliği kesinlikle mantar mıdır?',
      a: 'Hayır. Tırnağa gelen bir darbe, bazı cilt hastalıkları, tırnak yatağındaki değişiklikler ve uzun süreli oje kullanımı da benzer görünümlere yol açabilir. Ayrım, hekim değerlendirmesi ve gerektiğinde laboratuvar incelemesiyle yapılır.',
    },
    {
      q: 'Podolojik bakım mantar tedavisi midir?',
      a: 'Hayır. Tanı ve tedavi hekim tarafından yürütülür. Podolojik bakım; kalınlaşmış tırnağın inceltilmesi, kenarların düzenlenmesi ve hijyen konusunda bilgilendirme gibi destekleyici adımları kapsar.',
    },
    {
      q: 'Tedavi sürerken bakım yaptırmak gerekir mi?',
      a: 'Hekiminiz uygun gördüğünde, kalınlaşmış tırnağın inceltilmesi günlük konforu destekleyebilir. Bu konudaki kararı hekiminizle birlikte vermeniz uygun olur; bakım tedaviyi tamamlayıcı bir adımdır, onun yerine geçmez.',
    },
    {
      q: 'Oje kullanabilir miyim?',
      a: 'Tırnaktaki değişimin izlenebilmesi önemlidir; bu nedenle hekiminizin bu konudaki önerisine uymanız gerekir. Değerlendirme randevularına ojesiz gelmeniz, tırnağın görünümünün doğru biçimde incelenebilmesi için önemlidir.',
    },
    {
      q: 'Ev halkına bulaşır mı?',
      a: 'Mantar etkenleri nemli ortamlarda bulunabilir ve ortak kullanılan eşyalar yoluyla taşınabilir. Havlu, terlik, çorap ve tırnak makası gibi kişisel eşyaların ortak kullanılmaması genel olarak önerilen bir alışkanlıktır.',
    },
    {
      q: 'Ne kadar sürede düzelir?',
      a: 'Tırnak yavaş uzayan bir dokudur ve sürecin uzunluğu kişiye, etkilenen tırnak sayısına ve hekimin planladığı tedaviye göre değişir. Süre hakkında bilgi vermek hekiminizin değerlendirmesine bağlıdır.',
    },
  ],
  related: ['medikal-ayak-bakimi', 'ayak-bakimi-onerileri', 'diyabetik-ayak'],
};
