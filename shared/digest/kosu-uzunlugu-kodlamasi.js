window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kosu-uzunlugu-kodlamasi"] = {
  "predict": "Dörderli üç grup ve sırayla değişen on iki renk aynı sayıda bayt tutar mı?",
  "transfer": {
    "prompt": "Birinci ve sonuncu kareler koyuysa kaç kayıt gerekir?",
    "answer": "Bir koyu, on açık ve bir koyu olmak üzere üç kayıt gerekir. Baş ve son aynı renkte olsa da düz satırda komşu sayılmaz."
  },
  "slug": "kosu-uzunlugu-kodlamasi",
  "title": "Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Tek bir pikselin yeri dosyanın boyunu değiştirir mi? On iki piksellik satırda koyu kareyi baştan sona taşı.",
  "hook": "Tek bir pikselin yeri dosyanın boyunu değiştirir mi? On iki açık renk kareden birini koyuya boyuyorsun. Koyu kare en başta da olsa ortada da olsa renk sayıları aynı. Soldan sağa yazman gereken kayıtlar da aynı mı?",
  "bigIdea": "Aynı simgenin yan yana yinelendiği bölüme koşu denir. Uzun bir koşuyu simge ve tekrar sayısıyla yazmak yer kazandırır. Aynı simgeye aradan sonra döndüğünde yeni kayıt gerekir.",
  "story": [
    "Bir dokuma tezgâhının tek satırlık deseninde A ve B simgeleri kullanılıyor. Ham kayıtta her hücre bir bayt. Yeni kayıtta her kesintisiz koşu için bir simge baytı ile bir sayaç baytı ayrılıyor. Tek simgeden oluşan on iki hücre kaç kayıt verir?",
    "Sayaç bir baytta tutuluyor ve bütün örnekler on iki simgeli. Uzun bir koşunun sayaç kapasitesini aşması veya dosyanın bir başlık taşıması gerekirse ek baytlar hesaba katılmalıdır. Bir çizimi satırlar veya sütunlar boyunca tara. Aynı piksellerin tarama yönüne göre neden farklı sayıda koşu oluşturduğunu yatay ve dikey çizgilerden oluşan iki küçük örnekle göster."
  ],
  "core": [
    {
      "heading": "İlk kaydı aç",
      "body": "İlk piksel geldiğinde önce rengini kaydeder, yanına bir yazarsın. Sonraki renk aynıysa sayı bir artar. Renk değiştiğinde eski sayı sabit kalır ve yeni bir kayıt başlatırsın.",
      "more": "Koşu",
      "further": [
        "<strong>Koşu</strong> Aynı simgenin kesintisiz tekrar ettiği bölüm. Koşu bir simge değişene kadar sürer. Böylece çıktı uzunluğu ham dizinin uzunluğuna değil koşu sayısının iki katına eşittir. Tekrarların yan yana gelip gelmediği sonucu doğrudan değiştirir."
      ]
    },
    {
      "heading": "İki değişimden üç koşuya",
      "body": "Ortadaki tek koyu kareden önce açık bir bölüm, sonra yine açık bir bölüm var. İki bölümün rengi aynı olsa bile konum bilgisi kaybolmasın diye ayrı ayrı yazman gerekir.",
      "more": "Sayaç",
      "further": [
        "<strong>Sayaç</strong> Bir koşudaki tekrar sayısını saklayan alan. Diziyi AA, BB, AA, BB, AA, BB biçiminde altı koşuya böl. Altı koşunun her biri iki bayt gerektirir. Toplam altı çarpı iki bayttır."
      ]
    },
    {
      "heading": "Kazanç eşiğini bul",
      "body": "On iki piksel ham olarak on iki bayt tutuyor. Kayıt başına iki bayt ayırınca altı koşu tam bu uzunluğu verir. Daha fazla koşu varsa kısa bir gösterim ararken dosyayı büyütmüş olursun.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Ham veri</strong> Kodlama uygulanmadan önceki temel simge dizisi. Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir. Sayaç bir baytta tutuluyor ve bütün örnekler on iki simgeli. Uzun bir koşunun sayaç kapasitesini aşması veya dosyanın bir başlık taşıması gerekirse ek baytlar hesaba katılmalıdır.",
        "<strong>undefined</strong>",
        "AABBAABBAABB dizisini saklarken ne kadar yer kazanılır?",
        "Diziyi AA, BB, AA, BB, AA, BB biçiminde altı koşuya böl.",
        "Altı koşunun her biri iki bayt gerektirir. Toplam altı çarpı iki bayttır.",
        "Çıktı da girdi de on iki bayttır. Bu diziliş tam başa baş noktasındadır."
      ]
    }
  ],
  "lab": {
    "intro": "Uzun koşulardan başlayıp tek tek değişen renklere geç. Kaydın ham veriyi geçtiği noktayı bul.",
    "experiments": [
      {
        "title": "Hepsi aynı",
        "predict": "On iki A için kaç sayaç gerekir?",
        "do": "“On iki simgenin dizilişi” ayarını AAAAAAAAAAAA olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 2. AAAAAAAAAAAA → A12. Her çift iki bayt.",
        "explain": "Tek uzun koşuyu göstermek için bir simge ve bir sayaç yeterlidir.",
        "id": "deney-on-iki-simgenin-dizilisi-aaaaaaaaaaaa"
      },
      {
        "title": "İkişerli gruplar",
        "predict": "Altı koşu ham gösterimden daha mı kısa olur?",
        "do": "“On iki simgenin dizilişi” ayarını AABBAABBAABB olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 12. AABBAABBAABB → A2 · B2 · A2 · B2 · A2 · B2. Her çift iki bayt.",
        "explain": "Her iki ham baytın yerine yine iki baytlık bir koşu kaydı geçer.",
        "id": "deney-on-iki-simgenin-dizilisi-aabbaabbaabb"
      },
      {
        "title": "Renkler sırayla",
        "predict": "Her piksel renk değiştirirse kaç bayt harcanır?",
        "do": "“On iki simgenin dizilişi” ayarını ABABABABABAB olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 24. ABABABABABAB → A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1. Her çift iki bayt.",
        "explain": "Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir.",
        "id": "deney-on-iki-simgenin-dizilisi-abababababab"
      }
    ]
  },
  "wow": [
    {
      "title": "Ham veri",
      "body": "Tek simgeden oluşan on iki hücre kaç kayıt verir? Tek uzun koşuyu göstermek için bir simge ve bir sayaç yeterlidir. AAAAAAAAAAAA → A12. Her çift iki bayt."
    },
    {
      "title": "Kayıpsız kodlama",
      "body": "İkişerli tekrarların olduğu satırda neden yer kazanılmaz? Her iki ham baytın yerine yine iki baytlık bir koşu kaydı geçer. AABBAABBAABB → A2 · B2 · A2 · B2 · A2 · B2. Her çift iki bayt."
    },
    {
      "title": "Başa baş noktası",
      "body": "Sürekli değişen satırda kaç sayaç yazılır? Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir. ABABABABABAB → A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1. Her çift iki bayt."
    }
  ],
  "worked": {
    "title": "Tek koyu piksel",
    "prompt": "Beşinci kare koyu, diğerleri açıksa kod kaç bayt tutar?",
    "steps": [
      "İlk dört açık kare tek kayıt yapar.",
      "Ardından bir koyu kare için ikinci kayıt açılır.",
      "Kalan yedi açık kare üçüncü kayıttır."
    ],
    "result": "Toplam üç kayıt altı bayt tutar. İlk kareyi koyu yapsaydık iki kayıt yeterdi."
  },
  "misconceptions": [
    {
      "myth": "İki renk kullanan her desen iyi sıkışır.",
      "truth": "Renk sayısı düşük olsa bile sürekli geçiş yapan bir desen çok sayıda kısa koşu içerir."
    },
    {
      "myth": "Aynı simgeler farklı sırada aynı kodlu boyutu verir.",
      "truth": "Simge sırası koşuların sayısını ve gereken sayaç sayısını değiştirir."
    }
  ],
  "glossary": [
    {
      "term": "Koşu",
      "definition": "Aynı simgenin kesintisiz tekrar ettiği bölüm."
    },
    {
      "term": "Sayaç",
      "definition": "Bir koşudaki tekrar sayısını saklayan alan."
    },
    {
      "term": "Ham veri",
      "definition": "Kodlama uygulanmadan önceki temel simge dizisi."
    },
    {
      "term": "Kayıpsız kodlama",
      "definition": "İlk dizinin bütünüyle geri kurulabildiği dönüşüm."
    },
    {
      "term": "Başa baş noktası",
      "definition": "Kodlu ve ham gösterimin eşit yer tuttuğu durum."
    }
  ],
  "bridge": {
    "body": "Bir çizimi satırlar veya sütunlar boyunca tara. Aynı piksellerin tarama yönüne göre neden farklı sayıda koşu oluşturduğunu yatay ve dikey çizgilerden oluşan iki küçük örnekle göster.",
    "topics": [
      "Koşu",
      "Sayaç",
      "Ham veri"
    ]
  },
  "quiz": [
    {
      "question": "Sekiz koşu, renk başına bir ve sayaç başına bir baytla kaç bayt eder?",
      "options": [
        "8 bayt",
        "16 bayt",
        "12 bayt"
      ],
      "answer": 1,
      "explanation": "Her koşuda iki bayt kullanılır. Sekiz koşu için toplam on altı bayt gerekir."
    },
    {
      "question": "Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İki renk kullanan her desen iyi sıkışır.",
        "Renk sayısı düşük olsa bile sürekli geçiş yapan bir desen çok sayıda kısa koşu içerir.",
        "Aynı simgeler farklı sırada aynı kodlu boyutu verir."
      ],
      "answer": 1,
      "explanation": "Renk sayısı düşük olsa bile sürekli geçiş yapan bir desen çok sayıda kısa koşu içerir. Sayaç bir baytta tutuluyor ve bütün örnekler on iki simgeli. Uzun bir koşunun sayaç kapasitesini aşması veya dosyanın bir başlık taşıması gerekirse ek baytlar hesaba katılmalıdır."
    },
    {
      "question": "On iki simgenin dizilişi → ABABABABABAB. “Sembol + sayaç çiftleri” satırında hangi değeri bulursun?",
      "options": [
        "2 bayt",
        "12 bayt",
        "24 bayt"
      ],
      "answer": 2,
      "explanation": "Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir. ABABABABABAB → A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1. Her çift iki bayt."
    }
  ],
  "next": [
    {
      "href": "huffman-onek-agaci.html",
      "title": "Huffman Ağacında Sıklık ve Kod Uzunluğu",
      "why": "Dört simgeyi ikişer bitle yazmak mümkünken bir simgeye üç bit ayırmak toplam iletiyi nasıl kısaltır?"
    },
    {
      "href": "base64-bloklari.html",
      "title": "Base64 Blokları ve Dolgu",
      "why": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?"
    }
  ],
  "sources": [
    {
      "title": "Canterbury Üniversitesi · Koşu uzunluklarıyla kodlama",
      "url": "https://www.csfieldguide.org.nz/en/chapters/coding-compression/run-length-encoding/",
      "note": "Bir simgenin ardışık tekrarlarını tek kayıtla gösterme fikrini etkinlik üzerinden tanıtır."
    },
    {
      "title": "Microsoft · Bitmap verisinde yinelenen renkleri kodlamak",
      "url": "https://learn.microsoft.com/en-us/windows/win32/gdi/bitmap-compression",
      "note": "Gerçek bir görüntü biçiminde tekrar sayacı ve renk değerinin nasıl birlikte taşındığını belgeler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Tek bir pikselin yeri dosyanın boyunu değiştirir mi?",
    "intro": "On iki açık renk kareden birini koyuya boyuyorsun. Koyu kare en başta da olsa ortada da olsa renk sayıları aynı. Soldan sağa yazman gereken kayıtlar da aynı mı?",
    "lens": "Bir boncuk öncekiyle aynı renkteyse son kutunun sayısını izle. Araya başka bir renk girince kutu sayısı nasıl değişiyor?",
    "practice": "Tek bir pikseli taşı",
    "takeaway": "Toplam renk sayısı yerine renk değişimlerini say. Boş olmayan tek satırda koşu sayısı değişim sayısından bir fazladır. Bu modelde her koşu iki bayttır."
  },
  "moments": {
    "Dörderli koşular": {
      "at": 500,
      "question": "İlk altı boncuktan sonra kaç kayıt açık?",
      "description": "Dört A ve iki B okundu. İki kayıt dört bayt tutuyor."
    },
    "Sırayla iki renk": {
      "at": 500,
      "question": "Altı boncukta kaç renk değişimi oldu?",
      "description": "Beş geçişin beşinde de renk değişti. Altı kayıt on iki bayt tutuyor."
    }
  }
};
