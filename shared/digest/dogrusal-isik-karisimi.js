window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dogrusal-isik-karisimi"] = {
  "slug": "dogrusal-isik-karisimi",
  "title": "Griyi Işıkta ve sRGB Kodunda Karıştırmak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki gri arasında geçiş yap. Renk kodunu doğrudan değiştirirken ve ışık miktarını karıştırırken ekranda beliren tonları karşılaştır.",
  "hook": "Siyahla beyazın tam ortasındaki gri neden iki ayrı sayı verebilir? Bir görüntü siyah ekrandan beyaz ekrana yavaşça geçiyor. Sürenin yarısında ekranın yarı güçte ışık vermesini istiyorsun. Kanal kodunu 255’in yarısına getirmek yeterli mi?",
  "predict": "Işığın dörtte biri kadar beyaz istediğinde doğrudan kod hesabı ile ışık hesabı aynı griyi verir mi?",
  "transfer": {
    "prompt": "İlk karede ışık düzeyi 0,2 ve son karede 1 ise yarı yolda hedef ışık yine 0,5 midir?",
    "answer": "Bu kez iki uçtan biri sıfırdan büyük. Eşit paylarla 0,5 × 0,2 + 0,5 × 1 = 0,6 elde edilir. Kodu bu hedefe göre bulursun."
  },
  "bigIdea": "sRGB kodu ile ekrandan çıkan ışığın doğrusal karşılığı aynı hızda artmaz. <strong>Doğrusal ışıkta karıştırmak</strong> için önce kodları ışık değerlerine çevir, sonra ağırlıklı ortalamayı al ve yeniden kodla.",
  "story": [
    "Bir fotoğraftaki satranç tahtasını o kadar küçültüyorsun ki dört kare tek piksele sığıyor. İki beyaz, iki siyah kare var. Siyahın kodu 0, beyazın 255. Dördünü toplayıp dörde böldüğünde 127,5 çıkıyor. Ekrana en yakın tam sayıyı yazıyorsun. Peki bu 128, karelerin toplam ışığını aynı alanda koruyabiliyor mu?",
    "İdeal bir sRGB ekranında 128 kodu beyazın ışığının yaklaşık beşte birine karşılık gelir. Oysa yarısı beyazla kaplı bir alanda ortalama ışık yarım olmalıydı. Bu kez siyahı sıfır, beyazı bir birim ışık olarak al. Ortalamayı bul ve eğri üzerinde yarımdan yukarı çık. Elde ettiğin kod yaklaşık 188."
  ],
  "core": [
    {
      "heading": "Kodu ölçekle",
      "body": "Sekiz bitlik bir gri kodunu 255’e bölünce 0 ile 1 arasında bir sayı elde edersin. Bu sayı ekrana gönderilen komutun ölçeklenmiş hâlidir. Işığın beyaza oranını bulmak için sRGB dönüşüm eğrisini kullanman gerekir.",
      "more": "sRGB’de sayı ne anlatır?",
      "further": [
        "<strong>sRGB’de sayı ne anlatır?</strong> Bu örnekte kırmızı, yeşil ve mavi kanallar aynı değeri alır. Bu yüzden üç sayı yerine tek bir gri koduyla konuşabiliriz. Her kanal sekiz bit olduğunda kod 0 ile 255 arasındadır. Eşit kod farkları her yerde eşit ışık farkı üretmez."
      ]
    },
    {
      "heading": "İki griyi birleştir",
      "body": "İlk rengin bağıl ışıklılığı 0,2 ve ikincininki 0,8 olsun. Eşit paylarla ışık karışımında sonuç 0,5 olur. Bu değeri yeniden ekrana yazmak için dönüşüm eğrisini bu kez ters yönde kullan.",
      "more": "Işık miktarlarını toplamak",
      "further": [
        "<strong>Işık miktarlarını toplamak</strong> Dört eş alandan birini beyaz bırakırsan o alan bir birim, öteki üçü sıfır birim ışık verir. Alan başına ortalama ışık dörtte birdir. İdeal siyah ve beyaz uçları için bu oran doğrudan beyazın alan payına eşittir."
      ]
    },
    {
      "heading": "Yuvarlamayı sona bırak",
      "body": "Ekrana yalnızca tam sayılı kodlar yazılıyorsa ideal ışık değerine tam denk gelen bir gri bulamayabilirsin. İlk önce bütün hesabı yeterli duyarlılıkla tamamla. Son kodu en yakın tam sayıya yuvarladıktan sonra ışığı yeniden ölç.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Eğriyi iki yönde okumak</strong> Işık payını biliyorsan sarı eğriye çıkıp kodu oku. Bir kodun ne kadar ışık vereceğini merak ediyorsan tersine git. Ekrandaki kodu tam sayıya yuvarladıktan sonra geri okuduğun oran, ilk hedefinden biraz farklı olabilir.",
        "<strong>Dört karenin tek pikseli</strong>",
        "Bir beyaz ve üç siyah kare, eşit alanlarıyla tek bir gri piksele dönüşecek. İki yöntem hangi kodları verir?",
        "Kodları topla. 255 / 4 = 63,75 olduğu için kod ortalaması 64’e yuvarlanır.",
        "Işıkları topla. 1 / 4 = 0,25 elde edersin. Bu değeri sarı eğriye taşı.",
        "sRGB kodlaması 255 × (1,055 × 0,25^(1/2,4) − 0,055) ≈ 136,96 verir.",
        "İki kod 64 ve 137. İlki beyazın ışığının yaklaşık %5,1’ini, ikincisi %25’ini üretir."
      ]
    }
  ],
  "lab": {
    "intro": "Siyahla beyazı önce uçlarda, sonra yarı payda karşılaştır.",
    "experiments": [
      {
        "title": "İlk kare",
        "predict": "Beyazın payı sıfırken iki yöntemin çıktıları arasında fark olabilir mi?",
        "do": "Beyaz payını %0’a indir. İki kodu ve ışık yüzdelerini birlikte oku.",
        "observe": "İki kod da sıfır ve iki pencere de siyah. Hesaplar aynı uçtan başlıyor.",
        "explain": "Siyah, kod ile ışık eksenlerinin ortak başlangıç noktasıdır.",
        "id": "deney-beyazin-payi-0"
      },
      {
        "title": "Yarı yol",
        "predict": "128 kodu beyaz ışığın yarısını verir mi?",
        "do": "%50’yi sabitle. %25’i aç ve iki örnekte de soldaki griyi sağdakiyle karşılaştır.",
        "observe": "Yarım payda soldaki 128 yaklaşık %21,6 ışık verir. Sağdaki 188 yaklaşık %50,3’e ulaşır.",
        "explain": "Önce ışığı karıştırdığında geri okunan değer hedefe yaklaşır. Kodda karıştırma ara tonları koyulaştırır.",
        "id": "deney-beyazin-payi-50"
      },
      {
        "title": "Son kare",
        "predict": "Beyazın payı yüzde yüze gelince iki eğri yeniden buluşur mu?",
        "do": "%50’yi sabit tut. Sağdaki örneği %100’e kadar ilerlet.",
        "observe": "Son noktada iki pencerenin kodu da 255, ışık karşılığı da %100.",
        "explain": "Kod doğrusu ile ışık eğrisi iki uçta aynı noktalardan geçer. Ara tonlarda yolları ayrılır.",
        "id": "deney-beyazin-payi-100"
      }
    ]
  },
  "wow": [
    {
      "title": "Yarının yakınında",
      "body": "188’i ışığa geri çevirince yaklaşık %50,3 elde edersin. Aradaki küçük fark, kodu sekiz bitlik bir tam sayıya yuvarladığın için oluştu."
    },
    {
      "title": "Aynı griye iki yol",
      "body": "%50 beyazı kodda karıştırmakla yaklaşık %21,6 beyazı ışıkta karıştırmak birbirine çok yakın griler verir. İki hesabın başlangıç payları farklıdır."
    },
    {
      "title": "Rakamlarla gözün arasındaki fark",
      "body": "İki gri arasındaki kod farkını hesaplayabilirsin. Hangisinin sana görsel olarak tam ortada geldiği ise çevreye ve ekrana da bağlıdır."
    }
  ],
  "worked": {
    "title": "Bir çeyrek geçiş",
    "prompt": "İlk renk siyah, son renk beyaz. Yolun dörtte birinde kodları karıştırırsan ve ışıkları karıştırırsan hangi değerleri alırsın?",
    "result": "0,537 × 255 yaklaşık 137 olur. Aynı paya rağmen 137 kodu 64’ten çok daha açık görünür.",
    "steps": [
      "Kod yolunda 0,25 × 255 = 63,75. En yakın kod 64.",
      "Işık yolunda hedef 0,25. Ters sRGB eğrisi bu değeri yaklaşık 0,537’ye taşır."
    ]
  },
  "misconceptions": [
    {
      "myth": "Kod ortalaması her koşulda ışık ortalamasıdır.",
      "truth": "sRGB kodları doğrusal ışıkla orantılı olmadığından ara değerler ayrılabilir."
    },
    {
      "myth": "Daha büyük kod yalnız daha çok beyaz eklendiğini gösterir.",
      "truth": "Aynı beyaz payında bile kullanılan karışım uzayı sayısal sonucu değiştirir."
    }
  ],
  "glossary": [
    {
      "term": "sRGB",
      "definition": "Renk bileşenleri ve aktarım eğrisi tanımlı bir renk uzayı."
    },
    {
      "term": "Doğrusal ışık",
      "definition": "Sayısal değerin ışık yoğunluğuyla orantılı olduğu gösterim."
    },
    {
      "term": "Aktarım eğrisi",
      "definition": "Doğrusal ışığı kod değerine dönüştüren işlev."
    },
    {
      "term": "Gri kodu",
      "definition": "Eşit kırmızı, yeşil ve mavi bileşenlerinin ortak sayısı."
    },
    {
      "term": "Ağırlık",
      "definition": "Bir ucun karışıma ne ölçüde katıldığını belirten pay."
    }
  ],
  "bridge": {
    "body": "Bir görüntünün kenarlarını küçültürken piksel ortalamasının hangi uzayda alınacağını belirt. Yarı siyah yarı beyaz bir örneğin tek piksele inerken ürettiği iki griyi karşılaştır.",
    "topics": [
      "sRGB",
      "Doğrusal ışık",
      "Aktarım eğrisi"
    ]
  },
  "quiz": [
    {
      "question": "Eşit ağırlıklı iki doğrusal ışık değeri 0,3 ve 0,9. Karışım kaçtır?",
      "answer": 2,
      "options": [
        "0,3",
        "0,9",
        "0,6",
        "1,2"
      ],
      "explanation": "Değerleri toplayıp ikiye bölünce 1,2/2 = 0,6 bulunur."
    },
    {
      "question": "Aynı payda iki farklı ara gri elde etmeyi ne açıklar?",
      "options": [
        "Kod ortalaması her koşulda ışık ortalamasıdır.",
        "Daha büyük kod yalnız daha çok beyaz eklendiğini gösterir.",
        "sRGB kodları doğrusal ışıkla orantılı olmadığından ara değerler ayrılabilir."
      ],
      "answer": 2,
      "explanation": "Koddan ışığa geçiş doğrusal olmadığı için ortalamayı hangi değerlerle aldığın sonucu değiştirir."
    },
    {
      "question": "Beyaz payı %100 olduğunda kod ortalaması ne olur?",
      "options": [
        "255 gri kodu",
        "0 gri kodu",
        "188 gri kodu"
      ],
      "answer": 0,
      "explanation": "Karışıma yalnız beyaz katılıyor. Sekiz bitlik beyazın kodu 255’tir."
    }
  ],
  "next": [
    {
      "href": "metin-zemin-karsitligi.html",
      "title": "Beyaz Zeminde Gri Metnin Karşıtlığı",
      "why": "Birbirine çok yakın iki gri metinden hangisinin erişilebilirlik eşiğini geçtiğini yuvarlamadan belirleyebilir misin?"
    },
    {
      "href": "genlik-nicemleme.html",
      "title": "Genlik Nicemlemesi ve Hata",
      "why": "Aynı dört gerilimi daha ince bir ızgaraya yuvarlarsan hangi ayrıntıyı geri kazanabilirsin?"
    }
  ],
  "sources": [
    {
      "title": "W3C · CSS renk uzaylarında enterpolasyon",
      "url": "https://www.w3.org/TR/css-color-4/",
      "note": "Renk enterpolasyonunun seçilen renk uzayına neden bağlı olduğunu tanımlar."
    },
    {
      "title": "W3C · sRGB aktarım işlevi",
      "url": "https://www.w3.org/Graphics/Color/sRGB",
      "note": "Doğrusal kanaldan sRGB koduna dönüşümün parçalı işlevini verir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "%50": {
      "at": 500,
      "question": "Yolun bu anında eğri ve doğru hangi kodları gösteriyor?",
      "description": "Beyaz payı %25’e geldi. Turkuaz doğru 64, sarı eğri 137 koduna ulaşıyor."
    },
    "%25": {
      "at": 500,
      "question": "İki kodun geri verdiği ışık oranlarından hangisi seçili anın payına daha yakın?",
      "description": "Beyaz payı %12,5. Turkuaz noktada 32, sarı noktada 99 yazıyor."
    }
  },
  "reading": {
    "question": "Siyahla beyazın tam ortasındaki gri neden iki ayrı sayı verebilir?",
    "intro": "Bir görüntü siyah ekrandan beyaz ekrana yavaşça geçiyor. Sürenin yarısında ekranın yarı güçte ışık vermesini istiyorsun. Kanal kodunu 255’in yarısına getirmek yeterli mi?",
    "lens": "Beyazın payı artarken aynı düşey çizginin iki eğriyi kestiği yerleri izle. Hangi çizgi ekrana yazılacak daha büyük kodu veriyor?",
    "practice": "İki karışımı yan yana gör",
    "takeaway": "İki yol başlangıçta ve bitişte aynı renge varır. Aradaki karelerde kod ortalaması daha koyu kalabilir. Farkı karşılaştırırken görüntünün hangi büyüklükte eşit adımlarla değişmesini istediğini belirt."
  }
};
