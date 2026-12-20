window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["barnsley-egreltiotu"] = {
  "moments": {
    "Her biri %7": {
      "at": 334,
      "question": "İlk yüz kayıtta iki yan dalın toplamı beklediğin 14’e ne kadar yakın?",
      "description": "Sol dalda 6, sağda 9 kayıt var. Yüz seçimden 15’i yan dallara düştü. Sap sayacı hâlâ sıfır."
    },
    "Her biri %15": {
      "at": 334,
      "question": "Aynı yüz sayıyı kullandığında iki yan dalın toplamı 30 mu oldu?",
      "description": "Sol dalda 9, sağda 16 seçim var. Toplam 25 kayıt, beklenen sayıdan beş eksik."
    }
  },
  "slug": "barnsley-egreltiotu",
  "title": "Barnsley: Rastgele Seçimden Bir Yaprak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Yüz seçimde sapı hiç göremeyebilir misin? İki ayrı seçim dizisinde sapı çizen kurala kaç kez sıra geldiğini say.",
  "hook": "Yüz seçimde sapı hiç göremeyebilir misin? Bir eğreltiotu çiziyorsun. Sapı çizen kuralın her adımda seçilme olasılığı yüzde bir. Yüz adım sonra tek bir sap noktası yoksa çizim yanlış mı?",
  "predict": "Yan dalların payı %7’den %15’e çıktığında yaprağın hangi bölgelerinde daha çok iz görmeyi beklersin?",
  "transfer": {
    "prompt": "Her çizimde sap tam iki kez seçilmek zorunda olsaydı bu aynı model olur muydu?",
    "answer": "Hayır. İki seçim gerçekleştikten sonra yeni bir sap seçilemeyeceği için adımlar bağımsız kalmazdı."
  },
  "bigIdea": "Her adımda dört dönüşümden biri seçilir. Dönüşümler noktaların nerelere ulaşabileceğini, seçim olasılıklarıysa bu yerlere ne sıklıkla gidileceğini belirler.",
  "story": [
    "Önüne dört renk kalem koy. Bir renk sapı, biri ana gövdenin yukarısındaki büyük kopyayı, öteki ikisi yan dalları gösterecek. Her adımda bir renk seç, son noktanı o rengin kuralıyla yeni bir yere taşı ve küçük bir iz bırak. Bir sonraki adımda yalnızca bu son noktaya ihtiyacın var.",
    "Şimdi iki çizici aynı sayı listesini okusun. Bir sayıyı yorumlamak için ikisi de 0 ile 1 arasını dört parçaya bölsün. Birincinin sol ve sağ dala ayırdığı paylar %7’şer, ikincininkiler %15’er olsun. Örneğin 0,80 ilk çizicide ana kopyayı, ikincide sol dalı seçtirir. Aynı sayı iki farklı hareket doğurdu.",
    "İlk yüz kayıtta yan dallara 15 ve 25 nokta düştüğünü görürsün. Beklediğin 14 ve 30 ile aradaki farkı not et. On bin kayda ulaştığında bu kez sayıları toplam kayıt sayısına böl. Bir örneğin beklenen orana yakın çıkmasıyla bir sonraki örnekte tam aynı oranı garanti etmek arasında nasıl bir fark var?"
  ],
  "core": [
    {
      "heading": "Tek noktadan yaprağa",
      "body": "Bir başlangıç noktası seç. Seçilen kural bu noktayı kaydırır, döndürür veya küçültür. Sonuç bir sonraki işlemin girdisidir. Eski noktaları silmezsen yeni izlerin hangi bölgelerde biriktiğini görürsün.",
      "more": "Son noktadan yeni bir kopyaya",
      "further": [
        "<strong>Son noktadan yeni bir kopyaya</strong> Bir <strong>afin dönüşüm</strong> önce noktayı bir matrisle dönüştürür, sonra bir miktar kaydırır. Örneğin ana kopya kuralı (0, 0) noktasını (0, 1,6) konumuna taşır. Aynı kuralı bir kez daha uygularsan x = 0,04 × 1,6 = 0,064 ve y = 0,85 × 1,6 + 1,6 = 2,96 elde edersin. Her seçimin girdisi bir önceki seçimden kalan noktadır.",
        "fᵢ(z) = Aᵢz + bᵢ; zₙ₊₁ = fᵢₙ(zₙ)",
        "iₙ, n. geçişte seçilen kuraldır. Koordinatlar, matris katsayıları ve adım sayıları boyutsuzdur; n fiziksel zaman değildir. bᵢ bir öteleme vektörüdür.",
        "<strong>Alanı küçültmek, her uzaklığı küçültmez</strong> A = [[a, b], [c, d]] birim kareyi paralelkenara, tekil durumda ise doğru parçasına veya noktaya dönüştürür; alan çarpanı |ad − bc|'dir. Negatif determinant yönelimi ters çevirir. <strong>Kontraksiyon</strong> ise bütün nokta çiftlerinin uzaklığını, 1'den küçük ortak bir çarpanla sınırlar. Öklid uzaklığında bu çarpanın en küçüğü, A'nın en büyük tekil değeri σₘₐₓ'tır. diag(2; 0,2) alanı 0,4 katına indirir ama yatay uzaklıkları iki katına çıkarır: kontraksiyon değildir.",
        "Alan çarpanı = |det A|; ∥f(P) − f(Q)∥ ≤ σₘₐₓ(A) ∥P − Q∥",
        "Tekil değerler AᵀA'nın özdeğerlerinin karekökleridir. Bu dört kuralda σₘₐₓ sırasıyla 0,16; 0,85094; 0,34071; 0,37915'tir: hepsi 1'den küçük. Öteleme, iki noktanın farkında yok olur."
      ]
    },
    {
      "heading": "Alanı ve uzunluğu ayır",
      "body": "Bir dönüşüm bir kâğıt parçasını enine daraltıp boyuna uzatabilir. Toplam alanın küçülmesi her iki nokta arasındaki uzaklığın küçüldüğü anlamına gelmez. İki ayrı yönde ölçüm yaparak bunu sınayabilirsin.",
      "more": "Küme ile dağılım farklı nesnelerdir",
      "further": [
        "<strong>Küme ile dağılım farklı nesnelerdir</strong> Bu dört kontraktif harita, kendi görüntülerinin birleşimine eşit tek bir boş olmayan kompakt <strong>çekici küme</strong> K belirler. Kuralların her biri pozitif olasılıkla seçildiğinde ideal durağan dağılımın desteği bu K'dir; olasılıkları değiştirmek K'yi değiştirmez. Ancak bazı bölgeler daha sık ziyaret edilir. Bir olasılık sıfıra inince ilgili harita örneklemeye katılmaz; özgün K ile aynı destek garantisi artık yoktur.",
        "K = f₁(K) ∪ f₂(K) ∪ f₃(K) ∪ f₄(K)",
        "Destek, çevresindeki her açık komşuluğun pozitif olasılık aldığı noktalardan oluşur. K, genel afin görüntülerinden kurulur; her parçası aynı oranla küçülmüş bir benzerlik kopyası olmak zorunda değildir."
      ]
    },
    {
      "heading": "Yüz denemenin sürprizi",
      "body": "Sapın seçilmeme olasılığı bir adımda 0,99. Bağımsız seçimler yaptığında yüz kez üst üste seçilmeme olasılığı 0,99’un yüzüncü kuvvetidir. Bu değer yaklaşık %36,6 eder.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Bir seçimin olasılığı, bölgenin alanı değildir</strong> Klasik olasılıklar f₁,…,f₄ için (0,01; 0,85; 0,07; 0,07)'dir. N = 10.000 bağımsız seçimli ideal modelde f₂ sayımının beklentisi 8.500'dür; her sonlu denemenin tam bu sayıyı vermesi gerekmez. Renk son seçilen kuralı kodlar. Aynı piksele farklı adımlar düşebilir; seçim sayısı, ayrı bir yaprak bölgesinin alanını ölçmez. Sayfanın tohumlu üreteci de gerçek bağımsız rastgeleliğin yerine kullanılan tekrarlanabilir, deterministik bir hesap yöntemidir.",
        "pᵢ = wᵢ / ∑wⱼ; E[Cᵢ] = Npᵢ; gözlenen pay = Cᵢ / N",
        "wᵢ ≥ 0 ve ∑wᵢ > 0 gerekir. p ve paylar boyutsuzdur. İlk 100 dönüşüm kayda alınmaz; gösterilen N, bundan sonraki noktaların ve seçimlerin sayısıdır.",
        "<strong>Durağan ortalamayı çizmeden bulabilirsin</strong> İdeal modelde yeni kural mevcut noktadan bağımsız seçilsin. Durağan durumda noktanın beklenen konumu m değişmez. Beklentinin doğrusallığı m = ∑pᵢ(Aᵢm + bᵢ) verir. Ağırlıklı matris ve ötelemeyi hesaplayınca iki bilinmeyenli doğrusal sistem elde ederiz. Bu m, ideal ziyaret dağılımının ortalamasıdır; görüntüdeki sınırın veya kümenin geometrik alan merkezinin tanımı değildir.",
        "(I − ∑pᵢAᵢ)m = ∑pᵢbᵢ",
        "I birim matristir. Sayfa bu sistemi çözer ve örnek ortalamasına Öklid uzaklığını gösterir. Ardışık noktalar ilişkili olduğundan bağımsız örnekler için kullanılan σ/√N hata çubuğu doğrudan uygulanmaz.",
        "<strong>Eşit ağırlıklı bulutun merkezini hesapla</strong>",
        "Dört kurala da %25 pay ver. Noktalar uzun süre çizildiğinde ortalama konumları nereye yaklaşır? Önce iki bilinmeyenli bir denklem sistemiyle m = (mₓ, mᵧ) noktasını bul. Sonra 2026 tohumuyla üretilen 10.000 kaydın ortalamasıyla karşılaştır.",
        "Durağanlık ve yeni kuralın mevcut noktadan bağımsız seçilmesi, m = (∑pᵢAᵢ)m + ∑pᵢbᵢ verir. Matrisleri eşit ağırlıkla topla: ∑pᵢAᵢ = [[0,225; 0,015], [0,1125; 0,3675]], ∑pᵢbᵢ = (0; 0,91). Bu katsayılar dört kuralın aritmetik ortalamalarıdır.",
        "Bileşenleri yaz: 0,775mₓ − 0,015mᵧ = 0 ve −0,1125mₓ + 0,6325mᵧ = 0,91. İlk denklemden mₓ = (3/155)mᵧ çıkar.",
        "İkinci denklemde yerine koy: [0,6325 − 0,1125·(3/155)]mᵧ = 0,91. Buradan mᵧ = 2821/1954 ≈ 1,443705220; ardından mₓ = 273/9770 ≈ 0,027942682 bulunur.",
        "Olasılık ve yoğunluk sekmesini sıfırla. Eşit ağırlık, N = 10.000 ve tohum 2026 için örnek ortalaması yaklaşık (0,034615066; 1,399660964)'tür. Teoriye uzaklığı √[(0,034615066 − mₓ)² + (1,399660964 − mᵧ)²] ≈ 0,044546798; kartta 0,0445 görünür.",
        "Noktalar, alanın her yerinden eşit olasılıkla seçilmedi. Hesaplanan merkez ziyaret dağılımına aittir. Sonlu N ve başlangıç geçişi yüzünden örnek merkezinin teoriyle tam çakışması gerekmez; tek fark sayısı bir güven aralığı da değildir.",
        "Eşit olasılıklı dört kuralın durağan ortalaması (0,0279; 1,4437). Tohum 2026 ile 10.000 noktada ölçülen ortalama (0,0346; 1,3997) olur. Özellikle y koordinatındaki yaklaşık 0,044 birimlik farkı görebilirsin. Kuralların seçilme sıklığı noktaların nerede yoğunlaştığını etkiler."
      ]
    }
  ],
  "lab": {
    "intro": "Önce seyrek bir seçimden doğan farkı, ardından dönüşümlerin geometrisini incele.",
    "experiments": [
      {
        "title": "İlk yüz iz",
        "predict": "Yüz kayıtta sapın hiç görünmediği bir dizi olabilir mi?",
        "do": "Noktaları üret bölümünü sıfırla. Rastgele sayı tohumu 2026 kalsın; Kaydedilen nokta sayısı N'yi 100 yap. Seçim tablosunu oku. Sonra N = 10.000 seç ve Aynı tohumla üret'e iki kez bas. Son kurala göre renklendir'i aç; renkleri tablodaki son seçim sayılarıyla birlikte yorumla.",
        "observe": "İlk yüz hazırlık adımından sonra gelen yüz kayıtta sayılar sırasıyla 0, 85, 6 ve 9. Bu örnekte sap görülmedi. N’yi artırınca ilk yüz kayıt yerinde kalır, arkalarına yeni noktalar eklenir.",
        "explain": "Beklenen f₁ sayısı N = 100 için 1'dir; zorunlu sonuç değildir. Sonlu örnekte bir kuralın hiç seçilmemesi, ideal çekicide onun katkısının yokluğu demek değildir. N artınca aynı dizinin daha uzun bir öneki kullanılır. Bir belirli örneğin her hatasının her artışta azalacağı garantisi yoktur.",
        "id": "deney-yuz-secimde-kaybolan-sap"
      },
      {
        "title": "İki yönü ölç",
        "predict": "Alan küçülürken bir uzaklık büyüyebilir mi?",
        "do": "Afin dönüşümler bölümünü sıfırla; İncelenecek dönüşüm f₂, Girdi P: x = 1 ve y = 2 olur. Nokta, alan ve uzunluk kartlarını karşılaştır. Alan küçülmesi yeter mi? düğmesine bas. Son olarak menüden f₄ · sağ alt kopya'yı seç ve Yönelim kartını oku.",
        "observe": "f₂: f(P) = (0,9300; 3,2600), alan 0,7241 / 0,7241; iki uzunluk çarpanı da 0,85094. Karşı örnek: f(P) = (2,0000; 0,4000), alan 0,4000; uzunluk çarpanları 2,00000 ve 0,20000. f₄: f(P) = (0,4100; 1,1800), alan 0,1088; yönelim ters döner.",
        "explain": "Alan iki bağımsız yöndeki gerilmenin birleşimini ölçer; bir yöndeki büyümeyi diğerindeki güçlü küçülme gizleyebilir. f₄'ün det A = −0,1088 işareti yönelim değişimini, mutlak değeri alanı anlatır. Ötelemeler alanı ve nokta çiftlerinin uzaklığını değiştirmez.",
        "id": "deney-alan-kuculurken-bir-yon-buyuyebilir"
      },
      {
        "title": "Ağırlıkları değiştir",
        "predict": "Yaprağın sınırları benzer kalırken ortalama yükseklik değişir mi?",
        "do": "Olasılık ve yoğunluk bölümünü sıfırla: Ağırlık hazırı Eşit · 25, 25, 25, 25; her panelde N = 10.000 ve ortak tohum 2026. İki resimle dört ortalama kartını karşılaştır. Ardından Ağırlık hazırı'nı Klasik · 1, 85, 7, 7 yap; son olarak Sap ağırlıklı · 40, 40, 10, 10 seç.",
        "observe": "Eşit ağırlıkta seçili sayımlar 2.583, 2.423, 2.411, 2.583; örnek ortalaması (0,0346; 1,3997), durağan ortalama (0,0279; 1,4437), fark 0,0445'tir. Klasik başvuruda teori (0,7968; 6,1676), fark 0,0635. Klasik hazırı seçince iki örnek aynı olur. Sap ağırlıklıda teori (0,0422; 1,5371), örnek (0,0441; 1,4969)'dur.",
        "explain": "Bu üç hazırda bütün olasılıklar pozitiftir; ideal K aynı kalırken ziyaret dağılımı değişir. Aynı tohum aynı sayısal diziyi verir, fakat farklı seçim eşikleri farklı haritaları seçer. Sonlu resimde bazı ayrıntıların solması, tek başına ideal kümenin değiştiğini göstermez.",
        "id": "deney-ayni-cekici-farkli-ziyaret-ortalamasi"
      },
      {
        "title": "Tek kural bırak",
        "predict": "Hep aynı küçültücü dönüşümü uygularsan noktalar nerede toplanır?",
        "do": "Olasılık ve yoğunluk bölümünü sıfırla; Ağırlık hazırı'ndan Yalnız f₂ · 0, 100, 0, 0 seç. Nokta sayısı 10.000 ve tohum 2026 kalsın. Sonra f₁ ağırlığını 100, f₂ ağırlığını 0 yap; f₃ ve f₄ zaten 0'dır. Sayım, ortalama ve durum satırını incele.",
        "observe": "Yalnız f₂ için sayımlar 0, 10.000, 0, 0; örnek ve teori dört ondalıkta (2,6556; 9,9585), fark 0,0000 görünür. Gerçek hesapta ortalama farkı yaklaşık 5,52 × 10⁻¹⁰'dur. Yalnız f₁ bırakıldığında bütün kayıtlar (0; 0), seçim sayımları 10.000, 0, 0, 0 olur.",
        "explain": "Etkin sistem tek kontraktif haritaya düştü. f₂'nin sabit noktası (I − A₂)z = b₂ çözümü, yani (640/241; 2400/241)'dir. f₁'in sabit noktası orijindir; deney zaten oradan başlar. Pozitif olasılık koşulunu kaldırınca özgün eğreltiotu desteğinin korunması beklenemez. Dört ondalık gösterim küçük farkları sıfıra yuvarlar.",
        "id": "deney-dort-kuraldan-yalniz-biri-kalirsa"
      }
    ]
  },
  "wow": [
    {
      "title": "Sıfır alan, tek nokta demek değil",
      "body": "Sap kuralı f₁(x; y) = (0; 0,16y). Birim kareyi uzunluğu 0,16 olan bir doğru parçasına indirir: alan 0, ama bütün noktalar aynı yere gitmez. Örneğin (0; 0) ile (0; 1), aralarında 0,16 uzaklık kalacak biçimde dönüşür. Determinantın sıfır olması, matrisin tamamının sıfır olması değildir."
    },
    {
      "title": "Aynı seçimlerle başlangıç unutulur",
      "body": "İki farklı başlangıca aynı kural dizisini uygula. Bütün haritaların en büyük uzaklık çarpanı r = √0,7241 ≈ 0,850940656 olduğundan, 100 adım sonra aralarındaki uzaklık en çok r¹⁰⁰ ≈ 9,77 × 10⁻⁸ katına iner. Bu, tam aritmetikte bütün seçim dizileri için bir üst sınırdır. İlk 100 adımı atmanın neden yararlı olduğunu açıklar; sonlu örneğin tam durağan dağılım olduğunu kanıtlamaz."
    },
    {
      "title": "Yüz kayıtta sap nerede?",
      "body": "Her adımda sap kuralının seçilme olasılığı %1. Bağımsız yüz seçim boyunca sapın hiç çıkmama olasılığı 0,99’un yüzüncü kuvveti, yaklaşık %36,6. Yüz seçimde ortalama bir iz beklerken tek bir denemede hiç iz görmeyebilirsin."
    }
  ],
  "worked": {
    "title": "İki yüz seçim",
    "prompt": "İki yüz bağımsız seçimde sap kuralı için beklenen sayı kaçtır? Hiç seçilmemesi mümkün mü?",
    "steps": [
      "Her seçimin katkısı 0,01. İki yüz seçimde beklenti 2.",
      "Yüz seçimde hiç sap görmeme olasılığı yaklaşık 0,366.",
      "İki yüz seçim için 0,366 × 0,366 ≈ 0,134 olur."
    ],
    "result": "Yaklaşık %13,4 olasılıkla sap seçilmez. İki sayısı bir ortalamadır."
  },
  "misconceptions": [
    {
      "myth": "Alanı küçülen her afin harita kontraksiyondur.",
      "truth": "diag(2; 0,2) alanı 0,4 ile çarpar ama yatay uzaklıkları ikiye katlar. Öklid uzaklığında kontraksiyonu en büyük tekil değerin 1'den küçük olmasıyla denetleriz."
    },
    {
      "myth": "%85 olasılık, yaprağın alanının %85'i demektir.",
      "truth": "Bu sayı f₂'nin seçilme olasılığıdır. Son kuralın sayımı, noktaların konum dağılımı ve geometrik alan farklı niceliklerdir. Piksel üst üste binmeleri de görüntünün koyuluğunu etkiler."
    },
    {
      "myth": "Olasılıkları nasıl değiştirirsem değiştireyim aynı destek kalır.",
      "truth": "Dört kuralın hepsi pozitif olasılıkla seçilirken aynı ideal K desteği korunur. Sıfır ağırlık ilgili kuralı etkin sistemden çıkarır; aynı destek garantisi kalkar. Yalnız f₂ örneğinde çekici tek sabit noktadır."
    },
    {
      "myth": "Bu resim gerçek eğreltiotunun nasıl büyüdüğünü açıklar.",
      "truth": "Bu matematiksel model bir yaprağı andırır; biyolojik mekanizma içermez. Sonlu çizim ideal çekicinin tamamı değildir. Ayrıca genel afin dönüşümlerin determinantlarını bir benzerlik-boyutu formülüne yerleştirmek geçerli olmaz."
    }
  ],
  "glossary": [
    {
      "term": "Afin dönüşüm",
      "definition": "Bir doğrusal dönüşüme öteleme ekleyen kural: f(z) = Az + b."
    },
    {
      "term": "Kontraksiyon",
      "definition": "Bütün nokta çiftlerinin uzaklığını 1'den küçük ortak bir katsayıyla sınırlayan dönüşüm."
    },
    {
      "term": "Yinelenen fonksiyon sistemi (IFS)",
      "definition": "Aynı uzay üzerinde tekrar tekrar uygulanan sonlu bir dönüşüm ailesi; burada dört kontraktif afin harita."
    },
    {
      "term": "Çekici küme",
      "definition": "Bu sistemde kendi görüntülerinin birleşimine eşit, boş olmayan tek kompakt küme K."
    },
    {
      "term": "Tekil değer",
      "definition": "Bir matrisin doğrultular boyunca uzunluk değişimini anlatan çarpan; AᵀA özdeğerlerinin karekökleriyle bulunur."
    },
    {
      "term": "Durağan dağılım",
      "definition": "Rastgele dönüşümün bir adımı uygulandığında değişmeden kalan olasılık dağılımı."
    },
    {
      "term": "Destek",
      "definition": "Her açık komşuluğu pozitif olasılığa sahip noktaların oluşturduğu kapalı küme."
    },
    {
      "term": "Tohum",
      "definition": "Sözde rastgele sayı üretecinin başlangıç durumunu belirleyen sayı; aynı hesap koşullarında deneyi tekrarlanabilir yapar."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Lineer Cebir</strong> dersinde matris sütunları, determinant ve tekil değerleri aynı şekil üzerinde okuyabilirsin. f₂ özel olarak dönme ve eş ölçekli küçülmedir: A₂ᵀA₂ = 0,7241I. Bu yüzden her yöndeki uzunluk çarpanı √0,7241'dir. f₃ ve f₄ için iki tekil değer farklıdır; çember elipse dönüşür. Alanın çarpanı tekil değerlerin çarpımıdır, yönelimin işareti ise determinantta saklıdır.",
      "<strong>Olasılık</strong> ve <strong>Sayısal Analiz</strong> derslerinde, kuralların bağımsız seçildiği ideal modeli bir Markov süreci olarak incelersin: sonraki noktanın dağılımını mevcut nokta ve sabit seçim olasılıkları belirler. Durağan ortalama denklemi, sonsuz dağılım sorusunun iki sayıya indirgenebilen bir parçasıdır. Kontraksiyon teoremleri geometrik varlığı sağlar; sonlu örnek, başlangıç geçişi ve aritmetik hatası ayrıca denetlenir. Benzerlik dönüşümleri için boyut bağıntılarının ek koşulları vardır; bu genel afin aileye otomatik taşınmazlar."
    ],
    "topics": [
      "Afin dönüşümler",
      "Determinant ve yönelim",
      "Tekil değerler ve matris normu",
      "Kontraksiyonlar",
      "Markov süreçleri",
      "Durağan beklenti",
      "Bağımlı örnekler ve sayısal hata"
    ]
  },
  "quiz": [
    {
      "question": "Her adımda sap olasılığı %1 ise 500 seçimde beklenen sayı kaçtır?",
      "options": [
        "1 seçim",
        "5 seçim",
        "50 seçim",
        "100 seçim"
      ],
      "answer": 1,
      "explanation": "500 ile 0,01’i çarptığında ortalama 5 bulunur."
    },
    {
      "question": "Dört pozitif ağırlığı değiştirince bazı yaprakçıklar sonlu resimde silikleşiyor. En iyi açıklama hangisi?",
      "options": [
        "İdeal çekici mutlaka değişti",
        "Her pozitif ağırlık aynı ziyaret yoğunluğunu verir",
        "Geometrik kurallar aynı; ideal destek korunurken ziyaret yoğunluğu ve sonlu görünürlük değişir",
        "Görünmeyen her noktaya sıfır olasılık atanmıştır"
      ],
      "answer": 2,
      "explanation": "Bu kontraktif ailede bütün olasılıklar pozitif kaldığı sürece ideal destek aynı K'dir. Nadir ziyaretler küçük N'de görünmeyebilir; resmin tek başına küme üyeliği veya alan kararı vermesi beklenmez."
    },
    {
      "question": "Yalnız f₂ açıkken örnek ve teori kartlarının ikisi de (2,6556; 9,9585), fark kartı 0,0000. Ne çıkar?",
      "options": [
        "Bütün kaydedilmiş noktalar matematiksel olarak tam eşittir",
        "Dört ondalık gösterim altında fark ayırt edilemiyor; daha küçük bir fark kalabilir",
        "Diğer üç kural gizlice seçiliyordur",
        "Durağan ortalama artık olasılıklardan bağımsızdır"
      ],
      "answer": 1,
      "explanation": "Bu koşuda gerçek örnek ortalama farkı yaklaşık 5,52 × 10⁻¹⁰'dur. Görüntüleme hassasiyeti ile tam eşitlik ayrıdır. Tek etkin haritanın kontraksiyonu, sabit noktasına yaklaşmayı ayrıca açıklar."
    }
  ],
  "next": [
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Sütunları, alan çarpanını ve yönelimi tanıdık bir şeklin üzerinde değiştirerek incele."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "AᵀA özdeğerleriyle uzunluk çarpanları arasındaki bağlantıya ilerle."
    },
    {
      "href": "sierpinski-fraktali-peano-egrisi-altin-oran.html",
      "title": "Üç Yapım, Üç Ayrı Limit",
      "why": "Sierpiński sekmesinde üç yarı ölçekli kopyayla deterministik yapımı incele; sonlu parçalarla ideal limit kümesini karşılaştır."
    },
    {
      "href": "mandelbrot-fraktali.html",
      "title": "Mandelbrot Kümesi",
      "why": "Bir kural ailesinin sınırlı yörüngelerini incele; farklı fraktalların aynı üretim mekanizmasına sahip olmadığını gör."
    }
  ],
  "sources": [
    {
      "title": "Cleve Moler · Numerical Computing with MATLAB · Fractal Fern",
      "url": "https://www.mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/intro.pdf",
      "note": "Yazarın MathWorks yayını, §1.3: Barnsley örneği, dört matris ve klasik olasılıklar. Kaynağın kural sırası farklıdır; burada sap f₁ olarak numaralandırılır."
    },
    {
      "title": "John E. Hutchinson · Fractals and Self Similarity",
      "url": "https://maths-people.anu.edu.au/~john/Assets/Research%20Papers/fractals_self-similarity.pdf",
      "note": "1981 tarihli özgün makalenin yazar tarafından yeniden dizilmiş sürümü; §3–4 kontraktif sistemlerin değişmez kümeleri ve ölçüleri. Benzerlik boyutu sonuçlarının ek koşulları §5'te ayrı ele alınır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yüz seçimde sapı hiç göremeyebilir misin?",
    "intro": "Bir eğreltiotu çiziyorsun. Sapı çizen kuralın her adımda seçilme olasılığı yüzde bir. Yüz adım sonra tek bir sap noktası yoksa çizim yanlış mı?",
    "lens": "Her satırdaki yüzdeyi o sırada gerçekleşen seçim sayısıyla karşılaştır. İki yan dalın yüzdeleri aynıyken sayaçları da eşit mi?",
    "practice": "Seyrek seçilen dalı say",
    "takeaway": "Bir kuralın beklenen kullanım sayısı ile tek çizimdeki sayımını ayır. Seyrek bir kuralın seçilmemesi küçük bir örnekte görülebilir. Daha çok adımda payları yeniden karşılaştır."
  }
};
