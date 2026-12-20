window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cokyuzlu-euler-bagintisi"] = {
  "slug": "cokyuzlu-euler-bagintisi",
  "title": "Prizmalarda Euler Bağıntısı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kutunun yüzlerine çizgi ekleyip yine aynı sayıyı bulabilir misin? Dört kenarlı tabanı seç. Köşegenleri ekleyip yüz ve ayrıt sayılarını ayrı izle.",
  "hook": "Bir kutunun yüzlerine çizgi ekleyip yine aynı sayıyı bulabilir misin? Önünde bir karton kutu var. Köşelerine raptiye takıp ayrıtlarını renkli bantla kapladın. Şimdi bir yüzün çaprazına da bant çek ve bu çizgiyi iki üçgenin ortak ayrıtı say. Kaç raptiye daha gerekir?",
  "predict": "Köşe sayısından ayrıt sayısını çıkarıp yüz sayısını ekleyince ne kalır?",
  "transfer": {
    "prompt": "Bir kare yüzün ortasına yeni bir nokta koyup dört köşeye bağlarsan sayım değişir mi?",
    "answer": "Bir köşe, dört ayrıt ve eskisine göre üç ek yüz gelir. Değişim 1 − 4 + 3 = 0 olduğundan toplam korunur."
  },
  "bigIdea": "Kapalı ve deliksiz bir prizma yüzeyinde köşe sayısından ayrıt sayısını çıkarıp yüz sayısını eklersen 2 bulursun. Bir yüzü köşegenle bölmek bir ayrıt ve bir yüz ekler.",
  "story": [
    "Kâğıttan bir prizmanın iki eş tabanı ve bu tabanları bağlayan yan yüzleri var. Taban çokgeninin kenar sayısını değiştirince modele yeni köşeler, kenarlar ve yüzler ekleniyor. Üç sayıyı ayrı renklerle işaretleyip sayımın hangi birleşimi koruduğunu bul.",
    "Bu sayım deliksiz, kapalı prizma yüzeyi içindir. Bir tabanı sökerek açık bir kutu elde edersen yüzler ve yüzeyin topolojisi değişir. Euler bağıntısındaki ikiyi, her çizgi ve yüz koleksiyonunda bulunacak evrensel bir sayı olarak kullanma.",
    "Bir kutunun açınımını keserken aynı ayrıtın iki ayrı kâğıt kenarı olarak göründüğünü fark ettim. Açık şablonda saydığım kenarları kutu kapandıktan sonra bir kez daha işaretledim. Yapıştırdığım iki kenarın üst üste gelmesi, yüzleri tek tek sayarken niçin yanıldığımı gösterdi."
  ],
  "core": [
    {
      "heading": "Prizma",
      "body": "İki eş ve paralel çokgen tabanı karşılıklı köşelerinden birleştiren çokyüzlü. Taban n kenarlıysa iki tabanda toplam 2n köşe ve 2n kenar vardır. Karşılıklı köşeleri bağlayan n kenar daha eklenir. Yan yüzlerin sayısı n, tabanların sayısı ikidir. Böylece V − E + F = 2n − 3n + n + 2 olur."
    },
    {
      "heading": "Köşe",
      "body": "Çokyüzlü kenarlarının buluştuğu uç nokta. Tabanlarda beşer köşe bulunduğu için V = 10 olur. İki beşgen çevresi on kenar getirir. Beş yan bağlantıyı eklediğinde E = 15 olur. Beş yan yüz ve iki taban F = 7 verir."
    },
    {
      "heading": "Kenar",
      "body": "İki komşu yüzün ortak sınır parçası. İki çevre yirmi kenar içerir. On yan bağlantıyla toplam otuz kenara ulaşılır. Bu sayım deliksiz, kapalı prizma yüzeyi içindir. Bir tabanı sökerek açık bir kutu elde edersen yüzler ve yüzeyin topolojisi değişir. Euler bağıntısındaki ikiyi, her çizgi ve yüz koleksiyonunda bulunacak evrensel bir sayı olarak kullanma."
    },
    {
      "heading": "İki yüzün paylaştığı çizgi",
      "body": "Bir dörtgeni iki üçgene ayırırken köşegenin iki ucu zaten vardı. Yeni köşe eklemedin. Çizgi iki üçgenin de sınırına girse bile tek bir ayrıt sayılır. Bir dörtgen yerine iki üçgen geldiğinden yüz sayısı bir artar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>undefined</strong>",
        "Beşgen tabanlı prizmanın V, E ve F değerlerini kullanarak bağıntıyı denetle.",
        "Tabanlarda beşer köşe bulunduğu için V = 10 olur. İki beşgen çevresi on kenar getirir.",
        "Beş yan bağlantıyı eklediğinde E = 15 olur. Beş yan yüz ve iki taban F = 7 verir.",
        "10 − 15 + 7 = 2. Aynı toplam küpte 8 − 12 + 6 = 2 biçiminde görünür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#prizma-kosegen\">Yan yüzleri ikiye böl</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yan yüzleri ikiye böl",
        "id": "deney-prizma-kosegen",
        "predict": "Dörtgen bir yan yüzü köşegenle ikiye bölersen köşe eksi ayrıt artı yüz değişir mi?",
        "do": "Dört kenarlı tabanı seç. Köşegenleri ekleyip yüz ve ayrıt sayılarını ayrı izle.",
        "observe": "Dört sarı çizgiyle dört yeni yüz gelir. Yeşil nokta sayısı aynı kalır.",
        "explain": "Burada prizmanın biçimini değiştirmeden yüzeyini daha küçük bölgelere ayırıyoruz. Her bölgeyi bir yüz sayıyoruz."
      },
      {
        "title": "Tabanın kenar sayısı · 3",
        "predict": "Üçgen prizmanın yüz sayısı neden altı değildir?",
        "do": "“Tabanın kenar sayısı” ayarını 3 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Köşe V = 6 / Kenar E = 9 / Yüz F = 5. 3 kenarlı tabana sahip prizmada V − E + F = 2.",
        "explain": "Üç yan dörtgen ve iki üçgen taban beş yüz oluşturur.",
        "id": "deney-tabanin-kenar-sayisi-3"
      },
      {
        "title": "Tabanın kenar sayısı · 5",
        "predict": "Beşgen tabana bir köşe eklenince V, E ve F ne kadar değişir?",
        "do": "“Tabanın kenar sayısı” ayarını 5 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Köşe V = 10 / Kenar E = 15 / Yüz F = 7. 5 kenarlı tabana sahip prizmada V − E + F = 2.",
        "explain": "İki tabana birer köşe, toplam üç kenar ve bir yan yüz eklenir. Değişim 2 − 3 + 1 = 0 eder.",
        "id": "deney-tabanin-kenar-sayisi-5"
      },
      {
        "title": "Tabanın kenar sayısı · 10",
        "predict": "Ongen tabanda yan bağlantıları unutursan hangi sayımı eksik bulursun?",
        "do": "“Tabanın kenar sayısı” ayarını 10 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Köşe V = 20 / Kenar E = 30 / Yüz F = 12. 10 kenarlı tabana sahip prizmada V − E + F = 2.",
        "explain": "İki çevre yirmi kenar içerir. On yan bağlantıyla toplam otuz kenara ulaşılır.",
        "id": "deney-tabanin-kenar-sayisi-10"
      }
    ]
  },
  "wow": [
    {
      "title": "Kenar",
      "body": "Üçgen prizmanın yüz sayısı neden altı değildir? Üç yan dörtgen ve iki üçgen taban beş yüz oluşturur. 3 kenarlı tabana sahip prizmada V − E + F = 2."
    },
    {
      "title": "Prizmanın yüzleri",
      "body": "Beşgen tabana bir köşe eklenince V, E ve F ne kadar değişir? İki tabana birer köşe, toplam üç kenar ve bir yan yüz eklenir. Değişim 2 − 3 + 1 = 0 eder. 5 kenarlı tabana sahip prizmada V − E + F = 2."
    },
    {
      "title": "Euler karakteristiği",
      "body": "Ongen tabanda yan bağlantıları unutursan hangi sayımı eksik bulursun? İki çevre yirmi kenar içerir. On yan bağlantıyla toplam otuz kenara ulaşılır. 10 kenarlı tabana sahip prizmada V − E + F = 2."
    }
  ],
  "worked": {
    "title": "Kare tabanlı kutu",
    "prompt": "Kare prizmanın dört yan yüzünü ayrı ayrı ikiye bölersen sayım ne verir?",
    "steps": [
      "Başta 8 köşe, 12 ayrıt ve 6 yüz var.",
      "Dört köşegen eklenince ayrıt sayısı 16’ya çıkar.",
      "Sekiz üçgen yan yüze iki tabanı ekle. Toplam 10 yüz olur."
    ],
    "result": "8 − 16 + 10 = 2. Bölmeden önce de 8 − 12 + 6 = 2 bulmuştun."
  },
  "misconceptions": [
    {
      "myth": "Her yüz ayrı sayılırsa kenarlar da bir kez sayılmış olur.",
      "truth": "Kapalı bir prizmada her kenar iki yüzün sınırındadır. Yüz çevrelerindeki kenar sayılarını toplarken bu ortaklığı düzeltmek gerekir."
    },
    {
      "myth": "Tabana yeni köşe eklemek Euler toplamını büyütür.",
      "truth": "Köşe, kenar ve yüz sayıları birlikte değişir. Bu prizma ailesinde işaretli değişimlerin toplamı sıfır kalır."
    }
  ],
  "glossary": [
    {
      "term": "Prizma",
      "definition": "İki eş ve paralel çokgen tabanı karşılıklı köşelerinden birleştiren çokyüzlü."
    },
    {
      "term": "Köşe",
      "definition": "Çokyüzlü kenarlarının buluştuğu uç nokta."
    },
    {
      "term": "Kenar",
      "definition": "İki komşu yüzün ortak sınır parçası."
    },
    {
      "term": "Yüz",
      "definition": "Çokyüzlünün sınırını oluşturan çokgensel parçaların her biri."
    },
    {
      "term": "Euler karakteristiği",
      "definition": "Bir yüzey bölünmesinde köşe sayısı eksi kenar sayısı artı yüz sayısı."
    }
  ],
  "bridge": {
    "body": "Bir yan yüzün içine köşegen ekle ve onu iki yüze böl. Köşe sayısının sabit kaldığını, kenar ve yüz sayısının birer arttığını gör. Bu yerel işlem Euler toplamının aynı yüzeyin farklı bölünmelerinde korunmasına bir örnektir.",
    "topics": [
      "Prizma",
      "Köşe",
      "Kenar"
    ]
  },
  "quiz": [
    {
      "question": "Her yeni köşegen neden bir ayrıt sayılır?",
      "options": [
        "İki yüz aynı çizgiyi paylaşır",
        "Bir üçgenin üç ayrıtı vardır",
        "Köşegen iki yeni köşe getirir"
      ],
      "answer": 0,
      "explanation": "Köşegen iki üçgenin sınırı olur ama aynı parçayı sayımda yalnız bir kez kullanırız."
    },
    {
      "question": "Prizmalarda Euler Bağıntısı örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Kapalı bir prizmada her kenar iki yüzün sınırındadır. Yüz çevrelerindeki kenar sayılarını toplarken bu ortaklığı düzeltmek gerekir.",
        "Her yüz ayrı sayılırsa kenarlar da bir kez sayılmış olur.",
        "Tabana yeni köşe eklemek Euler toplamını büyütür."
      ],
      "answer": 0,
      "explanation": "Kapalı bir prizmada her kenar iki yüzün sınırındadır. Yüz çevrelerindeki kenar sayılarını toplarken bu ortaklığı düzeltmek gerekir. Bu sayım deliksiz, kapalı prizma yüzeyi içindir. Bir tabanı sökerek açık bir kutu elde edersen yüzler ve yüzeyin topolojisi değişir. Euler bağıntısındaki ikiyi, her çizgi ve yüz koleksiyonunda bulunacak evrensel bir sayı olarak kullanma."
    },
    {
      "question": "Tabanın kenar sayısı → 10. “Yüz F” satırında hangi değeri bulursun?",
      "options": [
        "5 yüz",
        "12 yüz",
        "7 yüz"
      ],
      "answer": 1,
      "explanation": "İki çevre yirmi kenar içerir. On yan bağlantıyla toplam otuz kenara ulaşılır. 10 kenarlı tabana sahip prizmada V − E + F = 2."
    }
  ],
  "next": [
    {
      "href": "pick-teoremi.html",
      "title": "Kafes Noktalarından Alan: Pick Teoremi",
      "why": "Noktalı kâğıttaki bir bölgenin alanını yalnız sınırdaki ve içerideki noktaları sayarak bulabilir misin?"
    },
    {
      "href": "donen-kolyelerde-sayma.html",
      "title": "Dönen İki Renkli Kolyeleri Saymak",
      "why": "Boncukların ilkini işaretlemediğin iki renkli bir kolyede kaç farklı diziliş kalır?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Euler çokyüzlü bağıntısı",
      "url": "https://mathworld.wolfram.com/PolyhedralFormula.html",
      "note": "Bağlı küresel yüzeylerde köşe, kenar ve yüz sayıları arasındaki bağı verir."
    },
    {
      "title": "MathWorld · Prizma ailesi",
      "url": "https://mathworld.wolfram.com/Prism.html",
      "note": "Çokgen tabanlı bir prizmanın köşelerini ve yan yüzlerini sınıflandırır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir kutunun yüzlerine çizgi ekleyip yine aynı sayıyı bulabilir misin?",
    "intro": "Önünde bir karton kutu var. Köşelerine raptiye takıp ayrıtlarını renkli bantla kapladın. Şimdi bir yüzün çaprazına da bant çek ve bu çizgiyi iki üçgenin ortak ayrıtı say. Kaç raptiye daha gerekir?",
    "lens": "Üst ve alt halkaların köşelerini say. Halkaların kendi ayrıtlarıyla yukarıdan aşağıya inen ayrıtları ayır.",
    "practice": "Bir ayrıt ekleyerek sayımı sına",
    "takeaway": "Kapalı ve deliksiz bir prizma yüzeyinde köşe sayısından ayrıt sayısını çıkarıp yüz sayısını eklersen 2 bulursun. Bir yüzü köşegenle bölmek bir ayrıt ve bir yüz ekler."
  },
  "moments": {
    "Üçgen": {
      "at": 950,
      "question": "Üçgen tabanlar arasında kaç yan ayrıt saydın?",
      "description": "Üç eş köşe çifti üç yan ayrıt verir. İki tabanın altı ayrıtıyla toplam dokuzdur."
    },
    "Beşgen": {
      "at": 950,
      "question": "Beşgen tabanda iki halkayı birleştirince yüz sayısı nasıl yedi oluyor?",
      "description": "Her taban kenarı bir yan yüzün alt sınırıdır. Beş yan yüz ile iki taban yedi yüz eder."
    }
  }
};
