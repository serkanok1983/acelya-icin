window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gray-kodu"] = {
  "slug": "gray-kodu",
  "predict": "İki konum arasında geçerken her sayaçta kaç basamak değişecek?",
  "transfer": {
    "prompt": "Dairesel bir kadranda sekiz konumu üç bitlik yansıtılmış Gray koduyla etiketliyorsun. Son konumdan ilkine dönerken tek bit değişme kuralı bozulur mu?",
    "answer": "Son konumun ikili sayısı 111’dir. Bunu bir bit sağa kaymış biçimi 011 ile XOR işlemine sokunca Gray etiketi 100 olur. İlk etiket 000 olduğundan geçişte yalnızca soldaki bit değişir."
  },
  "title": "Gray Kodunda Komşu Sayaç Durumları",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir sayaç 7'den 8'e geçerken dört işaret birden değişiyor. Aynı sayıları tek bitlik geçişlerle sıralayabilir misin?",
  "hook": "Bir sayaç 7'den 8'e geçerken dört işaret birden değişiyor. Aynı sayıları tek bitlik geçişlerle sıralayabilir misin?",
  "bigIdea": "n sayısının Gray etiketi g(n) = n XOR (n sağa bir bit kaydırılmış) olur. İki etiketi yan yana yazıp farklı konumları say. Komşu Gray etiketleri bir konumda ayrılır; sıradan ikili sayımda elde aktarımı birden çok biti çevirebilir.",
  "story": [
    "Dört kanallı bir döner konum okuyucusu art arda gelen konumları dört bitlik etiketlerle gösteriyor. İlk kodlama olağan ikili sayı sistemi. İkinci kodlama yansıtmalı ikili Gray kodu. Bir konumdan sonrakine geçtiğinde etiketin kaç yerinin değiştiğini karşılaştır.",
    "Bir bitlik komşuluk yalnız bu sıralamadaki ardışık konumlar için güvence verir. Okuyucu birden çok konumu atlarsa birden çok bit değişebilir. Gray etiketi olağan ikili değer gibi yorumlanırsa konum numarası karıştırılabilir."
  ],
  "core": [
    {
      "heading": "Gray kodu",
      "body": "Ardışık etiketlerin yalnız bir bit konumunda ayrıldığı kod düzeni. n sayısının Gray etiketi g(n) = n XOR (n sağa bir bit kaydırılmış) olur. İki etiketi yan yana yazıp farklı konumları say. Komşu Gray etiketleri bir konumda ayrılır; sıradan ikili sayımda elde aktarımı birden çok biti çevirebilir."
    },
    {
      "heading": "Bit hesabı",
      "body": "İki olası durumda bulunabilen ikili işaret. İkili gösterimler 0111 ile 1000'dir. Dört konumun her birinin değiştiğini işaretle. Gray dönüşümü 0111 XOR 0011 = 0100 ve 1000 XOR 0100 = 1100 verir."
    },
    {
      "heading": "XOR işlemi",
      "body": "İki bitin değerleri farklı olduğunda bir, aynı olduğunda sıfır veren işlem. İkili kodda yalnız birler biti döner. Gray komşuluğu da tek değişim gerektirir. Bir bitlik komşuluk yalnız bu sıralamadaki ardışık konumlar için güvence verir. Okuyucu birden çok konumu atlarsa birden çok bit değişebilir. Gray etiketi olağan ikili değer gibi yorumlanırsa konum numarası karıştırılabilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Geçişten önceki sayaç değeri ayarını değiştirince “Değişen bit sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Geçişten önceki sayaç değeri · 0",
        "predict": "Sıfırdan bire geçince iki yöntem kaç işaret değiştirir?",
        "do": "“Geçişten önceki sayaç değeri” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İkili sayaçta değişen bit = 1 / Gray kodunda değişen bit = 1. Sayaç 0000 → 0001. Gray 0000 → 0001.",
        "explain": "Her ikisi de 0000'dan 0001'e gider, tek geçişte ayrım görünmez."
      },
      {
        "title": "Geçişten önceki sayaç değeri · 7",
        "predict": "Yediden sekize geçişte ikili sayacın değişim sayısı neden en büyüktür?",
        "do": "“Geçişten önceki sayaç değeri” ayarını 7 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İkili sayaçta değişen bit = 4 / Gray kodunda değişen bit = 1. Sayaç 0111 → 1000. Gray 0100 → 1100.",
        "explain": "Üç düşük bitin hepsi sıfırlanırken üst bite elde taşınır. Dört konum değişir."
      },
      {
        "title": "Geçişten önceki sayaç değeri · 14",
        "predict": "On dörtten on beşe geçişte iki değişim sayısı eşit midir?",
        "do": "“Geçişten önceki sayaç değeri” ayarını 14 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İkili sayaçta değişen bit = 1 / Gray kodunda değişen bit = 1. Sayaç 1110 → 1111. Gray 1001 → 1000.",
        "explain": "İkili kodda yalnız birler biti döner. Gray komşuluğu da tek değişim gerektirir."
      }
    ]
  },
  "wow": [
    {
      "title": "XOR işlemi",
      "body": "Sıfırdan bire geçince iki yöntem kaç işaret değiştirir? Her ikisi de 0000'dan 0001'e gider, tek geçişte ayrım görünmez. Sayaç 0000 → 0001. Gray 0000 → 0001."
    },
    {
      "title": "Sağa kaydırma",
      "body": "Yediden sekize geçişte ikili sayacın değişim sayısı neden en büyüktür? Üç düşük bitin hepsi sıfırlanırken üst bite elde taşınır. Dört konum değişir. Sayaç 0111 → 1000. Gray 0100 → 1100."
    },
    {
      "title": "Hamming uzaklığı",
      "body": "On dörtten on beşe geçişte iki değişim sayısı eşit midir? İkili kodda yalnız birler biti döner. Gray komşuluğu da tek değişim gerektirir. Sayaç 1110 → 1111. Gray 1001 → 1000."
    }
  ],
  "worked": {
    "prompt": "Dört bitlik sayaçta 7'den 8'e geçişi iki kodda karşılaştır.",
    "steps": [
      "İkili gösterimler 0111 ile 1000'dir. Dört konumun her birinin değiştiğini işaretle.",
      "Gray dönüşümü 0111 XOR 0011 = 0100 ve 1000 XOR 0100 = 1100 verir."
    ],
    "result": "Gray geçişinde yalnız en soldaki bit değişir. Aynı fiziksel komşuluk iki farklı etiket düzeniyle gösterilmiştir."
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
      "question": "Geçişten önceki sayaç değeri → 0. “İkili sayaçta değişen bit” satırında hangi değeri bulursun?",
      "options": [
        "4 bit",
        "1 bit",
        "2 bit"
      ],
      "answer": 1,
      "explanation": "Her ikisi de 0000'dan 0001'e gider, tek geçişte ayrım görünmez. Sayaç 0000 → 0001. Gray 0000 → 0001."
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
  "revision": "Aralık 2026"
};
