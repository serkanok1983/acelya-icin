window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["donen-kolyelerde-sayma"] = {
  "slug": "donen-kolyelerde-sayma",
  "title": "Dönen İki Renkli Kolyeleri Saymak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Boncukların ilkini işaretlemediğin iki renkli bir kolyede kaç farklı diziliş kalır?",
  "hook": "Boncukların ilkini işaretlemediğin iki renkli bir kolyede kaç farklı diziliş kalır?",
  "predict": "Dönüş sonunda dört boncuğun kaç farklı boyaması kendisiyle çakışacak?",
  "transfer": {
    "prompt": "Altı boncuklu bir bileziğin iki boncuğu mavi, dördü beyaz. Bileziği döndürebiliyor ama ters çeviremiyorsun. Kaç farklı desen yapabilirsin?",
    "answer": "Mavi boncuklardan birini başlangıç kabul et ve ötekine en kısa yoldan kaç adımda ulaştığını say. Maviler bitişik, aralarında bir beyaz olacak biçimde ya da tam karşılıklı durabilir. Dönüşler bu üç aralığı birbirine dönüştüremez."
  },
  "bigIdea": "Her r adımlık dönüşte kendi üstüne gelen etiketli dizileri say. Dönüş konumları OBEB(n, r) gruba ayırır; aynı gruptaki boncukların rengi eşit olmalıdır. Böylece o dönüş için 2 üzeri OBEB(n, r) diziliş sabit kalır. Sayıların ortalaması farklı kolye sayısıdır.",
  "story": [
    "Bir tasarımcı iki renkte boncuk seçiyor. Her n boncuklu diziyi masada döndürebiliyor. Döndürülerek çakışan çizimler aynı kolyeyi gösteriyor. Kolyeyi ters çevirmeyi bu deneyde ayrı bir işlem sayıyoruz. Sürgü boncuk sayısını belirliyor.",
    "Bütün ham dizileri n'ye bölmek, her dizinin n farklı dönmüş görüntüsü olduğunu varsayar. Tek renkli kolye her dönüşte sabittir, düzenli yinelenen bazı desenlerin de az sayıda farklı görüntüsü vardır. Ayna görüntülerini birleştirmek istersen simetri kümesine yansımaları eklemelisin."
  ],
  "core": [
    {
      "heading": "Dönüş",
      "body": "Konumları halka boyunca sabit sayıda adım kaydıran işlem. Her r adımlık dönüşte kendi üstüne gelen etiketli dizileri say. Dönüş konumları OBEB(n, r) gruba ayırır; aynı gruptaki boncukların rengi eşit olmalıdır. Böylece o dönüş için 2 üzeri OBEB(n, r) diziliş sabit kalır. Sayıların ortalaması farklı kolye sayısıdır."
    },
    {
      "heading": "Yörünge",
      "body": "Bir dizinin izinli dönüşlerle alabileceği farklı görüntüler kümesi. Hiç çevirmemek bütün 16 diziyi sabit bırakır. Bir veya üç adımda yalnız iki tek renkli dizi sabittir. İki adımlık dönüş karşılıklı yerleri eşler ve 2² = 4 diziyi sabit bırakır. Sayılar 16, 2, 4, 2 olur."
    },
    {
      "heading": "Sabit diziliş",
      "body": "Seçilen dönüş uygulandıktan sonra aynı etiketli görünümü koruyan diziliş. Sekiz konum bağımsız olarak iki renkten birini alır. Özdeşlik dönüşü 256 dizinin hepsini korur. Bütün ham dizileri n'ye bölmek, her dizinin n farklı dönmüş görüntüsü olduğunu varsayar. Tek renkli kolye her dönüşte sabittir, düzenli yinelenen bazı desenlerin de az sayıda farklı görüntüsü vardır. Ayna görüntülerini birleştirmek istersen simetri kümesine yansımaları eklemelisin."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Kolye üzerindeki boncuk sayısı ayarını değiştirince “Dönüşte sabit kalan diziliş sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Kolye üzerindeki boncuk sayısı · 2",
        "predict": "İki boncukla neden iki yerine üç kolye çıkar?",
        "do": "“Kolye üzerindeki boncuk sayısı” ayarını 2 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "0 adım dönüş = 4 / 1 adım dönüş = 2. Sabit kalan dizilişlerin ortalaması 3. Yansımalar birleştirilmedi.",
        "explain": "İki tek renkli tasarım ve bir karışık tasarım vardır. Karışığın iki sırası dönüşle birleşir."
      },
      {
        "title": "Kolye üzerindeki boncuk sayısı · 4",
        "predict": "Dört boncukta iki adımlık dönüş niçin bir adımlıktan fazla diziyi korur?",
        "do": "“Kolye üzerindeki boncuk sayısı” ayarını 4 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "0 adım dönüş = 16 / 1 adım dönüş = 2 / 2 adım dönüş = 4 / 3 adım dönüş = 2. Sabit kalan dizilişlerin ortalaması 6. Yansımalar birleştirilmedi.",
        "explain": "Karşılıklı boncuk çiftleri ayrı renk seçebilir. Tek adımda ise bütün konumlar birbirine bağlanır."
      },
      {
        "title": "Kolye üzerindeki boncuk sayısı · 8",
        "predict": "Sekiz boncukta hiç döndürmeyen işlem kaç diziyi sabit bırakır?",
        "do": "“Kolye üzerindeki boncuk sayısı” ayarını 8 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "0 adım dönüş = 256 / 1 adım dönüş = 2 / 2 adım dönüş = 4 / 3 adım dönüş = 2 / 4 adım dönüş = 16 / 5 adım dönüş = 2 / 6 adım dönüş = 4 / 7 adım dönüş = 2. Sabit kalan dizilişlerin ortalaması 36. Yansımalar birleştirilmedi.",
        "explain": "Sekiz konum bağımsız olarak iki renkten birini alır. Özdeşlik dönüşü 256 dizinin hepsini korur."
      }
    ]
  },
  "wow": [
    {
      "title": "Sabit diziliş",
      "body": "İki boncukla neden iki yerine üç kolye çıkar? İki tek renkli tasarım ve bir karışık tasarım vardır. Karışığın iki sırası dönüşle birleşir. Sabit kalan dizilişlerin ortalaması 3. Yansımalar birleştirilmedi."
    },
    {
      "title": "Özdeşlik dönüşü",
      "body": "Dört boncukta iki adımlık dönüş niçin bir adımlıktan fazla diziyi korur? Karşılıklı boncuk çiftleri ayrı renk seçebilir. Tek adımda ise bütün konumlar birbirine bağlanır. Sabit kalan dizilişlerin ortalaması 6. Yansımalar birleştirilmedi."
    },
    {
      "title": "Burnside sayımı",
      "body": "Sekiz boncukta hiç döndürmeyen işlem kaç diziyi sabit bırakır? Sekiz konum bağımsız olarak iki renkten birini alır. Özdeşlik dönüşü 256 dizinin hepsini korur. Sabit kalan dizilişlerin ortalaması 36. Yansımalar birleştirilmedi."
    }
  ],
  "worked": {
    "prompt": "Dört boncukta yalnız dönüşleri eşitleyince kaç kolye vardır?",
    "steps": [
      "Hiç çevirmemek bütün 16 diziyi sabit bırakır. Bir veya üç adımda yalnız iki tek renkli dizi sabittir.",
      "İki adımlık dönüş karşılıklı yerleri eşler ve 2² = 4 diziyi sabit bırakır. Sayılar 16, 2, 4, 2 olur."
    ],
    "result": "Toplam 24'ü dört dönüşe bölünce 6 farklı kolye elde edilir."
  },
  "misconceptions": [
    {
      "myth": "Her tasarım n farklı görüntü oluşturur.",
      "truth": "Tek renkli tasarımın bütün dönüşleri aynı kalır. Dönüş simetrisi arttıkça farklı görüntü sayısı azalabilir."
    },
    {
      "myth": "Bir kolye döndürülebiliyorsa aynadaki biçimi de her zaman aynıdır.",
      "truth": "Dönüşler halkadaki saat yönlü sırayı korur. Deseni ters sıraya çeviren yansıma ayrıca izin verilmesi gereken bir işlemdir."
    }
  ],
  "glossary": [
    {
      "term": "Dönüş",
      "definition": "Konumları halka boyunca sabit sayıda adım kaydıran işlem."
    },
    {
      "term": "Yörünge",
      "definition": "Bir dizinin izinli dönüşlerle alabileceği farklı görüntüler kümesi."
    },
    {
      "term": "Sabit diziliş",
      "definition": "Seçilen dönüş uygulandıktan sonra aynı etiketli görünümü koruyan diziliş."
    },
    {
      "term": "Özdeşlik dönüşü",
      "definition": "Hiçbir konumu değiştirmeyen sıfır adımlık dönüş."
    },
    {
      "term": "Burnside sayımı",
      "definition": "Farklı yörünge sayısını işlemlerin sabit bıraktığı nesne sayılarının ortalamasıyla bulma yöntemi."
    }
  ],
  "bridge": {
    "body": "Sabit kalan tasarımlarla onları koruyan dönüşlerin oluşturduğu çiftleri iki yoldan say. Önce dönüş başına sabit tasarımları topla. Sonra aynı yörüngeye ait tasarımları grupla. Her yörüngenin toplam katkısı n olduğu için dönüş ortalamasının kökeni görülebilir.",
    "topics": [
      "Dönüş",
      "Yörünge",
      "Sabit diziliş"
    ]
  },
  "quiz": [
    {
      "question": "Kolye üzerindeki boncuk sayısı → 2. “0 adım dönüş” satırında hangi değeri bulursun?",
      "options": [
        "4 diziliş",
        "16 diziliş",
        "256 diziliş"
      ],
      "answer": 0,
      "explanation": "İki tek renkli tasarım ve bir karışık tasarım vardır. Karışığın iki sırası dönüşle birleşir. Sabit kalan dizilişlerin ortalaması 3. Yansımalar birleştirilmedi."
    },
    {
      "question": "Dönen İki Renkli Kolyeleri Saymak örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Tek renkli tasarımın bütün dönüşleri aynı kalır. Dönüş simetrisi arttıkça farklı görüntü sayısı azalabilir.",
        "Her tasarım n farklı görüntü oluşturur.",
        "Bir kolye döndürülebiliyorsa aynadaki biçimi de her zaman aynıdır."
      ],
      "answer": 0,
      "explanation": "Tek renkli tasarımın bütün dönüşleri aynı kalır. Dönüş simetrisi arttıkça farklı görüntü sayısı azalabilir. Bütün ham dizileri n'ye bölmek, her dizinin n farklı dönmüş görüntüsü olduğunu varsayar. Tek renkli kolye her dönüşte sabittir, düzenli yinelenen bazı desenlerin de az sayıda farklı görüntüsü vardır. Ayna görüntülerini birleştirmek istersen simetri kümesine yansımaları eklemelisin."
    },
    {
      "question": "Kolye üzerindeki boncuk sayısı → 8. “0 adım dönüş” satırında hangi değeri bulursun?",
      "options": [
        "4 diziliş",
        "256 diziliş",
        "16 diziliş"
      ],
      "answer": 1,
      "explanation": "Sekiz konum bağımsız olarak iki renkten birini alır. Özdeşlik dönüşü 256 dizinin hepsini korur. Sabit kalan dizilişlerin ortalaması 36. Yansımalar birleştirilmedi."
    }
  ],
  "next": [
    {
      "href": "de-bruijn-dongusu.html",
      "title": "Sekiz İşarette Bütün İkili Üçlüler",
      "why": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?"
    },
    {
      "href": "ramsey-ucgenleri.html",
      "title": "Altı Noktada Tek Renkli Üçgenler",
      "why": "Altı noktanın arasındaki her bağı kırmızı ya da mavi yaparsan tek renkli bir üçgenden kaçınabilir misin?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Cauchy–Frobenius önermesi",
      "url": "https://mathworld.wolfram.com/Cauchy-FrobeniusLemma.html",
      "note": "Bir grubun sabit bıraktığı desenlerin ortalamasıyla yörünge sayısının ilişkisini açıklar."
    },
    {
      "title": "MathWorld · Dönüşlere göre kolyeler",
      "url": "https://mathworld.wolfram.com/Necklace.html",
      "note": "Dönüşleri özdeş sayan kolye problemini yansımayı da birleştiren bilezikten ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
