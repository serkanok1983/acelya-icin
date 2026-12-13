window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sehir-uzaklik-metrikleri"] = {
  "slug": "sehir-uzaklik-metrikleri",
  "title": "Bir Şehirde Üç Ayrı Uzaklık",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı başlangıç ve hedef için üç farklı uzaklık doğru olabilir mi? Hangi hareketlere izin verildiğini önce belirle.",
  "hook": "Aynı başlangıç ve hedef için üç farklı uzaklık doğru olabilir mi? Hangi hareketlere izin verildiğini önce belirle.",
  "predict": "Çapraz adıma izin verirsen hedefe en az kaç adımda ulaşırsın?",
  "transfer": {
    "prompt": "Kareli bir kentte iki kafe var. Biri bulunduğun yerin 5 sokak doğusunda, öteki 3 sokak doğu ve 3 sokak kuzeyinde. Kuş uçuşu en yakın kafe, sokakları izlediğinde de en yakın mı?",
    "answer": "Sokak aralıkları eşitse ikinci kafeye kuş uçuşu uzaklık yaklaşık 4,24 birimdir. Yatay ve düşey sokakları izlemen gerektiğindeyse aynı yol 6 birime çıkar. İlk kafeye doğrudan 5 birimde yürüyebildiğin için tercih sırası değişir."
  },
  "bigIdea": "Manhattan uzaklığı bileşen büyüklüklerinin toplamı, Öklid uzaklığı kareler toplamının karekökü, Çebişev uzaklığı bileşen büyüklüklerinin en büyüğüdür. Sonuncuda çapraz adımın maliyeti yatay adımla aynıdır.",
  "story": [
    "Düzlemde başlangıcı (0, 0), hedefi (x, 3) işaretle. Bir kurye yalnız dik sokaklardan yürüyebiliyor, bir kuş doğrudan uçuyor, bir oyun taşı ise bir adımda iki koordinatı birden birer birim değiştirebiliyor. Her model kendi yol maliyetini sayıyor.",
    "Gerçek şehirde çıkmaz sokaklar, engeller ve hız farkları bulunabilir. Buradaki bağıntılar boş ve düzenli bir düzlem varsayar. Çapraz geçişe izin vermek tek başına maliyeti tanımlamaz; çaprazın bir adım mı yoksa √2 birim mi sayıldığı da gerekir."
  ],
  "core": [
    {
      "heading": "Metrik",
      "body": "İki nokta arasında negatif olmayan, simetrik ve üçgen eşitsizliğini sağlayan uzaklık kuralı; sıfır ancak aynı noktada elde edilir. Manhattan uzaklığı bileşen büyüklüklerinin toplamı, Öklid uzaklığı kareler toplamının karekökü, Çebişev uzaklığı bileşen büyüklüklerinin en büyüğüdür. Sonuncuda çapraz adımın maliyeti yatay adımla aynıdır."
    },
    {
      "heading": "Manhattan uzaklığı",
      "body": "Eksen yönlerindeki mutlak koordinat farklarının toplamı. Yalnız dik sokaklarda dört doğu ve üç kuzey adımı gerekir, toplam yedi. Kuş için kareler toplamı 16 + 9 = 25 ve doğrusal mesafe 5'tir. Oyun taşı üç çapraz ve bir yatay adım kullanır."
    },
    {
      "heading": "Öklid uzaklığı",
      "body": "Dik koordinat farklarının kareleri toplamının karekökü. Manhattan 11, Çebişev 8 verir. Öklid uzaklığı √73 olarak ikisinin arasındadır. Gerçek şehirde çıkmaz sokaklar, engeller ve hız farkları bulunabilir. Buradaki bağıntılar boş ve düzenli bir düzlem varsayar. Çapraz geçişe izin vermek tek başına maliyeti tanımlamaz; çaprazın bir adım mı yoksa √2 birim mi sayıldığı da gerekir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Hedefin doğu koordinatı ayarını değiştirince “Uzaklık (birim)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Hedefin doğu koordinatı · 0",
        "predict": "Doğu farkı sıfırken üç uzaklık neden eşittir?",
        "do": "“Hedefin doğu koordinatı” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Manhattan = 3 / Öklid = 3 / Çebişev = 3. Başlangıç (0, 0), hedef (0, 3). Yatay fark 0, düşey fark 3 birim.",
        "explain": "Yalnız kuzey boyunca üç birim ilerlenir; çapraz adım veya kestirme kazanç sağlamaz."
      },
      {
        "title": "Hedefin doğu koordinatı · 3",
        "predict": "Hedef (3, 3) olursa oyun taşı ile yaya arasındaki fark nedir?",
        "do": "“Hedefin doğu koordinatı” ayarını 3 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Manhattan = 6 / Öklid = 4,242641 / Çebişev = 3. Başlangıç (0, 0), hedef (3, 3). Yatay fark 3, düşey fark 3 birim.",
        "explain": "Oyun taşı üç çapraz adım kullanırken yaya altı dik adım atar."
      },
      {
        "title": "Hedefin doğu koordinatı · 8",
        "predict": "Doğu farkı sekize çıktığında en büyük ve en küçük ölçü hangileridir?",
        "do": "“Hedefin doğu koordinatı” ayarını 8 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Manhattan = 11 / Öklid = 8,544004 / Çebişev = 8. Başlangıç (0, 0), hedef (8, 3). Yatay fark 8, düşey fark 3 birim.",
        "explain": "Manhattan 11, Çebişev 8 verir. Öklid uzaklığı √73 olarak ikisinin arasındadır."
      }
    ]
  },
  "wow": [
    {
      "title": "Öklid uzaklığı",
      "body": "Doğu farkı sıfırken üç uzaklık neden eşittir? Yalnız kuzey boyunca üç birim ilerlenir; çapraz adım veya kestirme kazanç sağlamaz. Başlangıç (0, 0), hedef (0, 3). Yatay fark 0, düşey fark 3 birim."
    },
    {
      "title": "Çebişev uzaklığı",
      "body": "Hedef (3, 3) olursa oyun taşı ile yaya arasındaki fark nedir? Oyun taşı üç çapraz adım kullanırken yaya altı dik adım atar. Başlangıç (0, 0), hedef (3, 3). Yatay fark 3, düşey fark 3 birim."
    },
    {
      "title": "Adım maliyeti",
      "body": "Doğu farkı sekize çıktığında en büyük ve en küçük ölçü hangileridir? Manhattan 11, Çebişev 8 verir. Öklid uzaklığı √73 olarak ikisinin arasındadır. Başlangıç (0, 0), hedef (8, 3). Yatay fark 8, düşey fark 3 birim."
    }
  ],
  "worked": {
    "prompt": "Hedef (4, 3) için üç uzaklık ne çıkar?",
    "steps": [
      "Yalnız dik sokaklarda dört doğu ve üç kuzey adımı gerekir, toplam yedi.",
      "Kuş için kareler toplamı 16 + 9 = 25 ve doğrusal mesafe 5'tir. Oyun taşı üç çapraz ve bir yatay adım kullanır."
    ],
    "result": "Üç model sırasıyla 7, 5 ve 4 birim verir. Her cevap kendi izinli hareketleriyle denetlenebilir."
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
      "Öklid uzaklığı"
    ]
  },
  "quiz": [
    {
      "question": "Hedefin doğu koordinatı → 0. “Manhattan” satırında hangi değeri bulursun?",
      "options": [
        "6 birim",
        "3 birim",
        "11 birim"
      ],
      "answer": 1,
      "explanation": "Yalnız kuzey boyunca üç birim ilerlenir; çapraz adım veya kestirme kazanç sağlamaz. Başlangıç (0, 0), hedef (0, 3). Yatay fark 0, düşey fark 3 birim."
    },
    {
      "question": "Bir Şehirde Üç Ayrı Uzaklık örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Üç sayıdan en küçüğü doğrudan fiziksel yol uzunluğudur.",
        "Çebişev modeli çapraz adımı bir sayar. Fiziksel doğru parçası uzunluğu hesaplandığında düzlemde Öklid uzaklığı kullanılır.",
        "Çapraz geçişe izin verilen her oyunda aynı uzaklık geçerlidir."
      ],
      "answer": 1,
      "explanation": "Çebişev modeli çapraz adımı bir sayar. Fiziksel doğru parçası uzunluğu hesaplandığında düzlemde Öklid uzaklığı kullanılır. Gerçek şehirde çıkmaz sokaklar, engeller ve hız farkları bulunabilir. Buradaki bağıntılar boş ve düzenli bir düzlem varsayar. Çapraz geçişe izin vermek tek başına maliyeti tanımlamaz; çaprazın bir adım mı yoksa √2 birim mi sayıldığı da gerekir."
    },
    {
      "question": "Hedefin doğu koordinatı → 8. “Öklid” satırında hangi değeri bulursun?",
      "options": [
        "3 birim",
        "4,242641 birim",
        "8,544004 birim"
      ],
      "answer": 2,
      "explanation": "Manhattan 11, Çebişev 8 verir. Öklid uzaklığı √73 olarak ikisinin arasındadır. Başlangıç (0, 0), hedef (8, 3). Yatay fark 8, düşey fark 3 birim."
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
  "revision": "Aralık 2026"
};
