import type { Service } from '../types';

export const nasir: Service = {
  slug: 'nasir',
  title: 'Nasır',
  heading: 'Nasır ve sertleşmiş doku',
  metaTitle: 'Nasır Bakımı – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de nasır neden oluşur, belirtileri nelerdir ve podolojik bakım nasıl ilerler? Basınç yönetimi, evde koruyucu öneriler ve hekime başvurma durumları.',
  summary:
    'Basınç ve sürtünmenin tekrarladığı bölgelerde derinin kalınlaşmasıyla ortaya çıkan, basmakla rahatsızlık verebilen sertleşmiş doku.',
  lead:
    'Deri, üzerine binen tekrarlayan basınca kalınlaşarak yanıt verir. Nasır bu korunma biçiminin görünür hâlidir; çoğu zaman asıl mesele, altındaki basıncın nereden geldiğidir.',
  image: 'walking',
  imageAlt: 'Açık renkli bir zeminde yürüyen çıplak ayaklar.',
  sections: [
    {
      id: 'nedir',
      title: 'Nasır nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Nasır, derinin en dış katmanının basınca ve sürtünmeye karşı kalınlaşmasıyla oluşur. Vücudun koruyucu bir tepkisidir: baskının yoğunlaştığı noktada daha dayanıklı bir yüzey oluşturmaya çalışır. Ancak kalınlaşan doku zamanla kendisi de bir basınç kaynağına dönüşebilir ve basma sırasında rahatsızlık vermeye başlar.',
        },
        {
          type: 'p',
          text: 'Ayakta iki ana görünümle karşılaşılır. Yaygın ve yüzeysel kalınlaşmalar genellikle ayak tabanında, topuk çevresinde ya da ön ayak bölgesinde geniş bir alana yayılır. Daha küçük, noktasal ve derine doğru konik biçimde ilerleyen oluşumlar ise parmak üstlerinde, parmak aralarında veya ayak tabanında tek bir noktada ortaya çıkar ve basmakla belirgin bir ağrıya yol açabilir.',
        },
        {
          type: 'p',
          text: 'Nasırın yeri, altında yatan nedeni anlamak için önemli bir ipucudur. Ön ayağın belirli bir noktasında tekrarlayan bir kalınlaşma, çoğu zaman yükün o bölgede toplandığını gösterir. Bu nedenle bakım yalnızca dokunun inceltilmesinden ibaret değildir; basıncın kaynağına da bakmayı gerektirir.',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Belirtiler',
      blocks: [
        {
          type: 'p',
          text: 'Nasır genellikle yavaş gelişir ve ilk dönemde fark edilmez. Zamanla aşağıdaki bulgular ortaya çıkabilir:',
        },
        {
          type: 'list',
          items: [
            'Deride sarımsı ya da grimsi, çevresine göre daha mat ve kalın bir alan',
            'Basma sırasında ya da ayakkabı giyildiğinde artan rahatsızlık',
            'Üzerine dokunulduğunda hissedilen sertlik ve his azalması',
            'Noktasal oluşumlarda, tam ortasına bastırıldığında keskinleşen ağrı',
            'Parmak araları gibi nemli bölgelerde yumuşak, beyazımsı görünüm',
            'Çevre deride kuruluk, çatlama eğilimi',
          ],
        },
        {
          type: 'p',
          text: 'Nasır sanılan her oluşum nasır değildir. Özellikle ayak tabanındaki bazı oluşumlar siğil olabilir; görünümleri birbirine benzese de yaklaşımları farklıdır. Ayrımın yapılması gerektiği durumlarda hekim değerlendirmesi istenir.',
        },
      ],
    },
    {
      id: 'nedenleri',
      title: 'Neden oluşur?',
      blocks: [
        {
          type: 'p',
          text: 'Nasırın arkasında neredeyse her zaman tekrarlayan bir basınç ya da sürtünme vardır. Bu basıncı yaratan etkenler şunlar olabilir:',
        },
        {
          type: 'list',
          items: [
            'Ayağa uymayan ayakkabılar: dar kalıp, sert taban, kayan ökçe ya da fazla geniş olup ayağı içeride hareket ettiren modeller',
            'Yüksek topuklu ayakkabılarla ön ayak bölgesine binen artmış yük',
            'Ayak yapısındaki farklılıklar: çökük ön ayak, çekiç parmak, başparmak ekleminde açılanma gibi durumlar basıncı tek noktada toplayabilir',
            'Yürüyüş biçimi ve duruş alışkanlıkları',
            'Uzun süre ayakta çalışmak, sert zeminde çok yürümek',
            'Çorapsız ayakkabı kullanımı ve buna bağlı sürtünme',
            'Ayak derisinin kuru olması; esnekliğini kaybeden deri basınca daha hızlı kalınlaşarak yanıt verir',
            'Kilo artışı gibi ayağa binen yükü değiştiren durumlar',
          ],
        },
        {
          type: 'p',
          text: 'Bu etkenlerin birçoğu düzenlenebilir. Ayakkabı seçimi, çorap kullanımı ve nemlendirme alışkanlığı üzerinde yapılacak küçük değişiklikler, kalınlaşmanın tekrar etme sıklığını belirgin biçimde etkileyebilir.',
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojik uygulamalar',
      blocks: [
        {
          type: 'p',
          text: 'Bakım, basıncın nerede yoğunlaştığının anlaşılmasıyla başlar. Ayak tabanının görünümü, nasırın yeri ve biçimi, ayakkabı tabanındaki aşınma izleri ve kişinin günlük hareket düzeni birlikte değerlendirilir. Diyabet, dolaşım bozukluğu veya his kaybı gibi durumların varlığı mutlaka sorulur.',
        },
        {
          type: 'p',
          text: 'Değerlendirmenin ardından aşağıdaki uygulamalar gündeme gelebilir:',
        },
        {
          type: 'list',
          items: [
            'Kalınlaşmış dokunun steril aletlerle, kontrollü biçimde ve sağlıklı deriye zarar vermeden inceltilmesi',
            'Noktasal oluşumlarda merkezdeki basıncın azaltılmasına yönelik dikkatli çalışma',
            'Basıncı dağıtmaya yönelik koruyucu malzemelerin değerlendirilmesi',
            'Ayak derisinin nemlendirilmesi ve bakım rutininin planlanması',
            'Ayakkabı, çorap ve taban seçimi konusunda bilgilendirme',
            'Yapısal bir neden düşünüldüğünde ilgili hekime yönlendirme',
          ],
        },
        {
          type: 'note',
          title: 'Bilgilendirme',
          text: 'Podolojik bakım tıbbi tanı ve tedavi yerine geçmez. Kalınlaşmış dokunun inceltilmesi, altta yatan basıncı ortadan kaldırmaz; bu nedenle bakım, ayakkabı ve günlük alışkanlıklara yönelik önerilerle birlikte ele alınır. Uygulamanın kapsamı kişiye göre belirlenir.',
        },
        {
          type: 'image',
          image: 'footwear',
          alt: 'Sade bir zeminde duran günlük ayakkabılar ve iç tabanlık.',
          caption: 'Ayakkabı seçimi, nasırın tekrarında belirleyici etkenlerden biridir.',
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
            'Nasır bölgesine asitli bant, krem ya da benzeri bir ürün uyguladıysanız bunu mutlaka belirtin.',
            'Jilet, makas, törpü gibi aletlerle evde müdahale etmeyin; bu girişimler yaralanma riskini artırır.',
            'Günlük kullandığınız ayakkabıyı yanınızda getirmeniz, basıncın kaynağının değerlendirilmesini kolaylaştırır.',
            'Diyabet, dolaşım bozukluğu, his kaybı ya da kan sulandırıcı kullanımı varsa paylaşın.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'Bölgeyi temiz tutun ve önerilen nemlendirme düzenine uyun.',
            'İlk günlerde basıncı artıran ayakkabılardan kaçının.',
            'Size koruyucu bir malzeme önerildiyse kullanım süresine ve değiştirme sıklığına dikkat edin.',
            'Kalınlaşma kısa sürede yeniden belirginleşiyorsa bunu bir sonraki kontrolde paylaşın; bu, basıncın sürdüğünü gösterir.',
            'Kızarıklık, ağrı artışı, akıntı ya da deride açılma olursa hekime başvurun.',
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
            'Ayağın enine rahat ettiği, tabanı esnek ama destekli ayakkabılar tercih edin.',
            'Gün boyu aynı ayakkabıyı kullanmak yerine mümkünse değiştirin.',
            'Ayak derisini düzenli nemlendirin; özellikle topuk ve ön ayak bölgesine özen gösterin. Parmak aralarını nemli bırakmayın.',
            'Çorapsız ayakkabı kullanmaktan kaçının; dikişleri rahatsız etmeyen, nem tutmayan çoraplar seçin.',
            'Banyo sonrası ayağı yumuşakken ponza benzeri sert aletlerle aşındırmaya çalışmayın; kontrolsüz incelme yaralanmaya yol açabilir.',
            'Eczanede satılan asitli nasır bantlarını, bir sağlık profesyoneline danışmadan kullanmayın.',
            'Ayağınızda yeni bir kalınlaşma, renk değişikliği veya ağrı fark ederseniz erken dönemde değerlendirilmesini sağlayın.',
          ],
        },
        {
          type: 'note',
          title: 'Asitli ürünler hakkında',
          text: 'Nasır bantlarının bir kısmı salisilik asit içerir ve yalnızca hedeflenen bölgeye değil, çevresindeki sağlıklı deriye de etki edebilir. Diyabet, dolaşım bozukluğu veya ayakta his kaybı bulunan kişilerde bu ürünler ciddi riskler taşır.',
          variant: 'warn',
        },
      ],
    },
    {
      id: 'hekim',
      title: 'Ne zaman hekime başvurulmalı?',
      blocks: [
        {
          type: 'p',
          text: 'Aşağıdaki durumlarda öncelikle hekim değerlendirmesi gerekir:',
        },
        {
          type: 'list',
          items: [
            'Oluşumun siğil olabileceğini düşündüren bulgular: yüzeyinde noktasal koyu izler, yanlardan sıkıştırınca artan ağrı, hızlı büyüme ya da birden fazla odak',
            'Diyabet, dolaşım bozukluğu veya ayakta his kaybı bulunması',
            'Nasır çevresinde kızarıklık, akıntı, kötü koku ya da deride açılma',
            'Dinlenmekle geçmeyen, giderek artan ağrı',
            'Aynı bölgede kısa aralıklarla tekrarlayan ve yönetilemeyen kalınlaşmalar',
            'Ayak yapısında belirgin bir değişiklik ya da parmak dizilimindeki bozulma',
          ],
        },
        {
          type: 'p',
          text: 'Yapısal bir nedenin söz konusu olduğu durumlarda, basıncın kalıcı olarak azaltılması için hekim değerlendirmesi ve gerektiğinde ilgili uzmanlık alanlarının görüşü gerekir.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Nasır neden tekrar oluşuyor?',
      a: 'Çünkü nasır bir sonuçtur, neden değildir. Altında yatan basınç — ayakkabı, yürüyüş biçimi, ayak yapısı — sürdüğü sürece deri aynı noktada yeniden kalınlaşır. Tekrar sıklığını azaltmanın yolu, basıncı oluşturan etkeni ele almaktan geçer.',
    },
    {
      q: 'Nasırı evde kesici bir aletle almak doğru mu?',
      a: 'Önerilmez. Jilet, makas ya da benzeri aletlerle yapılan girişimler yaralanma ve enfeksiyon riski taşır. Derinin ne kadarının alınacağını gözle kestirmek güçtür; özellikle diyabetli kişilerde bu girişimler ciddi sonuçlara yol açabilir.',
    },
    {
      q: 'Nasır ile siğil arasındaki fark nedir?',
      a: 'Görünümleri benzeyebilir, ancak siğil viral kaynaklı bir deri oluşumudur ve farklı bir yaklaşım gerektirir. Siğilde yüzeyde noktasal koyu izler görülebilir, yanlardan sıkıştırınca ağrı artabilir. Ayrımın yapılması hekimin değerlendirmesiyle olur.',
    },
    {
      q: 'Bakım sonrası nasır hemen geçer mi?',
      a: 'Kalınlaşmış dokunun inceltilmesi, basma sırasındaki rahatsızlığı azaltabilir. Ancak süre ve sonuç kişiye, nasırın yerine ve altta yatan basıncın devam edip etmediğine göre değişir. Bu konuda herkes için geçerli bir süre vermek mümkün değildir.',
    },
    {
      q: 'Tabanlık kullanmam gerekir mi?',
      a: 'Basıncın belirli bir noktada toplandığı durumlarda, yükün dağıtılmasına yönelik çözümler gündeme gelebilir. Kişiye özel tabanlık gerekip gerekmediği, ayak yapısının hekim tarafından değerlendirilmesiyle belirlenir.',
    },
    {
      q: 'Ne sıklıkla bakım gerekir?',
      a: 'Sıklık; kalınlaşmanın hızına, ayakkabı alışkanlıklarına, günlük yürüme süresine ve ayak yapısına göre değişir. Değerlendirme sonrasında kişiye uygun bir aralık önerilir.',
    },
  ],
  related: ['topuk-catlaklari', 'medikal-ayak-bakimi', 'sigil-bakimi'],
};
