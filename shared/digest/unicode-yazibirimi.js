window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["unicode-yazibirimi"] = {
  "predict": "Tek işareti parçalarına ayırdığında kaç kod noktası ve kaç UTF-16 birimi çıkacak?",
  "transfer": {
    "prompt": "İki harflik bir kutuya “gü” yazıyorsun. Ü harfini önce u, ardından birleştirici iki nokta yazarak oluşturunca kutu son işareti reddediyor. Sayaç neyi yanlış saymış olabilir?",
    "answer": "Ekranda iki harf görsen de bu yazımda üç kod noktası vardır. Sınırı iki kod noktasına uygularsan ü harfinin noktalarını dışarıda bırakırsın. Yazıbirim kümelerini sayarsan u ile üstündeki noktaları tek birim olarak korursun."
  },
  "slug": "unicode-yazibirimi",
  "title": "Bir Harfi Kaç Birimde Sayarız?",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir metin alanında tek bir işaret seçtiğin hâlde program neden iki ya da beş birim sayabilir?",
  "hook": "Bir metin alanında tek bir işaret seçtiğin hâlde program neden iki ya da beş birim sayabilir?",
  "bigIdea": "UTF-16 bazı kod noktalarını iki kod birimiyle temsil eder. Bir yazıbirim kümesi ise kullanıcıya tek işaret gibi görünen bir diziyi bir araya getirir. Kesme ve imleç hareketi için hangi birimin sayıldığı önemlidir.",
  "story": [
    "Bir müze, ziyaretçinin adını yazdığı yaka kartına uzunluk sınırı koyacak. Bir klavye aksanlı harfi tek kod noktasıyla, öteki harf ve birleşen aksanla gönderiyor. İki ziyaretçi de ekranda aynı harfi görüyor.",
    "Yazıbirim sınırları Unicode’un bölümleme kurallarına göre bulunur. Ekrandaki tipografik görünüm yazı tipine bağlıdır. Bir kümenin piksel genişliğini, UTF-16 uzunluğundan ya da kod noktası sayısından çıkaramazsın."
  ],
  "core": [
    {
      "heading": "Kod noktası",
      "body": "Unicode kod uzayında bir konum. UTF-16 bazı kod noktalarını iki kod birimiyle temsil eder. Bir yazıbirim kümesi ise kullanıcıya tek işaret gibi görünen bir diziyi bir araya getirir. Kesme ve imleç hareketi için hangi birimin sayıldığı önemlidir."
    },
    {
      "heading": "Kod birimi",
      "body": "Bir kodlama biçiminin işlediği temel sayısal birim. Kadın ve bilgisayar simgeleri ayrı ayrı iki kod birimiyle temsil edilir. Aralarındaki sıfır genişlikli birleştirici bir kod noktası ve bir UTF-16 birimidir."
    },
    {
      "heading": "Yazıbirim kümesi",
      "body": "Metin bölümleme kurallarının birlikte tuttuğu işaret dizisi. Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir. Yazıbirim sınırları Unicode’un bölümleme kurallarına göre bulunur. Ekrandaki tipografik görünüm yazı tipine bağlıdır. Bir kümenin piksel genişliğini, UTF-16 uzunluğundan ya da kod noktası sayısından çıkaramazsın."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Ekranda görünen işaret ayarını değiştirince “Sayılan birim” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Ekranda görünen işaret · é · tek kod noktası",
        "predict": "Tek kod noktalı é için üç sayaç hangi değerde buluşur?",
        "do": "“Ekranda görünen işaret” ayarını é · tek kod noktası olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "UTF-16 kod birimi = 1 / Unicode kod noktası = 1 / Yazıbirim kümesi = 1. İşaret é · U+00E9.",
        "explain": "Temel düzlemdeki tek harf tek UTF-16 biriminde temsil edilir."
      },
      {
        "title": "Ekranda görünen işaret · e + birleşen aksan",
        "predict": "Harfle aksan ayrı geldiğinde hangi sayaç sabit kalır?",
        "do": "“Ekranda görünen işaret” ayarını e + birleşen aksan olarak seç. Sabit örnekle yan yana oku.",
        "observe": "UTF-16 kod birimi = 2 / Unicode kod noktası = 2 / Yazıbirim kümesi = 1. İşaret é · U+0065 U+0301.",
        "explain": "Bölümleme kuralı birleşen aksanı önceki harfle aynı kümede tutar."
      },
      {
        "title": "Ekranda görünen işaret · 👩‍💻 · birleşik emoji",
        "predict": "Emojiyi iki UTF-16 kod birimi arasından kesip vekil çiftini ayırırsak ne olur?",
        "do": "“Ekranda görünen işaret” ayarını 👩‍💻 · birleşik emoji olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "UTF-16 kod birimi = 5 / Unicode kod noktası = 3 / Yazıbirim kümesi = 1. İşaret 👩‍💻 · U+1F469 U+200D U+1F4BB.",
        "explain": "Vekil çiftinin iki yarısını ayırmak geçersiz bir UTF-16 dizisi bırakabilir."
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
    "prompt": "Kadın teknoloji uzmanı emojisi neden beş UTF-16 birimi tutuyor?",
    "steps": [
      "Kadın ve bilgisayar simgeleri ayrı ayrı iki kod birimiyle temsil edilir.",
      "Aralarındaki sıfır genişlikli birleştirici bir kod noktası ve bir UTF-16 birimidir."
    ],
    "result": "Toplam beş kod birimi, üç kod noktası ve bir yazıbirim kümesi vardır."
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
      "question": "Ekranda görünen işaret → é · tek kod noktası. “UTF-16 kod birimi” satırında hangi değeri bulursun?",
      "options": [
        "2 UTF-16 birimi",
        "5 UTF-16 birimi",
        "1 UTF-16 birimi"
      ],
      "answer": 2,
      "explanation": "Temel düzlemdeki tek harf tek UTF-16 biriminde temsil edilir. İşaret é · U+00E9."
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
  "revision": "Aralık 2026"
};
