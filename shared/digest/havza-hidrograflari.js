window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["havza-hidrograflari"] = {
  "slug": "havza-hidrograflari",
  "predict": "Her havzada damlaların çıkışa en sık ulaştığı an ne zaman olur?",
  "transfer": {
    "prompt": "Bir derede debi bir saat boyunca 6 m³/s, öbüründe üç saat boyunca 2 m³/s. Bu aralıklarda hangi dereden daha çok su geçer?",
    "answer": "İlk dereden 6 × 3.600 = 21.600 m³, ikinciden 2 × 10.800 = 21.600 m³ su geçer. İlk derenin debisi daha yüksek olsa da ikinci derenin uzun süre akması hacimleri eşitler."
  },
  "title": "İki Havzanın Hidrografı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı hacimde yağmur suyu iki dereye ulaşırken neden birinin debisi daha erken doruğa çıkar? Hidrograf bir kesitten geçen debinin zamanla değişimini gösterir.",
  "hook": "Aynı hacimde yağmur suyu iki dereye ulaşırken neden birinin debisi daha erken doruğa çıkar? Birer kilometrekarelik iki havzanın her birinde 10 mm etkin yağış akışa katılıyor.",
  "bigIdea": "Hidrograf bir kesitten geçen debinin zamanla değişimini gösterir. Eğrinin altındaki alan su hacmini, en yüksek noktanın konumu ise tepe zamanını verir.",
  "story": [
    "Birer kilometrekarelik iki havzanın her birinde 10 mm etkin yağış akışa katılıyor. Birincide su hızla toplanıyor. İkincide izlediği yollar zamana yayılıyor. Çıkış kesitindeki debiyi yağışın başladığı andan itibaren izle. Yağış ilk başladığında çıkıştaki iki debi neden aynı olabilir?",
    "Bir kentleşme araştırmasında yüksek tepeyi tek başına daha fazla yağışa bağlamak yanıltıcı olur. Eş alanlı olayların sürelerini ve etkin yağış hacimlerini ayrı ayrı denetleyen bir eşleştirme kurabilirsin. Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir. Sekizinci saatte iki debinin eşitliği daha önce neyi gizler?"
  ],
  "core": [
    {
      "heading": "Hidrograf",
      "body": "Debinin belirli bir kesitte zaman boyunca izlediği eğri. Hidrograf bir kesitten geçen debinin zamanla değişimini gösterir. Eğrinin altındaki alan su hacmini, en yüksek noktanın konumu ise tepe zamanını verir.",
      "formula": "Hacim = taban süresi × tepe debisi / 2. Hızlı havza 4 saatte, yavaş havza 8 saatte boşalır. Tepeler sırasıyla 1. ve 3. saattedir."
    },
    {
      "heading": "Dördüncü saatte iki çıkış",
      "body": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer. Dördüncü saatte ilk üçgen tabana iner. İkincisi tepeden sıfıra beş saatte iner ve tepe debisinin 4/5’ini taşır. 2 × 10.000 m³ / (8 × 3.600 s) × 4/5 ≈ 0,556 m³/s."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir. Suyunu ortak çıkış kesitine gönderen arazinin tamamı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İki Havzanın Hidrografı grafiğine dön</a>. Yatay eksen yağış başlangıcından geçen süre (saat), düşey eksen m³/s. Kesikli çizgi Yavaş havza durumunu gösterir.",
    "experiments": [
      {
        "title": "Başlangıç debisi",
        "predict": "Yağış ilk başladığında çıkıştaki iki debi neden aynı olabilir?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 0 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 0 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur.",
        "explain": "Sıfır debi, örnek olayın henüz çıkışa katkıda bulunmadığı başlangıç koşuludur."
      },
      {
        "title": "Dördüncü saatte iki çıkış",
        "predict": "Dördüncü saatte hangi dere hâlâ yağış olayının suyunu taşır?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 4 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 4 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur.",
        "explain": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer."
      },
      {
        "title": "Eğrinin sonu",
        "predict": "Sekizinci saatte iki debinin eşitliği daha önce neyi gizler?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 8 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 8 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur.",
        "explain": "Her iki dere başlangıç düzeyine döner. Buna rağmen dere yatakları aynı saatlerde aynı debiyi görmemiştir."
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıç debisi",
      "body": "Sıfır debi, örnek olayın henüz çıkışa katkıda bulunmadığı başlangıç koşuludur. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    },
    {
      "title": "Dördüncü saatte iki çıkış",
      "body": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer. Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur."
    },
    {
      "title": "Eğrinin sonu",
      "body": "Her iki dere başlangıç düzeyine döner. Buna rağmen dere yatakları aynı saatlerde aynı debiyi görmemiştir. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    }
  ],
  "worked": {
    "title": "Dördüncü saatte iki çıkış",
    "prompt": "Birer kilometrekarelik iki havzanın her birinde 10 mm etkin yağış akışa katılıyor. Birincide su hızla toplanıyor. İkincide izlediği yollar zamana yayılıyor. Çıkış kesitindeki debiyi yağışın başladığı andan itibaren izle. Yağış başlangıcından geçen süre 4 saat için Hızlı havza ve Yavaş havza değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Yağış başlangıcından geçen süre 4 saat için iki durumu aynı birimle yaz. Hacim = taban süresi × tepe debisi / 2. Hızlı havza 4 saatte, yavaş havza 8 saatte boşalır. Tepeler sırasıyla 1. ve 3. saattedir.",
      "Dördüncü saatte ilk üçgen tabana iner. İkincisi tepeden sıfıra beş saatte iner ve tepe debisinin 4/5’ini taşır. 2 × 10.000 m³ / (8 × 3.600 s) × 4/5 ≈ 0,556 m³/s.",
      "Çizelgenin 4 saat satırında hesabı denetle. Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur."
    ],
    "result": "Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur. Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer."
  },
  "misconceptions": [
    {
      "myth": "Yüksek tepe her zaman daha büyük hacimdir.",
      "truth": "Kısa ve sivri bir eğri ile uzun ve basık bir eğrinin alanları eşit olabilir."
    },
    {
      "myth": "Havzanın yarısı dördüncü saatte boşalmıştır.",
      "truth": "Geçen sürenin oranı, değişken debinin taşıdığı hacim oranını doğrudan vermez."
    }
  ],
  "glossary": [
    {
      "term": "Hidrograf",
      "definition": "Debinin belirli bir kesitte zaman boyunca izlediği eğri."
    },
    {
      "term": "Etkin yağış",
      "definition": "Bu modelde dere çıkışına yüzey akışı olarak ulaşan yağış payı."
    },
    {
      "term": "Tepe debisi",
      "definition": "Bir olay sırasında görülen en yüksek anlık su geçişi."
    },
    {
      "term": "Taban süresi",
      "definition": "Doğrudan akışın başlayıp bitmesi arasında geçen süre."
    },
    {
      "term": "Havza",
      "definition": "Suyunu ortak çıkış kesitine gönderen arazinin tamamı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir kentleşme araştırmasında yüksek tepeyi tek başına daha fazla yağışa bağlamak yanıltıcı olur. Eş alanlı olayların sürelerini ve etkin yağış hacimlerini ayrı ayrı denetleyen bir eşleştirme kurabilirsin. Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir."
    ],
    "topics": [
      "Hidrograf",
      "Tepe debisi",
      "Havza"
    ]
  },
  "quiz": [
    {
      "question": "Hangi karşılaştırma iki olayın etkili yağış hacimlerinin eşitliğini sınar?",
      "options": [
        "Debiyi zaman boyunca toplayarak hacimleri karşılaştırma",
        "Yalnız iki tepe yüksekliğini karşılaştırma",
        "Son su damlasının geliş saatini karşılaştırma"
      ],
      "answer": 0,
      "explanation": "Hidrograf bir kesitten geçen debinin zamanla değişimini gösterir. Eğrinin altındaki alan su hacmini, en yüksek noktanın konumu ise tepe zamanını verir. Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer."
    },
    {
      "question": "İki Havzanın Hidrografı örneğinde Yağış başlangıcından geçen süre 0 saat iken “Yavaş havza” için hangi değer elde edilir?",
      "options": [
        "0 m³/s",
        "1 m³/s",
        "2 m³/s"
      ],
      "answer": 0,
      "explanation": "Hacim = taban süresi × tepe debisi / 2. Hızlı havza 4 saatte, yavaş havza 8 saatte boşalır. Tepeler sırasıyla 1. ve 3. saattedir. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    },
    {
      "question": "İki Havzanın Hidrografı örneğinde Yağış başlangıcından geçen süre 8 saat iken “Hızlı havza” için hangi değer elde edilir?",
      "options": [
        "0 m³/s",
        "1 m³/s",
        "2 m³/s"
      ],
      "answer": 0,
      "explanation": "Hacim = taban süresi × tepe debisi / 2. Hızlı havza 4 saatte, yavaş havza 8 saatte boşalır. Tepeler sırasıyla 1. ve 3. saattedir. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın hidrograf kavramıyla ilişkilendir."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Atmosfer ve Hava dersindeki örneği bu çalışmada kullandığın hidrograf kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "USGS · Akarsu debisi ve su döngüsü",
      "url": "https://www.usgs.gov/water-science-school/science/streamflow-and-water-cycle",
      "note": "Akarsu akışının yağış, zaman ve havza yüzeyiyle ilişkisini açıklar."
    },
    {
      "title": "USGS · Yüzey akışı",
      "url": "https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle",
      "note": "Yüzeyde ilerleyen suyu sızma ve depolamadan ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
