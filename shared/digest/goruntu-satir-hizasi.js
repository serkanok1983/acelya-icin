window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["goruntu-satir-hizasi"] = {
  "slug": "goruntu-satir-hizasi",
  "predict": "İkinci satıra geçmeden önce ilk satıra kaç dolgu baytı eklemek gerekecek?",
  "transfer": {
    "prompt": "Üç kanallı bir görüntüde her kanal bir bayt tutuyor. Satırlar dört baytın katına tamamlanıyorsa genişliği üç pikselden dörde çıkarmak satır başına kaç ek bayt gerektirir?",
    "answer": "Üç piksel dokuz bayt tutar ve satır üç dolgu baytıyla on ikiye tamamlanır. Dört piksel de tam on iki bayt tutar. Yeni piksel dolgunun yerini aldığı için ek alan gerekmez."
  },
  "title": "Bir Piksel Satırında Hizalama ve Dolgu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Her pikseli üç bayt olan bir resimde bir sonraki satırın adresi neden her zaman üç çarpı genişlik kadar ilerlemez?",
  "hook": "Her pikseli üç bayt olan bir resimde bir sonraki satırın adresi neden her zaman üç çarpı genişlik kadar ilerlemez?",
  "bigIdea": "Önce genişliği üçle çarparak gerçek piksel verisini bul. Bu sayının kendisine eşit veya kendisinden büyük en küçük dördün katını seç. İki değer arasındaki fark yalnız satır hizalamasına ayrılmıştır.",
  "story": [
    "Bir çizim aracının sıkıştırılmamış 24 bitlik DIB görüntüsünü okuyorsun. Her piksel üç renk baytı taşıyor. Bu biçimde her satırın bellek uzunluğu dördün katına tamamlandığı için satır sonunda ek baytlar olabilir.",
    "Burada tek bir sıkıştırılmamış DIB düzeni incelenir. Dosya başlığı ve renk yönetimi verileri dahil değildir. Farklı görüntü biçimleri ile video yüzeylerinin satır adımları farklı kurallarla belirlenebilir."
  ],
  "core": [
    {
      "heading": "Piksel",
      "body": "Görüntü ızgarasındaki tek renk örneği. Önce genişliği üçle çarparak gerçek piksel verisini bul. Bu sayının kendisine eşit veya kendisinden büyük en küçük dördün katını seç. İki değer arasındaki fark yalnız satır hizalamasına ayrılmıştır."
    },
    {
      "heading": "Kanal",
      "body": "Bir pikselin renk bileşenlerinden biri. Bir satırda 15 bayt piksel verisi bulunur. En yakın üst dördün katı 16’dır. Her satırın sonuna bir bayt dolgu eklenir. On satır ayrı ayrı hizalanır."
    },
    {
      "heading": "Satır adımı",
      "body": "Ardışık iki satırın başlangıçları arasındaki bayt uzaklığı. On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır. Burada tek bir sıkıştırılmamış DIB düzeni incelenir. Dosya başlığı ve renk yönetimi verileri dahil değildir. Farklı görüntü biçimleri ile video yüzeylerinin satır adımları farklı kurallarla belirlenebilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Görüntü eni (piksel) ayarını değiştirince “Satır başına bayt” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Görüntü eni (piksel) · 1 piksel",
        "predict": "Bir piksel genişliğinde satır sonuna kaç bayt gelir?",
        "do": "“Görüntü eni (piksel)” ayarını 1 piksel olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Piksel verisi = 3 / Satır sonu dolgusu = 1 / Bellekte satır = 4. 24 bit RGB satırı 4 bayt yer tutar. On satır 40 bayt.",
        "explain": "Üç renk baytına bir hizalama baytı eklenir."
      },
      {
        "title": "Görüntü eni (piksel) · 4 piksel",
        "predict": "Dört piksel genişliğinde dolgu niçin sıfır olur?",
        "do": "“Görüntü eni (piksel)” ayarını 4 piksel olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Piksel verisi = 12 / Satır sonu dolgusu = 0 / Bellekte satır = 12. 24 bit RGB satırı 12 bayt yer tutar. On satır 120 bayt.",
        "explain": "On iki bayt zaten dördün tam katıdır."
      },
      {
        "title": "Görüntü eni (piksel) · 5 piksel",
        "predict": "Beşinci piksel eklenince satır adımı üç mü dört mü büyür?",
        "do": "“Görüntü eni (piksel)” ayarını 5 piksel olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Piksel verisi = 15 / Satır sonu dolgusu = 1 / Bellekte satır = 16. 24 bit RGB satırı 16 bayt yer tutar. On satır 160 bayt.",
        "explain": "On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Satır adımı",
      "body": "Bir piksel genişliğinde satır sonuna kaç bayt gelir? Üç renk baytına bir hizalama baytı eklenir. 24 bit RGB satırı 4 bayt yer tutar. On satır 40 bayt."
    },
    {
      "title": "Hizalama",
      "body": "Dört piksel genişliğinde dolgu niçin sıfır olur? On iki bayt zaten dördün tam katıdır. 24 bit RGB satırı 12 bayt yer tutar. On satır 120 bayt."
    },
    {
      "title": "Dolgu baytı",
      "body": "Beşinci piksel eklenince satır adımı üç mü dört mü büyür? On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır. 24 bit RGB satırı 16 bayt yer tutar. On satır 160 bayt."
    }
  ],
  "worked": {
    "prompt": "Beş piksel genişliğindeki on satır için kaç baytlık piksel alanı ayrılır?",
    "steps": [
      "Bir satırda 15 bayt piksel verisi bulunur. En yakın üst dördün katı 16’dır.",
      "Her satırın sonuna bir bayt dolgu eklenir. On satır ayrı ayrı hizalanır."
    ],
    "result": "On satır 160 bayt yer tutar. Bu alanın 150 baytı renk kanallarını taşır."
  },
  "misconceptions": [
    {
      "myth": "Satır sonundaki baytlar yeni bir renktir.",
      "truth": "Dolgu baytları renk kanalı dizisine katılmaz ve piksel olarak yorumlanmamalıdır."
    },
    {
      "myth": "Bütün görüntüyü bir defa hizalamak yeterlidir.",
      "truth": "Bu biçimde her satır ayrı hizalanır. Kısa satırlarda fark görüntü boyunca birikir."
    }
  ],
  "glossary": [
    {
      "term": "Piksel",
      "definition": "Görüntü ızgarasındaki tek renk örneği."
    },
    {
      "term": "Kanal",
      "definition": "Bir pikselin renk bileşenlerinden biri."
    },
    {
      "term": "Satır adımı",
      "definition": "Ardışık iki satırın başlangıçları arasındaki bayt uzaklığı."
    },
    {
      "term": "Hizalama",
      "definition": "Başlangıçları ya da uzunlukları belirlenen katlara yerleştirme."
    },
    {
      "term": "Dolgu baytı",
      "definition": "Piksel taşımadan satır düzenini tamamlayan bayt."
    }
  ],
  "bridge": {
    "body": "Bir görüntü okuyucusunun satır adresini elle hesapla. Bir ve dört piksel enindeki iki görüntü üzerinde ikinci satırın ilk pikseli için neden farklı adım gerektiğini incele.",
    "topics": [
      "Piksel",
      "Kanal",
      "Satır adımı"
    ]
  },
  "quiz": [
    {
      "question": "Görüntü eni (piksel) → 1 piksel. “Bellekte satır” satırında hangi değeri bulursun?",
      "options": [
        "12 bayt",
        "16 bayt",
        "4 bayt"
      ],
      "answer": 2,
      "explanation": "Üç renk baytına bir hizalama baytı eklenir. 24 bit RGB satırı 4 bayt yer tutar. On satır 40 bayt."
    },
    {
      "question": "Bir Piksel Satırında Hizalama ve Dolgu örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Satır sonundaki baytlar yeni bir renktir.",
        "Bütün görüntüyü bir defa hizalamak yeterlidir.",
        "Dolgu baytları renk kanalı dizisine katılmaz ve piksel olarak yorumlanmamalıdır."
      ],
      "answer": 2,
      "explanation": "Dolgu baytları renk kanalı dizisine katılmaz ve piksel olarak yorumlanmamalıdır. Burada tek bir sıkıştırılmamış DIB düzeni incelenir. Dosya başlığı ve renk yönetimi verileri dahil değildir. Farklı görüntü biçimleri ile video yüzeylerinin satır adımları farklı kurallarla belirlenebilir."
    },
    {
      "question": "Görüntü eni (piksel) → 5 piksel. “Bellekte satır” satırında hangi değeri bulursun?",
      "options": [
        "16 bayt",
        "4 bayt",
        "12 bayt"
      ],
      "answer": 0,
      "explanation": "On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır. 24 bit RGB satırı 16 bayt yer tutar. On satır 160 bayt."
    }
  ],
  "next": [
    {
      "href": "kosu-uzunlugu-kodlamasi.html",
      "title": "Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak",
      "why": "Aynı uzunluktaki iki desenin biri neden altı kat küçülürken öteki iki kat büyür?"
    },
    {
      "href": "base64-bloklari.html",
      "title": "Base64 Blokları ve Dolgu",
      "why": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?"
    }
  ],
  "sources": [
    {
      "title": "Microsoft · BITMAPINFOHEADER ve satır adımı",
      "url": "https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapinfoheader",
      "note": "Sıkıştırılmamış DIB satırlarının dört bayt sınırına tamamlanma hesabını tanımlar."
    },
    {
      "title": "Microsoft · BitmapData.Stride",
      "url": "https://learn.microsoft.com/en-us/dotnet/api/system.drawing.imaging.bitmapdata.stride",
      "note": "Bellek satır adımının piksel başına bayt ile görüntü eninden neden ayrılabildiğini açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
