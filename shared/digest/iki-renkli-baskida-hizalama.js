window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-renkli-baskida-hizalama"] = {
  "slug": "iki-renkli-baskida-hizalama",
  "predict": "Üçgenin iki yanındaki kırmızı artılar mavi eşlerinden aynı yönde mi ayrılacak?",
  "transfer": {
    "prompt": "Sol uçta +3, sağ uçta +3 mm fark gördün. İkisini de nasıl düzeltirsin? Başka neyi kontrol edersin?",
    "answer": "Kırmızı izi 3 mm yukarı alırım. Sonra ortadaki desenin kenarını da karşılaştırırım. İki uçtaki uyum tek başına bütün yüzeyin doğru basıldığını göstermez."
  },
  "title": "İki renkli baskıda hizalama",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir köşesi doğru basılmış bir afiş neden çift görünür? Kalıbı eğik konuma getir. Düşey düzeltmeyi değiştirip iki uçta kalan farkları oku.",
  "hook": "Bir köşesi doğru basılmış bir afiş neden çift görünür? Afişin solunda iki rengin çizgileri tam örtüşüyor. Sağ kenarda ise aralarına ince bir kâğıt şeridi sığacak kadar yer açılmış. Bütün kalıbı aşağı almak işe yarar mı?",
  "bigIdea": "Ötelemede iki işaret aynı yönde eşit yol alır. İki uçtaki farklar eşit değilse tek bir kaydırma ikisini aynı anda düzeltemez.",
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
    },
    {
      "heading": "İki cetvelin farkı",
      "body": "Kırmızı izi aşağı taşıdığında solda ölçtüğün uzaklığa da sağda ölçtüğün uzaklığa da aynı sayı eklenir. İki ölçümün farkı sabit kalır. Bu farkı takip etmek, baskıdaki eğikliği ayırmaya yardım eder.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni bir örnekte kayıt işareti</strong>",
        "Bir baskıda sol ve sağ kayıt artılarının ikincil rengi 3 mm aşağıda. Katmanı nereye öteleyerek hizalarsın?",
        "İki kayıt noktasının da aynı yönde kaydığını karşılaştır.",
        "Kaymanın ters yönünde ve aynı büyüklükte bir düzeltme tasarla.",
        "İkinci katmanı 3 mm yukarı almak iki kayıt noktasını da hizalar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-kayit-isareti\">İki artıyı çakıştır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki artıyı çakıştır",
        "id": "deney-iki-kayit-isareti",
        "predict": "Sol işaret tam oturunca sağdaki farkı da aynı kaydırmayla giderebilir misin?",
        "do": "Kalıbı eğik konuma getir. Düşey düzeltmeyi değiştirip iki uçta kalan farkları oku.",
        "observe": "Düzeltme sıfırken sol artı oturur ama sağda 8 mm açıklık kalır.",
        "explain": "Şema yalnız düşey farkları büyüterek gösterir. İki ayrık işaret eğikliği fark ettirir. Kâğıdın kendisinin esneyip esnemediğini anlamak için başka işaretler gerekir."
      },
      {
        "title": "Çakışan işaretler",
        "predict": "Bir baskının renkli kenarındaki çift çizginin desenden mi yoksa hizalama hatasından mı geldiğini nasıl sınarsın?",
        "do": "“Çakışan işaretler” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor.",
        "explain": "Kayıt işaretlerinin iki uçta da üst üste gelmesi, bu çizimde iki geçişin aynı yere oturduğunu destekler.",
        "id": "deney-cakisan-isaretler-ilk-okuma"
      },
      {
        "title": "Sağa kayan katman",
        "predict": "“Sağa kayan katman” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Her iki kayıt noktasında da çift bir artı yerine tek merkez görülüyor.",
        "do": "“Sağa kayan katman” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Soldaki ve sağdaki işarette kırmızı iz aynı yönde ve aynı uzaklıkta ayrılıyor.",
        "explain": "Desenin kenarı da işaretlerle birlikte kaydığından tek bir yatay öteleme bu örnekteki üç gözlemi birden açıklar.",
        "id": "deney-saga-kayan-katman-karsilastirma"
      },
      {
        "title": "Öteleme",
        "predict": "İki renk arasında yalnızca soldaki işaret kaymış olsaydı aynı açıklama geçer miydi?",
        "do": "Gerçek çizimde iki kayıt artısının ayrılma yönüne ayrı ayrı bak. Sonra birinin sabit kalması varsayımını dene.",
        "observe": "Bu örnekte yerleri farklı iki işaret aynı 7 birim kaymayı taşır. Yalnız birindeki kayma bütün katmanın ötelenmesiyle uyuşmaz.",
        "explain": "Gerçek bir baskıda kâğıt uzayabilir veya dönebilir. İki işaret aynı ölçüde yatay kaymıyorsa tek ötelemenin yeterli olup olmadığını üçüncü bir işaretle sınamak gerekir.",
        "id": "deney-oteleme-sinir"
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
    "title": "İlk işaret yerine gelince",
    "prompt": "Kırmızı işaret solda maviden 2 mm yukarıda, sağda 6 mm aşağıda. Sol tarafı düzeltince sağda ne olur?",
    "steps": [
      "Aşağı yönü artı seç. İlk farklar −2 ve +6 mm.",
      "Kalıbı 2 mm aşağıya al. Solda fark sıfırlanır.",
      "Sağda kalan uzaklık 6 + 2 = 8 mm."
    ],
    "result": "İşaretler arasındaki 8 mm fark değişmedi. Kalıbın açısını da denetlemelisin."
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
      "question": "Kalıp 2 mm yukarı giderken hangi değer değişmez?",
      "options": [
        "Sol artının yüksekliği",
        "İki düşey sapmanın farkı",
        "Sağ artının yüksekliği"
      ],
      "answer": 1,
      "explanation": "İki ölçümden de aynı sayıyı çıkarmak aralarındaki farkı korur."
    },
    {
      "question": "Birden çok baskı katmanının konumunu eşleştirmek için eklenen referans izi. Bu tanım hangi terime ait?",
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir köşesi doğru basılmış bir afiş neden çift görünür?",
    "intro": "Afişin solunda iki rengin çizgileri tam örtüşüyor. Sağ kenarda ise aralarına ince bir kâğıt şeridi sığacak kadar yer açılmış. Bütün kalıbı aşağı almak işe yarar mı?",
    "lens": "Kırmızı üçgenin ucunu iki artıyla birlikte izle. Mavi artıyla kırmızı artı arasında kalan açıklıkları karşılaştır.",
    "practice": "İki kenarı birlikte denetle",
    "takeaway": "Ötelemede iki işaret aynı yönde eşit yol alır. İki uçtaki farklar eşit değilse tek bir kaydırma ikisini aynı anda düzeltemez."
  },
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Mavi kenar yalnız üçgenin tepesinde mi açığa çıktı?",
      "description": "İki yandaki kırmızı işaret de sağa ilerledi. Mavinin açıkta kalması bütün desende izlenebiliyor."
    },
    "Kılavuzları göster": {
      "at": 500,
      "question": "İki kayıt aralığını ortada durdurduğunda kaç birim okuyorsun?",
      "description": "İki uç da yedi birimlik yolun yarısında. Her iki artıda 3,5 birim sağa kayma görülüyor."
    }
  }
};
