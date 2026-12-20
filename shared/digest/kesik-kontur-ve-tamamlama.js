window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kesik-kontur-ve-tamamlama"] = {
  "predict": "Sağ kenardaki açıklık büyüdükçe iki uç aynı doğrultuda kalacak mı?",
  "transfer": {
    "prompt": "Bir restorasyonda eksik konturu okura nasıl gösterirsin?",
    "answer": "Korunan izleri sürekli, önerdiğim eklemeyi kesikli çizerim. Ayrımı açıklayıp aynı uçlara uyan bir başka çizgiyi de gösteririm."
  },
  "slug": "kesik-kontur-ve-tamamlama",
  "title": "Kesik konturu gözle tamamlamak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Gözünün tamamladığı çizginin ne kadarı kâğıtta? Önce düz bir yol kur. Sonra yayı bük ve tahmini gizleyerek hangi izlerin kaldığını gör.",
  "hook": "Gözünün tamamladığı çizginin ne kadarı kâğıtta? Bir kalem izi lekenin altında kaybolup öbür yanda aynı hizada beliriyor. Lekenin altındaki yolu bir arkadaşın dümdüz, diğeri eğri olarak çiziyor. Hangisini eleyebilirsin?",
  "bigIdea": "Kesinti boyunca birden çok yol aynı uçlarla birleşebilir. Tamamlama önerini çizilmiş bölümden ayırırsan hangi ek bulgunun fikrini değiştireceğini de gösterebilirsin.",
  "story": [
    "Bir illüstratör çerçeveyi tek çizgide çizmiş, sağ kenarın ortasında kalemi kaldırmış. İki denemede köşeler ve diğer üç kenar aynı. Öyleyse gördüğün çizgiyle zihninde sürdürdüğün çizgiyi ayrı tarif edebilirsin. Açıklık büyüyünce bu tarifin nasıl değişiyor?",
    "“Sağ kenardaki iki dikey uç arasında 12 birim boşluk var.” “Sağ kenardaki iki dikey uç arasında bu kez 60 birim boşluk var.” Kesintiyi tek çizgi olarak okumak hâlâ mümkün. Bu okumada gözün tamamladığı bölüm ilk denemeden daha uzundur. Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız."
  ],
  "core": [
    {
      "heading": "Kesik kontur",
      "body": "Bir biçimin çevresinde çizginin bilerek veya kazayla kapanmadan kaldığı sınır. Kısa kesintinin iki yanındaki çizgiler aynı doğru üzerinde devam ediyor. Uçların hizası ve yakınlığı, aradaki bölümü aynı dikey çizginin devamı olarak okumaya dayanak verir."
    },
    {
      "heading": "Hizalanma",
      "body": "Ayrı parçaların aynı doğru veya yön üzerinde karşılık bulması. Aynı hiza korunurken sağ kenarın daha büyük bir bölümü çizilmeden bırakılmış. Kesintiyi tek çizgi olarak okumak hâlâ mümkün. Bu okumada gözün tamamladığı bölüm ilk denemeden daha uzundur."
    },
    {
      "heading": "Algısal tamamlama",
      "body": "Kesintili görsel izleri sürekliliği olan bir yapı halinde okuma eğilimi. Kıvrılan ucun teğeti düz devamla uyuşmayan ikinci bir ipucu oluşturur. Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız."
    },
    {
      "heading": "Uçlara teğet bir eğri",
      "body": "Uçların ikisi de yatay doğrultuda bitiyor. Ortada yükselip sonra alçalan bir yay da her iki uca yatay yaklaşabilir. Ortadaki bir noktadan ek iz bulmak bu yolların bazılarını elemeni sağlar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni bir örnekte kesik kontur</strong>",
        "Bir afişte eksik kenarın iki ucu aynı hizada, fakat bir uçta çizgi belirgin biçimde sağa kıvrılıyor. Düz devam okuması nasıl değişir?",
        "Uçların konumuna ek olarak uçlardaki çizgi yönünü izle.",
        "Kıvrılan ucun teğeti düz devamla uyuşmayan ikinci bir ipucu oluşturur.",
        "Düz çizgiyle kapatma olası yorumlardan biridir. Kıvrılarak devam da ayrıca sınanmalıdır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#eksik-yay\">Aynı uçlar, üç olasılık</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı uçlar, üç olasılık",
        "id": "deney-eksik-yay",
        "predict": "İki parçanın doğrultusu aynıysa aralarında düz bir çizgi olduğunu söyleyebilir misin?",
        "do": "Önce düz bir yol kur. Sonra yayı bük ve tahmini gizleyerek hangi izlerin kaldığını gör.",
        "observe": "Orta bölüm bükülse de iki turkuaz parçanın yerleri ve uzunlukları değişmiyor.",
        "explain": "Sarı kesikler bir varsayımı gösterir. İki uç arası 160 birim, eğrinin uzunluğu ise seçilen yola bağlıdır."
      },
      {
        "title": "Kısa kesinti",
        "predict": "Bir kenarında açıklık bulunan çerçeveyi hangi izlerden yola çıkarak kapalı bir dikdörtgen gibi okursun?",
        "do": "“Kısa kesinti” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Kısa kesintinin iki yanındaki çizgiler aynı doğru üzerinde devam ediyor.",
        "explain": "Uçların hizası ve yakınlığı, aradaki bölümü aynı dikey çizginin devamı olarak okumaya dayanak verir.",
        "id": "deney-kisa-kesinti-ilk-okuma"
      },
      {
        "title": "Uzun kesinti",
        "predict": "“Uzun kesinti” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Kısa kesintinin iki yanındaki çizgiler aynı doğru üzerinde devam ediyor.",
        "do": "“Uzun kesinti” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Aynı hiza korunurken sağ kenarın daha büyük bir bölümü çizilmeden bırakılmış.",
        "explain": "Kesintiyi tek çizgi olarak okumak hâlâ mümkün. Bu okumada gözün tamamladığı bölüm ilk denemeden daha uzundur.",
        "id": "deney-uzun-kesinti-karsilastirma"
      },
      {
        "title": "Algısal tamamlama",
        "predict": "İki çizimi tamamlamak için aynı uzunlukta kalem hareketi gerekir mi?",
        "do": "Sağ tarafta çizilmemiş bölümü iki görünümde ölç. Diğer üç kenarın ortak olduğunu doğrula.",
        "observe": "Düz bir çizgiyle tamamlarsan uzun açıklık 60, kısa açıklık 12 birim gerektirir. İlki diğerinin beş katıdır.",
        "explain": "Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız.",
        "id": "deney-algisal-tamamlama-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Kısa kesinti",
      "body": "Kısa kesintinin iki yanındaki çizgiler aynı doğru üzerinde devam ediyor. Uçların hizası ve yakınlığı, aradaki bölümü aynı dikey çizginin devamı olarak okumaya dayanak verir."
    },
    {
      "title": "Uzun kesinti",
      "body": "Aynı hiza korunurken sağ kenarın daha büyük bir bölümü çizilmeden bırakılmış. Kesintiyi tek çizgi olarak okumak hâlâ mümkün. Bu okumada gözün tamamladığı bölüm ilk denemeden daha uzundur."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız."
    }
  ],
  "worked": {
    "title": "Ortada kalan nokta",
    "prompt": "İki ucun tam ortasında, ortak hizadan 20 birim yukarıda özgün bir iz buldun. Düz bir tamamlama bu izden geçer mi?",
    "steps": [
      "Uçları birleştiren doğruyu yatay çiz.",
      "Orta noktada bu doğrunun sapması sıfırdır.",
      "Bulunan iz aynı yatay konumda ama 20 birim daha yukarıda."
    ],
    "result": "İz aynı çizgiye aitse düz yol elenir. Yukarı kıvrılan birden çok yol hâlâ mümkün."
  },
  "misconceptions": [
    {
      "myth": "Göz boşluğu tamamlıyorsa kâğıtta da çizgi vardır.",
      "truth": "Uçların hizası ve yakınlığı, aradaki bölümü aynı dikey çizginin devamı olarak okumaya dayanak verir. Düz çizgiyle kapatma olası yorumlardan biridir. Kıvrılarak devam da ayrıca sınanmalıdır."
    },
    {
      "myth": "Açıklığın her izleyici için geçerli tek bir kapanma eşiği vardır.",
      "truth": "Kesintiyi tek çizgi olarak okumak hâlâ mümkün. Bu okumada gözün tamamladığı bölüm ilk denemeden daha uzundur. Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız."
    }
  ],
  "glossary": [
    {
      "term": "Kesik kontur",
      "definition": "Bir biçimin çevresinde çizginin bilerek veya kazayla kapanmadan kaldığı sınır."
    },
    {
      "term": "Hizalanma",
      "definition": "Ayrı parçaların aynı doğru veya yön üzerinde karşılık bulması."
    },
    {
      "term": "Algısal tamamlama",
      "definition": "Kesintili görsel izleri sürekliliği olan bir yapı halinde okuma eğilimi."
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
      "Kesik kontur",
      "Hizalanma",
      "Algısal tamamlama"
    ],
    "body": [
      "“Kesik konturu gözle tamamlamak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir afişte eksik kenarın iki ucu aynı hizada, fakat bir uçta çizgi belirgin biçimde sağa kıvrılıyor. Düz devam okuması nasıl değişir? Kıvrılan ucun teğeti düz devamla uyuşmayan ikinci bir ipucu oluşturur. Çerçeveyi tamamlayan hayalî kenar çizimde ölçülebilir bir mürekkep izi değildir. Bir izleyicinin nerede artık açık biçim gördüğünü yalnızca açıklığın uzunluğundan çıkaramayız."
    ]
  },
  "quiz": [
    {
      "question": "Bir çizginin eksik parçasını en iyi hangi bulgu sınırlar?",
      "options": [
        "Kılavuzun parlaklığı",
        "Boşlukta aynı ize ait bir parça",
        "Resmin sergilendiği duvar"
      ],
      "answer": 1,
      "explanation": "Yeni parça olası yolların bazılarının geçemeyeceği bir konum ekler."
    },
    {
      "question": "Bir biçimin çevresinde çizginin bilerek veya kazayla kapanmadan kaldığı sınır. Bu tanım hangi terime ait?",
      "options": [
        "Hizalanma",
        "Algısal tamamlama",
        "Kesik kontur"
      ],
      "answer": 2,
      "explanation": "Kesik kontur bu örnekte şöyle izlenebilir: Kısa kesintinin iki yanındaki çizgiler aynı doğru üzerinde devam ediyor."
    },
    {
      "question": "Bir afişte eksik kenarın iki ucu aynı hizada, fakat bir uçta çizgi belirgin biçimde sağa kıvrılıyor. Düz devam okuması nasıl değişir?",
      "options": [
        "Düz çizgiyle kapatma olası yorumlardan biridir. Kıvrılarak devam da ayrıca sınanmalıdır.",
        "Açıklığın her izleyici için geçerli tek bir kapanma eşiği vardır.",
        "Göz boşluğu tamamlıyorsa kâğıtta da çizgi vardır."
      ],
      "answer": 0,
      "explanation": "Uçların konumuna ek olarak uçlardaki çizgi yönünü izle. Kıvrılan ucun teğeti düz devamla uyuşmayan ikinci bir ipucu oluşturur."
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
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Gözünün tamamladığı çizginin ne kadarı kâğıtta?",
    "intro": "Bir kalem izi lekenin altında kaybolup öbür yanda aynı hizada beliriyor. Lekenin altındaki yolu bir arkadaşın dümdüz, diğeri eğri olarak çiziyor. Hangisini eleyebilirsin?",
    "lens": "İki renkli ucun yüksekliğine bak. Kılavuz açıldığında gerçekten çizili bölümün nerede bittiğini bul.",
    "practice": "Eksik yolu yeniden çiz",
    "takeaway": "Kesinti boyunca birden çok yol aynı uçlarla birleşebilir. Tamamlama önerini çizilmiş bölümden ayırırsan hangi ek bulgunun fikrini değiştireceğini de gösterebilirsin."
  },
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Boşluk büyürken uçlar yatayda da ayrılıyor mu?",
      "description": "İki uç düşeyde uzaklaşıyor. Aynı düşey doğru üzerinde kalıyorlar."
    },
    "Kılavuzları göster": {
      "at": 500,
      "question": "Kılavuzdaki açıklık ilk değerin kaç katı oldu?",
      "description": "İlk açıklık 12 birimdi. Yarıda 36 birime ulaşarak üç katına çıktı."
    }
  }
};
