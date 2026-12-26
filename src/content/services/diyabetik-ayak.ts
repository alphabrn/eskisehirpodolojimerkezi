import type { Service } from '../types';

export const diyabetikAyak: Service = {
  slug: 'diyabetik-ayak',
  title: 'Diyabetik Ayak Bakımı',
  heading: 'Diyabetik ayak bakımı',
  metaTitle: 'Diyabetik Ayak Bakımı – Eskişehir Podolog',
  metaDescription:
    'Eskişehir’de diyabetik ayak bakımı: düzenli kontrolün önemi, günlük bakım alışkanlıkları, dikkat edilmesi gerekenler ve hekim takibinin rolü.',
  summary:
    'Diyabetle yaşayan bireylerde ayakların düzenli izlenmesi, dikkatli tırnak ve sertleşmiş doku bakımı ile günlük bakım bilgilendirmesi.',
  lead:
    'Diyabetle yaşayan kişilerde ayak sağlığı, günlük bakımın en çok karşılığını veren alanlarından biridir. Burada asıl olan, erken fark etmek.',
  image: 'diabetesCare',
  imageAlt: 'Bir kişi oturduğu yerde ayağını dikkatle kontrol ediyor.',
  sections: [
    {
      id: 'nedir',
      title: 'Diyabet ve ayak sağlığı',
      blocks: [
        {
          type: 'p',
          text: 'Diyabet, zaman içinde ayaklardaki sinir iletimini ve dolaşımı etkileyebilen bir durumdur. Sinir iletimi etkilendiğinde ayaktaki his azalabilir; bu da küçük bir sürtünmenin, basıncın ya da yaranın fark edilmemesine yol açabilir. Dolaşımın etkilendiği durumlarda ise dokunun beslenmesi ve iyileşme süreci farklılaşabilir.',
        },
        {
          type: 'p',
          text: 'Bu iki etkenin bir araya gelmesi, normalde küçük sayılabilecek bir sorunun daha dikkat gerektirir hâle gelmesine neden olur. Dar bir ayakkabının yaptığı baskı, yanlış kesilmiş bir tırnak kenarı ya da farkına varılmadan büyüyen bir nasır, his kaybı olan bir ayakta uzun süre sessiz kalabilir.',
        },
        {
          type: 'p',
          text: 'Bu nedenle diyabetle yaşayan bireylerde ayakların düzenli olarak kontrol edilmesi önerilir. Burada amaç, bir sorunu geç fark etmek yerine, henüz küçükken görmektir. Günlük kontrol alışkanlığı, bu yaklaşımın en önemli parçasıdır.',
        },
        {
          type: 'note',
          title: 'Temel ilke',
          text: 'Diyabetik ayak bakımı, hekim takibinin yerine geçmez. Podolojik bakım; tırnak ve sertleşmiş doku bakımının dikkatli biçimde yapılması, risk oluşturabilecek noktaların fark edilmesi ve günlük bakım konusunda bilgilendirme ile sınırlıdır. Her türlü yara, renk değişikliği ya da his kaybı gecikmeden hekime başvurmayı gerektirir.',
          variant: 'warn',
        },
      ],
    },
    {
      id: 'belirtiler',
      title: 'Nelere dikkat edilmeli?',
      blocks: [
        {
          type: 'p',
          text: 'Günlük kontrol sırasında aşağıdaki bulgular dikkatle aranmalıdır. Bunlardan herhangi biri fark edildiğinde hekime başvurulmalıdır:',
        },
        {
          type: 'list',
          items: [
            'Ayakta herhangi bir yara, çatlak, kesik ya da su toplaması',
            'Kızarıklık, şişlik, ısı artışı; özellikle tek taraflı olanlar',
            'Renk değişikliği: koyulaşma, morarma ya da belirgin solukluk',
            'Uyuşma, karıncalanma, yanma hissi veya hissin azalması',
            'Ayakta ani başlayan ağrı ya da aksine, beklenen ağrının hiç hissedilmemesi',
            'Tırnak çevresinde akıntı, kötü koku',
            'Deride aşırı kuruluk, soyulma ya da parmak aralarında nemlenme',
            'Ayağın şeklinde veya basma biçiminde değişiklik',
          ],
        },
      ],
    },
    {
      id: 'nedenleri',
      title: 'Riski artırabilen etkenler',
      blocks: [
        {
          type: 'list',
          items: [
            'Sinir iletimindeki değişikliklere bağlı his azalması',
            'Dolaşımın etkilenmesi ve doku beslenmesindeki farklılıklar',
            'Ayak derisinde kuruluk ve çatlama eğilimi',
            'Basınç noktalarında oluşan ve fark edilmeyen nasırlar',
            'Ayağa uymayan ayakkabılar, kalın dikişli ya da sıkan çoraplar',
            'Tırnakların uygun olmayan biçimde kesilmesi',
            'Ayağı görmeyi veya ona ulaşmayı zorlaştıran durumlar (görme azlığı, hareket kısıtlılığı)',
            'Uzun süredir devam eden ve kan şekeri düzeyi değişken seyreden bir diyabet öyküsü',
          ],
        },
      ],
    },
    {
      id: 'uygulamalar',
      title: 'Podolojik uygulamalar',
      blocks: [
        {
          type: 'p',
          text: 'Diyabetle yaşayan bireylerde podolojik bakım, her zamankinden daha temkinli bir yaklaşımla yürütülür. Uygulama öncesinde ayağın genel durumu, his düzeyi, deri bütünlüğü ve dolaşımla ilgili gözlemlenebilir bulgular değerlendirilir. Hekim takibinin sürüp sürmediği sorulur.',
        },
        {
          type: 'list',
          items: [
            'Ayakların ve tırnakların düzenli aralıklarla, ayrıntılı biçimde gözden geçirilmesi',
            'Tırnak bakımının yaralanma riskini en aza indirecek şekilde yapılması',
            'Basınç noktalarındaki sertleşmiş dokunun kontrollü biçimde değerlendirilmesi',
            'Deri bütünlüğünü bozabilecek uygulamalardan kaçınılması',
            'Günlük ayak kontrolü, yıkama, kurulama ve nemlendirme konusunda bilgilendirme',
            'Ayakkabı ve çorap seçimine yönelik ayrıntılı öneriler',
            'Risk oluşturabilecek bir bulgu fark edildiğinde işlem yapılmadan hekime yönlendirme',
          ],
        },
        {
          type: 'p',
          text: 'Bu bakım, diyabetin kendisine yönelik bir tedavi değildir ve hekim tarafından yürütülen takibin bir parçası olarak düşünülmelidir.',
        },
        {
          type: 'image',
          image: 'consultation',
          alt: 'Bir sağlık çalışanı, karşısındaki kişiyle konuşurken not alıyor.',
          caption: 'Bakım öncesinde ayrıntılı bir değerlendirme yapılır.',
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
            'Diyabet tanınızın süresini, kullandığınız ilaçları ve varsa hekim takibinizi mutlaka paylaşın.',
            'Ayağınızda fark ettiğiniz her değişikliği, küçük görünse bile belirtin.',
            'Ayağınızı sıcak suda uzun süre bekletmeyin; sıcaklığı hissedemediğiniz durumlarda yanık riski vardır.',
            'Tırnak ve nasır için evde kesici aletle girişimde bulunmayın.',
            'Günlük kullandığınız ayakkabıyı getirmeniz, basınç noktalarının değerlendirilmesini kolaylaştırır.',
          ],
        },
        { type: 'h3', text: 'Uygulamadan sonra' },
        {
          type: 'list',
          items: [
            'Ayağınızı o gün ve sonraki günlerde dikkatle kontrol edin; kızarıklık veya hassasiyet olup olmadığına bakın.',
            'Önerilen nemlendirme düzenine uyun; parmak aralarını nemli bırakmayın.',
            'Yeni bir ayakkabıyı kısa süreli kullanarak denemeye başlayın.',
            'Önerilen kontrol aralığını aksatmayın.',
            'Herhangi bir yara, akıntı ya da renk değişikliğinde gecikmeden hekime başvurun.',
          ],
        },
      ],
    },
    {
      id: 'evde',
      title: 'Evde günlük bakım',
      blocks: [
        {
          type: 'p',
          text: 'Günlük bakım, diyabetle yaşayan bireylerde ayak sağlığının temelidir. Aşağıdakiler genel olarak önerilen alışkanlıklardır:',
        },
        {
          type: 'ol',
          items: [
            'Her gün ayaklarınızı kontrol edin. Tabanı ve parmak aralarını görmek için ayna kullanabilir ya da bir yakınınızdan yardım isteyebilirsiniz.',
            'Ayaklarınızı ılık suyla yıkayın. Suyun sıcaklığını elinizle ya da bir termometreyle kontrol edin.',
            'Yıkadıktan sonra, özellikle parmak aralarını nazikçe kurulayın.',
            'Ayağın üst ve alt yüzeyini nemlendirin; parmak aralarına krem uygulamayın.',
            'Tırnakları düz kesin, köşeleri oymayın ve çok kısaltmayın.',
            'Çoraplarınızı her gün değiştirin; dikişsiz ya da ince dikişli, sıkmayan modeller tercih edin.',
            'Ayakkabınızı giymeden önce içini elinizle kontrol edin.',
            'Çıplak ayakla yürümekten kaçının; ev içinde de uygun bir terlik kullanın.',
            'Ayağınızı sobaya, radyatöre ya da sıcak su torbasına yaklaştırmayın.',
            'Nasır bantları, asitli ürünler ve keskin aletler kullanmayın.',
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
          text: 'Aşağıdaki durumlarda gecikmeden hekime başvurulmalıdır. Bu bulgular beklemeyi gerektirmez:',
        },
        {
          type: 'list',
          items: [
            'Ayakta yara, çatlak, su toplaması ya da deride açılma',
            'Kızarıklık, şişlik, ısı artışı, akıntı veya kötü koku',
            'Ayakta renk değişikliği: koyulaşma, morarma, solukluk',
            'Uyuşma, karıncalanma, yanma hissi veya his kaybı',
            'İyileşmeyen ya da büyüyen herhangi bir ayak yarası',
            'Ayakta ani başlayan ağrı veya soğukluk hissi',
            'Tırnak çevresinde iltihap düşündüren bulgular',
          ],
        },
        {
          type: 'note',
          title: 'Hatırlatma',
          text: 'Diyabetle yaşayan bireylerde ayaktaki küçük bir sorun, kısa sürede dikkat gerektirir hâle gelebilir. Emin olamadığınız her durumda hekiminize danışmanız en doğru yaklaşımdır.',
          variant: 'warn',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Diyabetli bireyler ayak bakımını evde yapabilir mi?',
      a: 'Günlük kontrol, yıkama, kurulama ve nemlendirme evde sürdürülmesi gereken alışkanlıklardır. Ancak tırnak ve sertleşmiş doku bakımında kesici aletlerle yapılan girişimler yaralanma riski taşıdığından, bu işlemlerin bir sağlık profesyoneli tarafından yapılması önerilir.',
    },
    {
      q: 'Ayaklarımı ne sıklıkla kontrol etmeliyim?',
      a: 'Ayakların her gün kontrol edilmesi genel olarak önerilir. Podolojik bakımın sıklığı ise kişiye göre değişir; tırnak uzama hızı, deri durumu ve hekiminizin değerlendirmesi belirleyicidir.',
    },
    {
      q: 'Nasıl ayakkabı ve çorap seçmeliyim?',
      a: 'Ayağı sıkmayan, uygun numarada, iç yüzeyi pürüzsüz ayakkabılar ve dikişsiz ya da ince dikişli, sıkmayan çoraplar tercih edilir. Yeni ayakkabılar kısa süreli kullanımla denenerek giyilmeye başlanır; her giyişten önce ayakkabının içi kontrol edilir.',
    },
    {
      q: 'Ayağımda his kaybı var; bakım yaptırabilir miyim?',
      a: 'His kaybı önemli bir bulgudur ve öncelikle hekim değerlendirmesi gerektirir. Hekim takibiniz sürüyorsa podolojik bakım, bu takiple uyumlu ve temkinli bir biçimde planlanır.',
    },
    {
      q: 'Sıcak su ile ayak banyosu yapabilir miyim?',
      a: 'His azalmasının olduğu durumlarda suyun sıcaklığı doğru algılanamayabilir ve yanık riski oluşur. Uzun süreli sıcak su banyoları ayrıca deriyi kurutur. Bu konuda hekiminizin önerisine uymanız uygun olur.',
    },
    {
      q: 'Nasır bandı kullanabilir miyim?',
      a: 'Asitli nasır ürünleri sağlıklı deriyi de etkileyebildiğinden, diyabetle yaşayan bireylerde kullanılması önerilmez. Nasır ve sertleşmiş doku için bir sağlık profesyoneline başvurulması uygundur.',
    },
  ],
  related: ['nasir', 'medikal-ayak-bakimi', 'ayak-bakimi-onerileri'],
};
