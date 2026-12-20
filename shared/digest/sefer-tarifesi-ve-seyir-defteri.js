window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sefer-tarifesi-ve-seyir-defteri"] = {
  "slug": "sefer-tarifesi-ve-seyir-defteri",
  "title": "Sefer Tarifesi ile Seyir Defteri",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Gece yarısını geçen bir seferde iki saati aynı eksene yerleştirip olayların eşleşmesini denetliyor.",
  "hook": "Tarifedeki vapur tam vaktinde kalktı mı? Kuzey İskelesi’nde bir yolcu 09.10’u gösteren tarifeyi saklamış. Kaptan ise halatların alındığı saati kaydetmiş. Vapurun gecikip gecikmediğine karar vermek için yan yana koyman gerekenler yalnızca iki saat mi?",
  "predict": "Gerçek kalkıştan tarifedeki saati çıkarırsan seçtiğin seferde farkın işareti ne olur?",
  "transfer": {
    "prompt": "Bir otobüsün tarifesinde varış 15.20, yolcunun biletinde iniş 15.25. Beş dakika geciktiğini söyleyebilir misin?",
    "answer": "Varış ile yolcunun araçtan inişi aynı an olmayabilir. Aynı durak ve seferin varış kaydını bulup tarifede belirtilen olayla karşılaştırırım."
  },
  "bigIdea": "Tarife yolcunun karşısına bir plan çıkarır. Seyir defteri belirli bir yolculuğun olaylarını kaydeder. İki zamanı karşılaştırmadan önce günün, yönün, iskelenin ve kalkışın nasıl tanımlandığının uyuştuğunu denetle.",
  "story": [
    "Bir iskelenin eski ulaşım düzenini anlatırken günlük tarife ile gemide tutulan seyir kaydına rastlıyorsun. Bir belge yolcunun bekleyebileceği saati düzenler, öteki belirli bir seferde görülen zamanı bildirir. Aynı tarihe, yöne ve iskeleye bakmak iki belgenin karşılaştırılmasını sağlar.",
    "“Salı / Kuzey İskelesi / planlı kalkış 09.10” “Salı / Kuzey İskelesi / halatlar alındı 09.22” İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir. Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir."
  ],
  "core": [
    {
      "heading": "Bir iskele, üç an",
      "body": "Biniş kapısının kapanmasını, son halatın alınmasını ve vapurun hareketini izle. Bu üç olay birbiri ardına gerçekleşebilir. Bir kaynak ilkini, öteki sonuncusunu tutuyorsa ölçtüğün farkın bir bölümü kalkış hazırlığının süresi olabilir."
    },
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
    "intro": "Salı gününün tarife satırıyla seyir defterindeki işlemi karşılaştır. Halatın alınmasını bu örnekte kalkış kabul ediyoruz.",
    "experiments": [
      {
        "title": "Planı bul",
        "predict": "Tarife tek başına yolcunun iskeleden ne zaman ayrıldığını söyler mi?",
        "do": "Basılı tarifede kalkış saatinin yanında gün ve iskele adını bul.",
        "observe": "09.10 o gün için vaat edilen kalkış saatidir. Tarifede tekil seferin gerçekten kalktığına dair kayıt yoktur.",
        "explain": "Gecikme ölçütüne temel olacak beklenen zaman tarifeden gelir. Mevsimlik değişiklik veya başka yönün saatini kullanmak karşılaştırmayı bozar.",
        "id": "deney-basili-tarife-ilk-okuma"
      },
      {
        "title": "Kaydı çıkar",
        "predict": "09.22’den 09.10’u çıkardığında işaretin artı olması ne anlatır?",
        "do": "Sefer kaydında halatların alınışını bul. Planlı saati bu zamandan çıkar.",
        "observe": "Kayıt aynı kalkış olayını temsil ediyorsa saat farkı on iki dakikadır.",
        "explain": "İki zamanın aynı saat sistemini ve aynı kalkış tanımını kullandığını denetle. İskeleye varışla halatın alınmasını karşılaştırmak başka bir bekleme süresi verir.",
        "id": "deney-sefer-kaydi-karsilastirma"
      },
      {
        "title": "Tek seferin sınırı",
        "predict": "Bu iki kayda dayanarak çarşamba seferini de gecikmiş sayabilir misin?",
        "do": "Hangi iskelenin ve hangi günün geçtiğini işaretle. Başka seferler için gözlenen kalkış sayısını say.",
        "observe": "Ölçülebilen fark yalnız kuzey iskelesindeki salı seferinin on iki dakikasıdır. Başka sefer gözlemi yoktur.",
        "explain": "Tek seferin on iki dakika gecikmesi bütün hattın genel dakikliğini göstermez. Bunun için farklı günlerde aynı kuralla toplanmış çok sayıda gerçek kalkış gerekir.",
        "id": "deney-olay-tanimi-sinir"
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
    "title": "Geceyi geçen vapur",
    "prompt": "Tarifede cuma 23.55 yazıyor. Aynı seferin kalkışı cumartesi 00.08 olarak kaydedilmiş. Farkı nasıl bulursun?",
    "steps": [
      "Gece yarısını bir ara durak say. 23.55’ten gece yarısına 5 dakika var.",
      "Ertesi gün geçen 8 dakikayı bu 5 dakikaya ekle."
    ],
    "result": "Vapur 13 dakika geç kalkmış. Saatlerdeki küçük sayıya bakarak erken kalktığını söylemek gün değişimini yok sayardı."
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
      "question": "Bir kayıtta 08.50’de yolcu alımı bitmiş. Kalkış tarifede 09.00. Neyi kontrol etmelisin?",
      "answer": 1,
      "options": [
        "Yolcuların bilet ücretini",
        "Kayıtların aynı olayı gösterip göstermediğini",
        "İki belgenin yazı tipini"
      ],
      "explanation": "Yolcu alımının sonu ile kalkış farklı anlar olabilir. Bu örnekte doğrudan on dakikalık erken kalkış çıkaramayız."
    },
    {
      "question": "Aynı sefer için kayıt eksi tarife farkı −4 dakika çıktı. Ne oldu?",
      "answer": 2,
      "options": [
        "Dört dakika gecikti",
        "Tam saatinde kalktı",
        "Dört dakika erken kalktı"
      ],
      "explanation": "Ölçülen saat tarifeden önce olduğu için çıkarma işlemi negatif sonuç verdi."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Tarifedeki vapur tam vaktinde kalktı mı?",
    "intro": "Kuzey İskelesi’nde bir yolcu 09.10’u gösteren tarifeyi saklamış. Kaptan ise halatların alındığı saati kaydetmiş. Vapurun gecikip gecikmediğine karar vermek için yan yana koyman gerekenler yalnızca iki saat mi?",
    "lens": "İki kadranda da 09.10’u bul. Seyir kaydının ibresi bu noktayı geçmiş mi, yoksa henüz oraya ulaşmamış mı?",
    "takeaway": "Aynı sefer ve aynı olay için kayıt saatinden planlanan saati çıkar. Eksi işaret erken kalkışı gösterir. Bir seferin farkı bütün hattın dakikliğini ölçmeye yetmez.",
    "practice": "Salı seferinin izini sür"
  },
  "moments": {
    "09.22": {
      "at": 880,
      "question": "09.10’u kaç dakika geçtin?",
      "description": "Saat ibrelerini aynı başlangıç anına göre karşılaştır."
    },
    "09.05": {
      "at": 880,
      "question": "Vapur tarifeyi bekledi mi?",
      "description": "Tarifedeki 09.10 ile defterdeki 09.05’in sırasına bak."
    }
  }
};
