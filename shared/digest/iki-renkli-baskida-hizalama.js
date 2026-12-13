window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-renkli-baskida-hizalama"] = {
  "slug": "iki-renkli-baskida-hizalama",
  "predict": "Üçgenin iki yanındaki kırmızı artılar mavi eşlerinden aynı yönde mi ayrılacak?",
  "transfer": {
    "prompt": "Bir afişte mavi katmanın sol köşesi yerinde, sağ köşesi 2 milimetre yukarıda. Bütün katmanı 2 milimetre aşağı kaydırmak işe yarar mı?",
    "answer": "Sağ köşe düzelirken soldaki işaret aşağı kaçar. Öteleme her noktayı aynı miktarda taşır. İki uçtaki kayma farklı olduğundan katmanın dönmüş ya da kâğıdın biçim değiştirmiş olabileceğini de araştırırsın."
  },
  "title": "İki renkli baskıda hizalama",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki ayrı renkle aynı üçgen basılacak. Bir baskının renkli kenarındaki çift çizginin desenden mi yoksa hizalama hatasından mı geldiğini nasıl sınarsın?",
  "hook": "Bir afişte üçgenin kenarı biri kırmızı, biri mavi iki çizgiye ayrılıyor. Tasarımcı bunu özellikle yapmış olabilir. İki renk kalıbının gerçekten kayıp kaymadığını anlamak için desenin dışında hangi izlere bakarsın?",
  "bigIdea": "Matbaacının her iki kalıba koyduğu artılar, renkleri üst üste getirmeye yarayan kayıt işaretleridir. Bir artıdaki kayma tek başına kalıbın nasıl hareket ettiğini söylemez. İki ayrı noktada eşit ve aynı yönlü kaymalar görmen öteleme açıklamasını destekler.",
  "story": [
    "İki ayrı renkle aynı üçgen basılacak. Usta kâğıdın boş kenarına iki küçük artı işareti koyuyor. Deseni beğenip beğenmediğini bir an ertele. Önce soldaki ve sağdaki işaretlere, ardından renkli üçgenin kenarlarına bak. Aynı kaymayı üç yerde de bulabiliyor musun?",
    "“Mavi ve kırmızı katmanların iki artısı aynı merkezde. Üçgen kenarları çakışıyor.” “Kırmızı artılar ve kırmızı üçgen mavilere göre 7 birim sağda.” Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar. Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
  ],
  "core": [
    {
      "heading": "Kayıt işareti",
      "body": "Birden çok baskı katmanının konumunu eşleştirmek için eklenen referans izi. Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor. Kayıt işaretlerinin iki uçta da üst üste gelmesi, bu çizimde iki geçişin aynı yere oturduğunu destekler."
    },
    {
      "heading": "Renk ayrımı",
      "body": "Bir görüntüde ayrı baskı geçişlerinde uygulanacak renklerin hazırlanması. Soldaki ve sağdaki işarette kırmızı iz aynı yönde ve aynı uzaklıkta ayrılıyor. Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar."
    },
    {
      "heading": "Öteleme",
      "body": "Bir şeklin her noktasını aynı yönde ve aynı uzaklıkta taşıma. Kaymanın ters yönünde ve aynı büyüklükte bir düzeltme tasarla. Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Çakışan işaretler · ilk okuma",
        "predict": "Bir baskının renkli kenarındaki çift çizginin desenden mi yoksa hizalama hatasından mı geldiğini nasıl sınarsın?",
        "do": "“Çakışan işaretler” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor.",
        "explain": "Kayıt işaretlerinin iki uçta da üst üste gelmesi, bu çizimde iki geçişin aynı yere oturduğunu destekler."
      },
      {
        "title": "Sağa kayan katman · karşılaştırma",
        "predict": "“Sağa kayan katman” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor.",
        "do": "“Sağa kayan katman” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Soldaki ve sağdaki işarette kırmızı iz aynı yönde ve aynı uzaklıkta ayrılıyor.",
        "explain": "Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar."
      },
      {
        "title": "Öteleme · sınır",
        "predict": "İki renk arasında yalnızca soldaki işaret kaymış olsaydı aynı açıklama geçer miydi?",
        "do": "Gerçek çizimde iki kayıt artısının ayrılma yönüne ayrı ayrı bak. Sonra birinin sabit kalması varsayımını dene.",
        "observe": "Bu örnekte yerleri farklı iki işaret aynı 7 birim kaymayı taşır. Yalnız birindeki kayma bütün katmanın ötelenmesiyle uyuşmaz.",
        "explain": "Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Çakışan işaretler",
      "body": "Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor. Kayıt işaretlerinin iki uçta da üst üste gelmesi, bu çizimde iki geçişin aynı yere oturduğunu destekler."
    },
    {
      "title": "Sağa kayan katman",
      "body": "Soldaki ve sağdaki işarette kırmızı iz aynı yönde ve aynı uzaklıkta ayrılıyor. Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte kayıt işareti",
    "prompt": "Bir baskıda sol ve sağ kayıt artılarının ikincil rengi 3 mm aşağıda. Katmanı nereye öteleyerek hizalarsın?",
    "steps": [
      "İki kayıt noktasının da aynı yönde kaydığını karşılaştır.",
      "Kaymanın ters yönünde ve aynı büyüklükte bir düzeltme tasarla."
    ],
    "result": "İkinci katmanı 3 mm yukarı almak iki kayıt noktasını da hizalar."
  },
  "misconceptions": [
    {
      "myth": "Bir köşedeki çift çizgi her zaman kâğıdın döndüğünü kanıtlar.",
      "truth": "Kayıt işaretlerinin iki uçta da üst üste gelmesi, bu çizimde iki geçişin aynı yere oturduğunu destekler. İkinci katmanı 3 mm yukarı almak iki kayıt noktasını da hizalar."
    },
    {
      "myth": "İşaretler hizalanınca baskıdaki bütün renkler aynı renge dönüşür.",
      "truth": "Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar. Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Kayıt işareti",
      "definition": "Birden çok baskı katmanının konumunu eşleştirmek için eklenen referans izi."
    },
    {
      "term": "Renk ayrımı",
      "definition": "Bir görüntüde ayrı baskı geçişlerinde uygulanacak renklerin hazırlanması."
    },
    {
      "term": "Öteleme",
      "definition": "Bir şeklin her noktasını aynı yönde ve aynı uzaklıkta taşıma."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Kayıt işareti",
      "Renk ayrımı",
      "Öteleme"
    ],
    "body": [
      "“İki renkli baskıda hizalama” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir baskıda sol ve sağ kayıt artılarının ikincil rengi 3 mm aşağıda. Katmanı nereye öteleyerek hizalarsın? Kaymanın ters yönünde ve aynı büyüklükte bir düzeltme tasarla. Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir."
    ]
  },
  "quiz": [
    {
      "question": "“Çakışan işaretler” ile “Sağa kayan katman” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Bir köşedeki çift çizgi her zaman kâğıdın döndüğünü kanıtlar",
        "Soldaki ve sağdaki işarette kırmızı iz aynı yönde ve aynı uzaklıkta ayrılıyor.",
        "İşaretler hizalanınca baskıdaki bütün renkler aynı renge dönüşür"
      ],
      "answer": 1,
      "explanation": "Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar."
    },
    {
      "question": "Birden çok baskı katmanının konumunu eşleştirmek için eklenen referans izi Bu tanım hangi terime ait?",
      "options": [
        "Renk ayrımı",
        "Öteleme",
        "Kayıt işareti"
      ],
      "answer": 2,
      "explanation": "Kayıt işareti bu örnekte şöyle izlenebilir: Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor."
    },
    {
      "question": "Bir baskıda sol ve sağ kayıt artılarının ikincil rengi 3 mm aşağıda. Katmanı nereye öteleyerek hizalarsın?",
      "options": [
        "İkinci katmanı 3 mm yukarı almak iki kayıt noktasını da hizalar.",
        "İşaretler hizalanınca baskıdaki bütün renkler aynı renge dönüşür.",
        "Bir köşedeki çift çizgi her zaman kâğıdın döndüğünü kanıtlar."
      ],
      "answer": 0,
      "explanation": "İki kayıt noktasının da aynı yönde kaydığını karşılaştır. Kaymanın ters yönünde ve aynı büyüklükte bir düzeltme tasarla."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "MoMA · Ağaç baskı",
      "url": "https://www.moma.org/collection/terms/woodcut",
      "note": "Ağaç kalıptan baskı tekniğini ve koleksiyondaki baskı örneklerini incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026"
};
