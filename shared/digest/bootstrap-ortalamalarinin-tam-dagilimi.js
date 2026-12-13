window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bootstrap-ortalamalarinin-tam-dagilimi"] = {
  "slug": "bootstrap-ortalamalarinin-tam-dagilimi",
  "title": "Bootstrap Ortalamalarının Tam Dağılımı",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Üç değerli bir listeyi yerine koyarak üç kez örneklediğinde ortalamalar kaç farklı şekilde oluşabilir? Rastgele benzetmek yerine bütün çekilişleri say.",
  "hook": "Üç değerli bir listeyi yerine koyarak üç kez örneklediğinde ortalamalar kaç farklı şekilde oluşabilir? Rastgele benzetmek yerine bütün çekilişleri say.",
  "predict": "Yirmi yedi farklı çekiliş sırasından kaç farklı ortalama elde edeceksin?",
  "transfer": {
    "prompt": "İki ses kaydının süreleri 2 ve 6 dakika. Yerine koyarak iki kayıt seçip ortalama süreyi hesaplıyorsun. Sonucun 4 dakika olması neden 2 dakika olmasından daha olası?",
    "answer": "Dört eş olasılıklı sıralı seçim vardır. Aynı kısa kaydı iki kez seçmenin tek yolu vardır. Sırasıyla kısa ve uzun ya da uzun ve kısa seçersen her iki durumda da ortalama dört dakika çıkar."
  },
  "bigIdea": "Yerine koyarak n kez çekilen listedeki her sıralı yol bir olasılık taşır; aynı ortalamaya varan yollar birlikte sayılır.",
  "story": [
    "Küçük bir listedeki ölçümler 0, 3 ve değiştirilebilir son değerdir. Her çekiş için üç kayıt eş olasılıklıdır ve kayıt hemen yerine geri konur. Sıralı üç çekişte 3 × 3 × 3 = 27 olasılık vardır. Eşit ortalamaya çıkan yollar çizimde aynı sütunda toplanır.",
    "Bu yöntem gözlenen üç kaydın görgül dağılımını evren yerine kullanır. Listede hiç görülmemiş bir aşırı değeri üretemez. Veri zaman içinde ilişkiliyse üç konumu bağımsız çekmek bağımlılık yapısını bozabilir. Tam sayım bu model seçimini doğrulamaz."
  ],
  "core": [
    {
      "heading": "Bootstrap",
      "body": "Her ortalamayı verdiği yol sayısıyla ağırlıklandır. Dağılımın merkezinden kareli uzaklıkların ağırlıklı ortalamasının karekökü, ortalamanın bootstrap standart hatasıdır. Burada bütün yollar listelendiği için ek bir Monte Carlo sayma hatası bulunmaz."
    },
    {
      "heading": "Sıralı çekiliş",
      "body": "Ölçümler 0, 3, 6 iken çekiliş ortalamaları 0 ile 6 arasındadır. Tek çekiş varyansı 6, üç çekişin ortalamasının varyansı 2 olur. Standart hata √2 ≈ 1,414 birimdir. Her konumda üç bağımsız seçim hakkı vardır. Üç çarpan 27 yol verir."
    },
    {
      "heading": "Bootstrap standart hatası",
      "body": "Bir kayıt seçildikten sonra hemen yerine konur. Üç konumda da aynı kayıt gelebilir. Bütün yolları saymak benzetim rastlantısını kaldırır ancak elindeki listenin eksik temsilini gidermez. Bu yöntem gözlenen üç kaydın görgül dağılımını evren yerine kullanır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Üç değerli bir listeyi yerine koyarak üç kez örneklediğinde ortalamalar kaç farklı şekilde oluşabilir? Rastgele benzetmek yerine bütün çekilişleri say.",
    "experiments": [
      {
        "title": "Çakışan kayıtlar",
        "predict": "“Üçüncü kayıt” için 3 birim seçildiğinde bootstrap standart hatası için hangi değeri beklersin?",
        "do": "“Üçüncü kayıt” sürgüsünü ilk konuma (3 birim) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Yeniden örneklem ortalaması sırasıyla okunduğunda sıralı örnek sayısı için tabloda şu değerler görülür: 0 → 1, 1 → 6, 2 → 12, 3 → 8. Hesabın sonucu 0,8165 birim.",
        "explain": "Her konumda üç bağımsız seçim hakkı vardır. Üç çarpan 27 yol verir. Ölçümler 0, 3, 6 iken çekiliş ortalamaları 0 ile 6 arasındadır. Tek çekiş varyansı 6, üç çekişin ortalamasının varyansı 2 olur. Standart hata √2 ≈ 1,414 birimdir."
      },
      {
        "title": "Dağılımın merkezine uzaklık",
        "predict": "Üçüncü kayıt 3 birim yerine 9 birim olduğunda bootstrap standart hatası nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (3 birim) oku. Ardından 9 birim seçerek aynı göstergeyi karşılaştır.",
        "observe": "Bootstrap standart hatası ilk ayarda 0,8165 birim, 9 birim seçildiğinde 2,1602 birim. İki durumda da hesap kuralı aynı.",
        "explain": "Her ortalamayı verdiği yol sayısıyla ağırlıklandır. Dağılımın merkezinden kareli uzaklıkların ağırlıklı ortalamasının karekökü, ortalamanın bootstrap standart hatasıdır. Burada bütün yollar listelendiği için ek bir Monte Carlo sayma hatası bulunmaz."
      },
      {
        "title": "Uzak üçüncü gözlem",
        "predict": "“Üçüncü kayıt” için 15 birim seçildiğinde elde edeceğin bootstrap standart hatası hangi varsayıma bağlı kalır?",
        "do": "“Üçüncü kayıt” sürgüsünde 15 birim seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "15 birim ayarında bootstrap standart hatası 3,7417 birim olarak okunur. Başlangıç ayarındaki gösterge 2,1602 birim idi.",
        "explain": "Bu yöntem gözlenen üç kaydın görgül dağılımını evren yerine kullanır. Listede hiç görülmemiş bir aşırı değeri üretemez. Veri zaman içinde ilişkiliyse üç konumu bağımsız çekmek bağımlılık yapısını bozabilir. Tam sayım bu model seçimini doğrulamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Bootstrap ve başlangıç değeri",
      "body": "“Üçüncü kayıt” için 3 birim seçildiğinde bootstrap standart hatası 0,8165 birim. Her konumda üç bağımsız seçim hakkı vardır. Üç çarpan 27 yol verir."
    },
    {
      "title": "Sıralı çekiliş ve karşılaştırma",
      "body": "Ölçümler 0, 3, 6 iken çekiliş ortalamaları 0 ile 6 arasındadır. Tek çekiş varyansı 6, üç çekişin ortalamasının varyansı 2 olur. Standart hata √2 ≈ 1,414 birimdir."
    },
    {
      "title": "Bootstrap standart hatası ve yorum sınırı",
      "body": "Bu yöntem gözlenen üç kaydın görgül dağılımını evren yerine kullanır. Listede hiç görülmemiş bir aşırı değeri üretemez. Veri zaman içinde ilişkiliyse üç konumu bağımsız çekmek bağımlılık yapısını bozabilir. Tam sayım bu model seçimini doğrulamaz."
    }
  ],
  "worked": {
    "title": "Bootstrap Ortalamalarının Tam Dağılımı · hesabı kur",
    "prompt": "Dağılımın merkezine uzaklık. Üç değerli bir listeyi yerine koyarak üç kez örneklediğinde ortalamalar kaç farklı şekilde oluşabilir? Rastgele benzetmek yerine bütün çekilişleri say.",
    "steps": [
      "Ölçümler 0, 3, 6 iken çekiliş ortalamaları 0 ile 6 arasındadır.",
      "Tek çekiş varyansı 6, üç çekişin ortalamasının varyansı 2 olur.",
      "Standart hata √2 ≈ 1,414 birimdir."
    ],
    "result": "Yerine koyarak n kez çekilen listedeki her sıralı yol bir olasılık taşır; aynı ortalamaya varan yollar birlikte sayılır."
  },
  "misconceptions": [
    {
      "myth": "Bootstrap yalnızca farklı kayıtları seçebilir.",
      "truth": "Her konumda üç bağımsız seçim hakkı vardır. Üç çarpan 27 yol verir. Bir kayıt seçildikten sonra hemen yerine konur. Üç konumda da aynı kayıt gelebilir."
    },
    {
      "myth": "27 çekiliş yolunu saymak daha önce hiç görülmemiş süreleri de kapsar.",
      "truth": "Bu yöntem gözlenen üç kaydın görgül dağılımını evren yerine kullanır. Listede hiç görülmemiş bir aşırı değeri üretemez. Veri zaman içinde ilişkiliyse üç konumu bağımsız çekmek bağımlılık yapısını bozabilir. Tam sayım bu model seçimini doğrulamaz."
    }
  ],
  "glossary": [
    {
      "term": "Bootstrap",
      "definition": "Gözlenen kayıtlardan yerine koyarak yeni örnekler oluşturma yöntemi."
    },
    {
      "term": "Sıralı çekiliş",
      "definition": "Seçimlerin sırasının ayrı bir yol olarak sayıldığı sonuç."
    },
    {
      "term": "Bootstrap standart hatası",
      "definition": "Yeniden örneklem istatistiğinin dağılımındaki standart sapma."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Liste büyüdüğünde bütün sıralı yolları saymak güçleşir. Rastgele yeniden örneklemede çekiliş sayısını iki kez artırıp tahminin kararlılığını karşılaştırabilirsin. Çok sayıda yol denemek, ilk örneğin evrenin bazı bölgelerini hiç içermemesi sorununu gidermez."
    ],
    "topics": [
      "Bootstrap",
      "Sıralı çekiliş",
      "Bootstrap standart hatası"
    ]
  },
  "quiz": [
    {
      "question": "Üç kayıt ve üç çekilişte toplam kaç sıralı örnek bulunur?",
      "options": [
        "27",
        "9 yol",
        "6 yol"
      ],
      "answer": 0,
      "explanation": "Her konumda üç bağımsız seçim hakkı vardır. Üç çarpan 27 yol verir."
    },
    {
      "question": "Üç çekilişte aynı kaydın üç kez seçilmesi mümkün mü?",
      "options": [
        "Yalnız kayıt sıfırsa",
        "Evet, yerine konur",
        "Hayır, kayıt çıkarılır"
      ],
      "answer": 1,
      "explanation": "Bir kayıt seçildikten sonra hemen yerine konur. Üç konumda da aynı kayıt gelebilir."
    },
    {
      "question": "Tam sayım hangi hata kaynağını ortadan kaldırır?",
      "options": [
        "Örneklemin temsil sorununu",
        "Ölçme hatasını",
        "Sonlu benzetim tekrarının dalgalanmasını"
      ],
      "answer": 2,
      "explanation": "Bütün yolları saymak benzetim rastlantısını kaldırır ancak elindeki listenin eksik temsilini gidermez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Bootstrap ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Sıralı çekiliş yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/boot.html",
      "title": "R · Bootstrap resampling",
      "note": "Yeniden örnekleme ile istatistik dağılımı üretme işlemini tanımlar."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ecdf.html",
      "title": "R · Empirical Cumulative Distribution Function",
      "note": "Görgül dağılımın basamaklarını ve eşit değerlerin sayımını açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
