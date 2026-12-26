import type { Service } from '../types';

export const topukCatlaklari: Service = {
  slug: 'topuk-catlaklari',
  title: 'Topuk Çatlakları',
  heading: 'Topuk çatlakları',
  metaTitle: 'Topuk Çatlakları ve Bakımı – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de topuk çatlakları neden oluşur, nasıl bakım yapılır ve evde nelere dikkat edilmeli? Nedenleri, öneriler ve hekime başvurma durumları.',
  summary:
    'Topuk kenarındaki derinin kuruyup kalınlaşmasıyla başlayan, ilerlediğinde ağrıya ve deri bütünlüğünün bozulmasına yol açabilen çatlaklar.',
  lead:
    'Topuk çatlağı çoğu zaman kozmetik bir mesele olarak görülür. Oysa derinin bütünlüğü bozulduğunda, konunun bakım tarafı öne çıkar.',
  image: 'healthyFeet',
  imageAlt: 'Açık renkli bir havlu üzerinde dinlenen, bakımlı çıplak ayaklar.',
  sections: [
    {
      id: 'nedir',
      title: 'Topuk çatlağı nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Topuk çatlakları, topuk kenarındaki derinin esnekliğini kaybederek kuruması ve kalınlaşmasıyla başlar. Ayağa binen yük her adımda topuk yağ yastığını yanlara doğru yayar; esnekliğini yitirmiş deri bu genişlemeye uyum sağlayamadığında yüzeyde ince çizgiler, zamanla da daha derin ayrılmalar oluşur.',
        },
        {
          type: 'p',
          text: 'Erken dönemde çatlaklar yüzeyseldir ve çoğunlukla yalnızca görünüm olarak fark edilir. Kalınlaşma arttıkça çatlaklar derinleşebilir; bu aşamada basma sırasında ağrı, bazen de deri bütünlüğünün bozulması söz konusu olabilir. Deri bütünlüğünün bozulduğu durumlar, enfeksiyon açısından dikkat gerektirir.',
        },
        {
          type: 'p',
          text: 'Topuk çatlakları yaz aylarında, açık arkalı ayakkabı kullanımının arttığı dönemlerde daha sık görülür. Ancak yıl boyu süren bir kuruluk ve kalınlaşma eğilimi varsa, mevsimden bağımsız olarak düzenli bakım gerekir.',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Belirtiler',
      blocks: [
        {
          type: 'list',
          items: [
            'Topuk kenarında sarımsı ya da grimsi, kalınlaşmış ve pürüzlü deri',
            'Yüzeyde başlayan ince çizgilenmeler',
            'Derinleşen, kenarları belirginleşen ayrılmalar',
            'Çıplak ayakla ya da sert tabanlı ayakkabıyla basarken hissedilen rahatsızlık',
            'Deride gerginlik ve kaşıntı hissi',
            'Çorapta takılma, deri pullarının dökülmesi',
            'İlerlemiş durumlarda kanama ya da deride açılma',
          ],
        },
      ],
    },
    {
      id: 'nedenleri',
      title: 'Neden oluşur?',
      blocks: [
        {
          type: 'list',
          items: [
            'Ayak derisinin doğal nem dengesinin azalması ve kuruluk eğilimi',
            'Açık arkalı ayakkabı, terlik ve çıplak ayakla yürüme alışkanlığı',
            'Uzun süre ayakta kalmak, sert zeminde çok yürümek',
            'Kilo artışına bağlı olarak topuk bölgesine binen yükün artması',
            'Sert tabanlı, topuğu desteklemeyen ayakkabılar',
            'Sıcak ve uzun süreli duş alışkanlığı; derinin nemini daha da azaltabilir',
            'Bazı deri hastalıkları ve genel sağlık durumuna bağlı değişiklikler',
            'İleri yaşla birlikte derinin esnekliğinde azalma',
          ],
        },
        {
          type: 'p',
          text: 'Birden fazla etkenin bir arada bulunması sık görülür. Örneğin yaz aylarında terlik kullanımı ile artan kuruluk, uzun süre ayakta çalışmakla birleştiğinde çatlakların derinleşmesi hızlanabilir.',
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojik uygulamalar',
      blocks: [
        {
          type: 'p',
          text: 'Bakımın amacı, kalınlaşmış dokuyu kontrollü biçimde azaltmak ve derinin nem dengesini destekleyecek bir rutin kurmaktır. Uygulama öncesinde çatlakların derinliği, deri bütünlüğünün korunup korunmadığı ve varsa enfeksiyon düşündüren bulgular değerlendirilir.',
        },
        {
          type: 'list',
          items: [
            'Topuk çevresindeki kalınlaşmış dokunun steril aletlerle, sağlıklı deriye zarar vermeden inceltilmesi',
            'Çatlak kenarlarının düzenlenmesi ve gerilimin azaltılması',
            'Basıncın yoğunlaştığı bölgelerin değerlendirilmesi',
            'Kişinin deri yapısına uygun nemlendirme rutini konusunda bilgilendirme',
            'Ayakkabı ve çorap seçimine yönelik öneriler',
            'Deri bütünlüğünün bozulduğu ya da enfeksiyon düşündüren durumlarda hekime yönlendirme',
          ],
        },
        {
          type: 'note',
          title: 'Bilgilendirme',
          text: 'Deride açılma, kanama ya da iltihap düşündüren bir bulgu varsa podolojik bakım uygulanmaz; öncelikle hekim değerlendirmesi gerekir. Bakımın kapsamı kişiye ve derinin durumuna göre belirlenir.',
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
            'Topuğa jilet, ustura ya da sert rende benzeri aletlerle müdahale etmeyin.',
            'Çatlaklarda kanama veya açılma varsa randevu öncesinde bunu belirtin.',
            'Kullandığınız nemlendirici ya da bakım ürünlerini paylaşın.',
            'Diyabet, dolaşım bozukluğu veya his kaybı varsa mutlaka bilgi verin.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'Önerilen nemlendirme rutinini düzenli olarak sürdürün; bakımın kalıcılığı büyük ölçüde buna bağlıdır.',
            'Nemlendirmeyi akşam, ayakları yıkadıktan sonra uygulamak genellikle daha uygundur.',
            'Nemlendirme sonrası pamuklu çorap giymek ürünün deride kalmasına yardımcı olabilir.',
            'Topuğu açıkta bırakan ayakkabıların kullanımını azaltın.',
            'Çatlakta derinleşme, kızarıklık ya da akıntı fark ederseniz hekime başvurun.',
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
            'Topuk bölgesini her gün nemlendirin; üre gibi nem tutucu içerikler taşıyan ürünler genellikle bu bölge için önerilir. Ürün seçimi konusunda bir sağlık profesyoneline danışabilirsiniz.',
            'Çok sıcak ve uzun duşlardan kaçının; ılık su derinin nemini daha iyi korur.',
            'Ayağı yıkadıktan sonra kurulayıp hemen nemlendirin.',
            'Arkası kapalı, topuğu destekleyen ayakkabıları tercih edin.',
            'Ev içinde çıplak ayakla yürümekten kaçının.',
            'Günlük su tüketiminize dikkat edin.',
            'Kalınlaşmayı evde sert aletlerle aşındırmaya çalışmayın; kontrolsüz incelme yeni çatlaklara yol açabilir.',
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
            'Çatlakta kanama, deride açılma ya da iyileşmeyen bir yara',
            'Kızarıklık, şişlik, ısı artışı, akıntı veya kötü koku',
            'Diyabet, dolaşım bozukluğu ya da ayakta his kaybı bulunması',
            'Yaygın kaşıntı, pullanma veya deride renk değişikliği gibi deri hastalığı düşündüren bulgular',
            'Bakım ve nemlendirmeye rağmen hızla derinleşen çatlaklar',
            'Topukta yürümeyi zorlaştıran, dinlenmekle geçmeyen ağrı',
          ],
        },
        {
          type: 'note',
          title: 'Önemli',
          text: 'Diyabetle yaşayan bireylerde topuk çatlakları, deri bütünlüğünün bozulması nedeniyle daha dikkatli ele alınır. Bu durumda evde yapılacak her türlü aşındırma girişiminden kaçınılmalı ve hekim takibi sürdürülmelidir.',
          variant: 'warn',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Topuk çatlakları neden yazın artıyor?',
      a: 'Açık arkalı ayakkabı ve terlik kullanımı, topuk yağ yastığının yanlara yayılmasını artırır; sıcak hava ve sık duş alışkanlığı ise derinin nemini azaltır. Bu iki etken bir araya geldiğinde çatlaklar daha belirgin hâle gelebilir.',
    },
    {
      q: 'Evde ponza taşı kullanabilir miyim?',
      a: 'Yumuşak bir ponzayla, banyo sonrası nazikçe yapılan hafif bir bakım bazı kişilerde uygun olabilir. Ancak sert aletlerle aşındırmak, ne kadar derinin alındığını kestirmeyi zorlaştırır ve yeni çatlaklara zemin hazırlayabilir. Diyabet ya da his kaybı varsa bu yöntem önerilmez.',
    },
    {
      q: 'Hangi nemlendiriciyi kullanmalıyım?',
      a: 'Topuk bölgesi için nem tutucu içerikler taşıyan ürünler genellikle tercih edilir. Ancak ürün seçimi derinin durumuna göre değişir; bu nedenle öneri almak uygun olur. Parmak aralarına nemlendirici uygulanmaması genel bir kuraldır.',
    },
    {
      q: 'Çatlaklar ne kadar sürede düzelir?',
      a: 'Süre; çatlakların derinliğine, derinin yapısına ve nemlendirme rutininin ne kadar düzenli sürdürüldüğüne göre değişir. Bu konuda herkes için geçerli bir süre vermek mümkün değildir.',
    },
    {
      q: 'Tekrar etmemesi için ne yapmalıyım?',
      a: 'Düzenli nemlendirme, topuğu destekleyen ayakkabı kullanımı ve kalınlaşmanın belirli aralıklarla kontrol edilmesi, tekrar sıklığını azaltmaya yardımcı olan temel alışkanlıklardır.',
    },
  ],
  related: ['medikal-ayak-bakimi', 'nasir', 'ayak-bakimi-onerileri'],
};
