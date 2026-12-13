window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sefer-tarifesi-ve-seyir-defteri"] = {
  "slug": "sefer-tarifesi-ve-seyir-defteri",
  "title": "Sefer Tarifesi ile Seyir Defteri",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir iskelenin eski ulaşım düzenini anlatırken günlük tarife ile gemide tutulan seyir kaydına rastlıyorsun. Tarifede yazan saatle kaptanın kayıt saati farklıysa gecikmeyi hangi iki değerle hesaplarsın?",
  "hook": "Kuzey İskelesi’nde vapurun tarifesi 09.10’u gösteriyor. Seyir defterinde halatların alındığı an yazılı. Bu iki zamanı karşılaştırarak yolcuların erken mi, geç mi hareket ettiğini nasıl sınarsın?",
  "predict": "Halat kaydına göre vapur tarifeden kaç dakika önce ya da sonra kalkar?",
  "transfer": {
    "prompt": "Bir geminin tarifesinde kalkış 23.55, seyir defterinde kalkış ertesi gün 00.08 görünüyor. İki kaydın aynı sefere ait olduğunu doğruladıktan sonra gecikmeyi nasıl hesaplarsın?",
    "answer": "İki kaydın aynı saat dilimini ve aynı kalkış anını esas aldığını kontrol et. Gece yarısına kadar 5, ertesi gün de 8 dakika geçmiştir. Tarihleri hesaba kattığında gecikmeyi 13 dakika bulursun."
  },
  "bigIdea": "Aynı gün, yön ve iskele için seyir defterindeki kalkış saatinden tarifedeki saati çıkar. Halatların alınmasını kalkış saydığımız bu örnekte pozitif fark gecikme, negatif fark erken hareket demektir. Tek seferden haftalık bir gecikme ortalaması çıkarılamaz.",
  "story": [
    "Bir iskelenin eski ulaşım düzenini anlatırken günlük tarife ile gemide tutulan seyir kaydına rastlıyorsun. Bir belge yolcunun bekleyebileceği saati düzenler, öteki belirli bir seferde görülen zamanı bildirir. Aynı tarihe, yöne ve iskeleye bakmak iki belgenin karşılaştırılmasını sağlar.",
    "“Salı / Kuzey İskelesi / planlı kalkış 09.10” “Salı / Kuzey İskelesi / halatlar alındı 09.22” İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir. Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
  ],
  "core": [
    {
      "heading": "Tarife",
      "body": "Planlanmış seferin güzergâh ve saatlerini yolculara bildiren çizelge. 09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur. Gecikme ölçütüne temel olacak beklenen zaman tarifeden gelir. Mevsimlik değişiklik veya başka yönün saatini kullanmak karşılaştırmayı bozar."
    },
    {
      "heading": "Seyir kaydı",
      "body": "Belirli bir yolculukta oluşan olay ve zamanların tutulan dökümü. Kayıt aynı kalkış olayını temsil ediyorsa saat farkı on iki dakikadır. İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir."
    },
    {
      "heading": "Olay tanımı",
      "body": "Bir zaman damgasının hangi somut eylemi gösterdiğini belirleyen ölçüt. Yolcu inişinin bitişi başka bir işlemin sonudur. Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Basılı tarife · ilk okuma",
        "predict": "Tarifede yazan saatle kaptanın kayıt saati farklıysa gecikmeyi hangi iki değerle hesaplarsın?",
        "do": "“Basılı tarife” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur.",
        "explain": "Gecikme ölçütüne temel olacak beklenen zaman tarifeden gelir. Mevsimlik değişiklik veya başka yönün saatini kullanmak karşılaştırmayı bozar."
      },
      {
        "title": "Sefer kaydı · karşılaştırma",
        "predict": "“Sefer kaydı” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? 09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur.",
        "do": "“Sefer kaydı” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Kayıt aynı kalkış olayını temsil ediyorsa saat farkı on iki dakikadır.",
        "explain": "İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir."
      },
      {
        "title": "Olay tanımı · sınır",
        "predict": "Aynı gün kentteki bütün vapurların geciktiğini bu iki saatten çıkarabilir misin?",
        "do": "Hangi iskelenin ve hangi günün geçtiğini işaretle. Başka seferler için gözlenen kalkış sayısını say.",
        "observe": "Ölçülebilen fark yalnız kuzey iskelesindeki salı seferinin on iki dakikasıdır. Başka sefer gözlemi yoktur.",
        "explain": "Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Basılı tarife",
      "body": "09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur. Gecikme ölçütüne temel olacak beklenen zaman tarifeden gelir. Mevsimlik değişiklik veya başka yönün saatini kullanmak karşılaştırmayı bozar."
    },
    {
      "title": "Sefer kaydı",
      "body": "Kayıt aynı kalkış olayını temsil ediyorsa saat farkı on iki dakikadır. İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte tarife",
    "prompt": "Çizelgede varış 14.40, defterde yanaşma 14.47 ve yolcu inişinin bitişi 14.55. Varış gecikmesi hangisidir?",
    "steps": [
      "Planlı varışla yanaşma aynı olay olarak tanımlanmışsa 14.47'yi kullan.",
      "Yolcu inişinin bitişi başka bir işlemin sonudur."
    ],
    "result": "Varış farkı yedi dakikadır; on beş dakika hesabı iniş süresini de içine alır."
  },
  "misconceptions": [
    {
      "myth": "Planlı hareket saatini gerçekleşmiş kalkış gibi saymak.",
      "truth": "Gecikme ölçütüne temel olacak beklenen zaman tarifeden gelir. Mevsimlik değişiklik veya başka yönün saatini kullanmak karşılaştırmayı bozar. Varış farkı yedi dakikadır; on beş dakika hesabı iniş süresini de içine alır."
    },
    {
      "myth": "Bir seferin gecikmesini hat ortalaması diye vermek.",
      "truth": "İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir. Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Tarife",
      "definition": "Planlanmış seferin güzergâh ve saatlerini yolculara bildiren çizelge."
    },
    {
      "term": "Seyir kaydı",
      "definition": "Belirli bir yolculukta oluşan olay ve zamanların tutulan dökümü."
    },
    {
      "term": "Olay tanımı",
      "definition": "Bir zaman damgasının hangi somut eylemi gösterdiğini belirleyen ölçüt."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Tarife",
      "Seyir kaydı",
      "Olay tanımı"
    ],
    "body": [
      "“Sefer Tarifesi ile Seyir Defteri” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Çizelgede varış 14.40, defterde yanaşma 14.47 ve yolcu inişinin bitişi 14.55. Varış gecikmesi hangisidir? Yolcu inişinin bitişi başka bir işlemin sonudur. Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
    ]
  },
  "quiz": [
    {
      "question": "“Basılı tarife” ile “Sefer kaydı” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Planlı hareket saatini gerçekleşmiş kalkış gibi saymak",
        "Kayıt aynı kalkış olayını temsil ediyorsa saat farkı on iki dakikadır.",
        "Bir seferin gecikmesini hat ortalaması diye vermek"
      ],
      "answer": 1,
      "explanation": "İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir."
    },
    {
      "question": "Planlanmış seferin güzergâh ve saatlerini yolculara bildiren çizelge Bu tanım hangi terime ait?",
      "options": [
        "Seyir kaydı",
        "Olay tanımı",
        "Tarife"
      ],
      "answer": 2,
      "explanation": "Tarife bu örnekte şöyle izlenebilir: 09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur."
    },
    {
      "question": "Çizelgede varış 14.40, defterde yanaşma 14.47 ve yolcu inişinin bitişi 14.55. Varış gecikmesi hangisidir?",
      "options": [
        "Varış farkı yedi dakikadır; on beş dakika hesabı iniş süresini de içine alır.",
        "Bir seferin gecikmesini hat ortalaması diye vermek.",
        "Planlı hareket saatini gerçekleşmiş kalkış gibi saymak."
      ],
      "answer": 0,
      "explanation": "Planlı varışla yanaşma aynı olay olarak tanımlanmışsa 14.47'yi kullan. Yolcu inişinin bitişi başka bir işlemin sonudur."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "National Archives · Seyir defterlerini okumak",
      "url": "https://www.archives.gov/research/military/logbooks/naval-deck-logs",
      "note": "Belirli bir yolculuğun zamanlı olaylarını kaydeden defterlerin kapsamını gör."
    },
    {
      "title": "National Archives · Belge inceleme kılavuzları",
      "url": "https://www.archives.gov/education/lessons/worksheets",
      "note": "Belge türü, amaç, muhatap ve içeriği ayırt etmek için örnek çalışma yöntemleri."
    }
  ],
  "revision": "Aralık 2026"
};
