window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sacak-geometrisi-ve-golge"] = {
  "slug": "sacak-geometrisi-ve-golge",
  "title": "Saçağın Cepheye Düşürdüğü Gölge",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Güneş yükseldiğinde aynı yatay saçak pencerenin kaç metresini gölgeler? Cephedeki düşey gölge, saçağın yatay derinliğiyle güneş yüksekliğinin tanjantının çarpımıdır.",
  "hook": "Güneş yükseldiğinde aynı yatay saçak pencerenin kaç metresini gölgeler? Düşey bir pencerenin yüksekliği iki metre.",
  "predict": "Güneş 45 dereceye yükseldiğinde pencerenin ne kadarı gölgede kalır?",
  "transfer": {
    "prompt": "Bir pencerenin üst kenarı yatay saçağın 30 cm altında. Cepheye tam karşıdan gelen güneşin yüksekliği 45 derece, saçak derinliği 80 cm. Pencerenin ne kadarı gölgede kalır?",
    "answer": "45 derecenin tanjantı 1 olduğu için gölge duvarda 80 cm aşağı uzanır. İlk 30 cm pencerenin üstündeki duvara düşer. Pencere yeterince yüksekse camın üstten 50 cm’lik kısmı gölgelenir."
  },
  "bigIdea": "Cephedeki düşey gölge, saçağın yatay derinliğiyle güneş yüksekliğinin tanjantının çarpımıdır. Pencere üzerinde sayılacak gölge pencerenin alt kenarında sona erer.",
  "story": [
    "Düşey bir pencerenin yüksekliği iki metre. Üst kenarında dışarı uzanan yatay saçağın derinliği bir tasarımda 0,5 m, diğerinde 1 m. Güneş ışınları cephenin karşısından geliyor. Güneşin ufukla yaptığı açıyı değiştir. Güneş ufka yakınken uzun saçak pencerenin tamamını örter mi?",
    "Bir okulun batı cephesinde bu kesit hesabını kullanmadan önce güneşin pusula yönünü ve saatini hangi cephe çizimine işlemelisin? Güneş ışınlarının yatay izdüşümünün cepheye dik olduğu tek bir kesit ele alınır. Yandan gelen güneş, çevre gölgesi ve yayılı ışık modele girmez. Dik güneşte gölge neden iki metrenin üzerine çıkmıyor?"
  ],
  "core": [
    {
      "heading": "Güneş yüksekliği",
      "body": "Güneş doğrultusuyla yatay düzlem arasındaki açı. Cephedeki düşey gölge, saçağın yatay derinliğiyle güneş yüksekliğinin tanjantının çarpımıdır. Pencere üzerinde sayılacak gölge pencerenin alt kenarında sona erer.",
      "formula": "Gölgeli pencere yüksekliği = en küçük(2 m, saçak derinliği × tan(güneş yüksekliği))."
    },
    {
      "heading": "Pencere üstündeki dik üçgen",
      "body": "Dik üçgenin iki dik kenarı 45°'de eşittir. Pencere henüz gölge boyunu sınırlamaz. Güneş 45° yükseldiğinde tanjant birdir. Yarım metrelik saçak 0,5 metre, bir metrelik saçak 1 metre pencere yüksekliğini gölgeler."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Güneş ışınlarının yatay izdüşümünün cepheye dik olduğu tek bir kesit ele alınır. Yandan gelen güneş, çevre gölgesi ve yayılı ışık modele girmez. Güneş ışınlarının bir engelle kesildiği bölge."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Saçağın Cepheye Düşürdüğü Gölge grafiğine dön</a>. Yatay eksen güneşin ufuktan yüksekliği (°), düşey eksen m. Kesikli çizgi Bir metre saçak durumunu gösterir.",
    "experiments": [
      {
        "title": "Alçak güneşin kısa gölgesi",
        "predict": "Güneş ufka yakınken uzun saçak pencerenin tamamını örter mi?",
        "do": "“Güneşin ufuktan yüksekliği” sürgüsünde 15 ° değerini seç. Yarım metre saçak ile Bir metre saçak satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güneşin ufuktan yüksekliği 15 ° değerinde Yarım metre saçak için 0,134 m, Bir metre saçak için 0,268 m okunur.",
        "explain": "Alçak ışınlar saçağın altından pencereye ulaşır. Yarım ve bir metrelik tasarımlarda gölgelenen yükseklik sınırlıdır."
      },
      {
        "title": "Pencere üstündeki dik üçgen",
        "predict": "Kırk beş derecede düşey gölge saçak derinliğiyle nasıl ilişkilidir?",
        "do": "“Güneşin ufuktan yüksekliği” sürgüsünde 45 ° değerini seç. Yarım metre saçak ile Bir metre saçak satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güneşin ufuktan yüksekliği 45 ° değerinde Yarım metre saçak için 0,5 m, Bir metre saçak için 1 m okunur.",
        "explain": "Dik üçgenin iki dik kenarı 45°'de eşittir. Pencere henüz gölge boyunu sınırlamaz."
      },
      {
        "title": "Alt kenara ulaşan gölge",
        "predict": "Dik güneşte gölge neden iki metrenin üzerine çıkmıyor?",
        "do": "“Güneşin ufuktan yüksekliği” sürgüsünde 75 ° değerini seç. Yarım metre saçak ile Bir metre saçak satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güneşin ufuktan yüksekliği 75 ° değerinde Yarım metre saçak için 1,866 m, Bir metre saçak için 2 m okunur.",
        "explain": "Bir metrelik saçak için geometrik gölge pencere altına uzanır. Grafikte yalnız pencere üstündeki kısmı sayılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Alçak güneşin kısa gölgesi",
      "body": "Alçak ışınlar saçağın altından pencereye ulaşır. Yarım ve bir metrelik tasarımlarda gölgelenen yükseklik sınırlıdır. Yarım metre saçak için 0,134 m, Bir metre saçak için 0,268 m okunur."
    },
    {
      "title": "Pencere üstündeki dik üçgen",
      "body": "Dik üçgenin iki dik kenarı 45°'de eşittir. Pencere henüz gölge boyunu sınırlamaz. Yarım metre saçak için 0,5 m, Bir metre saçak için 1 m okunur."
    },
    {
      "title": "Alt kenara ulaşan gölge",
      "body": "Bir metrelik saçak için geometrik gölge pencere altına uzanır. Grafikte yalnız pencere üstündeki kısmı sayılır. Yarım metre saçak için 1,866 m, Bir metre saçak için 2 m okunur."
    }
  ],
  "worked": {
    "title": "Pencere üstündeki dik üçgen",
    "prompt": "Düşey bir pencerenin yüksekliği iki metre. Üst kenarında dışarı uzanan yatay saçağın derinliği bir tasarımda 0,5 m, diğerinde 1 m. Güneş ışınları cephenin karşısından geliyor. Güneşin ufukla yaptığı açıyı değiştir. Güneşin ufuktan yüksekliği 45 ° için Yarım metre saçak ve Bir metre saçak değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Güneşin ufuktan yüksekliği 45 ° için iki durumu aynı birimle yaz. Gölgeli pencere yüksekliği = en küçük(2 m, saçak derinliği × tan(güneş yüksekliği)).",
      "Güneş 45° yükseldiğinde tanjant birdir. Yarım metrelik saçak 0,5 metre, bir metrelik saçak 1 metre pencere yüksekliğini gölgeler.",
      "Çizelgenin 45 ° satırında hesabı denetle. Yarım metre saçak için 0,5 m, Bir metre saçak için 1 m okunur."
    ],
    "result": "Yarım metre saçak için 0,5 m, Bir metre saçak için 1 m okunur. Dik üçgenin iki dik kenarı 45°'de eşittir. Pencere henüz gölge boyunu sınırlamaz."
  },
  "misconceptions": [
    {
      "myth": "Güneş yükseldikçe cephedeki saçak gölgesi kısalır.",
      "truth": "Bu kesitte sabit yatay saçaktan düşen düşey gölge açı yükseldikçe uzar."
    },
    {
      "myth": "Pencere gölgelenince oda tümüyle karanlıktır.",
      "truth": "Gökyüzünden ve çevreden dolaylı ışık gelmeyi sürdürebilir."
    }
  ],
  "glossary": [
    {
      "term": "Güneş yüksekliği",
      "definition": "Güneş doğrultusuyla yatay düzlem arasındaki açı."
    },
    {
      "term": "Saçak derinliği",
      "definition": "Saçağın cephe düzleminden dışarı yatay uzanımı."
    },
    {
      "term": "Kesit",
      "definition": "Modeli güneş doğrultusunu içeren düşey düzlemde gösteren çizim."
    },
    {
      "term": "Tanjant",
      "definition": "Dik üçgende karşı dik kenarın komşu dik kenara oranı."
    },
    {
      "term": "Doğrudan gölge",
      "definition": "Güneş ışınlarının bir engelle kesildiği bölge."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir okulun batı cephesinde bu kesit hesabını kullanmadan önce güneşin pusula yönünü ve saatini hangi cephe çizimine işlemelisin? Güneş ışınlarının yatay izdüşümünün cepheye dik olduğu tek bir kesit ele alınır. Yandan gelen güneş, çevre gölgesi ve yayılı ışık modele girmez."
    ],
    "topics": [
      "Güneş yüksekliği",
      "Kesit",
      "Doğrudan gölge"
    ]
  },
  "quiz": [
    {
      "question": "Pencere tamamen gölgelendiğinde grafik niçin yataylaşır?",
      "options": [
        "Ölçüm yalnız iki metrelik pencereyi kapsar",
        "Güneş açısı artık değişmez",
        "Saçak derinliği sıfıra iner"
      ],
      "answer": 0,
      "explanation": "Cephedeki düşey gölge, saçağın yatay derinliğiyle güneş yüksekliğinin tanjantının çarpımıdır. Pencere üzerinde sayılacak gölge pencerenin alt kenarında sona erer. Dik üçgenin iki dik kenarı 45°'de eşittir. Pencere henüz gölge boyunu sınırlamaz."
    },
    {
      "question": "Saçağın Cepheye Düşürdüğü Gölge örneğinde Güneşin ufuktan yüksekliği 15 ° iken “Bir metre saçak” için hangi değer elde edilir?",
      "options": [
        "0,268 m",
        "1,268 m",
        "2,268 m"
      ],
      "answer": 0,
      "explanation": "Gölgeli pencere yüksekliği = en küçük(2 m, saçak derinliği × tan(güneş yüksekliği)). Yarım metre saçak için 0,134 m, Bir metre saçak için 0,268 m okunur."
    },
    {
      "question": "Saçağın Cepheye Düşürdüğü Gölge örneğinde Güneşin ufuktan yüksekliği 75 ° iken “Yarım metre saçak” için hangi değer elde edilir?",
      "options": [
        "1,866 m",
        "2,866 m",
        "4,665 m"
      ],
      "answer": 0,
      "explanation": "Gölgeli pencere yüksekliği = en küçük(2 m, saçak derinliği × tan(güneş yüksekliği)). Yarım metre saçak için 1,866 m, Bir metre saçak için 2 m okunur."
    }
  ],
  "next": [
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın güneş yüksekliği kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın güneş yüksekliği kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pasif güneş tasarımı",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf",
      "note": "Güneşin geliş açısı, gölgeleme ve yapıdaki ısıl depolamanın birlikte düşünülmesini sağlar."
    },
    {
      "title": "ABD Enerji Bakanlığı · Günışığı kullanımı",
      "url": "https://www.energy.gov/articles/energy-101-daylighting",
      "note": "Yapının yerleşimi, pencere açıklıkları ve aydınlatma arasındaki ilişkiyi gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
