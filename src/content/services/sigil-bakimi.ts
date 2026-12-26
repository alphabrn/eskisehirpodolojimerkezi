import type { Service } from '../types';

export const sigilBakimi: Service = {
  slug: 'sigil-bakimi',
  title: 'Siğil Bakımı',
  heading: 'Ayak siğili: değerlendirme ve yönlendirme',
  metaTitle: 'Ayak Siğili – Değerlendirme ve Yönlendirme | Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de ayak siğili ile nasır arasındaki fark, neden dermatoloji uzmanına başvurulması gerektiği ve günlük korunma önerileri hakkında bilgilendirme.',
  summary:
    'Ayak tabanındaki siğillerin nasırdan ayrılması, dermatoloji uzmanına yönlendirme ve çevresel bakım konusunda bilgilendirme.',
  lead:
    'Ayak tabanındaki bir oluşum nasır gibi görünebilir ama olmayabilir. Bu ayrımın yapılması, doğru adımın atılması için ilk koşuldur.',
  image: 'consultation',
  imageAlt: 'Bir sağlık çalışanı, karşısındaki kişiye bilgi verirken not alıyor.',
  sections: [
    {
      id: 'nedir',
      title: 'Ayak siğili nedir?',
      blocks: [
        {
          type: 'p',
          text: 'Siğil, deride virüs kaynaklı olarak gelişen bir oluşumdur. Ayak tabanında görüldüğünde, her adımda üzerine binen yük nedeniyle dışarı doğru değil içe doğru büyüme eğilimi gösterir. Bu da görünüm olarak nasırla karışmasına yol açar.',
        },
        {
          type: 'p',
          text: 'Nasır ile siğil arasındaki temel fark kaynaklarındadır: nasır basınca verilen bir deri tepkisiyken, siğil viral bir oluşumdur. Bu nedenle ikisinin ele alınış biçimi de birbirinden ayrılır. Nasırda basıncın yönetilmesi öne çıkarken, siğilde tanı ve tedavi kararı hekime aittir.',
        },
        {
          type: 'p',
          text: 'Podolojinin bu konudaki rolü sınırlıdır ve nettir: oluşumun siğil olabileceğini düşündüren bulgular görüldüğünde, girişimde bulunmadan dermatoloji uzmanına yönlendirme yapılır. Siğile yönelik tanı koyma ya da tedavi uygulama podolojinin alanı değildir.',
        },
        {
          type: 'note',
          title: 'Önemli',
          text: 'Ayak tabanındaki bir oluşumun siğil olup olmadığına yalnızca hekim karar verebilir. Bu sayfadaki bilgiler tanı koymak için kullanılamaz ve hekim değerlendirmesinin yerine geçmez.',
          variant: 'warn',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Nasırdan ayıran bulgular',
      blocks: [
        {
          type: 'p',
          text: 'Aşağıdaki bulgular, oluşumun nasırdan farklı olabileceğini düşündürür. Hiçbiri tek başına tanı anlamına gelmez:',
        },
        {
          type: 'list',
          items: [
            'Yüzeyde noktasal koyu renkli izler ya da küçük siyah benekler',
            'Yanlardan sıkıştırıldığında artan ağrı; nasırda ise genellikle üzerine doğrudan bastırmak daha rahatsız edicidir',
            'Deri çizgilerinin oluşumun üzerinden geçmek yerine kesintiye uğraması',
            'Birden fazla odak hâlinde, kümelenmiş görünüm',
            'Zaman içinde sayıca artma ya da yayılma eğilimi',
            'Basınç binmeyen bölgelerde de ortaya çıkabilmesi',
          ],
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
            'Havuz, duş, soyunma odası, spor salonu gibi ortak kullanım alanlarında çıplak ayakla dolaşmak',
            'Ayakların uzun süre nemli kalması',
            'Deride çatlak, sıyrık ya da bütünlüğün bozulduğu bölgeler bulunması',
            'Havlu, terlik gibi kişisel eşyaların ortak kullanılması',
            'Bağışıklık sistemini etkileyen durumlar',
            'Çocukluk ve genç erişkinlik dönemi',
          ],
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojinin bu süreçteki yeri',
      blocks: [
        {
          type: 'p',
          text: 'Değerlendirme sırasında siğil düşündüren bulgular görülürse izlenen yol şöyledir:',
        },
        {
          type: 'ol',
          items: [
            'Oluşuma yönelik herhangi bir kesme, kazıma ya da aşındırma girişiminde bulunulmaz.',
            'Bulgular kişiye anlaşılır biçimde aktarılır ve dermatoloji uzmanına başvurması önerilir.',
            'Bulaş riskini azaltmaya yönelik günlük önlemler hakkında bilgilendirme yapılır.',
            'Hekim tarafından bir tedavi başlanmışsa, ayağın geri kalanına yönelik bakım bu süreçle uyumlu biçimde ve gerekli hijyen önlemleriyle planlanır.',
            'Kullanılan malzemeler tek kullanımlık olacak ya da sterilizasyon sürecinden geçirilecek şekilde düzenlenir.',
          ],
        },
        {
          type: 'p',
          text: 'Bu yaklaşımın nedeni yalnızca yetki sınırları değil, aynı zamanda güvenliktir: siğil düşündüren bir oluşuma yapılan kontrolsüz girişim, yayılma ve deri bütünlüğünün bozulması riskini artırabilir.',
        },
      ],
    },
    {
      id: 'evde',
      title: 'Evde korunma önerileri',
      blocks: [
        {
          type: 'list',
          items: [
            'Ortak kullanım alanlarında kendi terliğinizi kullanın; çıplak ayakla dolaşmayın.',
            'Havlu, çorap, terlik ve tırnak bakım malzemelerini kimseyle paylaşmayın.',
            'Ayaklarınızı yıkadıktan sonra, özellikle parmak aralarını iyice kurulayın.',
            'Deride çatlak ya da sıyrık varsa ortak alanlarda daha dikkatli olun.',
            'Oluşuma dokunduktan sonra ellerinizi yıkayın.',
            'Evde kesici aletle, asitli ürünlerle ya da ısı uygulayarak girişimde bulunmayın.',
            'Ev içinde birden fazla kişide benzer oluşum varsa bunu hekiminize belirtin.',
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
          text: 'Ayak tabanında siğil düşündüren bir oluşum fark edildiğinde ilk adım dermatoloji uzmanına başvurmaktır. Aşağıdaki durumlarda gecikilmemelidir:',
        },
        {
          type: 'list',
          items: [
            'Oluşumun sayıca artması ya da yayılması',
            'Ağrının artması, yürümeyi zorlaştırması',
            'Kanama, akıntı veya çevresinde kızarıklık',
            'Diyabet, dolaşım bozukluğu veya bağışıklık sistemini etkileyen bir durumun bulunması',
            'Daha önce tedavi görmüş ve yeniden ortaya çıkmış oluşumlar',
            'Renginde, biçiminde ya da boyutunda hızlı değişiklik olması',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Siğil mi, nasır mı olduğunu kendim anlayabilir miyim?',
      a: 'Güvenilir biçimde ayırt etmek zordur; görünümleri birbirine benzeyebilir. Bazı bulgular yön gösterici olsa da ayrımın yapılması hekim değerlendirmesini gerektirir.',
    },
    {
      q: 'Podolog siğili alabilir mi?',
      a: 'Hayır. Siğile yönelik tanı ve tedavi dermatoloji uzmanlığının alanıdır. Podolojik değerlendirmede siğil düşündüren bulgular görüldüğünde girişimde bulunulmaz ve yönlendirme yapılır.',
    },
    {
      q: 'Eczaneden alınan ürünleri kullanabilir miyim?',
      a: 'Bu ürünlerin bir kısmı asit içerir ve çevresindeki sağlıklı deriyi de etkileyebilir. Oluşumun ne olduğu belirlenmeden kullanılması uygun değildir. Diyabet veya dolaşım sorunu olan kişilerde ayrıca risk taşır.',
    },
    {
      q: 'Bulaşıcı mı?',
      a: 'Siğiller virüs kaynaklıdır ve nemli ortamlarda, ortak kullanılan eşyalar yoluyla taşınabilir. Bu nedenle kişisel eşyaların paylaşılmaması ve ortak alanlarda terlik kullanılması önerilir.',
    },
    {
      q: 'Tedavi sürerken ayak bakımı yaptırabilir miyim?',
      a: 'Hekiminiz uygun gördüğünde, ayağın geri kalanına yönelik bakım gerekli hijyen önlemleriyle planlanabilir. Bu konuda hekiminizin görüşünü almanız uygun olur.',
    },
  ],
  related: ['nasir', 'ayak-bakimi-onerileri', 'medikal-ayak-bakimi'],
};
