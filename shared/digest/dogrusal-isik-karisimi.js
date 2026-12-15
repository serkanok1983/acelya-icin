window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dogrusal-isik-karisimi"] = {
  "slug": "dogrusal-isik-karisimi",
  "title": "Griyi Işıkta ve sRGB Kodunda Karıştırmak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı beyaz payını iki yoldan tek piksele indir. Ekran kodlarını ve ışık miktarlarını ayrı ayrı karıştırıp iki griyi karşılaştır.",
  "hook": "Dört kareden üçünü siyaha, birini beyaza boya. Hepsini tek piksele küçülttüğünde o pikselin gri kodu kaç olmalı?",
  "predict": "Seçtiğin beyaz payında iki gri kodu nasıl sıralarsın? Hangi hesap beyazın ışığını seçtiğin oranda korur?",
  "transfer": {
    "prompt": "Bir çizimde siyah zemin üzerindeki beyaz çizgi bir pikselin dörtte birini kaplıyor. Kenarı yumuşatırken o piksele 255’in dörtte biri olan 64 kodunu vermek neden çizgiyi fazla inceltebilir?",
    "answer": "Pikselin yaydığı ışık beyazın dörtte biri olmalı. sRGB’de 64 kodu beyazın ancak yaklaşık yüzde 5’i kadar ışık verir. Dörtte bir yoğunluğu önce doğrusal ölçekte hesaplayıp sonra kodlarsan yaklaşık 137 bulursun."
  },
  "bigIdea": "sRGB kodu ile ışık miktarı arasındaki ilişki eğridir. Siyahla beyazın kodlarını ortalarsan 128, ışık miktarlarını ortalayıp sonucu sRGB’ye çevirirsen 188 elde edersin. Bunlar ekrana yazılacak iki ayrı gri kodudur.",
  "story": [
    "Bir fotoğraftaki satranç tahtasını o kadar küçültüyorsun ki dört kare tek piksele sığıyor. İki beyaz, iki siyah kare var. Siyahın kodu 0, beyazın 255. Dördünü toplayıp dörde böldüğünde 127,5 çıkıyor. Ekrana en yakın tam sayıyı yazıyorsun. Peki bu 128, karelerin toplam ışığını aynı alanda koruyabiliyor mu?",
    "İdeal bir sRGB ekranında 128 kodu beyazın ışığının yaklaşık beşte birine karşılık gelir. Oysa yarısı beyazla kaplı bir alanda ortalama ışık yarım olmalıydı. Bu kez siyahı sıfır, beyazı bir birim ışık olarak al. Ortalamayı bul ve eğri üzerinde yarımdan yukarı çık. Elde ettiğin kod yaklaşık 188."
  ],
  "core": [
    {
      "heading": "sRGB’de sayı ne anlatır?",
      "body": "Bu örnekte kırmızı, yeşil ve mavi kanallar aynı değeri alır. Bu yüzden üç sayı yerine tek bir gri koduyla konuşabiliriz. Her kanal sekiz bit olduğunda kod 0 ile 255 arasındadır. Eşit kod farkları her yerde eşit ışık farkı üretmez."
    },
    {
      "heading": "Işık miktarlarını toplamak",
      "body": "Dört eş alandan birini beyaz bırakırsan o alan bir birim, öteki üçü sıfır birim ışık verir. Alan başına ortalama ışık dörtte birdir. İdeal siyah ve beyaz uçları için bu oran doğrudan beyazın alan payına eşittir."
    },
    {
      "heading": "Eğriyi iki yönde okumak",
      "body": "Işık payını biliyorsan sarı eğriye çıkıp kodu oku. Bir kodun ne kadar ışık vereceğini merak ediyorsan tersine git. Ekrandaki kodu tam sayıya yuvarladıktan sonra geri okuduğun oran, ilk hedefinden biraz farklı olabilir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Beyaz payını ayarla</a>. Animasyondaki üst gri kartlarda sağda, alt gri soldadır. Tam sayı koda çevrildikten sonra her iki grinin verdiği ışığı oku.",
    "experiments": [
      {
        "title": "Beyazın payı (%) · 0 %",
        "predict": "Beyaz hiç yoksa iki pencere arasında fark kalır mı?",
        "do": "Beyaz payını %0’a indir. İki kodu ve ışık yüzdelerini birlikte oku.",
        "observe": "İki kod da sıfır ve iki pencere de siyah. Hesaplar aynı uçtan başlıyor.",
        "explain": "Siyah, kod ile ışık eksenlerinin ortak başlangıç noktasıdır."
      },
      {
        "title": "Beyazın payı (%) · 50 %",
        "predict": "%50 beyazda gösterilen iki kodun ışığı yaklaşık kaç olur?",
        "do": "%50’yi sabitle. %25’i aç ve iki örnekte de soldaki griyi sağdakiyle karşılaştır.",
        "observe": "Yarım payda soldaki 128 yaklaşık %21,6 ışık verir. Sağdaki 188 yaklaşık %50,3’e ulaşır.",
        "explain": "Önce ışığı karıştırdığında geri okunan değer hedefe yaklaşır. Kodda karıştırma ara tonları koyulaştırır."
      },
      {
        "title": "Beyazın payı (%) · 100 %",
        "predict": "Tam beyaza geldiğinde iki hesap yeniden buluşur mu?",
        "do": "%50’yi sabit tut. Sağdaki örneği %100’e kadar ilerlet.",
        "observe": "Son noktada iki pencerenin kodu da 255, ışık karşılığı da %100.",
        "explain": "Kod doğrusu ile ışık eğrisi iki uçta aynı noktalardan geçer. Ara tonlarda yolları ayrılır."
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
    "prompt": "Bir beyaz ve üç siyah kare, eşit alanlarıyla tek bir gri piksele dönüşecek. İki yöntem hangi kodları verir?",
    "steps": [
      "Kodları topla. 255 / 4 = 63,75 olduğu için kod ortalaması 64’e yuvarlanır.",
      "Işıkları topla. 1 / 4 = 0,25 elde edersin. Bu değeri sarı eğriye taşı.",
      "sRGB kodlaması 255 × (1,055 × 0,25^(1/2,4) − 0,055) ≈ 136,96 verir."
    ],
    "result": "İki kod 64 ve 137. İlki beyazın ışığının yaklaşık %5,1’ini, ikincisi %25’ini üretir.",
    "title": "Dört karenin tek pikseli"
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
      "question": "Beyaz payı sıfırsa ışığı karıştırıp ekrana çevirdiğinde hangi kodu bulursun?",
      "options": [
        "188 gri kodu",
        "255 gri kodu",
        "0 gri kodu"
      ],
      "answer": 2,
      "explanation": "İki yöntem de siyah uçta 0 verir."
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
  }
};
