import type { Service } from '../types';

export const batikTirnak: Service = {
  slug: 'batik-tirnak',
  title: 'Batık Tırnak',
  heading: 'Batık tırnak',
  metaTitle: 'Batık Tırnak Bakımı – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de batık tırnak nedir, belirtileri nelerdir ve podolojik bakımda neler yapılır? Nedenleri, evde koruyucu öneriler ve hekime başvurma durumları.',
  summary:
    'Tırnak kenarının çevre dokuya baskı yapmasıyla ortaya çıkan, yürümeyi ve ayakkabı giymeyi zorlaştırabilen ağrılı bir durum.',
  lead:
    'Tırnak kenarının çevresindeki yumuşak dokuya baskı yapmasıyla ortaya çıkan, ayakkabı giymeyi ve yürümeyi zorlaştırabilen yaygın bir ayak şikâyetidir.',
  image: 'handsCare',
  imageAlt: 'Eldivenli eller, steril bir alet yardımıyla ayak tırnağı kenarına dikkatli bir bakım uyguluyor.',
  sections: [
    {
      id: 'nedir',
      title: 'Batık tırnak nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Batık tırnak, tıp dilinde onikokriptoz olarak adlandırılan, tırnak plağının kenarının yanındaki deriye doğru ilerleyerek baskı oluşturduğu durumu tanımlar. En sık ayak başparmağında görülür; ancak diğer parmaklarda da ortaya çıkabilir. Tırnağın kendisi deriyi delmek zorunda değildir — çoğu zaman şikâyetin kaynağı, tırnak kenarının süregelen basıncı ve bu basıncın yarattığı tahriştir.',
        },
        {
          type: 'p',
          text: 'Şikâyet genellikle sessiz başlar. İlk aşamada yalnızca ayakkabı giyerken hissedilen bir baskı ya da parmağın yan tarafına dokununca fark edilen bir hassasiyet vardır. Basınç devam ettiğinde bölgedeki deri kızarabilir, şişebilir ve dokunmaya daha duyarlı hâle gelebilir. İlerleyen durumlarda yürümeyi zorlaştıran bir ağrı tabloya eşlik edebilir.',
        },
        {
          type: 'p',
          text: 'Batık tırnak tek bir nedene bağlı değildir. Tırnağın doğal formu, kesim alışkanlıkları, ayakkabı seçimi ve ayağa binen yük birlikte rol oynar. Bu nedenle şikâyetin ele alınmasında yalnızca o anki rahatsızlığı gidermek değil, basıncı oluşturan etkenleri de gözden geçirmek önem taşır.',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Belirtiler',
      blocks: [
        {
          type: 'p',
          text: 'Batık tırnakta belirtiler kişiden kişiye ve şikâyetin süresine göre değişir. Aşağıdaki bulgular sık karşılaşılanlardır:',
        },
        {
          type: 'list',
          items: [
            'Tırnağın bir ya da iki kenarında, özellikle ayakkabı giyildiğinde artan baskı hissi',
            'Parmağın yan tarafına dokunulduğunda hissedilen hassasiyet',
            'Tırnak kenarındaki deride kızarıklık veya hafif şişlik',
            'Çorap ve yorgan gibi hafif temaslarda bile rahatsızlık duyma',
            'Bölgede ısı artışı, nemlenme ya da akıntı (enfeksiyon düşündüren bulgular)',
            'Tırnak kenarında zamanla kalınlaşan, kabaran bir doku',
          ],
        },
        {
          type: 'note',
          title: 'Dikkat',
          text: 'Akıntı, belirgin şişlik, ısı artışı veya parmaktan yukarı doğru yayılan kızarıklık varsa bu bulgular enfeksiyon düşündürür. Böyle durumlarda podolojik bakım yerine öncelikle hekim değerlendirmesi gerekir.',
          variant: 'warn',
        },
      ],
    },
    {
      id: 'nedenleri',
      title: 'Neden oluşur?',
      blocks: [
        {
          type: 'p',
          text: 'Batık tırnağın arkasında çoğu zaman birden fazla etken bulunur. En sık karşılaşılanlar şunlardır:',
        },
        {
          type: 'list',
          items: [
            'Tırnağın çok kısa kesilmesi ya da köşelerinin yuvarlatılarak oyulması. Kısalan tırnak kenarı, uzarken deriye doğru yol alır.',
            'Dar, ucu sivri ya da ayağı enine sıkan ayakkabılar. Parmakların birbirine bastırılması tırnak kenarına sürekli yük bindirir.',
            'Kalıtsal tırnak formu. Bazı kişilerde tırnak doğal olarak kenarlardan içe doğru kıvrımlıdır; bu yapı basıncı artırır.',
            'Tırnağa gelen darbeler ve tekrarlayan mikro travmalar. Uzun yürüyüş, koşu, futbol gibi aktiviteler sık görülen nedenlerdir.',
            'Ayak terlemesinin fazla olması. Nemli kalan deri yumuşar ve tırnak kenarının baskısına karşı daha hassas hâle gelir.',
            'Tırnak çevresindeki derinin kalınlaşması; bu doku tırnağın yönünü değiştirebilir.',
            'Parmak dizilimindeki farklılıklar ve yürüyüş biçiminin basıncı tek noktada toplaması.',
          ],
        },
        {
          type: 'p',
          text: 'Bu etkenlerin bir kısmı değiştirilebilir — kesim alışkanlığı ve ayakkabı seçimi gibi. Bir kısmı ise kişinin tırnak yapısıyla ilgilidir ve değiştirilemez; bu durumda amaç, basıncı yönetmek ve düzenli bakımla rahatsızlığın tekrarını azaltmaktır.',
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojik uygulamalar',
      blocks: [
        {
          type: 'p',
          text: 'Podolojik bakım, bir değerlendirme ile başlar. Tırnağın formu, kenarların derinin neresine baskı yaptığı, çevredeki derinin durumu ve ayakkabı alışkanlıkları birlikte gözden geçirilir. Kişinin diyabet, dolaşım bozukluğu, kan sulandırıcı kullanımı gibi bir durumu olup olmadığı sorulur; çünkü bu bilgiler uygulamanın nasıl ilerleyeceğini doğrudan etkiler.',
        },
        {
          type: 'p',
          text: 'Değerlendirmenin ardından, ayağın durumuna göre aşağıdaki uygulamalar gündeme gelebilir:',
        },
        {
          type: 'list',
          items: [
            'Tırnak kenarının ve çevresindeki dokunun steril aletlerle dikkatli biçimde temizlenmesi, baskı yapan kenarın düzenlenmesi',
            'Tırnak ile deri arasındaki bölgenin rahatlatılması ve gerektiğinde koruyucu malzeme yerleştirilmesi',
            'Tırnak formuna bağlı, kenarları içe kıvrımlı yapılarda tırnak teli (ortonik tel) gibi basıncı dağıtmaya yönelik uygulamaların değerlendirilmesi',
            'Tırnak çevresindeki kalınlaşmış derinin inceltilmesi',
            'Doğru tırnak kesimi, ayakkabı ve çorap seçimi konusunda ayrıntılı bilgilendirme',
            'Kişiye uygun bir kontrol aralığının planlanması',
          ],
        },
        {
          type: 'note',
          title: 'Bilgilendirme',
          text: 'Podoloji, tanı koyma ve tedavi uygulama alanı değildir. Podolojik bakım; cerrahi bir işlem, ilaç tedavisi ya da tıbbi müdahale anlamına gelmez. Uygulamanın kapsamı kişiye ve ayağın durumuna göre belirlenir; tıbbi değerlendirme gerektiren bir bulgu görüldüğünde işlem yapılmaz ve hekime yönlendirme yapılır.',
        },
        {
          type: 'image',
          image: 'instruments',
          alt: 'Temiz bir yüzeyde düzenli biçimde dizilmiş, sterilize edilmiş paslanmaz çelik bakım aletleri.',
          caption: 'Her uygulamada steril ya da tek kullanımlık malzeme kullanılır.',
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
            'Ayaklarınızı normal şekilde yıkayın; özel bir hazırlık gerekmez.',
            'Oje kullanıyorsanız randevudan önce çıkarmanız, tırnağın görünümünün değerlendirilebilmesi için yararlı olur.',
            'Tırnak kenarını kendiniz kesmeye, oymaya ya da iğne benzeri aletlerle müdahale etmeye çalışmayın.',
            'Kullandığınız ilaçları, özellikle kan sulandırıcıları ve varsa diyabet, dolaşım bozukluğu gibi durumlarınızı mutlaka belirtin.',
            'Rahat, ayağı sıkmayan bir ayakkabıyla gelmeniz, uygulama sonrasında daha konforlu olmanızı sağlar.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'İlk gün ayağı sıkan, ucu dar ayakkabılardan kaçının.',
            'Bölgeyi temiz ve kuru tutun; terleme olduğunda çorabınızı değiştirin.',
            'Size özel bir öneri verildiyse (koruyucu malzeme, bakım aralığı, nemlendirme gibi) buna uyun.',
            'Havuz, deniz, kaplıca ve uzun süreli ıslak ortamlar konusunda size verilen bilgilendirmeyi dikkate alın.',
            'Beklenmedik bir ağrı artışı, kızarıklık yayılması ya da akıntı olursa hekime başvurun.',
          ],
        },
      ],
    },
    {
      id: 'evde',
      title: 'Evde koruyucu öneriler',
      blocks: [
        {
          type: 'p',
          text: 'Batık tırnak şikâyetinin tekrarını azaltmak büyük ölçüde günlük alışkanlıklara bağlıdır. Aşağıdakiler genel olarak önerilen uygulamalardır:',
        },
        {
          type: 'list',
          items: [
            'Ayak tırnaklarını düz kesin; köşeleri derin biçimde oymayın. Keskin kalan kenarları törpüyle yumuşatın.',
            'Tırnağı çok kısa kesmeyin. Parmak ucuyla aynı hizada ya da çok az uzun bırakmak genellikle daha uygundur.',
            'Tırnakları banyodan sonra, yumuşamışken kesmek kontrolü kolaylaştırır.',
            'Ayağın enine rahat ettiği, parmak ucunda bir miktar boşluk bırakan ayakkabılar seçin.',
            'Pamuklu ya da nem tutmayan çoraplar kullanın; terleme fazlaysa gün içinde değiştirin.',
            'Ayakları yıkadıktan sonra, özellikle parmak aralarını iyice kurulayın.',
            'Ayakkabıları her gün havalandırın; mümkünse dönüşümlü kullanın.',
            'Tırnak kenarında başlayan bir rahatsızlığı günlerce beklemeyin; erken dönemde değerlendirilmesi daha kolaydır.',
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
          text: 'Aşağıdaki durumlarda podolojik bakım öncesinde ya da yerine bir hekime başvurulması gerekir. Tanı ve tedavi kararı hekime aittir:',
        },
        {
          type: 'list',
          items: [
            'Kızarıklık, şişlik, ısı artışı, akıntı ya da kötü koku gibi enfeksiyon düşündüren bulgular',
            'Ateş veya parmaktan ayağa doğru yayılan kızarıklık',
            'Diyabet, dolaşım bozukluğu ya da bağışıklık sistemini etkileyen bir hastalığın bulunması',
            'Kan sulandırıcı ilaç kullanımı',
            'Dinlenmekle geçmeyen, giderek artan ağrı',
            'Tekrar tekrar aynı tırnakta ortaya çıkan ve bakımla yönetilemeyen şikâyetler',
            'Tırnak yapısında hızlı değişim, renk değişikliği ya da tırnak altında koyulaşma',
          ],
        },
        {
          type: 'note',
          title: 'Önemli',
          text: 'Diyabetle yaşayan, dolaşım sorunu olan veya ayağında his kaybı bulunan kişilerde batık tırnak şikâyeti daha dikkatli ele alınmalıdır. Bu durumlarda evde kesici aletlerle yapılacak girişimler ciddi sonuçlara yol açabilir; bakım, hekim takibiyle birlikte planlanır.',
          variant: 'warn',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Batık tırnak kendiliğinden geçer mi?',
      a: 'Şikâyetin seyri kişiye ve tırnağın yapısına göre değişir. Erken dönemdeki hafif bir baskı hissi; ayakkabı değişikliği, doğru kesim ve bölgenin rahatlatılmasıyla azalabilir. Ancak basıncı oluşturan etken sürüyorsa şikâyet tekrarlayabilir. Ağrı devam ediyorsa durumun değerlendirilmesi uygun olur.',
    },
    {
      q: 'Podolojik bakım sırasında ağrı hissedilir mi?',
      a: 'Hissedilenler kişiye, şikâyetin süresine ve bölgedeki hassasiyete göre değişir. Uygulama öncesinde ne yapılacağı anlatılır ve rahatsızlık hissini azaltacak biçimde ilerlenir. Belirgin ağrı söz konusuysa işleme devam edilmez ve hekim değerlendirmesi önerilir.',
    },
    {
      q: 'Tırnağımı kendim kesebilir miyim?',
      a: 'Sağlıklı bir tırnağı düz kesmek ve kenarlarını törpülemek günlük bakımın parçasıdır. Ancak batık tırnak şikâyeti olan bir kenarı oymak, iğne veya makasla içeri girmeye çalışmak genellikle durumu ağırlaştırır ve enfeksiyon riski taşır.',
    },
    {
      q: 'Tırnak teli uygulaması batık tırnakta kullanılır mı?',
      a: 'Kenarları içe doğru kıvrımlı tırnak yapılarında, basıncı dağıtmaya yönelik olarak tırnak teli gibi uygulamalar değerlendirilebilir. Uygunluk; tırnağın kalınlığı, uzunluğu ve çevre dokunun durumuna göre belirlenir. Herkeste uygulanabilen bir yöntem değildir.',
    },
    {
      q: 'Şikâyetin tekrarlamaması için ne yapmalıyım?',
      a: 'Tekrarı azaltmanın yolu, basıncı oluşturan etkeni ele almaktan geçer: doğru tırnak kesimi, ayağa uygun ayakkabı, nem yönetimi ve gerektiğinde düzenli kontrol. Tırnak formuna bağlı durumlarda belirli aralıklarla bakım önerilebilir.',
    },
    {
      q: 'Ne sıklıkla kontrol gerekir?',
      a: 'Sıklık; tırnak yapısına, uzama hızına, ayakkabı alışkanlıklarına ve varsa ek sağlık durumlarına göre değişir. Değerlendirmenin ardından kişiye uygun bir aralık önerilir; herkes için geçerli tek bir süre yoktur.',
    },
  ],
  related: ['tirnak-teli', 'medikal-ayak-bakimi', 'tirnak-mantari'],
};
