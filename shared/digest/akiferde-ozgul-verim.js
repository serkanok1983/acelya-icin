window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["akiferde-ozgul-verim"] = {
  "slug": "akiferde-ozgul-verim",
  "title": "Akiferde Özgül Verim",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Su tablası bir metre düştüğünde bir metrekarelik yeraltı deposundan bir metreküp su mu çıkar? Su tablası düşerken boşalan toplam zemin hacminin yalnız bir bölümü su verir.",
  "hook": "Su tablası bir metre düştüğünde bir metrekarelik yeraltı deposundan bir metreküp su mu çıkar? Alanı 1.000 m² olan iki serbest akifer örneğinde su tablası aşağı iniyor.",
  "predict": "Aynı seviye düşüşünde hangi kapta kaç kat fazla su birikir?",
  "transfer": {
    "prompt": "Bir serbest akiferin 200 m²’lik kesiminde su tablası 50 cm düştü. Özgül verim 0,15 ise yerçekimiyle ne kadar su ayrılır?",
    "answer": "Su tablasının geçtiği zemin hacmi 200 × 0,5 = 100 m³ olur. Bunun yüzde 15’i, yani 15 m³ su süzülür. Hacmin geri kalanında katı tanelerle gözeneklerde tutulan su bulunur."
  },
  "bigIdea": "Su tablası düşerken boşalan toplam zemin hacminin yalnız bir bölümü su verir. Özgül verim, yerçekimiyle ayrılan bu suyun toplam zemin hacmine oranıdır.",
  "story": [
    "Alanı 1.000 m² olan iki serbest akifer örneğinde su tablası aşağı iniyor. Birinde özgül verim 0,10, ötekinde 0,25. Yerçekimiyle boşalan suyu aynı kot değişimi için ayrı ayrı hesapla. Su tablası hiç düşmezken grafikte hangi değişim ölçülür?",
    "Bir gözlem kuyusundaki düşümü bütün ovaya yaymadan önce etkilenmiş alanın sınırını belirlemek gerekir. Aynı düşümü gösteren iki kuyu farklı malzeme ve farklı beslenme alanlarında bulunabilir. İnce taneli zeminde boşalma gecikebilir. Model sabit özgül verim ve dengelenmiş bir serbest yüzey kabul eder. Basınçlı akiferlerde yük değişimi için aynı bağıntı doğrudan kullanılamaz. İki metre düşümde ilk akiferden çıkan su neden ikinciden daha azdır?"
  ],
  "core": [
    {
      "heading": "Özgül verim",
      "body": "Yerçekimiyle boşalabilen suyun zemin hacmine oranı. Su tablası düşerken boşalan toplam zemin hacminin yalnız bir bölümü su verir. Özgül verim, yerçekimiyle ayrılan bu suyun toplam zemin hacmine oranıdır.",
      "formula": "Açığa çıkan su hacmi = alan × su tablası düşümü × özgül verim."
    },
    {
      "heading": "Bir metrelik düşüm",
      "body": "Zemin hacminin büyük bölümü katı iskelet veya su tutan boşluklardan oluşur. Düşüm 1 m ise 1.000 m³ zemin hacmi etkilenir. 0,10 verimli kesimden 100 m³, 0,25 verimli kesimden 250 m³ su boşalır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "İnce taneli zeminde boşalma gecikebilir. Model sabit özgül verim ve dengelenmiş bir serbest yüzey kabul eder. Basınçlı akiferlerde yük değişimi için aynı bağıntı doğrudan kullanılamaz. Üst sınırı basınç altında kapatılmamış bir su tablasıyla belirlenen akifer."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Akiferde Özgül Verim grafiğine dön</a>. Yatay eksen su tablası düşümü (m), düşey eksen m³. Kesikli çizgi Özgül verim 0,25 durumunu gösterir.",
    "experiments": [
      {
        "title": "Değişmeyen su tablası",
        "predict": "Su tablası hiç düşmezken grafikte hangi değişim ölçülür?",
        "do": "“Su tablası düşümü” sürgüsünde 0 m değerini seç. Özgül verim 0,10 ile Özgül verim 0,25 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Su tablası düşümü 0 m değerinde Özgül verim 0,10 için 0 m³, Özgül verim 0,25 için 0 m³ okunur.",
        "explain": "Burada ölçülen büyüklük mevcut su stoku değil, gözlenen düşüme bağlı boşalan su hacmidir."
      },
      {
        "title": "Bir metrelik düşüm",
        "predict": "Bir metre düşüm bütün gözenekleri tamamen boşaltır mı?",
        "do": "“Su tablası düşümü” sürgüsünde 1 m değerini seç. Özgül verim 0,10 ile Özgül verim 0,25 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Su tablası düşümü 1 m değerinde Özgül verim 0,10 için 100 m³, Özgül verim 0,25 için 250 m³ okunur.",
        "explain": "Zemin hacminin büyük bölümü katı iskelet veya su tutan boşluklardan oluşur."
      },
      {
        "title": "İki farklı depolama eğimi",
        "predict": "İki metre düşümde ilk akiferden çıkan su neden ikinciden daha azdır?",
        "do": "“Su tablası düşümü” sürgüsünde 2 m değerini seç. Özgül verim 0,10 ile Özgül verim 0,25 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Su tablası düşümü 2 m değerinde Özgül verim 0,10 için 200 m³, Özgül verim 0,25 için 500 m³ okunur.",
        "explain": "Aynı düşüm iki kez uygulandığında sabit özgül verim varsayımı boşalan hacmi de iki katına çıkarır."
      }
    ]
  },
  "wow": [
    {
      "title": "Değişmeyen su tablası",
      "body": "Burada ölçülen büyüklük mevcut su stoku değil, gözlenen düşüme bağlı boşalan su hacmidir. Özgül verim 0,10 için 0 m³, Özgül verim 0,25 için 0 m³ okunur."
    },
    {
      "title": "Bir metrelik düşüm",
      "body": "Zemin hacminin büyük bölümü katı iskelet veya su tutan boşluklardan oluşur. Özgül verim 0,10 için 100 m³, Özgül verim 0,25 için 250 m³ okunur."
    },
    {
      "title": "İki farklı depolama eğimi",
      "body": "Aynı düşüm iki kez uygulandığında sabit özgül verim varsayımı boşalan hacmi de iki katına çıkarır. Özgül verim 0,10 için 200 m³, Özgül verim 0,25 için 500 m³ okunur."
    }
  ],
  "worked": {
    "title": "Bir metrelik düşüm",
    "prompt": "Alanı 1.000 m² olan iki serbest akifer örneğinde su tablası aşağı iniyor. Birinde özgül verim 0,10, ötekinde 0,25. Yerçekimiyle boşalan suyu aynı kot değişimi için ayrı ayrı hesapla. Su tablası düşümü 1 m için Özgül verim 0,10 ve Özgül verim 0,25 değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Su tablası düşümü 1 m için iki durumu aynı birimle yaz. Açığa çıkan su hacmi = alan × su tablası düşümü × özgül verim.",
      "Düşüm 1 m ise 1.000 m³ zemin hacmi etkilenir. 0,10 verimli kesimden 100 m³, 0,25 verimli kesimden 250 m³ su boşalır.",
      "Çizelgenin 1 m satırında hesabı denetle. Özgül verim 0,10 için 100 m³, Özgül verim 0,25 için 250 m³ okunur."
    ],
    "result": "Özgül verim 0,10 için 100 m³, Özgül verim 0,25 için 250 m³ okunur. Zemin hacminin büyük bölümü katı iskelet veya su tutan boşluklardan oluşur."
  },
  "misconceptions": [
    {
      "myth": "Özgül verim tüm boşlukların hacim oranına eşittir.",
      "truth": "Gözeneklerde kalan su, boşluk oranı ile boşalabilir su oranının farklı olmasına yol açar."
    },
    {
      "myth": "Ölçülen düşüm tek başına çekilen su miktarını verir.",
      "truth": "Depolama değişimini hesaplamak için etkilenmiş alan ve malzemenin özgül verimi de gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Özgül verim",
      "definition": "Yerçekimiyle boşalabilen suyun zemin hacmine oranı."
    },
    {
      "term": "Gözeneklilik",
      "definition": "Toplam boşluk hacminin zemin hacmine bölümü."
    },
    {
      "term": "Su tablası",
      "definition": "Serbest akiferin üstünde basıncın atmosfer basıncına ulaştığı yüzey."
    },
    {
      "term": "Tutulan su",
      "definition": "Drenajdan sonra yüzey kuvvetleriyle gözeneklerde kalabilen su."
    },
    {
      "term": "Serbest akifer",
      "definition": "Üst sınırı basınç altında kapatılmamış bir su tablasıyla belirlenen akifer."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir gözlem kuyusundaki düşümü bütün ovaya yaymadan önce etkilenmiş alanın sınırını belirlemek gerekir. Aynı düşümü gösteren iki kuyu farklı malzeme ve farklı beslenme alanlarında bulunabilir. İnce taneli zeminde boşalma gecikebilir. Model sabit özgül verim ve dengelenmiş bir serbest yüzey kabul eder. Basınçlı akiferlerde yük değişimi için aynı bağıntı doğrudan kullanılamaz."
    ],
    "topics": [
      "Özgül verim",
      "Su tablası",
      "Serbest akifer"
    ]
  },
  "quiz": [
    {
      "question": "Gözenekliliği aynı iki malzeme farklı hacimde su verebilir mi?",
      "options": [
        "Evet, drenaj sonrası tuttukları su farklı olabilir",
        "Hayır, boşluk sayısı tek başına belirler",
        "Ancak suyun birimi litre olursa"
      ],
      "answer": 0,
      "explanation": "Su tablası düşerken boşalan toplam zemin hacminin yalnız bir bölümü su verir. Özgül verim, yerçekimiyle ayrılan bu suyun toplam zemin hacmine oranıdır. Zemin hacminin büyük bölümü katı iskelet veya su tutan boşluklardan oluşur."
    },
    {
      "question": "Akiferde Özgül Verim örneğinde Su tablası düşümü 0 m iken “Özgül verim 0,25” için hangi değer elde edilir?",
      "options": [
        "0 m³",
        "1 m³",
        "2 m³"
      ],
      "answer": 0,
      "explanation": "Açığa çıkan su hacmi = alan × su tablası düşümü × özgül verim. Özgül verim 0,10 için 0 m³, Özgül verim 0,25 için 0 m³ okunur."
    },
    {
      "question": "Akiferde Özgül Verim örneğinde Su tablası düşümü 2 m iken “Özgül verim 0,10” için hangi değer elde edilir?",
      "options": [
        "200 m³",
        "300 m³",
        "500 m³"
      ],
      "answer": 0,
      "explanation": "Açığa çıkan su hacmi = alan × su tablası düşümü × özgül verim. Özgül verim 0,10 için 200 m³, Özgül verim 0,25 için 500 m³ okunur."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın özgül verim kavramıyla ilişkilendir."
    },
    {
      "href": "basinc.html",
      "title": "Basınç",
      "why": "Basınç dersindeki örneği bu çalışmada kullandığın özgül verim kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "The Groundwater Project · Depolama parametreleri",
      "url": "https://books.gw-project.org/basic-hydrogeology-an-introduction-to-the-fundamentals-of-groundwater-science/chapter/storage-parameters/",
      "note": "Serbest ve basınçlı akiferlerde suyun depolanma biçimlerini karşılaştırır."
    },
    {
      "title": "USGS · Yeraltı suyu akışı",
      "url": "https://www.usgs.gov/water-science-school/science/groundwater-flow-and-water-cycle",
      "note": "Yeraltındaki akış, sızma ve yüzey suyuyla bağlantıyı açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
