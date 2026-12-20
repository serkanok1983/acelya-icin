window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["base64-bloklari"] = {
  "slug": "base64-bloklari",
  "title": "Base64 Blokları ve Dolgu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir bayt daha ekleyince çıktı ne zaman dört işaret uzar? ManMan dizisinden sırayla birer bayt al.",
  "hook": "Bir bayt daha ekleyince çıktı ne zaman dört işaret uzar? Bir metni küçük paketlere koyuyorsun. İlk baytta dört yer ayrılıyor. İkinci ve üçüncü bayt geldiğinde toplam uzunluk değişmiyor. Dördüncü baytta ise bir anda sekiz yer gerekiyor.",
  "predict": "M ile Man aynı harfle başlıyorsa Base64 gösterimlerinde de ilk iki harf aynı olmak zorunda mı?",
  "transfer": {
    "prompt": "Altıncı baytın gelmesi uzunluğu ve son bloğu nasıl değiştirir?",
    "answer": "Çıktı yine sekiz işarettir. Son blokta artık 24 bit var, bu yüzden hem ek sıfırlara hem eşittir işaretine gerek kalmaz."
  },
  "bigIdea": "Base64 üç baytlık 24 biti dört tane altı bitlik gruba ayırır. Son blok eksikse bir altılıyı tamamlamak için sıfır bitleri, boş çıktı yerlerini göstermek için eşittir işaretleri kullanılır.",
  "story": [
    "Bir tiyatronun arşivinde afişleri de saklamak istiyorsun. Yeni katalog yalnızca metin kabul ediyor. Afişin baytlarını metinle taşıyabilmek için her baytı ayrı ayrı yazmayı düşünüyorsun. Bir arkadaşın bütün bitleri tek şerit yapmayı öneriyor. Böylece bir harfin bitleri komşusunun bitleriyle aynı kutuyu paylaşabilir.",
    "Önce M harfini taşı. Sekiz bitini soldan sağa oku. İlk altısı 010011, yani 19. Base64 alfabesinde sıfırdan saymaya başlarsan 19’un karşısına T gelir. Geriye 01 kaldı. Arkadan yeni bir bayt gelse onun dört bitini alabilirdin. Gelmediği için bu iki bitin sağına dört sıfır koyuyorsun. İkinci altılı artık 010000, yani Q. Şimdi M’nin arkasına a ekleyip Q’nun nasıl W’ye dönüştüğünü izle."
  ],
  "core": [
    {
      "heading": "Sekizden altıya",
      "body": "Bir baytta sekiz bit vardır. Base64 tablosunda bir işaret altı bitlik bir sayı taşır. İlk baytın altı biti ilk işareti belirlerken son iki biti bir sonraki işaretin başına geçer.",
      "more": "Baytların arasındaki sınır",
      "further": [
        "<strong>Baytların arasındaki sınır</strong> Bir bayt sekiz bit taşır. Örnekteki M, a ve n harflerinin her biri birer bayt. Bu özelliği her metne taşıyamazsın. Örneğin UTF-8’de ş harfi tek başına iki bayt yer tutar. Çıktı uzunluğunu hesaplarken önce metnin hangi baytlardan oluştuğunu belirle."
      ]
    },
    {
      "heading": "Komşu baytın katkısı",
      "body": "İkinci bayt varsa ilk dört biti önceki iki bite eklenir. Böylece bir işaret iki ayrı bayttan bilgi taşır. Bu yüzden metni tek tek harflere ayırıp her harfi bağımsız kodlamak aynı sonucu vermeyebilir.",
      "more": "Altı bit, bir simge",
      "further": [
        "<strong>Altı bit, bir simge</strong> Altı bitin 64 ayrı dizilişi var. Her diziliş 0 ile 63 arasında bir sayıya karşılık gelir. Standart alfabe önce büyük harfleri, sonra küçük harfleri, ardından rakamları ve en sonda + ile / işaretlerini kullanır. 19 sayısı T’yi, 22 ise W’yi seçer."
      ]
    },
    {
      "heading": "Eksik bloğun işareti",
      "body": "Son blok tek baytsa sekiz bit iki altılıya yayılır. İkinci altılının son dört yeri sıfırla tamamlanır. Bu iki veri işaretinden sonra dört yeri doldurmak için iki eşittir konur.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Dört sıfır, iki dolgu</strong> M’nin ikinci grubuna eklediğin sıfırlar o grubun sayısını belirler. Sonraki iki yerde veri taşıyan grup yok. Bu yüzden iki eşittir işareti yazarsın. TQ== çözüldüğünde yalnızca M’nin sekiz biti geri gelir.",
        "<strong>İki blok arasındaki eşik</strong>",
        "Beş baytı kodladın. Altıncıyı ekleyince çıktı uzar mı? Yedinciyi ekleyince ne olur?",
        "İlk üç bayt bir dörtlük yer kaplar. İkinci blokta iki bayt için üç kod simgesi ve bir eşittir işareti vardır.",
        "Altıncı bayt ikinci bloğu tamamlar. Sekiz karakterlik yer hâlâ yeterlidir.",
        "Yedinci bayt üçüncü bloğu açar. Bu blokta iki veri simgesi ve iki eşittir işareti vardır.",
        "Beş ve altı bayt sekizer karaktere sığar. Yedi bayt için on iki karakter gerekir."
      ]
    }
  ],
  "lab": {
    "intro": "Bir, üç ve dört bayt için ilk bloğun ne zaman tamamlandığına bak. <a href=\"#karsilastirma\">Giriş uzunluğunu değiştir</a>",
    "experiments": [
      {
        "title": "İlk sekiz bit",
        "predict": "Tek bayt için kaç altılıda veri biti olur?",
        "do": "1 baytı seç ve TQ== çıktısında harflerle eşittir işaretlerini ayrı ayrı say.",
        "observe": "Sekiz veri biti iki altılı gruba yayılıyor. Dört çıktı yerinin son ikisinde eşittir işareti var.",
        "explain": "İkinci altılının yalnızca iki biti kaynaktan gelir. Sağına eklenen dört sıfır, ikinci kod simgesinin seçilmesini sağlar.",
        "id": "deney-giris-uzunlugu-bayt-1-bayt"
      },
      {
        "title": "Ortak başlangıç",
        "predict": "M, Ma ve Man çıktılarının ilk işareti aynı kalır mı?",
        "do": "Önce 1 baytı sabitle. 2 ve 3 bayt düğmeleriyle sağdaki çıktıyı sırayla değiştir.",
        "observe": "TQ==, TWE= ve TWFu dizilerinin ilk harfi T. Son ikisinde ikinci harf de W.",
        "explain": "İlk altılı tümüyle M’ye aittir. İkinci altılı M ile a’yı birleştirdiği için a geldiğinde değişir, n eklendiğinde aynı kalır.",
        "id": "deney-giris-uzunlugu-bayt-3-bayt"
      },
      {
        "title": "Yeni blok",
        "predict": "Dördüncü bayt eklenince ilk dört işaret değişir mi?",
        "do": "3 baytı sabitle. 4 baytı aç ve iki metnin ilk dörder karakterini karşılaştır.",
        "observe": "TWFu bölümü korunur. Sağına TQ== eklenir. Toplam sekiz yerin ikisi dolgudur.",
        "explain": "Üç baytlık blok bütünüyle dolmuştu. Yeni bayt kendi bloğunu başlattı.",
        "id": "deney-giris-uzunlugu-bayt-4-bayt"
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
    "title": "Beş baytı paketle",
    "prompt": "Beş baytlık bir girişin dolgulu Base64 çıktısı kaç işarettir?",
    "steps": [
      "İlk üç bayt dört işaretlik bir blok verir.",
      "Kalan iki bayt 16 bit eder. Bunları üç altılı taşır.",
      "Üçüncü altılıya iki sıfır eklenir. Dördüncü yere eşittir gelir."
    ],
    "result": "Toplam sekiz işaretin yedisi veri taşıyor. Bir tanesi dolgu."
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
      "question": "Dolgulu Base64 gösteriminde yedi bayt kaç yer kaplar?",
      "options": [
        "12 işaret",
        "8 işaret",
        "10 işaret"
      ],
      "answer": 0,
      "explanation": "İki tam blok ve tek baytlık bir son blok var. Her biri dört yer tutar."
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
  },
  "reading": {
    "question": "Bir bayt daha ekleyince çıktı ne zaman dört işaret uzar?",
    "intro": "Bir metni küçük paketlere koyuyorsun. İlk baytta dört yer ayrılıyor. İkinci ve üçüncü bayt geldiğinde toplam uzunluk değişmiyor. Dördüncü baytta ise bir anda sekiz yer gerekiyor.",
    "lens": "M harfinin son iki bitini izle. Yanına yeni bir harf geldiğinde ikinci altılı grubun son dört yerini hangi bitler dolduruyor?",
    "practice": "Son altılıyı tamamla",
    "takeaway": "Bir altılıyı tamamlayan sıfırlar ile çıktıdaki eşittir işaretlerini ayrı say. Dolgulu biçimde üç baytlık yeni gruba başladığın anda dört çıktı yeri daha gerekir."
  }
};
