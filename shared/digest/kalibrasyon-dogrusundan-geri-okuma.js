window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kalibrasyon-dogrusundan-geri-okuma"] = {
  "slug": "kalibrasyon-dogrusundan-geri-okuma",
  "predict": "Önce sıfır kaymasını giderip sonra ölçeğe bölersen 54 okuması kaç dereceye karşılık gelir?",
  "transfer": {
    "prompt": "Sensör her sıcaklıkta 2 gösterseydi bu okumadan sıcaklığı bulabilir miydin?",
    "answer": "Duyarlılık sıfır olurdu. Yatay doğrunun bütün noktaları aynı okumayı verdiğinden tek bir sıcaklık seçemezdim."
  },
  "title": "Kalibrasyon Doğrusunu Tersten Okumak",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ekranda 54 yazıyorsa sıcaklık neden 40 derece olabilir? Göstergeyi 54 yap. Duyarlılığı 1,3’ten 2’ye çıkarıp kesikli çizgiyi izle.",
  "hook": "Ekranda 54 yazıyorsa sıcaklık neden 40 derece olabilir? Bir sensörün sıfır derecede bile iki birim gösterdiğini biliyorsun. Her derece artışa karşılık gösterge 1,3 birim yükseliyor. Önce hangi düzeltmeyi yaparsın?",
  "bigIdea": "Kalibrasyon doğrusu bilinen sıcaklıkları gösterge değerlerine bağlar. Doğruyu tersten okumak için sabit kaymayı çıkarıp kalan değeri sıfırdan farklı duyarlılığa böl.",
  "story": [
    "Sınıftaki sensör 0 °C banyoda 2, 25 °C banyoda 28, 50 °C banyoda 54 gösteriyor. Geri kalan iki referans da aynı doğru üzerinde. Bir su örneği için yalnızca ham göstergeyi biliyorsun. Referanslarla kurduğun ilişkiyi kullanarak örneğin sıcaklığını bul.",
    "Model referanslardaki dağılımı sıfır sayar. Gerçek kalibrasyonda referansların belirsizliği, tekrarlanabilirlik ve doğrudan sapma incelenir. Referans aralığının dışında aynı doğruyu uzatmak ayrıca gerekçelendirilmelidir.",
    "Bir fırıncı göstergenin hep iki birim fazla okuduğunu düşünüyordu. Soğukta bu fikir doğru görünüyordu. Isıyı artırınca iki gösterge birbirinden daha da uzaklaştı. İkinci bir bilinen sıcaklık, başlangıçtaki kaymanın yanı sıra ölçeğin aralıklarını da karşılaştırmasına fırsat verdi."
  ],
  "core": [
    {
      "heading": "Kalibrasyon doğrusu",
      "body": "Bilinen sıcaklığa T, göstergeye G diyelim. İki referans arasındaki gösterge artışı 26, gerçek artış 25 derecedir. Böylece G = 2 + 1,04T yazılır. Bilinmeyen sıcaklığı bulmak için önce ofseti çıkar, sonra eğime böl."
    },
    {
      "heading": "Ofset",
      "body": "Ham gösterge 67 °C olsun. Sıfır ofsetini çıkarınca 65 kalır. 65'i 1,04'e bölünce örnek için 62,5 °C bulursun. Doğruya geri koyarak 2 + 1,04 × 62,5 = 67 sonucunu denetle. Ofseti çıkarınca 52 kalır; 1,04'e bölmek 50 verir."
    },
    {
      "heading": "Duyarlılık",
      "body": "Tek bir referans eğimi belirlemeye yetmez. G = 2 + 1,04T ilişkisine geri koyma ters işlemin tutarlılık denetimidir. Model referanslardaki dağılımı sıfır sayar."
    },
    {
      "heading": "Duyarlılığın birimi",
      "body": "Düşey eksendeki birim sayısını, yatay eksendeki sıcaklık değişimine böldüğünde doğrunun eğimini bulursun. Bu oran birim/°C cinsindendir. Ters hesapta gösterge farkını bu orana bölersen elinde derece kalır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Kalibrasyon Doğrusunu Tersten Okumak · hesabı kur</strong>",
        "Ortadaki banyoya dönüş. Sıfır noktasında iki derece fazla okuyan termometrede her değerden iki çıkarmak yeter mi?",
        "Ham gösterge 67 °C olsun.",
        "Sıfır ofsetini çıkarınca 65 kalır.",
        "65'i 1,04'e bölünce örnek için 62,5 °C bulursun.",
        "Doğruya geri koyarak 2 + 1,04 × 62,5 = 67 sonucunu denetle.",
        "Doğrusal bir sensörde hem sıfır kayması hem duyarlılık varsa ham okumadan önce ofset çıkarılır, sonra eğime bölünür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kalibrasyon-kesi\">Doğruyu tersten izle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Doğruyu tersten izle",
        "id": "deney-kalibrasyon-kesi",
        "predict": "Aynı 54 okumasında duyarlılığı artırırsan hesaplanan sıcaklık hangi yönde değişir?",
        "do": "Göstergeyi 54 yap. Duyarlılığı 1,3’ten 2’ye çıkarıp kesikli çizgiyi izle.",
        "observe": "Doğru dikleşirken kesişim sola gider. Sıcaklık 40’tan 26 °C’ye düşer.",
        "explain": "Alt eksen sıcaklık, sol eksen okuma. Hesap doğrunun geçerli olduğu bölgeyi ve kaymanın sabit kaldığını varsayıyor."
      },
      {
        "title": "Sıfır banyosunun göstergesi",
        "predict": "“Ham gösterge değeri” için 2 °C seçildiğinde düzeltilmiş sıcaklık için hangi değeri beklersin?",
        "do": "“Ham gösterge değeri” sürgüsünü ilk konuma (2 °C) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Karşılaştırma sırasıyla okunduğunda ham gösterge (°c) için tabloda şu değerler görülür: 0 °C referans → 2 °C, 25 °C referans → 28 °C, 50 °C referans → 54 °C, 75 °C referans → 80 °C, 100 °C referans → 106 °C, Örneğin göstergesi → 2 °C. Hesabın sonucu 0 °C.",
        "explain": "Ofseti çıkarınca 52 kalır; 1,04'e bölmek 50 verir. Ham gösterge 67 °C olsun. Sıfır ofsetini çıkarınca 65 kalır. 65'i 1,04'e bölünce örnek için 62,5 °C bulursun. Doğruya geri koyarak 2 + 1,04 × 62,5 = 67 sonucunu denetle.",
        "id": "deney-sifir-banyosunun-gostergesi"
      },
      {
        "title": "Ortadaki banyoya dönüş",
        "predict": "Ham gösterge değeri 2 °C yerine 54 °C olduğunda düzeltilmiş sıcaklık nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (2 °C) oku. Ardından 54 °C seçerek aynı göstergeyi karşılaştır.",
        "observe": "Düzeltilmiş sıcaklık ilk ayarda 0 °C, 54 °C seçildiğinde 50 °C. İki durumda da hesap kuralı aynı.",
        "explain": "Bilinen sıcaklığa T, göstergeye G diyelim. İki referans arasındaki gösterge artışı 26, gerçek artış 25 derecedir. Böylece G = 2 + 1,04T yazılır. Bilinmeyen sıcaklığı bulmak için önce ofseti çıkar, sonra eğime böl.",
        "id": "deney-ortadaki-banyoya-donus"
      },
      {
        "title": "Üst referansa ulaş",
        "predict": "“Ham gösterge değeri” için 106 °C seçildiğinde elde edeceğin düzeltilmiş sıcaklık hangi varsayıma bağlı kalır?",
        "do": "“Ham gösterge değeri” sürgüsünde 106 °C seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "106 °C ayarında düzeltilmiş sıcaklık 100 °C olarak okunur. Başlangıç ayarındaki gösterge 50 °C idi.",
        "explain": "Model referanslardaki dağılımı sıfır sayar. Gerçek kalibrasyonda referansların belirsizliği, tekrarlanabilirlik ve doğrudan sapma incelenir. Referans aralığının dışında aynı doğruyu uzatmak ayrıca gerekçelendirilmelidir.",
        "id": "deney-ust-referansa-ulas"
      }
    ]
  },
  "wow": [
    {
      "title": "Kalibrasyon doğrusu ve başlangıç değeri",
      "body": "“Ham gösterge değeri” için 2 °C seçildiğinde düzeltilmiş sıcaklık 0 °C. Ofseti çıkarınca 52 kalır; 1,04'e bölmek 50 verir."
    },
    {
      "title": "Ofset ve karşılaştırma",
      "body": "Ham gösterge 67 °C olsun. Sıfır ofsetini çıkarınca 65 kalır. 65'i 1,04'e bölünce örnek için 62,5 °C bulursun. Doğruya geri koyarak 2 + 1,04 × 62,5 = 67 sonucunu denetle."
    },
    {
      "title": "Duyarlılık ve yorum sınırı",
      "body": "Model referanslardaki dağılımı sıfır sayar. Gerçek kalibrasyonda referansların belirsizliği, tekrarlanabilirlik ve doğrudan sapma incelenir. Referans aralığının dışında aynı doğruyu uzatmak ayrıca gerekçelendirilmelidir."
    }
  ],
  "worked": {
    "title": "İşlemleri geri sar",
    "prompt": "Gösterge 2 + 1,3 × sıcaklık bağıntısına uyuyor. 54 okumasının karşılığı nedir?",
    "steps": [
      "Önce sıfırdaki okumayı çıkar. 54 − 2 = 52.",
      "Her 1,3 birim bir dereceye karşılık gelir.",
      "52 ÷ 1,3 = 40 °C. Şimdi ileri yönde dene."
    ],
    "result": "2 + 1,3 × 40 = 54 bulursun. Sabit kaymayı başta çıkardığın için iki hesap birbirini doğrular."
  },
  "misconceptions": [
    {
      "myth": "Sıfır ofsetini bilmek her sıcaklıkta düzeltmeyi tamamlar.",
      "truth": "Ofseti çıkarınca 52 kalır; 1,04'e bölmek 50 verir. Tek bir referans eğimi belirlemeye yetmez."
    },
    {
      "myth": "Kalibrasyonun yapıldığı aralığın dışında doğrunun doğruluğu kesindir.",
      "truth": "Model referanslardaki dağılımı sıfır sayar. Gerçek kalibrasyonda referansların belirsizliği, tekrarlanabilirlik ve doğrudan sapma incelenir. Referans aralığının dışında aynı doğruyu uzatmak ayrıca gerekçelendirilmelidir."
    }
  ],
  "glossary": [
    {
      "term": "Kalibrasyon doğrusu",
      "definition": "Bilinen giriş değeriyle cihaz göstergesi arasında referanslardan kurulan doğrusal ilişki."
    },
    {
      "term": "Ofset",
      "definition": "Sıfır girişinde modelin öngördüğü sabit gösterge kayması."
    },
    {
      "term": "Duyarlılık",
      "definition": "Girdideki birim değişime karşılık gösterge değerinde beklenen değişim."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Kalibrasyon noktalarının altında ve üstünde artıklar sistematik olarak aynı yönde kalıyorsa doğrusal model yetersiz olabilir. Aralığın içinde sakladığın bir referansla ters okumayı denetlemek, modeli kuran noktaları yeniden yerine koymaktan daha bağımsız bir sınamadır."
    ],
    "topics": [
      "Kalibrasyon doğrusu",
      "Ofset",
      "Duyarlılık"
    ]
  },
  "quiz": [
    {
      "question": "Sıfır kaymasını gidermek için hangi değer çıkarılır?",
      "options": [
        "Sıfır derecedeki gösterge değeri",
        "Doğrunun eğimi",
        "Aranan sıcaklık"
      ],
      "answer": 0,
      "explanation": "Sabit kısım sıcaklıktan bağımsızdır. Modelde bu değer iki birimdir."
    },
    {
      "question": "Yalnızca sıfır banyosunu ölçmek hangi bilgiyi eksik bırakır?",
      "options": [
        "Referansın birimini",
        "Göstergenin sıcaklıkla hangi oranda arttığını",
        "Sıfırdaki gösterge kaymasını"
      ],
      "answer": 1,
      "explanation": "Tek bir referans eğimi belirlemeye yetmez."
    },
    {
      "question": "Düzeltilmiş sıcaklığı sınamak için hangi işlem uygundur?",
      "options": [
        "Cihazın gösterdiği sayıyı ikiyle çarpmak",
        "Her değeri en yakın referansa eşitlemek",
        "Sıcaklığı ileri modele koyup ham göstergeyi geri üretmek"
      ],
      "answer": 2,
      "explanation": "G = 2 + 1,04T ilişkisine geri koyma ters işlemin tutarlılık denetimidir."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Kalibrasyon doğrusu ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Ofset yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Ekranda 54 yazıyorsa sıcaklık neden 40 derece olabilir?",
    "intro": "Bir sensörün sıfır derecede bile iki birim gösterdiğini biliyorsun. Her derece artışa karşılık gösterge 1,3 birim yükseliyor. Önce hangi düzeltmeyi yaparsın?",
    "lens": "İbrenin 52’de durduğu ana bak. İki olası eğimde de bu ara değerin neden aynı olduğunu bul.",
    "practice": "Aynı okumayı iki ölçekte çöz",
    "takeaway": "Kalibrasyon doğrusu bilinen sıcaklıkları gösterge değerlerine bağlar. Doğruyu tersten okumak için sabit kaymayı çıkarıp kalan değeri sıfırdan farklı duyarlılığa böl."
  },
  "moments": {
    "1,04": {
      "at": 500,
      "question": "52 neden henüz sıcaklık biriminde okunamaz?",
      "description": "İki birimlik kayma çıkarıldı ama 52 hâlâ göstergedeki değişimdir. Her dereceye 1,04 birim düştüğü için bölmek gerekiyor."
    },
    "1,30": {
      "at": 930,
      "question": "İbre neden 40’a kadar indi?",
      "description": "52 birimi 1,30 birim/°C’ye böldün. Her derece başına daha çok birim düşünce aynı gösterge farkı daha az dereceye karşılık gelir."
    }
  }
};
