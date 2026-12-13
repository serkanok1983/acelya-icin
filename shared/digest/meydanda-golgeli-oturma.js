window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["meydanda-golgeli-oturma"] = {
  "predict": "Gölgeyle oturma saatleri ne kadar örtüşür, toplam kaç koltuk-saat eder?",
  "transfer": {
    "prompt": "Meydanda altı bankın her birinde bir kişi var. İlk yarım saatte altı bank, sonraki yarım saatte yalnız iki bank gölgede. Bir saat içinde kaç kişilik gölgeli kullanım sağlanır?",
    "answer": "İlk yarım saat 6 × 0,5 = 3 kişi-saat, ikinci yarım saat 2 × 0,5 = 1 kişi-saat sağlar. Toplam 4 kişi-saat eder. Yalnız günün en gölgeli anına bakmak bu süreyi fazla gösterir."
  },
  "slug": "meydanda-golgeli-oturma",
  "title": "Meydanda Gölge ve Koltuk-Saat",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki saat gölge yapan bir örtü, meydanı kullananlara kaç saatlik gölgeli oturma sunar? Gölgenin süresi, kullanım süresiyle çakıştığı ölçüde gölgeli oturmaya dönüşür.",
  "hook": "İki saat gölge yapan bir örtü, meydanı kullananlara kaç saatlik gölgeli oturma sunar? On oturma yeri sabah 10–12 arasında dolu olan bir meydanı, aynı yerlerin 13–15 arasında dolu olduğu başka bir meydanla karşılaştır.",
  "bigIdea": "Gölgenin süresi, kullanım süresiyle çakıştığı ölçüde gölgeli oturmaya dönüşür. Koltuk-saat hem süreyi hem o anda kullanılan yer sayısını hesaba katar.",
  "story": [
    "On oturma yeri sabah 10–12 arasında dolu olan bir meydanı, aynı yerlerin 13–15 arasında dolu olduğu başka bir meydanla karşılaştır. Örtü iki saat boyunca on yerin tamamını gölgeliyor. Gölgenin başlangıcını kaydır. Dokuzda başlayan gölge sabah grubunun tamamına yetişir mi?",
    "Bir durakta öğle gölgesi ölçümünü yolcu sayımıyla eşleştirmek için saat etiketlerini ve gözlem aralığını nasıl seçersin? Gölge sınırının bir anda bütün yerleri örttüğü varsayılır. Isıl konfor, rüzgâr ve yansıma ayrıca ölçülür. Burada yalnız süre çakışması incelenir. Gölge on beşte başladığında öğleden sonra grubuna neden katkısı kalmaz?"
  ],
  "core": [
    {
      "heading": "Koltuk-saat",
      "body": "Bir oturma yerinin bir saat kullanılmasıyla oluşan miktar. Gölgenin süresi, kullanım süresiyle çakıştığı ölçüde gölgeli oturmaya dönüşür. Koltuk-saat hem süreyi hem o anda kullanılan yer sayısını hesaba katar.",
      "formula": "Gölgeli koltuk-saat = 10 × en büyük(0, en erken bitiş − en geç başlangıç). Her iki aralığın ortak kısmını kullan."
    },
    {
      "heading": "Öğle sınırında çakışma",
      "body": "İki denk süreli kullanımın sonuçları farklıdır. Zaman ekseninde başlangıç ve bitişi üst üste koymak yeterlidir. On ikide başlayan gölge 12–14 arasında sürer. Sabah grubuyla ortak süre sıfır, öğleden sonra grubuyla 13–14 arasında bir saattir. Sonuç sıfır ve on koltuk-saattir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Gölge sınırının bir anda bütün yerleri örttüğü varsayılır. Isıl konfor, rüzgâr ve yansıma ayrıca ölçülür. Burada yalnız süre çakışması incelenir. Belirli bir anda kullanılan oturma yerlerinin payı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Meydanda Gölge ve Koltuk-Saat grafiğine dön</a>. Yatay eksen gölgenin başlangıç saati (saat), düşey eksen koltuk·saat. Kesikli çizgi 13–15 kullanımı durumunu gösterir.",
    "experiments": [
      {
        "title": "Sabah gölgesinin ilk saati",
        "predict": "Dokuzda başlayan gölge sabah grubunun tamamına yetişir mi?",
        "do": "“Gölgenin başlangıç saati” sürgüsünde 9 saat değerini seç. 10–12 kullanımı ile 13–15 kullanımı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gölgenin başlangıç saati 9 saat değerinde 10–12 kullanımı için 10 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur.",
        "explain": "Dokuzda başlayan örtü on birde biter. Sabah talebinin 10–11 arasındaki ilk saati gölgede geçer."
      },
      {
        "title": "Öğle sınırında çakışma",
        "predict": "Öğlen başlayan iki saatlik gölge hangi gruba ulaşır?",
        "do": "“Gölgenin başlangıç saati” sürgüsünde 12 saat değerini seç. 10–12 kullanımı ile 13–15 kullanımı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gölgenin başlangıç saati 12 saat değerinde 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 10 koltuk·saat okunur.",
        "explain": "İki denk süreli kullanımın sonuçları farklıdır. Zaman ekseninde başlangıç ve bitişi üst üste koymak yeterlidir."
      },
      {
        "title": "Kullanımdan sonra gelen gölge",
        "predict": "Gölge on beşte başladığında öğleden sonra grubuna neden katkısı kalmaz?",
        "do": "“Gölgenin başlangıç saati” sürgüsünde 15 saat değerini seç. 10–12 kullanımı ile 13–15 kullanımı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gölgenin başlangıç saati 15 saat değerinde 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur.",
        "explain": "Gölgenin başlamasıyla grubun ayrılması aynı ana rastlar. Ortak bir süre birikmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Sabah gölgesinin ilk saati",
      "body": "Dokuzda başlayan örtü on birde biter. Sabah talebinin 10–11 arasındaki ilk saati gölgede geçer. 10–12 kullanımı için 10 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur."
    },
    {
      "title": "Öğle sınırında çakışma",
      "body": "İki denk süreli kullanımın sonuçları farklıdır. Zaman ekseninde başlangıç ve bitişi üst üste koymak yeterlidir. 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 10 koltuk·saat okunur."
    },
    {
      "title": "Kullanımdan sonra gelen gölge",
      "body": "Gölgenin başlamasıyla grubun ayrılması aynı ana rastlar. Ortak bir süre birikmez. 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur."
    }
  ],
  "worked": {
    "title": "Öğle sınırında çakışma",
    "prompt": "On oturma yeri sabah 10–12 arasında dolu olan bir meydanı, aynı yerlerin 13–15 arasında dolu olduğu başka bir meydanla karşılaştır. Örtü iki saat boyunca on yerin tamamını gölgeliyor. Gölgenin başlangıcını kaydır. Gölgenin başlangıç saati 12 saat için 10–12 kullanımı ve 13–15 kullanımı değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Gölgenin başlangıç saati 12 saat için iki durumu aynı birimle yaz. Gölgeli koltuk-saat = 10 × en büyük(0, en erken bitiş − en geç başlangıç). Her iki aralığın ortak kısmını kullan.",
      "On ikide başlayan gölge 12–14 arasında sürer. Sabah grubuyla ortak süre sıfır, öğleden sonra grubuyla 13–14 arasında bir saattir. Sonuç sıfır ve on koltuk-saattir.",
      "Çizelgenin 12 saat satırında hesabı denetle. 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 10 koltuk·saat okunur."
    ],
    "result": "10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 10 koltuk·saat okunur. İki denk süreli kullanımın sonuçları farklıdır. Zaman ekseninde başlangıç ve bitişi üst üste koymak yeterlidir."
  },
  "misconceptions": [
    {
      "myth": "İki saat gölge her zaman yirmi koltuk-saat verir.",
      "truth": "Bu değer ancak on yerin tamamı aynı iki saat boyunca kullanılırsa elde edilir."
    },
    {
      "myth": "Bitiş anına dokunmak bir saatlik çakışmadır.",
      "truth": "Tek bir ortak anın süre uzunluğu sıfırdır."
    }
  ],
  "glossary": [
    {
      "term": "Koltuk-saat",
      "definition": "Bir oturma yerinin bir saat kullanılmasıyla oluşan miktar."
    },
    {
      "term": "Zaman çakışması",
      "definition": "İki etkinliğin birlikte sürdüğü ortak süre."
    },
    {
      "term": "Kullanım aralığı",
      "definition": "Oturma yerlerinin dolu kabul edildiği zaman dilimi."
    },
    {
      "term": "Gölge aralığı",
      "definition": "Oturma yüzeyinin gölgede kaldığı zaman dilimi."
    },
    {
      "term": "Doluluk",
      "definition": "Belirli bir anda kullanılan oturma yerlerinin payı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir durakta öğle gölgesi ölçümünü yolcu sayımıyla eşleştirmek için saat etiketlerini ve gözlem aralığını nasıl seçersin? Gölge sınırının bir anda bütün yerleri örttüğü varsayılır. Isıl konfor, rüzgâr ve yansıma ayrıca ölçülür. Burada yalnız süre çakışması incelenir."
    ],
    "topics": [
      "Koltuk-saat",
      "Kullanım aralığı",
      "Doluluk"
    ]
  },
  "quiz": [
    {
      "question": "Aynı gölge süresinde yararı artırabilecek veri hangisidir?",
      "options": [
        "Oturma yerlerinin saatlere göre doluluğu",
        "Meydanın yalnızca adı",
        "Gölgenin sadece en uzun boyu"
      ],
      "answer": 0,
      "explanation": "Gölgenin süresi, kullanım süresiyle çakıştığı ölçüde gölgeli oturmaya dönüşür. Koltuk-saat hem süreyi hem o anda kullanılan yer sayısını hesaba katar. İki denk süreli kullanımın sonuçları farklıdır. Zaman ekseninde başlangıç ve bitişi üst üste koymak yeterlidir."
    },
    {
      "question": "Meydanda Gölge ve Koltuk-Saat örneğinde Gölgenin başlangıç saati 9 saat iken “13–15 kullanımı” için hangi değer elde edilir?",
      "options": [
        "0 koltuk·saat",
        "1 koltuk·saat",
        "2 koltuk·saat"
      ],
      "answer": 0,
      "explanation": "Gölgeli koltuk-saat = 10 × en büyük(0, en erken bitiş − en geç başlangıç). Her iki aralığın ortak kısmını kullan. 10–12 kullanımı için 10 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur."
    },
    {
      "question": "Meydanda Gölge ve Koltuk-Saat örneğinde Gölgenin başlangıç saati 15 saat iken “10–12 kullanımı” için hangi değer elde edilir?",
      "options": [
        "0 koltuk·saat",
        "1 koltuk·saat",
        "2 koltuk·saat"
      ],
      "answer": 0,
      "explanation": "Gölgeli koltuk-saat = 10 × en büyük(0, en erken bitiş − en geç başlangıç). Her iki aralığın ortak kısmını kullan. 10–12 kullanımı için 0 koltuk·saat, 13–15 kullanımı için 0 koltuk·saat okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın koltuk-saat kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın koltuk-saat kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pasif güneş tasarımı",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf",
      "note": "Güneşin geliş açısı, gölgeleme ve yapıdaki ısıl depolamanın birlikte düşünülmesini sağlar."
    },
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    }
  ],
  "revision": "Aralık 2026"
};
