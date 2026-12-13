window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isi-pompasinda-mevsimsel-performans"] = {
  "slug": "isi-pompasinda-mevsimsel-performans",
  "predict": "Soğuk günlerde gereken elektrik toplam tüketimin ne kadarını oluşturur?",
  "transfer": {
    "prompt": "Bir ısı pompası iki ayda eşit miktarda ısı veriyor. Aylık performans katsayıları 3 ve 6. İki ayı birlikte değerlendirirken neden 4,5 bulmazsın?",
    "answer": "Her ay 600 kWh ısı verildiğini düşün. İlk ay 200, ikinci ay 100 kWh elektrik tüketilir. Toplam 1.200 kWh ısıyı 300 kWh elektriğe böldüğünde dönem katsayısını 4 bulursun."
  },
  "title": "Isı Pompasında Mevsimsel Performans",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Soğuk günlerde verilen ısının payı artınca mevsimlik performans neden basit ortalamadan ayrılır? Mevsimlik performans, dönem boyunca verilen toplam ısının çekilen toplam elektriğe oranıdır.",
  "hook": "Bir binaya mevsim boyunca 1.200 kWh ısı vermek gerekiyor. Bu ısının yarısı soğuk günlerde gerekirse kullanılan elektriğin de tam yarısı o günlerde mi tüketilir?",
  "bigIdea": "Ilık günlerde her 1 kWh elektrikle 4 kWh, soğuk günlerde 2 kWh ısı sağlanıyor. Her dönemin elektrik tüketimini ayrı bulup topla. Binaya verilen toplam ısıyı bu toplama böldüğünde <strong>mevsimlik performans katsayısını</strong> elde edersin.",
  "story": [
    "Bir binaya mevsim boyunca 1.200 kWh ısı veriliyor. Ilık bölümde performans katsayısı 4, soğuk bölümde 2. Isı ihtiyacının ne kadarının soğuk bölümde gerçekleştiğini değiştir. Sabit katsayısı 3 olan bir karşılaştırma cihazı da aynı ısıyı veriyor. Tüm ısı ılık dönemde verilirse mevsim katsayısı kaç olur?",
    "Bir bina günlüğünden mevsimlik performans hesaplamak için günlük katsayıların yanı sıra hangi iki enerji sayacının dönem toplamını ararsın? Katsayılar örnek ve sabittir. Defrost, yardımcı ısıtma ve pompalar için ayrı tüketim yazılmamıştır. Girilen yüzde gün sayısını değil teslim edilen ısının payını gösterir. Isının tamamı soğuktayken hangi karşılaştırma cihazı daha az elektrik çeker?"
  ],
  "core": [
    {
      "heading": "Performans katsayısı",
      "body": "Teslim edilen ısı enerjisinin tüketilen elektriğe oranı. Mevsimlik performans, dönem boyunca verilen toplam ısının çekilen toplam elektriğe oranıdır. Elektriği her sıcaklık dönemi için ayrı hesaplamak gerekir.",
      "formula": "Elektrik = 1200 × soğuk pay / 2 + 1200 × ılık pay / 4. Mevsimlik katsayı = 1200 / elektrik."
    },
    {
      "heading": "İki dönemin enerji hesabı",
      "body": "Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır. Isının yarısı soğukta verilirse soğuk bölüm 600 / 2 = 300 kWh, ılık bölüm 600 / 4 = 150 kWh elektrik ister. Sonuç 1200 / 450 ≈ 2,667 olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Katsayılar örnek ve sabittir. Defrost, yardımcı ısıtma ve pompalar için ayrı tüketim yazılmamıştır. Girilen yüzde gün sayısını değil teslim edilen ısının payını gösterir. Tüketime hangi yardımcı ekipmanların dahil edildiğinin tanımı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Isı Pompasında Mevsimsel Performans grafiğine dön</a>. Yatay eksen soğuk bölümde verilen ısı payı (%), düşey eksen kWh ısı/kWh elektrik. Kesikli çizgi Sabit katsayılı cihaz durumunu gösterir.",
    "experiments": [
      {
        "title": "Yalnız ılık işletme",
        "predict": "Tüm ısı ılık dönemde verilirse mevsim katsayısı kaç olur?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 0 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 0 % değerinde İki dönemli pompa için 4 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Bütün ısı tek koşulda teslim edilirse dönem oranı o koşulun performans katsayısına eşittir."
      },
      {
        "title": "İki dönemin enerji hesabı",
        "predict": "Eşit ısı payları neden katsayıların aritmetik ortalamasını vermez?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 50 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 50 % değerinde İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır."
      },
      {
        "title": "Yalnız soğuk işletme",
        "predict": "Isının tamamı soğuktayken hangi karşılaştırma cihazı daha az elektrik çeker?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 100 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 100 % değerinde İki dönemli pompa için 2 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Soğuk bölümde katsayı ikiye iner. Aynı ısıyı veren sabit katsayılı üçlük cihaz daha az elektrik kullanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Yalnız ılık işletme",
      "body": "Bütün ısı tek koşulda teslim edilirse dönem oranı o koşulun performans katsayısına eşittir. İki dönemli pompa için 4 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    },
    {
      "title": "İki dönemin enerji hesabı",
      "body": "Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır. İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    },
    {
      "title": "Yalnız soğuk işletme",
      "body": "Soğuk bölümde katsayı ikiye iner. Aynı ısıyı veren sabit katsayılı üçlük cihaz daha az elektrik kullanır. İki dönemli pompa için 2 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    }
  ],
  "worked": {
    "title": "İki dönemin enerji hesabı",
    "prompt": "Bir binaya mevsim boyunca 1.200 kWh ısı veriliyor. Ilık bölümde performans katsayısı 4, soğuk bölümde 2. Isı ihtiyacının ne kadarının soğuk bölümde gerçekleştiğini değiştir. Sabit katsayısı 3 olan bir karşılaştırma cihazı da aynı ısıyı veriyor. Soğuk bölümde verilen ısı payı 50 % için İki dönemli pompa ve Sabit katsayılı cihaz değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Soğuk bölümde verilen ısı payı 50 % için iki durumu aynı birimle yaz. Elektrik = 1200 × soğuk pay / 2 + 1200 × ılık pay / 4. Mevsimlik katsayı = 1200 / elektrik.",
      "Isının yarısı soğukta verilirse soğuk bölüm 600 / 2 = 300 kWh, ılık bölüm 600 / 4 = 150 kWh elektrik ister. Sonuç 1200 / 450 ≈ 2,667 olur.",
      "Çizelgenin 50 % satırında hesabı denetle. İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    ],
    "result": "İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur. Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır."
  },
  "misconceptions": [
    {
      "myth": "Dört ile ikinin ortalaması her zaman üçtür.",
      "truth": "Mevsimlik değer iki katsayının değil, enerji toplamlarının oranıdır."
    },
    {
      "myth": "Soğuk gün yüzdesi ısı yüzdesidir.",
      "truth": "Soğuk bir günde ısı ihtiyacı başka bir güne göre farklı olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Performans katsayısı",
      "definition": "Teslim edilen ısı enerjisinin tüketilen elektriğe oranı."
    },
    {
      "term": "Mevsimlik performans",
      "definition": "Bütün dönem için ısı toplamının elektrik toplamına oranı."
    },
    {
      "term": "Isı yükü",
      "definition": "Yapının koşullarını sürdürmek için gereken yararlı ısı."
    },
    {
      "term": "Soğuk dönem payı",
      "definition": "Mevsim ısısının düşük katsayıyla teslim edilen kısmı."
    },
    {
      "term": "Sistem sınırı",
      "definition": "Tüketime hangi yardımcı ekipmanların dahil edildiğinin tanımı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir bina günlüğünden mevsimlik performans hesaplamak için günlük katsayıların yanı sıra hangi iki enerji sayacının dönem toplamını ararsın? Katsayılar örnek ve sabittir. Defrost, yardımcı ısıtma ve pompalar için ayrı tüketim yazılmamıştır. Girilen yüzde gün sayısını değil teslim edilen ısının payını gösterir."
    ],
    "topics": [
      "Performans katsayısı",
      "Isı yükü",
      "Sistem sınırı"
    ]
  },
  "quiz": [
    {
      "question": "Isı payları yarı yarıyayken daha çok elektrik hangi bölümde çekilir?",
      "options": [
        "Soğuk bölümde",
        "Ilık bölümde",
        "İki bölümde eşit"
      ],
      "answer": 0,
      "explanation": "Mevsimlik performans, dönem boyunca verilen toplam ısının çekilen toplam elektriğe oranıdır. Elektriği her sıcaklık dönemi için ayrı hesaplamak gerekir. Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır."
    },
    {
      "question": "Isı Pompasında Mevsimsel Performans örneğinde Soğuk bölümde verilen ısı payı 0 % iken “Sabit katsayılı cihaz” için hangi değer elde edilir?",
      "options": [
        "3 kWh ısı/kWh elektrik",
        "4,5 kWh ısı/kWh elektrik",
        "7,5 kWh ısı/kWh elektrik"
      ],
      "answer": 0,
      "explanation": "Elektrik = 1200 × soğuk pay / 2 + 1200 × ılık pay / 4. Mevsimlik katsayı = 1200 / elektrik. İki dönemli pompa için 4 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    },
    {
      "question": "Isı Pompasında Mevsimsel Performans örneğinde Soğuk bölümde verilen ısı payı 100 % iken “İki dönemli pompa” için hangi değer elde edilir?",
      "options": [
        "2 kWh ısı/kWh elektrik",
        "3 kWh ısı/kWh elektrik",
        "5 kWh ısı/kWh elektrik"
      ],
      "answer": 0,
      "explanation": "Elektrik = 1200 × soğuk pay / 2 + 1200 × ılık pay / 4. Mevsimlik katsayı = 1200 / elektrik. İki dönemli pompa için 2 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur."
    }
  ],
  "next": [
    {
      "href": "termodinamik.html",
      "title": "Termodinamik",
      "why": "Termodinamik dersindeki örneği bu çalışmada kullandığın performans katsayısı kavramıyla ilişkilendir."
    },
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın performans katsayısı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Isı pompalı sistemler",
      "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/87812.pdf",
      "note": "Performans katsayısını, bina yükünü ve mevsimsel işletme koşullarını ele alır."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
