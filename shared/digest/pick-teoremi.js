window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pick-teoremi"] = {
  "predict": "Dikdörtgenin enini 4’ten 6’ya çıkarırsan köşelerdeki toplam fazlalık değişir mi?",
  "transfer": {
    "prompt": "Tabanı 5, yüksekliği 4 yapınca köşegenin iç kısmında kaç kafes noktası kalır?",
    "answer": "Ara yükseklikler 0,8, 1,6, 2,4 ve 3,2 olur. Hiçbiri tam sayı olmadığı için köşegen üzerinde iki uçtan başka kafes noktası kalmaz."
  },
  "slug": "pick-teoremi",
  "title": "Kafes Noktalarından Alan: Pick Teoremi",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir dikdörtgeni çapraz kesince içerideki noktalara ne olur? Yüksekliği dört birim olan dikdörtgenin tabanını değiştir.",
  "hook": "Bir dikdörtgeni çapraz kesince içerideki noktalara ne olur? Kareli kâğıtta bir dikdörtgen çizdin. Köşegen boyunca ikiye kesince bazı iç noktalar artık iki parçanın da sınırında kalıyor. Onları iki kez saymak alanı bozacak mı?",
  "bigIdea": "Köşeleri tam sayı koordinatlı basit bir çokgenin alanı, iç nokta sayısına sınırdaki nokta sayısının yarısını ekleyip bir çıkararak bulunur. Bu ilişkiye Pick teoremi denir.",
  "story": [
    "Yüksekliği iki birim olan bir dikdörtgen çiz. Bütün köşeler ızgara kesişimlerinde bulunuyor. Eni birer birim artırırken sınırda ve içte kalan kesişimleri say. Her köşe iki kenara ait görünse de sınır listesine yalnız bir kez girer.",
    "Deneyde kenarlar eksenlere paralel olduğundan sayım kolaydır. Teorem eğik kenarlı basit kafes çokgenlerinde de geçerlidir. Köşesi kafes dışına çıkan veya kendini kesen şekle aynı formülü doğrudan uygulamak için bu koşullar sağlanmaz."
  ],
  "core": [
    {
      "heading": "Karelerin payı",
      "body": "Bir birim kareyi dört köşesine eşit bölüştür. Dikdörtgenin içindeki her kafes noktasına dört çeyrek, düz kenarındakilere iki çeyrek, köşelerindekilere ise yalnız birer çeyrek düşer.",
      "more": "Kafes noktası",
      "further": [
        "<strong>Kafes noktası</strong> İki koordinatı da tam sayı olan ızgara kesişimi. Pick teoremi birim kareli kafeste basit bir kafes çokgeni için alanı I + B/2 − 1 olarak verir. I yalnız iç noktaları, B sınırdaki farklı kafes noktalarını sayar. Bu dikdörtgende I = x − 1 ve B = 2x + 4 olur."
      ]
    },
    {
      "heading": "Dört köşeyi düzelt",
      "body": "Bütün sınır noktalarına yarım yazarsan dört köşenin her birine çeyrek fazla verirsin. Dört çeyrek bir tam kare eder. Dikdörtgen için bir çıkarmanın nedenini böyle görebilirsin.",
      "more": "İç nokta",
      "further": [
        "<strong>İç nokta</strong> Çokgenin içinde bulunan ve sınır üzerinde yer almayan kafes noktası. Ortadaki tek sırada iki uç dışında üç iç nokta kalır. Üst ve alt kenarların her birinde beş sınır noktası vardır. Sağ ve sol kenarların orta noktalarını da ekleyince sınır sayısı on iki olur."
      ]
    },
    {
      "heading": "Eğik kenarı tara",
      "body": "Dikey ve yatay kenarların üzerindeki noktaları saymak kolaydır. Eğik kenar ise her düşey çizgiyi tam sayılı bir yükseklikte kesmeyebilir. Yalnız tam kesişen kafes noktalarını say.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Sınır noktası</strong> Çokgenin bir kenarı ya da köşesi üzerinde bulunan farklı kafes noktası. İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler. Deneyde kenarlar eksenlere paralel olduğundan sayım kolaydır. Teorem eğik kenarlı basit kafes çokgenlerinde de geçerlidir. Köşesi kafes dışına çıkan veya kendini kesen şekle aynı formülü doğrudan uygulamak için bu koşullar sağlanmaz.",
        "<strong>undefined</strong>",
        "Eni dört, yüksekliği iki birim olan dikdörtgende nokta sayısından alanı bul.",
        "Ortadaki tek sırada iki uç dışında üç iç nokta kalır. Üst ve alt kenarların her birinde beş sınır noktası vardır.",
        "Sağ ve sol kenarların orta noktalarını da ekleyince sınır sayısı on iki olur.",
        "I + B/2 − 1 = 3 + 6 − 1 = 8 birimkare. Kenar çarpımı da 4 × 2 = 8 verir."
      ]
    }
  ],
  "lab": {
    "intro": "Önce yüksekliği iki birim olan dikdörtgenlerde sayımını alanla karşılaştır.",
    "experiments": [
      {
        "title": "Dar dikdörtgen",
        "predict": "Eni bir olan dikdörtgenin içinde nokta olmaması alanı sıfırlar mı?",
        "do": "“Dikdörtgenin eni” ayarını 1 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İç nokta I = 0 / Sınırın yarısı B/2 = 3 / Bir çıkarılınca alan = 2. Yüksekliği 2, eni 1 birim olan kafes dikdörtgeninin alanı 2 birimkare.",
        "explain": "Altı sınır noktası formülde 6/2 − 1 = 2 birimkare üretir.",
        "id": "deney-dikdortgenin-eni-1"
      },
      {
        "title": "Dört birimlik en",
        "predict": "En dört olduğunda sınır üzerindeki kaç nokta yarım sayılır?",
        "do": "“Dikdörtgenin eni” ayarını 4 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İç nokta I = 3 / Sınırın yarısı B/2 = 6 / Bir çıkarılınca alan = 8. Yüksekliği 2, eni 4 birim olan kafes dikdörtgeninin alanı 8 birimkare.",
        "explain": "Çizimde B/2 altı görünür. Sınırdaki farklı nokta sayısı bunun iki katı olan on ikidir.",
        "id": "deney-dikdortgenin-eni-4"
      },
      {
        "title": "Eni büyüt",
        "predict": "En on birime çıktığında iç noktaların sayısı nasıl değişir?",
        "do": "“Dikdörtgenin eni” ayarını 10 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İç nokta I = 9 / Sınırın yarısı B/2 = 12 / Bir çıkarılınca alan = 20. Yüksekliği 2, eni 10 birim olan kafes dikdörtgeninin alanı 20 birimkare.",
        "explain": "İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler.",
        "id": "deney-dikdortgenin-eni-10"
      }
    ]
  },
  "wow": [
    {
      "title": "Sınır noktası",
      "body": "En bir birimken hiç iç nokta kalmaması alanın sıfır olduğunu gösterir mi? Altı sınır noktası formülde 6/2 − 1 = 2 birimkare üretir. Yüksekliği 2, eni 1 birim olan kafes dikdörtgeninin alanı 2 birimkare."
    },
    {
      "title": "Basit çokgen",
      "body": "En dört olduğunda sınır yarısını bütün sınır sanarsan hangi sayıyı karıştırırsın? Çizimde B/2 altı görünür. Sınırdaki farklı nokta sayısı bunun iki katı olan on ikidir. Yüksekliği 2, eni 4 birim olan kafes dikdörtgeninin alanı 8 birimkare."
    },
    {
      "title": "Birimkare",
      "body": "Eni dokuzdan ona çıkarmak alanı kaç birimkare artırır? İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler. Yüksekliği 2, eni 10 birim olan kafes dikdörtgeninin alanı 20 birimkare."
    }
  ],
  "worked": {
    "title": "Üçgenin alanı",
    "prompt": "Dik kenarları 4 ve 4 olan kafes üçgeninin alanı nedir?",
    "steps": [
      "Dik kenarların üzerinde ortak köşe dahil dokuz farklı nokta var.",
      "Köşegen üzerindeki üç yeni nokta ile sınır sayısı 12 olur.",
      "İçeride üç nokta var. Alan 3 + 12 ÷ 2 − 1 = 8."
    ],
    "result": "Kareyi ikiye bölerek de 4 × 4 ÷ 2 = 8 bulursun."
  },
  "misconceptions": [
    {
      "myth": "Her kenarın uçlarını ayrı ayrı sayıp toplamak B'yi verir.",
      "truth": "Bu yöntem her köşeyi iki defa sayar. Sınır listesinde aynı koordinatın tek kaydı olmalıdır."
    },
    {
      "myth": "Sınırdaki noktaların sayısı tek başına alanı belirler.",
      "truth": "İç nokta sayısı da formüle girer. Aynı sınır sayısına sahip iki çokgenin içerdiği kafes noktaları farklı olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kafes noktası",
      "definition": "İki koordinatı da tam sayı olan ızgara kesişimi."
    },
    {
      "term": "İç nokta",
      "definition": "Çokgenin içinde bulunan ve sınır üzerinde yer almayan kafes noktası."
    },
    {
      "term": "Sınır noktası",
      "definition": "Çokgenin bir kenarı ya da köşesi üzerinde bulunan farklı kafes noktası."
    },
    {
      "term": "Basit çokgen",
      "definition": "Komşu kenar uçlarının birleşmesi dışında sınırı kendisini kesmeyen çokgen."
    },
    {
      "term": "Birimkare",
      "definition": "Bir kenarı bir uzunluk birimi olan karenin alanı."
    }
  ],
  "bridge": {
    "body": "Dikdörtgenin bir köşesini karşı kenardaki bir kafes noktasına bağlayıp alanı iki parçaya ayır. Kesim çizgisinin iç noktaları yeni sınırda iki kez temsil edilir. Formüldeki yarım katsayının parçaları yeniden birleştirirken nasıl çalıştığını izle.",
    "topics": [
      "Kafes noktası",
      "İç nokta",
      "Sınır noktası"
    ]
  },
  "quiz": [
    {
      "question": "İçeride 3, sınırda 8 nokta varsa alan kaç birimkaredir?",
      "options": [
        "7 birimkare",
        "11 birimkare",
        "6 birimkare"
      ],
      "answer": 2,
      "explanation": "Üç iç noktaya dört sınır payı eklenir. Bir çıkınca altı kalır."
    },
    {
      "question": "Kafes Noktalarından Alan: Pick Teoremi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Her kenarın uçlarını ayrı ayrı sayıp toplamak B'yi verir.",
        "Sınırdaki noktaların sayısı tek başına alanı belirler.",
        "Bu yöntem her köşeyi iki defa sayar. Sınır listesinde aynı koordinatın tek kaydı olmalıdır."
      ],
      "answer": 2,
      "explanation": "Bu yöntem her köşeyi iki defa sayar. Sınır listesinde aynı koordinatın tek kaydı olmalıdır. Deneyde kenarlar eksenlere paralel olduğundan sayım kolaydır. Teorem eğik kenarlı basit kafes çokgenlerinde de geçerlidir. Köşesi kafes dışına çıkan veya kendini kesen şekle aynı formülü doğrudan uygulamak için bu koşullar sağlanmaz."
    },
    {
      "question": "Dikdörtgenin eni → 10. “Bir çıkarılınca alan” satırında hangi değeri bulursun?",
      "options": [
        "20 birimkare",
        "2 birimkare",
        "8 birimkare"
      ],
      "answer": 0,
      "explanation": "İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler. Yüksekliği 2, eni 10 birim olan kafes dikdörtgeninin alanı 20 birimkare."
    }
  ],
  "next": [
    {
      "href": "cokyuzlu-euler-bagintisi.html",
      "title": "Prizmalarda Euler Bağıntısı",
      "why": "Üçgen tabanlı bir prizmadan ongen tabanlı bir prizmaya geçerken hangi sayısal ilişki korunur?"
    },
    {
      "href": "sehir-uzaklik-metrikleri.html",
      "title": "Bir Şehirde Üç Ayrı Uzaklık",
      "why": "Aynı başlangıç ve hedef için üç farklı uzaklık doğru olabilir mi? Hangi hareketlere izin verildiğini önce belirle."
    }
  ],
  "sources": [
    {
      "title": "UC Davis · Kafes noktalarıyla Pick bağıntısı",
      "url": "https://www.math.ucdavis.edu/~latte/background/countingLecture/pick/pick/",
      "note": "Kafes çokgeninde iç noktaları ve sınır noktalarını alandan ayırarak saymayı gösterir."
    },
    {
      "title": "Cambridge NRICH · Pick teoreminin ispatı",
      "url": "https://nrich.maths.org/problems/proof-picks-theorem",
      "note": "Küçük kafes örneklerinden Pick bağıntısının genel ispatına geçiş önerir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir dikdörtgeni çapraz kesince içerideki noktalara ne olur?",
    "intro": "Kareli kâğıtta bir dikdörtgen çizdin. Köşegen boyunca ikiye kesince bazı iç noktalar artık iki parçanın da sınırında kalıyor. Onları iki kez saymak alanı bozacak mı?",
    "lens": "Dört köşede buluşan çeyrekleri izle. Kenar üzerindeki diğer noktalarla aynı payı alıyorlar mı?",
    "practice": "Köşegendeki noktaları ayır",
    "takeaway": "Bir iç nokta kesimden sonra iki sınırda görünüyorsa her parçada yarım sayılır. Kesimin iki ucunu ve her parça için ayrı çıkarılan bir birimi de hesaba kat."
  },
  "moments": {
    "4 birim": {
      "at": 290,
      "question": "En dört birimse ortadaki sırada kaç iç nokta sayıyorsun?",
      "description": "İki kenar arasında tam üç iç nokta var. Dört küçük karenin çeyrekleri her iç noktada birleşiyor."
    },
    "6 birim": {
      "at": 290,
      "question": "Genişlik altı olunca kaç iç nokta tam pay alıyor?",
      "description": "Ortadaki sırada beş iç nokta var. İki uç nokta ise sınırda."
    }
  }
};
