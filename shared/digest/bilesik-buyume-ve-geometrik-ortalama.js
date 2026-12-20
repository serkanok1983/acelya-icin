window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilesik-buyume-ve-geometrik-ortalama"] = {
  "slug": "bilesik-buyume-ve-geometrik-ortalama",
  "title": "Bileşik Değişimde Geometrik Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Önce yüzde yirmi ekleyip sonra yüzde yirmi çıkarırsan ne kalır? Azalışı %20’de tut. Artışı %20’den %25’e çıkarıp yeşil çizgiyi izle.",
  "hook": "Önce yüzde yirmi ekleyip sonra yüzde yirmi çıkarırsan ne kalır? Yüz parçalı bir mozaiğe yirmi parça ekledin. Şimdi her beş parçadan birini kaldıracaksın. Masanın üstünde ilk sayımdan daha az parça kalacağını, hiç saymadan nasıl anlarsın?",
  "predict": "İlk dönemde 100 birim 125’e çıktı. İkinci dönemde seçtiğin oran kadar küçülürse kaç birim kalır? Aynı sonuca iki eşit oranla gidebilmek için her adımda artış mı, azalış mı gerekir?",
  "transfer": {
    "prompt": "Sonuç 100’den 144’e çıkıyorsa aradaki tek adımda hangi değer iki oranı eşitler?",
    "answer": "120 olur. 120/100 ile 144/120 oranlarının ikisi de 1,2 eder. İkinci adımda 24, ilkinde 20 birim eklenir."
  },
  "bigIdea": "Yüzdeler değişen bir tabana uygulanır. İki dönemde aynı sonuca götüren sabit çarpan, iki büyüme çarpanının çarpımının kareköküdür.",
  "story": [
    "Bir mozaik atölyesinde dört sütunluk bir deseni büyüttün. Yeni sütunla birlikte elde beş sütun var. İlk dört sütunun yanında bir sütun, ilk desenin dörtte biriydi. Aynı sütuna şimdi toplamın içinden bak. Beş sütunun biri, yani bütünün beşte biri.",
    "Bir üretim endeksini izleyen iki ekip düşün. Birinin endeksi 100’den 125’e çıkıp 75’e iniyor. Diğerinde her dönemin sonunda o dönemin başındaki miktarın aynı oranı kalıyor. İkinci ekip de sonunda 75’e ulaşmış olabilir mi? Bu iki hikâyeyi ayırmak için son sayının yanında ilk dönem sonundaki değeri de iste."
  ],
  "core": [
    {
      "heading": "Her dönemde yeni bir taban",
      "body": "Yüz birimi %25 artırmak için 25 ekleyerek 125’e ulaşırsın. Bu kez %20 azaltma işlemi 125 üzerinden yapılır. Kaybolan miktar 125 × 0,20 = 25 birim. Başlangıca döndün. İlk ve ikinci değişimin mutlak büyüklükleri eşit ama yüzdeleri farklı.",
      "formula": "100 × 1,25 × 0,80 = 100"
    },
    {
      "heading": "Aynı yolun iki eşit adımı",
      "body": "Her dönemde miktarı aynı g sayısıyla çarptığını düşün. İlk dönem sonunda 100g, ikinci dönem sonunda 100g² elde edersin. Hedef 75 olduğunda g² = 0,75 gerekir. Pozitif miktarlar için pozitif kökü alıyoruz. İki çarpanın geometrik ortalaması budur.",
      "formula": "g = √(1,25 × 0,60) = √0,75 ≈ 0,8660",
      "formulaNote": "Her dönem başlangıç miktarının yaklaşık %86,6’sı kalır. Bu, dönem başına yaklaşık %13,4 düşüş demektir."
    },
    {
      "heading": "Çarpanı yüzde olarak oku",
      "body": "Çarpan 1 ise miktar korunur. Birden küçük sonuç küçülmeyi, birden büyük sonuç büyümeyi gösterir. Oranı bulurken çarpandan 1 çıkar. Yüzde olarak yazmak için sonucu 100 ile çarp. Bu oran ilk dönemin sonunda ne kadar yükseldiğini ya da düştüğünü tek başına söylemez.",
      "formula": "Dönemlik değişim (%) = 100 × (g − 1)"
    },
    {
      "heading": "Ortadaki nokta neden aşağıda?",
      "body": "Altın çizginin ilk basamağında eklenen miktar, ikinci basamağında çıkarılan miktar var. Yeşil çizgi iki kez aynı çarpanı uygular. İlk adımda 100’ü bu sayıyla çarptığın için ortadaki değerden 100 çıkarınca sabit yüzdeyi okuyabilirsin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Son endeks 112,5 ise</strong>",
        "Bir endeks 100’den 125’e yükselip ikinci dönem sonunda 112,5’e indi. İkinci dönemin değişimini ve iki eşit adımda aynı sona getiren dönemlik oranı hesapla.",
        "İkinci dönemde 12,5 puan kaybettin. 12,5 / 125 = 0,10. Bu dönemin düşüşü %10.",
        "İki dönem sonunda 112,5 / 100 = 1,125 katına çıktın.",
        "1,125’in karekökü yaklaşık 1,06066. Bir çıkarıp 100 ile çarp.",
        "İkinci dönemdeki %10 düşüşe rağmen son endeks başlangıçtan yüksek. Her iki dönemde de yaklaşık %6,066 büyümek aynı sonuca götürür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#esit-adim\">İki yolu aynı noktada buluştur</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki yolu aynı noktada buluştur",
        "id": "deney-esit-adim",
        "predict": "Önce %20 artıp ardından %20 azalan bir değer başlangıca döner mi?",
        "do": "Azalışı %20’de tut. Artışı %20’den %25’e çıkarıp yeşil çizgiyi izle.",
        "observe": "Artış %25’e gelince yeşil yol yatay olur. Çünkü 125’in beşte biri tam 25’tir.",
        "explain": "Yeşil çizgi eşdeğer bir hesap gösteriyor. Bu yolun ara değerleri kesirli olabilir."
      },
      {
        "id": "deney-once-artis-sonra-kayip",
        "title": "İki sütun eksilirse",
        "predict": "Beş eşit sütundan ikisini kaldırırsan kaç birim kalır? Eşit dönemlik oran toplam değişimin tam yarısı mı olur?",
        "do": "İkinci dönem değişimini −40’a ayarla. Son endeksi ve eşdeğer dönemlik değişimi oku.",
        "observe": "125’ten 50 birim eksildi. Son endeks 75 ve eşdeğer dönemlik değişim yaklaşık −%13,3975.",
        "explain": "Toplam %25 düşüşü %12,5’lik iki düşüşe ayırmak 100 × 0,875² = 76,5625 verir. 75’e ulaşmak için 0,75’in karekökünü çarpan olarak kullanırsın."
      },
      {
        "id": "deney-baslangici-yakala",
        "title": "Başladığın yere dön",
        "predict": "İlk dönem 25 puan kazanmıştın. İkinci dönemde hangi yüzde bu 25 puanı geri alır?",
        "do": "İkinci dönem için −20’yi seç. İlk satırdaki endeksle son satırdakini karşılaştır.",
        "observe": "Dönem sonlarında sırasıyla 125 ve 100 puan var. Eşdeğer dönemlik değişim %0.",
        "explain": "Düşüş oranı 25/125 = 0,20. İlk dönemin çarpanıyla ikincininki birbirini tam dengeliyor."
      },
      {
        "id": "deney-iki-artisin-bileskesi",
        "title": "İkinci dönem de büyürse",
        "predict": "İkinci dönem %20 artış getirirse toplam artış %45 mi olur?",
        "do": "Sürgüyü 20’ye getir. 125’in beşte birini hesaplayıp endekse ekle.",
        "observe": "Son endeks 150 puana çıkıyor. Eşdeğer dönemlik artış yaklaşık %22,4745.",
        "explain": "İkinci artışın 20 puanı başlangıçtaki yüzden, 5 puanı ilk dönemde eklenen 25’ten geliyor. İki dönemin toplam artışı %50."
      }
    ]
  },
  "wow": [
    {
      "title": "Geri dönmek için yüzdeyi tersine çevir",
      "body": "Önce %20 kayıpla 100’den 80’e in. Kaybolan 20 birim, yeni miktarın dörtte biri. Yeniden 100’e ulaşmak için bu kez %25 artış gerekiyor."
    },
    {
      "title": "Sıra değişince ara sonuç değişir",
      "body": "Önce %40 küçülüp sonra %25 büyürsen endeks 100’den 60’a, ardından 75’e gelir. Çarpanların sırasını değiştirdiğinde son nokta aynı kaldı. Ara değer 125 yerine 60 oldu."
    },
    {
      "title": "Aynı yüzdeyle geri alamazsın",
      "body": "100’ü önce %25 artırıp sonra %25 azalt. İkinci adımda 125’in dörtte biri olan 31,25 birim gider. Geriye 93,75 kalır. Başlangıçla aradaki 6,25 birim farkı ikinci dönemin tabanı açıklar."
    }
  ],
  "worked": {
    "title": "Dört parça nereye gitti?",
    "prompt": "Yüz parçayı önce %20 artırıp sonra %20 azaltırsan kaç parça kalır?",
    "steps": [
      "İlk artış 20 parça eder. Artık 120 parçan var.",
      "120’nin beşte biri 24 eder. Geriye 96 parça kalır.",
      "Sabit çarpan için 0,96’nın karekökünü al."
    ],
    "result": "Her adımda yaklaşık %2,02 azalış da iki adımda aynı sona götürür."
  },
  "misconceptions": [
    {
      "myth": "Aynı yüzdede artış ve düşüş birbirini götürür.",
      "truth": "Yüz birimin dörtte birini eklediğinde 125 olur. Yeni miktarın dörtte biri artık 31,25 birim. İki işlemde eklenenle çıkarılan farklı."
    },
    {
      "myth": "Eşdeğer dönemlik oran her dönemde gerçekten gözlenmiş olmalı.",
      "truth": "100, 125, 100 dizisinde iki gerçek oran da sıfırdan farklı. Eşdeğer dönemlik oran ise %0. Bu oran yalnız başlangıcı ve bitişi eşliyor."
    }
  ],
  "glossary": [
    {
      "term": "Değişim çarpanı",
      "definition": "Son değerin başlangıç değerine oranı."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "Pozitif n sayının tamamını çarpıp sonucun n’inci dereceden kökünü alarak bulunan ortalama."
    },
    {
      "term": "Endeks",
      "definition": "Başlangıç değerine göre ölçeklenmiş gösterge."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Pozitif çarpanları olan n dönem için aynı mantıkla gⁿ = son değer / ilk değer yazabilirsin. Eşit süreli dönemlerde g’yi her döneme uygularsın. Bir dönem bir ay, öteki bir yıl sürüyorsa önce hangi süre için ortak bir değişim oranı istediğini belirle."
    ],
    "topics": [
      "Değişim çarpanı",
      "Geometrik ortalama",
      "Endeks"
    ]
  },
  "quiz": [
    {
      "question": "İki dönem için eşit oranı bulurken hangi sayıların geometrik ortalaması alınır?",
      "options": [
        "Büyüme çarpanlarının",
        "Yüzde puan farklarının",
        "Eklenen miktarların"
      ],
      "answer": 0,
      "explanation": "Her dönemde başlangıç değerini bir çarpanla güncellersin. Aynı çarpanı iki kez kullanacaksan karesi toplam çarpanı vermeli."
    },
    {
      "question": "İki dönemin ortak çarpanı toplam çarpandan nasıl bulunur?",
      "options": [
        "İki çıkarılarak",
        "Karekök alınarak",
        "İkiye bölünerek"
      ],
      "answer": 1,
      "explanation": "İki kez aynı çarpanı kullandığında karesini elde edersin. Pozitif karekök o çarpanı geri verir."
    },
    {
      "question": "İkinci yüzde hangi tabana uygulanır?",
      "options": [
        "100 puana",
        "25 puana",
        "125 puana"
      ],
      "answer": 2,
      "explanation": "Bir önceki adım endeksi 125’e çıkardı. Sonraki yüzdelik değişim bu değer üzerinden hesaplanır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Yüzde değişimlerini özetlerken hangi miktarın temel alındığını incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Toplam değişim ile her dönemdeki değişimin dağılımı arasındaki farkı araştır."
    }
  ],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
      "title": "SciPy · Geometric mean",
      "note": "Pozitif çarpanların geometrik ortalamasını tanımlar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      "title": "NIST · Measures of Location",
      "note": "Bir veri kümesinin merkezini özetleyen farklı ölçüleri açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "%20": {
      "at": 500,
      "question": "Yeni sütun dört sütunluk eski yüzeyin dörtte biriydi. Şimdi bütünün ne kadarı?",
      "description": "Artık beş sütun var. Pembe çerçevedeki bir sütun bu beşlinin %20’si. Sağdaki yüzey 100 birimde kaldı."
    },
    "%40": {
      "at": 500,
      "question": "Solda pembe çerçeveli iki sütunda kaç birim var? Sağda ilk dönemin sonunda kaç birim görüyorsun?",
      "description": "İki sütun 50 birim. Soldaki toplam 125 iken sağdaki ara değer yaklaşık 86,6. İkinci dönem sonunda iki yol 75’te buluşacak."
    }
  },
  "reading": {
    "question": "Önce yüzde yirmi ekleyip sonra yüzde yirmi çıkarırsan ne kalır?",
    "intro": "Yüz parçalı bir mozaiğe yirmi parça ekledin. Şimdi her beş parçadan birini kaldıracaksın. Masanın üstünde ilk sayımdan daha az parça kalacağını, hiç saymadan nasıl anlarsın?",
    "lens": "Eklenen sütunları say. İkinci işlemde beşe böldüğün yüzeyin ilkinden ne kadar büyük olduğuna bak.",
    "practice": "Aynı sona iki adımda ulaş",
    "takeaway": "Yüzdeler değişen bir tabana uygulanır. İki dönemde aynı sonuca götüren sabit çarpan, iki büyüme çarpanının çarpımının kareköküdür."
  }
};
