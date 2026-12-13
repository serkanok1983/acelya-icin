window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dogrusal-isik-karisimi"] = {
  "slug": "dogrusal-isik-karisimi",
  "title": "Griyi Işıkta ve sRGB Kodunda Karıştırmak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Siyahla beyazın tam ortasını isteyen iki tasarımcı neden 128 ve 188 gibi farklı gri kodları bulur?",
  "hook": "Siyahla beyazın tam ortasını isteyen iki tasarımcı neden 128 ve 188 gibi farklı gri kodları bulur?",
  "predict": "Beyazın payı aynıyken hangi pencerede daha açık bir gri göreceksin?",
  "transfer": {
    "prompt": "Bir çizimde siyah zemin üzerindeki beyaz çizgi bir pikselin dörtte birini kaplıyor. Kenarı yumuşatırken o piksele 255’in dörtte biri olan 64 kodunu vermek neden çizgiyi fazla inceltebilir?",
    "answer": "Pikselin yaydığı ışık beyazın dörtte biri olmalı. sRGB’de 64 kodu beyazın ancak yaklaşık yüzde 5’i kadar ışık verir. Dörtte bir yoğunluğu önce doğrusal ölçekte hesaplayıp sonra kodlarsan yaklaşık 137 bulursun."
  },
  "bigIdea": "Doğrusal ışıkta beyazın yarısı ışık yoğunluğunun yarısıdır. sRGB aktarım eğrisi doğrusal olmadığı için bu yoğunluğun kodu, siyahla beyazın sayısal kod ortalamasından daha büyüktür.",
  "story": [
    "Bir tasarımcı geçiş şeridinin ortasını hesaplıyor. Bir yöntemde uçların sayısal sRGB kodlarını karıştırıyor. Diğerinde uçları önce ışık yoğunluğuna dönüştürüyor, karışımı yapıp yeniden ekrana uygun kodla gösteriyor.",
    "Model akromatik siyah ve beyaz uçları, ideal sRGB aktarımını ve sekiz bitlik çıkışı kullanır. Ekran parlaklığı, ortam aydınlığı ve gözün algısal eşit aralıkları ayrı sorulardır. Bir görüntünün kenarlarını küçültürken piksel ortalamasının hangi uzayda alınacağını belirt. Yarı siyah yarı beyaz bir örneğin tek piksele inerken ürettiği iki griyi karşılaştır."
  ],
  "core": [
    {
      "heading": "sRGB",
      "body": "Renk bileşenleri ve aktarım eğrisi tanımlı bir renk uzayı. Doğrusal ışıkta beyazın yarısı ışık yoğunluğunun yarısıdır. sRGB aktarım eğrisi doğrusal olmadığı için bu yoğunluğun kodu, siyahla beyazın sayısal kod ortalamasından daha büyüktür."
    },
    {
      "heading": "Doğrusal ışık",
      "body": "Sayısal değerin ışık yoğunluğuyla orantılı olduğu gösterim. Kod ortalamasında 255 ile 0’ın ortası 127,5 eder. En yakın tam sayı 128 olur. Doğrusal ışık yoğunluğu 0,5’i sRGB ile kodladığında yaklaşık 0,735 elde edilir."
    },
    {
      "heading": "Aktarım eğrisi",
      "body": "Doğrusal ışığı kod değerine dönüştüren işlev. Eğrinin uç noktaları ortaktır. Karışımın yapıldığı uzay ara değerleri belirler. Model akromatik siyah ve beyaz uçları, ideal sRGB aktarımını ve sekiz bitlik çıkışı kullanır. Ekran parlaklığı, ortam aydınlığı ve gözün algısal eşit aralıkları ayrı sorulardır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Beyazın payı (%) ayarını değiştirince “Ekrana yazılan gri kodu” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Beyazın payı (%) · 0 %",
        "predict": "Siyah uçta yöntemler hangi kodu paylaşır?",
        "do": "“Beyazın payı (%)” ayarını 0 % olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "sRGB kodunda ortalama = 0 / Doğrusal ışıkta ortalama = 0. Beyazın payı %0. Her iki değer de ekrana yazılacak 8 bitlik gri koddur.",
        "explain": "Sıfır ışık ile sıfır sRGB kodu aynı uç noktayı gösterir."
      },
      {
        "title": "Beyazın payı (%) · 50 %",
        "predict": "Eşit karışımda hangi yöntem daha açık bir kod üretir?",
        "do": "“Beyazın payı (%)” ayarını 50 % olarak seç. Sabit örnekle yan yana oku.",
        "observe": "sRGB kodunda ortalama = 128 / Doğrusal ışıkta ortalama = 188. Beyazın payı %50. Her iki değer de ekrana yazılacak 8 bitlik gri koddur.",
        "explain": "Işıkta yarım yoğunluk, aktarım eğrisinden yeniden geçirilince yaklaşık 188 olur."
      },
      {
        "title": "Beyazın payı (%) · 100 %",
        "predict": "Beyaz uçta farkın kapanması neyi gösterir?",
        "do": "“Beyazın payı (%)” ayarını 100 % olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "sRGB kodunda ortalama = 255 / Doğrusal ışıkta ortalama = 255. Beyazın payı %100. Her iki değer de ekrana yazılacak 8 bitlik gri koddur.",
        "explain": "Eğrinin uç noktaları ortaktır. Karışımın yapıldığı uzay ara değerleri belirler."
      }
    ]
  },
  "wow": [
    {
      "title": "Aktarım eğrisi",
      "body": "Siyah uçta yöntemler hangi kodu paylaşır? Sıfır ışık ile sıfır sRGB kodu aynı uç noktayı gösterir. Beyazın payı %0. Her iki değer de ekrana yazılacak 8 bitlik gri koddur."
    },
    {
      "title": "Gri kodu",
      "body": "Eşit karışımda hangi yöntem daha açık bir kod üretir? Işıkta yarım yoğunluk, aktarım eğrisinden yeniden geçirilince yaklaşık 188 olur. Beyazın payı %50. Her iki değer de ekrana yazılacak 8 bitlik gri koddur."
    },
    {
      "title": "Ağırlık",
      "body": "Beyaz uçta farkın kapanması neyi gösterir? Eğrinin uç noktaları ortaktır. Karışımın yapıldığı uzay ara değerleri belirler. Beyazın payı %100. Her iki değer de ekrana yazılacak 8 bitlik gri koddur."
    }
  ],
  "worked": {
    "prompt": "Beyazın payı yarı olduğunda iki yöntemin çıktısı nedir?",
    "steps": [
      "Kod ortalamasında 255 ile 0’ın ortası 127,5 eder. En yakın tam sayı 128 olur.",
      "Doğrusal ışık yoğunluğu 0,5’i sRGB ile kodladığında yaklaşık 0,735 elde edilir."
    ],
    "result": "İkinci yöntem yaklaşık 188 kodu verir. Her iki sonuç da ekrana uygulanacak gri koddur."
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
      "question": "Beyazın payı (%) → 0 %. “Doğrusal ışıkta ortalama” satırında hangi değeri bulursun?",
      "options": [
        "188 gri kodu",
        "255 gri kodu",
        "0 gri kodu"
      ],
      "answer": 2,
      "explanation": "Sıfır ışık ile sıfır sRGB kodu aynı uç noktayı gösterir. Beyazın payı %0. Her iki değer de ekrana yazılacak 8 bitlik gri koddur."
    },
    {
      "question": "Griyi Işıkta ve sRGB Kodunda Karıştırmak örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Kod ortalaması her koşulda ışık ortalamasıdır.",
        "Daha büyük kod yalnız daha çok beyaz eklendiğini gösterir.",
        "sRGB kodları doğrusal ışıkla orantılı olmadığından ara değerler ayrılabilir."
      ],
      "answer": 2,
      "explanation": "sRGB kodları doğrusal ışıkla orantılı olmadığından ara değerler ayrılabilir. Model akromatik siyah ve beyaz uçları, ideal sRGB aktarımını ve sekiz bitlik çıkışı kullanır. Ekran parlaklığı, ortam aydınlığı ve gözün algısal eşit aralıkları ayrı sorulardır."
    },
    {
      "question": "Beyazın payı (%) → 100 %. “Doğrusal ışıkta ortalama” satırında hangi değeri bulursun?",
      "options": [
        "255 gri kodu",
        "0 gri kodu",
        "188 gri kodu"
      ],
      "answer": 0,
      "explanation": "Eğrinin uç noktaları ortaktır. Karışımın yapıldığı uzay ara değerleri belirler. Beyazın payı %100. Her iki değer de ekrana yazılacak 8 bitlik gri koddur."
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
  "revision": "Aralık 2026"
};
