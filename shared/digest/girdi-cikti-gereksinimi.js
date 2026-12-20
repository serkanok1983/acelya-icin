window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["girdi-cikti-gereksinimi"] = {
  "slug": "girdi-cikti-gereksinimi",
  "predict": "Teslim edilecek 80 parça için toplam üretim hangi değere yaklaşacak?",
  "transfer": {
    "prompt": "Üretimin dörtte üçü içeride kalıyorsa 60 rulo teslim etmek için toplam kaç rulo gerekir?",
    "answer": "Dışarıya kalan pay dörtte birdir. 60/0,25 = 240 rulo üretirsem 180’i içeride kullanılır ve tam 60’ı teslim edilir."
  },
  "title": "Girdi–Çıktı Modelinde Brüt Üretim",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Seksen ruloluk sipariş için neden yüz yirmi rulo yetmeyebilir? Siparişi 80’de tut. İç kullanım payını %20’den %50’ye çıkarıp sarı kısmı izle.",
  "hook": "Seksen ruloluk sipariş için neden yüz yirmi rulo yetmeyebilir? Müşterinin rulolarını saracağın kâğıdı da kendi atölyende üretiyorsun. Her kâğıt partisinin hazırlanması için aynı kâğıttan gerekiyor. Hesaba ilk sarımı eklemekle işi bitirdiğini sanırsan hangi gereksinimi unutursun?",
  "bigIdea": "Brüt üretim hem dışarıya giden miktarı hem aynı üründen gereken ara girdiyi kapsar. İç kullanım payı a olduğunda toplam üretimin yalnız 1 − a kadarı müşteriye ayrılabilir.",
  "story": [
    "Bir kâğıt atölyesinde üretilen ruloların bir bölümü, aynı dönemin üretiminde ara mal olarak kullanılıyor. Dışarıya teslim edilmesi gereken miktar 80 rulodur. Atölye hem müşterinin rulolarını hem üretimde yeniden kullanılan miktarı karşılamak zorunda.",
    "Bu bir muhasebe ve senaryo modelidir. Dönem içinde stok birikmediği, fire ve kapasite sınırı olmadığı varsayılır. Bir fabrikanın gerçek verimliliğini belirlemek için teslimat, ara girdi ve stokları ayrı ayrı ölçmek gerekir.",
    "Kâğıt fabrikası ruloları yine kendi ürettiği kâğıtla sarıyor. Sipariş formu müşterinin alacağı ruloları gösteriyor. Paketleme bölümü ilk sarım için bir miktar daha kâğıt istedi. Ek kâğıdın hazırlanmasında da aynı malzeme kullanılıyorsa hesap nerede duracak?"
  ],
  "core": [
    {
      "heading": "Brüt üretim",
      "body": "Ara kullanımla nihai kullanımın birlikte oluşturduğu ürün miktarı. Tek sektörlü açık modelde brüt üretim X, nihai talep F ve ara kullanım katsayısı a için X = aX + F yazılır. Sabit bir katsayı ve a’nın birden küçük olması çözümün sonlu ve pozitif kalmasını sağlar."
    },
    {
      "heading": "Ara girdi",
      "body": "Başka bir üretim adımında tüketilen ürün veya hizmet. Üretilen her yüz rulonun sekseni nihai kullanıma kalır. 0,8X = 80 eşitliğinden X = 100 bulunur. Ara kullanım 0,2 × 100 = 20 rulodur."
    },
    {
      "heading": "Nihai talep",
      "body": "Üretim döngüsünün dışındaki kullanıma giden talep. Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister. Bu bir muhasebe ve senaryo modelidir. Dönem içinde stok birikmediği, fire ve kapasite sınırı olmadığı varsayılır. Bir fabrikanın gerçek verimliliğini belirlemek için teslimat, ara girdi ve stokları ayrı ayrı ölçmek gerekir."
    },
    {
      "heading": "Hesabı iki yönden kontrol et",
      "body": "Siparişten başlayarak her turun bir öncekine eklediği miktarı hesaplayabilirsin. Daha kısa bir denetim için brüt üretimden içeride kullanacağın kısmı çıkar. Eline kalan miktar tam siparişe eşit olmalı.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Seksen ruloluk sipariş</strong>",
        "Ara kullanım payı yüzde yirmiyken 80 ruloluk sipariş nasıl karşılanır?",
        "Üretilen her yüz rulonun sekseni nihai kullanıma kalır.",
        "0,8X = 80 eşitliğinden X = 100 bulunur. Ara kullanım 0,2 × 100 = 20 rulodur.",
        "100 brüt üretimden 20 rulo ara kullanıma ve 80 rulo müşteriye gider."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#ic-girdi\">Siparişten brüt üretime git</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Siparişten brüt üretime git",
        "id": "deney-ic-girdi",
        "predict": "80 rulo teslim edeceksen üretimin yarısını içeride kullanmak toplamı neden 120’nin üzerine çıkarır?",
        "do": "Siparişi 80’de tut. İç kullanım payını %20’den %50’ye çıkarıp sarı kısmı izle.",
        "observe": "İlk şeridin yeşil bölümü değişmez. İçeride kullanılan miktar 20’den 80 ruloya çıkar.",
        "explain": "Tur kutuları gereksinim zincirinin ilk üç adımıdır. Üst şerit tüm gereksinimi gösterir. Kesirler rulo eşdeğeridir."
      },
      {
        "title": "Üretimin ara girdiye giden payı · 0 %",
        "predict": "Ara kullanım sıfırsa brüt üretim hangi miktara eşit olur?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 0 % olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Nihai talep = 80 / Ara kullanım = 0 / Brüt üretim = 80. Üretim çarpanı 1. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Dönemde ara mal çekilmediğinde üretilen her birim nihai talebe gider.",
        "id": "deney-uretimin-ara-girdiye-giden-payi-0"
      },
      {
        "title": "Üretimin ara girdiye giden payı · 20 %",
        "predict": "Yüzde yirmiyi siparişin mi brüt üretimin mi üzerinden hesaplamalısın?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 20 % olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Nihai talep = 80 / Ara kullanım = 20 / Brüt üretim = 100. Üretim çarpanı 1,25. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Katsayı toplam üretimdeki paydır. Yalnız 80’in yüzde yirmisini eklemek eksik bırakır.",
        "id": "deney-uretimin-ara-girdiye-giden-payi-20"
      },
      {
        "title": "Üretimin ara girdiye giden payı · 50 %",
        "predict": "Yüzde elli ara kullanımda çarpan neden iki olur?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 50 % olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Nihai talep = 80 / Ara kullanım = 80 / Brüt üretim = 160. Üretim çarpanı 2. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister.",
        "id": "deney-uretimin-ara-girdiye-giden-payi-50"
      }
    ]
  },
  "wow": [
    {
      "title": "Nihai talep",
      "body": "Ara kullanım sıfırsa brüt üretim hangi miktara eşit olur? Dönemde ara mal çekilmediğinde üretilen her birim nihai talebe gider. Üretim çarpanı 1. Ara girdi aynı ürünün iç kullanımına ayrılır."
    },
    {
      "title": "Teknik katsayı",
      "body": "Yüzde yirmiyi siparişin mi brüt üretimin mi üzerinden hesaplamalısın? Katsayı toplam üretimdeki paydır. Yalnız 80’in yüzde yirmisini eklemek eksik bırakır. Üretim çarpanı 1,25. Ara girdi aynı ürünün iç kullanımına ayrılır."
    },
    {
      "title": "Gereksinim çarpanı",
      "body": "Yüzde elli ara kullanımda çarpan neden iki olur? Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister. Üretim çarpanı 2. Ara girdi aynı ürünün iç kullanımına ayrılır."
    }
  ],
  "worked": {
    "title": "Yüz yirmi rulonun açığı",
    "prompt": "Gereken ara pay %50. 120 rulo üretmek neden 80 ruloluk siparişi karşılamaz?",
    "steps": [
      "120 rulonun 60’ı içeride kullanılır.",
      "Müşteriye yalnız 60 kalır. Eksik 20 rulonun da girdisi vardır.",
      "Üretimin yarısı dışarıya kaldığı için 80’i 0,5’e böl."
    ],
    "result": "160 rulo gerekir. Bunun 80’i içeride kalır, 80’i teslim edilir."
  },
  "misconceptions": [
    {
      "myth": "Ara mal payını yalnız son siparişle çarpmak yeterlidir.",
      "truth": "Ara malların üretimi de ara mal istediğinden denklem brüt miktar üzerinden kurulmalıdır."
    },
    {
      "myth": "Çarpan üretimin kapasitesiz biçimde büyüyebileceğini kanıtlar.",
      "truth": "Denklem gereken miktarı hesaplar, tesisin onu üretebileceği ayrıca sınanır."
    }
  ],
  "glossary": [
    {
      "term": "Brüt üretim",
      "definition": "Ara kullanımla nihai kullanımın birlikte oluşturduğu ürün miktarı."
    },
    {
      "term": "Ara girdi",
      "definition": "Başka bir üretim adımında tüketilen ürün veya hizmet."
    },
    {
      "term": "Nihai talep",
      "definition": "Üretim döngüsünün dışındaki kullanıma giden talep."
    },
    {
      "term": "Teknik katsayı",
      "definition": "Bir birim brüt üretim için gerekli ara girdi miktarı."
    },
    {
      "term": "Gereksinim çarpanı",
      "definition": "Nihai talep başına gereken brüt üretim oranı."
    }
  ],
  "bridge": {
    "body": "İki sektörlü bir tabloda hangi girdinin hangi sektörün çıktısına bağlı olduğunu işaretle. Bir sektördeki talep değişiminin diğerine geçişi için çapraz katsayıları da bilmek gerekir.",
    "topics": [
      "Brüt üretim",
      "Ara girdi",
      "Nihai talep"
    ]
  },
  "quiz": [
    {
      "question": "İç kullanım payı bire ulaşırsa pozitif bir siparişi bu modelle nasıl karşılarsın?",
      "options": [
        "İki katını üretirim",
        "Sonlu üretimle karşılayamam",
        "Siparişe bir rulo eklerim"
      ],
      "answer": 1,
      "explanation": "Üretimin tamamı içeride kullanılırsa teslim edilecek pay sıfırdır."
    },
    {
      "question": "Ara kullanım payını neden yalnız dışarıya teslim edilen ürünle çarpmıyoruz?",
      "options": [
        "Ara mal payını yalnız son siparişle çarpmak yeterlidir.",
        "Ara malların üretimi de ara mal istediğinden denklem brüt miktar üzerinden kurulmalıdır.",
        "Çarpan üretimin kapasitesiz biçimde büyüyebileceğini kanıtlar."
      ],
      "answer": 1,
      "explanation": "İlk parti için gereken ara malı da üretirsin. Bu üretimin kendisi de girdi ister. Payı toplam üretime uyguladığında bütün turları kapsarsın."
    },
    {
      "question": "Brüt üretimin yarısı içeride kullanılıyor. 80 birim teslim etmek için kaç birim üretmek gerekir?",
      "options": [
        "80 birim",
        "100 birim",
        "160 birim"
      ],
      "answer": 2,
      "explanation": "Müşteri üretimin yarısını alıyor. 80’i 0,5’e bölerek gereken 160 birimi bulursun. Kalan 80 birimi üretim süreci tüketir."
    }
  ],
  "next": [
    {
      "href": "buyumeye-katki.html",
      "title": "Toplam Büyümede Alt Grupların Katkısı",
      "why": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?"
    },
    {
      "href": "shapley-ile-maliyet-paylasimi.html",
      "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
      "why": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?"
    }
  ],
  "sources": [
    {
      "title": "BEA · Girdi–çıktı hesapları el kitabı",
      "url": "https://www.bea.gov/sites/default/files/methodologies/IOmanual_092906.pdf",
      "note": "Bir endüstrinin üretiminden kendi ara girdilerine ayrılan miktarı üretim tablosunda gösterir."
    },
    {
      "title": "BEA · Sektör tablolarını kullanma rehberi",
      "url": "https://www.bea.gov/resources/guide-interactive-industry-input-output-accounts-tables",
      "note": "Nihai kullanım ile brüt üretim arasındaki bağı tablolarda izlemeye yardımcı olur."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Seksen ruloluk sipariş için neden yüz yirmi rulo yetmeyebilir?",
    "intro": "Müşterinin rulolarını saracağın kâğıdı da kendi atölyende üretiyorsun. Her kâğıt partisinin hazırlanması için aynı kâğıttan gerekiyor. Hesaba ilk sarımı eklemekle işi bitirdiğini sanırsan hangi gereksinimi unutursun?",
    "lens": "Seksen birimin yanına dizilen her yeni dilime bak. Dördüncü dilimden sonra uzun çubuğun ucunda ne kadar boşluk kaldı?",
    "practice": "Her turun yeni gereksinimini bul",
    "takeaway": "Brüt üretim hem dışarıya giden miktarı hem aynı üründen gereken ara girdiyi kapsar. İç kullanım payı a olduğunda toplam üretimin yalnız 1 − a kadarı müşteriye ayrılabilir."
  },
  "moments": {
    "Dörtte bir": {
      "at": 960,
      "question": "Dördüncü dilimi de eklediğinde ne kadar üretimi saydın?",
      "description": "80 + 20 + 5 + 1,25 = 106,25 birim oldu. Tüm zincirin toplamı yaklaşık 106,67."
    },
    "Yarı": {
      "at": 960,
      "question": "Dört dilimden sonra uçta ne kadar boşluk var?",
      "description": "80 + 40 + 20 + 10 = 150 oldu. Gereken toplam 160 birim olduğundan 10 birim daha gerekir."
    }
  }
};
