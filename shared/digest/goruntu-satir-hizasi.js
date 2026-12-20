window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["goruntu-satir-hizasi"] = {
  "slug": "goruntu-satir-hizasi",
  "predict": "Üç pikseli dörde çıkarınca ikinci satırın başladığı adres değişir mi?",
  "transfer": {
    "prompt": "Aynı çizimde genişlik beş piksele çıkarsa üçüncü satır hangi adresten başlar?",
    "answer": "Her satıra 15 renk baytı ve bir dolgu baytı gerekir. İki satır geçince 2 × 16 = 32 adresine ulaşırsın."
  },
  "title": "Bir Piksel Satırında Hizalama ve Dolgu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir görüntüyü bir piksel genişletmek nasıl hiç ek yer tutmaz? Üç satırın başlangıç adreslerini oku ve son karelerdeki dolguyu say.",
  "hook": "Bir görüntüyü bir piksel genişletmek nasıl hiç ek yer tutmaz? Bir bilgisayar çiziminde her satır üç renkli pikselden oluşuyor. Kenara bir piksel daha ekliyorsun. Her yeni piksel üç bayt istiyor ama satırın bellekte kapladığı alan aynı kalıyor. Yeni renkler nereye sığdı?",
  "bigIdea": "Her satırı dört baytlık bir grubun başından başlatırsan son renk ile yeni satır arasına dolgu gerekebilir. Genişlik bir piksel arttığında yeni renkler bazen bu boşluğu doldurur.",
  "story": [
    "Bir çizim aracının sıkıştırılmamış 24 bitlik DIB görüntüsünü okuyorsun. Her piksel üç renk baytı taşıyor. Bu biçimde her satırın bellek uzunluğu dördün katına tamamlandığı için satır sonunda ek baytlar olabilir.",
    "Burada tek bir sıkıştırılmamış DIB düzeni incelenir. Dosya başlığı ve renk yönetimi verileri dahil değildir. Farklı görüntü biçimleri ile video yüzeylerinin satır adımları farklı kurallarla belirlenebilir."
  ],
  "core": [
    {
      "heading": "Bir pikseli aç",
      "body": "Burada her piksel için kırmızı, yeşil ve mavi kanalların her birine bir bayt ayırıyoruz. Üç piksel dokuz bayt eder. Bir piksel iki grubun sınırına denk gelse de üç kanalı aralıksız yazarız.",
      "more": "Piksel",
      "further": [
        "<strong>Piksel</strong> Görüntü ızgarasındaki tek renk örneği. Önce genişliği üçle çarparak gerçek piksel verisini bul. Bu sayının kendisine eşit veya kendisinden büyük en küçük dördün katını seç. İki değer arasındaki fark yalnız satır hizalamasına ayrılmıştır."
      ]
    },
    {
      "heading": "Son grubu tamamla",
      "body": "Dokuz bayt için iki tam grup ve bir bayt gerekir. Dört baytlık üçüncü grubun üç yeri boş kalır. Satırın sonuna bu kadar dolgu eklersek sıradaki satırın başlangıç adresi 12 olur.",
      "more": "Kanal",
      "further": [
        "<strong>Kanal</strong> Bir pikselin renk bileşenlerinden biri. Bir satırda 15 bayt piksel verisi bulunur. En yakın üst dördün katı 16’dır. Her satırın sonuna bir bayt dolgu eklenir. On satır ayrı ayrı hizalanır."
      ]
    },
    {
      "heading": "Adresi izle",
      "body": "Bir alt satıra inmek için o satıra ayrılan toplam yer kadar ilerlersin. Bu mesafeye satır adımı denir. Dokuz baytlık renk verisinden hemen sonra okumaya başlarsan ilk üç dolgu baytını yanlışlıkla bir piksel olarak yorumlarsın.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Satır adımı</strong> Ardışık iki satırın başlangıçları arasındaki bayt uzaklığı. On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır. Burada tek bir sıkıştırılmamış DIB düzeni incelenir. Dosya başlığı ve renk yönetimi verileri dahil değildir. Farklı görüntü biçimleri ile video yüzeylerinin satır adımları farklı kurallarla belirlenebilir.",
        "<strong>undefined</strong>",
        "Beş piksel genişliğindeki on satır için kaç baytlık piksel alanı ayrılır?",
        "Bir satırda 15 bayt piksel verisi bulunur. En yakın üst dördün katı 16’dır.",
        "Her satırın sonuna bir bayt dolgu eklenir. On satır ayrı ayrı hizalanır.",
        "On satır 160 bayt yer tutar. Bu alanın 150 baytı renk kanallarını taşır."
      ]
    }
  ],
  "lab": {
    "intro": "Üç renk kanalının sonuncusuna bak. Ardından bir sonraki satır başına kadar kaç bayt kaldığını belirt.",
    "experiments": [
      {
        "title": "Tek piksel",
        "predict": "Bir piksel yazdıktan sonra ilk dört baytlık grupta kaç yer kalır?",
        "do": "“Görüntü eni (piksel)” ayarını 1 piksel olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Piksel verisi = 3 / Satır sonu dolgusu = 1 / Bellekte satır = 4. 24 bit RGB satırı 4 bayt yer tutar. On satır 40 bayt.",
        "explain": "Üç renk baytına bir hizalama baytı eklenir.",
        "id": "deney-goruntu-eni-piksel-1-piksel"
      },
      {
        "title": "Tam sınır",
        "predict": "Dört piksel kaç tane tam dört baytlık grup tutar?",
        "do": "“Görüntü eni (piksel)” ayarını 4 piksel olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Piksel verisi = 12 / Satır sonu dolgusu = 0 / Bellekte satır = 12. 24 bit RGB satırı 12 bayt yer tutar. On satır 120 bayt.",
        "explain": "On iki bayt zaten dördün tam katıdır.",
        "id": "deney-goruntu-eni-piksel-4-piksel"
      },
      {
        "title": "Yeni grup",
        "predict": "Beşinci pikseli ekleyince satır adımı kaç bayt artar?",
        "do": "“Görüntü eni (piksel)” ayarını 5 piksel olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Piksel verisi = 15 / Satır sonu dolgusu = 1 / Bellekte satır = 16. 24 bit RGB satırı 16 bayt yer tutar. On satır 160 bayt.",
        "explain": "On ikiden on altıya çıkarken üç yeni renk baytına bir de dolgu baytı katılır.",
        "id": "deney-goruntu-eni-piksel-5-piksel"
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
    "title": "Aynı yere sığan iki çizim",
    "prompt": "Dört bayta hizalanmış üç satırlık bir görüntüde en üçten dörde çıkarsa toplam yer nasıl değişir?",
    "steps": [
      "Üç pikselde 9 renk ve 3 dolgu baytı var.",
      "Dört pikselde 12 renk baytı var. Dolgu kalmaz.",
      "Her iki durumda da satır başları 0, 12 ve 24 olur."
    ],
    "result": "İki çizim de 36 bayt tutar. Dokuz dolgu baytını dokuz yeni renk baytı doldurur."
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
      "question": "Bir satır altı piksel ve her piksel üç bayt. Dörde hizalamak için kaç dolgu baytı gerekir?",
      "options": [
        "1 bayt",
        "4 bayt",
        "2 bayt"
      ],
      "answer": 2,
      "explanation": "6 × 3 = 18 renk baytı gerekir. 20’ye tamamlamak için iki yer kalır."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir görüntüyü bir piksel genişletmek nasıl hiç ek yer tutmaz?",
    "intro": "Bir bilgisayar çiziminde her satır üç renkli pikselden oluşuyor. Kenara bir piksel daha ekliyorsun. Her yeni piksel üç bayt istiyor ama satırın bellekte kapladığı alan aynı kalıyor. Yeni renkler nereye sığdı?",
    "lens": "Her renkli kareyi bir bayt say. İlk satırın son renginden sonraki kesikli sınıra kadar kaç kutu kaldığına bak.",
    "practice": "Adresleri adım adım say",
    "takeaway": "Önce renkler için gereken baytları say. Sonra satır adımını bul. Bir alt satırdaki aynı sütuna ulaşmak için bu adım kadar ilerlersin."
  },
  "moments": {
    "3 piksel": {
      "at": 930,
      "question": "İlk satırın sonunda neden üç noktalı yer var?",
      "description": "Dokuz renk baytı son gruptan bir yer kullanır. Geriye üç dolgu yeri kalır."
    },
    "4 piksel": {
      "at": 930,
      "question": "Son mavi kutudan sonra dolgu var mı?",
      "description": "On iki renk baytı üç grubu tam dolduruyor. Sıradaki yer ikinci satıra ait."
    }
  }
};
