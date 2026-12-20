window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["es-yukselti-cizgilerinden-arazi-kesiti"] = {
  "slug": "es-yukselti-cizgilerinden-arazi-kesiti",
  "predict": "Batıdan tepeye yürürken seçtiğin çizgi aralığıyla kaç metre yükselirsin?",
  "transfer": {
    "prompt": "Zirve hattın ortasındayken eğri aralığını 20 m’den 10 m’ye indirirsen eğimler ne olur?",
    "answer": "Yükselme 40 metreden 20 metreye iner. Her yamaçta yatay uzaklık 200 metre kalır. Eğim büyüklüğü %20’den %10’a düşer."
  },
  "title": "Eş Yükselti Çizgilerinden Arazi Kesiti",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir tepenin hangi yamacı daha dik? Eğri aralığını 20 m seç. Zirveyi batıdan 100 m ve 300 m uzağa yerleştir.",
  "hook": "Bir tepenin hangi yamacı daha dik? Batıdan doğuya dört yüz metrelik bir hat çizdin. Uçları aynı yükseklikte ama tepe noktası tam ortada olmayabilir. Hangi yönden çıkarsan aynı yükseltiyi daha kısa yatay mesafede alırsın?",
  "bigIdea": "Kesiti çizerken her kesişimin yatay konumunu ve yüksekliğini koru. Aynı kot farkını daha kısa yatay uzaklıkta alan yamaç daha diktir.",
  "story": [
    "Bir sırtın üzerinden batıdan doğuya geçen A–B hattını izliyorsun. Hat sırasıyla 100, 120, 140, 120 ve 100 metrelik eş yükseltilere değiyor. Çarpan 1 iken ardışık kesişimler arasında 100 metre bulunuyor. Yatay uzaklık çarpanıyla sırtın genişliğini değiştir.",
    "Kesişimler arasında çizilen doğrular bir ara değer tercihidir. İki çizgi arasında saklı küçük tümsekleri göstermez. Kesit yalnızca A–B doğrultusunu anlatır. Aynı sırtı başka doğrultuda kesmek farklı bir profil verir.",
    "Bir yürüyüş gezisinde haritayı önümde ikiye katladım. Kat izi tepeyi kesiyordu. Her eğriye rastladığım yerde kâğıdın kenarına bir çentik attım. Sonra çentikleri kareli deftere aktardım. Sıklaşan üç çentiğin, yolda nefeslendiğimiz kısa dik yokuşa rastladığını gördüm."
  ],
  "core": [
    {
      "heading": "Eş yükselti çizgisi",
      "body": "Hattın her kesişimine A'dan uzaklığını ve çizginin kotunu yaz. Kesitte yatay eksene uzaklığı, düşey eksene kotu yerleştir. A'dan en yüksek kesişime çıkış 40 metredir; bu yükselmeyi yatay gidişe bölüp yüzle çarp."
    },
    {
      "heading": "Kesit hattı",
      "body": "Çarpan 1,5 iken ilk iki aralık 150'şer metredir. A'dan üçüncü kesişime yatay uzaklık 300 m, yükselme 140 − 100 = 40 m'dir. Çıkışın ortalama eğimi 100 × 40/300 ≈ %13,33 olur. Aynı 40 m çıkış iki kat yatay yola dağıtıldığında yükselme/yol oranı yarıya iner."
    },
    {
      "heading": "Boyuna profil",
      "body": "Eş yükselti çizgisini iki yerde kesmek kotların eşit olduğunu gösterir; aradaki profil ayrıca incelenir. Ek bir yükseklik ölçümü, iki uç arasına çizilen doğrunun öngörüsünü doğrudan sınar. Kesişimler arasında çizilen doğrular bir ara değer tercihidir."
    },
    {
      "heading": "Haritadan profile",
      "body": "Kot, bir noktanın seçilen düzeye göre yüksekliğidir. Üstteki haritada 100 metrelik dış eğriyle iç eğri arasındaki aralığı oku. Zirvenin kotu bu örnekte iç eğriden bir aralık yukarıda verilmiştir. Haritada yalnız iç içe eğriler olsaydı tepenin tam yüksekliğini ayrıca ölçmek gerekirdi.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Eş Yükselti Çizgilerinden Arazi Kesiti · hesabı kur</strong>",
        "Ölçeği izlenen hat. Bir haritada izlediğin düz hat boyunca yolun nerede dikleştiğini kesitte nasıl görürsün?",
        "Çarpan 1,5 iken ilk iki aralık 150'şer metredir.",
        "A'dan üçüncü kesişime yatay uzaklık 300 m, yükselme 140 − 100 = 40 m'dir.",
        "Çıkışın ortalama eğimi 100 × 40/300 ≈ %13,33 olur.",
        "Eş yükselti kesişimlerinin kotunu ve yatay uzaklığını birlikte işaretlemek, haritadaki bir hattan arazi profili çıkarmayı sağlar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#tepe-yeri\">Zirveyi yürüyüş hattında taşı</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Zirveyi yürüyüş hattında taşı",
        "id": "deney-tepe-yeri",
        "predict": "Zirve doğu ucuna yaklaşırken eğrilerin hangi yanda sıklaşmasını beklersin?",
        "do": "Eğri aralığını 20 m seç. Zirveyi batıdan 100 m ve 300 m uzağa yerleştir.",
        "observe": "Zirve 140 m’de kalır. Eğrilerin sıklaştığı yanda eğim büyüklüğü %40 olur.",
        "explain": "Düşey kesikler haritadaki noktaları profile taşır. Aradaki araziyi düz parçalara yaklaştırıyoruz. Yüzdeler eğimlerin büyüklükleridir."
      },
      {
        "title": "Dar sırt",
        "predict": "“Yatay uzaklık çarpanı” için 0,5 kat seçildiğinde çıkışın ortalama eğimi için hangi değeri beklersin?",
        "do": "“Yatay uzaklık çarpanı” sürgüsünü ilk konuma (0,5 kat) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Başlangıçtan uzaklık sırasıyla okunduğunda yükseklik (m) için tabloda şu değerler görülür: 0 m → 100 m, 50 m → 120 m, 100 m → 140 m, 150 m → 120 m, 200 m → 100 m. Hesabın sonucu 40 %.",
        "explain": "Aynı 40 m çıkış iki kat yatay yola dağıtıldığında yükselme/yol oranı yarıya iner. Çarpan 1,5 iken ilk iki aralık 150'şer metredir. A'dan üçüncü kesişime yatay uzaklık 300 m, yükselme 140 − 100 = 40 m'dir. Çıkışın ortalama eğimi 100 × 40/300 ≈ %13,33 olur.",
        "id": "deney-dar-sirt"
      },
      {
        "title": "Ölçeği izlenen hat",
        "predict": "Yatay uzaklık çarpanı 0,5 kat yerine 1 kat olduğunda çıkışın ortalama eğimi nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,5 kat) oku. Ardından 1 kat seçerek aynı göstergeyi karşılaştır.",
        "observe": "Çıkışın ortalama eğimi ilk ayarda 40 %, 1 kat seçildiğinde 20 %. İki durumda da hesap kuralı aynı.",
        "explain": "Hattın her kesişimine A'dan uzaklığını ve çizginin kotunu yaz. Kesitte yatay eksene uzaklığı, düşey eksene kotu yerleştir. A'dan en yüksek kesişime çıkış 40 metredir; bu yükselmeyi yatay gidişe bölüp yüzle çarp.",
        "id": "deney-olcegi-izlenen-hat"
      },
      {
        "title": "Geniş sırt",
        "predict": "“Yatay uzaklık çarpanı” için 2 kat seçildiğinde elde edeceğin çıkışın ortalama eğimi hangi varsayıma bağlı kalır?",
        "do": "“Yatay uzaklık çarpanı” sürgüsünde 2 kat seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "2 kat ayarında çıkışın ortalama eğimi 10 % olarak okunur. Başlangıç ayarındaki gösterge 20 % idi.",
        "explain": "Kesişimler arasında çizilen doğrular bir ara değer tercihidir. İki çizgi arasında saklı küçük tümsekleri göstermez. Kesit yalnızca A–B doğrultusunu anlatır. Aynı sırtı başka doğrultuda kesmek farklı bir profil verir.",
        "id": "deney-genis-sirt"
      }
    ]
  },
  "wow": [
    {
      "title": "Eş yükselti çizgisi ve başlangıç değeri",
      "body": "“Yatay uzaklık çarpanı” için 0,5 kat seçildiğinde çıkışın ortalama eğimi 40 %. Aynı 40 m çıkış iki kat yatay yola dağıtıldığında yükselme/yol oranı yarıya iner."
    },
    {
      "title": "Kesit hattı ve karşılaştırma",
      "body": "Çarpan 1,5 iken ilk iki aralık 150'şer metredir. A'dan üçüncü kesişime yatay uzaklık 300 m, yükselme 140 − 100 = 40 m'dir. Çıkışın ortalama eğimi 100 × 40/300 ≈ %13,33 olur."
    },
    {
      "title": "Boyuna profil ve yorum sınırı",
      "body": "Kesişimler arasında çizilen doğrular bir ara değer tercihidir. İki çizgi arasında saklı küçük tümsekleri göstermez. Kesit yalnızca A–B doğrultusunu anlatır. Aynı sırtı başka doğrultuda kesmek farklı bir profil verir."
    }
  ],
  "worked": {
    "title": "Bir yamaç üç kat uzun",
    "prompt": "Başlangıç ve bitiş 100 m, zirve 140 m. Tepe batıdan 100 m uzaktaysa iki yamacın ortalama eğim büyüklükleri ne olur?",
    "steps": [
      "Zirve iki uçtan da 40 metre yukarıda.",
      "Batıda 40/100 = 0,40. Eğim %40.",
      "Doğuda yatay uzaklık 400 − 100 = 300 m."
    ],
    "result": "Doğu yamacının eğim büyüklüğü %13,33 dolayında. Aynı yüksekliği üç kat uzun yolda aşıyorsun."
  },
  "misconceptions": [
    {
      "myth": "Yatay uzaklıklar değişse de aynı kotlar aynı eğimi verir.",
      "truth": "Aynı 40 m çıkış iki kat yatay yola dağıtıldığında yükselme/yol oranı yarıya iner. Eş yükselti çizgisini iki yerde kesmek kotların eşit olduğunu gösterir; aradaki profil ayrıca incelenir."
    },
    {
      "myth": "Kesit üzerindeki doğru iki çizgi arasındaki her ayrıntıyı kesin olarak gösterir.",
      "truth": "Kesişimler arasında çizilen doğrular bir ara değer tercihidir. İki çizgi arasında saklı küçük tümsekleri göstermez. Kesit yalnızca A–B doğrultusunu anlatır. Aynı sırtı başka doğrultuda kesmek farklı bir profil verir."
    }
  ],
  "glossary": [
    {
      "term": "Eş yükselti çizgisi",
      "definition": "Haritada aynı yüksekliğe sahip noktaları birleştiren eğri."
    },
    {
      "term": "Kesit hattı",
      "definition": "Arazi profilinin çıkarılacağı başlangıç ve bitiş arasındaki seçili çizgi."
    },
    {
      "term": "Boyuna profil",
      "definition": "Seçilen hat boyunca yüksekliğin kat edilen yatay uzaklığa göre gösterimi."
    },
    {
      "term": "Ölçek",
      "definition": "Haritadaki bir uzunluğun karşılık geldiği yer uzunluğuyla ilişkisi."
    },
    {
      "term": "Referans sistemi",
      "definition": "Konumların hangi başlangıç, eksen ve birimle yazıldığını belirleyen düzen."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Aynı hattın daha küçük aralıklı eş yükselti çizgilerini içeren bir haritasını düşün. Ek kesişimler tepenin iki yamacında saklı eğim değişimlerini kısıtlayabilir. Kesişim sayısının artması, seçilen hat dışındaki arazinin artık bilindiği anlamına gelmez."
    ],
    "topics": [
      "Eş yükselti çizgisi",
      "Kesit hattı",
      "Boyuna profil"
    ]
  },
  "quiz": [
    {
      "question": "Bir kesit noktası çizilirken hangi ikili korunur?",
      "options": [
        "Sadece çizginin kalınlığı ve rengi",
        "Eğrinin çevresi ve alanı",
        "Hat üzerindeki uzaklık ve kot"
      ],
      "answer": 2,
      "explanation": "Yatay konum kesişimin yerdeki uzaklığını, düşey konum yüksekliğini taşır."
    },
    {
      "question": "A–B hattı 120 m çizgisini iki kez kesiyorsa ne söylenebilir?",
      "options": [
        "İki farklı uzaklıkta aynı kot vardır",
        "Hat boyunca arazi hep düzdür",
        "Çizgi iki noktada aynı yöne eğimlidir"
      ],
      "answer": 0,
      "explanation": "Eş yükselti çizgisini iki yerde kesmek kotların eşit olduğunu gösterir; aradaki profil ayrıca incelenir."
    },
    {
      "question": "İki kesişim arasındaki kısa bir çukuru doğrulamak için ne gerekir?",
      "options": [
        "Kâğıdın rengini koyulaştırmak",
        "Arada ek bir kot ölçüsü",
        "Hattın adını değiştirmek"
      ],
      "answer": 1,
      "explanation": "Ek bir yükseklik ölçümü, iki uç arasına çizilen doğrunun öngörüsünü doğrudan sınar."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Eş yükselti çizgisi ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Kesit hattı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide",
      "title": "USGS · US Topo Map Symbol Guide",
      "note": "Haritadaki eş yükselti aralıklarının ve yamaç dikliğinin nasıl okunduğunu açıklar."
    },
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/spatial_analysis_interpolation.html",
      "title": "QGIS · Spatial Analysis: Interpolation",
      "note": "Ölçülmüş konumlar arasına değer atamanın varsayımlarını ele alır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir tepenin hangi yamacı daha dik?",
    "intro": "Batıdan doğuya dört yüz metrelik bir hat çizdin. Uçları aynı yükseklikte ama tepe noktası tam ortada olmayabilir. Hangi yönden çıkarsan aynı yükseltiyi daha kısa yatay mesafede alırsın?",
    "lens": "Batıdan başlayıp ilk üç noktayı kesite indir. Tepeye ulaşınca eğri aralığını yarıya alıp zirve kotunu yeniden hesapla.",
    "practice": "Bir tepenin iki yamacını karşılaştır",
    "takeaway": "Kesiti çizerken her kesişimin yatay konumunu ve yüksekliğini koru. Aynı kot farkını daha kısa yatay uzaklıkta alan yamaç daha diktir."
  },
  "moments": {
    "20 metre": {
      "at": 500,
      "question": "İlk üç noktada kaç yükselti aralığı geçtin?",
      "description": "100, 120 ve 140 metreyi okudun. Üç noktanın arasında iki artış, toplam 40 metre var."
    },
    "10 metre": {
      "at": 500,
      "question": "Aynı yatay konumda bu kez zirve hangi kotta?",
      "description": "100 metreden iki kez onar metre yükselince 120 metreye ulaşırsın. Yatay uzaklık değişmedi."
    }
  }
};
