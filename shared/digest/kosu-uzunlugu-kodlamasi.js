window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kosu-uzunlugu-kodlamasi"] = {
  "predict": "On iki boncuğu kaydetmek için kaç renk ve tekrar sayısı çifti gerekecek?",
  "transfer": {
    "prompt": "Dört satır ve dört sütundan oluşan bir simgede ilk iki sütun siyah, son ikisi beyaz. Satırlar arasında sayacı sıfırlamadan okursan hangi tarama yönü daha az koşu üretir?",
    "answer": "Satır satır okurken her satırda iki renk grubu vardır, toplam sekiz koşu oluşur. Sütun sütun okurken önce sekiz siyah, sonra sekiz beyaz kare gelir. Aynı görüntüyü iki koşuyla anlatabilirsin."
  },
  "slug": "kosu-uzunlugu-kodlamasi",
  "title": "Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı uzunluktaki iki desenin biri neden altı kat küçülürken öteki iki kat büyür?",
  "hook": "On iki boncuğun renklerini bir arkadaşına bildireceksin. Tek tek yazmak yerine aynı renkten kaç tane geldiğini söylemeyi dene. Bu yöntem hangi dizilişte daha kısa bir mesaj verir? Hangi dizilişte mesajı uzatır?",
  "bigIdea": "Art arda gelen aynı simgeler bir koşu oluşturur. Burada simge ve sayaç birer bayt tutar. Kaydı kısaltmak için koşu başına ortalama ikiden fazla simge düşmelidir.",
  "story": [
    "Bir dokuma tezgâhının tek satırlık deseninde A ve B simgeleri kullanılıyor. Ham kayıtta her hücre bir bayt. Yeni kayıtta her kesintisiz koşu için bir simge baytı ile bir sayaç baytı ayrılıyor. Tek simgeden oluşan on iki hücre kaç kayıt verir?",
    "Sayaç bir baytta tutuluyor ve bütün örnekler on iki simgeli. Uzun bir koşunun sayaç kapasitesini aşması veya dosyanın bir başlık taşıması gerekirse ek baytlar hesaba katılmalıdır. Bir çizimi satırlar veya sütunlar boyunca tara. Aynı piksellerin tarama yönüne göre neden farklı sayıda koşu oluşturduğunu yatay ve dikey çizgilerden oluşan iki küçük örnekle göster."
  ],
  "core": [
    {
      "heading": "Koşu",
      "body": "Aynı simgenin kesintisiz tekrar ettiği bölüm. Koşu bir simge değişene kadar sürer. Böylece çıktı uzunluğu ham dizinin uzunluğuna değil koşu sayısının iki katına eşittir. Tekrarların yan yana gelip gelmediği sonucu doğrudan değiştirir."
    },
    {
      "heading": "Sayaç",
      "body": "Bir koşudaki tekrar sayısını saklayan alan. Diziyi AA, BB, AA, BB, AA, BB biçiminde altı koşuya böl. Altı koşunun her biri iki bayt gerektirir. Toplam altı çarpı iki bayttır."
    },
    {
      "heading": "Ham veri",
      "body": "Kodlama uygulanmadan önceki temel simge dizisi. Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir. Sayaç bir baytta tutuluyor ve bütün örnekler on iki simgeli. Uzun bir koşunun sayaç kapasitesini aşması veya dosyanın bir başlık taşıması gerekirse ek baytlar hesaba katılmalıdır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. On iki simgenin dizilişi ayarını değiştirince “Gösterimin uzunluğu (bayt)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "On iki simgenin dizilişi · AAAAAAAAAAAA",
        "predict": "Tek simgeden oluşan on iki hücre kaç kayıt verir?",
        "do": "“On iki simgenin dizilişi” ayarını AAAAAAAAAAAA olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 2. AAAAAAAAAAAA → A12. Her çift iki bayt.",
        "explain": "Tek uzun koşuyu göstermek için bir simge ve bir sayaç yeterlidir."
      },
      {
        "title": "On iki simgenin dizilişi · AABBAABBAABB",
        "predict": "İkişerli tekrarların olduğu satırda neden yer kazanılmaz?",
        "do": "“On iki simgenin dizilişi” ayarını AABBAABBAABB olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 12. AABBAABBAABB → A2 · B2 · A2 · B2 · A2 · B2. Her çift iki bayt.",
        "explain": "Her iki ham baytın yerine yine iki baytlık bir koşu kaydı geçer."
      },
      {
        "title": "On iki simgenin dizilişi · ABABABABABAB",
        "predict": "Sürekli değişen satırda kaç sayaç yazılır?",
        "do": "“On iki simgenin dizilişi” ayarını ABABABABABAB olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Ham gösterim = 12 / Sembol + sayaç çiftleri = 24. ABABABABABAB → A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1 · A1 · B1. Her çift iki bayt.",
        "explain": "Her hücre ayrı koşu başlatır. On iki sayacın yanında on iki simge gerekir."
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
    "prompt": "AABBAABBAABB dizisini saklarken ne kadar yer kazanılır?",
    "steps": [
      "Diziyi AA, BB, AA, BB, AA, BB biçiminde altı koşuya böl.",
      "Altı koşunun her biri iki bayt gerektirir. Toplam altı çarpı iki bayttır."
    ],
    "result": "Çıktı da girdi de on iki bayttır. Bu diziliş tam başa baş noktasındadır."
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
      "question": "On iki simgenin dizilişi → AAAAAAAAAAAA. “Sembol + sayaç çiftleri” satırında hangi değeri bulursun?",
      "options": [
        "12 bayt",
        "2 bayt",
        "24 bayt"
      ],
      "answer": 1,
      "explanation": "Tek uzun koşuyu göstermek için bir simge ve bir sayaç yeterlidir. AAAAAAAAAAAA → A12. Her çift iki bayt."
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
  "revision": "Aralık 2026"
};
