window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pick-teoremi"] = {
  "predict": "Sınırdaki her noktayı yarım sayarsan toplam alanı tam bulur musun?",
  "transfer": {
    "prompt": "Kareli kâğıtta köşeleri (0, 0), (4, 0) ve (0, 3) olan üçgeni çizdin. Yalnız üç köşeyi sınır noktası sayarsan alanı ne kadar eksik bulursun?",
    "answer": "Yatay kenarda köşeler dışında üç, düşey kenarda iki kafes noktası var. Eğik kenarda başka kafes noktası yok. Pick bağıntısında her sınır noktası yarım birimkare katkı verdiğinden alanı 2,5 birimkare eksik bulursun."
  },
  "slug": "pick-teoremi",
  "title": "Kafes Noktalarından Alan: Pick Teoremi",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Noktalı kâğıttaki bir bölgenin alanını yalnız sınırdaki ve içerideki noktaları sayarak bulabilir misin?",
  "hook": "Kareli kâğıtta bir dikdörtgen çiz. Her iç noktaya bir tam, sınırdaki her noktaya yarım kare yazarsan alanı tam bulur musun? Dört köşeye düşen payları ayrı ayrı izle.",
  "bigIdea": "Pick teoremi, deliksiz ve kendi kendini kesmeyen bir kafes çokgeninin alanını I + B/2 − 1 olarak verir. I iç noktaların, B sınırdaki farklı noktaların sayısıdır. Dikdörtgen örneğinde bir eksiltmenin nedenini dört köşenin paylarını toplayarak görebilirsin.",
  "story": [
    "Yüksekliği iki birim olan bir dikdörtgen çiz. Bütün köşeler ızgara kesişimlerinde bulunuyor. Eni birer birim artırırken sınırda ve içte kalan kesişimleri say. Her köşe iki kenara ait görünse de sınır listesine yalnız bir kez girer.",
    "Deneyde kenarlar eksenlere paralel olduğundan sayım kolaydır. Teorem eğik kenarlı basit kafes çokgenlerinde de geçerlidir. Köşesi kafes dışına çıkan veya kendini kesen şekle aynı formülü doğrudan uygulamak için bu koşullar sağlanmaz."
  ],
  "core": [
    {
      "heading": "Kafes noktası",
      "body": "İki koordinatı da tam sayı olan ızgara kesişimi. Pick teoremi birim kareli kafeste basit bir kafes çokgeni için alanı I + B/2 − 1 olarak verir. I yalnız iç noktaları, B sınırdaki farklı kafes noktalarını sayar. Bu dikdörtgende I = x − 1 ve B = 2x + 4 olur."
    },
    {
      "heading": "İç nokta",
      "body": "Çokgenin içinde bulunan ve sınır üzerinde yer almayan kafes noktası. Ortadaki tek sırada iki uç dışında üç iç nokta kalır. Üst ve alt kenarların her birinde beş sınır noktası vardır. Sağ ve sol kenarların orta noktalarını da ekleyince sınır sayısı on iki olur."
    },
    {
      "heading": "Sınır noktası",
      "body": "Çokgenin bir kenarı ya da köşesi üzerinde bulunan farklı kafes noktası. İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler. Deneyde kenarlar eksenlere paralel olduğundan sayım kolaydır. Teorem eğik kenarlı basit kafes çokgenlerinde de geçerlidir. Köşesi kafes dışına çıkan veya kendini kesen şekle aynı formülü doğrudan uygulamak için bu koşullar sağlanmaz."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Dikdörtgenin eni ayarını değiştirince “Nokta katkısı ve alan” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Dikdörtgenin eni · 1",
        "predict": "En bir birimken hiç iç nokta kalmaması alanın sıfır olduğunu gösterir mi?",
        "do": "“Dikdörtgenin eni” ayarını 1 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İç nokta I = 0 / Sınırın yarısı B/2 = 3 / Bir çıkarılınca alan = 2. Yüksekliği 2, eni 1 birim olan kafes dikdörtgeninin alanı 2 birimkare.",
        "explain": "Altı sınır noktası formülde 6/2 − 1 = 2 birimkare üretir."
      },
      {
        "title": "Dikdörtgenin eni · 4",
        "predict": "En dört olduğunda sınır yarısını bütün sınır sanarsan hangi sayıyı karıştırırsın?",
        "do": "“Dikdörtgenin eni” ayarını 4 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İç nokta I = 3 / Sınırın yarısı B/2 = 6 / Bir çıkarılınca alan = 8. Yüksekliği 2, eni 4 birim olan kafes dikdörtgeninin alanı 8 birimkare.",
        "explain": "Çizimde B/2 altı görünür. Sınırdaki farklı nokta sayısı bunun iki katı olan on ikidir."
      },
      {
        "title": "Dikdörtgenin eni · 10",
        "predict": "Eni dokuzdan ona çıkarmak alanı kaç birimkare artırır?",
        "do": "“Dikdörtgenin eni” ayarını 10 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İç nokta I = 9 / Sınırın yarısı B/2 = 12 / Bir çıkarılınca alan = 20. Yüksekliği 2, eni 10 birim olan kafes dikdörtgeninin alanı 20 birimkare.",
        "explain": "İç katkı bir ve sınır yarısı bir artar. Yeni düşey şerit iki birimkare alan ekler."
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
    "prompt": "Eni dört, yüksekliği iki birim olan dikdörtgende nokta sayısından alanı bul.",
    "steps": [
      "Ortadaki tek sırada iki uç dışında üç iç nokta kalır. Üst ve alt kenarların her birinde beş sınır noktası vardır.",
      "Sağ ve sol kenarların orta noktalarını da ekleyince sınır sayısı on iki olur."
    ],
    "result": "I + B/2 − 1 = 3 + 6 − 1 = 8 birimkare. Kenar çarpımı da 4 × 2 = 8 verir."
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
      "question": "Dikdörtgenin eni → 1. “İç nokta I” satırında hangi değeri bulursun?",
      "options": [
        "3 iç nokta",
        "9 iç nokta",
        "0 iç nokta"
      ],
      "answer": 2,
      "explanation": "Altı sınır noktası formülde 6/2 − 1 = 2 birimkare üretir. Yüksekliği 2, eni 1 birim olan kafes dikdörtgeninin alanı 2 birimkare."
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
  "revision": "Aralık 2026"
};
