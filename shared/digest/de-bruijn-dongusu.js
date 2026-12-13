window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["de-bruijn-dongusu"] = {
  "slug": "de-bruijn-dongusu",
  "title": "Sekiz İşarette Bütün İkili Üçlüler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?",
  "hook": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?",
  "predict": "Pencere başlangıca döndüğünde toplam kaç farklı üçlü görmüş olacaksın?",
  "transfer": {
    "prompt": "Bir bileklikte siyah ve beyaz boncuklar var. Başlangıç boncuğunu değiştirerek saat yönünde okuyabileceğin her olası renk ikilisini tam bir kez görmek istiyorsun. En az kaç boncuk gerekir?",
    "answer": "Dört farklı sıralı ikili için dört başlangıç konumu gerekir. Siyah, siyah, beyaz, beyaz dizilimi yeterlidir. Son beyazdan ilk siyaha geçerken okuduğun ikili, açık bir dizide gözden kaçacak dördüncü olasılığı tamamlar."
  },
  "bigIdea": "İki olasılıklı üç konum 2³ = 8 farklı sözcük üretir. Halkada sekiz başlangıç vardır. Her başlangıçtan üç işaret okunduğunda bu sekiz pencerenin hepsi farklıysa halka, iki simgeli ve üçüncü mertebeden bir de Bruijn döngüsüdür.",
  "story": [
    "Bir kâğıt şeride 00010111 yazıp uçlarını yapıştır. Saydam bir pencereden art arda üç işaret görülebiliyor. Pencereyi birer yer kaydırırken okuduğun üçlüleri kaydet. Şeridin sonuna geldiğinde pencere halkanın başındaki işaretleri de görür.",
    "Rastgele sekiz işareti halka yapmak yeterli değildir. Örneğin yalnız sıfırlardan oluşan halka aynı pencereyi sürekli yineler. Döngü özelliği işaretlerin yalnız sayılarına değil dizilişine ve sondan başa sarma kuralına bağlıdır."
  ],
  "core": [
    {
      "heading": "Alfabe",
      "body": "Diziyi kurmak için kullanılabilen farklı simgelerin kümesi. İki olasılıklı üç konum 2³ = 8 farklı sözcük üretir. Halkada sekiz başlangıç vardır. Her başlangıçtan üç işaret okunduğunda bu sekiz pencerenin hepsi farklıysa halka, iki simgeli ve üçüncü mertebeden bir de Bruijn döngüsüdür."
    },
    {
      "heading": "Pencere",
      "body": "Bir dizinin seçilmiş konumundan başlayan sabit uzunlukta parçası. İlk altı başlangıç 000, 001, 010, 101, 011 ve 111 verir. Üçlülere sırayla birer yer kayarak ulaşılır. Yedinci konumdan iki son biri ve baştaki sıfırı okuyarak 110 elde et. Sekizinciden baştaki iki sıfıra sararak 100 oku."
    },
    {
      "heading": "Döngüsel dizi",
      "body": "Son konumdan sonra ilk konuma dönülerek okunabilen dizi. Son birden sonra ilk iki sıfır gelir. Böylece kapanış penceresi 100 olur. Rastgele sekiz işareti halka yapmak yeterli değildir. Örneğin yalnız sıfırlardan oluşan halka aynı pencereyi sürekli yineler. Döngü özelliği işaretlerin yalnız sayılarına değil dizilişine ve sondan başa sarma kuralına bağlıdır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Okunan pencere sayısı ayarını değiştirince “Üçlü sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Okunan pencere sayısı · 1",
        "predict": "İlk pencereden sonra kaç olası üçlü henüz görünmemiştir?",
        "do": "“Okunan pencere sayısı” ayarını 1 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Görülen farklı üçlü = 1 / Henüz görülmeyen üçlü = 7. Sırayla okunan pencereler: 000. Son sarmada başa dönülür.",
        "explain": "Sekiz olasılıktan yalnız 000 görüldüğü için geriye yedi kalır."
      },
      {
        "title": "Okunan pencere sayısı · 6",
        "predict": "Altı pencere okunduktan sonra düz bir şeritte neden durursun?",
        "do": "“Okunan pencere sayısı” ayarını 6 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Görülen farklı üçlü = 6 / Henüz görülmeyen üçlü = 2. Sırayla okunan pencereler: 000 · 001 · 010 · 101 · 011 · 111. Son sarmada başa dönülür.",
        "explain": "Sekiz simgelik doğrusal şeritte son iki başlangıç için sağda üç işaret kalmaz."
      },
      {
        "title": "Okunan pencere sayısı · 8",
        "predict": "Sekizinci pencerede başa sarma hangi üçlüyü verir?",
        "do": "“Okunan pencere sayısı” ayarını 8 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Görülen farklı üçlü = 8 / Henüz görülmeyen üçlü = 0. Sırayla okunan pencereler: 000 · 001 · 010 · 101 · 011 · 111 · 110 · 100. Son sarmada başa dönülür.",
        "explain": "Son birden sonra ilk iki sıfır gelir. Böylece kapanış penceresi 100 olur."
      }
    ]
  },
  "wow": [
    {
      "title": "Döngüsel dizi",
      "body": "İlk pencereden sonra kaç olası üçlü henüz görünmemiştir? Sekiz olasılıktan yalnız 000 görüldüğü için geriye yedi kalır. Sırayla okunan pencereler: 000. Son sarmada başa dönülür."
    },
    {
      "title": "Mertebe",
      "body": "Altı pencere okunduktan sonra düz bir şeritte neden durursun? Sekiz simgelik doğrusal şeritte son iki başlangıç için sağda üç işaret kalmaz. Sırayla okunan pencereler: 000 · 001 · 010 · 101 · 011 · 111. Son sarmada başa dönülür."
    },
    {
      "title": "de Bruijn döngüsü",
      "body": "Sekizinci pencerede başa sarma hangi üçlüyü verir? Son birden sonra ilk iki sıfır gelir. Böylece kapanış penceresi 100 olur. Sırayla okunan pencereler: 000 · 001 · 010 · 101 · 011 · 111 · 110 · 100. Son sarmada başa dönülür."
    }
  ],
  "worked": {
    "prompt": "00010111 halkasında son iki başlangıç hangi eksik üçlüleri tamamlar?",
    "steps": [
      "İlk altı başlangıç 000, 001, 010, 101, 011 ve 111 verir. Üçlülere sırayla birer yer kayarak ulaşılır.",
      "Yedinci konumdan iki son biri ve baştaki sıfırı okuyarak 110 elde et. Sekizinciden baştaki iki sıfıra sararak 100 oku."
    ],
    "result": "110 ve 100 eklenince sekiz farklı üçlü tamamlanır. Hiçbir üçlü iki kez sayılmaz."
  },
  "misconceptions": [
    {
      "myth": "Sekiz işaret olduğu için sekiz farklı üçlü zorunludur.",
      "truth": "Farklı konumlar aynı üçlüyü verebilir. Döngünün koşulu bütün pencere içeriklerinin ayrı olmasıdır."
    },
    {
      "myth": "Halkanın ilk konumunu değiştirmek bazı üçlüleri kaybettirir.",
      "truth": "Başlangıç noktası değişince okuma sırası döner. Bütün halka tarandığında görülen sekiz üçlü yine aynıdır."
    }
  ],
  "glossary": [
    {
      "term": "Alfabe",
      "definition": "Diziyi kurmak için kullanılabilen farklı simgelerin kümesi."
    },
    {
      "term": "Pencere",
      "definition": "Bir dizinin seçilmiş konumundan başlayan sabit uzunlukta parçası."
    },
    {
      "term": "Döngüsel dizi",
      "definition": "Son konumdan sonra ilk konuma dönülerek okunabilen dizi."
    },
    {
      "term": "Mertebe",
      "definition": "Bütün olasılıklarının görülmesi istenen pencerenin uzunluğu."
    },
    {
      "term": "de Bruijn döngüsü",
      "definition": "Belirlenmiş alfabeyle sabit uzunluktaki her sözcüğü döngüde bir kez içeren dizi."
    }
  ],
  "bridge": {
    "body": "İki bitlik sözcükleri düğüm, üç bitlikleri yönlü kenar gibi göster. Örneğin 101 kenarı 10 düğümünden 01 düğümüne gider. Her kenarı bir kez kullanan kapalı yürüyüş art arda örtüşen pencerelerden döngüyü yeniden kurar.",
    "topics": [
      "Alfabe",
      "Pencere",
      "Döngüsel dizi"
    ]
  },
  "quiz": [
    {
      "question": "Okunan pencere sayısı → 1. “Görülen farklı üçlü” satırında hangi değeri bulursun?",
      "options": [
        "6 üçlü",
        "8 üçlü",
        "1 üçlü"
      ],
      "answer": 2,
      "explanation": "Sekiz olasılıktan yalnız 000 görüldüğü için geriye yedi kalır. Sırayla okunan pencereler: 000. Son sarmada başa dönülür."
    },
    {
      "question": "Sekiz İşarette Bütün İkili Üçlüler örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Sekiz işaret olduğu için sekiz farklı üçlü zorunludur.",
        "Halkanın ilk konumunu değiştirmek bazı üçlüleri kaybettirir.",
        "Farklı konumlar aynı üçlüyü verebilir. Döngünün koşulu bütün pencere içeriklerinin ayrı olmasıdır."
      ],
      "answer": 2,
      "explanation": "Farklı konumlar aynı üçlüyü verebilir. Döngünün koşulu bütün pencere içeriklerinin ayrı olmasıdır. Rastgele sekiz işareti halka yapmak yeterli değildir. Örneğin yalnız sıfırlardan oluşan halka aynı pencereyi sürekli yineler. Döngü özelliği işaretlerin yalnız sayılarına değil dizilişine ve sondan başa sarma kuralına bağlıdır."
    },
    {
      "question": "Okunan pencere sayısı → 8. “Görülen farklı üçlü” satırında hangi değeri bulursun?",
      "options": [
        "8 üçlü",
        "1 üçlü",
        "6 üçlü"
      ],
      "answer": 0,
      "explanation": "Son birden sonra ilk iki sıfır gelir. Böylece kapanış penceresi 100 olur. Sırayla okunan pencereler: 000 · 001 · 010 · 101 · 011 · 111 · 110 · 100. Son sarmada başa dönülür."
    }
  ],
  "next": [
    {
      "href": "gray-kodu.html",
      "title": "Gray Kodunda Komşu Sayaç Durumları",
      "why": "Bir sayaç 7'den 8'e geçerken dört işaret birden değişiyor. Aynı sayıları tek bitlik geçişlerle sıralayabilir misin?"
    },
    {
      "href": "donen-kolyelerde-sayma.html",
      "title": "Dönen İki Renkli Kolyeleri Saymak",
      "why": "Boncukların ilkini işaretlemediğin iki renkli bir kolyede kaç farklı diziliş kalır?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · De Bruijn döngüleri",
      "url": "https://mathworld.wolfram.com/deBruijnSequence.html",
      "note": "Döngü kapanırken belirli uzunluktaki bütün sözcüklerin birer kez görünme koşulunu tanımlar."
    },
    {
      "title": "Stanford · De Bruijn dizileri ve döngüsel bit konumları",
      "url": "https://graphics.stanford.edu/~seander/bithacks.html#IntegerLogDeBruijn",
      "note": "Bir De Bruijn dizisindeki benzersiz bit pencerelerinden yararlanan somut bir uygulama gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
