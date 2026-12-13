window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["julia-fraktali"] = {
  slug: "julia-fraktali",
  predict: "Seçtiğin ilk noktadan iki adım sonra işaret nerede olacak?",
  transfer: {
    prompt: "Julia kümesini çizerken z yerine −z noktasından başlasan bir yörünge kaçarken öbürü sınırlı kalabilir mi?",
    answer: "İlk adımda her iki başlangıcın da karesini alıp aynı c sayısını eklersin. Bir sayıyla ters işaretlisinin kareleri eşit olduğundan yörüngeler o anda birleşir. Dolu Julia kümesinin merkezî simetrisini bu eşleşmeyle açıklayabilirsin."
  },
  title: "Julia: Aynı Kural, Ayrı Kaderler",
  field: "Matematik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline: "Bir başlangıç sıfıra yaklaşırken diğeri kaçar. Dolu kümeyi sınırından, bir yörüngeyi bütün dinamik sistemden ayır; kritik noktanın neden özel olduğunu keşfet.",
  hook: "0,5'in karesini tekrar tekrar al: 0,25, 0,0625, 0,00390625… Aynı işi 1,1 ile başlatınca üçüncü adımda 2'yi aşıyorsun. Aralarında, ne içeri çöken ne de dışarı kaçan başlangıçlar nerede duruyor?",
  bigIdea: "Julia laboratuvarında kuralı belirleyen c sabit tutulur; başlangıçları değiştirerek sınırlı yörüngelerin dolu kümesi K'yi ve onun sınırı J'yi araştırırız.",
  story: [
    "Gaston Julia'nın 1918'de yayımlanan Mémoire sur l'itération des fonctions rationnelles makalesi, Journal de Mathématiques Pures et Appliquées dergisinin 47–245. sayfalarını kaplıyordu. Konusu, rasyonel fonksiyonları tekrar tekrar uygulamaktı. Bugün ekranda birkaç saniyede gördüğümüz desenlerden önce, aynı işlemin sınırsız tekrarı başlı başına bir araştırma dünyasıydı. Bu sayfada o geniş dünyanın yalnız z² + c ailesini inceliyoruz.",
    "Bir haritayı anlamak için önce eksenlerin kime ait olduğunu sormalısın. Julia haritasında her nokta farklı bir başlangıçtır; hepsine aynı c uygulanır. Mandelbrot haritasında ise başlangıç hep 0'dır, her noktada kuralı değiştiren c seçilir. İkisi benzer renklerle çizilebilir ama farklı sorulara cevap verir: 'Bu yolcu ne yapar?' ve 'Bu kuralın kritik yolcusu ne yapar?'",
    "Üstelik bir resim ile resmin gösterdiği matematiksel nesne aynı değildir. c = 0 için sınırlı kalan başlangıçlar bütün bir kapalı diski doldurur, Julia kümesi yalnız bu diskin çemberidir. c = −2'de dolu küme kapalı bir doğru parçasıdır; düzlemde içi boş olduğu için sınırı kendisidir. Güzel bir deseni okumak, rengin neyi kodladığını ve hangi kararların yalnız resme bakılarak verilemeyeceğini anlamakla başlar.",
  ],
  core: [
    {
      heading: "Kural sabit, başlangıç serbest",
      body: "z = x + iy ve c = a + ib yaz. Bir adımda karesini almak, (x² − y²) + 2xyi verir; sonra a + ib eklenir. İki yeni bileşen de aynı eski x ve y'den hesaplanır. c, bu yörüngenin bütün adımlarında sabittir. İlk sekmede z₀'ı değiştirince başka bir yol seçersin; üstteki c'yi değiştirince bütün yolları üreten kural değişir.",
      formula: "zₙ₊₁ = zₙ² + c; xₙ₊₁ = xₙ² − yₙ² + a; yₙ₊₁ = 2xₙyₙ + b",
      formulaNote: "Başlangıç n = 0'dır. n bir iterasyon sayısıdır, fiziksel zaman değildir; z ve c boyutsuzdur. Noktalar arasındaki çizgiler sürekli bir hareketi temsil etmez.",
    },
    {
      heading: "Dolu küme ile sınırı aynı şey değildir",
      body: "<strong>Dolu Julia kümesi K</strong>, yörüngesi bir sonlu sınır içinde kalan bütün başlangıçlardır. <strong>Julia kümesi J</strong> ise K'nin sınırıdır: sınırdaki bir noktanın ne kadar küçük çevresine bakarsan bak, hem K'den hem dışından noktalar bulursun. c = 0 için zₙ = z₀^(2ⁿ): |z₀| < 1 olduğunda büyüklük sıfıra gider, |z₀| > 1 olduğunda sınırsız büyür, |z₀| = 1 olduğunda hep 1 kalır. Böylece K kapalı birim disk, J birim çemberdir.",
      formula: "K_c = {z₀ : sup<sub>n≥0</sub> |f_cⁿ(z₀)| < ∞}; J_c = ∂K_c",
      formulaNote: "f_cⁿ, fonksiyonun n kez uygulanmasıdır. ∂ sınır demektir. c = 0 için J üzerindeki her nokta sabit değildir; örneğin i → −1 → 1 → 1.",
    },
    {
      heading: "Kaçışı kanıtlayan eşik c'ye bağlıdır",
      body: "R = max(2, |c|) seç ve bir adımda r = |zₙ| > R olduğunu varsay. Ters üçgen eşitsizliği |zₙ₊₁| ≥ r² − |c| ≥ r(r − 1) verir. r − 1 > 1 olduğundan büyüklük artar; sonraki çarpanlar da en az ilk r − 1 kadar olur. Böylece geometrik bir alt sınırla sonsuza kaçış çıkar. Eşitlik yeterli değildir: c = −2, z₀ = 0 yolu 2'de kalır. Her c için 2 kullanmak da yanlıştır: c = −6, z₀ = 3 için 3² − 6 = 3.",
      formula: "R = max(2, |c|); |zₙ| > R ⇒ |zₙ₊ₖ| ≥ |zₙ| (|zₙ| − 1)ᵏ → ∞",
      formulaNote: "Bu yeterli ve güvenli bir eşiktir; mümkün olan en küçük eşik değildir. Başlangıç zaten dışarıdaysa laboratuvar ilk kaçışı n = 0 olarak gösterir.",
    },
    {
      heading: "Sıfırın yörüngesi bütün kümeye bağlanır",
      body: "f_c′(z) = 2z olduğu için 0, türevin sıfır olduğu tek sonlu <strong>kritik noktadır</strong>. İkinci derece z² + c ailesinin temel teoremi şunu söyler: 0'ın yörüngesi sınırlıysa J bağlantılıdır; sonsuza kaçarsa J, bağlantılı bileşenleri tek nokta olan bir Cantor kümesidir ve K = J olur. Bu, herhangi bir başlangıcın kaçışından çıkarılamaz. c = 0, z₀ = 1,1 kaçar ama kritik başlangıç 0 sabittir; Julia çemberi bağlantılıdır.",
      formula: "0'ın yörüngesi sınırlı ⇔ c ∈ M ⇔ J_c bağlantılı",
      formulaNote: "Eşdeğerlik burada yalnız z² + c ailesi için kullanılıyor. Bağlantılı olmak, her iki noktayı küme içindeki sürekli bir yolla birleştirebilmekle tanım gereği aynı değildir.",
    },
    {
      heading: "Üç hesap ayarı, üç ayrı soru",
      body: "Yakınlaştırma hangi bölgeyi gördüğünü, Izgara çözünürlüğü o bölgede kaç başlangıcın örneklendiğini, Hesap sınırı N her yörüngenin kaç adım izlendiğini değiştirir. 400 × 400, toplam 160.000 piksel merkezi demektir; bir karenin rengi içindeki bütün noktaları onaylamaz. N'de kaçış görülmeyen genel bir başlangıca yalnız 'henüz elenmedi' denebilir. Matematiksel kaçış teoremi kesindir; ekrandaki kayan nokta hesabı ise yuvarlama içerir ve sertifikalı aralık aritmetiği kullanmaz.",
      formula: "K_c = ⋂<sub>N≥0</sub> {z₀ : |f_cⁿ(z₀)| ≤ R, 0 ≤ n ≤ N}",
      formulaNote: "Eşitlik tam aritmetikteki kümeler içindir. Program bu sonlu testlerden birini sonlu bir ızgarada yaklaşık hesaplar; görüntünün tamamı bir üyelik kanıtı değildir.",
    },
  ],
  lab: {
    intro: "Başlangıca dön, c = −1, z₀ = 0 ve N = 160'ı kurar. Hazır kural seçmek z₀'ı 0 yapar, N'yi korur. Elle c yazdığında Kuralı uygula'ya, z₀ yazdığında Noktayı seç'e bas. Deneylerde sanal kısım ayrıca belirtilmedikçe 0'dır. Yörüngedeki Adımı sıfırla yalnız incelenen n'yi sıfırlar; kuralı değiştirmez.",
    experiments: [
      {
        title: "Diskin içi, sınırı ve dışı",
        predict: "c = 0 için z₀ = 0,5; 1; 1,1 başlangıçlarından hangileri dolu K'de, hangisi yalnız sınır J'de?",
        do: "Hazır kural menüsünde c = 0 · disk ve çember'i seç. Bir kural, birçok nokta sekmesinde Re(z₀) = 0,5 ve Im(z₀) = 0 yaz; Noktayı seç, ardından Yörüngeyi aç'a bas. İncelenen adım n'yi 0'dan 3'e ilerlet. İlk sekmeye dönüp 1 ve 1,1 için tekrarla.",
        observe: "0,5 → 0,25 → 0,0625 → 0,00390625. 1 başlangıcı hep 1 kalır. 1,1 → 1,21 → 1,4641 → 2,14358881; ilk kaçış n = 3'tür. İlk haritada altın çember |z₀| = 1 sınırını ayrıca gösterir.",
        explain: "zₙ = z₀^(2ⁿ) formülü bütün geleceği belirler: 0,5 K'nin içindedir; 1, J üzerindedir; 1,1 K'nin dışındadır. Son örnekte bir başlangıcın kaçması c = 0'ın Mandelbrot dışında olduğunu söylemez: kritik başlangıç hâlâ 0'dır.",
      },
      {
        title: "İkiyi görmek, kaçışı görmek değildir",
        predict: "|z| = 2 ile |z| > 2 aynı karar mı verir? Peki c = −6 için z = 3 neden kaçmaz?",
        do: "Tek bir yörünge sekmesinde 0 → −2 → 2 düğmesine bas. İlk üç adımı ve Son hesaplanan adım'ı incele. Ardından aynı sekmedeki c = −6, z₀ = 3 düğmesine basıp Bir adım ilerle'yi kullan. Üstteki Hazır kural menüsü yerine bu düğmeyi kullan: başlangıcı 3 yapan odur.",
        observe: "İlk yolda 0, −2, 2, 2,…; R = 2 ve kaçış yok. İkinci yolda bütün değerler 3; R = 6 ve yine kaçış yok. N = 160 korunuyorsa İlk kaçış adımı kutusu N = 160 içinde yok der.",
        explain: "2² − 2 = 2 ve 3² − 6 = 3, sonlu ekranın ötesinde sınırlılığı kanıtlar. Birinci örnek sıkı > koşulunu, ikinci örnek genel c için eşik seçimini sınar. c = −6'nın kritik yörüngesi ise 0 → −6 → 30 ile n = 2'de kaçar; sabit 3'ün varlığı bütün yörüngelerin sınırlı olduğu anlamına gelmez.",
      },
      {
        title: "Yirmi adımın sessizliği",
        predict: "c = 0,26 için yirminci adımda kaçış görülmezse Julia kümesinin bağlantılı olduğunu söyleyebilir miyiz?",
        do: "Neden sıfır özel? sekmesinde c = 0,26 · N = 20 düğmesine bas. Kritik yörüngede ilk kaçış ve Son hesaplanan büyüklük kutularını oku. c = 0,26 · N = 40'a geç. 0'ın yörüngesini aç ve Son hesaplanan adım ile son tablo satırlarını incele.",
        observe: "N = 20'de kaçış yok; son büyüklük 0,60221997. N = 40'ta ilk kaçış n = 30; son büyüklük 3,99887275. Son tablo satırlarında önceki gerçek bileşenler altı ondalıkla 1,293683 ve 1,933616 görünür; sanal bileşenler 0'dır. Program kaçışta durduğu için son hesaplanan adım 40 değil 30'dur.",
        explain: "Kural değişmedi, yalnız hesap uzadı. Bu gerçek örnekte ayrıca xₙ₊₁ − xₙ = (xₙ − 1/2)² + 0,01 ≥ 0,01: dizi sınırsız büyür. Böylece kritik kaçışı cebirle de kanıtlarız; ikinci derece aile teoremi J'nin Cantor kümesi olduğunu söyler. N = 20'deki renk bu kararı veremiyordu.",
      },
      {
        title: "Daha çok piksel, daha uzun geçmiş değildir",
        predict: "c = −0,8 + 0,156i için 160 adım yetersizse, ızgarayı 400'den 600'e çıkarmak seçili kritik yörüngenin eksik adımlarını tamamlar mı?",
        do: "Hazır kural'dan c = −0,8 + 0,156i · daha geç kaçış'ı, Hesap sınırı N'den 160'ı seç. İlk sekmede Izgara çözünürlüğü'nü 400 × 400 ile 600 × 600 arasında değiştir; z₀ = 0 kaçış kutusunu karşılaştır. Ardından Neden sıfır özel? sekmesine geç ve N'yi 320 yap.",
        observe: "İki ızgarada da N = 160 içinde kaçış yoktur. Kritik yörüngenin 160. adım büyüklüğü 0,25600336'dır. N = 320 ile ilk kaçış n = 252, son hesaplanan büyüklük 3,06464173 olur. 0'ın yörüngesini açıp son adıma gidersen z₂₅₂ ≈ −2,166076 + 2,167981i okunur.",
        explain: "Çözünürlük daha çok başlangıç seçer; seçili 0 için N'yi artırmaz. Kritik yörüngenin bir ara küçük olması, geleceğinin küçük kalacağını garanti etmez. 252 bu çift duyarlıklı koşunun sonucudur; uzun ve sınıra yakın yörüngelerde yuvarlama duyarlılığını ayrıca düşünmek gerekir.",
      },
    ],
  },
  wow: [
    { title: "Bir adım sonra z ile −z aynı yoldadır", body: "Her c için f_c(−z) = (−z)² + c = z² + c = f_c(z). Dolayısıyla karşıt başlangıçlar ilk adımda birleşir; K ve J orijine göre 180° dönme simetrisine sahiptir. c = 0 için 0,5 ile −0,5'in ikisi de 0,25'e gider. Bu simetri, karmaşık c için de geçerlidir; gerçek eksene göre ayna simetrisiyle karıştırılmamalı." },
    { title: "Julia kümesi bir doğru parçası olabilir", body: "c = −2 için K = J = [−2, 2]: uzunluğu 4, düzlemde alanı 0 olan bir doğru parçası. x = 2 cos θ yazınca x² − 2 = 2 cos(2θ) çıkar; aralık üzerindeki dönüşüm bir açı ikiye katlama kuralına bağlanır. Altın çizgi bu özel analitik sonucu gösterir. 'Julia kümesi' adı, her parametrede pürüzlü bir kıyı şekli görmek zorunda olduğumuz anlamına gelmez." },
    { title: "Düz bir çember üzerinde açı farkı büyür", body: "c = 0 ve z₀ = e<sup>iθ</sup> için zₙ = e<sup>i2ⁿθ</sup>. Çemberdeki iki başlangıcın küçük açı farkı, çember etrafında sarılmalar hesaba katılmadan önce her adımda iki katına çıkar. Örneğin 0,001 radyanlık fark 10 adımda 1,024 radyan olur. Çemberin geometrisi düzgün olsa da üzerindeki yineleme basitçe 'her nokta sabit durur' demek değildir." },
  ],
  worked: {
    title: "İki sabit nokta, iki yerel davranış",
    prompt: "c = −0,5 için sabit noktaları bul ve hangisinin yakın başlangıçları çektiğini belirle. z₀ = −0,36 ile z₀ = 1,37'nin sayısal yollarını bu hesapla karşılaştır.",
    steps: [
      "Sabitlik w² − 0,5 = w demektir. w² − w − 0,5 = 0 denkleminin kökleri w₋ = (1 − √3)/2 ≈ −0,366025404 ve w₊ = (1 + √3)/2 ≈ 1,366025404'tür.",
      "w'ye küçük ε ekle: f(w + ε) − w = 2wε + ε². Birinci derecedeki çarpan λ = 2w'dir. w₋ için λ₋ = 1 − √3 ≈ −0,732050808; |λ₋| < 1 olduğu için yeterince yakın noktalar çekilir. w₊ için λ₊ = 1 + √3 ≈ 2,732050808; |λ₊| > 1 olduğu için nokta iticidir.",
      "Çekimi bu örnek için nicel güvenceye al: |ε| ≤ 0,01 iken |εsonraki| ≤ (|λ₋| + 0,01)|ε| ≤ 0,743|ε|. Çünkü |λ₋| + 0,01 ≈ 0,74205 < 0,743 < 1. Başlangıç −0,36'nın w₋'ye uzaklığı yaklaşık 0,006025404'tür. Bu küçük disk korunur ve hata geometrik olarak sıfıra gider; yalnız ekrandaki yakınlaşmaya güvenmedik.",
      "Üstte Re(c) = −0,5, Im(c) = 0 yazıp Kuralı uygula'ya bas; N = 160 seç. İlk sekmede Re(z₀) = −0,36 ve Im(z₀) = 0 ile Noktayı seç ve Yörüngeyi aç. İlk adımlar −0,36 → −0,3704 → −0,36280384 → −0,3683733737…; 160. adımı ekran −0,366025 olarak yuvarlar. Negatif çarpan, gerçek eksende küçük hataların işaret değiştirerek küçülmesini açıklar.",
      "Aynı c ile başlangıcı 1,37 yap. Hesaplanan yol 1,37 → 1,3769 → 1,39585361 → 1,44840730 → 1,59788371 → 2,05323235 olur: n = 5'te R = 2 aşılır; Uzaklık kutusu 2,05323235 gösterir. Bu seçili başlangıcın kaçışı, yalnız yerel iticilikten otomatik çıkarılmadı; yörünge ve eşik ayrıca hesaplandı.",
    ],
    result: "w₋ ve w₊ başlangıçta tam kendi değerlerine konduğunda ikisi de yerinde kalır. Aradaki fark, yakınlarına bıraktığın bir noktanın ilk küçük sapmasında görülür. Sapma yaklaşık |λ| ile çarpılır. w₋ çevresinde küçülür, w₊ çevresinde büyür. |λ| = 1 çıkarsa sonraki terimlerin etkisini incelemek gerekir.",
  },
  misconceptions: [
    { myth: "Kaçmayan renkle boyalı bütün alan Julia kümesidir.", truth: "Kaçış resmi sonlu N'de elenmeyen başlangıçları gösterir. Gerçek sınırlı başlangıçlar K'yi, onların sınırı J'yi oluşturur. c = 0'da K kapalı disk, J çemberdir; sonlu renk örneklemesi ikisini kendiliğinden ayırmaz." },
    { myth: "Bir başlangıç kaçarsa o c, Mandelbrot dışındadır.", truth: "Mandelbrot kararı özel olarak z₀ = 0'ın yörüngesine bağlıdır. c = 0 için z₀ = 1,1 kaçar, 0 ise sabittir. Birinci sonuç 1,1'in K dışında olduğunu, ikinci sonuç c = 0'ın M içinde olduğunu söyler." },
    { myth: "Her Julia hesabında |z| ≥ 2 kaçış demektir.", truth: "Bu sayfada genel güvenli yarıçap R = max(2, |c|), koşul ise sıkı |z| > R'dir. c = −2'de 2 sınırlı kalır; c = −6'da 3 sabittir. Hem eşitlik işareti hem parametre önemlidir." },
    { myth: "Bağlantılı bir Julia kümesindeki bütün yörüngeler aynı noktaya yaklaşır.", truth: "Bağlantılılık kümenin topolojik özelliğidir, yakınsama yörüngenin özelliği. c = 0 için J bağlantılı bir çemberdir; 1 sabitken i önce −1'e, sonra 1'e gider ve başka açılar farklı yollar izler. Diskin içindeki noktalar ise 0'a yaklaşır." },
  ],
  glossary: [
    { term: "İterasyon", definition: "Bir dönüşümü önceki sonucuna yeniden uygulama; n. adımda aynı kural n kez kullanılmıştır." },
    { term: "Dolu Julia kümesi K", definition: "Sabit c altında yörüngesi sınırlı olan bütün başlangıç noktalarının kümesi." },
    { term: "Julia kümesi J", definition: "Bu polinom ailesinde dolu Julia kümesinin sınırı: J = ∂K." },
    { term: "Kritik nokta", definition: "Fonksiyonun karmaşık türevinin sıfır olduğu nokta; z² + c için tek sonlu kritik nokta 0." },
    { term: "Bağlantılılık", definition: "Kümenin, göreli topolojide açık, ayrık ve boş olmayan iki parçanın birleşimi olarak ayrılamaması." },
    { term: "Cantor kümesi", definition: "Burada kompakt, hiçbir noktası yalıtık olmayan ve bütün bağlantılı bileşenleri tek nokta olan küme türü." },
    { term: "Çarpan λ", definition: "Sabit noktada türev değeri; küçük bir yer değiştirmeyi ilk yaklaşımda ne kadar ve hangi yönde değiştirdiğini belirler." },
    { term: "Çekim havzası", definition: "Yörüngesi belirli bir çekici sabit noktaya ya da çevrime yaklaşan başlangıçların tamamı." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Karmaşık Analiz</strong> ve <strong>Dinamik Sistemler</strong> derslerinde, tek bir sabit noktadan çevrimlere geçersin. p adımlı z₀,…,zₚ₋₁ çevrimi için zincir kuralı Λ = (f_cᵖ)′(z₀) = ∏(2zⱼ) verir. |Λ| < 1 çevrimi yerel olarak çekici, |Λ| > 1 itici yapar; eşitlikte daha fazla inceleme gerekir. Varsayılan c = −1 için 0 → −1 → 0 çevriminin çarpanı (2·0)(2·−1) = 0'dır: buna süperçekici denir. Tam bir çevrimle, yuvarlatılmış sayıların birkaç kez benzemesi arasındaki fark burada önem kazanır.",
      "<strong>Topoloji</strong>, bir kümenin içi, sınırı ve bağlantılılığını ayırır; <strong>Sayısal Analiz</strong>, hesaplanan bir resmin hangi kararları desteklediğini sorar. Kaçış ölçütü sayesinde K_c, bütün iterasyonları R diskinin içinde kalan başlangıçların kesişimi olarak yazılır. Sonlu adım ve piksel yaklaşımı bu sonsuz kesişimin yerini almaz. Kritik yörünge teoremi ise ikinci derece ailede topolojik bir soruyu tek bir özel yörüngeye bağlar. Teorem, sonlu gözlemi sonsuz zaman kanıtına dönüştüren bir kestirme değildir; kritik yolun gerçekten sınırlı ya da kaçıcı olduğunu ayrıca belirlemek gerekir.",
    ],
    topics: ["Karmaşık türev ve yerel kararlılık", "Çevrim çarpanları ve zincir kuralı", "Çekim havzaları", "Sınır, iç ve bağlantılılık", "Kritik yörüngeler", "Sonlu örnekleme ve hata denetimi"],
  },
  quiz: [
    { question: "c = 0 için z₀ = 1,1 üçüncü adımda kaçar. Hangisi doğrudur?", options: ["c = 0 Mandelbrot dışındadır", "1,1 dolu Julia dışında; c = 0 Mandelbrot içindedir", "Julia çemberi bağlantısızdır", "Kaçan bir başlangıç varsa bütün başlangıçlar kaçar"], answer: 1, explanation: "Seçili başlangıcın kaçışı onun K dışında olduğunu söyler. Mandelbrot için başlangıç 0'dır; c = 0 ile hep 0 kalır. İki farklı başlangıcın cevabını birbirine taşımamalıyız." },
    { question: "c = −6 ve z₀ = 3 için hangi karar doğrudur?", options: ["3 > 2 olduğundan n = 0'da kaçar", "R = 6 altında olduğundan bütün başlangıçlar sınırlıdır", "R = 6 ve 3² − 6 = 3; bu başlangıç tam sabittir", "N büyütülünce c de büyür"], answer: 2, explanation: "Sınırlılık yalnız 3'ün eşik altında görülmesinden değil, tam sabitlik hesabından çıkar. Kritik başlangıç 0 ise 0 → −6 → 30 ile kaçar; aynı c için farklı başlangıçlar farklı davranabilir." },
    { question: "c = −0,5'in bir sabit noktasında λ = 1 − √3 bulunuyor. Küçük hata için ne beklenir?", options: ["Mutlak değeri 1'den küçük olduğundan yeterince yakın başlangıçların hatası küçülür", "λ negatif olduğu için her başlangıç sonsuza kaçar", "N arttıkça λ sıfıra dönüşür", "Sabit nokta kendi üzerinden de uzaklaşır"], answer: 0, explanation: "λ ≈ −0,732. Mutlak değerin 1'den küçük olması yerel çekimi, gerçek eksende negatif işaret küçük hataların dönüşümlü işaretini açıklar. Bu yerel sonuç bütün başlangıçların aynı noktaya gideceğini söylemez." },
  ],
  next: [
    { href: "mandelbrot-fraktali.html", title: "Mandelbrot Kümesi", why: "Başlangıcı 0'a sabitleyip c'yi değiştir; Julia kümelerinin bağlantılılığını sınıflandıran parametre haritasına geç." },
    { href: "karmasik-sayilar.html", title: "Karmaşık Sayılar", why: "Kare alma ve ötelemenin düzlemdeki anlamını, mutlak değer ve açı hesabıyla birlikte kur." },
    { href: "turev.html", title: "Türev", why: "Sabit nokta çevresindeki küçük hatayı neden türevin yönettiğini yerel doğrusal yaklaşım üzerinden incele." },
    { href: "koch-kar-tanesi.html", title: "Koch Kar Tanesi", why: "Sonlu çizim ile limit kümesini ayır; geometrik boyutun ve karmaşık dinamiğin farklı sorular olduğunu karşılaştır." },
  ],
  sources: [
    { title: "Gaston Julia · Mémoire sur l'itération des fonctions rationnelles", url: "https://www.numdam.org/item/JMPA_1918_8_1__47_0/", note: "1918 tarihli özgün makale; Journal de Mathématiques Pures et Appliquées, 47–245. sayfalar. Tarihsel birincil kaynak." },
    { title: "Evan Dummit · Introduction to Complex Dynamics", url: "https://dummit.cos.northeastern.edu/teaching_su23_3543/dynamics_5_introduction_to_complex_dynamics_v2.00.pdf", note: "Northeastern University ders notları: sabit nokta çarpanları, disk/çember ve doğru parçası örnekleri, genel kaçış eşiği ve kritik yörünge teoremi." },
    { title: "Robert L. Devaney · Role of the Critical Orbit", url: "https://math.bu.edu/DYSYS/FRACGEOM2/node2.html", note: "Boston University; ikinci derece ailede kritik yörünge, bağlantılılık ve Cantor ayrımı. Bu kaynak J_c simgesini dolu küme için kullanır; burada dolu küme K_c, sınırı J_c ile gösterilir." },
  ],
  revision: "Aralık 2026",
};
