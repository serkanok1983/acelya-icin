window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ayrik-olasilik-dagilimlari"] = {
  slug: "ayrik-olasilik-dagilimlari",
  title: "Ayrık Olasılık: Binom, Poisson ve Geometrik",
  field: "Matematik",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Sabit p ile n denemede kaç başarı (binom); birim sürede ortalama λ olay (Poisson); ilk başarıya kadar bekleme (geometrik). Üç model aynı sayfada formül, grafik ve sayım karşılaştırmasıyla yan yana.",
  hook:
    "Adil bir parayı on kez attığında tam yedi kez yazı gelmesi mi, en az yedi kez yazı gelmesi mi daha olası? İlk soruda yalnız yedi yazılı dizileri sayarsın. İkincide sekiz, dokuz ve on yazılı dizileri de hesaba katarsın. Aradaki farkı grafikte hangi çubuklar gösterir?",
  predict: "Sarı noktaları tam iki tane olan kaç şerit aynı sütuna gelir?",
  transfer: {
    prompt: "Bir kutudan her çekilişte mavi taş gelme olasılığı dörtte bir. Taşı geri koyup kutuyu karıştırıyorsun. Altı kez başka renk çektikten sonra sıradaki mavinin şansı artar mı?",
    answer: "Çekilişler bağımsızsa bir sonraki taşın mavi gelme olasılığı yine dörtte birdir. İlk maviye kadar geçen süreyi sayarken önceki altı çekiliş toplam bekleyişe eklenir. Bundan sonra ne kadar bekleyeceğinin dağılımı ise baştakiyle aynıdır."
  },
  bigIdea:
    "Bağımsız denemelerde sabit başarı olasılığı <var>p</var> varsa başarı sayısı <strong>binom</strong> dağılımına uyar; <var>n</var> büyük ve <var>p</var> küçükken aynı ortalama <strong>Poisson</strong> sınırına gelir; ilk başarıya kadar bekleme ise <strong>geometrik</strong> dağılımdır ve belleksizdir.",
  story: [
    "Oyunda adil bir zarı 12 kez atıp hep altı gelme olasılığını hesaplamak istediğini düşün. Her atış bağımsız ve olasılık 1/6 ise 12 altı tek bir sonuç yolu: (1/6)¹². Ama tam altı kez altı gelme olasılığı çok daha büyüktür, çünkü altıların hangi atışlara düştüğünü saymak gerekir. Pascal üçgenindeki katsayılar bu saymayı yapar; 18. yüzyılın başında Jakob Bernoulli <em>Ars Conjectandi</em> (1713) kitabında n denemede k başarının olasılığını genel formülle yazdı. Fransız matematikçi Abraham de Moivre büyük n'de bu dağılımın çan eğrisine yaklaştığını göstermişti; Bernoulli'nin mirası, bugünkü binom dağılımının çekirdeğidir.",
    "19. yüzyılın ilk yarısında Simeon-Denis Poisson, adına bağlanan sürekli zamanlı sayım modelini hukuk ve sigortadaki nadir olaylara uyguladı; 1837'de yayımladığı <em>Recherches sur la probabilité des jugements</em> eserinde dağılımın formülünü verdi. Poisson aslında binomun bir sınırıdır: n deneme, p = λ/n ve n → ∞ iken olay sayısı λ ortalamalı Poisson'a yaklaşır. Sayfadaki çift çubuk grafiği bu sınırı öğretim amaçlı B(100, λ/100) ile gösterir; λ = 3, k = 3 için kuram 0,2240 (%22,40), binom sınırı 0,2275 (%22,75), fark −0,0034'tür.",
    "İlk başarıya kadar beklemeyi modelleyen geometrik dağılım, günümüzde Monte Carlo yöntemlerinin ve kartoplama çalışmalarının dilindedir: bilgisayar bir sonuç üretirken «bir daha dene» döngüsünün uzunluğu geometrik dağılır (sabit başarı olasılığı ve bağımsız denemeler varsayıldığında). Dağılımın belleksizliği, «zaten beş kez başarısız oldum, şimdi şansım arttı mı?» sorusuna matematiksel cevabı verir: geçmiş, kalan beklemeyi değiştirmez; sayfa koşullu P(X > m + k′ | X > m) ile marjinal P(X > k′) değerlerini yan yana koyar ve farkı sayısal olarak sıfıra indirir.",
    "Üç dağılım da aynı olasılık kuramının ayrık köşesidir; sürekli dünyaya geçiş normal dağılım ve merkezi limit teoremiyle, güncelleme ve koşulluluk ise Bayes kurallarıyla bağlanır. Bu sayfa üç klasik modeli kuramsal değer, grafik ve (binomda) sayım atölyesiyle aynı çerçevede tutar; denemelerin bağımsız olduğu ve p ya da λ'nin sabit kaldığı varsayılır.",
  ],
  core: [
    {
      heading: "Binom: sayım ve olasılık",
      body:
        "<var>n</var> bağımsız denemede her birinde başarı olasılığı <var>p</var> sabitse başarı sayısı <var>X</var> binom dağılımına uyar. Bir yolun olasılığı <var>p</var>ᵏ(1 − <var>p</var>)ⁿ⁻ᵏ, tam <var>k</var> başarıya giden yol sayısı ise <var>C(n, k)</var>'dir; ikisinin çarpımı P(<var>X</var> = <var>k</var>) verir. Varsayılan ayarda (n = 10, p = 0,50, k = 7) kart <strong>P(X = k)</strong> için 0,1172 (%11,72) yazar; <strong>E[X] = np</strong> 5, <strong>Var(X) = np(1 − p)</strong> 2,5 çıkar. <strong>Birikmiş P(X ≤ k)</strong> 0,9453 (%94,53)'tür: yedi veya daha az başarı, adil parada yazıların büyük çoğunluğunu kapsar. Model, geri çekmeden örnekleme ve sabit <var>p</var> ister; öğrenci sınavında «geri çekilerek» soru çözülmezse başarılar birbirine bağımlı olabilir ve binom sadece yaklaşımdır.",
      formula: "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ  ·  E[X] = np,  Var(X) = np(1 − p)",
      formulaNote:
        "Grafikte n ≤ 40. Merkezi limit teoremi n büyükken binomu normal eğriyle yaklaşık hesaplamanın temelidir.",
    },
    {
      heading: "Kombinatorik köprü: C(n, k)",
      body:
        "Binom katsayısı, n denemeden hangi <var>k</var> atışın başarı sayılacağını seçmenin yol sayısıdır. Adil parada 10 atışta tam 7 yazı: C(10, 7) = 120 eşit sonuç, toplam 2¹⁰ = 1024 olasılık; kesin olasılık 120/1024 = 0,1171875'tir. Sayfa bunu 0,1172 olarak gösterir; atölye seçenekleri 0,12 / 0,02 / 0,50 civarına yönlendirir. 50 000 tekrarlı Monte Carlo sayımı (tohum 1) tam 7 yazıyı yaklaşık 0,1163 oranında görür. Kombinatorik sayma sayfası C(n, k)'yi Pascal üçgeni ve kural paketleriyle kurar; burada amaç sayımın binom formülünün payı olmasıdır.",
      formula: "C(n, k) = n!/(k!(n − k)!)  ·  adil para: P(7 yazı) = C(10, 7)/2¹⁰",
      formulaNote:
        "Atölye bağlantısı: <a href='#binom-yedi-atolyesi'>Adil madeni para: tam 7 yazı</a> bölümünde tahmin, tam kesir ve sayım birlikte açılır.",
    },
    {
      heading: "Poisson sınırı: λ ve nadir olay oranı",
      body:
        "Birim sürede (veya birim alanda) ortalama λ olay bekleniyorsa ve olaylar birbirinden bağımsız, oran sabitse olay sayısı Poisson dağılımına yaklaşır. k olayın olasılığı e<sup>−λ</sup> λᵏ/k!; ortalama ve varyans ikisi de λ'dir. Poisson, «nadir» demek değildir: λ = 3 saatte üç olay ortalaması demek, olasılık k = 3'te 0,2240 (%22,40)'dır. Binom karşılaştırması B(100, λ/100) ile yapılır; λ = 3, k = 3'te 0,2275 (%22,75) olur, fark kartta yazar. Limitte λ sabit tutulur ve n büyütülür. Sayfanın karşılaştırmasında n = 100 sabittir. λ’yı büyütmek bu limit işleminden farklıdır.",
      formula: "P(X = k) = e<sup>−λ</sup> λᵏ/k!  ·  lim<sub>n→∞</sub> B(n, λ/n, k) = Poisson(λ, k)",
      formulaNote:
        "Bağımsızlık ve sabit λ şarttır. Aşırı yoğun trafik veya ardışık arızalar modeli bozar.",
    },
    {
      heading: "Geometrik: ilk başarı ve belleksizlik",
      body:
        "Bu sayfada <var>X</var>, ilk başarının kaçıncı denemede geldiğidir: <var>k</var> = 1, 2, … Başarı olasılığı <var>p</var> ise P(<var>X</var> = <var>k</var>) = (1 − <var>p</var>)ᵏ⁻¹<var>p</var>; beklenen deneme sayısı E[<var>X</var>] = 1/<var>p</var>. Varsayılan p = 0,25, k = 4 için P(<var>X</var> = 4) = 0,1055 (%10,55), E[<var>X</var>] = 4,00'dür. Koşul «zaten m kez başarısız» (varsayılan m = 5) ve ek bekleme k′ = 3 için kart P(<var>X</var> > m + k′ | <var>X</var> > m) ile P(<var>X</var> > k′) değerlerini verir; fark satırı ≈ 0 yazar. Dikkat: bazı kitaplarda «başarısızlık sayısı» geometrik dağılımı tanımlanır; burada her zaman ilk başarı denemesi kullanılır.",
      formula: "P(X = k) = (1 − p)<sup>k−1</sup> p  ·  P(X > m + k′ | X > m) = P(X > k′)",
      formulaNote:
        "Belleksizlik yalnızca geometrik (sürekli dünyada üstel) bekleme sürelerine özgüdür; parayı «ısıttığına» inanmak bu modelle çelişir.",
    },
  ],
  lab: {
    intro:
      "Üç sekme aynı olasılık dilinde üç farklı soruya cevap verir. <strong>01 · Binom</strong>: <strong>Deneme sayısı n</strong>, <strong>Başarı olasılığı p</strong>, <strong>Başarı sayısı k</strong> kaydırıcıları, pmf çubuk grafiği (#binomChart) ve dört kuramsal kart; varsayılan n = 10, p = 0,50, k = 7. Altında <a href='#binom-yedi-atolyesi'>Adil madeni para: tam 7 yazı</a> atölyesi tahmin ve 50 000 sayımla tam kesiri karşılaştırır. <strong>02 · Poisson</strong>: <strong>Ortalama λ</strong> (kaydırıcı 30 → 3,0) ve <strong>Olay sayısı k</strong>; turkuaz Poisson çubukları, mor kesikli B(100, λ/100, k) çifti (#poissonChart). <strong>03 · Geometrik</strong>: <strong>Başarı olasılığı p</strong>, ilk başarı sırası <strong>k</strong>, koşul <strong>m</strong> ve belleksizlik <strong>k′</strong> (#geomChart). Her sekmede <strong>Başlangıç değerleri</strong> varsayılanları geri yükler. Aşağıdaki deneyler bu etiketleri ve okumaları kullanır.",
    experiments: [
      {
        title: "Yedi yazı: içgüdü ile kombinatorik",
        predict:
          "n = 10, p = 0,50, k = 7 iken P(X = k) kartı 0,1172 (%11,72) gösterir. Bu olasılık 0,02'ye mi, 0,12'ye mi, yoksa 0,50'ye mi daha yakındır? P(X ≤ k) birikimi tahminini nasıl etkiler?",
        do: "Binom sekmesinde varsayılanları oku; <strong>Başlangıç değerleri</strong> ile sıfırla. <a href='#binom-yedi-atolyesi'>Atölye</a>de bir seçenek ve gerekçe yazıp <strong>Tahminimi kaydet ve sayımı gör</strong>'e bas.",
        observe:
          "P(X = k) = 0,1172 (%11,72); E[X] = 5; P(X ≤ k) = 0,9453 (%94,53). Geri bildirim: P = 120/1024 ≈ 0,1172, 0,12'ye yakın. Monte Carlo 50 000 denemede oran kurama yakın (tohum 1'de 0,1163).",
        explain:
          "Yedi başarı ortadan uzaktır ama «neredeyse imkânsız» değildir: C(10, 7) = 120 yol vardır. 0,02 yalnızca çok daha uç k değerlerinin ölçeğidir. Birikimli %94,53, «en fazla yedi başarı»nın beklenenden büyük payı kapsadığını gösterir; pmf ile cdf'yi karıştırmamak gerekir.",
      },
      {
        title: "Poisson ile binom sınırı",
        predict:
          "λ = 3, k = 3 seçiliyken Poisson ve B(100, 0,03) çubukları üst üste biner mi? Fark kartı ne kadar büyük kalır?",
        do: "02 · Poisson sekmesine geç; <strong>Başlangıç değerleri</strong> (λ = 3, k = 3). λ'yi 1'e, sonra 10'a çek; her seferinde fark satırına bak.",
        observe:
          "Varsayılanda Poisson 0,2240 (%22,40), binom sınırı 0,2275 (%22,75), fark −0,0034; E[X] = Var = 3. λ küçükken çubuklar yine yakın; λ büyüdükçe genelde aynı kalır, ama tek tek k değerlerinde küçük sapmalar sürebilir.",
        explain:
          "Poisson, binomun n büyük p küçük limitidir. Sayfa n = 100 ile bu limiti gösterir; gerçek uygulamada n ve p'yi birlikte düşünmek gerekir. λ yalnızca ortalamadır; «nadir olay» söylemi λ küçükken anlamlıdır, λ = 3 gibi değerlerde tam 3 olayı %22 civarında tutar.",
      },
      {
        title: "Geometrik belleksizlik sınaması",
        predict:
          "p = 0,25, m = 5, k′ = 3 için koşullu hayatta kalma olasılığı, hiç beklemediğini varsayandan farklı mı çıkar? Fark kartı sıfıra yakın mı kalır?",
        do: "03 · Geometrik sekmesinde varsayılanları yükle. m'yi 0'a indir, sonra 15'e çıkar; k′'yi 1 ve 10 yap. <strong>Sayısal fark (koşullu − marjinal)</strong> satırını izle.",
        observe:
          "Varsayılanda P(X = 4) = 0,1055 (%10,55); koşullu ve marjinal 0,4219 civarında eşleşir; fark 0,000000, not «özdeşlik sayısal olarak sıfır». m değişince koşullu değer güncellenir ama marjinal aynı kalır; fark yine ≈ 0.",
        explain:
          "Geçmiş başarısızlıklar, kalan ek deneme sayısının dağılımını kaydırmaz; bu geometrik modelin tanımıdır. Kumarhane miti «seri yakındır» bu özdeşlikle çelişir. Sayfa (1−p)ᵐ⁺ᵏ′/(1−p)ᵐ = (1−p)ᵏ′ cebirini durum satırında hatırlatır.",
      },
      {
        title: "p değişince binom şekli",
        predict:
          "n = 10 sabitken p'yi 0,50'den 0,20'ye düşürürsen k = 7 olasılığı artar mı azalır mı? Ortalama np nereye gider?",
        do: "Binom sekmesinde p kaydırıcısını 20 % yap (p = 0,20); k'yı 2'ye indir. Sonra p = 80 % ve k = 8 dene. Her durumda turkuaz çubuğu ve kartları oku.",
        observe:
          "p = 0,20'de E[X] = 2; k = 7 olasılığı ihmal edilebilir küçüklüğe iner (grafikte sağ uç neredeyse boş). p = 0,80, k = 8'de dağılım sola yaslanır, tepe yüksek p tarafındadır. Ortalama her zaman np ile kartta güncellenir.",
        explain:
          "Binom iki parametreyle şekillenir: p küçükse başarılar seyrektir, büyükse kümelenir. Aynı k farklı p'de farklı anlam taşır; yalnızca k'ye bakarak «nadir» demek yanıltıcıdır. Varyans np(1−p) p = 0,5'te en büyüktür.",
      },
    ],
  },
  wow: [
    {
      title: "Poisson ve yasal gecikme",
      body:
        "Poisson'un 1837 kitabı nadir mahkeme kararlarındaki hata olasılıklarını saymaya çalışıyordu; dağılımına adı buradan kaldı. Bugün aynı matematik, bir hastanede saatte gelen acil vaka sayısı ya da bir şehirdeki günlük trafik kazası bildirimi gibi «birim sürede kaç olay» sorularına uyar — yeter ki olaylar birbirinden bağımsız olsun ve ortalama oran λ gerçekten sabit kalsın.",
    },
    {
      title: "Beklemenin ortalaması 1/p",
      body:
        "Geometrik beklenen değer 1/p: p = 0,25 iken ortalama dört deneme, p = 0,01 iken ortalama yüz deneme. Bu, Monte Carlo'da «kabul edilene kadar dene» döngüsünün beklenen maliyetidir. Varyans (1−p)/p² olduğundan beklenen değer büyüdükçe dalgalanma da büyür; uzun sağ kuyruk, kimi koşularda ilk başarı için ortalamadan çok daha uzun beklenebileceğini gösterir.",
    },
    {
      title: "Büyük n'de ikiz dağılım",
      body:
        "Bir fabrikada 10 000 üründen 30'u hatalıysa hata oranı p = 0,003'tür. Tam hata sayısı binom, ama n büyük p çok küçükken Poisson(λ) ile λ = np = 30 hesaplamak daha kolaydır. Sayfadaki B(100, λ/100) daha küçük bir camdır; yine de Poisson çubuğu ile mor kesikli çubuğun örtüşmesi, limitin nasıl çalıştığını gözle görülür kılar.",
    },
  ],
  worked: {
    title: "Kalite kontrol: binom, Poisson ve bekleme",
    prompt:
      "Bir fabrikada her parça diğerlerinden bağımsız olarak %2 olasılıkla kusurlu çıkıyor. 200 parçada tam beş kusurlu görme olasılığı ile en fazla beş kusurlu görme olasılığını hesapla. İlk kusursuz parçayı bulmak için ortalama kaç parça incelemek gerekir? Poisson sekmesinde λ = 4 ve k = 5 seçerek ilk hesabına bir yaklaşım bul.",
    steps: [
      "X, 200 parçadaki kusurlu parça sayısı olsun. Bağımsız ve eşit olasılıklı denemelerde E[X] = 200 × 0,02 = 4, varyans ise 200 × 0,02 × 0,98 = 3,92 olur.",
      "Tam beş kusurlu için P(X = 5) = C(200, 5) × (0,02)⁵ × (0,98)¹⁹⁵ ≈ 0,157879. Poisson yaklaşımı e⁻⁴ × 4⁵/5! ≈ 0,156293 verir. Yaklaşım bu örnekte tam binom olasılığından yaklaşık 0,16 yüzde puan daha düşüktür.",
      "En fazla beş kusurlu için 0, 1, 2, 3, 4 ve 5 kusurlu olasılıklarını topla. Bu altı binom teriminin toplamı yaklaşık 0,786722 olur. Poisson sekmesindeki kesikli çubuk 100 denemelik ayrı bir karşılaştırmadır.",
      "İlk kusursuzda durulan incelemede her denemenin başarı olasılığı 0,98’dir. Geometrik dağılım ilk başarıyı da sayar. Ortalama deneme sayısı 1/0,98 ≈ 1,0204’tür.",
    ],
    result:
      "Tam beş kusurlu parça olasılığı %15,79, beş veya daha az kusurlu parça olasılığı %78,67’dir. İlki grafikte tek çubuğun, ikincisi sıfırdan beşe kadar altı çubuğun toplamıdır. İlk kusursuz parçayı görmek için ortalama 1,02 parça incelenir. Burada aranan olay değiştiği için başarı olasılığı da 0,02’den 0,98’e değişir.",
  },
  misconceptions: [
    {
      myth: "Poisson dağılımı yalnızca «çok nadir» olaylar içindir.",
      truth:
        "Poisson, birim sürede (veya uzayda) ortalama λ olay sayısı modelidir; λ küçükse olaylar seyrek görünür, λ = 3 iken k = 3 olasılığı sayfada %22,40'tır — nadir ama ihmal edilemez. «Nadir» söylemi oran p'nin küçük olmasıyla ilgilidir; λ = np sabit tutulup n büyütülürken binom Poisson'a gider. Olaylar birbirini tetikliyorsa veya λ zamanla değişiyorsa model bozulur.",
    },
    {
      myth: "Geometrik dağılım her zaman «başarısızlık sayısını» ölçer.",
      truth:
        "Bu sayfada <var>X</var> ilk başarının deneme numarasıdır (k = 1, 2, …). Birçok kaynakta «geometrik» etiketi başarıdan önceki başarısızlık sayısına da verilir; o durumda pmf (1−p)ᵏp şeklinde k = 0, 1, … ile yazılır ve beklenen değer (1−p)/p olur. Formüle bakmadan «geometrik» demek yanıltıcıdır; burada her zaman ilk başarı sırası kullanılır.",
    },
    {
      myth: "Binomda p = 0,5 iken «k = 7» ile «en fazla 7» aynı olasılıktır.",
      truth:
        "P(X = 7) = 0,1172 (%11,72) tek bir noktadır; P(X ≤ 7) = 0,9453 (%94,53) yedi ve altındaki tüm k değerlerinin toplamıdır. Adil parada çoğu sonuç zaten yedi veya daha az yazı içerir; birikimli pay %61,72 değil %94,53'tür. «Tam k» ile «en fazla k» kartları farklıdır.",
    },
  ],
  glossary: [
    { term: "Binom dağılımı", definition: "n bağımsız denemede, her birinde başarı olasılığı p sabitken başarı sayısının dağılımı; ortalama np, varyans np(1 − p)." },
    { term: "Poisson dağılımı", definition: "Birim sürede ortalama λ olay sayısı; P(X = k) = e⁻λ λᵏ/k!, ortalama ve varyans λ." },
    { term: "Geometrik dağılım (ilk başarı)", definition: "İlk başarıya kadar deneme sayısı X; P(X = k) = (1 − p)ᵏ⁻¹p, E[X] = 1/p." },
    { term: "Belleksizlik", definition: "Geçmiş bekleme süresi, kalan ek bekleme dağılımını değiştirmez: P(X > m + k′ | X > m) = P(X > k′)." },
    { term: "Olasılık kütle fonksiyonu (pmf)", definition: "Ayrık bir değişkenin her olası değerdeki olasılığı; tüm değerlerin toplamı 1." },
    { term: "Birikimli dağılım (cdf)", definition: "P(X ≤ k): değişkenin k veya daha küçük çıkma olasılığı; ayrık durumda pmf'nin k'ya kadar toplamı." },
    { term: "Binom–Poisson sınırı", definition: "n → ∞, p = λ/n iken B(n, p) olay sayısı Poisson(λ)'ya yaklaşır; sayfada B(100, λ/100) ile gösterilir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede binom «para atışı» örneğiyle gelir; üniversite <strong>Olasılılık</strong> veya <strong>İstatistik</strong> dersinde aynı üç dağılım moment üreten fonksiyonlar, eklem formülleri ve limit teoremleriyle yeniden kurulur. Binomun doğal eşleniği beta–binom güncellemesidir (Bayes sayfası); Poisson süreçleri <strong>stokastik süreçler</strong> ve kuyruk kuramının girişidir; geometrik, geometrik serinin kesilme süresi ve güvenilirlik teorisinde tekrar eden deneme modellerine bağlanır.",
      "<strong>Hipotez testi</strong> ve <strong>güven aralığı</strong> sayfalarında binom oranları (kalite kontrolde tahmini kusur payı) ve Poisson oranları (seyrek olay sayımı) doğrudan test edilir. Normal dağılım binomun büyük n limitidir; merkezi limit teoremi örneklem ortalamasına uygulanır, geometrik bekleme süresinin kendisi değil. Kombinatorik sayma C(n, k) ve çarpma ilkesi olmadan binom formülü eksik kalır.",
    ],
    topics: [
      "Moment üreten fonksiyonlar",
      "Negatif binom (başarısızlık sayısı)",
      "Poisson süreçleri ve üstel bekleme",
      "Kalite kontrol ve p-chart",
      "Merkezi limit ve normal yaklaşım",
      "Hipotez testleri (oran ve sayım)",
    ],
  },
  quiz: [
    {
      question:
        "n = 10, p = 0,50 iken P(X = 7) ve P(X ≤ 7) kartları hangi çifte en yakındır?",
      options: [
        "İkisi de yaklaşık %11,7",
        "İkisi de yaklaşık %94,5",
        "P(X = 7) ≈ %11,7, P(X ≤ 7) ≈ %94,5",
        "P(X = 7) ≈ %94,5, P(X ≤ 7) ≈ %11,7",
      ],
      answer: 2,
      explanation:
        "Tek nokta pmf 0,1172 (%11,72); birikimli cdf 0,9453 (%94,53)'tür. «En fazla yedi» yedi başarıyı da içerir; toplam çok daha büyüktür.",
    },
    {
      question:
        "λ = 3, k = 3 için Poisson kuramı 0,2240 verirken B(100, 0,03) yaklaşımı 0,2275 ise hangi yorum doğrudur?",
      options: [
        "Poisson her zaman binomdan büyüktür",
        "İkisi aynı modeldir, fark yuvarlamadır",
        "n = 100 sabit iken küçük bir fark beklenir; limit n → ∞ iken kapanır",
        "λ = 3 çok büyük olduğu için Poisson geçersizdir",
      ],
      answer: 2,
      explanation:
        "Poisson binomun limitidir; sonlu n'de küçük sapma normaldir. Sayfa farkı −0,0034 yazar; λ büyüdükçe genelde yaklaşma sürer.",
    },
    {
      question:
        "Geometrik sekmede m = 5 başarısızlık koşulu varken k′ = 3 için koşullu ve marjinal P(X > ·) değerleri neden özdeş kalır?",
      options: [
        "Çünkü p = 0,25 küçüktür",
        "Belleksizlik: geçmiş bekleme kalan ek beklemeyi kaydırmaz",
        "m = 5 özel bir sihirli sayıdır",
        "Çünkü geometrik dağılım simetriktir",
      ],
      answer: 1,
      explanation:
        "(1−p)ᵐ⁺ᵏ′/(1−p)ᵐ = (1−p)ᵏ′ özdeşliği koşulluyu marjinalle eşitler; kart farkı ≈ 0 yazar.",
    },
  ],
  next: [
    { href: "kombinatorik-ve-sayma.html", title: "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan", why: "C(n, k) ve sayma kuralları binom pmf'sinin payını oluşturur; 10 atışta 7 yazı yolu 120'dir." },
    { href: "normal-dagilim.html", title: "Normal Dağılım ve Merkezi Limit Teoremi", why: "Büyük n'de binom çan eğrisine yaklaşır; örneklem ortalamalarının dağılımı aynı kökten gelir." },
    { href: "bayes-olasilik.html", title: "Bayes ve Koşullu Olasılık Laboratuvarı", why: "Koşullu olasılık P(A | B) geometrik belleksizlikte ve güncellemede yeniden doğar." },
    { href: "hipotez-testi-ve-guven-araligi.html", title: "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç", why: "Binom ve Poisson oranları gerçek veride hipotez testi ve güven aralığına gider." },
  ],
  sources: [
    { title: "OpenStax · Introductory Statistics 2e", url: "https://openstax.org/details/books/introductory-statistics-2e", note: "Binom, Poisson ve geometrik dağılım bölümleri; açık ders kitabı (İngilizce)." },
    { title: "MIT OCW 18.05 · Discrete Random Variables", url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/mit18_05_s22_class04-prep-a_pdf/", note: "4a ders notunda olasılık kütle fonksiyonu, binom ve geometrik dağılımlar örneklerle kuruluyor (İngilizce)." },
    { title: "Wikipedia · Poisson dağılımı", url: "https://en.wikipedia.org/wiki/Poisson_distribution", note: "Tanım, binom limiti ve uygulama alanları (İngilizce)." },
    { title: "NIST/SEMATECH · Binomial Distribution", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm", note: "Tam k başarının olasılığını veren formül ile k’ya kadar olan olasılıkların toplamı. Kalite kontrol örneğindeki iki hesabı karşılaştırabilirsin (İngilizce)." },
  ],
  revision: "Aralık 2026",
};