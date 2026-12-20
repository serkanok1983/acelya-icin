window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gray-kodu"] = {
  "slug": "gray-kodu",
  "predict": "Başlangıcı 7’den 3’e çektiğinde iki gösterimde değişen sütun sayıları nasıl etkilenir?",
  "transfer": {
    "prompt": "Düğmeyi son dilimden ilkine çevirdiğinde ne olur?",
    "answer": "İkili gösterim 1111’den 0000’a geçer. Gray etiketi 1000’den 0000’a gelir. Son sınırda da Gray diskinde tek halka değişir."
  },
  "title": "Gray Kodunda Komşu Sayaç Durumları",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "On altı konumlu bir düğme her adımda tek lambayı değiştirebilir mi? Seçili dilimden komşusuna geçerken kaç halkada rengin değiştiğine bak.",
  "hook": "On altı konumlu bir düğme her adımda tek lambayı değiştirebilir mi? Bir düğmenin altında açık ve kapalı alanlardan oluşan dört halka var. Düğmeyi çevirince dört algılayıcı bir sonraki dilimi okuyor. İki dilimin sınırında aynı anda kaç halkanın değiştiğine bakalım.",
  "bigIdea": "Bir konumun etiketi, konumun sayısal değerinden farklı bir amaç taşıyabilir. Yansıtılmış Gray kodunda ardışık etiketler tek bitte ayrılır. İkili sayılarda bir eklerken elde birkaç sütuna birden yayılabilir.",
  "story": [
    "Düğmenin dört halkasını dört ayrı algılayıcı okuyor. 0111’den 1000’e geçişte her halkada sınır var. Algılayıcılar bu sınırları farklı anlarda geçerse kısa süreliğine 0000 gibi bambaşka bir sözcük okuyabilirsin.",
    "Şimdi aynı iki konuma 0100 ve 1100 etiketlerini ver. Yalnızca ilk halka değişiyor. Bu bitin eski ya da yeni değerini okursan karşına iki komşudan biri çıkar. Bu akıl yürütme, tek sınırı geçtiğini ve diğer bitlerde okuma hatası olmadığını varsayıyor."
  ],
  "core": [
    {
      "heading": "Bir adımın iki ölçüsü",
      "body": "7 ile 8 arasında sayı doğrusunda bir birim vardır. İkili yazımlarını karşılaştırınca 0111 ve 1000 görürsün. Dört basamağın dördü de değişir. Farklı basamak sayısına Hamming uzaklığı denir.",
      "more": "Sütunları eşleştir",
      "further": [
        "<strong>Sütunları eşleştir</strong> Her etiketi dört basamakla yaz. 3 için 0011, 4 için 0100 elde edersin. Soldaki sıfırlar eşleşir. Son üç sütunda farklı işaretler gördüğün için iki sözcük arasındaki uzaklık 3’tür."
      ]
    },
    {
      "heading": "Aynayla yeni bir sıra kur",
      "body": "Önce 0 ve 1 yaz. Ardına ters sırada 1 ve 0 ekle. İlk iki etiketin başına 0, son ikisinin başına 1 getir. Böylece 00, 01, 11, 10 sırasını kurarsın. Ortada yalnız eklediğin ilk basamak değişir.",
      "more": "Gray etiketini üret",
      "further": [
        "<strong>Gray etiketini üret</strong> İkili gösterimin bir kopyasını bir basamak sağa kaydır. Soldaki boşluğa 0 yaz ve en sağdan taşan biti at. 0011’in kopyası 0001 olur. İki satırı sütun sütun karşılaştır. Farklı bitler için 1, eşit bitler için 0 yazınca 0010 çıkar. Bu işlem XOR adını taşır."
      ]
    },
    {
      "heading": "Birden çok geçişi ayır",
      "body": "Dört halka aynı sınırda değişirken algılayıcılardan biri ötekilerden erken geçebilir. O anda eski ve yeni bitlerin karışımı okunabilir. Yalnız bir halka değişirse öbür üçü iki komşunun da ortak bilgisini taşır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Elde nereye gitti?</strong> Bir eklediğinde sağ uçtaki ardışık 1’ler ve onların hemen solundaki 0 tersine döner. Gray etiketinin her biti, o basamakla sol komşusunun farklı olup olmadığını bildirir. İkisi birlikte tersine dönerse aralarındaki ilişki korunur. Yalnızca değişen bölgenin sol sınırında tek bir bit tersine döner. En soldaki basamağın komşusunu 0 kabul et.",
        "<strong>undefined</strong>",
        "İkili sayacın 7’den 8’e geçtiğini biliyorsun. Gray etiketlerinin hangi basamakta ayrılacağını nasıl bulursun?",
        "7’yi 0111 biçiminde yaz ve sağa kaydırılmış kopyası 0011 ile karşılaştır. Yalnız soldan ikinci sütun farklı. Etiket 0100 olur.",
        "8 için 1000 ile 0100’ü karşılaştır. İlk iki sütun farklı olduğu için etiket 1100 olur.",
        "0100 ile 1100’ü alt alta yazınca yalnız ilk sütun ayrılır. Dört lambanın değiştiği ikili geçişi, tek lambanın değiştiği bir geçiş olarak kodladın."
      ]
    }
  ],
  "lab": {
    "intro": "Düğmenin farklı sınırlarını dene. Tek değişimin hep aynı halkada olup olmadığına bak.",
    "experiments": [
      {
        "id": "deney-gecisten-onceki-sayac-degeri-0",
        "title": "Sıfırdan çıkış",
        "predict": "İlk iki konum hangi basamakta birbirinden ayrılır?",
        "do": "Başlangıç değerini 0 yap. İki satırda da sağ uçtaki işareti izle.",
        "observe": "İkili gösterim ve Gray kodu aynı adımı atar. 0000, her ikisinde de 0001 olur.",
        "explain": "Sağdaki sıfırı bire çevirmek yeterli. Bir adımın aynı görünmesi diğer adımlarda da aynı sonucu alacağını göstermez."
      },
      {
        "id": "deney-gecisten-onceki-sayac-degeri-7",
        "title": "Dört lamba birden",
        "predict": "İkili satırda bütün lambalar değiştiğinde Gray satırında hangi lamba değişir?",
        "do": "Başlangıcı 7’ye getir. Sağdan sola ilerleyerek önce ikili satırı, ardından Gray satırını oku.",
        "observe": "0111 → 1000 geçişinde dört, 0100 → 1100 geçişinde bir sütun değişir.",
        "explain": "İkili sayımda üç tane 1 sıfırlanır. Elde, soldaki sıfırı bire dönüştürür. Gray kodunda ise son üç basamağın komşularıyla ilişkisi korunur."
      },
      {
        "id": "deney-gecisten-onceki-sayac-degeri-14",
        "title": "On dörtten on beşe",
        "predict": "Son iki konumda her gösterim kaç basamağı değiştirir?",
        "do": "14’ü seç. Yediden sekize geçişte gördüğün işaretlerden kaçının burada da değiştiğini say.",
        "observe": "İkili satırda 1110 → 1111, Gray satırında 1001 → 1000 geçişini görürsün.",
        "explain": "İki satırda da yalnız son bit değişir. Birinde 0’dan 1’e, ötekinde 1’den 0’a geçmesi uzaklığı etkilemez."
      }
    ]
  },
  "wow": [
    {
      "title": "Etiketin sayı değeri",
      "body": "Gray satırında gördüğün 0100, olağan ikili sistemde 4 eder. Düğme ise 7’dedir. Konumu bulmak için etiketi üretirken kullandığın kuralı tersine çevirmelisin."
    },
    {
      "title": "Kodu soldan çöz",
      "body": "Gray etiketin 0100 olsun. İlk biti kopyala. Sonraki her 1, az önce yazdığın biti ters çevirmeni, her 0 ise yinelemeni söyler. Sırayla 0, 1, 1, 1 yazarsın. Sonuç 7’dir."
    },
    {
      "title": "Yakınlık tek yönlü bir ipucu",
      "body": "Gray kodunda 0 ve 3 konumlarının etiketleri 0000 ve 0010’dur. Aralarında yalnız bir bit fark var. Demek ki etiketlerin bir bitte ayrılması konumların ardışık olduğunu kanıtlamaz."
    }
  ],
  "worked": {
    "title": "Yediden sekize",
    "prompt": "İki farklı diskte 7 ile 8 sınırında kaç halka değişir?",
    "steps": [
      "İkili etiketleri alt alta yaz. 0111 ve 1000 hiçbir sütunda aynı değil.",
      "Gray diskinde bu dilimlerin etiketleri 0100 ve 1100.",
      "Son üç sütun iki Gray etiketinde de 100 kalır."
    ],
    "result": "İkili diskte dört halka, Gray diskinde yalnız en dıştaki halka değişir."
  },
  "misconceptions": [
    {
      "myth": "Gray kodunda artan sayılar olağan ikili değer sırasıyla okunabilir.",
      "truth": "Kod sözcükleri konumlara atanmış etiketlerdir. Sayı değerini bulmak için kod dönüşümü ya da bir eşleme gerekir."
    },
    {
      "myth": "Bir bit değişiyorsa her türlü okuma hatası düzeltilebilir.",
      "truth": "Komşu etiketler bilerek bir bit ayrılır. Bir bit hatası başka geçerli etikete dönüşebileceği için bu düzen tek başına hata düzeltmez."
    }
  ],
  "glossary": [
    {
      "term": "Gray kodu",
      "definition": "Ardışık etiketlerin yalnız bir bit konumunda ayrıldığı kod düzeni."
    },
    {
      "term": "Bit",
      "definition": "İki olası durumda bulunabilen ikili işaret."
    },
    {
      "term": "XOR",
      "definition": "İki bitin değerleri farklı olduğunda bir, aynı olduğunda sıfır veren işlem."
    },
    {
      "term": "Sağa kaydırma",
      "definition": "Bit dizisini bir konum sağa taşıyıp boşalan üst konuma sıfır koyma işlemi."
    },
    {
      "term": "Hamming uzaklığı",
      "definition": "Eşit uzunluktaki iki dizinin farklı olduğu konumların sayısı."
    }
  ],
  "bridge": {
    "body": "Dört bitlik bütün sözcükleri dört boyutlu küpün köşeleri say. Aralarında tek bit fark olan köşeleri birleştir. Gray sırası her köşeyi bir kere ziyaret eden bir yol çizer; yolun kapanıp kapanmadığını son ve ilk etiketi karşılaştırarak sınayabilirsin.",
    "topics": [
      "Gray kodu",
      "Bit",
      "XOR"
    ]
  },
  "quiz": [
    {
      "question": "Gray etiketleri 0011 ve 0110 olan iki dilim komşu olabilir mi?",
      "options": [
        "Evet, ikisinde de iki lamba yanıyor.",
        "Hayır, iki basamak değişiyor.",
        "Evet, ikisi de 0 ile başlıyor."
      ],
      "answer": 1,
      "explanation": "Soldan ikinci ve dördüncü basamaklar farklı. Komşu Gray etiketlerinde yalnız bir basamak değişir."
    },
    {
      "question": "Gray Kodunda Komşu Sayaç Durumları örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Gray kodunda artan sayılar olağan ikili değer sırasıyla okunabilir.",
        "Kod sözcükleri konumlara atanmış etiketlerdir. Sayı değerini bulmak için kod dönüşümü ya da bir eşleme gerekir.",
        "Bir bit değişiyorsa her türlü okuma hatası düzeltilebilir."
      ],
      "answer": 1,
      "explanation": "Kod sözcükleri konumlara atanmış etiketlerdir. Sayı değerini bulmak için kod dönüşümü ya da bir eşleme gerekir. Bir bitlik komşuluk yalnız bu sıralamadaki ardışık konumlar için güvence verir. Okuyucu birden çok konumu atlarsa birden çok bit değişebilir. Gray etiketi olağan ikili değer gibi yorumlanırsa konum numarası karıştırılabilir."
    },
    {
      "question": "Geçişten önceki sayaç değeri → 14. “İkili sayaçta değişen bit” satırında hangi değeri bulursun?",
      "options": [
        "4 bit",
        "2 bit",
        "1 bit"
      ],
      "answer": 2,
      "explanation": "İkili kodda yalnız birler biti döner. Gray komşuluğu da tek değişim gerektirir. Sayaç 1110 → 1111. Gray 1001 → 1000."
    }
  ],
  "next": [
    {
      "href": "ikinin-tumleyeni.html",
      "title": "Dört Bitte İkinin Tümleyeni",
      "why": "Bir sayaç 0111’den 1000’e geçtiğinde neden bir okuyucu sekiz, başka bir okuyucu eksi sekiz görür?"
    },
    {
      "href": "de-bruijn-dongusu.html",
      "title": "Sekiz İşarette Bütün İkili Üçlüler",
      "why": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Yansımalı Gray kodu",
      "url": "https://mathworld.wolfram.com/GrayCode.html",
      "note": "Ardışık sözcükleri bir bit konumunda farklı olan ikili kodları örnekler."
    },
    {
      "title": "NIST · Gray kodunun tanımı",
      "url": "https://xlinux.nist.gov/dads/HTML/graycode.html",
      "note": "Komşu kodlar arasındaki tek bit farkını ve kodun kullanım alanını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "On altı konumlu bir düğme her adımda tek lambayı değiştirebilir mi?",
    "intro": "Bir düğmenin altında açık ve kapalı alanlardan oluşan dört halka var. Düğmeyi çevirince dört algılayıcı bir sonraki dilimi okuyor. İki dilimin sınırında aynı anda kaç halkanın değiştiğine bakalım.",
    "lens": "Her sütunda üstteki ve alttaki lambayı karşılaştır. İkili sayıdaki son üç basamak sıfırlanırken Gray satırında kaç ok gördüğünü say.",
    "practice": "Döner diski oku",
    "takeaway": "Bir sınırdaki değişimi ölçmek için iki etiketi alt alta yaz ve farklı sütunları say. Diskin son diliminden ilkine geçerken de aynı ölçüyü kullan."
  },
  "moments": {
    "7 ve 8": {
      "at": 980,
      "question": "Gray satırında tek ok hangi sütunda kaldı?",
      "description": "0100 ile 1100 arasında yalnız en soldaki basamak değişir."
    },
    "3 ve 4": {
      "at": 980,
      "question": "İkili satırdaki kaç sütun değişmeden kaldı?",
      "description": "0011’den 0100’a geçerken yalnız en soldaki 0 korunur."
    }
  }
};
