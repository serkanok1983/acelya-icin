window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mandelbrot-fraktali"] = {
  "moments": {
    "−1": {
      "at": 420,
      "question": "İkinci adımda hangi eski değeri buldun? Aynı kuralı kullanırsan sıradaki iki sayı ne olur?",
      "description": "Sıfırdan başlayan iz −1’den sonra yeniden 0’a ulaştı. Haritadaki sarı halka hâlâ −1 üzerinde."
    },
    "0,5": {
      "at": 740,
      "question": "Dördüncü noktayı 2’nin altında buldun. Karesini alıp 0,5 eklediğinde çizginin hangi tarafına geçersin?",
      "description": "Dördüncü değer yaklaşık 1,6289. Beşinci nokta henüz işaretlenmedi. Kesikli yatay çizgi 2’yi gösteriyor."
    }
  },
  "predict": "Sıfırdan başlayınca önce ne olacak? Bir sayıya geri mi döneceksin, yoksa mutlak değeri 2’den büyük bir sayı mı bulacaksın?",
  "transfer": {
    "prompt": "Bir arkadaşın “İlk iki adımda sıfıra dönmediyse sonunda kaçar” diyor. Sıfırdan başlayıp her adımda sayının karesine −2 eklediğinde bu iddiaya ne olur?",
    "answer": "İlk adımda −2, ikinci adımda 2 elde edersin. Bundan sonra 2’nin karesinden 2 çıkarmak hep 2 verir. Yörünge sıfıra dönmeden de sınırlı kalabildiği için bu örnek iddiayı çürütür."
  },
  slug: "mandelbrot-fraktali",
  title: "Mandelbrot: Bir Piksel Ne Kadarını Söyler?",
  field: "Matematik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline: "Bir piksel seç ve sıfırın yörüngesini bul. İki adımda tekrarlanan bir sayıyla beşinci adımda kaçan bir sayının haritada bıraktığı izleri karşılaştır.",
  hook: "İlk dört adımda 0,5’ten 1,63’e bile varamadın. Beşinci adım seni 2’nin ötesine götürebilir mi? Bir pikselin rengini değiştirecek hesabı sen yap.",
  bigIdea: "Mandelbrot haritasında bir piksel seçmek, her adımda eklenecek c sayısını seçmektir. Hesap hep 0’dan başlar. Bir değerin tekrarı çevrimi, mutlak değerin 2’yi aşması kaçışı kanıtlar. Bir süre beklemekse her zaman karar vermeye yetmez.",
  story: [
    "Bir kâğıda 0 yaz. Altına yazacağın sayıyı bulmak için son sayının karesini al ve 1 çıkar. Sonuç −1. Şimdi aynı işlemi −1’e uygula. Yeniden 0 buldun. Kalemi bırakabilirsin. Hesabın neden tekrar edeceğini gördüğünde bir milyonuncu satırda hangi sayının yazacağını da biliyorsun.",
    "İkinci sütuna yine 0 yaz. Bu kez kareyi aldıktan sonra 0,5 ekle. Sırayla 0,5 ve 0,75 bulursun. Sonraki iki sayı 1,0625 ve yaklaşık 1,629. Beşinci sonucu hesaplamadan önce düşün. Bir önceki sayıyı ikiye katlamadığın hâlde artış nasıl bu kadar hızlanabilir? Karesini aldığın sayının 1’i ne zaman geçtiğine bak.",
    "Aynı deneyi düzlemdeki her piksel için tekrarladığını düşün. Yatay konum c’nin gerçek, düşey konum sanal kısmını belirler. Her hesapta farklı bir kuralı sınarsın. Gaston Julia’nın 1918’de incelediği yineleme sorusuyla Mandelbrot haritası arasındaki ayrım burada belirginleşir. Birinde kuralı sabit tutup başlangıçları, ötekinde sıfırı sabit tutup kuralları karşılaştırırsın.",
  ],
  core: [
    {
      heading: "Haritadaki sayı, hesapta hangi işi yapar?",
      body: "Önce c’yi seçersin. Sonra aynı f<sub>c</sub>(z) = z² + c işlemini son elde ettiğin sayıya uygularsın. İlk üç kayıt 0, c ve c² + c olur. Haritada seçtiğin nokta yerinde durur. Sağda her adımda gördüğün z değeri değişebilir. Sıfırdan başlayan dizinin tüm elemanlarını sonlu bir diskin içine sığdırabiliyorsan o c değeri Mandelbrot kümesindedir.",
      formula: "M = {c ∈ ℂ : sup<sub>n≥0</sub> |f_cⁿ(0)| < ∞}",
      formulaNote: "Üstteki n, fonksiyonun n kez uygulanmasıdır; f_c(z)'nin n. kuvveti değildir. Başlangıç n = 0'dadır; bütün nicelikler boyutsuzdur.",
    },
    {
      heading: "Karmaşık kareyi iki gerçek hesapla yaz",
      body: "z = x + iy ve c = a + ib olsun. i² = −1 nedeniyle z² = x² − y² + 2xyi. Bir sonraki gerçek ve sanal bileşen böyle bulunur. Geometrik olarak z'nin karesini almak, mutlak değerini karesine ve açısını iki katına çıkarır; ardından c kadar ötelersin. Kural kesin ve deterministiktir. Grafikte noktaları birleştiren çizgiler bu aralarda sürekli bir hareket gerçekleştiğini söylemez.",
      formula: "xₙ₊₁ = xₙ² − yₙ² + a; yₙ₊₁ = 2xₙyₙ + b",
      formulaNote: "İki yeni bileşen de eski xₙ ve yₙ'den hesaplanır. Bir bileşeni güncelledikten sonra diğerinde yeni değeri kullanmak başka bir kural üretir.",
    },
    {
      heading: "İkiyi aşmak neden geri dönüşsüzdür?",
      body: "|c| ≤ 2 iken r = |zₙ| > 2 ise ters üçgen eşitsizliği |zₙ₊₁| ≥ r² − 2 verir. Artış en az r² − r − 2 = (r − 2)(r + 1) > 0'dır. Sonraki mutlak değerler büyüdükçe bu pozitif alt sınır küçülmez; dolayısıyla büyüme sınırlı kalamaz. |c| = R > 2 ise z₁ = c'den sonra |zₙ₊₁| ≥ |zₙ|(|zₙ| − 1) ≥ (R − 1)|zₙ| ile kaçış çıkar. Eşitlik yeterli değildir: c = −2 için 0 → −2 → 2 → 2 yolu tam çemberin üzerinde kalır.",
      formula: "z₀ = 0 için: bir n'de |zₙ| > 2 ⇒ c ∉ M",
      formulaNote: "Bu yarıçap z₀ = 0 ile başlayan Mandelbrot testi içindir; c sabitken keyfî z₀ kullanan Julia hesabına koşulsuz taşınmaz.",
    },
    {
      heading: "Bir aralık bütün geleceği içine alabilir",
      body: "Gerçek −2 ≤ c ≤ 1/4 için α = (1 + √(1 − 4c))/2 al. α² + c = α ve 1/2 ≤ α ≤ 2. Ayrıca c + α = α(2 − α) ≥ 0, yani c ≥ −α. x, [−α, α] içindeyse x² + c, [c, α] içinde kalır; bu da aynı büyük aralığın içindedir. Başlangıç 0 içeride olduğundan tümevarımla bütün adımlar içeridedir. Bu, sonlu sayıda denemenin yerini alan bir koruyan aralık kanıtıdır.",
      formula: "f_c([−α, α]) = [c, α] ⊆ [−α, α]",
      formulaNote: "c > 1/4 için xₙ₊₁ − xₙ = (xₙ − 1/2)² + c − 1/4 ≥ c − 1/4 > 0; c < −2 ilk adımda kaçar. Böylece M ∩ ℝ = [−2, 1/4].",
    },
    {
      heading: "Hesap bütçesi ile matematiksel karar ayrıdır",
      body: "N adımlık program yalnız n ≤ N için soru sorar. Kaçış bulunursa, kaçış ölçütünün matematiksel gerekçesi vardır. Bulunmazsa genel olarak 'henüz görülmedi' diyebiliriz. N'yi artırmak c'yi veya kuralı değiştirmez. Piksel ızgarasını sıklaştırmak da N'yi artırmakla aynı işlem değildir: biri daha çok parametreyi, diğeri her parametrenin daha uzun geçmişini inceler. Kayan nokta yuvarlaması ise üçüncü bir sınırdır; bu laboratuvar sertifikalı aralık aritmetiği kullanmaz.",
      formula: "M = ⋂<sub>N≥1</sub> {c : |zₙ(c)| ≤ 2, n = 1,…,N}",
      formulaNote: "Bu eşitlik tam aritmetikteki kümeler içindir. Ekrandaki koyu pikseller bu kümelerden birinin sonlu örneklemesidir; bütün bir piksel alanının üyeliğini onaylamaz.",
    },
  ],
  lab: {
    intro: "<strong>c = 0,5 · 4. adım</strong> düğmesiyle başla. Sonraki değeri kendin hesaplayıp <strong>Sonraki</strong> ile karşılaştır. Sonra eksi bir örneğini aç. İki yolda da n = 0 başlangıcı gösterir. Kendi c değerini yazarsan <strong>Parametreyi uygula</strong> düğmesine bas. Gerçek eksen deneyi kendi ayarını kullanır.",
    experiments: [
      {
        title: "Aynı çembere değen iki farklı gelecek",
        predict: "c = −2 ve c = 1 denemelerinde birer kez tam 2 uzaklığına geliyorsun. Bir adım daha attığında ikisinde de kaçış görür müsün?",
        do: "Bir nokta, bir yörünge sekmesinde c = −2 düğmesine, ardından Seçili yörüngeyi izle'ye bas. İncelenen adım n'yi 0, 1, 2, 3 yap. Haritaya dön; c = 1 seç ve aynı adımları yinele.",
        observe: "c = −2 için 0 → −2 → 2 → 2 dizisinde 2 artık yerinde kalıyor. c = 1 içinse 0 → 1 → 2 → 5 yolunu izliyorsun. Tam 2’den sonraki adım iki yolu ayırıyor.",
        explain: "Ölçüt sıkı > işaretidir. −2 yolunun artık 2'de kalacağını doğrudan 2² − 2 = 2 ile kanıtlarsın; 1 yolunda 5'e varınca sınırsız büyüme ölçütü devreye girer.",
      },
      {
        title: "Koyu bir aday otuz üçüncü adımda kaçar",
        predict: "c'yi değiştirmeden N'yi 20'den 100'e çıkarınca değişen yörünge mi, onun hakkında bildiğimiz mi?",
        do: "Haritaya dön; c = −0,75 + 0,1i hazırını seç. Adım sınırı N'yi 20, ardından 100 yapıp İlk |zₙ| > 2 adımı kutusunu oku. Seçili yörüngeyi izle'de n = 32 ve 33'ü karşılaştır. Sonra haritada Sınır çevresine git düğmesini dene.",
        observe: "N = 20'de kaçış görülmez; N = 100'de ilk kaçış n = 33'tür. |z₃₂| ≈ 1,580886; |z₃₃| ≈ 2,704444. Sınır çevresine git, N = 500 ve 16× görünüm kurar; aynı c'nin ilk kaçışı yine 33'tür.",
        explain: "Daha büyük N, ilk yirmi adımı değiştirmez; devamını hesaplar. Yakınlaştırma ise başka yakın parametreleri daha ayrıntılı örnekler. Bir piksel merkezi tam seçili c'ye denk gelmeyebileceğinden kararını yalnız renkten değil sayısal kutudan oku.",
      },
      {
        title: "Sınırlı olmak, durmak değildir",
        predict: "c = i için sıfırın yolu tek bir noktaya mı yaklaşır, bir döngüye mi girer? İlk görülen 0 döngünün parçası mı?",
        do: "Haritada c = i hazırını seç, Seçili yörüngeyi izle'ye bas. İncelenen adım n'yi 0'dan 5'e ilerlet; dönüşüm satırını ve tablodaki gerçek/sanal bileşenleri oku.",
        observe: "0 → i → −1+i → −i → −1+i → −i. n = 2'den itibaren iki değer dönüşümlü tekrarlanır. Mutlak değerler bu döngüde √2 ve 1; kaçış görülmez. 0 ile i, tekrarlanan döngünün öncesindedir.",
        explain: "(−1+i)²+i = −i ve (−i)²+i = −1+i hesapları döngüyü kesinleştirir. Birkaç yuvarlatılmış sayının benzemesine dayanmadık; kuralın iki noktayı birbirine götürdüğünü gösterdik.",
      },
      {
        title: "Yüz adım sakin; karar yine de dışarıda",
        predict: "Gerçek c = 0,25 ve 0,2501 ilk yüz adımda kaçmıyorsa, ikisi hakkında aynı kararı mı vermeliyiz?",
        do: "Gerçek eksendeki sınır sekmesinde 0,25 hazırını seç; kuramsal kararı ve 1000 adımlık hesabı oku. 0,2501'e geç, alttaki N = 10, 50, 100, 500, 1000 tablosunu karşılaştır. Bu c'yi yörüngede aç ile son adıma git.",
        observe: "0,25 içeridedir: α = 0,500000 ve kaçış görülmez. 0,2501 dışarıdadır: 1 − 4c = −0,0004. N = 100 satırında son z = 0,494426 ve kaçış yok; N = 500 ile 1000 satırlarında ilk kaçış 312, son z = 2,382092 olur.",
        explain: "c = 0,25 için koruyan aralık kanıtı bütün adımları kapsar. c = 0,2501 için her gerçek adım en az 0,0001 artırır; sınırsız büyüme hesap beklenmeden kanıtlanır. 312, bu koşunun çemberi aştığı sayısal adımdır; kuramın geçerli olması için önceden bilinmesi gerekmez.",
      },
    ],
  },
  wow: [
    { title: "İki pikselin ortak saati", body: "Gerçek eksenin iki yanındaki eşlenik c değerlerini seç. Karesini alma ve ekleme işlemleri eşlenikliği korur. İki iz birbirinin yansıması olur. Her adımda sıfıra aynı uzaklıkta oldukları için kaçış olursa ikisinde de aynı adımda olur." },
    { title: "Sabit duran iki nokta aynı biçimde davranmaz", body: "c = −2 için 2² − 2 = 2 ve (−1)² − 2 = −1: iki sabit nokta vardır. Ancak 0'dan başlayan kritik yörünge 2'ye gider, −1'e değil. 'Bu kuralın sabit noktası var' demek, bütün başlangıçların ona gideceği anlamına gelmez. Bu örnek ikinci sekmede tek bir başlangıç seçmenin neden matematiksel bir karar olduğunu gösterir." },
    { title: "Bir sınırın boyutu 2 olabilir", body: "Mitsuhiro Shishikura'nın 1998'de Annals of Mathematics'te yayımlanan çalışması, Mandelbrot kümesinin sınırının Hausdorff boyutunun 2 olduğunu gösterir. Bu, sıradan düzgün bir çemberin boyutu olan 1'den farklıdır. Boyutun 2 olması sınırın bir disk olduğu veya belirli bir alana sahip olduğu anlamına gelmez; boyut, alan ve topolojik iç ayrı kavramlardır. Sayfadaki piksel resmi bu teoremi ölçmez." },
  ],
  worked: {
    title: "Bin deneme yerine bir koruyan aralık",
    prompt: "c = −1,5 ile ilk birkaç adımda belirgin bir çevrim göremiyorsun. Sıfırı içeren ve işlemden sonra hiçbir sayının dışına çıkamayacağı bir aralık bulabilir misin? Böyle bir aralık neyi kanıtlar?",
    steps: [
      "f(x) = x² − 1,5 yaz. Sabit nokta denklemi α² − α − 1,5 = 0 verir; pozitif kök α = (1 + √7)/2 ≈ 1,8228756555.",
      "I = [−α, α] seç. x ∈ I ise 0 ≤ x² ≤ α²; böylece −1,5 ≤ f(x) ≤ α² − 1,5 = α.",
      "−1,5 ≥ −α olduğundan [−1,5, α] ⊆ I. Demek ki f(I) ⊆ I. 0 ∈ I olduğuna göre tümevarım her n için xₙ ∈ I verir.",
      "İlk adımlar 0 → −1,5 → 0,75 → −0,9375 → −0,62109375'tir. İleri geri sıçramaları sınırlılığa engel değildir; kanıt tek bir limite yaklaşmalarını gerektirmedi.",
      "Gerçek eksendeki sınır sekmesinde Gerçek parametre c'yi −1,5000 yap. Kuramsal karar M içinde, diskriminant 7,0000, α = 1,822876 olur. 1000 adımlık hesapta kaçış görülmemesi kanıtla uyumludur; kanıtın yerine geçmez.",
    ],
    result: "β ≈ 1,82288 alındığında 0, [−β; β] aralığındadır. z bu aralıktaysa z² − 1,5 değerinin en küçüğü −1,5, en büyüğü β² − 1,5 = β olur. Böylece bir sonraki adım da aralıkta kalır. Bu gerekçe her adıma uygulanabildiği için c = −1,5’in Mandelbrot kümesinde olduğu sonlu sayıda noktayı çizmekten daha güçlü bir dayanağa kavuşur.",
  },
  misconceptions: [
    { myth: "Koyu renk, noktanın kümede olduğunu kesin gösterir.", truth: "Genel durumda yalnız N adımda kaçış görülmediğini gösterir. c = 0,2501 için N = 100 yetmez, kaçış 312'de gelir. Tam üyelik bazı özel noktalarda cebirle veya gerçek eksende koruyan aralıkla ayrıca kanıtlanabilir." },
    { myth: "|z| = 2 olunca kaçış tamamdır.", truth: "Koşul |z| > 2'dir. c = −2, 2'de sabit kalan bir yörünge verir; eşitliği kaçış saymak kümenin bu gerçek uç noktasını yanlış dışlar." },
    { myth: "Mandelbrot resmindeki noktalar tek bir parçacığın yoludur.", truth: "Harita c parametrelerini gösterir. Her pikselde z₀ = 0'dan ayrı bir yörünge hesaplanır. Tek bir yolun z değerleri Sıfırın yolculuğu sekmesindedir; orada bile çizgiler fiziksel bir hareket değildir." },
    { myth: "Sınırlı yörünge sonunda durmalı veya tek bir değere yakınsamalıdır.", truth: "c = −1 iki değer arasında dolaşır; c = i iki geçici adımdan sonra başka bir iki döngüye girer. Sınırlılık, değerlerin ortak bir sonlu sınır içinde kalmasını ister." },
  ],
  glossary: [
    { term: "Parametre c", definition: "Bir yörünge boyunca sabit tutulan ve z² ifadesine her adımda eklenen karmaşık sayı." },
    { term: "Yörünge", definition: "Bir başlangıçtan aynı dönüşümün tekrar uygulanmasıyla elde edilen sıralı değerler dizisi." },
    { term: "Sınırlı dizi", definition: "Bütün terimlerinin mutlak değerleri ortak bir sonlu üst sınırı aşmayan dizi." },
    { term: "Kaçış adımı", definition: "Bu sayfada z₀ = 0 yörüngesinin |zₙ| > 2 koşulunu ilk sağladığı n değeri." },
    { term: "Kritik nokta", definition: "Karmaşık türevin sıfır olduğu nokta; z² + c için tek sonlu kritik nokta z = 0'dır." },
    { term: "Koruyan aralık", definition: "Dönüşüm altındaki görüntüsü kendisinin içinde kalan gerçek sayı aralığı." },
    { term: "Sabit nokta", definition: "Dönüşümün yerini değiştirmediği, f(z) = z eşitliğini sağlayan nokta." },
    { term: "Hausdorff boyutu", definition: "Bir kümenin giderek küçük örtülerle ölçülmesindeki ölçek davranışını tanımlayan, tam sayı olmak zorunda olmayan boyut kavramı." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Karmaşık Analiz</strong>'de f_c'(z) = 2z olduğu için 0 bir <strong>kritik noktadır</strong>; Mandelbrot tanımında seçilmesi rastgele değildir. z² + c ailesinde bu kritik yörüngenin sınırlılığı, dolu Julia kümesinin bağlantılılığıyla eşdeğerdir. Böylece bir parametre düzlemi, ayrı ayrı dinamik düzlemlerin geometrisini sınıflandırır. Bu özel ikinci derece aileye ait sonucu, her fonksiyon için yalnız tek bir başlangıcı denemenin yeterli olduğu biçiminde genellememek gerekir.",
      "<strong>Dinamik Sistemler</strong>'de sabit nokta w için w² + c = w, yerel çarpan için λ = f_c'(w) = 2w yazılır. |λ| < 1 yakın noktaları çeker, |λ| > 1 iter; |λ| = 1 bu basit testle karara bağlanmaz. w = λ/2 yerine konursa c = λ/2 − λ²/4 çıkar: |λ| = 1 çemberinin parametre düzlemindeki görüntüsü ana kardiyoidin sınırını verir. Gerçek sağ uç λ = 1 için c = 1/4'tür. Gerçek eksen kanıtındaki eşik böylece yerel kararlılık ve karmaşık parametre geometrisiyle buluşur; sayfadaki sonlu yörüngeler bu bağı araştırmanın başlangıcıdır.",
    ],
    topics: ["Karmaşık fonksiyonların iterasyonu", "Kritik yörüngeler", "Koruyan kümeler ve tümevarım", "Sabit nokta çarpanları", "Julia kümeleri ve bağlantılılık", "Sayısal hesap ile matematiksel kanıt"],
  },
  quiz: [
    { question: "c = 1 için 0 → 1 → 2 → 5 yolunda ilk kaçış hangi adımdadır?", options: ["n = 1; ilk sayı sıfır değil", "n = 2; mutlak değer 2 oldu", "n = 3; mutlak değer ilk kez 2'yi aştı", "n = 4; başlangıç da bir dönüşümdür"], answer: 2, explanation: "Başlangıç n = 0'dır. n = 2'de eşitlik vardır; kaçış ancak n = 3'te 5 ile görünür. Her z² + c uygulaması bir adım sayılır." },
    { question: "N = 100'de kaçış görülmeyen bir noktada N = 500'e geçince ilk kaçış 312 çıkıyor. Ne değişti?", options: ["c parametresi kendiliğinden değişti", "İlk 100 adım başka bir yörüngeye dönüştü", "Kümenin tanımı değişti", "Aynı yörüngenin daha uzun bir kısmı hesaplandı"], answer: 3, explanation: "Bütçe kuralı değiştirmez. İlk yüz adım aynıdır; daha sonraki kaçış önceden hesaplanmıyordu. Koyu renk üyelik sertifikası olmadığı için bir çelişki yoktur." },
    { question: "0 ∈ I ve f_c(I) ⊆ I olan sınırlı bir aralık bulmak neyi kanıtlar?", options: ["Sıfırın bütün yörüngesi sınırlıdır", "Bütün yörüngeler bir sabit noktaya yakınsar", "Her karmaşık c Mandelbrot kümesindedir", "Yörüngenin dönemi tam 2'dir"], answer: 0, explanation: "0 içeride başlar, içerideki her nokta yine içeri gider. Tümevarım bütün adımları kapsar. Bu mantık yakınsamayı veya belirli bir dönemi ayrıca kanıtlamaz." },
  ],
  next: [
    { href: "julia-fraktali.html", title: "Julia Kümeleri", why: "c'yi sabit bırakıp başlangıç noktalarını değiştir; parametre haritasının sınıflandırdığı dinamik düzlemleri karşılaştır." },
    { href: "karmasik-sayilar.html", title: "Karmaşık Sayılar", why: "Kare alma, açı katlama ve ötelemenin cebir ile düzlem geometrisini birlikte incele." },
    { href: "collatz.html", title: "Collatz", why: "Başka bir basit yinelemede sonlu hesap ile bütün başlangıçlar için kanıt arasındaki farkı araştır." },
    { href: "mandelbrot+lorenz.html", title: "Harita ve Akış", why: "Karesel haritanın bir sonraki noktasıyla Lorenz'in anlık türevini ayır; iki tam çözüm üzerinden hesapları sına." },
  ],
  sources: [
    { title: "MIT OCW · Mandelbrot hesabı", url: "https://ocw.mit.edu/courses/18-s997-introduction-to-matlab-programming-fall-2011/pages/fractals-and-chaos/truth-statements-and-logical-indexing/", note: "z₀ = 0 ile iterasyon, parametre örnekleme ve sonlu hesap; resmin sayısal kuruluşu." },
    { title: "Robert L. Devaney · The Mandelbrot Set", url: "https://math.bu.edu/DYSYS/FRACGEOM/node2.html", note: "Boston University ders kaynağı; kritik yörünge, parametre/dinamik düzlem ayrımı ve Julia kümeleriyle bağlantı." },
    { title: "Gaston Julia · 1918 tarihli özgün makale", url: "https://www.numdam.org/item/JMPA_1918_8_1__47_0/", note: "Rasyonel fonksiyonların iterasyonu üzerine Mémoire; tarihsel birincil kaynak, Fransızca." },
    { title: "Mitsuhiro Shishikura · Mandelbrot sınırının boyutu", url: "https://arxiv.org/abs/math/9201282", note: "Sınırın Hausdorff boyutunun 2 olduğu teorem; 1991 ön baskısı, 1998 Annals of Mathematics yayınıyla karıştırılmamalı." },
  ],
  revision: "Aralık 2026",
};
