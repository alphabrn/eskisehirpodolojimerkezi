import type { Article } from '../types';

export const ayakTerlemesi: Article = {
  slug: 'ayak-terlemesi',
  title: 'Ayak terlemesi ve nem yönetimi',
  metaTitle: 'Ayak Terlemesi ve Nem Yönetimi – Eskişehir Podolog Rehberi',
  metaDescription:
    'Ayaklar neden terler, nem neden önemlidir ve günlük yaşamda nasıl yönetilir? Çorap, ayakkabı ve kurulama alışkanlıkları üzerine bilgilendirme rehberi.',
  summary:
    'Terleme tek başına bir sorun değil. Önemli olan, nemin ayakta ne kadar kaldığı ve deriyi nasıl etkilediği.',
  lead:
    'Ayak derisi gün boyu kapalı bir ortamda kalır. Nem burada biriktiğinde deri yumuşar, direnci azalır ve pek çok şikâyet için uygun bir zemin oluşur.',
  kicker: 'Hijyen',
  image: 'running',
  imageAlt: 'Koşu sırasında, spor ayakkabı giymiş ayakların hareket hâlinde yakın plan görüntüsü.',
  sections: [
    {
      id: 'neden',
      title: 'Ayaklar neden terler?',
      blocks: [
        {
          type: 'p',
          text: 'Ayak tabanı, vücudun ter bezi yoğunluğunun en yüksek olduğu bölgelerden biridir. Terleme burada olağan ve işlevsel bir süreçtir: vücut ısısının düzenlenmesine katkı sağlar ve derinin esnekliğini korur. Yani terlemenin kendisi bir sorun değildir.',
        },
        {
          type: 'p',
          text: 'Sorun, terin ayakta kaldığı sürede başlar. Kapalı ayakkabı, nem tutan çorap ve havalanmayan bir ortam birleştiğinde, nem buharlaşmak yerine deride birikir. Uzun süre nemli kalan deri yumuşar, dış katmanı incelir ve sürtünmeye karşı direncini kaybeder.',
        },
        {
          type: 'p',
          text: 'Terleme miktarı kişiden kişiye değişir. Mevsim, aktivite düzeyi, ayakkabı türü, bazı ilaçlar ve genel sağlık durumu bu miktarı etkileyebilir. Günlük yaşamı belirgin biçimde etkileyen, sosyal zorlanmaya yol açan düzeyde bir terleme söz konusuysa bunun değerlendirilmesi hekimin alanına girer.',
        },
      ],
    },
    {
      id: 'gunluk',
      title: 'Günlük nem yönetimi',
      blocks: [
        {
          type: 'p',
          text: 'Nem yönetiminin temeli karmaşık ürünler değil, birkaç adımın düzenli hâle getirilmesidir. En çok fark yaratan adım, çoğu zaman en basit olanıdır: kurulama.',
        },
        {
          type: 'ol',
          items: [
            'Ayaklarınızı her gün ılık suyla yıkayın. Çok sıcak su ve uzun süreli ayak banyoları deriyi kurutur.',
            'Yıkadıktan sonra ayakları mutlaka kurulayın. Parmak aralarını ayrı ayrı, bastırarak kurulayın.',
            'Kurulamayı ovuşturarak değil, havluyla bastırarak yapın; ovuşturmak inceleyen deriyi tahriş edebilir.',
            'Ayağın üst ve alt yüzeyini nemlendirin, ancak parmak aralarına krem uygulamayın.',
            'Gün içinde terleme fazlaysa çorabınızı değiştirin; yanınızda yedek bir çift bulundurmak pratik bir çözümdür.',
            'Akşam ayakkabılarınızı çıkarıp havalanmaları için açık bir yere bırakın.',
          ],
        },
        {
          type: 'p',
          text: 'Bu adımların etkisi tek bir günde değil, düzenli tekrarla ortaya çıkar. Nem yönetimi bir kerelik bir düzeltme değil, günlük rutinin küçük bir parçasıdır; bu nedenle sürdürülebilir olması, kusursuz olmasından daha önemlidir.',
        },
        {
          type: 'note',
          title: 'Parmak araları',
          text: 'Parmak aralarının kurulanması, günlük ayak bakımının en sık atlanan adımıdır. Bu bölgede kalan nem, derinin yumuşamasına ve beyazımsı bir görünüm almasına yol açabilir. Nemlendirici ürünlerin de bu bölgeye uygulanmaması genel bir kuraldır.',
        },
      ],
    },
    {
      id: 'corap-ayakkabi',
      title: 'Çorap ve ayakkabı seçimi',
      blocks: [
        { type: 'h3', text: 'Çorap' },
        {
          type: 'list',
          items: [
            'Nem tutmayan, nemi yüzeye taşıyan malzemelerden üretilmiş çoraplar tercih edilir.',
            'Çorapları her gün değiştirin; terleme fazlaysa gün içinde de değiştirin.',
            'Dikişleri parmak uçlarını rahatsız etmeyen modelleri seçin.',
            'Ayağı sıkan, dolaşımı kısıtlayan lastikli çoraplardan kaçının.',
            'Çorapsız ayakkabı kullanmak, nemin doğrudan ayakkabı içinde birikmesine yol açar.',
          ],
        },
        { type: 'h3', text: 'Ayakkabı' },
        {
          type: 'list',
          items: [
            'Hava alabilen malzemeden üretilmiş ayakkabılar, nemin birikmesini azaltır.',
            'Aynı ayakkabıyı her gün giymek yerine dönüşümlü kullanın; bir ayakkabının tamamen kuruması zaman alır.',
            'Çıkarılabilir iç tabanlık, ayakkabının havalanmasını kolaylaştırır.',
            'Ayakkabıları kapalı ve havasız bir dolapta nemli hâlde bırakmayın.',
            'Spor sonrası ayakkabıyı çantada kapalı tutmak yerine açık bırakmak daha uygundur.',
          ],
        },
        {
          type: 'p',
          text: 'Spor yapanlarda nem yönetimi ayrı bir başlıktır. Antrenman süresince biriken nem, sonrasında ayakkabıda kalır. Aktivite bitiminde ayakların yıkanması ve iyice kurulanması, ayakkabının ise havalandırılması genel olarak önerilen bir alışkanlıktır.',
        },
      ],
    },
    {
      id: 'sonuclar',
      title: 'Nemin yol açabileceği durumlar',
      blocks: [
        {
          type: 'p',
          text: 'Uzun süre nemli kalan ayakta aşağıdaki durumlar daha sık görülebilir. Bunların hiçbiri bu sayfadan yola çıkarak kendi kendine tanımlanamaz; değerlendirme hekime aittir:',
        },
        {
          type: 'list',
          items: [
            'Parmak aralarında beyazımsı, yumuşamış görünüm ve kaşıntı',
            'Deride pullanma, kızarıklık ya da çatlama',
            'Koku oluşumu',
            'Tırnakta renk ve yapı değişiklikleri',
            'Sürtünmeye bağlı su toplaması',
            'Tırnak kenarındaki derinin yumuşayarak basınca daha duyarlı hâle gelmesi',
          ],
        },
        {
          type: 'p',
          text: 'Bu bulguların bir kısmı deri ya da tırnak kaynaklı durumların belirtisi olabilir. Benzer görünümlere yol açan birden fazla neden bulunduğu için, ayrımın yapılması hekim değerlendirmesini ve gerektiğinde laboratuvar incelemesini gerektirir.',
        },
      ],
    },
    {
      id: 'hekim',
      title: 'Ne zaman hekime başvurmalı?',
      blocks: [
        {
          type: 'p',
          text: 'Aşağıdaki durumlarda hekime başvurulması önerilir:',
        },
        {
          type: 'list',
          items: [
            'Günlük yaşamı etkileyecek düzeyde, alınan önlemlere rağmen sürekli olan aşırı terleme',
            'Parmak aralarında geçmeyen kaşıntı, pullanma, kızarıklık ya da deride açılma',
            'Tırnakta renk değişikliği, kalınlaşma veya ufalanma',
            'Kötü kokunun alınan hijyen önlemlerine rağmen sürmesi',
            'Deride yara, akıntı ya da iltihap düşündüren bulgular',
            'Diyabet, dolaşım bozukluğu veya bağışıklık sistemini etkileyen bir durumun bulunması',
            'Terlemenin vücudun başka bölgelerinde de ani ve belirgin biçimde artması',
          ],
        },
        {
          type: 'p',
          text: 'Podolojik bakım bu süreçte tanı ya da tedavi yerine geçmez; tırnak ve deri bakımı ile günlük hijyen alışkanlıkları konusunda bilgilendirme ile sınırlıdır. Hekim tarafından başlanmış bir tedavi varsa bakım, bu süreçle uyumlu biçimde planlanır.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Ayak terlemesi bir hastalık mıdır?',
      a: 'Terleme olağan bir vücut işlevidir. Ancak günlük yaşamı etkileyecek düzeyde, alınan önlemlere rağmen süren aşırı terleme söz konusuysa bunun değerlendirilmesi hekimin alanına girer.',
    },
    {
      q: 'Pudra veya sprey kullanmalı mıyım?',
      a: 'Bazı ürünler nemin yönetilmesine yardımcı olabilir; ancak içerikleri ve kullanım biçimleri kişiye göre uygunluk gösterir. Özellikle deride çatlak, kaşıntı ya da açılma varsa ürün kullanmadan önce bir sağlık profesyoneline danışmanız önerilir.',
    },
    {
      q: 'Koku neden oluşur?',
      a: 'Koku, terin kendisinden çok nemli ortamda gelişen süreçlerle ilişkilidir. Ter başlangıçta kokusuzdur; koku, nemin deride ve ayakkabı içinde uzun süre kalmasıyla ortaya çıkar. Günlük yıkama, iyi kurulama, çorap değişimi ve ayakkabının havalanması genellikle ilk ele alınan başlıklardır. Alınan önlemlere rağmen süren kokuda değerlendirme önerilir.',
    },
    {
      q: 'Ne kadar sürede düzelir?',
      a: 'Bu alışkanlıklara bağlı bir süreçtir ve kişiden kişiye değişir. Nem yönetimi tek seferlik bir düzeltme değil, sürdürülen bir rutindir; bu nedenle belirli bir süre vermek mümkün değildir.',
    },
  ],
};
