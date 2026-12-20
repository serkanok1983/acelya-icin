window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ikili-sabit-nokta"] = {
  "slug": "ikili-sabit-nokta",
  "predict": "Üç kesir bitinden dörde geçerken 0,3’ü bu kez hangi yönde yuvarlayacaksın?",
  "transfer": {
    "prompt": "Hedef 0,375 olsaydı kaçıncı kesir bitinde hata sıfırlanırdı?",
    "answer": "0,375 tam olarak 3/8’dir. Dörtte birlik aralıkların ortasında kalır. Üçüncü kesir bitiyle sekizde birlik çentiklere ulaşınca sayı tam temsil edilir."
  },
  "title": "İkili Sabit Noktada Onda Üç",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir cetvele yeni çentikler eklemek her ölçümü iyileştirir mi? İki cetvelde aynı hedefin en yakın çentiklerini bul.",
  "hook": "Bir cetvele yeni çentikler eklemek her ölçümü iyileştirir mi? Bir aygıt 0,3 değerini saklamak istiyor. Ancak yalnızca cetvelde işaretli sayıları yazabiliyor. Her aralığı ikiye bölme hakkın var. İlk bölmede hedefe daha yakın bir nokta bulabileceğinden emin misin?",
  "bigIdea": "Kesir bölümündeki her ek bit iki komşu çentiğin tam ortasına bir seçenek daha koyar. Eski çentikler yerinde kalır. En yakın çentiğe yuvarlarken hata küçülebilir veya aynı kalabilir.",
  "story": [
    "Bir sayısal sayaç ölçümün kendisini değil, seçilen ölçeğe göre bir tam sayı saklıyor. Okuma sırasında bu sayı yeniden ölçeğe bölünüyor. Hedef 0,3 iken kesir kısmına ayrılan bitleri değiştir. Bir kesir bitinde 0,3 hangi komşu değere yakındır?",
    "Bu örnekte tam sayı alanı yeterince geniş tutulur. Ölçek seçiminde ayrılan toplam sözcük genişliği de sınırlıysa daha çok kesir biti aynı zamanda gösterilebilir en büyük büyüklüğü azaltabilir. Küçük bir algılayıcıda hem en büyük sinyalin taşmamasını hem istenen hassasiyeti sağlayacak ölçeği seç. Ölçeği değiştirirken kayıt genişliğinin de belirtilmesi gerektiğini bir karşı örnekle göster."
  ],
  "core": [
    {
      "heading": "Virgülün sağını oku",
      "body": "İkili gösterimde virgülden sonraki ilk basamak 1/2, ikincisi 1/4, üçüncüsü 1/8 ağırlık taşır. Bu üç basamağın yerini sabitlersen 0,010 ikili yazımı yalnızca 1/4 katkısı verir. Onluk karşılığı 0,25’tir.",
      "more": "Sabit nokta",
      "further": [
        "<strong>Sabit nokta</strong> Kesir ölçeği önceden belirlenmiş sayısal temsil. Ölçek ikinin bir kuvvetidir. Hedefi ölçekle çarpıp en yakın tam sayıya yuvarla, sonra ölçeğe böl. Sonlu ikili kesirlerin paydası sadeleştirildiğinde ikinin bir kuvveti olur. Onda üçün paydasında ise beş çarpanı kalır."
      ]
    },
    {
      "heading": "Komşuları bul",
      "body": "Üç kesir bitiyle tüm seçenekler sekizde birin katıdır. 0,3’ü sekizle çarpınca 2,4 bulursun. Demek ki hedef ikinci çentikle üçüncünün arasındadır. İkinciden uzaklığı bir aralığın onda dördü kadardır.",
      "more": "Ölçek çarpanı",
      "further": [
        "<strong>Ölçek çarpanı</strong> Gerçek değeri tam sayı ızgarasına taşıyan katsayı. Ölçek 16’dır. Hedef 0,3 ile 16’nın çarpımı 4,8 olur. En yakın tam sayı olan beşi sakla. Okurken beşi on altıya böl."
      ]
    },
    {
      "heading": "Hatayı iki şekilde oku",
      "body": "Saklanan sayıdan hedefi çıkar. Sonuç negatifse hedefin solunda, pozitifse sağındasın. Yalnız uzaklıkla ilgileniyorsan işareti kaldır. Böylece ters yönlü iki sapmanın büyüklüğünü de karşılaştırabilirsin.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Çözme</strong> Saklanan sayıdan temsil edilen değeri geri bulma. 0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner. Bu örnekte tam sayı alanı yeterince geniş tutulur. Ölçek seçiminde ayrılan toplam sözcük genişliği de sınırlıysa daha çok kesir biti aynı zamanda gösterilebilir en büyük büyüklüğü azaltabilir.",
        "<strong>undefined</strong>",
        "Dört kesir bitinde hangi tam sayı saklanır ve hangi değer geri okunur?",
        "Ölçek 16’dır. Hedef 0,3 ile 16’nın çarpımı 4,8 olur.",
        "En yakın tam sayı olan beşi sakla. Okurken beşi on altıya böl.",
        "Geri okunan değer 0,3125’tir. Hata hedefin üstünde 0,0125’tir."
      ]
    }
  ],
  "lab": {
    "intro": "Çentik aralığını her adımda not et. Hedef değişmeden hangi adımda yön değiştiğini bul.",
    "experiments": [
      {
        "title": "Yarım aralık",
        "predict": "Yalnız bir kesir bitiyle 0,3 hangi çentiğe gider?",
        "do": "“Kesir biti sayısı” ayarını 1 bit olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,5 / Mutlak hata = 0,2. Ölçek 2 üzeri 1 = 2. Saklanan tam sayı 1, çözülen değer 0,5.",
        "explain": "Sıfıra uzaklık 0,3 iken yarıma uzaklık 0,2’dir.",
        "id": "deney-kesir-biti-sayisi-1-bit"
      },
      {
        "title": "Sekizde bir",
        "predict": "0,3’e ikinci çentik mi üçüncü çentik mi daha yakın?",
        "do": "“Kesir biti sayısı” ayarını 3 bit olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,25 / Mutlak hata = 0,05. Ölçek 2 üzeri 3 = 8. Saklanan tam sayı 2, çözülen değer 0,25.",
        "explain": "2,4 ikiye yuvarlanır. Sekizde iki olan 0,25 hedefin altında kalır.",
        "id": "deney-kesir-biti-sayisi-3-bit"
      },
      {
        "title": "On altıda bir",
        "predict": "Bir bit daha eklenince hata sıfırlanır mı, yönü değişir mi?",
        "do": "“Kesir biti sayısı” ayarını 4 bit olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,3125 / Mutlak hata = 0,0125. Ölçek 2 üzeri 4 = 16. Saklanan tam sayı 5, çözülen değer 0,3125.",
        "explain": "0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner.",
        "id": "deney-kesir-biti-sayisi-4-bit"
      }
    ]
  },
  "wow": [
    {
      "title": "Çözme",
      "body": "Bir kesir bitinde 0,3 hangi komşu değere yakındır? Sıfıra uzaklık 0,3 iken yarıma uzaklık 0,2’dir. Ölçek 2 üzeri 1 = 2. Saklanan tam sayı 1, çözülen değer 0,5."
    },
    {
      "title": "Kesir biti",
      "body": "Üç bitte yuvarlanan değer hedefin hangi yanında kalır? 2,4 ikiye yuvarlanır. Sekizde iki olan 0,25 hedefin altında kalır. Ölçek 2 üzeri 3 = 8. Saklanan tam sayı 2, çözülen değer 0,25."
    },
    {
      "title": "Yuvarlama hatası",
      "body": "Dört bitte işaret değiştiren yuvarlama hatası küçülür mü? 0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner. Ölçek 2 üzeri 4 = 16. Saklanan tam sayı 5, çözülen değer 0,3125."
    }
  ],
  "worked": {
    "title": "Bir çentik daha ekle",
    "prompt": "0,3’ü iki ve üç kesir bitiyle yazarsan hangi sonuçlar çıkar?",
    "steps": [
      "İki bitle komşular 0,25 ve 0,5. Yakını 0,25’tir.",
      "Üçüncü bit araya 0,375’i ekler.",
      "Yeni çentiğin uzaklığı 0,075. Eskisinin uzaklığı 0,05."
    ],
    "result": "İki durumda da 0,25 saklanır. Dördüncü bit 0,3125’i getirince hata 0,0125’e iner."
  },
  "misconceptions": [
    {
      "myth": "Her sonlu ondalık sayı ikili sistemde de sonlu yazılır.",
      "truth": "Sade paydada ikiden başka asal çarpan varsa ikili açılım sonlu olamaz."
    },
    {
      "myth": "Daha çok kesir biti her adımda hatayı kesin azaltır.",
      "truth": "Daha ince ızgara eski noktaları içerir. En yakın nokta bazen değişmeden kalabilir."
    }
  ],
  "glossary": [
    {
      "term": "Sabit nokta",
      "definition": "Kesir ölçeği önceden belirlenmiş sayısal temsil."
    },
    {
      "term": "Ölçek çarpanı",
      "definition": "Gerçek değeri tam sayı ızgarasına taşıyan katsayı."
    },
    {
      "term": "Çözme",
      "definition": "Saklanan sayıdan temsil edilen değeri geri bulma."
    },
    {
      "term": "Kesir biti",
      "definition": "İkili noktadan sonra gelen bir basamak."
    },
    {
      "term": "Yuvarlama hatası",
      "definition": "Yakın temsil değeriyle hedef değer arasındaki fark."
    }
  ],
  "bridge": {
    "body": "Küçük bir algılayıcıda hem en büyük sinyalin taşmamasını hem istenen hassasiyeti sağlayacak ölçeği seç. Ölçeği değiştirirken kayıt genişliğinin de belirtilmesi gerektiğini bir karşı örnekle göster.",
    "topics": [
      "Sabit nokta",
      "Ölçek çarpanı",
      "Çözme"
    ]
  },
  "quiz": [
    {
      "question": "0,3’ü temsil etmek için beşinci kesir bitini ekleyince en yakın çentik ne olur?",
      "options": [
        "9/32",
        "10/32",
        "11/32"
      ],
      "answer": 1,
      "explanation": "0,3 × 32 = 9,6 ve en yakın tam sayı 10’dur. Bu çentik önceki 5/16 ile aynı yerdedir."
    },
    {
      "question": "İkili Sabit Noktada Onda Üç örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Her sonlu ondalık sayı ikili sistemde de sonlu yazılır.",
        "Sade paydada ikiden başka asal çarpan varsa ikili açılım sonlu olamaz.",
        "Daha çok kesir biti her adımda hatayı kesin azaltır."
      ],
      "answer": 1,
      "explanation": "Sade paydada ikiden başka asal çarpan varsa ikili açılım sonlu olamaz. Bu örnekte tam sayı alanı yeterince geniş tutulur. Ölçek seçiminde ayrılan toplam sözcük genişliği de sınırlıysa daha çok kesir biti aynı zamanda gösterilebilir en büyük büyüklüğü azaltabilir."
    },
    {
      "question": "Kesir biti sayısı → 4 bit. “Temsil edilen sayı” satırında hangi değeri bulursun?",
      "options": [
        "≈ 0,5",
        "≈ 0,25",
        "≈ 0,3125"
      ],
      "answer": 2,
      "explanation": "0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner. Ölçek 2 üzeri 4 = 16. Saklanan tam sayı 5, çözülen değer 0,3125."
    }
  ],
  "next": [
    {
      "href": "genlik-nicemleme.html",
      "title": "Genlik Nicemlemesi ve Hata",
      "why": "Aynı dört gerilimi daha ince bir ızgaraya yuvarlarsan hangi ayrıntıyı geri kazanabilirsin?"
    },
    {
      "href": "ikinin-tumleyeni.html",
      "title": "Dört Bitte İkinin Tümleyeni",
      "why": "Bir sayaç 0111’den 1000’e geçtiğinde neden bir okuyucu sekiz, başka bir okuyucu eksi sekiz görür?"
    }
  ],
  "sources": [
    {
      "title": "Cornell · Sabit ve kayan nokta temsilleri",
      "url": "https://www.cs.cornell.edu/courses/cs3410/2025sp/lectures/03-floats.pdf",
      "note": "Kesir payını ikinin kuvvetlerine göre konumlandırmanın hata ve aralıkla ilişkisini ele alır."
    },
    {
      "title": "Cornell · Sayılar ve aritmetik",
      "url": "https://www.cs.cornell.edu/courses/cs3410/2014sp/lecture/03-numbers-and-arithmetic-i-notes.pdf",
      "note": "Sayı gösteriminde basamak ağırlığı ve sözcük genişliğine göre değişen aralığı açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir cetvele yeni çentikler eklemek her ölçümü iyileştirir mi?",
    "intro": "Bir aygıt 0,3 değerini saklamak istiyor. Ancak yalnızca cetvelde işaretli sayıları yazabiliyor. Her aralığı ikiye bölme hakkın var. İlk bölmede hedefe daha yakın bir nokta bulabileceğinden emin misin?",
    "lens": "Altın çizgiyi sabit tut. Hareketli işaretin durduğu çentiği ve alt ölçekte sıfıra göre hangi tarafta kaldığını izle.",
    "practice": "İki cetveli karşılaştır",
    "takeaway": "Çözünürlük, olası iki komşu değer arasındaki aralıktır. Belirli bir sayıyı ne kadar iyi yazabildiğini öğrenmek için en yakın çentiğe uzaklığını ölç."
  },
  "moments": {
    "3 bit": {
      "at": 900,
      "question": "İşaret hangi çentikte durdu? Sapmanın yönü ne?",
      "description": "2/8 değerinde durdu. 0,25 hedefin 0,05 solunda."
    },
    "4 bit": {
      "at": 900,
      "question": "Bu kez alt ölçekte işaret neden sağda kaldı?",
      "description": "5/16 yaklaşık bir seçenek verir. 0,3125 hedeften 0,0125 büyüktür."
    }
  }
};
