window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["diplomatik-ve-normallestirilmis-ceviriyazi"] = {
  "slug": "diplomatik-ve-normallestirilmis-ceviriyazi",
  "title": "Diplomatik ve Normalleştirilmiş Çevriyazı",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kaynağa yakın yazımı ve ortak dizin anahtarını ayrı ayrı arayıp eşleşen kayıtları sayıyor.",
  "hook": "“Mektep” araması “mekteb”i bulmalı mı? Bir okul arşivinde öğrenci “mektep” diye arıyor. Bir dil tarihçisi aynı kayıtta hangi sözcüklerin b ile bittiğini merak ediyor. Tek satırı ikisinin de işine yarayacak biçimde nasıl yayımlarsın?",
  "predict": "“Kapusu”nun sonundaki iki u ile “mekteb”in sonundaki b, seçtiğin aktarımda kalacak mı?",
  "transfer": {
    "prompt": "Bir dizin “mekteb” sözcüğünü “okul” anahtarıyla da buluyor. Bu işlem yalnız bir yazım değişikliği midir?",
    "answer": "“Mekteb” ile “mektep” arasında harf farkı var. “Okul” başka bir sözcük. Anlam ilişkisini ayrı bir dizin alanında gösterir, ilk aktarımı korurum."
  },
  "bigIdea": "Diplomatik aktarım, açıklanan yayın ilkeleri ölçüsünde kaynağın yazım özelliklerini korur. Normalleştirilmiş aktarım belirli biçimleri ortak bir yazıma getirir. Amaçlarını belirttiğinde ikisini aynı kayda bağlayabilirsin.",
  "story": [
    "Eski harfli bir belgenin yazım özelliklerini bugünkü bir çevriyazıda gösterdiğini düşün. Dil tarihçisi için belirleyici olan ayrıntı, yer adlarını arayan bir okurun işini yavaşlatabilir. İki yayım katmanı aynı kullanıcının iki ayrı sorusunu yanıtlayabilir.",
    "“Bugün mekteb kapusu önünde toplandık.” “Bugün mektep kapısı önünde toplandık.” Düzenlenmiş biçimi ayrı bir alanda tutmak hem arama sonuçlarını genişletir hem özgün yazıma geri dönme olanağı verir. Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir."
  ],
  "core": [
    {
      "heading": "İki okuru aynı kayıtta buluştur",
      "body": "Bir dizinde “kapusu” ile “kapısı” aynı arama başlığına bağlanabilir. Dil değişimini inceleyen okur ise bu başlığın altındaki biçimleri ayrı ayrı saymak ister. Her sonucun yanında ilk okunuşu gösterirsen arama kolaylığı harf bilgisini silmez."
    },
    {
      "heading": "Diplomatik aktarım",
      "body": "Kaynağın önceden belirtilmiş yazım ve düzen özelliklerini koruyan aktarım. “Mekteb” ve “kapusu” bu örnekte belgedeki yazımın aktarımını temsil eder. Diplomatik aktarımın ne kadar ayrıntıyı koruduğunu yayın ilkeleri belirler. Burada yalnız yazım farklarına odaklanılır."
    },
    {
      "heading": "Normalleştirme",
      "body": "Seçili yazım özelliklerini belirlenmiş ortak bir biçime getirme. “Mektep” ile “kapısı” bugünkü arama sözcükleriyle eşleşir. Olay ve söz dizimi korunur. Düzenlenmiş biçimi ayrı bir alanda tutmak hem arama sonuçlarını genişletir hem özgün yazıma geri dönme olanağı verir."
    },
    {
      "heading": "Arama anahtarı",
      "body": "Farklı yazımları birlikte bulmaya yarayan dizinleme biçimi. Belgedeki harf biçimini yalnız bu anahtarla değiştirmek özgün farkı siler. Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir."
    }
  ],
  "lab": {
    "intro": "İlk aktarımda son harfi ve iki ünlüyü işaretle. Sonra arama için düzenlenmiş biçimi aç, aynı sözcüklerdeki farkları bul.",
    "experiments": [
      {
        "title": "Harfleri kaydet",
        "predict": "“Mekteb” ve “kapusu” biçimlerini aynen aramak için hangi aktarımı seçersin?",
        "do": "Yazımı koruyan aktarımı aç. İki sözcüğü harflerini değiştirmeden yaz.",
        "observe": "“Mekteb” ve “kapusu” bu örnekte belgedeki yazımın aktarımını temsil eder.",
        "explain": "Diplomatik aktarımın ne kadar ayrıntıyı koruduğunu yayın ilkeleri belirler. Burada yalnız yazım farklarına odaklanılır.",
        "id": "deney-yazimi-koruyan-aktarim-ilk-okuma"
      },
      {
        "title": "Bugünkü biçime geç",
        "predict": "“Mektep” araması tam eşleşme istiyorsa hangi biçimi bulur?",
        "do": "Arama için düzenlenen kayıtta ilkinden farklı yazılmış iki sözcüğü bul.",
        "observe": "“Mektep” ile “kapısı” bugünkü arama sözcükleriyle eşleşir. Olay ve söz dizimi korunur.",
        "explain": "Düzenlenmiş biçimi ayrı bir alanda tutmak hem arama sonuçlarını genişletir hem özgün yazıma geri dönme olanağı verir.",
        "id": "deney-arama-icin-duzenleme-karsilastirma"
      },
      {
        "title": "Aramadan aslına",
        "predict": "Arama sonucunda “mektep” bulduğunda kaynakta da p yazıldığını söyleyebilir misin?",
        "do": "Okulu bildiren sözcükle “kapusu”nu iki aktarım arasında harf harf karşılaştır.",
        "observe": "“Mektep” araması normalleştirilmiş aktarımla eşleşir. İki aktarım arasındaki bağı korumak özgün “mekteb” biçimine de götürür.",
        "explain": "Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir.",
        "id": "deney-arama-anahtari-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Yazımı koruyan aktarım",
      "body": "“Mekteb” ve “kapusu” bu örnekte belgedeki yazımın aktarımını temsil eder. Diplomatik aktarımın ne kadar ayrıntıyı koruduğunu yayın ilkeleri belirler. Burada yalnız yazım farklarına odaklanılır."
    },
    {
      "title": "Arama için düzenleme",
      "body": "“Mektep” ile “kapısı” bugünkü arama sözcükleriyle eşleşir. Olay ve söz dizimi korunur. Düzenlenmiş biçimi ayrı bir alanda tutmak hem arama sonuçlarını genişletir hem özgün yazıma geri dönme olanağı verir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir."
    }
  ],
  "worked": {
    "title": "Dizinde iki kitap",
    "prompt": "A kaydında “kitab”, B kaydında “kitap” yazıyor. Tam sözcük aramasında “kitap” yazan biri hangi sonuçları görür?",
    "steps": [
      "İlk yazımları ararsan yalnız B eşleşir. A’nın son harfi farklıdır.",
      "İkisine de “kitap” arama anahtarını eklersen sonuç sayısı ikiye çıkar."
    ],
    "result": "İki kayıt buldun ama özgün satırda “kitap” yazan yine bir tane. Arama sonucuyla kaynaktaki yazım sıklığını karıştırma."
  },
  "misconceptions": [
    {
      "myth": "Normalleştirilmiş yazımdan özgün harfleri kesin olarak geri kurmak.",
      "truth": "Diplomatik aktarımın ne kadar ayrıntıyı koruduğunu yayın ilkeleri belirler. Burada yalnız yazım farklarına odaklanılır. Aktarılan biçimi ve normalleştirilmiş anahtarı ayrı sakla."
    },
    {
      "myth": "Bütün sözcükleri bugünkü eş anlamlılarıyla sessizce değiştirmek.",
      "truth": "Düzenlenmiş biçimi ayrı bir alanda tutmak hem arama sonuçlarını genişletir hem özgün yazıma geri dönme olanağı verir. Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir."
    }
  ],
  "glossary": [
    {
      "term": "Diplomatik aktarım",
      "definition": "Kaynağın önceden belirtilmiş yazım ve düzen özelliklerini koruyan aktarım."
    },
    {
      "term": "Normalleştirme",
      "definition": "Seçili yazım özelliklerini belirlenmiş ortak bir biçime getirme."
    },
    {
      "term": "Arama anahtarı",
      "definition": "Farklı yazımları birlikte bulmaya yarayan dizinleme biçimi."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Diplomatik aktarım",
      "Normalleştirme",
      "Arama anahtarı"
    ],
    "body": [
      "“Diplomatik ve Normalleştirilmiş Çevriyazı” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir dizinde “kitab” ve “kitap” için tek arama sonucu istiyorsun. Tarihsel biçimlerden de çalışılacak. Nasıl bir kayıt gerekir? Belgedeki harf biçimini yalnız bu anahtarla değiştirmek özgün farkı siler. Normalleştirme her zaman çeviri değildir. “Mektep” yerine “okul” yazmak, bu örnekte bir harf düzenlemesinin ötesinde sözcük seçimidir."
    ]
  },
  "quiz": [
    {
      "question": "Özgün satırdaki b ile p ayrımını saymak için hangi alan gerekir?",
      "answer": 1,
      "options": [
        "Yalnız ortak anahtar",
        "Yazımı koruyan aktarım",
        "Belgenin katalog numarası"
      ],
      "explanation": "Düzenlenmiş arama anahtarı iki biçimi birleştirebilir. Ayrımı saymak için kaynağa yakın okumaya dönmek gerekir."
    },
    {
      "question": "İki aktarımı aynı kayda bağlamak ne sağlar?",
      "answer": 2,
      "options": [
        "İlk yazımın tarihsiz kalmasını",
        "Her harfin kesin okunmasını",
        "Bugünkü yazımla bulunan sözcüğün özgün biçimine dönmeyi"
      ],
      "explanation": "Arama ile belgedeki yazımı inceleme iki farklı amaca hizmet eder. Bağlantı, okura ikisini de sunar."
    },
    {
      "question": "Bir dizinde “kitab” ve “kitap” için tek arama sonucu istiyorsun. Tarihsel biçimlerden de çalışılacak. Nasıl bir kayıt gerekir?",
      "options": [
        "Aktarılan biçimi ve normalleştirilmiş anahtarı ayrı sakla.",
        "Bütün sözcükleri bugünkü eş anlamlılarıyla sessizce değiştirmek.",
        "Normalleştirilmiş yazımdan özgün harfleri kesin olarak geri kurmak."
      ],
      "answer": 0,
      "explanation": "İki yazım aynı arama anahtarına bağlanabilir. Belgedeki harf biçimini yalnız bu anahtarla değiştirmek özgün farkı siler."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Özgün yazım",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-orig.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Özgün yazım."
    },
    {
      "title": "TEI P5 · Normalleştirilmiş yazım",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-reg.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Normalleştirilmiş yazım."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "“Mektep” araması “mekteb”i bulmalı mı?",
    "intro": "Bir okul arşivinde öğrenci “mektep” diye arıyor. Bir dil tarihçisi aynı kayıtta hangi sözcüklerin b ile bittiğini merak ediyor. Tek satırı ikisinin de işine yarayacak biçimde nasıl yayımlarsın?",
    "lens": "Okulu bildiren sözcüğün son harfine ve “kapusu”ndaki iki ünlüye bak. Sağdaki aktarımda bunların hangilerini bulabiliyorsun?",
    "takeaway": "Kayda yakın aktarım ile arama için düzenlenmiş biçimi ilişkilendirirsen kullanıcı bugünkü sözcükle arayıp özgün yazılışa dönebilir.",
    "practice": "İki satırı harf harf karşılaştır"
  },
  "moments": {
    "Güncel yazım": {
      "at": 880,
      "question": "Son harfi değişen sözcük hangisi?",
      "description": "İki u’nun yerini alan ünlüleri ve son ünsüzü bul."
    },
    "Harf izlerini koru": {
      "at": 880,
      "question": "İki satırda da b’yi ve iki u’yu buldun mu?",
      "description": "Aynı harfleri taşıyan iki sözcüğü karşılaştır."
    }
  }
};
