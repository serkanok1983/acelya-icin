window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dahil-olma-olasiligi-ve-toplam"] = {
  "slug": "dahil-olma-olasiligi-ve-toplam",
  "title": "Dahil Olma Olasılığıyla Toplam",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Altı kitap sayıp toplam hesabına neden yirmi dört yazarsın? Altı kitap için olasılığı 1/4 yap. Sonra sekiz kitap için 1/3’ü seç.",
  "hook": "Altı kitap sayıp toplam hesabına neden yirmi dört yazarsın? Kütüphanedeki çocuk raflarına her sayımda, depodaki raflara dört sayımda ortalama bir kez uğruyorsun. İki yerde de altı kitap buldun. Depoda seyrek gördüğün rafın payını nasıl korursun?",
  "predict": "Üçüncü kartın değeri toplam tahminine kaç birim olarak yansıyacak?",
  "transfer": {
    "prompt": "Kapalı bir odanın seçilme olasılığı sıfırsa odadaki kitapları bu yöntemle hesaba katabilir misin?",
    "answer": "Hayır. Sıfıra bölemem ve o odadan hiç kayıt gelmez. Ya seçim planını değiştirir ya da toplamın hangi odaları kapsadığını daraltırım."
  },
  "bigIdea": "Her seçilen rafın kitap sayısını örneğe girme olasılığına böl. Bu katkıların toplamı, her rafın seçilme şansı pozitifse tekrarlanan seçimlerde ortalama olarak gerçek toplamı verir.",
  "story": [
    "Seçilmiş üç rafta 4, 6 ve 8 kitap sayılmıştır. İlk iki rafın örnekleme dahil olma olasılığı 0,5’tir. Üçüncü raf için tasarımın verdiği olasılığı değiştirebilirsin. Karşılaştırma aynı gözlenen yanıtların farklı tasarım bilgisiyle ne anlama geldiğini gösterir.",
    "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir.",
    "Gezici kütüphanenin listesinde bir köyün adı iki kez yazılıydı. Görevli ikinci satırı silmeden önce çekilişin nasıl yapıldığını sordu. Bir satır seçiliyorsa iki kez yazılan köyün şansı da ikiye katlanmıştı. Önce kura düzenini bilmek, sonra defterdeki sayıları toplamak gerekiyordu."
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
    },
    {
      "heading": "Bir kez görünmenin karşılığı",
      "body": "Her sayımda seçilme şansı dörtte bir olan altı kitaplık bir raf düşün. Seçilirse katkısı 24, seçilmezse sıfırdır. Bu iki olasılığın ağırlıklı ortalaması 24 × 1/4 + 0 × 3/4 = 6 eder. Dört sayımın herhangi birinde bu rafı mutlaka göreceğini söyleyemezsin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dahil Olma Olasılığıyla Toplam · hesabı kur</strong>",
        "Ters ağırlığın azalması. Her kütüphane rafının sayılma şansı aynı değilse görülen rafların kitap sayılarını toplayarak koleksiyonu nasıl tahmin edersin?",
        "Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır.",
        "Koleksiyon toplamı için tahmin 52 kitaptır.",
        "Seyrek seçilen birimlerin katkısı ters dahil olma olasılığıyla büyür; tasarıma göre beklenen toplam gerçek toplamı verir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#raf-agirligi\">Bir rafın ağırlığını değiştir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bir rafın ağırlığını değiştir",
        "id": "deney-raf-agirligi",
        "predict": "Altı kitaplık bir raf toplam tahminine hangi koşulda sekiz kitaplık raf kadar katkı yapabilir?",
        "do": "Altı kitap için olasılığı 1/4 yap. Sonra sekiz kitap için 1/3’ü seç.",
        "observe": "İki ayarda da toplam 24 kitap görünür. Sıra sayıları farklıdır.",
        "explain": "Yeşil sırada gerçekten sayılan kitaplar var. Sarı sıralar ağırlığın hesaba eklediği payı gösterir."
      },
      {
        "title": "Nadir seçilen raf",
        "predict": "“Üçüncü kaydın dahil olma olasılığı” için 0,1 seçildiğinde tahmin edilen toplam için hangi değeri beklersin?",
        "do": "“Üçüncü kaydın dahil olma olasılığı” sürgüsünü ilk konuma (0,1) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Seçilen kayıt sırasıyla okunduğunda ağırlıklı katkı (kitap) için tabloda şu değerler görülür: Kayıt 1 → 8 kitap, Kayıt 2 → 12 kitap, Kayıt 3 → 80 kitap. Hesabın sonucu 100 kitap.",
        "explain": "Olasılık paydada yer alır. Payda yarıya inince aynı sekiz kitap iki kat katkı verir. Üçüncü rafın olasılığı 0,25 iken katkılar 4/0,5 = 8, 6/0,5 = 12 ve 8/0,25 = 32 kitaptır. Koleksiyon toplamı için tahmin 52 kitaptır.",
        "id": "deney-nadir-secilen-raf"
      },
      {
        "title": "Ters ağırlığın azalması",
        "predict": "Üçüncü kaydın dahil olma olasılığı 0,1 yerine 0,4 olduğunda tahmin edilen toplam nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,1) oku. Ardından 0,4 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Tahmin edilen toplam ilk ayarda 100 kitap, 0,4 seçildiğinde 40 kitap. İki durumda da hesap kuralı aynı.",
        "explain": "Her gözlenen kitap sayısını o rafın dahil olma olasılığına böl. Bu katkıların toplamı Horvitz–Thompson toplam tahminidir. Bir rafın katkısı seçilmediğinde sıfır, seçildiğinde y/π olduğundan seçime göre beklenen katkı π × y/π = y eder.",
        "id": "deney-ters-agirligin-azalmasi"
      },
      {
        "title": "Kesin seçilen raf",
        "predict": "“Üçüncü kaydın dahil olma olasılığı” için 1 seçildiğinde elde edeceğin tahmin edilen toplam hangi varsayıma bağlı kalır?",
        "do": "“Üçüncü kaydın dahil olma olasılığı” sürgüsünde 1 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1 ayarında tahmin edilen toplam 28 kitap olarak okunur. Başlangıç ayarındaki gösterge 40 kitap idi.",
        "explain": "Her rafta pozitif ve bilinen bir dahil olma olasılığı olmalı. Tek bir çekilişte sonuç gerçek toplama eşit olmak zorunda değildir. Bu örnek yalnız toplamı hesaplıyor. Tahminin varyansı için genellikle iki rafın birlikte örneğe girme olasılıkları da gerekir.",
        "id": "deney-kesin-secilen-raf"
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
    "title": "Eşit katkı veren iki raf",
    "prompt": "Bir rafta altı, diğerinde sekiz kitap var. İkisinin katkısı da 24 olabilir mi?",
    "steps": [
      "Altı kitabı 24’e çıkarmak için dört katını al.",
      "Bu rafın seçilme olasılığı 1/4 olmalı.",
      "Sekiz kitabı üçle çarp. Bu kez olasılık 1/3 olur."
    ],
    "result": "İki raf birlikte seçildiyse toplam tahminine 24 + 24 = 48 kitap eklenir."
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
      "question": "Bir rafın seçim şansı 1/5 ise o raf seçildiğinde hangi ağırlık kullanılır?",
      "options": [
        "Beşte bir",
        "Beş",
        "Dört"
      ],
      "answer": 1,
      "explanation": "Olasılığın tersi 5’tir. Her kitabın tahmindeki katkısı beş birim olur."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Altı kitap sayıp toplam hesabına neden yirmi dört yazarsın?",
    "intro": "Kütüphanedeki çocuk raflarına her sayımda, depodaki raflara dört sayımda ortalama bir kez uğruyorsun. İki yerde de altı kitap buldun. Depoda seyrek gördüğün rafın payını nasıl korursun?",
    "lens": "Üçüncü kartın arkasındaki katmanları say. Kitap sayısı aynı kaldığında alt şeridin hangi parçası değişiyor?",
    "practice": "Bir kaydı kaç kez sayarsın?",
    "takeaway": "Her seçilen rafın kitap sayısını örneğe girme olasılığına böl. Bu katkıların toplamı, her rafın seçilme şansı pozitifse tekrarlanan seçimlerde ortalama olarak gerçek toplamı verir."
  },
  "moments": {
    "1/4": {
      "at": 950,
      "question": "Üçüncü rafta sekiz kitap varken katkısı neden 32 oldu?",
      "description": "Dört katman seçilme olasılığının tersini gösterir. Üç raf tahmine 8, 12 ve 32 kitap ekliyor."
    },
    "1/2": {
      "at": 950,
      "question": "Her rafın ağırlığı iki olunca bütün kitapları nasıl tek işlemle tartarsın?",
      "description": "Gözlenen toplam 18 kitap. Bütün ağırlıklar iki olduğundan 18’i ikiyle çarpmak yeterli."
    }
  }
};
