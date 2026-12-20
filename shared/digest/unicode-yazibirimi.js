window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["unicode-yazibirimi"] = {
  "predict": "Aksanlı e ile kadın yazılımcı emojisi birer işaretken kod noktası sayıları da eşit mi?",
  "transfer": {
    "prompt": "Aksanlı harfi e ve birleşen aksanla yazarak aynı yere gidersen ne değişir?",
    "answer": "Bir kod noktası ve bir UTF-16 birimi eklenir. İmleç yine üç işaret geçer. Bellekte sekizinci birimin sonuna gelmiş olur."
  },
  "slug": "unicode-yazibirimi",
  "title": "Bir Harfi Kaç Birimde Sayarız?",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İmleç bir adımda nasıl beş birim ilerler? İmleci dört işaret boyunca ilerlet.",
  "hook": "İmleç bir adımda nasıl beş birim ilerler? Bir metin kutusuna A harfi, aksanlı e, bir emoji ve Z yazdın. Ok tuşuyla her adımda ekrandaki bir işareti geçiyorsun. Metnin bellekteki konumu da hep bir mi artar?",
  "bigIdea": "Yazıyı okurken bir arada algıladığımız işaret, birden çok Unicode kod noktasından oluşabilir. UTF-16 gösteriminde bazı kod noktaları da iki birim tutar. Her sayım farklı bir soruyu yanıtlar.",
  "story": [
    "Bir müze, ziyaretçinin adını yazdığı yaka kartına uzunluk sınırı koyacak. Bir klavye aksanlı harfi tek kod noktasıyla, öteki harf ve birleşen aksanla gönderiyor. İki ziyaretçi de ekranda aynı harfi görüyor.",
    "Yazıbirim sınırları Unicode’un bölümleme kurallarına göre bulunur. Ekrandaki tipografik görünüm yazı tipine bağlıdır. Bir kümenin piksel genişliğini, UTF-16 uzunluğundan ya da kod noktası sayısından çıkaramazsın."
  ],
  "core": [
    {
      "heading": "Kod noktasını oku",
      "body": "Unicode her kod noktasına sayısal bir değer verir. Aksanlı é tek bir kod noktasıyla yazılabilir. Aynı görünüşü e harfinin ardından birleştirici bir aksan getirerek de elde edebilirsin.",
      "more": "Kod noktası",
      "further": [
        "<strong>Kod noktası</strong> Unicode kod uzayında bir konum. UTF-16 bazı kod noktalarını iki kod birimiyle temsil eder. Bir yazıbirim kümesi ise kullanıcıya tek işaret gibi görünen bir diziyi bir araya getirir. Kesme ve imleç hareketi için hangi birimin sayıldığı önemlidir."
      ]
    },
    {
      "heading": "Bellekteki birimi say",
      "body": "UTF-16’da bir kod birimi 16 bittir. Örneğin A bir birim kullanır. Bilgisayar simgesinin tek kod noktası iki birime yayılır. Bu ikilinin ortasından bölersen simgeyi tek parça olarak koruyamazsın.",
      "more": "Kod birimi",
      "further": [
        "<strong>Kod birimi</strong> Bir kodlama biçiminin işlediği temel sayısal birim. Kadın ve bilgisayar simgeleri ayrı ayrı iki kod birimiyle temsil edilir. Aralarındaki sıfır genişlikli birleştirici bir kod noktası ve bir UTF-16 birimidir."
      ]
    },
    {
      "heading": "Görünür sınırı seç",
      "body": "Kadın ve bilgisayar simgeleri arasındaki görünmez bağlayıcı onları tek bir yazıbirim kümesi yapar. Bir metin düzenleyicide imlecin bu kümenin tamamını geçmesi beklenir. Bu yüzden kullanıcıya gösterilecek uzunluk için yalnız bellek birimlerini saymak yetmez.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Yazıbirim kümesi</strong> Metin bölümleme kurallarının birlikte tuttuğu işaret dizisi. Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir. Yazıbirim sınırları Unicode’un bölümleme kurallarına göre bulunur. Ekrandaki tipografik görünüm yazı tipine bağlıdır. Bir kümenin piksel genişliğini, UTF-16 uzunluğundan ya da kod noktası sayısından çıkaramazsın.",
        "<strong>undefined</strong>",
        "Kadın teknoloji uzmanı emojisi neden beş UTF-16 birimi tutuyor?",
        "Kadın ve bilgisayar simgeleri ayrı ayrı iki kod birimiyle temsil edilir.",
        "Aralarındaki sıfır genişlikli birleştirici bir kod noktası ve bir UTF-16 birimidir.",
        "Toplam beş kod birimi, üç kod noktası ve bir yazıbirim kümesi vardır."
      ]
    }
  ],
  "lab": {
    "intro": "Her örnekte önce yazıbirim kümesini, ardından kod noktalarını ve UTF-16 birimlerini say.",
    "experiments": [
      {
        "title": "Tek parça",
        "predict": "Tek kod noktalı é için üç sayaç da bir gösterir mi?",
        "do": "“Ekranda görünen işaret” ayarını é · tek kod noktası olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "UTF-16 kod birimi = 1 / Unicode kod noktası = 1 / Yazıbirim kümesi = 1. İşaret é · U+00E9.",
        "explain": "Temel düzlemdeki tek harf tek UTF-16 biriminde temsil edilir.",
        "id": "deney-ekranda-gorunen-isaret-e-tek-kod-noktasi"
      },
      {
        "title": "Aksanı ayır",
        "predict": "Aksanı ayrı yazınca kullanıcıya görünen işaret sayısı artar mı?",
        "do": "“Ekranda görünen işaret” ayarını e + birleşen aksan olarak seç. Sabit örnekle yan yana oku.",
        "observe": "UTF-16 kod birimi = 2 / Unicode kod noktası = 2 / Yazıbirim kümesi = 1. İşaret é · U+0065 U+0301.",
        "explain": "Bölümleme kuralı birleşen aksanı önceki harfle aynı kümede tutar.",
        "id": "deney-ekranda-gorunen-isaret-e-birlesen-aksan"
      },
      {
        "title": "Görünmez bağlantı",
        "predict": "İki simgeyi birleştiren bağlayıcı bellekte yer tutar mı?",
        "do": "“Ekranda görünen işaret” ayarını 👩‍💻 · birleşik emoji olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "UTF-16 kod birimi = 5 / Unicode kod noktası = 3 / Yazıbirim kümesi = 1. İşaret 👩‍💻 · U+1F469 U+200D U+1F4BB.",
        "explain": "Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir.",
        "id": "deney-ekranda-gorunen-isaret-birlesik-emoji"
      }
    ]
  },
  "wow": [
    {
      "title": "Yazıbirim kümesi",
      "body": "Tek kod noktalı é için üç sayaç hangi değerde buluşur? Temel düzlemdeki tek harf tek UTF-16 biriminde temsil edilir. İşaret é · U+00E9."
    },
    {
      "title": "Birleştirici",
      "body": "Harfle aksan ayrı geldiğinde hangi sayaç sabit kalır? Bölümleme kuralı birleşen aksanı önceki harfle aynı kümede tutar. İşaret é · U+0065 U+0301."
    },
    {
      "title": "Vekil çifti",
      "body": "Emojiyi iki UTF-16 kod birimi arasından kesip vekil çiftini ayırırsak ne olur? Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir. İşaret 👩‍💻 · U+1F469 U+200D U+1F4BB."
    }
  ],
  "worked": {
    "title": "İmleç üçüncü işarette",
    "prompt": "A, tek kod noktalı é ve kadın yazılımcı emojisini geçtin. Kaç UTF-16 birimi ilerledin?",
    "steps": [
      "İlk iki işaret birer birimden iki birim tutar.",
      "Kadın simgesi iki, bağlayıcı bir, bilgisayar simgesi iki birim tutar.",
      "Toplam 2 + 2 + 1 + 2 = 7 birim olur."
    ],
    "result": "Üç imleç adımı, beş kod noktası ve yedi UTF-16 birimi saydın."
  },
  "misconceptions": [
    {
      "myth": "Aynı görünen harfler bellekte aynı dizidir.",
      "truth": "Aksan tek kod noktasında ya da harfi izleyen ayrı bir kod noktasında saklanabilir."
    },
    {
      "myth": "Bir karakter sayacı ekran genişliğini verir.",
      "truth": "Yazı tipi ve dizgi, aynı uzunluktaki işaretler için farklı genişlikler üretebilir."
    }
  ],
  "glossary": [
    {
      "term": "Kod noktası",
      "definition": "Unicode kod uzayında bir konum."
    },
    {
      "term": "Kod birimi",
      "definition": "Bir kodlama biçiminin işlediği temel sayısal birim."
    },
    {
      "term": "Yazıbirim kümesi",
      "definition": "Metin bölümleme kurallarının birlikte tuttuğu işaret dizisi."
    },
    {
      "term": "Birleştirici",
      "definition": "Bazı işaretlerin birlikte gösterilmesini isteyen görünmez karakter."
    },
    {
      "term": "Vekil çifti",
      "definition": "UTF-16’da ek düzlemlerdeki bir kod noktasını taşıyan iki birim."
    }
  ],
  "bridge": {
    "body": "Bir metin düzenleyicide geri silme tuşunun davranışını tasarla. Birleşen işaretleri olan bir ad ile emojili bir başlık üzerinde hangi sınırda sileceğini gerekçelendir.",
    "topics": [
      "Kod noktası",
      "Kod birimi",
      "Yazıbirim kümesi"
    ]
  },
  "quiz": [
    {
      "question": "UTF-16’da iki kod birimi tutan tek bir simge kaç bit kullanır?",
      "options": [
        "16 bit",
        "8 bit",
        "32 bit"
      ],
      "answer": 2,
      "explanation": "Her birim 16 bit olduğundan iki birim 32 bit tutar."
    },
    {
      "question": "Bir Harfi Kaç Birimde Sayarız? örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Aynı görünen harfler bellekte aynı dizidir.",
        "Bir karakter sayacı ekran genişliğini verir.",
        "Aksan tek kod noktasında ya da harfi izleyen ayrı bir kod noktasında saklanabilir."
      ],
      "answer": 2,
      "explanation": "Aksan tek kod noktasında ya da harfi izleyen ayrı bir kod noktasında saklanabilir. Yazıbirim sınırları Unicode’un bölümleme kurallarına göre bulunur. Ekrandaki tipografik görünüm yazı tipine bağlıdır. Bir kümenin piksel genişliğini, UTF-16 uzunluğundan ya da kod noktası sayısından çıkaramazsın."
    },
    {
      "question": "Ekranda görünen işaret → 👩‍💻 · birleşik emoji. “UTF-16 kod birimi” satırında hangi değeri bulursun?",
      "options": [
        "5 UTF-16 birimi",
        "1 UTF-16 birimi",
        "2 UTF-16 birimi"
      ],
      "answer": 0,
      "explanation": "Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir. İşaret 👩‍💻 · U+1F469 U+200D U+1F4BB."
    }
  ],
  "next": [
    {
      "href": "base64-bloklari.html",
      "title": "Base64 Blokları ve Dolgu",
      "why": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?"
    },
    {
      "href": "ikinin-tumleyeni.html",
      "title": "Dört Bitte İkinin Tümleyeni",
      "why": "Bir sayaç 0111’den 1000’e geçtiğinde neden bir okuyucu sekiz, başka bir okuyucu eksi sekiz görür?"
    }
  ],
  "sources": [
    {
      "title": "Unicode Konsorsiyumu · Metin bölümleme",
      "url": "https://www.unicode.org/reports/tr29/",
      "note": "Genişletilmiş yazıbirim kümelerinin sınırlarının nasıl belirlendiğini tanımlar."
    },
    {
      "title": "Unicode Konsorsiyumu · Kodlama biçimleri ve terimler",
      "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-3/",
      "note": "Kod birimi, kod noktası ve UTF-16 biçiminin farklı sayma birimlerini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İmleç bir adımda nasıl beş birim ilerler?",
    "intro": "Bir metin kutusuna A harfi, aksanlı e, bir emoji ve Z yazdın. Ok tuşuyla her adımda ekrandaki bir işareti geçiyorsun. Metnin bellekteki konumu da hep bir mi artar?",
    "lens": "Üstte tek görünen işaretten aşağıdaki kod noktalarına uzanan çizgileri izle. Her kod noktasına kaç UTF-16 birimi ayrılıyor?",
    "practice": "İmleci birer işaret ilerlet",
    "takeaway": "Ekrandaki bir işareti silmekle bellekteki son birimi silmek farklı işlemlerdir. İmleci taşırken yazıbirim kümesinin, bellekte konum hesaplarken kod biriminin sınırlarını kullan."
  },
  "moments": {
    "e + aksan": {
      "at": 850,
      "question": "Aksan harften ayrılınca kaç kod noktası görüyorsun?",
      "description": "İki kod noktası var. Her biri tek UTF-16 birimiyle yazılıyor."
    },
    "Kadın yazılımcı": {
      "at": 850,
      "question": "İki simgenin arasında ne var? Üç kod noktası neden beş birim tutuyor?",
      "description": "Arada bir bağlayıcı var. Birim sayıları sırasıyla iki, bir ve ikidir."
    }
  }
};
