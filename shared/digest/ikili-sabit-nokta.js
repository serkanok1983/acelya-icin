window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ikili-sabit-nokta"] = {
  "slug": "ikili-sabit-nokta",
  "predict": "Seçtiğin duyarlıkta en yakın işaret 0,3’ün hangi tarafında kalacak?",
  "transfer": {
    "prompt": "Bir çizim programı konumları iki kesir bitiyle saklıyor. Bir noktayı 0,1 birim sağa kaydırıp her adımda konumunu yuvarlıyorsun. On adım sonunda nokta nerede?",
    "answer": "Sıfırdan başlarsan nokta sıfırda kalır. İki kesir bitiyle komşu konumlar arasındaki uzaklık 0,25 birimdir ve 0,1 her seferinde sıfıra yuvarlanır. On kaymayı önce toplayıp sonra yuvarlasaydın bir birim ilerlerdin."
  },
  "title": "İkili Sabit Noktada Onda Üç",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?",
  "hook": "Bir cetvelde 0,3’ü işaretlemek istiyorsun ama kalemin yalnızca çentiklere oturuyor. Birimi önce sekize, sonra on altıya böldüğünde kalem aynı yönde mi kayar? Cetvele bir bit eklemenin etkisini izle.",
  "bigIdea": "Ölçek ikinin bir kuvvetidir. Hedefi ölçekle çarpıp en yakın tam sayıya yuvarla, sonra ölçeğe böl. Sonlu ikili kesirlerin paydası sadeleştirildiğinde ikinin bir kuvveti olur. Onda üçün paydasında ise beş çarpanı kalır.",
  "story": [
    "Bir sayısal sayaç ölçümün kendisini değil, seçilen ölçeğe göre bir tam sayı saklıyor. Okuma sırasında bu sayı yeniden ölçeğe bölünüyor. Hedef 0,3 iken kesir kısmına ayrılan bitleri değiştir. Bir kesir bitinde 0,3 hangi komşu değere yakındır?",
    "Bu örnekte tam sayı alanı yeterince geniş tutulur. Ölçek seçiminde ayrılan toplam sözcük genişliği de sınırlıysa daha çok kesir biti aynı zamanda gösterilebilir en büyük büyüklüğü azaltabilir. Küçük bir algılayıcıda hem en büyük sinyalin taşmamasını hem istenen hassasiyeti sağlayacak ölçeği seç. Ölçeği değiştirirken kayıt genişliğinin de belirtilmesi gerektiğini bir karşı örnekle göster."
  ],
  "core": [
    {
      "heading": "Sabit nokta",
      "body": "Kesir ölçeği önceden belirlenmiş sayısal temsil. Ölçek ikinin bir kuvvetidir. Hedefi ölçekle çarpıp en yakın tam sayıya yuvarla, sonra ölçeğe böl. Sonlu ikili kesirlerin paydası sadeleştirildiğinde ikinin bir kuvveti olur. Onda üçün paydasında ise beş çarpanı kalır."
    },
    {
      "heading": "Ölçek çarpanı",
      "body": "Gerçek değeri tam sayı ızgarasına taşıyan katsayı. Ölçek 16’dır. Hedef 0,3 ile 16’nın çarpımı 4,8 olur. En yakın tam sayı olan beşi sakla. Okurken beşi on altıya böl."
    },
    {
      "heading": "Çözme",
      "body": "Saklanan sayıdan temsil edilen değeri geri bulma. 0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner. Bu örnekte tam sayı alanı yeterince geniş tutulur. Ölçek seçiminde ayrılan toplam sözcük genişliği de sınırlıysa daha çok kesir biti aynı zamanda gösterilebilir en büyük büyüklüğü azaltabilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Kesir biti sayısı ayarını değiştirince “Temsil edilen büyüklük” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Kesir biti sayısı · 1 bit",
        "predict": "Bir kesir bitinde 0,3 hangi komşu değere yakındır?",
        "do": "“Kesir biti sayısı” ayarını 1 bit olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,5 / Mutlak hata = 0,2. Ölçek 2 üzeri 1 = 2. Saklanan tam sayı 1, çözülen değer 0,5.",
        "explain": "Sıfıra uzaklık 0,3 iken yarıma uzaklık 0,2’dir."
      },
      {
        "title": "Kesir biti sayısı · 3 bit",
        "predict": "Üç bitte yuvarlanan değer hedefin hangi yanında kalır?",
        "do": "“Kesir biti sayısı” ayarını 3 bit olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,25 / Mutlak hata = 0,05. Ölçek 2 üzeri 3 = 8. Saklanan tam sayı 2, çözülen değer 0,25.",
        "explain": "2,4 ikiye yuvarlanır. Sekizde iki olan 0,25 hedefin altında kalır."
      },
      {
        "title": "Kesir biti sayısı · 4 bit",
        "predict": "Dört bitte işaret değiştiren yuvarlama hatası küçülür mü?",
        "do": "“Kesir biti sayısı” ayarını 4 bit olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Hedef sayı = 0,3 / Temsil edilen sayı = 0,3125 / Mutlak hata = 0,0125. Ölçek 2 üzeri 4 = 16. Saklanan tam sayı 5, çözülen değer 0,3125.",
        "explain": "0,3125 değerine geçişte mutlak hata 0,05’ten 0,0125’e iner."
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
    "prompt": "Dört kesir bitinde hangi tam sayı saklanır ve hangi değer geri okunur?",
    "steps": [
      "Ölçek 16’dır. Hedef 0,3 ile 16’nın çarpımı 4,8 olur.",
      "En yakın tam sayı olan beşi sakla. Okurken beşi on altıya böl."
    ],
    "result": "Geri okunan değer 0,3125’tir. Hata hedefin üstünde 0,0125’tir."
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
      "question": "Kesir biti sayısı → 1 bit. “Temsil edilen sayı” satırında hangi değeri bulursun?",
      "options": [
        "≈ 0,25",
        "≈ 0,5",
        "≈ 0,3125"
      ],
      "answer": 1,
      "explanation": "Sıfıra uzaklık 0,3 iken yarıma uzaklık 0,2’dir. Ölçek 2 üzeri 1 = 2. Saklanan tam sayı 1, çözülen değer 0,5."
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
  "revision": "Aralık 2026"
};
