window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["base64-bloklari"] = {
  "slug": "base64-bloklari",
  "title": "Base64 Blokları ve Dolgu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "M ile Man aynı sayıda Base64 karakteri kaplıyor. Sekizli bitleri altışarlı grupla, dolgu işaretlerinin hangi anda ortadan kalktığını gör.",
  "hook": "M harfini yazınca dört işaret çıktı. Yanına a ve n ekledin, çıktı yine dört işaret. İki yeni harf kendine nerede yer buldu?",
  "predict": "M’nin son iki bitini sağdan hangi bitler tamamlayacak? Çıktının sonunda kaç eşittir işareti kalacak?",
  "transfer": {
    "prompt": "Bir uygulama üç ayrı tek baytlık kaydı standart dolgulu Base64 ile kodluyor. Önce baytları birleştirip sonra kodlasaydı çıktı kaç karakter kısalırdı?",
    "answer": "Her tek bayt iki veri ve iki dolgu karakteriyle dört yer tutar. Ayrı kayıtlar toplam 12 karakter eder. Üç baytı birlikte kodlayınca tek bir tam blok dört karaktere sığar ve sekiz karakter kazanırsın."
  },
  "bigIdea": "Standart dolgulu Base64’te her üç bayt dört karakterlik bir blok kaplar. Eksik blokta önce son altılıyı sıfırlarla tamamlarsın. Sonra boş kalan karakter yerlerine eşittir işareti koyarsın. Bu iki işlemin görevleri ayrıdır.",
  "story": [
    "Bir tiyatronun arşivinde afişleri de saklamak istiyorsun. Yeni katalog yalnızca metin kabul ediyor. Afişin baytlarını metinle taşıyabilmek için her baytı ayrı ayrı yazmayı düşünüyorsun. Bir arkadaşın bütün bitleri tek şerit yapmayı öneriyor. Böylece bir harfin bitleri komşusunun bitleriyle aynı kutuyu paylaşabilir.",
    "Önce M harfini taşı. Sekiz bitini soldan sağa oku. İlk altısı 010011, yani 19. Base64 alfabesinde sıfırdan saymaya başlarsan 19’un karşısına T gelir. Geriye 01 kaldı. Arkadan yeni bir bayt gelse onun dört bitini alabilirdin. Gelmediği için bu iki bitin sağına dört sıfır koyuyorsun. İkinci altılı artık 010000, yani Q. Şimdi M’nin arkasına a ekleyip Q’nun nasıl W’ye dönüştüğünü izle."
  ],
  "core": [
    {
      "heading": "Baytların arasındaki sınır",
      "body": "Bir bayt sekiz bit taşır. Örnekteki M, a ve n harflerinin her biri birer bayt. Bu özelliği her metne taşıyamazsın. Örneğin UTF-8’de ş harfi tek başına iki bayt yer tutar. Çıktı uzunluğunu hesaplarken önce metnin hangi baytlardan oluştuğunu belirle."
    },
    {
      "heading": "Altı bit, bir simge",
      "body": "Altı bitin 64 ayrı dizilişi var. Her diziliş 0 ile 63 arasında bir sayıya karşılık gelir. Standart alfabe önce büyük harfleri, sonra küçük harfleri, ardından rakamları ve en sonda + ile / işaretlerini kullanır. 19 sayısı T’yi, 22 ise W’yi seçer."
    },
    {
      "heading": "Dört sıfır, iki dolgu",
      "body": "M’nin ikinci grubuna eklediğin sıfırlar o grubun sayısını belirler. Sonraki iki yerde veri taşıyan grup yok. Bu yüzden iki eşittir işareti yazarsın. TQ== çözüldüğünde yalnızca M’nin sekiz biti geri gelir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Giriş uzunluğunu değiştir</a>. Örnek şerit Man ile başlar ve gerektiği kadar tekrarlanır. Soldaki hesabı sabitleyip sağdaki ilk değişen karakteri bul.",
    "experiments": [
      {
        "title": "Giriş uzunluğu (bayt) · 1 bayt",
        "predict": "Bir baytın sekiz biti tek bir Base64 simgesine sığabilir mi?",
        "do": "1 baytı seç ve TQ== çıktısında harflerle eşittir işaretlerini ayrı ayrı say.",
        "observe": "Sekiz veri biti iki altılı gruba yayılıyor. Dört çıktı yerinin son ikisinde eşittir işareti var.",
        "explain": "İkinci altılının yalnızca iki biti kaynaktan gelir. Sağına eklenen dört sıfır, ikinci kod simgesinin seçilmesini sağlar."
      },
      {
        "title": "Giriş uzunluğu (bayt) · 3 bayt",
        "predict": "M, Ma ve Man örneklerinde ilk hangi karakterler aynı kalır?",
        "do": "Önce 1 baytı sabitle. 2 ve 3 bayt düğmeleriyle sağdaki çıktıyı sırayla değiştir.",
        "observe": "TQ==, TWE= ve TWFu dizilerinin ilk harfi T. Son ikisinde ikinci harf de W.",
        "explain": "İlk altılı tümüyle M’ye aittir. İkinci altılı M ile a’yı birleştirdiği için a geldiğinde değişir, n eklendiğinde aynı kalır."
      },
      {
        "title": "Giriş uzunluğu (bayt) · 4 bayt",
        "predict": "Man’ın sonuna bir M eklendiğinde çıktı kaç karakter uzayacak?",
        "do": "3 baytı sabitle. 4 baytı aç ve iki metnin ilk dörder karakterini karşılaştır.",
        "observe": "TWFu bölümü korunur. Sağına TQ== eklenir. Toplam sekiz yerin ikisi dolgudur.",
        "explain": "Üç baytlık blok bütünüyle dolmuştu. Yeni bayt kendi bloğunu başlattı."
      }
    ]
  },
  "wow": [
    {
      "title": "Sınırdaki harf",
      "body": "Man yazdığında T hâlâ orada. W ise M’nin son iki bitiyle a’nın ilk dört bitinin birleşmesinden doğdu. Bir kod simgesi iki komşu bayttan da bilgi taşıyabilir."
    },
    {
      "title": "Bir baytın dört kişilik yeri",
      "body": "Üç bayta kadar tek dörtlü yeter. Dördüncü bayt yeni bir dörtlü başlatınca çıktı uzunluğu bir anda dörtten sekize çıkar."
    },
    {
      "title": "Yazı ile dosya arasında",
      "body": "Arşivdeki iki afiş farklı resimler olabilir. Bayt sayıları eşitse aynı dolgulu biçimde ve satır sonu eklemeden yazıldıklarında çıktı uzunlukları da eşit olur."
    }
  ],
  "worked": {
    "prompt": "Beş baytı kodladın. Altıncıyı ekleyince çıktı uzar mı? Yedinciyi ekleyince ne olur?",
    "steps": [
      "İlk üç bayt bir dörtlük yer kaplar. İkinci blokta iki bayt için üç kod simgesi ve bir eşittir işareti vardır.",
      "Altıncı bayt ikinci bloğu tamamlar. Sekiz karakterlik yer hâlâ yeterlidir.",
      "Yedinci bayt üçüncü bloğu açar. Bu blokta iki veri simgesi ve iki eşittir işareti vardır."
    ],
    "result": "Beş ve altı bayt sekizer karaktere sığar. Yedi bayt için on iki karakter gerekir.",
    "title": "İki blok arasındaki eşik"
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
      "question": "Tek baytlık M’nin çıktısında kaç karakter veri taşır?",
      "options": [
        "2 karakter",
        "0 karakter",
        "4 karakter"
      ],
      "answer": 0,
      "explanation": "İlk simge altı, ikinci simge iki veri biti taşır. Son iki yer dolgudur."
    },
    {
      "question": "Bir alıcı TQ== dizisini asıl baytlarına döndürdüğünde dolguya ne olur?",
      "options": [
        "Dolgu kaynak dosyanın parçası değildir ve çözme sırasında asıl baytlara eklenmez.",
        "Her eşittir işareti dosyaya bir bayt ekler.",
        "Dört karakter dört bayt veri taşır."
      ],
      "answer": 0,
      "explanation": "İki eşittir işareti bir baytlık son bloğu bildirir. Çözülen metin yalnızca M’dir."
    },
    {
      "question": "Dört baytı tek satırda standart dolgulu Base64 ile yazmak için kaç karakter gerekir?",
      "options": [
        "4 karakter",
        "8 karakter",
        "16 karakter"
      ],
      "answer": 1,
      "explanation": "İlk üç bayt bir dörtlü, son bayt bir dörtlü daha açar. İki blok sekiz karakterdir."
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
  "revision": "Aralık 2026",
  "moments": {
    "Man": {
      "at": 645,
      "question": "İkinci altılıda iki farklı renk görmenin sebebi ne?",
      "description": "İkinci grupta M’den gelen 01 ile a’dan gelen 0110 birleşti. Grup değeri 22."
    },
    "M": {
      "at": 647,
      "question": "İkinci altılının son dört kutusunun ilk ikisinden farkı ne?",
      "description": "İkinci altılıdaki 01 M’den geldi. Çerçeveli dört sıfır eklendi ve grup değeri 16 oldu."
    }
  }
};
