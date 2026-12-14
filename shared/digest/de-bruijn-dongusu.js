window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["de-bruijn-dongusu"] = {
  "slug": "de-bruijn-dongusu",
  "title": "Sekiz İşarette Bütün İkili Üçlüler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sekiz boncukla sekiz farklı üçlü oluşturabilir misin? Son boncuğu değiştir, pencere başa dönerken hangi üçlünün eksildiğini izle.",
  "moments": {
    "1 ile kapat": {
      "at": 724,
      "question": "111’i gördüğün anda neden henüz sekiz farklı üçlü saymış olmuyorsun? Son iki pencere hangi boncukları yeniden kullanıyor?",
      "description": "Altıncı pencerede 111 var. Son iki pencere halkanın başına taşacak."
    },
    "0 ile kapat": {
      "at": 724,
      "question": "İlk altı pencere farklıyken son adımda tekrar nasıl oluştu? Halkayı kapatan boncuğun etkisini anlatır mısın?",
      "description": "Altıncı pencerede 110 var. İlk altı üçlü birbirinden farklı."
    }
  },
  "hook": "Bir bileklikte sekiz boncuk var. Her boncukta ya 0 ya 1 yazıyor. Arkadaşın bilekliği döndürüyor ve sana yalnızca yan yana üç boncuğu gösteriyor. Bu üç işaretten hangi boncukta okumaya başladığını her seferinde bulabilir misin?",
  "predict": "Altıncı pencereden sonra iki kez başa saracaksın. Son boncuğu seçtiğin halkada hangi üçlüler tamamlanır, kaç farklı üçlü elde edersin?",
  "transfer": {
    "prompt": "Üç renkli boncuklarla bir halka kuracaksın. Aynı renkten iki komşu da olabilir. Saat yönünde görülebilecek her sıralı renk ikilisini tam bir kez okumak için kaç boncuk gerekir? 001021122 dizisini sınayabilir misin?",
    "answer": "İlk renk için üç, ikinci renk için üç seçeneğin olduğundan dokuz ayrı başlangıç gerekir. Diziyi halka yapınca sırasıyla 00, 01, 10, 02, 21, 11, 12, 22 ve 20 okursun. Son ikili başa dönerken tamamlanır. Dokuz başlangıç birbirinden farklı dokuz ikili verdiği için dokuz boncuk yeter."
  },
  "bigIdea": "Üç konumun her biri için iki seçim var. Böylece 2 × 2 × 2 = 8 farklı üçlü yazabilirsin. Sekiz boncuklu halkada da sekiz başlangıç var. Her üçlü bir kez görünüyorsa gördüğün üç işaret başlangıç yerini belirler. Böyle bir dizilişe <strong>de Bruijn döngüsü</strong> denir.",
  "story": [
    "00010111 dizisini bir şeride yaz. Bir kâğıda üç işareti gösterecek kadar geniş bir pencere aç. İlk bakışta 000 görüyorsun. Pencereyi bir yer kaydırınca 001 beliriyor. Dikkat et, ilk okumadaki son iki sıfırı ikinci okumada yeniden kullandın. Böylece üçlüleri ayrı ayrı yazmak için gerekecek 24 işaretten tasarruf ediyorsun.",
    "Pencere 111’e gelince elindeki şeritte ilerleyecek yer kalmaz. Şeridin uçlarını birleştir ve kaldığın yerden devam et. Artık son boncuğun komşusu ilk boncuk. Bu küçük değişiklik iki yeni başlangıca izin veriyor. Kapattığın yere bir çizgi çekersen hangi üçlülerin bu çizgiyi geçtiğini bulabilirsin."
  ],
  "core": [
    {
      "heading": "Pencereler nasıl örtüşür?",
      "body": "101 gördüğünde bir sonraki pencerenin ilk iki işaretini hemen söyleyebilirsin. İlk 1 dışarıda kalır, geriye 01 kalır. Yeni gelen işaret 0 ise 010, 1 ise 011 okursun. Burada 001’e geçemezsin. Önceki pencerenin son iki işareti yeni pencerenin başını belirler."
    },
    {
      "heading": "Düz şeritle halka arasındaki fark",
      "body": "Sekiz işaretli düz bir şeritte ilk altı konumdan üç işaret okuyabilirsin. Yedinci konumda iki, sekizinci konumda bir işaret kalır. Halkada sağa doğru devam edip eksik işaretleri baştan alırsın. Aynı sekiz üçlüyü düz şeritte göstermek istersen 00010111 dizisinin sonuna ilk iki sıfırı bir kez daha yaz.",
      "formula": "Düz şeritte 8 − 3 + 1 = 6 başlangıç<br>Halkada 8 başlangıç"
    },
    {
      "heading": "Bir boncuk değişince kaç pencere değişir?",
      "body": "Son boncuk üç ayrı okumanın parçası. Altıncı pencerede son, yedinci pencerede orta, sekizinci pencerede ilk sırada. Bu boncuğu 1’den 0’a çevirirsen ilk beş okuman değişmez. Geri kalan üç okumanın her birini yeniden yaz. Sonuçları sıraya dizdiğinde 000 iki kez belirir, 111 kaybolur."
    },
    {
      "heading": "Konumu okumak",
      "body": "Pencerede 100 gördüğünde 00010111 halkasında sekizinci boncuktasın. Son boncuğu değiştirdiğinde aynı üçlü bu kez yedinci konumda okunur. Bir işaret dizisini adres olarak kullanmak için önce hangi halkayı kullandığını bilmen, sonra da her pencerenin benzersiz olduğunu sınaman gerekir."
    }
  ],
  "lab": {
    "intro": "Bu denemede halka 00010111 olarak sabit. Okunan pencere sayısını değiştir. Her denemede bir sonraki üçlünün hangi iki işaretle başlayacağını tahmin et.",
    "experiments": [
      {
        "title": "İlk üçlüden sonrakini kur",
        "predict": "000 gördükten sonra bir adımda 010 görmek mümkün mü?",
        "do": "Pencere sayısını 1 yapıp sonucu sabitle. Ayarı 2’ye getir ve iki üçlünün ortak bölümünü bul.",
        "observe": "İlk okuma 000, ikincisi 001. Sağda şimdi iki farklı üçlü ve henüz görülmeyen altı olasılık var.",
        "explain": "İlk okumanın son iki sıfırı yeni pencerenin başına gelir. 010 ikinci sırada olamaz.",
        "id": "deney-okunan-pencere-sayisi-1"
      },
      {
        "title": "Şeridin ucunu bul",
        "predict": "Altı başlangıçtan sonra göremediğin iki üçlü hangileri?",
        "do": "Ayarı 6’ya getir. Listede 1 ile başlayan üçlüleri bul ve dört olası üçlüyle karşılaştır.",
        "observe": "101 ve 111 var. Eksik kalan 100 ile 110 için en az bir kez başa dönmek gerekiyor.",
        "explain": "İlk altı pencere düz şeritte de okunabilir. Son iki başlangıçtan sonra şeridin sağında üç işaret kalmaz.",
        "id": "deney-okunan-pencere-sayisi-6"
      },
      {
        "title": "Bir turu tamamla",
        "predict": "Yedinci ve sekizinci pencerelerden hangisi baştaki iki sıfırı da kullanır?",
        "do": "Yedi penceredeki sonucu sabitle. Ardından sekiz pencereyi aç. İki listenin son elemanlarını karşılaştır.",
        "observe": "Yedinci pencere 110, sekizinci pencere 100. Farklı üçlü sayısı yediden sekize çıkar.",
        "explain": "Yedinci konumda iki boncuk kalır, baştan bir boncuk alırsın. Son konumda tek boncuk kalır, baştan iki tane alırsın.",
        "id": "deney-okunan-pencere-sayisi-8"
      }
    ]
  },
  "wow": [
    {
      "title": "Bilekliği döndür",
      "body": "00010111’i ikinci konumdan okumaya başla. Üçlülerin sırası değişir ama başlangıçların tümünü gezdiğinde işaretlediğin kutular aynı kalır."
    },
    {
      "title": "Her renkten dört tane yetmez",
      "body": "01010101 halkasında dört sıfır ve dört bir var. Pencere ise sırayla yalnız 010 ve 101’i gösterir. Olasılıkları kapsamak dizilişe de bağlıdır."
    },
    {
      "title": "Daha geniş pencere",
      "body": "Pencereyi dört işarete çıkarırsan 16 farklı sözcük gerekir. Her boncuk tek bir başlangıç sunduğundan sekiz boncuklu bilekliğe artık sığamazsın."
    }
  ],
  "worked": {
    "prompt": "00010110 halkasında gözlerin kapalıyken pencereyi rastgele bir konuma getiriyorsun. 000 okudun. Hangi konumda olduğunu belirlemek için bir boncuk daha görmen yeter mi?",
    "steps": [
      "Konumları soldan 1 ile 8 arasında numaralandır. İlk üç boncuk 000. Sekizinci boncuktan başlarsan ilk iki boncuğa dönerek yine 000 okursun.",
      "Birinci konumdan dört boncuk okursan 0001 elde edersin. Sekizinci konumdan dört boncuk okursan 0000 elde edersin.",
      "Dördüncü işareti karşılaştır. 1 gördüysen birinci, 0 gördüysen sekizinci konumdan başladın."
    ],
    "result": "Bu iki olasılık için dördüncü işaret yeter. Geçerli bir üçüncü mertebe de Bruijn döngüsünde ise konumu ilk üç işaret belirlerdi."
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
      "question": "Pencerende 011 yazıyor. Bir yer kaydırdığında hangisini okuyabilirsin?",
      "options": [
        "010",
        "101",
        "110"
      ],
      "answer": 2,
      "explanation": "Önceki pencerenin son iki işareti olan 11, yeni pencerenin başında kalır."
    },
    {
      "question": "Sekiz farklı üçlüyü birer kez gösterecek düz bir şeritte en az kaç işaret gerekir?",
      "options": [
        "8 işaret",
        "9 işaret",
        "10 işaret"
      ],
      "answer": 2,
      "explanation": "İlk üçlüye üç, ardından gelen yedi üçlüye birer işaret gerekir. Halkayı açınca baştaki iki işareti sona ekleyebilirsin."
    },
    {
      "question": "Sekiz boncuklu bir halkada tek boncuğun rengini değiştirince kaç başlangıcın üçlüsü değişir?",
      "options": [
        "Üç",
        "Bir",
        "Sekiz"
      ],
      "answer": 0,
      "explanation": "Boncuk bir pencerede başta, birinde ortada, birinde sonda yer alır. Diğer beş okuma aynı kalır."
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
