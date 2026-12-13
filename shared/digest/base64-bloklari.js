window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["base64-bloklari"] = {
  "slug": "base64-bloklari",
  "title": "Base64 Blokları ve Dolgu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?",
  "hook": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?",
  "predict": "Çıktının sonunda kaç eşittir işareti görmeyi bekliyorsun, neden?",
  "transfer": {
    "prompt": "Bir uygulama üç ayrı tek baytlık kaydı standart dolgulu Base64 ile kodluyor. Önce baytları birleştirip sonra kodlasaydı çıktı kaç karakter kısalırdı?",
    "answer": "Her tek bayt iki veri ve iki dolgu karakteriyle dört yer tutar. Ayrı kayıtlar toplam 12 karakter eder. Üç baytı birlikte kodlayınca tek bir tam blok dört karaktere sığar ve sekiz karakter kazanırsın."
  },
  "bigIdea": "Üç baytın yirmi dört biti dört tane altı bitlik gruba ayrılır. Her grup bir alfabetik kod simgesi seçer. Tamamlanmayan blokta bir ya da iki eşittir işareti, son grupta kaç bayt kullanıldığını belirtir.",
  "story": [
    "Bir arşivde küçük bir resmin baytları yalnızca metin kabul eden bir alana aktarılıyor. Standart dolgulu Base64 akışı üçer bayt okur. Son bölüm kısa kalırsa veri ile tamamlayıcı işaretleri farklı sayaçlarda izleyebilirsin.",
    "Hesap tek satırlık standart dolgulu biçimi kullanır. Satır ayırıcıları, dosya başlıkları ve dolguyu atlayan protokoller farklı uzunluk üretir. Kodlama kendi başına kaynağın içeriğini gizlemez. Metin tabanlı bir arşiv için kapasite planlarken kısa dosyaları tek tek kodlama ile hepsini tek blok akışında kodlamayı karşılaştır. Dolgunun dosya sınırlarında yeniden başladığını hesaba kat."
  ],
  "core": [
    {
      "heading": "Bayt",
      "body": "Sekiz bitten oluşan veri birimi. Üç baytın yirmi dört biti dört tane altı bitlik gruba ayrılır. Her grup bir alfabetik kod simgesi seçer. Tamamlanmayan blokta bir ya da iki eşittir işareti, son grupta kaç bayt kullanıldığını belirtir."
    },
    {
      "heading": "Kod alfabesi",
      "body": "Bit kümelerine karşılık gelen çıktı simgeleri. İlk üç bayt dört anlamlı karakter üretir. Geriye bir bayt kalır. Kalan sekiz bit iki anlamlı karakterle taşınır. Son bloğu iki eşittir işareti tamamlar."
    },
    {
      "heading": "Dolgu",
      "body": "Eksik bloğun kullanılmayan çıktı yerlerindeki işaret. Yeni bir dört karakterlik blok açıldığı için uzunluk dörtten sekize çıkar. Hesap tek satırlık standart dolgulu biçimi kullanır. Satır ayırıcıları, dosya başlıkları ve dolguyu atlayan protokoller farklı uzunluk üretir. Kodlama kendi başına kaynağın içeriğini gizlemez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Giriş uzunluğu (bayt) ayarını değiştirince “Çıktıdaki karakter sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Giriş uzunluğu (bayt) · 1 bayt",
        "predict": "Tek baytı göstermek için iki dolgu neden gerekir?",
        "do": "“Giriş uzunluğu (bayt)” ayarını 1 bayt olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Anlamlı Base64 karakteri = 2 / Dolgu işareti = 2 / Kodlanan uzunluk = 4. 1 giriş baytı, 8 veri biti ve 2 eşittir işareti.",
        "explain": "Sekiz bit iki altı bitlik gruba sığar. Kalan iki çıktı konumuna dolgu gelir."
      },
      {
        "title": "Giriş uzunluğu (bayt) · 3 bayt",
        "predict": "Üçüncü bayt gelince dolguya ne olur?",
        "do": "“Giriş uzunluğu (bayt)” ayarını 3 bayt olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Anlamlı Base64 karakteri = 4 / Dolgu işareti = 0 / Kodlanan uzunluk = 4. 3 giriş baytı, 24 veri biti ve 0 eşittir işareti.",
        "explain": "Yirmi dört bit dört grubu tam doldurur ve dolgu sayısı sıfıra iner."
      },
      {
        "title": "Giriş uzunluğu (bayt) · 4 bayt",
        "predict": "Dördüncü baytın metin maliyeti neden basamak yapar?",
        "do": "“Giriş uzunluğu (bayt)” ayarını 4 bayt olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Anlamlı Base64 karakteri = 6 / Dolgu işareti = 2 / Kodlanan uzunluk = 8. 4 giriş baytı, 32 veri biti ve 2 eşittir işareti.",
        "explain": "Yeni bir dört karakterlik blok açıldığı için uzunluk dörtten sekize çıkar."
      }
    ]
  },
  "wow": [
    {
      "title": "Dolgu",
      "body": "Tek baytı göstermek için iki dolgu neden gerekir? Sekiz bit iki altı bitlik gruba sığar. Kalan iki çıktı konumuna dolgu gelir. 1 giriş baytı, 8 veri biti ve 2 eşittir işareti."
    },
    {
      "title": "Blok",
      "body": "Üçüncü bayt gelince dolguya ne olur? Yirmi dört bit dört grubu tam doldurur ve dolgu sayısı sıfıra iner. 3 giriş baytı, 24 veri biti ve 0 eşittir işareti."
    },
    {
      "title": "Anlamlı karakter",
      "body": "Dördüncü baytın metin maliyeti neden basamak yapar? Yeni bir dört karakterlik blok açıldığı için uzunluk dörtten sekize çıkar. 4 giriş baytı, 32 veri biti ve 2 eşittir işareti."
    }
  ],
  "worked": {
    "prompt": "Dört baytlık bir kayıt kaç karakter tutar?",
    "steps": [
      "İlk üç bayt dört anlamlı karakter üretir. Geriye bir bayt kalır.",
      "Kalan sekiz bit iki anlamlı karakterle taşınır. Son bloğu iki eşittir işareti tamamlar."
    ],
    "result": "Toplam sekiz karakterin altısı veri taşır, ikisi dolgudur."
  },
  "misconceptions": [
    {
      "myth": "Her eşittir işareti dosyaya bir bayt ekler.",
      "truth": "Dolgu kaynak dosyanın parçası değildir ve çözme sırasında asıl baytlara eklenmez."
    },
    {
      "myth": "Dört karakter dört bayt veri taşır.",
      "truth": "Tam bir Base64 bloğu üç giriş baytını dört çıktı karakterinde temsil eder."
    }
  ],
  "glossary": [
    {
      "term": "Bayt",
      "definition": "Sekiz bitten oluşan veri birimi."
    },
    {
      "term": "Kod alfabesi",
      "definition": "Bit kümelerine karşılık gelen çıktı simgeleri."
    },
    {
      "term": "Dolgu",
      "definition": "Eksik bloğun kullanılmayan çıktı yerlerindeki işaret."
    },
    {
      "term": "Blok",
      "definition": "Birlikte işlenen sınırlı sayıda giriş birimi."
    },
    {
      "term": "Anlamlı karakter",
      "definition": "Giriş bitlerinden en az bir bölümünü taşıyan kod simgesi."
    }
  ],
  "bridge": {
    "body": "Metin tabanlı bir arşiv için kapasite planlarken kısa dosyaları tek tek kodlama ile hepsini tek blok akışında kodlamayı karşılaştır. Dolgunun dosya sınırlarında yeniden başladığını hesaba kat.",
    "topics": [
      "Bayt",
      "Kod alfabesi",
      "Dolgu"
    ]
  },
  "quiz": [
    {
      "question": "Giriş uzunluğu (bayt) → 1 bayt. “Dolgu işareti” satırında hangi değeri bulursun?",
      "options": [
        "2 karakter",
        "0 karakter",
        "4 karakter"
      ],
      "answer": 0,
      "explanation": "Sekiz bit iki altı bitlik gruba sığar. Kalan iki çıktı konumuna dolgu gelir. 1 giriş baytı, 8 veri biti ve 2 eşittir işareti."
    },
    {
      "question": "Base64 Blokları ve Dolgu örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Dolgu kaynak dosyanın parçası değildir ve çözme sırasında asıl baytlara eklenmez.",
        "Her eşittir işareti dosyaya bir bayt ekler.",
        "Dört karakter dört bayt veri taşır."
      ],
      "answer": 0,
      "explanation": "Dolgu kaynak dosyanın parçası değildir ve çözme sırasında asıl baytlara eklenmez. Hesap tek satırlık standart dolgulu biçimi kullanır. Satır ayırıcıları, dosya başlıkları ve dolguyu atlayan protokoller farklı uzunluk üretir. Kodlama kendi başına kaynağın içeriğini gizlemez."
    },
    {
      "question": "Giriş uzunluğu (bayt) → 4 bayt. “Kodlanan uzunluk” satırında hangi değeri bulursun?",
      "options": [
        "4 karakter",
        "8 karakter",
        "16 karakter"
      ],
      "answer": 1,
      "explanation": "Yeni bir dört karakterlik blok açıldığı için uzunluk dörtten sekize çıkar. 4 giriş baytı, 32 veri biti ve 2 eşittir işareti."
    }
  ],
  "next": [
    {
      "href": "unicode-yazibirimi.html",
      "title": "Bir Harfi Kaç Birimde Sayarız?",
      "why": "Bir metin alanında tek bir işaret seçtiğin hâlde program neden iki ya da beş birim sayabilir?"
    },
    {
      "href": "goruntu-satir-hizasi.html",
      "title": "Bir Piksel Satırında Hizalama ve Dolgu",
      "why": "Her pikseli üç bayt olan bir resimde bir sonraki satırın adresi neden her zaman üç çarpı genişlik kadar ilerlemez?"
    }
  ],
  "sources": [
    {
      "title": "IETF · RFC 4648, bölüm 4",
      "url": "https://www.rfc-editor.org/rfc/rfc4648.html#section-4",
      "note": "Üç sekizlinin dört kod simgesine çevrilmesini ve son bloktaki dolgu kuralını tarif eder."
    },
    {
      "title": "MDN · Bir bayt dizisini Base64 biçimine çevirmek",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64",
      "note": "Bayt uzunluğu ile metin çıktısının ilişkisini çalıştırılabilir örneklerle gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
