window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yoksulluk-acigi"] = {
  "predict": "Desteğin yarısı A’ya ulaştığında hangi hanenin açığı daha büyük olur? Ödeme tamamlandığında kaç hanenin açığı kalır?",
  "transfer": {
    "prompt": "Desteğin 40 birimini B’ye verirsen neden toplam açık 40 birim azalmaz?",
    "answer": "B’nin ilk açığı 25 birimdir. Desteğin kalan 15 birimi B’yi eşiğin üstüne taşır. A’nın 50 birimlik açığı aynen kalır."
  },
  "slug": "yoksulluk-acigi",
  "title": "Yoksulluk Sınırı ve Açık Endeksi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Açık değişmediği hâlde yoksulluk oranı nasıl artar? Eşiği 100 seç. A’ya giden tutarı 15’ten 16’ya çıkar. İki kırmızı bölümün boylarına bak.",
  "moments": {
    "40 birim": {
      "at": 500,
      "question": "İki hane de hâlâ sınırın altında. Buna rağmen açık endeksinin azaldığını nasıl hesapladın?",
      "description": "A’nın geliri 60, açığı 40 birim. B’nin açığı 20 birim."
    },
    "60 birim": {
      "at": 500,
      "question": "A’ya kalan desteği bu iki açıkla karşılaştır. Hangi hanenin açığı kapanacak, hangisi sürecek?",
      "description": "A’nın geliri 70, açığı 30 birim. B’nin açığı 20 birim."
    }
  },
  "hook": "Açık değişmediği hâlde yoksulluk oranı nasıl artar? Dört hanenin gelirleri 50, 75, 125 ve 150 birim. İlk iki haneye toplam 40 birim verebilirsin. B hanesi tam sınırdayken desteğin bir birimini ondan alıp A’ya aktardığını düşün. Açıklar nasıl değişir?",
  "bigIdea": "Eşik altındaki haneleri saymakla eşiğe ulaşmaları için gereken tutarları toplamak farklı ölçüler verir. Açık endeksinde toplam eksik tutarı bütün hanelerin eşik tutarları toplamına böleriz.",
  "story": [
    "Mahallenin gelirlerini küçükten büyüğe yaz. A’nın 40, B’nin 80, C’nin 120, D’nin 160 birimi var. Toplam 400 birim eder. Dört haneye böldüğünde ortalama 100 çıkar. Oysa A’nın sınırı yakalaması için 60, B’nin ise 20 birime ihtiyacı var. Bu yüzden önce her evi ayrı incele.",
    "Animasyonda A’ya verilen destek miktarını seçiyorsun. Uygulamada ise sürgü A’nın destek sonrasındaki gelirini gösteriyor. Dolayısıyla 40 birim desteğin sonucunu yeniden kurmak için sürgüyü 80’e getirmelisin. İki göstergede aynı anda nelerin değiştiğini görmek için B’nin gelirini sabit tut."
  ],
  "core": [
    {
      "heading": "Sınırı her haneye ayrı uygula",
      "body": "Her hanenin gelirini 100’den çıkar. C hanesinde 100 − 120 = −20 bulursun. Bu sonuç C’nin 20 birim fazlası olduğunu gösterir. C’ye sınırı yakalaması için ek gelir gerekmediğinden açığını sıfır yaz. D için de aynı işlemi yap. Artık önünde dört açık var. Bunlar sırasıyla 60, 20, 0 ve 0 birim.",
      "formula": "Hanenin açığı = max(0, eşik − gelir)"
    },
    {
      "heading": "İki doğru sonuç nasıl farklı şeyler söyler?",
      "body": "Sıfırdan büyük iki açık bulunduğu için baş sayım oranı 2/4 = %50’dir. Açık endeksini bulmak için ise 60 ile 20’yi topla. Dört hanenin her biri için eşik 100 olduğundan toplam açığı 400’e böl. Böylece %20 bulursun. Yalnız iki hanenin eşiğini kullansaydın 80/200 = %40 elde ederdin. Bu son sayı yalnızca sınır altındaki hanelerin ortalama göreli açığıdır.",
      "formula": "Açık endeksi = toplam açık / (hane sayısı × eşik)"
    },
    {
      "heading": "Bir değişim ne zaman sayımı etkiler?",
      "body": "A’nın gelirini 40’tan 80’e çıkar. Açığı 60’tan 20’ye iner. B’nin de 20 birimi eksik. Artık toplam 40 birim açık kaldığı için endeks %10 olur. İki hane hâlâ sınırın altında. A’nın geliri tam 100’e çıktığında baş sayım oranı da değişir. Bu örnekte eşiğe eşit geliri olan hane sınır altında sayılmaz."
    },
    {
      "heading": "Birimi ve dönemi sabitle",
      "body": "Burada her haneyi tek kişilik kabul ettik, her birine eşit ağırlık verdik. Gerçek verilerde hane büyüklüğünü, gelirlerin ait olduğu dönemi ve fiyat düzeyini belirtmek gerekir. Hesap boyunca sınırı sabit tutuyoruz. Eşik de değişseydi açığın değişmesini yalnızca desteğe bağlayamazdık."
    },
    {
      "heading": "Eşikteki hanenin yeri",
      "body": "Bir hane tam eşiğe ulaştığında artık eşik altında sayılmaz. O haneyi biraz daha desteklersen geliri artar ama açığı sıfırda kalır. Eşiğin üzerindeki para başka bir hanenin açığından düşülmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Aynı destek iki farklı haneye giderse</strong>",
        "A hanesi 40, B hanesi 80 birim gelirle başlıyor. Aynı 40 birimlik desteği bir örnekte A’ya, diğerinde B’ye ver. Sonuçları iki göstergeyle sıraladığında ne fark ediyorsun?",
        "Desteği A alırsa A ile B’nin gelirleri 80’er birime çıkar. İki hane de sınırın altında ve toplam açık 40 birim. Baş sayım oranı %50, açık endeksi %10.",
        "Desteği B alırsa geliri 120 olur. A’da hâlâ 60 birim açık var. Eşik altındaki tek hane A. Baş sayım oranı %25, açık endeksi %15.",
        "B’nin açığı ilk 20 birimle kapanır. Geri kalan 20 birim B’nin gelirini artırır ama ölçülen açığı daha fazla küçültmez.",
        "İlk durumda toplam açık daha küçük, ikinci durumda ise sınır altında kalan hane sayısı daha az. Hangi göstergenin değiştiğini belirtmeden sonuçları sıralamak yanıltıcı olur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#acik-hedefi\">Sabit desteği iki haneye böl</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Sabit desteği iki haneye böl",
        "id": "deney-acik-hedefi",
        "predict": "Toplam açık aynı kalırken eşik altında kalan hane sayısı değişebilir mi?",
        "do": "Eşiği 100 seç. A’ya giden tutarı 15’ten 16’ya çıkar. İki kırmızı bölümün boylarına bak.",
        "observe": "A’nın kırmızı bölümü kısaldığı kadar B’de yeni bir kırmızı bölüm belirir.",
        "explain": "Her haneye aynı ağırlığı verdik. Bu örnekte hanelerde yaşayan kişi sayılarını bilmiyoruz."
      },
      {
        "title": "Ortalama eşikte, iki hane altında",
        "predict": "Gelirlerin ortalaması 100 ise açıkların toplamı da sıfır mı olur?",
        "do": "A’nın gelirini 40 yap ve örneği sabitle. Dört hanedeki açıkları topla.",
        "observe": "A’da 60, B’de 20, C ve D’de sıfır birim eksik var. Toplam açık 80 birim.",
        "explain": "C ve D’nin sınırı aşan gelirlerini diğer hanelere aktarmadık. Bu yüzden fazlaları hesapta başka bir açığı azaltmaz.",
        "id": "deney-a-hanesinin-geliri-40-birim"
      },
      {
        "title": "Açık yarıya inerken",
        "predict": "A’ya 40 birim eklendiğinde sınırın altındaki hane sayısı mı, açık endeksi mi yarıya iner?",
        "do": "A’nın gelirini 80’e getir. İlk örnekteki %50 ve %20 ile yeni iki yüzdeyi karşılaştır.",
        "observe": "A ve B’nin açıkları artık eşit. Hanelerin %50’si hâlâ eşik altında, açık endeksi ise %10.",
        "explain": "A’nın gelirindeki artış toplam açığı 80’den 40’a düşürür. Sayımı değiştirmek için A’nın en az 100’e ulaşması gerekir.",
        "id": "deney-a-hanesinin-geliri-80-birim"
      },
      {
        "title": "Tam eşikteki hane",
        "predict": "A’nın geliri 100 olunca B’nin açığının endekse katkısı değişir mi?",
        "do": "A için 100’ü seç. Önce yalnızca B’nin satırını, sonra toplamları incele.",
        "observe": "B’nin açığı hâlâ 20 birim. Şimdi sınır altındaki tek hane B. Baş sayım oranı %25, açık endeksi %5.",
        "explain": "B’nin katkısı başından beri 20/400 = %5. A’nın katkısı sıfıra indiğinde toplamı yalnız B belirler.",
        "id": "deney-a-hanesinin-geliri-100-birim"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı ortalama, farklı açık",
      "body": "40, 80, 120, 160 ile 100, 100, 100, 100 aynı ortalamayı verir. İkinci listede kimsenin açığı kalmadığı için endeks sıfırdır."
    },
    {
      "title": "İki ölçünün çarpımı",
      "body": "Sınır altındaki hanelerin ortalama göreli açığı %40, nüfus içindeki payı %50. İkisini çarpınca toplumun açık endeksi olan %20’yi elde edersin."
    },
    {
      "title": "Bir birimlik son adım",
      "body": "A’nın geliri 99’dan 100’e çıkarken baş sayım oranı 25 yüzde puan düşer. Açık endeksinin düşüşü ise yalnızca 1/400, yani 0,25 yüzde puandır."
    }
  ],
  "worked": {
    "title": "Bir birim yer değiştiriyor",
    "prompt": "Eşik 100. A’ya 15, B’ye 25 birim verdin. A’nın payını bir birim artırırsan iki gösterge ne olur?",
    "steps": [
      "Önce A’nın geliri 65, B’ninki 100 olur. Toplam açık 35’tir.",
      "Sonra gelirler 66 ve 99 olur. Açıklar 34 ve 1’dir.",
      "Her iki durumda 35/400 = %8,75 bulursun."
    ],
    "result": "Açık endeksi aynı kaldı. Eşik altındaki hane sayısı birden ikiye, oranı %25’ten %50’ye çıktı."
  },
  "misconceptions": [
    {
      "myth": "Açık yalnız yoksul hanelere bölünür.",
      "truth": "Bu endekste toplam açık bütün nüfusa bölünür. Yalnız sınır altındakilerin ortalaması farklı bir soruyu yanıtlar."
    },
    {
      "myth": "Sınırın üzerine çıkmadan iyileşme ölçülemez.",
      "truth": "Açık endeksi sınır aşılmadan da aynı hane içindeki gelir artışını gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Yoksulluk sınırı",
      "definition": "Karşılaştırmada asgari kabul edilen gelir veya tüketim düzeyi."
    },
    {
      "term": "Baş sayım oranı",
      "definition": "Geliri sınırın altında kalanların toplam nüfusa oranı."
    },
    {
      "term": "Göreli açık",
      "definition": "Eksik gelirin yoksulluk sınırına bölümü."
    },
    {
      "term": "Ağırlık",
      "definition": "Bir gözlemin toplamda temsil ettiği kişi veya hane sayısı."
    },
    {
      "term": "Eşik altı gelir",
      "definition": "Sınırdan kesin olarak küçük olan gelir."
    }
  ],
  "bridge": {
    "body": "Bir destek programının öncesi ve sonrasında iki göstergeyi yan yana oku. Hane sayısındaki değişimle gelir eksiğindeki değişimi ayrı cümlelerle anlat.",
    "topics": [
      "Yoksulluk sınırı",
      "Baş sayım oranı",
      "Göreli açık"
    ]
  },
  "quiz": [
    {
      "question": "Hangi hane ölçülen açığa sıfır katkı yapar?",
      "options": [
        "Eşiğin bir birim altında kalan",
        "Geliri tam eşiğe eşit olan",
        "Geliri sıfır olan"
      ],
      "answer": 1,
      "explanation": "Eksik tutar eşikten gelir çıkarılarak bulunur. Eşitlik durumunda fark sıfırdır."
    },
    {
      "question": "Eşiğin altında iki hane olan dört haneli örnekte toplam açık 40, eşik 100 ise açık endeksi kaçtır?",
      "options": [
        "%20",
        "%10",
        "%40"
      ],
      "answer": 1,
      "explanation": "Dört hanenin eşiklerini topladığında 400 bulursun. 40/400 = %10."
    },
    {
      "question": "Eşik 100 iken bir hanenin geliri 70’ten 95’e çıktı. Diğer gelirler sabit. Hangi ölçü azalır?",
      "options": [
        "Baş sayım oranı",
        "Hane sayısı",
        "Açık endeksi"
      ],
      "answer": 2,
      "explanation": "Hane hâlâ sınırın altında. Eksik tutar 30’dan 5’e indiği için açık endeksi azalır."
    }
  ],
  "next": [
    {
      "href": "lorenz-egrisi-ve-gini.html",
      "title": "Lorenz Eğrisi ve Gini Katsayısı",
      "why": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?"
    },
    {
      "href": "esdeger-hane-geliri.html",
      "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
      "why": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?"
    }
  ],
  "sources": [
    {
      "title": "Dünya Bankası · Göreli yoksulluk açığı",
      "url": "https://data360files.worldbank.org/data360-data/metadata/WB_WDI/WB_WDI_SI_POV_GAPS.pdf",
      "note": "Hane açıklarının eşiğe ve toplam nüfusa göre nasıl oranlandığını açıklar."
    },
    {
      "title": "Dünya Bankası · Hane araştırmalarından göstergelere",
      "url": "https://datanalytics.worldbank.org/PIP-Methodology/",
      "note": "Araştırma verisinden yoksulluk oranı ve yoksulluk açığı üretirken kullanılan yöntemleri belgeler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Açık değişmediği hâlde yoksulluk oranı nasıl artar?",
    "intro": "Dört hanenin gelirleri 50, 75, 125 ve 150 birim. İlk iki haneye toplam 40 birim verebilirsin. B hanesi tam sınırdayken desteğin bir birimini ondan alıp A’ya aktardığını düşün. Açıklar nasıl değişir?",
    "lens": "A’nın geliri yükseldikçe eşiğe kadar uzanan bölümün ne zaman tükendiğini izle. B’nin açığına da bak.",
    "practice": "İki ölçüyü birlikte oku",
    "takeaway": "Eşik altındaki haneleri saymakla eşiğe ulaşmaları için gereken tutarları toplamak farklı ölçüler verir. Açık endeksinde toplam eksik tutarı bütün hanelerin eşik tutarları toplamına böleriz."
  }
};
