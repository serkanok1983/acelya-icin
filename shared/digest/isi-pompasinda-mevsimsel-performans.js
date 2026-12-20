window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isi-pompasinda-mevsimsel-performans"] = {
  "slug": "isi-pompasinda-mevsimsel-performans",
  "predict": "Soğuk günlerde gereken elektrik toplam tüketimin ne kadarını oluşturur?",
  "transfer": {
    "prompt": "Isının tamamı soğuk dönemde ve o dönemin katsayısı 2,5 ise sonuç ne olur?",
    "answer": "1.200/2,5 = 480 kWh elektrik gerekir. Ilık dönemde ısı verilmediği için mevsimlik oran da 2,5 çıkar."
  },
  "title": "Isı Pompasında Mevsimsel Performans",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yılın iki bölümünde çalışan bir pompanın performansını nasıl birleştirirsin? Isı payını %50’ye getir. Soğuk dönemin katsayısını 2’den 4’e yükselt.",
  "hook": "Yılın iki bölümünde çalışan bir pompanın performansını nasıl birleştirirsin? Aynı binayı ısıtırken ılık günde bir birim elektrikten dört birim ısı sağlıyorsun. Soğukta ise aynı elektrikten iki birim ısı alıyorsun. İki dönemde de aynı ısıyı vermek için kaç birim elektrik gerekir?",
  "bigIdea": "Her dönemin ısısını kendi performans katsayısına bölerek elektrik tüketimini bul. Mevsimlik katsayı toplam ısının toplam elektriğe oranıdır.",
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
    },
    {
      "heading": "Isı eşitken elektrik neden ayrılıyor?",
      "body": "Isı pompası elektrik kullanarak çevreden binaya ısı taşır. Ilık dönemde katsayıyı 4 alıyoruz. Soğuk dönemde katsayı küçüldükçe aynı ısı için gereken elektrik büyür. İki oranı birleştirirken paydaların bu farkı önemlidir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki dönemin enerji hesabı</strong>",
        "Toplam 1.200 kWh ısı, katsayıları 4 ve 2 olan iki döneme eşit bölünüyor. Mevsimlik sonuç, sabit katsayısı 3 olan bir cihazdan nasıl farklı?",
        "Soğuk bölümde verilen ısı payı 50 % için iki durumu aynı birimle yaz. Elektrik = 1200 × soğuk pay / 2 + 1200 × ılık pay / 4. Mevsimlik katsayı = 1200 / elektrik.",
        "Isının yarısı soğukta verilirse soğuk bölüm 600 / 2 = 300 kWh, ılık bölüm 600 / 4 = 150 kWh elektrik ister. Sonuç 1200 / 450 ≈ 2,667 olur.",
        "Çizelgenin 50 % satırında hesabı denetle. İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur. Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#kis-paylari\">Isı ve elektrik paylarını ayır</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Isı ve elektrik paylarını ayır",
        "id": "deney-kis-paylari",
        "predict": "Isının yarısı soğuk günlerde verilirken elektriğin üçte ikisi neden o günlerde harcanır?",
        "do": "Isı payını %50’ye getir. Soğuk dönemin katsayısını 2’den 4’e yükselt.",
        "observe": "İki mavi şerit önce farklı uzunlukta. Katsayılar eşitlendiğinde uçları aynı hizada buluşur.",
        "explain": "Bu hesapta her iki dönemin kendi içindeki katsayısını sabit tutuyoruz. İki döneme toplam ısıyı paylaştırıyoruz."
      },
      {
        "title": "Yalnız ılık işletme",
        "predict": "Tüm ısı ılık dönemde verilirse mevsim katsayısı kaç olur?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 0 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 0 % değerinde İki dönemli pompa için 4 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Bütün ısı tek koşulda teslim edilirse dönem oranı o koşulun performans katsayısına eşittir.",
        "id": "deney-yalniz-ilik-isletme"
      },
      {
        "title": "İki dönemin enerji hesabı",
        "predict": "Eşit ısı payları neden katsayıların aritmetik ortalamasını vermez?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 50 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 50 % değerinde İki dönemli pompa için 2,667 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Aynı miktarda ısı için soğuk bölüm iki kat elektrik ister. Toplam elektrik bu yüzden sonucu düşük katsayıya yaklaştırır.",
        "id": "deney-iki-donemin-enerji-hesabi"
      },
      {
        "title": "Yalnız soğuk işletme",
        "predict": "Isının tamamı soğuktayken hangi karşılaştırma cihazı daha az elektrik çeker?",
        "do": "“Soğuk bölümde verilen ısı payı” sürgüsünde 100 % değerini seç. İki dönemli pompa ile Sabit katsayılı cihaz satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Soğuk bölümde verilen ısı payı 100 % değerinde İki dönemli pompa için 2 kWh ısı/kWh elektrik, Sabit katsayılı cihaz için 3 kWh ısı/kWh elektrik okunur.",
        "explain": "Soğuk bölümde katsayı ikiye iner. Aynı ısıyı veren sabit katsayılı üçlük cihaz daha az elektrik kullanır.",
        "id": "deney-yalniz-soguk-isletme"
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
    "title": "Soğuk günler dörtte bir",
    "prompt": "1.200 kWh ısının dörtte biri soğukta veriliyor. Katsayılar 4 ve 2 ise mevsimlik değer nedir?",
    "steps": [
      "Ilık günlerde 900/4 = 225 kWh elektrik harcarsın.",
      "Soğuk günlerde 300/2 = 150 kWh gerekir.",
      "Toplam ısının toplam elektriğe oranı 1.200/375 olur."
    ],
    "result": "Sonuç 3,2’dir. Soğuk dönemin ısı payı %25 iken elektrik payı %40’tır."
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
      "question": "Katsayıları elektrik tüketimleriyle ağırlıklandırırsan ne bulursun?",
      "options": [
        "Toplam ısının toplam elektriğe oranını",
        "En küçük katsayıyı",
        "İki dönemin gün sayısını"
      ],
      "answer": 0,
      "explanation": "Bir dönemin katsayısı ile tüketilen elektriğin çarpımı o dönemde sağlanan ısıyı verir."
    },
    {
      "question": "Katsayısı her sıcaklıkta 3 olan bir cihaz yalnız ılık dönemde çalışırsa mevsimlik katsayısı nedir?",
      "options": [
        "3 kWh ısı/kWh elektrik",
        "4,5 kWh ısı/kWh elektrik",
        "7,5 kWh ısı/kWh elektrik"
      ],
      "answer": 0,
      "explanation": "Örneğin 1.200 kWh ısı için 400 kWh elektrik harcanır. Cihazın çalıştığı bütün saatlerde katsayısı aynı kalırsa iki toplamın oranı da 3 olur."
    },
    {
      "question": "Isının tamamı soğuk dönemde verildi. Ilık günlerde katsayısı 4, soğuk günlerde 2 olan pompanın mevsimlik katsayısı nedir?",
      "options": [
        "2 kWh ısı/kWh elektrik",
        "3 kWh ısı/kWh elektrik",
        "5 kWh ısı/kWh elektrik"
      ],
      "answer": 0,
      "explanation": "Isının tümünü soğukta sağlıyorsun. 1.200 kWh ısı için 600 kWh elektrik gerekir. Ilık günlerdeki katsayı hesaba girmez."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yılın iki bölümünde çalışan bir pompanın performansını nasıl birleştirirsin?",
    "intro": "Aynı binayı ısıtırken ılık günde bir birim elektrikten dört birim ısı sağlıyorsun. Soğukta ise aynı elektrikten iki birim ısı alıyorsun. İki dönemde de aynı ısıyı vermek için kaç birim elektrik gerekir?",
    "lens": "Her iki evdeki ısı kutularını say. Soğuk günlerdeki elektrik payını gösteren orta sütunu kutuların dağılımıyla karşılaştır.",
    "practice": "Mevsimi iki renkle oku",
    "takeaway": "Her dönemin ısısını kendi performans katsayısına bölerek elektrik tüketimini bul. Mevsimlik katsayı toplam ısının toplam elektriğe oranıdır."
  },
  "moments": {
    "%50": {
      "at": 500,
      "question": "Sağda üç kutu varken elektriğin yüzde kaçı soğukta harcanıyor?",
      "description": "300 kWh ısı için 150 kWh elektrik gerekiyor. Toplam 375 kWh içinde bunun payı %40."
    },
    "%25": {
      "at": 500,
      "question": "Sağdaki bir buçuk kutu toplam elektriğin ne kadarını gerektiriyor?",
      "description": "150 kWh ısı için 75 kWh elektrik gerekir. Toplam 337,5 kWh elektriğin yaklaşık %22,22’si bu döneme düşer."
    }
  }
};
