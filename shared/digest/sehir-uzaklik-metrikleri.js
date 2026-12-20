window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sehir-uzaklik-metrikleri"] = {
  "slug": "sehir-uzaklik-metrikleri",
  "title": "Bir Şehirde Üç Ayrı Uzaklık",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı iki adres arasında üç ayrı uzaklık nasıl doğru olabilir? İki uzaklığı da 3 yap. Ardından yalnız doğu uzaklığını 4’e çıkar.",
  "hook": "Aynı iki adres arasında üç ayrı uzaklık nasıl doğru olabilir? Bir kurye sokakları izliyor. Bir kuş aynı iki nokta arasında düz uçuyor. Harita üzerindeki bir taş da her hamlede komşu sekiz noktadan birine gidebiliyor. Hangisinin hesabında çapraz geçiş bir birim sayılır?",
  "predict": "Üçüncü çapraz hamle bittiğinde oyun taşı hedefin neresinde olacak? Oradan kaç hamle daha gerekir?",
  "transfer": {
    "prompt": "Altı sokak doğuya, sekiz sokak kuzeye giderken üç sonuç kaç olur?",
    "answer": "14 sokak aralığı, √(36 + 64) = 10 birim düz uzaklık ve altı çaprazı izleyen iki düz hamleyle sekiz hamle bulurum."
  },
  "bigIdea": "Sokaklarda iki farkı toplar, düz çizgide Pisagor bağıntısını kullanırsın. Çaprazın da tek hamle sayıldığı oyunda büyük eksen farkı gereken hamle sayısını verir.",
  "story": [
    "Bir şehir haritasını masaya yay. Evinin üç sokak doğusuna, üç sokak kuzeyine kırmızı bir nokta koy. Bir arkadaşın orada seni bekliyor. Mahalledeki her sokak aralığı yüz metre. Kurye üç sokak doğuya gidiyor, köşeyi dönüp üç sokak daha yürüyor. Toplam altı yüz metre.",
    "Bir kuş kestirmeden gidiyor. Onun gölgesinin izini bir iple birleştirirsen ip yaklaşık 424 metre gelir. Şimdi evinin üstüne bir oyun taşı koy. Tek hamlede komşu kavşaklara, çaprazdakilere bile gidebiliyor. Üç çapraz hamle yap. Taş kuşun gölgesini izlediği hâlde elin yalnızca üç kez kıpırdadı.",
    "Arkadaşın buluşma yerini iki sokak daha doğuya taşıyor. Kurye iki yüz metre daha yürür. Kuş da tam iki yüz metre fazla uçar mı? Haritalardaki kırmızı hedefleri sırayla seç. Önce uçuş çizgisinin eğimine, sonra uzunluğuna bak."
  ],
  "core": [
    {
      "heading": "Metrik",
      "body": "İki nokta arasındaki uzaklığı hesaplayan bir kural düşün. Değeri eksi olamaz, ancak iki nokta aynıysa sıfırdır. Noktaların sırasını değiştirince aynı sonucu verir. Üçüncü bir noktaya uğrayarak bu uzaklığı kısaltamazsın. Bu dört koşulu sağlayan kurala metrik denir."
    },
    {
      "heading": "Kuryenin hesabı",
      "body": "Doğuda x, kuzeyde y sokak varsa kuryenin bu iki farkı da kapatması gerekir. Her adım yalnız bir farkı bir azaltır. Geri dönmeden hedefe ulaşan bütün sokak yolları aynı uzunluktadır.",
      "formula": "Manhattan uzaklığı = |x| + |y|"
    },
    {
      "heading": "Kuşun hesabı",
      "body": "Aynı düzlemde iki konumdaki yükseklik farkını sıfır kabul et. Kuryenin köşede birleşen iki yolu dik üçgenin dik kenarlarıdır. Doğruca hedefe uçan kuş hipotenüsü izler. Pisagor bağıntısı bu uzunluğu verir.",
      "formula": "Öklid uzaklığı = √(x² + y²)"
    },
    {
      "heading": "Taşın hesabı",
      "body": "Bir hamlede doğu ve kuzey farkları en fazla birer azalır. Büyük farkı kapatmak için en az o kadar hamle gerekir. Önce küçük fark bitene kadar çapraz git, sonra düz ilerle. Böylece alt sınıra tam ulaşırsın.",
      "formula": "Çebişev uzaklığı = max(|x|, |y|)"
    },
    {
      "heading": "Büyük fark neden yeterli?",
      "body": "Her çapraz hamle iki eksendeki farkı da birer azaltır. Kısa eksen tamamlanınca uzun eksendeki kalan farkı düz hamlelerle kapatırsın. Bir hamlede o eksen boyunca en fazla bir ilerleyebildiğin için daha az hamle yetmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Üç, dört, beş ve bir hamle hesabı</strong>",
        "Bir arkadaşın dört sokak doğuda, üç sokak kuzeyde. Sokak aralıkları 100 metre. Kurye kaç metre yürür, kuş kaç metre uçar, oyun taşı kaç hamlede varır?",
        "Dört doğu ve üç kuzey adımı için yedi sokak aralığı gerekir. 7 × 100 = 700 metre.",
        "Düz uzaklık √(4² + 3²) = 5 sokak aralığıdır. Kuş 500 metre uçar.",
        "Üç çapraz, ardından bir sağ hamle yap. Dört birimlik doğu farkı, üç hamlede kapatılamaz.",
        "Kurye 700 metre yürür, kuş 500 metre uçar. Oyun taşının en iyi sonucu dört hamledir. Aynı rotada yürünebilseydi yol (3√2 + 1) × 100 ≈ 524 metre olurdu."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#sokak-kosesi\">Üç kuralla aynı hedefe ulaş</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Üç kuralla aynı hedefe ulaş",
        "id": "deney-sokak-kosesi",
        "predict": "Çapraz hamleye izin verildiğinde dört sokak doğuya ve üç sokak kuzeye kaç hamlede varırsın?",
        "do": "İki uzaklığı da 3 yap. Ardından yalnız doğu uzaklığını 4’e çıkar.",
        "observe": "Önce mavi ve yeşil izler örtüşür. Hedefi kaydırınca yeşil izin sonunda bir düz adım belirir.",
        "explain": "Tüm sokak aralıklarını eşit sayıyoruz. Çapraz hamlenin uzunluğu bir sokak aralığının √2 katıdır."
      },
      {
        "title": "Hedefin doğu koordinatı · 0",
        "predict": "Doğu farkını sıfırlarsan hangi yollar çakışır?",
        "do": "Sürgüyü 0’a getir. Bu haritayı karşılaştırma için sabitle.",
        "observe": "Üç yol da kuzeye gidiyor. Üç birimlik sokak, üç birimlik uçuş ve üç hamle aynı iz üzerinde.",
        "explain": "Doğu farkı yokken çapraz gitmek kuzey farkını daha hızlı kapatamaz.",
        "id": "deney-hedefin-dogu-koordinati-0"
      },
      {
        "title": "Hedefin doğu koordinatı · 3",
        "predict": "Hedefi sağa üç sokak kaydırırsan taşın hamle sayısı değişecek mi?",
        "do": "Hedef (3, 3) düğmesine dokun. Sabit örnekte doğu farkı sıfır olsun.",
        "observe": "Uçuş yaklaşık 4,24 birime, sokak yolu 6 birime çıktı. Oyun taşı yine üç hamle yaptı.",
        "explain": "Üç kuzey hamlesinin her birine doğu yönünde bir hareket ekleyebilirsin. Çaprazların katkısı burada görülür.",
        "id": "deney-hedefin-dogu-koordinati-3"
      },
      {
        "title": "Hedefin doğu koordinatı · 8",
        "predict": "Doğuda sekiz sokak varsa taşın kaç hamlesi düz olacak?",
        "do": "Hedef (3, 3) konumunu sabitle. Sürgüyü 8’e getirip işaretli kavşakları say.",
        "observe": "Üç çaprazdan sonra beş düz hamle kalır. Kuş yaklaşık 8,54 birim, kurye 11 birim yol alır.",
        "explain": "Kuzey farkı ilk üç hamlede kapanır. Doğu yönünde kalan beş birim için her hamlede bir birim kazanırsın.",
        "id": "deney-hedefin-dogu-koordinati-8"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı yolun iki sayısı",
      "body": "Hedef (3, 3) iken kuş ile taşın izleri üst üste gelir. Üç çapraz hamlenin her biri √2 birim uzunluktadır. Toplam 3√2 birim yol alınır."
    },
    {
      "title": "Kaç kestirme var?",
      "body": "Üç doğu ve üç kuzey adımını altı yere yerleştir. Doğu adımlarının yerleri için 20 seçim yapabilirsin. Kurye en kısa 20 ayrı sokak yolundan birini izliyor."
    },
    {
      "title": "Yol uzar, hamle sayısı kalır",
      "body": "Hedefi (0, 3) konumundan (2, 3) konumuna taşı. İki yukarı adımı iki çapraza çevirebilirsin. Kuşun yolu uzar, oyun taşına yine üç hamle yeter."
    }
  ],
  "worked": {
    "title": "Üçte buluşan noktalar",
    "prompt": "Üç sokak doğuya ve üç sokak kuzeye giderken üç ölçü ne verir?",
    "steps": [
      "Sokakları izlersen 3 + 3 = 6 aralık geçersin.",
      "Düz yolun karesi 3² + 3² = 18 eder.",
      "Üç çapraz hamle iki eksende de üçer aralık kazandırır."
    ],
    "result": "Düz çizgi yaklaşık 4,24 sokak uzunluğunda. Üç hamle daha kısa fiziksel yol anlamına gelmez."
  },
  "misconceptions": [
    {
      "myth": "Üç sayıdan en küçüğü doğrudan fiziksel yol uzunluğudur.",
      "truth": "Çebişev modeli çapraz adımı bir sayar. Fiziksel doğru parçası uzunluğu hesaplandığında düzlemde Öklid uzaklığı kullanılır."
    },
    {
      "myth": "Çapraz geçişe izin verilen her oyunda aynı uzaklık geçerlidir.",
      "truth": "Çapraz adımın bedeli ve engeller en düşük maliyetli rotayı değiştirir. Hareket kümesi kadar maliyet tanımı da gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Metrik",
      "definition": "İki nokta arasında negatif olmayan, simetrik ve üçgen eşitsizliğini sağlayan uzaklık kuralı; sıfır ancak aynı noktada elde edilir."
    },
    {
      "term": "Manhattan uzaklığı",
      "definition": "Eksen yönlerindeki mutlak koordinat farklarının toplamı."
    },
    {
      "term": "Öklid uzaklığı",
      "definition": "Dik koordinat farklarının kareleri toplamının karekökü."
    },
    {
      "term": "Çebişev uzaklığı",
      "definition": "Koordinat farklarının mutlak değerleri içindeki en büyük değer."
    },
    {
      "term": "Adım maliyeti",
      "definition": "Seçilen hareket modelinde bir geçişe yüklenen uzaklık veya süre bedeli."
    }
  ],
  "bridge": {
    "body": "Her model için başlangıca uzaklığı tam üç olan noktaları işaretle. Sürekli düzlemde sırasıyla baklava biçimli sınır, çember ve kare görülür. Bir hedefi en yakın komşusuyla eşlerken metrik seçiminin sonucu nasıl değiştirebildiğini bu sınırlar açıklar.",
    "topics": [
      "Metrik",
      "Manhattan uzaklığı",
      "Öklid uzaklığı",
      "Çebişev uzaklığı"
    ]
  },
  "quiz": [
    {
      "question": "Hedef beş sağda, iki yukarıda. Dört hamle neden yetmez?",
      "options": [
        "Her hamle iki ekseni de değiştirmeli.",
        "Bir hamlede doğuya en fazla bir ilerlenebilir.",
        "İki çapraz hamle yapılamaz."
      ],
      "answer": 1,
      "explanation": "Doğu farkı beş olduğundan yol en az beş hamle gerektirir."
    },
    {
      "question": "Hedef (3, 3). Her çaprazın maliyetini 1 yerine 2 yaparsan aynı üç çaprazın toplam bedeli kaç olur?",
      "options": [
        "3 birim",
        "6 birim",
        "9 birim"
      ],
      "answer": 1,
      "explanation": "Üç çaprazın her birine iki yazarsan toplam bedel altıdır. Altı düz hamle de aynı bedele gelir."
    },
    {
      "question": "Şimdi hedef (8, 3). Kuşun uçtuğu doğru kaç birim uzunluğundadır?",
      "options": [
        "8 birim",
        "11 birim",
        "√73 birim"
      ],
      "answer": 2,
      "explanation": "Dik kenarlar 8 ve 3 olduğundan hipotenüsün karesi 64 + 9 = 73 eder."
    }
  ],
  "next": [
    {
      "href": "pick-teoremi.html",
      "title": "Kafes Noktalarından Alan: Pick Teoremi",
      "why": "Noktalı kâğıttaki bir bölgenin alanını yalnız sınırdaki ve içerideki noktaları sayarak bulabilir misin?"
    },
    {
      "href": "cokyuzlu-euler-bagintisi.html",
      "title": "Prizmalarda Euler Bağıntısı",
      "why": "Üçgen tabanlı bir prizmadan ongen tabanlı bir prizmaya geçerken hangi sayısal ilişki korunur?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Taksi uzaklığı",
      "url": "https://mathworld.wolfram.com/TaxicabMetric.html",
      "note": "Dikdörtgen sokak ızgarasında koordinat farklarının toplamını tanımlar."
    },
    {
      "title": "SciPy · Çebişev uzaklığı",
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.chebyshev.html",
      "note": "En büyük mutlak koordinat farkına dayalı Çebişev uzaklığını tanımlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "(3, 3)": {
      "at": 900,
      "question": "Üçüncü hamlenin sonunda mavi taş hangi kavşağa inecek?",
      "description": "Taş üçüncü çaprazı geçiyor. Bu çizgi kuşun altın renkli uçuş çizgisiyle çakışıyor."
    },
    "(5, 3)": {
      "at": 867,
      "question": "Üç çapraz bittiğinde taş ile kırmızı işaret arasında kaç sokak kaldı?",
      "description": "Taş (3, 3) kavşağından sağa yöneldi. Hedef aynı yükseklikte, iki sokak doğuda."
    }
  },
  "reading": {
    "question": "Aynı iki adres arasında üç ayrı uzaklık nasıl doğru olabilir?",
    "intro": "Bir kurye sokakları izliyor. Bir kuş aynı iki nokta arasında düz uçuyor. Harita üzerindeki bir taş da her hamlede komşu sekiz noktadan birine gidebiliyor. Hangisinin hesabında çapraz geçiş bir birim sayılır?",
    "lens": "Üçüncü çapraz hamlenin ardından iki eksende kalan farkı ayrı oku. Hedefe ulaşmak için neden yalnız bir yönde ilerlemek yeterli?",
    "practice": "Aynı yolu üç cetvelle ölç",
    "takeaway": "Sokaklarda iki farkı toplar, düz çizgide Pisagor bağıntısını kullanırsın. Çaprazın da tek hamle sayıldığı oyunda büyük eksen farkı gereken hamle sayısını verir."
  }
};
