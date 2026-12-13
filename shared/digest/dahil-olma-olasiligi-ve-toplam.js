window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dahil-olma-olasiligi-ve-toplam"] = {
  "slug": "dahil-olma-olasiligi-ve-toplam",
  "title": "Dahil Olma Olasılığıyla Toplam",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Her kütüphane rafının sayılma şansı aynı değilse görülen rafların kitap sayılarını toplayarak koleksiyonu nasıl tahmin edersin?",
  "hook": "Üç kütüphane rafı sayım için seçildi. Raflarda 4, 6 ve 8 kitap var. Son rafın seçilme şansı ötekilerin yarısıysa bu sekiz kitap, kütüphanedeki toplam kitap sayısını tahmin ederken ne kadar ağırlık taşımalı?",
  "predict": "Üçüncü kartın değeri toplam tahminine kaç birim olarak yansıyacak?",
  "transfer": {
    "prompt": "Bir sayımda iki dükkânın her birinde 12 bisiklet görüldü. İlkinin örnekleme girme olasılığı yarım, ikincininki dörtte bir. Tahmin edilen toplama hangisi daha çok katkı yapar?",
    "answer": "İlk dükkânın ağırlığı 2, ikincininki 4 olur. Katkıları sırasıyla 24 ve 48 bisiklettir. İkinci dükkân daha seyrek örneğe girdiği için seçildiğinde aynı gözlem toplam tahmininde iki kat ağırlık taşır."
  },
  "bigIdea": "Seyrek seçilen birimlerin katkısı ters dahil olma olasılığıyla büyür; tasarıma göre beklenen toplam gerçek toplamı verir.",
  "story": [
    "Seçilmiş üç rafta 4, 6 ve 8 kitap sayılmıştır. İlk iki rafın örnekleme dahil olma olasılığı 0,5’tir. Üçüncü raf için tasarımın verdiği olasılığı değiştirebilirsin. Karşılaştırma aynı gözlenen yanıtların farklı tasarım bilgisiyle ne anlama geldiğini gösterir.",
    "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir."
  ],
  "core": [
    {
      "heading": "Dahil olma olasılığı",
      "body": "Her gözlenen kitap sayısını o rafın dahil olma olasılığına böl. Bu katkıların toplamı Horvitz–Thompson toplam tahminidir. Bir rafın katkısı seçilmediğinde sıfır, seçildiğinde y/π olduğundan seçime göre beklenen katkı π × y/π = y eder."
    },
    {
      "heading": "Tasarım ağırlığı",
      "body": "Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır. Koleksiyon toplamı için tahmin 52 kitaptır. Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir."
    },
    {
      "heading": "Toplam tahmini",
      "body": "Kesin seçilen birimi birle çarparsın. Sekiz kitap sekiz kitaplık katkıdır. Örnekleme hiç giremeyen birim için ters olasılık ağırlığı tanımlanamaz. Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Her kütüphane rafının sayılma şansı aynı değilse görülen rafların kitap sayılarını toplayarak koleksiyonu nasıl tahmin edersin?",
    "experiments": [
      {
        "title": "Nadir seçilen raf",
        "predict": "“Üçüncü kaydın dahil olma olasılığı” için 0,1 seçildiğinde tahmin edilen toplam için hangi değeri beklersin?",
        "do": "“Üçüncü kaydın dahil olma olasılığı” sürgüsünü ilk konuma (0,1) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Seçilen kayıt sırasıyla okunduğunda ağırlıklı katkı (kitap) için tabloda şu değerler görülür: Kayıt 1 → 8 kitap, Kayıt 2 → 12 kitap, Kayıt 3 → 80 kitap. Hesabın sonucu 100 kitap.",
        "explain": "Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir. Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır. Koleksiyon toplamı için tahmin 52 kitaptır."
      },
      {
        "title": "Ters ağırlığın azalması",
        "predict": "Üçüncü kaydın dahil olma olasılığı 0,1 yerine 0,4 olduğunda tahmin edilen toplam nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,1) oku. Ardından 0,4 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Tahmin edilen toplam ilk ayarda 100 kitap, 0,4 seçildiğinde 40 kitap. İki durumda da hesap kuralı aynı.",
        "explain": "Her gözlenen kitap sayısını o rafın dahil olma olasılığına böl. Bu katkıların toplamı Horvitz–Thompson toplam tahminidir. Bir rafın katkısı seçilmediğinde sıfır, seçildiğinde y/π olduğundan seçime göre beklenen katkı π × y/π = y eder."
      },
      {
        "title": "Kesin seçilen raf",
        "predict": "“Üçüncü kaydın dahil olma olasılığı” için 1 seçildiğinde elde edeceğin tahmin edilen toplam hangi varsayıma bağlı kalır?",
        "do": "“Üçüncü kaydın dahil olma olasılığı” sürgüsünde 1 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1 ayarında tahmin edilen toplam 28 kitap olarak okunur. Başlangıç ayarındaki gösterge 40 kitap idi.",
        "explain": "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Dahil olma olasılığı ve başlangıç değeri",
      "body": "“Üçüncü kaydın dahil olma olasılığı” için 0,1 seçildiğinde tahmin edilen toplam 100 kitap. Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir."
    },
    {
      "title": "Tasarım ağırlığı ve karşılaştırma",
      "body": "Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır. Koleksiyon toplamı için tahmin 52 kitaptır."
    },
    {
      "title": "Toplam tahmini ve yorum sınırı",
      "body": "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir."
    }
  ],
  "worked": {
    "title": "Dahil Olma Olasılığıyla Toplam · hesabı kur",
    "prompt": "Ters ağırlığın azalması. Her kütüphane rafının sayılma şansı aynı değilse görülen rafların kitap sayılarını toplayarak koleksiyonu nasıl tahmin edersin?",
    "steps": [
      "Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır.",
      "Koleksiyon toplamı için tahmin 52 kitaptır."
    ],
    "result": "Seyrek seçilen birimlerin katkısı ters dahil olma olasılığıyla büyür; tasarıma göre beklenen toplam gerçek toplamı verir."
  },
  "misconceptions": [
    {
      "myth": "Az seçilen rafın katkısı daha küçük tutulmalıdır.",
      "truth": "Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir. Kesin seçilen birimi birle çarparsın. Sekiz kitap sekiz kitaplık katkıdır."
    },
    {
      "myth": "Tek bir örnekten gerçek toplamı tam olarak bildiğimizi söyleyebiliriz.",
      "truth": "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Dahil olma olasılığı",
      "definition": "Bir birimin tamamlanan örneklemde en az bir kez yer alma olasılığı."
    },
    {
      "term": "Tasarım ağırlığı",
      "definition": "Dahil olma olasılığının çarpmaya göre tersi."
    },
    {
      "term": "Toplam tahmini",
      "definition": "Seçilen birimlerin ağırlıklı katkılarının toplamı."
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
      "Bir rafın seçilme olasılığı çok küçükse seçildiği örneklerde katkısı çok büyür. Yansızlığın tek bir çekilişte güvenilir büyüklük garantisi vermediğini buradan görebilirsin. Birlikte dahil olma olasılıkları varyans hesabına ayrı bilgi taşır."
    ],
    "topics": [
      "Dahil olma olasılığı",
      "Tasarım ağırlığı",
      "Toplam tahmini"
    ]
  },
  "quiz": [
    {
      "question": "Üçüncü rafın olasılığı yarıya inerse onun katkısı ne olur?",
      "options": [
        "Sabit kalır",
        "İki katına çıkar",
        "Yarıya iner"
      ],
      "answer": 1,
      "explanation": "Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir."
    },
    {
      "question": "Üçüncü raf kesin seçiliyorsa sekiz kitabın katkısı nedir?",
      "options": [
        "Dört kitap",
        "Sıfır kitap",
        "Sekiz kitap"
      ],
      "answer": 2,
      "explanation": "Kesin seçilen birimi birle çarparsın. Sekiz kitap sekiz kitaplık katkıdır."
    },
    {
      "question": "Olasılığı sıfır olan rafta hangi güçlük doğar?",
      "options": [
        "Kitapları bu tasarımla temsil edilemez",
        "Katkısı sonsuz hassastır",
        "Kesinlikle boş raftır"
      ],
      "answer": 0,
      "explanation": "Örnekleme hiç giremeyen birim için ters olasılık ağırlığı tanımlanamaz."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Dahil olma olasılığı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Tasarım ağırlığı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson03",
      "title": "Penn State · Unequal probability sampling",
      "note": "Dahil olma olasılığını kullanan Horvitz–Thompson toplamını türetir."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson01",
      "title": "Penn State · Estimating population mean and total",
      "note": "Sonlu bir evrenden seçim ve ortalamanın örnekleme varyansını ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
