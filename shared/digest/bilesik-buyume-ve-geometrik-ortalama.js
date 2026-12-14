window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilesik-buyume-ve-geometrik-ortalama"] = {
  "slug": "bilesik-buyume-ve-geometrik-ortalama",
  "title": "Bileşik Değişimde Geometrik Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yüz karoya 25 tane ekle. Eski yüzeyi geri kazanmak için şimdi yüzde kaçını ayırırsın? Aynı sonuca iki eşit oransal adımla ulaşmayı dene.",
  "hook": "Dört sütunun her birinde 25 karo var. Beşinci sütunu ekleyince yüzeyi %25 büyüttün. Arkadaşın “Şimdi dörtte birini kaldır, eski hâline döner” diyor. Kareleri tek tek saymadan, yalnız sütunlara bakarak ona nasıl yanıt verirsin?",
  "predict": "İlk dönemde 100 birim 125’e çıktı. İkinci dönemde seçtiğin oran kadar küçülürse kaç birim kalır? Aynı sonuca iki eşit oranla gidebilmek için her adımda artış mı, azalış mı gerekir?",
  "transfer": {
    "prompt": "Bir görselin genişliğini önce yüzde 50 artırıp sonra yüzde 50 azaltıyorsun. İki işlem yerine genişliğe tek bir yüzde değişimi uygulasaydın hangi değeri seçerdin?",
    "answer": "Başlangıç genişliğini 100 piksel alırsan ilk işlemle 150, ikinciyle 75 piksel elde edersin. İki çarpanın çarpımı 1,5 × 0,5 = 0,75 olduğuna göre tek adımda yüzde 25 küçültmek aynı sonucu verir."
  },
  "bigIdea": "İkinci yüzdeyi ilk dönemin sonundaki miktara uygula. İki dönemin çarpanlarını çarptığında toplam değişimi, bu çarpımın karekökünü aldığında aynı sonucu iki eşit adımda veren çarpanı bulursun.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. İlk dönem her denemede aynı. İkinci dönemi değiştirirken önce son endeksin 100’ün üstünde mi altında mı kaldığını tahmin et. Sonra göstergedeki dönemlik oranın işaretine bak.",
    "experiments": [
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
    "title": "Son endeks 112,5 ise",
    "prompt": "Bir endeks 100’den 125’e yükselip ikinci dönem sonunda 112,5’e indi. İkinci dönemin değişimini ve iki eşit adımda aynı sona getiren dönemlik oranı hesapla.",
    "steps": [
      "İkinci dönemde 12,5 puan kaybettin. 12,5 / 125 = 0,10. Bu dönemin düşüşü %10.",
      "İki dönem sonunda 112,5 / 100 = 1,125 katına çıktın.",
      "1,125’in karekökü yaklaşık 1,06066. Bir çıkarıp 100 ile çarp."
    ],
    "result": "İkinci dönemdeki %10 düşüşe rağmen son endeks başlangıçtan yüksek. Her iki dönemde de yaklaşık %6,066 büyümek aynı sonuca götürür."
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
      "question": "Yüzde 25 artışın ardından başlangıca hangi düşüş döndürür?",
      "options": [
        "Yüzde 20",
        "Yüzde 25",
        "Yüzde 5"
      ],
      "answer": 0,
      "explanation": "Kazanılan 25 puanı 125’ten geri almak için 25’i 125’e bölersin. Sonuç 0,20."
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
  }
};
