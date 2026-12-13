window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gorsel-sanatlar-ve-kompozisyon"] = {
  slug: "gorsel-sanatlar-ve-kompozisyon",
  predict: "Kare uzaklaştıkça denge işareti kareye mi yoksa daireye mi daha yakın duracak?",
  transfer: {
    prompt: "Bir afişin solunda küçük ama parlak, sağında geniş ama soluk bir leke var. İkisi merkezden eşit uzaklıkta. Afişin dengeli görüneceğini söyleyebilir misin?",
    answer: "İki lekenin görsel ağırlıkları eşitse merkez çevresindeki etkileri dengelenir. Alan ve karşıtlık ise ağırlığı farklı yönlerde etkileyebilir. Birinin parlaklığını azaltıp denge algının hangi yana kaydığına bakabilirsin."
  },
  title: "Görsel Sanatlar ve Kompozisyon: Işık, Bakış ve Geometri",
  field: "Sanat ve Müzik",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Tuvalde nereye baktığını, ışığın formu nasıl okuttuğunu ve çizgilerin gözü nereye taşıdığını ölçmek için üç öğretim göstergesi kullan: ağırlık merkezi, Lambert gölge modeli ve bakış hizası.",
  hook:
    "İki biçimden biri gözüne daha ağır geliyor. Bu biçimi çerçevenin sağına doğru kaydırırsan resmin denge noktası nerede kalır?",
  bigIdea: "Bir resme baktığında gözün önce nereye gider? Görsel ağırlığın dağılımı, aydınlık ve karanlık bölgeler arasındaki fark, bakışlar ve yönlendirici çizgiler bu soruyu üç ayrı açıdan incelemene yardım eder.",
  story: [
    "Çerçeveyi üç eş parçaya bölen ızgaranın fotoğraf ve resim derslerinde standart bir çizim aracı olduğu uzun süredir bilinir; İngilizce kaynaklarda <em>rule of thirds</em> adıyla anılan düzen, geçmişte baskı ve kamera tercihlerine kadar uzanan anlatımlarla anılır, ancak sayfa hiçbir tabloyu kopyalamaz, yalnızca geometrik kavşakları çizer. Klasik çizim eğitimi ise ışığı bir hacim aracı olarak öğretir: John Ruskin'in 1857 tarihli <em>The Elements of Drawing</em> metni, gölgenin formu nasıl okuttuğunu adım adım anlatır; Project Gutenberg'de açık olarak yayımlanır ve sayfadaki Lambert öğretim modeli bu geleneğin sayısallaştırılmış bir kesitidir.",
    "Rönesans atölyelerinde <strong>chiaroscuro</strong> (ışık–gölge kontrastı) kütlenin okunurluğunu artırmak için kullanıldı; müzeler bugün aynı terimi koleksiyonlarında arama anahtarı olarak sunar. Buradaki küre ve blok formları tam fiziksel render değil, yalnızca tek ana ışık, dolgu ve ortam bileşenlerinden oluşan bir öğretim hesabıdır: I = Iₐ + Iₖ max(0, n·L<sub>k</sub>) + (Iₖ·r) max(0, n·L<sub>f</sub>).",
    "Üçüncü katman bakış yönüdür. Portredeki göz teması, sinemada kurgu sürekliliği ve reklam kadrajında ok yönleri aynı geometrik soruya bağlanır: izleyicinin bakışı konuyla ne kadar hizalanır ve çizgiler ne kadar uzun bir yol çizer? Sayfa tek bir izleyici varsayar; kültürel okuma farkları ölçülmez.",
  ],
  core: [
    {
      heading: "Ağırlıklı centroid: çerçevedeki görsel ağırlık merkezi",
      body:
        "Her konu işaretçisi bir konum (xᵢ, yᵢ) ve pozitif bir öğretim ağırlığı wᵢ taşır. Centroid C = (Σ wᵢ xᵢ / Σ wᵢ, Σ wᵢ yᵢ / Σ wᵢ) tüm «ağır» noktaların kaydığı yerdir; konu sayısı kaydırıcısı veya tuvalde sürükleme bu koordinatları değiştirir. Varsayılanda iki konu (ağırlıklar 2 ve 3) centroidi (448; 222) px civarına taşır; çerçeve merkezi (320; 240) px'tir.",
      formula: "C = (Σ wᵢ xᵢ / Σ wᵢ, Σ wᵢ yᵢ / Σ wᵢ)",
      formulaNote: "Piksel uzunluğu W, H ile ölçülür. Ağırlık wᵢ birimdir, renk veya anlam taşımaz.",
    },
    {
      heading: "Denge skoru: merkeze mi, üçler kavşağına mı yakınsın?",
      body:
        "dₘ centroid ile çerçeve ortası arasındaki uzaklık, d₃ centroid ile dört üçler kavşağından en yakını arasındaki uzaklıktır. Öğretim göstergesi (1/d₃) / ((1/dₘ) + (1/d₃)) değerini verir; 1'e yakınsa centroid kavşaklara göre merkeze göre daha yakındır. Bu skor klasik kompozisyon dersinin yerine geçmez; kaydırıcıyı oynayınca nasıl tepki verdiğini görürsün.",
      formula: "denge (öğretim) = (1/d₃) / ((1/dₘ) + (1/d₃))",
      formulaNote: "Varsayılan W = 640 px, H = 480 px ile dₘ ≈ 129,3 px, d₃ ≈ 65,3 px, skor ≈ 0,664.",
    },
    {
      heading: "Lambert öğretim modeli ve kontrast oranı",
      body:
        "Kürede yüzey normale <span class=hat>n</span> birim kürede hesaplanır; blokta yalnızca ön yüz aydınlanır. Kontrast oranı örnek ızgarasında parlaklığın en büyük değerinin en küçüğe bölümüdür; aydınlık payı eşik Iₐ + 0,15·Iₖ üstündeki piksel yüzdesidir. Varsayılan kürede kontrast ≈ 8,58, aydınlık pay ≈ %97,9, ortalama parlaklık ≈ 0,517.",
      formula: "I = Iₐ + Iₖ max(0, <span class=hat>n</span>·<span class=hat>L</span><sub>k</sub>) + (Iₖ·r) max(0, <span class=hat>n</span>·<span class=hat>L</span><sub>f</sub>)",
      formulaNote: "θ, normale ile ışık yönü arasındaki açıdır. Renk, yumuşak gölge kenarı ve çoklu yansıma yoktur.",
    },
    {
      heading: "Rehberlik gücü: hizalanma ile hat uzunluğu",
      body:
        "Bakış vektörü (başlangıç→hedef) ile (başlangıç→konu) yönleri arasındaki açı Δα'dır. Yönlendirici kırık çizginin toplam uzunluğu L, referans L_ref = çerçeve köşegeni/2 ile karşılaştırılır. Öğretim skoru 0,55·cos(Δα) + 0,45·min(1, L/L_ref) ile sınırlanır; varsayılanda rehberlik ≈ 0,869, hizalanma ≈ 1,4°, çizgi uzunluğu ≈ 283,3 px.",
      formula: "rehberlik (öğretim) = 0,55·cos(Δα) + 0,45·min(1, L/L_ref)",
      formulaNote: "cos(Δα) negatifse sıfıra kırpılır. Bakış sahnesi sabit 640×480 px ölçeğinde çizilir.",
    },
    {
      heading: "Atölye: denge + yatay simetri",
      body:
        "Kayıtlı atölye tek ağır konuyu x ≈ 0,78W'de başlatır ve üç müdahaleyi karşılaştırır: sola kaydırma, karşı ağırlık, kırpma. Model skoru 0,45·denge + 0,55·yatay simetri verir; kırpma seçeneği aynı ağırlık dağılımında kaldığı için 0,78 ile çarpılır. Çekirdekte en yüksek skor konuyu sol üçte bir kavşağına taşımaktır.",
      formula: "atölye = min(1, 0,45·denge + 0,55·(1 − |x<sub>c</sub>−W/2|/(W/2)))",
      formulaNote: "x<sub>c</sub> centroidin yatay koordinatıdır. Bu birleşik skor da öğretim amaçlıdır.",
    },
  ],
  lab: {
    intro:
      "<a href='#kompozisyon-denge-atolyesi'>Kompozisyon denge atölyesinde</a> tahminini kaydet ve model skorlarıyla karşılaştır. Laboratuvar üç sekmedir: <strong>01 · Üçler kuralı</strong>, <strong>02 · Işık ve gölge</strong>, <strong>03 · Bakış ve çizgiler</strong>; her sekmede <strong>Sıfırla</strong> vardır ve odak sekmedeyken R tuşu varsayılanlara döndürür. Ok/Home/End sekmeler arasında gezer. Üçler sekmesinde konuları tuvalde sürükleyebilirsin (<code>AcelyaTouch.guard</code>). Kartlardaki denge skoru, kontrast oranı ve rehberlik gücü öğretim göstergeleridir; sayılar ondalık virgülle yazılır.",
    experiments: [
      {
        title: "Ağırlık merkezi sağa yığılınca denge skoru ne olur?",
        predict: "Varsayılan iki konu yerleşiminde denge skoru (öğretim) 0,5 civarında mı, yoksa merkeze göre daha yüksek bir değerde mi?",
        do: "01 · Üçler kuralı sekmesinde varsayılanı oku (W = 640 px, H = 480 px, iki konu). Sonra konu 2'nin yatay ve dikey kaydırıcılarını 0,50'ye getir (merkez). Ardından <strong>Kavşaklara oturt</strong> düğmesine basıp yeniden oku.",
        observe:
          "Varsayılanda denge skoru ≈ 0,664, merkeze uzaklık ≈ 129,3 px, en yakın kavşak mesafesi ≈ 65,3 px, konulardan en küçük kavşak mesafesi ≈ 2,7 px. Konu 2 merkezdeyken skor ≈ 0,408, merkeze uzaklık ≈ 54,4 px. Kavşaklara oturt sonrası skor ≈ 0,200, merkeze uzaklık ≈ 26,7 px; durum metni orta veya düşük skor uyarısına döner.",
        explain:
          "Ağır konu (w = 3) sağa çekildiğinde centroid merkeze göre kavşaklardan uzaklaşabilir; skor düşer. Kavşaklara oturt konuları kavşaklara yaslar ama centroid ikisinin ağırlıklı ortası olduğundan kavşak dışında kalır; bu yüzden skor her zaman 1 olmaz. Skor, merkeze yakınlık ile kavşak yakınlığının göreli yarışını ölçer.",
      },
      {
        title: "Dolgu oranı kontrastı nasıl yumuşatır?",
        predict: "Dolgu oranı If/Ik sıfıra inince kontrast oranı artar mı, azalır mı?",
        do: "02 · Işık ve gölge sekmesinde varsayılan küreyi oku (ana açı 315°, Ik = 0,85, dolgu 0,35, ortam 0,08). <strong>Dolgu oranı</strong> kaydırıcısını 0'a indir; sonra form menüsünden <strong>Yüz blok</strong> seç.",
        observe:
          "Varsayılan kürede kontrast oranı ≈ 8,58 (max/min kartında), aydınlık pay ≈ %97,9, ortalama parlaklık ≈ 0,517. Dolgu 0 iken kontrast ≈ 11,62. Blok formunda kontrast ≈ 1,00 ve aydınlık pay %100; yalnız ön yüz örneklenir.",
        explain:
          "Dolgu zayıf ışık yönünden gelen ikinci bileşendir; kaldırınca gölge tarafı koyulaşır ve max/min oranı büyür. Blokta yan yüzler modele dahil değil; tek düzlemde kontrast öğretim olarak çöker. Tarihsel atölyelerde dolgu, chiaroscuro'yu okunur tutmak için kullanılır.",
      },
      {
        title: "Mükemmel hizalanma her zaman en yüksek rehberlik değil mi?",
        predict: "<strong>Bakışı konuya hizala</strong> düğmesine basınca rehberlik gücü (öğretim) artar mı?",
        do: "03 · Bakış ve çizgiler sekmesinde varsayılanı oku. <strong>Bakışı konuya hizala</strong>'ya bas. Ardından kırık çizgi bükümünü −0,40'a getir.",
        observe:
          "Varsayılanda rehberlik ≈ 0,869, hizalanma ≈ 1,4°, çizgi uzunluğu ≈ 283,3 px. Hizalama sonrası hizalanma ≈ 0°, rehberlik ≈ 0,833, bakış uzunluğu kısalır (≈ 224,0 px). Büküm −0,40'ta çizgi uzunluğu ≈ 463,1 px'ye çıkar ve rehberlik 1,000'e yaklaşır (üst sınıra çarpar).",
        explain:
          "Skor hem cos(Δα) hem hat uzunluğunu tartar. Hizala açıyı sıfırlar ama hedef noktasını konu doğrultusuna çekerek bakışı kısaltabilir; uzunluk payı düşerse toplam skor azalabilir. Büküm uzunluğu artırınca ikinci terim baskınlaşır. Bu, çizgi kompozisyonunun yalnızca «doğru açı» değil mesafe meselesi olduğunu gösterir.",
      },
      {
        title: "Atölyede hangi müdahale modeli kazanır?",
        predict: "Sağa yığılmış tek konuda kırpma mı, sola kaydırma mı daha yüksek atölye skoru verir?",
        do: "<a href='#kompozisyon-denge-atolyesi'>Kompozisyon denge atölyesinde</a> «Ana konuyu sola kaydır» seçeneğini işaretle, kısa bir gerekçe yaz ve gönder. Karşılaştırma tablosunda üç müdahalenin skorlarını oku; ardından «Üçler kuralı laboratuvarını aç» ile centroidi canlı izle.",
        observe:
          "Modelde hareket skoru en yüksektir (≈ 0,817), karşı ağırlık ≈ 0,587, kırpma cezalı ≈ 0,422. Başlangıç senaryosunda centroid x ≈ 0,78W ve denge skoru ≈ 0,664 okunur. Doğru seçim «Ana konuyu sola kaydır» ile örtüşür.",
        explain:
          "Sola kaydırma centroidi sol üçte bir kavşağına yaklaştırır; hem denge hem yatay simetri artar. Karşı ağırlık dengeyi kısmen düzeltir ama simetri tam olmaz. Kırpma kadrajı daraltır; modelde ağırlık dağılımı değişmediği için skor 0,78 ile çarpılır.",
      },
    ],
  },
  wow: [
    {
      title: "Dört kavşak, sonsuz kadraj",
      body:
        "Üçler ızgarası çerçeveyi dört güçlü kavşak noktasında birleştirir; sayfa centroidin bu dördüne olan en kısa mesafesini piksel olarak gösterir. En geniş çerçevede (900×480 px) aynı normalize konumlar daha büyük piksel uzaklıkları üretir; skor ölçeğe duyarlıdır.",
    },
    {
      title: "Dolgu, gölgeyi okutur",
      body:
        "Aynı ana ışıkta dolgu oranını sıfırlamak kontrast oranını yaklaşık 8,58'den 11,62'ye yükseltir; bu, atölyede gölgeyi tamamen yutmak yerine okunaklı bırakma pratiğinin sayısal bir karikatürüdür.",
    },
    {
      title: "Bakış neredeyse tam hizalı",
      body:
        "Varsayılan sahnede bakış ile konu yönü arasında yalnızca ≈ 1,4° fark vardır; yine de rehberlik 1,000 değil, çünkü formül hat uzunluğunu da 0,45 ağırlıkla katkıya katar.",
    },
  ],
  worked: {
    title: "İki konulu kadrajda denge skorunu el ile denetle",
    prompt:
      "W = 640 px, H = 480 px çerçevede konu 1: (0,67W, 0,33H, w = 2), konu 2: (0,72W, 0,55H, w = 3). Ağırlıklı centroid koordinatlarını, merkeze ve en yakın üçler kavşağına uzaklıkları ve denge skorunu (öğretim) hesapla. Sonucu sayfadaki kartlarla karşılaştır.",
    steps: [
      "Piksel konumları: (428,8; 158,4) ve (460,8; 264,0). Centroid: x = (2·428,8 + 3·460,8)/5 = 448,0 px, y = (2·158,4 + 3·264,0)/5 = 221,8 px.",
      "Merkez (320; 240). dₘ = √(128² + 18,2²) ≈ 129,3 px.",
      "Kavşaklar (213,3; 160), (426,7; 160), (213,3; 320), (426,7; 320). En küçük mesafe (426,7; 160)'a: d₃ ≈ √(21,3² + 61,8²) ≈ 65,3 px.",
      "1/dₘ ≈ 0,00773, 1/d₃ ≈ 0,01531. Denge = 0,01531/(0,00773 + 0,01531) ≈ 0,664.",
      "Üçler kuralı sekmesinde varsayılan yerleşimi aç. Ağırlık merkeziyle sağ üst kesişim arasındaki mesafeyi önce gözünle kestir, sonra 65,3 piksellik okumayla karşılaştır. Bu uzaklık 129,3 piksellik merkez uzaklığından küçük olduğu için modelin puanı 0,5’in üstündedir.",
    ],
    result:
      "Ağırlık merkezi yaklaşık (448,0; 221,8) pikseldir. En yakın üçler kesişimine 65,3, çerçevenin merkezine 129,3 piksel uzaklıktadır. Dolayısıyla yerleşim sağ üst kesişime daha yakındır. 0,664 puanı bu iki uzaklığın modeldeki karşılaştırmasıdır. Resmin estetik niteliğini tek sayıyla belirlemez.",
  },
  misconceptions: [
    {
      myth: "Üçler kuralı her resimde centroidi tam kavşağa oturtmalıdır.",
      truth:
        "Sayfadaki denge skoru yalnızca centroid ile merkez ve kavşaklar arasındaki uzaklık yarışını ölçer. Birden çok konu ve farklı ağırlıklar centroidi kavşak dışında bırakabilir; Kavşaklara oturt düğmesi bile skoru 0,200 gibi düşük bir değere indirebilir.",
    },
    {
      myth: "Kontrast oranı ne kadar yüksekse kompozisyon o kadar iyidir.",
      truth:
        "Kontrast burada max/min parlaklık oranıdır; dolgu sıfırlandığında artar ama gölge okunabilirliği azalabilir. Blok formunda kontrast 1,00'a düşer çünkü model tek yüz örnekler. Öğretim göstergesi sanat kurallarının yerine geçmez.",
    },
    {
      myth: "Bakış çizgisi konuya baktıysa rehberlik gücü otomatik olarak 1'dir.",
      truth:
        "Rehberlik 0,55·cos(Δα) + 0,45·min(1, L/L_ref) ile sınırlanır. Hizalanma 0° olsa bile kısa bakış veya kısa yönlendirici hat skoru düşürür; uzun kırık çizgi skoru yükseltebilir.",
    },
  ],
  glossary: [
    { term: "Üçler kuralı", definition: "Çerçeveyi üç eş parçaya bölen ızgara; kavşaklar güçlü yerleşim adayları olarak çizilir." },
    { term: "Ağırlıklı centroid", definition: "Konu konumlarının görsel ağırlıklarla alınmış ortalaması; çerçevedeki ağırlık merkezi." },
    { term: "Denge skoru (öğretim)", definition: "Centroidin merkeze ve en yakın üçler kavşağına uzaklıklarından türetilen 0…1 arası öğretim göstergesi." },
    { term: "Chiaroscuro", definition: "Işık ve gölge kontrastıyla hacim okutan resim geleneği; sayfada Lambert toplamıyla modellenir." },
    { term: "Lambert yansıması", definition: "Yüzey parlaklığının normale ile ışık yönü arasındaki açının kosinüsüyle orantılı olduğu öğretim modeli." },
    { term: "Rehberlik gücü (öğretim)", definition: "Bakış hizası ile yönlendirici çizgi uzunluğunun birleşik öğretim skoru." },
    { term: "Bakış hattı", definition: "İzleyici konumundan hedefe giden yön; konu ile arasındaki açı hizalanma kartında derece olarak okunur." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Lineer cebir</strong> ve <strong>istatistik</strong>te ağırlıklı ortalama vektörün koordinatları, sayfadaki centroidin aynısıdır; Σ wᵢ büyüdükçe yeni konular merkezi daha az kaydırır. Uzaklık oranları ise optimizasyonda sık kullanılan ters uzaklık (1/d) ağırlıklarının sezgisel bir örneğidir.",
      "<strong>Bilgisayar grafikleri</strong> derslerinde Lambert ve çoklu ışık tam render pipeline'ına girer; buradaki model yalnızca difüz bileşenin tek ışıkla kesitidir. <strong>Görsel algı</strong> ve <strong>sinematografi</strong>nde bakış yönü, kadraj ve montaj sürekliliği aynı geometrik dilin devamıdır; sayfa tek izleyici varsayımını açıkça sınırlar.",
    ],
    topics: ["Ağırlıklı ortalama", "Uzayda mesafe ve norm", "Difüz aydınlatma modeli", "Kontrast ölçümü", "Vektör hizası ve skaler çarpım", "Kompozisyon metrikleri"],
  },
  quiz: [
    {
      question: "Varsayılan iki konulu 640×480 çerçevede denge skoru (öğretim) yaklaşık kaçtır?",
      options: ["0,200", "0,408", "0,664", "0,981"],
      answer: 2,
      explanation: "Centroid sağa yığılıdır; d₃ ve dₘ oranı ≈ 0,664 verir. 0,408 merkeze çekilmiş konu 2 için, 0,200 Kavşaklara oturt sonrası, 0,981 tek konu varsayılanı içindir.",
    },
    {
      question: "Küre formunda dolgu oranını 0,35'ten 0'a indirince kontrast oranı yaklaşık nasıl değişir?",
      options: ["8,6'dan 11,6'ya yükselir", "8,6'dan 4,2'ye düşer", "Değişmez", "1,0'a iner"],
      answer: 0,
      explanation: "Dolgu gölgeyi aydınlatır; kaldırılınca min parlaklık düşer ve max/min büyür. 1,0 yalnızca blok formunda görülür.",
    },
    {
      question: "Kompozisyon denge atölyesinde model hangi müdahaleyi en yüksek skorla seçer?",
      options: ["Sağdan kırp", "Solda karşı ağırlık", "Ana konuyu sola kaydır", "Hiçbiri; hepsi eşit"],
      answer: 2,
      explanation: "workshopBalance sol üçte bir kavşağına taşımayı en yüksek skorlar; kırpma 0,78 çarpanı ile cezalandırılır.",
    },
  ],
  next: [
    { href: "perspektif-ve-simetri.html", title: "Perspektif ve Simetri: Kaçış Noktaları, Duvar Kâğıdı Grupları ve Girih", why: "Kadrajı derinliğe bağla: kaçış noktalarını ölç, anamorfizi düzelt, 17 duvar kâğıdı grubundan desen üret ve girih çokgenlerini dene." },
    { href: "renk-teorisi.html", title: "Renk: Kod, Işık ve Karışım", why: "Kompozisyona renk ağırlığı eklemek için kod–ışık ayrımını, iki karışım hesabını ve luminans eşiğini kur." },
    { href: "muzik-kurami-ve-akort.html", title: "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri", why: "Sanat ve Müzik alanında başka bir duyusal düzen: oranlar, perde ve zamanın ölçülmesi." },
    { href: "sinema-dili-ve-kurgu.html", title: "Sinema Dili ve Kurgu: Kare Hızı, Kadraj, 180° Kuralı ve Montaj", why: "Bakış hattı ve kadrajı hareketli görüntüde süreklilik ve montaj kurallarıyla genişlet." },
  ],
  sources: [
    { title: "Met Museum · composition", url: "https://www.metmuseum.org/art/collection/search?q=composition+painting", note: "Kompozisyon terimiyle koleksiyon araması; sayfada görüntü gömülmez (İngilizce arayüz)." },
    { title: "Smithsonian · arts spotlight", url: "https://www.si.edu/spotlight/arts", note: "Smithsonian sanat koleksiyonlarına giriş; dış bağlantı yalnızca referans." },
    { title: "Wikipedia · Rule of thirds", url: "https://en.wikipedia.org/wiki/Rule_of_thirds", note: "Üçler kuralının tanımı ve fotoğraf/resim bağlamı (İngilizce)." },
    { title: "Wikipedia · Chiaroscuro", url: "https://en.wikipedia.org/wiki/Chiaroscuro", note: "Işık–gölge geleneğinin genel tarih özeti (İngilizce)." },
    { title: "Project Gutenberg · Ruskin, The Elements of Drawing", url: "https://www.gutenberg.org/ebooks/16500", note: "1857 çizim öğretimi metni; açık erişim, alıntı yapılmadan bağlantı verilir." },
  ],
  revision: "Aralık 2026",
};