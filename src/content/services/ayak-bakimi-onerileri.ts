import type { Service } from '../types';

export const ayakBakimiOnerileri: Service = {
  slug: 'ayak-bakimi-onerileri',
  title: 'Ayak Bakımı Önerileri',
  heading: 'Ayak bakımı önerileri',
  metaTitle: 'Ayak Bakımı Önerileri – Eskişehir Podolog',
  metaDescription:
    'Günlük ayak bakımı rehberi: yıkama, kurulama, nemlendirme, tırnak kesimi, ayakkabı ve çorap seçimi ile hangi durumlarda başvurmak gerektiği.',
  summary:
    'Günlük ayak bakımının temel adımları: yıkama, kurulama, nemlendirme, tırnak kesimi, ayakkabı ve çorap seçimi.',
  lead:
    'Ayak sağlığının büyük bölümü klinikte değil, evde kurulan küçük alışkanlıklarda belirlenir. Bu rehber, o alışkanlıkların çerçevesini çiziyor.',
  image: 'cream',
  imageAlt: 'Cilde nemlendirici krem uygulanırken çekilmiş yakın plan bir görüntü.',
  sections: [
    {
      id: 'nedir',
      title: 'Neden günlük bakım?',
      blocks: [
        {
          type: 'p',
          text: 'Ayaklar gün boyunca vücudun tüm yükünü taşır, kapalı bir ortamda kalır ve çoğu zaman en son ilgilenilen bölge olur. Bir sorunun fark edilmesi genellikle ağrı başladığında olur; oysa o aşamaya gelene kadar deride, tırnakta ya da basınç dağılımında çoktan değişiklikler oluşmuştur.',
        },
        {
          type: 'p',
          text: 'Günlük bakımın amacı karmaşık bir rutin kurmak değil, birkaç basit adımı düzenli hâle getirmektir: temizlik, kurulama, nemlendirme ve düzenli bakış. Bu dört adım, sık karşılaşılan şikâyetlerin önemli bir bölümünde fark yaratır.',
        },
      ],
    },
    {
      id: 'gunluk',
      title: 'Günlük rutin',
      blocks: [
        { type: 'h3', text: 'Yıkama' },
        {
          type: 'list',
          items: [
            'Ayakları her gün ılık suyla yıkayın. Çok sıcak su derinin nemini azaltır.',
            'Uzun süreli ayak banyolarından kaçının; deriyi gereğinden fazla yumuşatır.',
            'Sert sabunlar yerine nemlendirici içerikli, yumuşak temizleyiciler tercih edin.',
          ],
        },
        { type: 'h3', text: 'Kurulama' },
        {
          type: 'list',
          items: [
            'Yıkadıktan sonra ayakları mutlaka kurulayın.',
            'Parmak aralarını ihmal etmeyin; burada kalan nem, deri sorunlarının başlangıç noktası olabilir.',
            'Ovuşturmak yerine havluyla bastırarak kurutun.',
          ],
        },
        { type: 'h3', text: 'Nemlendirme' },
        {
          type: 'list',
          items: [
            'Ayağın üst ve alt yüzeyini düzenli nemlendirin.',
            'Parmak aralarına nemlendirici uygulamayın.',
            'Topuk bölgesi için nem tutucu içerikler taşıyan ürünler genellikle tercih edilir.',
            'Nemlendirmeyi akşam uygulamak, ürünün deride daha uzun kalmasına yardımcı olur.',
          ],
        },
        { type: 'h3', text: 'Günlük kontrol' },
        {
          type: 'list',
          items: [
            'Her gün ayaklarınıza kısaca bakın: renk, şişlik, çatlak, kızarıklık ya da yeni bir kalınlaşma var mı?',
            'Tabanı görmekte zorlanıyorsanız ayna kullanın ya da bir yakınınızdan yardım isteyin.',
            'Diyabetle yaşayan bireylerde bu kontrol günlük bir alışkanlık olarak önerilir.',
          ],
        },
      ],
    },
    {
      id: 'tirnak',
      title: 'Tırnak kesimi',
      blocks: [
        {
          type: 'p',
          text: 'Tırnak kesimi, batık tırnak şikâyetinin en sık değiştirilebilir nedenidir. Aşağıdaki adımlar genel olarak önerilir:',
        },
        {
          type: 'ol',
          items: [
            'Tırnakları banyodan sonra, yumuşamışken kesin.',
            'Düz kesin; köşeleri derin biçimde oymayın.',
            'Parmak ucuyla aynı hizada ya da çok az uzun bırakın; çok kısa kesmekten kaçının.',
            'Keskin kalan kenarları törpüyle yumuşatın.',
            'Temiz, yalnızca size ait bir tırnak makası kullanın ve kullandıktan sonra temizleyin.',
            'Kalın ya da kesmekte zorlandığınız tırnakları zorlamayın; bu durumda bakım desteği almak daha güvenlidir.',
          ],
        },
      ],
    },
    {
      id: 'ayakkabi',
      title: 'Ayakkabı ve çorap seçimi',
      blocks: [
        {
          type: 'list',
          items: [
            'Ayakkabı alışverişini günün ilerleyen saatlerinde yapın; ayaklar gün içinde bir miktar genişler.',
            'Parmak ucunda yaklaşık bir parmak genişliğinde boşluk bırakacak numarayı seçin.',
            'Ayağın enine rahat ettiği kalıpları tercih edin; genişlik, uzunluk kadar önemlidir.',
            'Tabanı ne aşırı sert ne de tamamen desteksiz olan modelleri seçin.',
            'Her gün aynı ayakkabıyı giymek yerine dönüşümlü kullanın; ayakkabıların havalanmasını sağlayın.',
            'Nem tutmayan, dikişleri rahatsız etmeyen çoraplar kullanın ve her gün değiştirin.',
            'Çorapsız ayakkabı kullanmaktan kaçının; sürtünme kalınlaşmayı hızlandırır.',
            'Yeni ayakkabıları kısa süreli kullanarak denemeye başlayın.',
          ],
        },
      ],
    },
    {
      id: 'durumlar',
      title: 'Farklı durumlarda bakım',
      blocks: [
        { type: 'h3', text: 'Spor yapanlar' },
        {
          type: 'p',
          text: 'Koşu, futbol, basketbol gibi aktivitelerde tırnağa gelen tekrarlayan darbe ve terleme öne çıkar. Doğru numarada spor ayakkabısı, nem tutmayan çorap ve antrenman sonrası ayakların iyice kurulanması temel önlemlerdir. Tırnak altında renk değişikliği fark edilirse değerlendirilmesi uygun olur.',
        },
        { type: 'h3', text: 'Gün boyu ayakta çalışanlar' },
        {
          type: 'p',
          text: 'Uzun süre ayakta kalmak, basıncın belirli noktalarda toplanmasına ve sertleşmiş doku oluşumuna zemin hazırlar. Mümkün olduğunda ayakkabı değiştirmek, gün içinde kısa aralarla ayakları dinlendirmek ve akşam nemlendirme yapmak yardımcı olur.',
        },
        { type: 'h3', text: 'İleri yaş' },
        {
          type: 'p',
          text: 'Yaşla birlikte deri incelir, tırnaklar kalınlaşabilir ve ayağa ulaşmak zorlaşabilir. Bu dönemde düzenli bakım desteği almak ve ayak kontrolünü bir yakınla birlikte yapmak güvenli bir yaklaşımdır.',
        },
        { type: 'h3', text: 'Gebelik dönemi' },
        {
          type: 'p',
          text: 'Gebelikte ödem, ayak hacminde değişiklik ve öne eğilmede zorlanma görülebilir. Rahat ve destekli ayakkabılar, bacakların dinlendirilmesi ve tırnak bakımında destek almak bu dönemde sık önerilen yaklaşımlardır. Her durumda hekiminizin önerisi önceliklidir.',
        },
        { type: 'h3', text: 'Diyabetle yaşayanlar' },
        {
          type: 'p',
          text: 'His kaybı ve dolaşım değişiklikleri nedeniyle ayak bakımı özel dikkat gerektirir. Günlük kontrol, sıcak su yerine ılık su, kesici aletlerden kaçınma ve her türlü yarada gecikmeden hekime başvurma temel ilkelerdir.',
        },
      ],
    },
    {
      id: 'kacinilmasi',
      title: 'Kaçınılması gerekenler',
      blocks: [
        {
          type: 'list',
          items: [
            'Jilet, makas ya da ustura ile nasır almaya çalışmak',
            'Tırnak kenarını iğne veya makasla oymak',
            'Danışmadan asitli nasır bandı ve benzeri ürünler kullanmak',
            'Ortak alanlarda çıplak ayakla dolaşmak',
            'Havlu, terlik, tırnak makası gibi kişisel eşyaları paylaşmak',
            'Ayağı sobaya, radyatöre ya da sıcak su torbasına yaklaştırmak',
            'Ayaktaki bir değişikliği “geçer” diyerek uzun süre beklemek',
          ],
        },
      ],
    },
    {
      id: 'hekim',
      title: 'Ne zaman başvurmalı?',
      blocks: [
        {
          type: 'p',
          text: 'Aşağıdaki durumlarda bir sağlık profesyoneline başvurulması önerilir; tanı ve tedavi gerektiren bulgularda ilk adım hekimdir:',
        },
        {
          type: 'list',
          items: [
            'İyileşmeyen yara, çatlak ya da deride açılma',
            'Kızarıklık, şişlik, ısı artışı, akıntı veya kötü koku',
            'Tırnakta renk değişikliği, kalınlaşma ya da ufalanma',
            'Tekrarlayan batık tırnak şikâyeti',
            'Dinlenmekle geçmeyen ayak ağrısı',
            'Uyuşma, karıncalanma ya da his kaybı',
            'Ayak şeklinde veya yürüyüşte belirgin değişiklik',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Ayaklarımı her gün nemlendirmem gerekir mi?',
      a: 'Deri yapısına göre değişmekle birlikte, günlük nemlendirme çoğu kişi için uygun bir alışkanlıktır. Kuruluk eğilimi olanlarda düzenlilik daha da önemlidir. Parmak aralarının nemlendirilmemesi genel bir kuraldır.',
    },
    {
      q: 'Ayak banyosu faydalı mı?',
      a: 'Kısa süreli ılık ayak banyoları rahatlatıcı olabilir. Ancak uzun süreli ve sıcak banyolar deriyi kurutur. His kaybı olan kişilerde su sıcaklığının hissedilememesi nedeniyle yanık riski vardır.',
    },
    {
      q: 'Tırnaklarımı ne sıklıkla kesmeliyim?',
      a: 'Tırnak uzama hızı kişiye göre değişir. Genel olarak, tırnak parmak ucunu geçmeye başladığında kesmek uygundur. Düzenli aralıklarla kontrol etmek, çok uzayıp kırılmasını ya da çok kısa kesilmesini önler.',
    },
    {
      q: 'Ayağım çok terliyor, ne yapabilirim?',
      a: 'Nem tutmayan çoraplar, günlük çorap değişimi, ayakkabıların dönüşümlü kullanımı ve iyi kurulama temel önlemlerdir. Terlemenin günlük yaşamı etkileyecek düzeyde olduğu durumlarda hekime başvurulması uygun olur.',
    },
    {
      q: 'Çocuklarda ayak bakımına nasıl yaklaşmalı?',
      a: 'Çocuklarda ayak hızlı büyür; ayakkabı numarasının düzenli kontrol edilmesi önemlidir. Tırnakların düz kesilmesi, ayakların kurulanması ve ortak alanlarda terlik kullanımı temel alışkanlıklardır. Yürüyüşte ya da ayak şeklinde fark edilen bir değişiklikte hekime danışılmalıdır.',
    },
  ],
  related: ['medikal-ayak-bakimi', 'topuk-catlaklari', 'diyabetik-ayak'],
};
