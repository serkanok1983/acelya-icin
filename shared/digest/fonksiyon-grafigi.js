window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fonksiyon-grafigi"] = {
  "slug": "fonksiyon-grafigi",
  "predict": "Seçtiğin yönde iki birim kayınca sarı nokta hangi yatay konuma gelir? O sayıdan başlayarak eski girdiyi nasıl bulursun?",
  "transfer": {
    "prompt": "Bir parkın yol profilinde 6. metrede 4 metre yüksekliğinde bir zirve var. Yeni çizimde her yatay uzaklığı yarıya indirip her yüksekliğe 1 metre ekliyorsun. Zirvenin yeni konumu ve yeni fonksiyonun kuralı ne olur?",
    "answer": "Eski 6 girdisi yeni çizimde 3’e, yükseklik ise 4’ten 5’e gider. Eski kural f ise yeni kural g(x) = f(2x) + 1 olur. Geriye doğru denetlersen g(3) = f(6) + 1 = 5 bulursun."
  },
  "title": "Fonksiyon Grafikleri: Bir Kuralın Portresi",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir parabolü iki birim sağa taşı. Çizimde sağa giderken formülde neden çıkarma yaptığını tek bir noktanın izini sürerek keşfet.",
  "hook": "Parabol sağa giderken formülde neden çıkarma yapıyorsun? Saydam bir kâğıda y = x² eğrisini çizdin. En alt noktasına ve onun bir kare sağına iki raptiye taktın. Şimdi kâğıdı sağa kaydır. Raptiyelerin yeni yerlerini bulmak kolay. Peki yeni çizimi elde etmek için hangi eski girdiyi kullanacaksın?",
  "bigIdea": "Bir noktanın yeni yerini bulmakla yeni grafiği çizmek aynı yolun iki yönü. Sarı işareti iki birim sağa taşırsan 1’den 3’e gidersin. Yeni grafikte 3’ün üzerindeki yüksekliği hesaplamak içinse <strong>iki birim geri dönüp</strong> eski grafikte 1’in üzerindeki yüksekliği okursun.",
  "story": [
    "Bir gün boyunca sıcaklığın değişimini çizmek istesen her saatin üzerine bir yükseklik işaretleyebilirsin. Aynı çizgiyi, zamanı yatayda ve hızı düşeyde göstererek de kurabilirsin. 14. yüzyılda Paris’te çalışan Nicole Oresme, değişen bir niceliği temsil etmek için bir doğru üzerine farklı uzunluklarda dikmeler yerleştiriyordu. Aynı yüksekliğe çıkan iki dikme eşit şiddeti gösteriyordu. Bugün o iki dikmenin uçlarına bakıp “İki farklı girdinin çıktısı aynı olabilir mi?” diye sorabiliyoruz. Bu soru birazdan bir grafiğin tersini çizmeye çalıştığında yeniden karşına çıkacak.",
    "Asıl sıçrama 1630'larda geldi. René Descartes, 1637'de <em>Yöntem Üzerine Konuşma</em>'nın eki olarak yayımladığı <em>La Géométrie</em>'de bir eğriyi bir denkleme, bir denklemi bir eğriye çevirmenin yolunu gösterdi. Pierre de Fermat aynı fikre bağımsız olarak ulaşmıştı; kısa metni 1630'ların ikinci yarısından itibaren elden ele dolaştı ama ancak ölümünden sonra, 1679'da basıldı. Descartes'ın yatağında tavandaki bir sineği izlerken koordinat fikrini bulduğu anlatılır; bu hikâyenin belgesi yoktur. İşin ironisi şu: <em>La Géométrie</em>'de bugün alıştığımız, iki dik ekseni ve eksi sayıları olan kareli düzlem yoktur. 'Kartezyen düzlem' adını Descartes'ın Latince adı Cartesius'tan alır, bugünkü biçimini ise sonraki kuşaklar verdi.",
    "Ama 'fonksiyon' sözcüğü henüz ortada yoktu. Leibniz onu 1673'te, bir eğriye bağlı nicelikler için, örneğin bir noktanın koordinatı ya da eğrinin o noktadaki eğimi için kullandı. Johann Bernoulli 1718'de fonksiyonu 'bir değişken ve sabitlerden oluşan herhangi bir ifade' diye tanımladı; f(x) yazımı 1730'larda Alexis Clairaut ve Leonhard Euler'le ortaya çıktı. Euler'in 1748'de yayımlanan <em>Introductio in analysin infinitorum</em>'u fonksiyonu analizin merkezine koydu: sin, cos, eˣ ve ln artık birer hesap tablosu değil, kendi başına incelenen nesnelerdi. 19. yüzyılda kavram formülden de kurtuldu: Lobaçevski (1834) ve Dirichlet (1837), her x'e tek bir y karşılık getiren kuralın tek bir formülle yazılmak zorunda olmadığını söyledi.",
    "Bugün grafiklerin çoğu bir ekranda doğar ve ekranın kendi tuzakları vardır. Bir çizici eğriyi sonlu sayıda noktada hesaplayıp aralarını doğru parçalarıyla birleştirir; tan x'in bir kolundan ötekine atlarken iki uzak noktayı birleştirip var olmayan dikey bir çizgi çizebilir, tek bir noktada tanımsız olan (x² − 1)/(x − 1)'in deliğini hiç fark etmeyebilir. Bu sayfa bu yüzden her ölçümü iki tanığa yaptırır: grafiği doğrudan tarayan sayısal bir arama ve formülden ya da dönüşüm kuralından gelen bir tahmin. İkisi uyuşuyorsa ekran doğru söylüyordur; uyuşmuyorsa ya pencere bir şeyi saklıyordur ya da kuralın bir koşulu bozulmuştur. Oresme'nin dikey çizgileriyle bugünün pikselleri arasındaki fark yalnızca derecededir: ikisi de sonsuz bir nesnenin sonlu bir portresidir."
  ],
  "core": [
    {
      "heading": "Bir noktayı iki sayıyla oku",
      "body": "Yatay konum girdiyi, düşey konum kuralın verdiği çıktıyı gösterir. f(x) = x² ise f(1) = 1 ve f(−1) = 1. İki farklı girdi aynı yüksekliğe gelebilir. Buna karşılık her girdi için tek çıktı olmalı.",
      "more": "Hangi çizimler fonksiyon grafiğidir?",
      "further": [
        "Düşey bir doğru seç. Bir fonksiyonun grafiğini en çok bir noktada kesebilir. Hiç kesmiyorsa o girdi tanım kümesinde yoktur.",
        "Bir çemberi ortasından düşey olarak kesersen iki nokta bulursun. Çemberin yalnız üst yarısını alırsan içerideki her girdiye tek bir yükseklik karşılık gelir."
      ],
      "formula": "Grafik = { (x, f(x)) ∣ x tanım kümesinde }",
      "formulaNote": "Bir ekrandaki pencere bu noktaların ancak bir bölümünü gösterebilir.",
      "advancedFormula": true
    },
    {
      "heading": "Girdiyi geri al, çıktıyı taşı",
      "body": "Sağa iki birim kaydırınca kural g(x) = f(x − 2) olur. Eski 0 girdisini bulmak için parantezin içini sıfır yap. x = 2 bulursun. Grafiği ayrıca üç birim yukarı kaldırırsan her sonuca 3 eklersin.",
      "more": "Genişliği yarıya indirmek için ne yaparsın?",
      "further": [
        "g(x) = f(2x) için eski girdin 6 olsun. 2x = 6 eşitliğini çözersen yeni girdi 3 olur. Eski 0 yine 0’da kaldığı için aradaki uzaklık yarıya iner.",
        "Genel olarak g(x) = a · f(b(x − h)) + k olsun. Eski (u, v) noktası için b(x − h) = u denklemini çöz. Yeni yatay konum u/b + h, yükseklik a · v + k olur. b negatifse noktaların soldan sağa sırası tersine döner."
      ],
      "formula": "(u, v) ↦ (u/b + h, a · v + k)",
      "formulaNote": "b sıfırdan farklıdır. Önce eski yatay konumu b’ye böl, sonra h ekle.",
      "advancedFormula": true
    },
    {
      "heading": "Kökleri yeniden ara",
      "body": "Bir kök, grafiğin yatay eksene değdiği ya da onu kestiği girdidir. x² eğrisini bir birim aşağı indir. Eskiden sıfır olan yükseklik şimdi −1. Ekseni bu kez eski yüksekliği 1 olan iki nokta kesiyor.",
      "more": "Aynı eğriyi farklı ayarlarla elde et",
      "further": [
        "a ≠ 0 için yeni yükseklik sıfırsa eski yükseklik −k/a olmalı. Önce f(u) = −k/a eşitliğini çöz, sonra her u için x = u/b + h bul.",
        "Kare fonksiyonunda a · [b(x − h)]² + k ifadesinin genişliğini a · b² çarpanının mutlak değeri belirler. h ve k sabitken a = 2 ve b = 1 seçimi ile a = 0,5 ve b = 2 seçimi aynı eğriyi verir. b’nin işareti değişirse eğri aynı kalabilir ama raptiyelerin yeri değişir."
      ],
      "formula": "g(x) = 0 ⇔ f(u) = −k/a, x = u/b + h",
      "formulaNote": "Bu formülde a ve b sıfırdan farklıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Grafikten geriye dönebilir misin?",
      "body": "Bir yatay çizgi x² eğrisini iki noktada kesebilir. Çıktının 4 olduğunu bilsen bile girdinin 2 mi, −2 mi olduğunu söyleyemezsin. Yalnız x ≥ 0 tarafını seçersen 4’ten 2’ye tek bir dönüş yolu kalır.",
      "more": "Karekök grafiğinde işlemleri tersine çevir",
      "further": [
        "Farklı girdiler farklı çıktılar veriyorsa fonksiyon birebirdir. Görüntü kümesindeki her y için tek bir x bulursun. Koordinatların yerini değiştirdiğinde ters fonksiyonun grafiği, ilk grafiğin y = x doğrusuna göre yansımasıdır.",
        "g(x) = −2√(1 − x) + 3 için x ≤ 1 olmalı. Karekökün sıfır olduğu uç nokta (1, 3). Sola ilerledikçe karekök büyüyor, dolayısıyla g küçülüyor. Görüntü kümesi y ≤ 3 oluyor.",
        "√(1 − x) = (3 − y)/2. İki taraf da negatif olamaz. y ≤ 3 koşulunu koruyup karelerini alırsan x = 1 − (3 − y)²/4 bulursun. Böylece y = 0 için x = −1,25, y = 1 için x = 0 elde edersin. Koşulu unutursan y = 5 için de x = 0 bulursun. Oysa g(0) = 1."
      ],
      "formula": "f⁻¹(f(x)) = x ve f(f⁻¹(y)) = y",
      "formulaNote": "x tanım kümesinden, y görüntü kümesinden seçilir.",
      "advancedFormula": true
    },
    {
      "heading": "Çizimde görünen boşluğu sorgula",
      "body": "Ekran, sınırlı sayıda noktadan bir eğri oluşturur. (x² − 1)/(x − 1) ifadesi x = 1 dışında x + 1’e eşittir. Noktaları düz bir çizgiyle birleştirirsen tam (1, 2) konumundaki deliği gözden kaçırabilirsin.",
      "more": "Delik, kutup ve sıçramayı ayır",
      "further": [
        "Merkezin iki yanına daha yakın girdiler seç. İki yandan aynı sonlu yüksekliğe yaklaşıyorsan ama merkez tanımsızsa delik vardır. 1/x örneğinde ise sıfıra yaklaşırken büyüklük sınırsız artar. Böyle bir kopmada iki dalı birleştirmemelisin.",
        "Soldaki ve sağdaki yükseklikler iki ayrı sonlu sayıya yaklaşıyorsa sıçrama vardır. Birkaç örnek nokta farkı sezdirir. Kararı verirken kuralın tanım kümesini ve iki yandaki limitleri incele."
      ],
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Önce tepeyi, sonra ikinci bir noktayı izle. Dönüşümü bu iki noktadan kestir. Şimdi seçtiğin kuralın bütün eğriye uyup uymadığını sınayabilirsin.",
    "experiments": [
      {
        "id": "deney-saga-mi-sola-mi-genis-mi-dar-mi",
        "title": "Eski kökün yeni yeri",
        "predict": "Parabolü sağa iki, aşağı üç birim kaydırdın. Tepe hâlâ bir kök mü? İki yeni kök arasındaki uzaklık kaç?",
        "do": "Çizici ve dönüşümlerde x² seç. İki çarpanı 1, yatay kaymayı 2, düşey kaymayı −3 yap. Ardından sinüsün periyodunu yarıya indiren ayarı seç.",
        "observe": "Tepe (2, −3) oldu. Yeni kökler yaklaşık 0,268 ve 3,732. Aralarında yaklaşık 3,464 birim var. Sinüs deneyinde ilk pozitif tepe π/4 civarında.",
        "explain": "Yeni kökler (x − 2)² = 3 denklemini sağlar. 2 − √3 ile 2 + √3 arasındaki fark 2√3. Sinüste ise eski tepe girdisi π/2 olduğundan 2x = π/2 eşitliğini çözer ve x = π/4 bulursun."
      },
      {
        "id": "deney-delik-mi-asimptot-mu",
        "title": "Paydanın iki sıfırı",
        "predict": "(x² − 1)/(x² − x − 2) ifadesinin paydası −1 ve 2’de sıfır olur. İki yerde de düşey asimptot bekler misin?",
        "do": "Fonksiyon ailesi menüsünden rasyonel fonksiyonu seç. Her iki tarafta yaklaşan sayıları kartlardan oku. Sonra eğik asimptot örneğine geç.",
        "observe": "İlk grafikte x = 2’de düşey asimptot, x = −1’de yüksekliği 2/3 olan bir delik var. Uzaklarda eğri y = 1’e yaklaşıyor. İkinci grafiğin asimptotu y = x + 1.",
        "explain": "Pay ve paydadaki x + 1 çarpanı sadeleşince (x − 1)/(x − 2) kalır. İlk kural −1’i dışarıda tutar. İkinci örnekte (x² + 1)/(x − 1) = x + 1 + 2/(x − 1). Son terim uzaklarda sıfıra yaklaşır."
      },
      {
        "id": "deney-sira-ve-birebirlik",
        "title": "Hangi işlemi önce yaptın?",
        "predict": "f(x) = √x ve g(x) = 4 − x² olsun. f(g(x)) ile g(f(x)) aynı girdileri kabul eder mi? x = 1 için sonuçları eşit mi?",
        "do": "Bileşke deneyinde karekök ve 4 − x² çiftini seç. x = 1 için iki sırayı karşılaştır. Ters fonksiyon bölümünde x² için önce bütün grafiği, sonra x ≥ 0 kısmını incele.",
        "observe": "f(g(1)) = √3 ve g(f(1)) = 3. İlk bileşke [−2, 2] içinde, öteki x ≥ 0 için tanımlı. Kare fonksiyonunu yalnız sağ yarıyla sınırladığında tersin 2’ye karşılık verdiği sayı yaklaşık 1,414.",
        "explain": "İlk durumda 4 − x² negatif olamaz. İkinci sırada önce √x hesaplayabilmelisin. Sonucu 4 − x biçiminde yazınca da x ≥ 0 koşulu kalır. Ters işlemde de hangi yarıyı seçtiğin önemlidir."
      },
      {
        "id": "deney-bulmaca-1-ayirt-edici-noktadan-basla",
        "title": "Aynı parabolü veren iki ayar",
        "predict": "İlk bulmacadaki tepenin yerini buldun. Parmağınla iki birim sağa ilerlediğinde gördüğün yükseklik çarpanları belirlemeye yeter mi?",
        "do": "İlk bulmacada yatay kaymayı 2 ve düşey kaymayı 0 yap. Dikey çarpanı 0,5 seç. Yatay çarpanı sırayla 1 ve −1 yap. Her iki puanı hedefle karşılaştır.",
        "observe": "Tepe (2, 0) konumunda. İki birim sağda yükseklik 2. Yatay çarpanı 1’den −1’e değiştirince de iki grafik çakışıyor ve eşleşme korunuyor.",
        "explain": "Parantezin içine eksi işareti eklesen de karesini aldığında sonuç aynıdır. Ekrandaki örnek noktalara göre verilen eşleşme puanı tek başına eşitliği kanıtlamaz. Burada iki ifadenin aynı olduğunu cebirle de görebilirsin."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir tek nokta neden yetmiyor?",
      "body": "Sağa iki birim kayan parabolde (1, 1) hâlâ eğri üzerinde. Oysa işaretlediğin sarı nokta (3, 1) konumuna gitti. Boşalan yere eskiden (−1, 1) konumunda duran nokta geldi. Hareketi anlamak için hangi noktayı izlediğini bilmelisin."
    },
    {
      "title": "Kâğıtta üstel bir duvar",
      "body": "Birimi 1 santimetre olan bir kâğıda y = eˣ çizdiğini düşün. x = 10 cm'de eğri yaklaşık 220 metre yukarıdadır; x = 30 cm'de 107 milyon kilometre, yani Dünya–Güneş uzaklığının yaklaşık yüzde 71'i. Aynı kâğıtta ln x'in 1 metre yükselmesi için x'in e<sup>100</sup> cm ≈ 2.7 × 10<sup>41</sup> m olması gerekir: bu yaklaşık 2.8 × 10<sup>25</sup> ışık yılıdır, gözlemlenebilir evrenin yaklaşık 93 milyar ışık yıllık çapının yaklaşık 300 trilyon katı."
    },
    {
      "title": "Hiçbir ekranın çizemeyeceği fonksiyon",
      "body": "Dirichlet'nin 1829'daki makalesinde tanımladığı fonksiyon, x kesirli (rasyonel) bir sayıysa 1, değilse 0 değerini alır. Her aralıkta hem rasyonel hem irrasyonel sayı bulunduğu için grafiği iki yatay çizginin üzerine serpilmiş, kopuk kopuk bir toz bulutudur; hiçbir kalem onu çizemez. Bilgisayar daha da kötüsünü yapar: bilgisayardaki her ondalıklı sayı, paydası 2'nin kuvveti olan bir kesirdir. Bu sayfanın çizicisi gibi bir örnekleyici onu tarasaydı her örnek rasyonel çıkar, iki komşu örnek arasında hiç fark bulunmaz ve ekranda kendinden emin, kopmasız bir y = 1 doğrusu görünürdü."
    }
  ],
  "worked": {
    "title": "Tepe ve iki eski komşusu",
    "prompt": "f(x) = x² eğrisini iki birim sağa, sonra bir birim aşağı taşı. Tepe nereye gelir? Yeni eğri yatay ekseni nerelerde keser?",
    "steps": [
      "Sağa iki birim taşımak için x yerine x − 2 yaz. Bir birim aşağı inmek için sonuçtan 1 çıkar. Yeni kural g(x) = (x − 2)² − 1.",
      "Tepe eskiden (0, 0) noktasındaydı. Sağa iki, aşağı bir birim ilerlersen (2, −1) noktasına gelirsin. g(2) = −1 çıkar.",
      "Yüksekliği 1 olan iki eski komşuyu bul. (−1, 1) ve (1, 1) noktalarını aynı şekilde taşı. (1, 0) ve (3, 0) elde edersin.",
      "Kuralda dene. g(1) = (−1)² − 1 = 0 ve g(3) = 1² − 1 = 0. İki nokta da yeni tepeye yatayda birer birim uzaklıkta."
    ],
    "result": "Tepeyi (2, −1) noktasına taşıdın. Eski kök eksenin altına indi. Yeni kökler 1 ve 3 oldu."
  },
  "misconceptions": [
    {
      "myth": "f(x − 2) grafiği 2 birim sola kayar; eksi sola demektir.",
      "truth": "Sağa kayar. f(x − 2), f'nin 0'da aldığı değeri x = 2'de alır; her olay 2 birim geç olur. 01 sekmesinin varsayılanında x²'nin çukuru (0, 0)'dan (2, −3)'e gider ve durum satırı '2 birim sağa kayar' der. Aynı nedenle f(x + 2) sola kayar. Dikey kayma ise sezgiye uyar: + k yukarı götürür, çünkü k çıktıya eklenir, girdiden çıkarılmaz."
    },
    {
      "myth": "f(2x) grafiği yatayda iki kat genişler.",
      "truth": "Yarıya sıkışır: f'nin x = u'da yaptığını f(2x) x = u/2'de yapar. 'sin: periyodu yarıla' düğmesiyle sin x'in π/2'deki tepesi 0.785398'e gelir, durum satırı 'yatayda 2 kat sıkışır' der. Dikeyde ise tersi geçerlidir: 2·f(x) iki kat uzar. Girdiye yapılan her işlem grafiğe 'tersinden' yansır."
    },
    {
      "myth": "Dönüşmüş grafiğin sıfırları, ana fonksiyonun sıfırlarının kaydırılmışıdır.",
      "truth": "Bu yalnız k = 0 iken doğrudur. k ≠ 0 iken g'nin sıfırları f(u) = −k/a denkleminden gelir. 'Germe ve kaydırma' hazırında x²'nin tek sıfırı 0'dır, ama g'nin sıfırları −1 ve 3'tür: f'nin 1 yüksekliğini kestiği u = ±1 noktalarının taşınmışı. Durum satırı bunu her seferinde ayrıca yazar."
    },
    {
      "myth": "4 − (√x)² = 4 − x olduğuna göre g(f(x)) her x için tanımlıdır.",
      "truth": "Bileşke içten dışa hesaplanır: önce √x, sonra 4 − (…)². √x negatif x'te tanımsız olduğundan g∘f yalnız x ≥ 0'da vardır; 03 sekmesi bu tanım kümesini [0, …) olarak ölçer. Formülü sadeleştirmek tanım kümesini genişletmez."
    }
  ],
  "glossary": [
    {
      "term": "Fonksiyon",
      "definition": "Bir kümedeki her girdiye tam olarak bir çıktı atayan kural."
    },
    {
      "term": "Tanım kümesi",
      "definition": "Fonksiyonun değer üretebildiği girdilerin kümesi; √x için [0, ∞), ln x için (0, ∞)."
    },
    {
      "term": "Görüntü kümesi",
      "definition": "Fonksiyonun aldığı bütün çıktı değerlerinin kümesi; sin x için [−1, 1]."
    },
    {
      "term": "Bileşke fonksiyon",
      "definition": "(f∘g)(x) = f(g(x)): önce g, sonra f uygulanır; tanım kümesi, g'nin tanım kümesinde olup g(x)'i f'nin tanım kümesine düşen x'lerdir."
    },
    {
      "term": "Birebir fonksiyon",
      "definition": "Farklı girdileri hep farklı çıktılara götüren fonksiyon; grafiğini hiçbir yatay doğru birden çok kez kesmez."
    },
    {
      "term": "Ters fonksiyon",
      "definition": "Birebir bir f'nin eşlemesini geri alan fonksiyon; grafiği, f'nin grafiğinin y = x doğrusuna göre yansımasıdır."
    },
    {
      "term": "Asimptot",
      "definition": "Eğrinin sonsuza giderken sınırsızca yaklaştığı doğru; düşey (x = c), yatay (y = c) ya da eğik (y = mx + c) olabilir."
    },
    {
      "term": "Delik (kaldırılabilir süreksizlik)",
      "definition": "Fonksiyonun tanımsız olduğu ama iki yandan limitinin aynı sonlu sayı olduğu nokta; grafikte boş daireyle gösterilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Üniversitede fonksiyon, iki küme arasındaki bir eşleme olarak yeniden tanımlanır ve yeni sorular doğar: farklı girdiler hep farklı çıktılara mı gider (<strong>birebir</strong>), her olası çıktıya ulaşılır mı (<strong>örten</strong>)? Ters fonksiyon ancak ikisi birden sağlanınca vardır; bu yüzden hedef kümeyi söylemek şarttır. eˣ: ℝ → ℝ örten değildir, çünkü hiçbir x negatif bir değer vermez; ama eˣ: ℝ → (0, ∞) hem birebir hem örtendir ve tersi ln: (0, ∞) → ℝ'dir. Sinüs birebir değildir, aynı değeri sonsuz kez alır; bu yüzden arcsin tanımlanırken sinüs [−π/2, π/2] aralığına kısıtlanır, tıpkı sayfadaki düğmede olduğu gibi. Analiz dersleri sayfadaki 'delik', 'kutup' ve 'asimptot' sözcüklerini kesin dile çevirir: limit ve süreklilik ε ve δ ile tanımlanır, rasyonel fonksiyonların davranışı polinom bölmesi ve kısmi kesirlerle çözülür. Doğrusal cebirde ise (u, v) ↦ (u/b + h, a·v + k) kuralı düzlemin bir <strong>afin dönüşümü</strong> olarak görünür: köşegeni 1/b ve a olan bir matris ile bir öteleme vektörü.",
      "Sayfadaki ailelerin çoğu üniversitede tek bir denklemin çözümleri olarak yeniden karşına çıkar. eˣ, türevi kendisine eşit olan fonksiyondur: y′ = y diferansiyel denklemini ve y(0) = 1 koşulunu sağlayan tek fonksiyon. Genel denklem y′ = k·y'nin çözümleri ise y = C·e<sup>kx</sup> biçimindedir: k > 0 ise büyüme (sürekli bileşik faiz), k < 0 ise sönüm (radyoaktif bozunma). Karmaşık sayılara geçince Euler'in 1748'deki <em>Introductio</em>'da yer alan formülü e<sup>iθ</sup> = cos θ + i·sin θ, üstel fonksiyonla sinüs ve kosinüsün aynı nesnenin farklı yüzleri olduğunu gösterir; A·sin(B(x − C)) + D ailesi de Fourier serilerinin yapı taşıdır. Sayısal analiz dersleri ise sayfanın arka planında yaptığını konu edinir: ikiye bölme yönteminin yakınsaması, kötü koşullu problemler ve kayan noktalı aritmetiğin 10⁻¹⁶ düzeyindeki yuvarlaması."
    ],
    "topics": [
      "Birebir ve örten fonksiyonlar",
      "Ters trigonometrik fonksiyonlar",
      "ε–δ ile limit ve süreklilik",
      "Rasyonel fonksiyonlar ve kısmi kesirler",
      "Afin dönüşümler",
      "Diferansiyel denklemler",
      "Sayısal kök bulma ve koşullanma"
    ]
  },
  "quiz": [
    {
      "question": "f eğrisinde (6, 4) konumunda bir tepe var. g(x) = f(3(x + 2)) − 1 eğrisinde bu tepe nereye gider?",
      "options": [
        "(16, 3)",
        "(0, 3)",
        "(4, 3)",
        "(6, 1)"
      ],
      "answer": 1,
      "explanation": "Eski girdiyi bulmak için 3(x + 2) = 6 olmalı. Buradan x = 0 gelir. Yükseklik 4 − 1 = 3 olur."
    },
    {
      "question": "g(x) = 2(x − 1)² − 2 eğrisi yatay ekseni nerelerde keser?",
      "options": [
        "Yalnız x = 1’de",
        "x = 0 ve x = 2’de",
        "x = −2 ve x = 0’da",
        "x = 1 − √2 ve x = 1 + √2’de"
      ],
      "answer": 1,
      "explanation": "2(x − 1)² = 2 koşulunu çöz. (x − 1)² = 1 olduğu için x − 1 ya 1 ya da −1 olmalı."
    },
    {
      "question": "y = a · [b(x − h)]² + k için a = 2 ve b = 1 seçtin. h ve k aynı kalırsa hangi ayar yine aynı eğriyi verir?",
      "options": [
        "a = 1 ve b = 2",
        "a = 0,5 ve b = 2",
        "a = 4 ve b = 0,5",
        "a = 2 ve b = −2"
      ],
      "answer": 1,
      "explanation": "Aranan çarpım a · b² = 2. İkinci seçenekte 0,5 × 2² = 2 olur. Ötekilerde çarpım sırasıyla 4, 1 ve 8 çıkar."
    }
  ],
  "next": [
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Bir noktanın hareketini bütün düzleme genişlet. Dönüşümlerin sırasını değiştirince aynı yere varıp varmadığını kontrol et."
    },
    {
      "href": "birim-cember.html",
      "title": "Birim Çember: Sinüs, Kosinüs ve Dönmeler",
      "why": "Çember üzerinde hareket eden bir nokta ile sinüs eğrisinin tepesini aynı anda izle."
    },
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "Tepenin iki yanında eğimin işaretine bak. Eğimi sıfır olan her noktanın tepe olup olmadığını x³ ile sına."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi: Fonksiyonları Polinomlarla Yakalamak",
      "why": "Polinom ailesinin büyük kardeşi: sin ve eˣ'i derece derece polinomla kur, 'Polinom yaklaşımı' sekmesinde hatanın derece arttıkça nasıl eridiğini Lagrange kalan sınırıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Precalculus 2e",
      "url": "https://openstax.org/details/books/precalculus-2e",
      "note": "Fonksiyonlar, bileşke ve ters, grafik dönüşümleri, rasyonel fonksiyonlar ve asimptotlar, üstel–logaritmik ve trigonometrik fonksiyonların grafikleri (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · History of the function concept",
      "url": "https://en.wikipedia.org/wiki/History_of_the_function_concept",
      "note": "Oresme'den Leibniz, Bernoulli, Euler ve Dirichlet'ye fonksiyon kavramının tarihi."
    },
    {
      "title": "Wikipedia · Sine and cosine",
      "url": "https://en.wikipedia.org/wiki/Sine_and_cosine",
      "note": "Tanımlar, grafikler, özdeşlikler ve 'sinüs' sözcüğünün jyā → jība → jayb → sinus yolculuğu."
    },
    {
      "title": "Wikipedia · Dirichlet function",
      "url": "https://en.wikipedia.org/wiki/Dirichlet_function",
      "note": "Rasyonellerde 1, irrasyonellerde 0 olan ve hiçbir noktada sürekli olmayan fonksiyon."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sağa 2": {
      "at": 500,
      "question": "Yolun yarısında sarı raptiye x = 2’ye geldi. Eski çizimde o yükseklikte iki nokta vardı. Hangisini izliyorsun?",
      "description": "Turkuaz tepe x = 1’de. Sarı raptiye, tepenin hâlâ bir birim sağında. Bu yüzden eski girdisi 1, eski yüksekliği de 1."
    },
    "Sola 2": {
      "at": 500,
      "question": "Sarı raptiye düşey ekseni tam şimdi kesiyor. Tepe de bu eksende mi?",
      "description": "Tepe (−1, 0) konumunda. Sarı raptiye ise (0, 1) noktasında. İki işaretin de yatay konumu bir birim azaldı, aralarındaki uzaklık korundu."
    }
  },
  "reading": {
    "question": "Parabol sağa giderken formülde neden çıkarma yapıyorsun?",
    "intro": "Saydam bir kâğıda y = x² eğrisini çizdin. En alt noktasına ve onun bir kare sağına iki raptiye taktın. Şimdi kâğıdı sağa kaydır. Raptiyelerin yeni yerlerini bulmak kolay. Peki yeni çizimi elde etmek için hangi eski girdiyi kullanacaksın?",
    "lens": "Önce turkuaz tepeyi izle. Ardından sarı noktanın yeni yatay konumundan başla. Eski çizimde bu işaretin hangi sayının üzerinde olduğunu bulmaya çalış.",
    "practice": "Eğriyi ve üzerindeki işareti ayrı ayrı izle",
    "takeaway": "Grafiği sağa iki birim taşıdığında eski 1 girdisi yeni 3 konumuna gelir. Yeni çizimi hesaplarken bu yolu geri yürürsün. 3’ten 2 çıkararak eski girdiyi bulursun. Bir de yüksekliği değiştirirsen eksenle kesişimleri yeniden aramayı unutma."
  }
};
