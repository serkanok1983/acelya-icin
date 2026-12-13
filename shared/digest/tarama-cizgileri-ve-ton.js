window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tarama-cizgileri-ve-ton"] = {
  "slug": "tarama-cizgileri-ve-ton",
  "predict": "Çizgi aralığı yarıya indiğinde çizgiler arasında ne kadar kâğıt görünecek?",
  "transfer": {
    "prompt": "Bir gravürün bütününü iki kat büyütüyorsun. Çizgilerin kalınlığı da aralıkları da iki katına çıkıyor. Mürekkebin kapladığı alanın kâğıda oranı değişir mi?",
    "answer": "Bir tarama çizgisinin eniyle komşu çizgiye olan merkez uzaklığı aynı oranda büyür. İkisinin oranı sabit kaldığından mürekkep yine aynı payı kaplar. Yakından bakınca tek tek çizgileri seçmek ise kolaylaşabilir."
  },
  "title": "Tarama çizgileriyle ton kurmak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir çizer gölge eklemek istiyor. Aynı kalemle aynı kalınlıkta izler çizerken bir alanın uzaktan daha koyu görünmesini nasıl sağlarsın?",
  "hook": "Aynı kalemle aynı kalınlıkta izler çizerken bir alanın uzaktan daha koyu görünmesini nasıl sağlarsın?",
  "bigIdea": "Bir yüzeyin ne kadarını mürekkebin kapladığını çizgilerin kalınlığı ve aralarındaki uzaklık birlikte belirler. Eşit kalınlıktaki çizgiler sıklaştıkça daha az kâğıt görünür ve taranan bölge uzaktan daha koyu algılanır.",
  "story": [
    "Bir çizer gölge eklemek istiyor. Kalemin ucu ve mürekkep rengi sabit, çizgilerin boyu ile yönü de iki denemede aynı. Çizer yalnızca bir çizgiden ötekine ne kadar boşluk bırakacağına karar verebiliyor. Örneklere biraz uzaktan bakıp sonra çizgileri say.",
    "“Dikey çizgiler 2 birim kalınlığında, merkezleri 12 birim aralıklı.” “Dikey çizgiler yine 2 birim kalınlığında, merkezleri 6 birim aralıklı.” Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir. Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
  ],
  "core": [
    {
      "heading": "Tarama",
      "body": "Bir yüzeyi çizgilerle bölerek ton veya yön etkisi kurma yöntemi. İlk örnekte komşu çizgiler arasında geniş açık şeritler seçiliyor. Her 12 birimlik yatay aralığın yalnızca 2 birimi mürekkepli olduğundan zemin geniş yer kaplar."
    },
    {
      "heading": "Çizgi aralığı",
      "body": "Yan yana iki çizginin merkezleri arasındaki mesafe. İkinci örnekte aynı genişlikteki bölgede yaklaşık iki kat çizgi var. Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir."
    },
    {
      "heading": "Ton değeri",
      "body": "Bir görsel alanın açık ya da koyu görünme derecesi. İlk şeritte dörtte bir, ikinci şeritte sekizde bir oranı çıkar. Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Seyrek tarama · ilk okuma",
        "predict": "Aynı kalemle aynı kalınlıkta izler çizerken bir alanın uzaktan daha koyu görünmesini nasıl sağlarsın?",
        "do": "“Seyrek tarama” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İlk örnekte komşu çizgiler arasında geniş açık şeritler seçiliyor.",
        "explain": "Her 12 birimlik yatay aralığın yalnızca 2 birimi mürekkepli olduğundan zemin geniş yer kaplar."
      },
      {
        "title": "Sık tarama · karşılaştırma",
        "predict": "“Sık tarama” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İlk örnekte komşu çizgiler arasında geniş açık şeritler seçiliyor.",
        "do": "“Sık tarama” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "İkinci örnekte aynı genişlikteki bölgede yaklaşık iki kat çizgi var.",
        "explain": "Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir."
      },
      {
        "title": "Ton değeri · sınır",
        "predict": "İki taramada çizginin kendi kalınlığı mı, çizgiyle zemin arasındaki oran mı değişiyor?",
        "do": "Her görünümde iki komşu merkez arasındaki mürekkepli ve açık bölümün genişliğini hesapla.",
        "observe": "Seyrek taramada 2 birim iz ve 10 birim boşluk, sık taramada 2 birim iz ve 4 birim boşluk vardır.",
        "explain": "Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
      }
    ]
  },
  "wow": [
    {
      "title": "Seyrek tarama",
      "body": "İlk örnekte komşu çizgiler arasında geniş açık şeritler seçiliyor. Her 12 birimlik yatay aralığın yalnızca 2 birimi mürekkepli olduğundan zemin geniş yer kaplar."
    },
    {
      "title": "Sık tarama",
      "body": "İkinci örnekte aynı genişlikteki bölgede yaklaşık iki kat çizgi var. Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte tarama",
    "prompt": "Bir gravürde iki şeridin çizgileri 1 mm kalınlıkta. Merkezler birinde 4, diğerinde 8 mm aralıklı. Hangisi daha çok kâğıt örter?",
    "steps": [
      "Her tekrarda koyu olan 1 mm’yi ayrı ayrı toplam aralığa böl.",
      "İlk şeritte dörtte bir, ikinci şeritte sekizde bir oranı çıkar."
    ],
    "result": "Dört milimetrelik düzende koyu çizgiler alanın daha büyük bölümünü örter."
  },
  "misconceptions": [
    {
      "myth": "Çizgiler sıklaşırsa her çizginin mürekkebi de koyulaşır.",
      "truth": "Her 12 birimlik yatay aralığın yalnızca 2 birimi mürekkepli olduğundan zemin geniş yer kaplar. Dört milimetrelik düzende koyu çizgiler alanın daha büyük bölümünü örter."
    },
    {
      "myth": "Bir çizimin tonunu yalnızca tek çizginin kalınlığı belirler.",
      "truth": "Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir. Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
    }
  ],
  "glossary": [
    {
      "term": "Tarama",
      "definition": "Bir yüzeyi çizgilerle bölerek ton veya yön etkisi kurma yöntemi."
    },
    {
      "term": "Çizgi aralığı",
      "definition": "Yan yana iki çizginin merkezleri arasındaki mesafe."
    },
    {
      "term": "Ton değeri",
      "definition": "Bir görsel alanın açık ya da koyu görünme derecesi."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Tarama",
      "Çizgi aralığı",
      "Ton değeri"
    ],
    "body": [
      "“Tarama çizgileriyle ton kurmak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir gravürde iki şeridin çizgileri 1 mm kalınlıkta. Merkezler birinde 4, diğerinde 8 mm aralıklı. Hangisi daha çok kâğıt örter? İlk şeritte dörtte bir, ikinci şeritte sekizde bir oranı çıkar. Ekranın çözünürlüğü ve bakış uzaklığı çok ince çizgilerin ne kadar ayrı seçildiğini değiştirir. Bu deneme gerçek kâğıttaki mürekkep yayılmasını ve yüzey dokusunu modellemez."
    ]
  },
  "quiz": [
    {
      "question": "“Seyrek tarama” ile “Sık tarama” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Çizgiler sıklaşırsa her çizginin mürekkebi de koyulaşır",
        "İkinci örnekte aynı genişlikteki bölgede yaklaşık iki kat çizgi var.",
        "Bir çizimin tonunu yalnızca tek çizginin kalınlığı belirler"
      ],
      "answer": 1,
      "explanation": "Tek çizginin rengi aynı kalırken birim genişliğe düşen koyu alan artar. Bütün bölge daha koyu bir ton verebilir."
    },
    {
      "question": "Bir yüzeyi çizgilerle bölerek ton veya yön etkisi kurma yöntemi Bu tanım hangi terime ait?",
      "options": [
        "Çizgi aralığı",
        "Ton değeri",
        "Tarama"
      ],
      "answer": 2,
      "explanation": "Tarama bu örnekte şöyle izlenebilir: İlk örnekte komşu çizgiler arasında geniş açık şeritler seçiliyor."
    },
    {
      "question": "Bir gravürde iki şeridin çizgileri 1 mm kalınlıkta. Merkezler birinde 4, diğerinde 8 mm aralıklı. Hangisi daha çok kâğıt örter?",
      "options": [
        "Dört milimetrelik düzende koyu çizgiler alanın daha büyük bölümünü örter.",
        "Bir çizimin tonunu yalnızca tek çizginin kalınlığı belirler.",
        "Çizgiler sıklaşırsa her çizginin mürekkebi de koyulaşır."
      ],
      "answer": 0,
      "explanation": "Her tekrarda koyu olan 1 mm’yi ayrı ayrı toplam aralığa böl. İlk şeritte dörtte bir, ikinci şeritte sekizde bir oranı çıkar."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Çizgi",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-line",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "National Gallery of Art · Doku",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-texture",
      "note": "Gerçek yüzey ile çizimden çıkarılan doku etkisi arasındaki farkı incele."
    }
  ],
  "revision": "Aralık 2026"
};
