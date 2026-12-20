window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["farey-komsulari"] = {
  "slug": "farey-komsulari",
  "predict": "Aralığı 1/3 ile 1/2 arasına taşırsan gereken ilk payda da değişir mi?",
  "transfer": {
    "prompt": "Bu kuralı 1/4 ile 3/4 için doğrudan kullanabilir misin?",
    "answer": "Çapraz çarpımların farkı 8. Koşul sağlanmıyor. 4/8 içeride olsa da aynı değeri 1/2 diye yazabilirim. En küçük payda 8 olamaz."
  },
  "title": "Farey Komşuları ve Aradaki İlk Kesir",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kesrin arasına giren en küçük payda nasıl bulunur? Bir cetveli eş parçalara böl ve açık aralığa giren çentikleri say.",
  "hook": "İki kesrin arasına giren en küçük payda nasıl bulunur? Bir cetvelde yarım ile üçte iki arasına bir çentik koyacaksın. Cetveli olabildiğince az eş parçaya bölmek istiyorsun. Uçlardan birine denk gelmek yeterli değil.",
  "bigIdea": "İki sade kesri çapraz çarptığında sonuçlar arasında tam bir birim fark varsa bu Farey komşularının arasına girebilen en küçük payda, iki paydanın toplamıdır.",
  "story": [
    "Bir cetvelin sol işareti 1/2, sağ işareti x/(2x − 1). İki işaret yaklaştıkça araya ilk hangi paydalı işaretin sığacağını araştırıyorsun. Sağdaki sayının payını seç ve üç değerin sırasını karşılaştır. Sağ uç 2/3 iken yeni kesir kaçtır?",
    "Arada sonsuz sayıda kesir vardır. Komşuluk, paydalara bir üst sınır koyduğunda anlam kazanır. Burada b + d − 1 sınırına kadar iki uç komşudur. Sınır b + d'ye çıkarılınca yeni kesir araya girer. Aradaki u/v kesri için bu − av ve cv − du sayıları pozitif tam sayıdır. Bunları sırasıyla d ve b ile çarpıp topla. bc − ad = 1 olduğunda toplam v eder. Böylece v ≥ b + d sınırı doğrudan tam sayıların yapısından çıkar."
  ],
  "core": [
    {
      "heading": "Çarpımları karşılaştır",
      "body": "Yarım ile üçte ikiyi altıda üç ve altıda dört diye yaz. Çapraz çarpımlar 3 ve 4 olduğu için aralarında bir birim fark var. Bu, komşuluk koşulunun gerçekleştiğini gösterir.",
      "more": "Farey dizisi",
      "further": [
        "<strong>Farey dizisi</strong> Sıfır ile bir arasındaki indirgenmiş kesirleri, paydaları verilen sınırı aşmayacak biçimde sıralayan dizi. Pozitif paydalı a/b ile c/d için payları ve paydaları ayrı toplayarak (a + c)/(b + d) elde edilir. bc − ad = 1 ise aralarında bulunan her indirgenmiş kesrin paydası en az b + d olur."
      ]
    },
    {
      "heading": "Ara kesri yerleştir",
      "body": "Payları toplayınca 1 + 2 = 3, paydaları toplayınca 2 + 3 = 5 bulunur. Böylece 3/5 elde edilir. İki uçla çapraz çarparak bu kesrin gerçekten arada olduğunu sınayabilirsin.",
      "more": "Ara kesir",
      "further": [
        "<strong>Ara kesir</strong> İki kesrin paylarını ve paydalarını ayrı toplayarak elde edilen kesir. Çapraz farkı hesapla. 2 × 4 − 1 × 7 = 1 olduğundan komşuluk koşulu sağlanır. Payları toplayınca 5, paydaları toplayınca 9 elde edilir. 1/2 < 5/9 < 4/7 sırasını çapraz çarparak denetle."
      ]
    },
    {
      "heading": "Daha küçüğünü ele",
      "body": "p/q aradaysa 2p − q ile 2q − 3p pozitif tam sayılardır. İlkinin üç katıyla ikincinin iki katını topla. Sonuç q olur. Her fark en az bir olduğundan q en az 3 + 2 olmalı.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Çapraz fark</strong> Sağ pay ile sol paydanın çarpımından diğer çapraz çarpımın çıkarılması. Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur. Arada sonsuz sayıda kesir vardır. Komşuluk, paydalara bir üst sınır koyduğunda anlam kazanır. Burada b + d − 1 sınırına kadar iki uç komşudur. Sınır b + d'ye çıkarılınca yeni kesir araya girer.",
        "<strong>undefined</strong>",
        "1/2 ile 4/7 arasında paydası en küçük kesir hangisidir?",
        "Çapraz farkı hesapla. 2 × 4 − 1 × 7 = 1 olduğundan komşuluk koşulu sağlanır.",
        "Payları toplayınca 5, paydaları toplayınca 9 elde edilir. 1/2 < 5/9 < 4/7 sırasını çapraz çarparak denetle.",
        "En küçük mümkün payda 9'dur ve 5/9 bu paydaya ulaşır."
      ]
    }
  ],
  "lab": {
    "intro": "Sağdaki komşuyu değiştirip aralık daralırken ilk paydayı izle.",
    "experiments": [
      {
        "title": "İlk işaret",
        "predict": "Yarım ile üçte iki arasına beşten küçük bir payda sığar mı?",
        "do": "“Sağ kesrin payı” ayarını 2 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,6 / Sağ kesir 2/3 = 0,666667. Ara kesir 3/5. Çapraz çarpım farkı 1.",
        "explain": "Paylar 1 + 2, paydalar 2 + 3 olur. 3/5 iki uç arasına girer.",
        "id": "deney-sag-kesrin-payi-2"
      },
      {
        "title": "Sağ uç yaklaşırsa",
        "predict": "Sağ uç 4/7 iken ilk iç kesrin paydası ne olur?",
        "do": "“Sağ kesrin payı” ayarını 4 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,555556 / Sağ kesir 4/7 = 0,571429. Ara kesir 5/9. Çapraz çarpım farkı 1.",
        "explain": "Çapraz fark birdir ve aradaki paydanın en az dokuz olması gerekir.",
        "id": "deney-sag-kesrin-payi-4"
      },
      {
        "title": "Dar aralığı ölç",
        "predict": "Sağ uç 7/13 olunca içerideki ilk çentik hangi paydada görünür?",
        "do": "“Sağ kesrin payı” ayarını 7 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,533333 / Sağ kesir 7/13 = 0,538462. Ara kesir 8/15. Çapraz çarpım farkı 1.",
        "explain": "Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur.",
        "id": "deney-sag-kesrin-payi-7"
      }
    ]
  },
  "wow": [
    {
      "title": "Çapraz fark",
      "body": "Sağ uç 2/3 iken yeni kesir kaçtır? Paylar 1 + 2, paydalar 2 + 3 olur. 3/5 iki uç arasına girer. Ara kesir 3/5. Çapraz çarpım farkı 1."
    },
    {
      "title": "İndirgenmiş kesir",
      "body": "Sağ uç 4/7 olunca araya paydası 8 olan bir kesir sığar mı? Çapraz fark birdir ve aradaki paydanın en az dokuz olması gerekir. Ara kesir 5/9. Çapraz çarpım farkı 1."
    },
    {
      "title": "Dizi mertebesi",
      "body": "Sağdaki pay 7 iken uçlar birbirinden ne kadar uzaktadır? Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur. Ara kesir 8/15. Çapraz çarpım farkı 1."
    }
  ],
  "worked": {
    "title": "İki komşu daha",
    "prompt": "1/2 ile 3/5 arasındaki en küçük paydalı kesir nedir?",
    "steps": [
      "Çarpımlar 1 × 5 = 5 ve 2 × 3 = 6. Fark bir.",
      "Payların toplamı 4, paydaların toplamı 7.",
      "4/7 yarımdan büyük çünkü 8 > 7. Aynı zamanda 3/5’ten küçük çünkü 20 < 21."
    ],
    "result": "Aradaki ilk payda 7 ve ilk çentik 4/7 olur."
  },
  "misconceptions": [
    {
      "myth": "Ara kesir iki sayının aritmetik ortalamasıdır.",
      "truth": "Ara kesirde paydalar da toplanır. 1/2 ve 2/3 için sonuç 3/5 olurken aritmetik ortalama 7/12'dir."
    },
    {
      "myth": "Komşu iki kesrin arasında başka bir rasyonel sayı bulunmaz.",
      "truth": "Komşuluk yalnız seçilmiş payda sınırındaki sıralamayı anlatır. Daha büyük paydalara izin verince arada yeni terimler belirir."
    }
  ],
  "glossary": [
    {
      "term": "Farey dizisi",
      "definition": "Sıfır ile bir arasındaki indirgenmiş kesirleri, paydaları verilen sınırı aşmayacak biçimde sıralayan dizi."
    },
    {
      "term": "Ara kesir",
      "definition": "İki kesrin paylarını ve paydalarını ayrı toplayarak elde edilen kesir."
    },
    {
      "term": "Çapraz fark",
      "definition": "Sağ pay ile sol paydanın çarpımından diğer çapraz çarpımın çıkarılması."
    },
    {
      "term": "İndirgenmiş kesir",
      "definition": "Payı ve paydası ortak birden büyük bölen taşımayan kesir."
    },
    {
      "term": "Dizi mertebesi",
      "definition": "Farey dizisinde izin verilen en büyük payda."
    }
  ],
  "bridge": {
    "body": "Aradaki u/v kesri için bu − av ve cv − du sayıları pozitif tam sayıdır. Bunları sırasıyla d ve b ile çarpıp topla. bc − ad = 1 olduğunda toplam v eder. Böylece v ≥ b + d sınırı doğrudan tam sayıların yapısından çıkar.",
    "topics": [
      "Farey dizisi",
      "Ara kesir",
      "Çapraz fark"
    ]
  },
  "quiz": [
    {
      "question": "1/3 ile 1/2 arasındaki ilk ara kesir hangisidir?",
      "options": [
        "2/5",
        "1/4",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Çapraz çarpımların farkı bir. Payların toplamı iki, paydaların toplamı beş."
    },
    {
      "question": "Farey Komşuları ve Aradaki İlk Kesir örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Ara kesirde paydalar da toplanır. 1/2 ve 2/3 için sonuç 3/5 olurken aritmetik ortalama 7/12'dir.",
        "Ara kesir iki sayının aritmetik ortalamasıdır.",
        "Komşu iki kesrin arasında başka bir rasyonel sayı bulunmaz."
      ],
      "answer": 0,
      "explanation": "Ara kesirde paydalar da toplanır. 1/2 ve 2/3 için sonuç 3/5 olurken aritmetik ortalama 7/12'dir. Arada sonsuz sayıda kesir vardır. Komşuluk, paydalara bir üst sınır koyduğunda anlam kazanır. Burada b + d − 1 sınırına kadar iki uç komşudur. Sınır b + d'ye çıkarılınca yeni kesir araya girer."
    },
    {
      "question": "Sağ kesrin payı → 7. “Ara kesir” satırında hangi değeri bulursun?",
      "options": [
        "≈ 0,6",
        "≈ 0,533333",
        "≈ 0,555556"
      ],
      "answer": 1,
      "explanation": "Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur. Ara kesir 8/15. Çapraz çarpım farkı 1."
    }
  ],
  "next": [
    {
      "href": "surekli-kesir-yakinsaklari.html",
      "title": "Sürekli Kesirle Karekök İkiye Yaklaşmak",
      "why": "Payda büyürken bir kesrin karekök ikiye hangi yönden ve ne hızla yaklaştığını nasıl ölçersin?"
    },
    {
      "href": "ikili-sabit-nokta.html",
      "title": "İkili Sabit Noktada Onda Üç",
      "why": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Farey dizisi",
      "url": "https://mathworld.wolfram.com/FareySequence.html",
      "note": "Farey dizisinde komşuluk ve çapraz çarpım farkı için gereken koşulları açıklar."
    },
    {
      "title": "MathWorld · Ara kesir",
      "url": "https://mathworld.wolfram.com/Mediant.html",
      "note": "Payları ve paydaları ayrı ayrı toplayarak ara kesrin nasıl kurulduğunu tanımlar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki kesrin arasına giren en küçük payda nasıl bulunur?",
    "intro": "Bir cetvelde yarım ile üçte iki arasına bir çentik koyacaksın. Cetveli olabildiğince az eş parçaya bölmek istiyorsun. Uçlardan birine denk gelmek yeterli değil.",
    "lens": "Soluk çentiklerden hangilerinin aralığın sınırlarına değdiğini izle. İlk iç çentiğin paydasını bul.",
    "practice": "İlk ara kesri yakala",
    "takeaway": "Uçlarla aynı değeri veren yazımları ele. Çapraz çarpımların farkı tam birse payları ve paydaları ayrı ayrı toplayarak ilk ara kesri bulabilirsin."
  },
  "moments": {
    "1/2 ve 2/3": {
      "at": 740,
      "question": "Dördüncü paydanın hangi çentiği sol uçta kaldı?",
      "description": "2/4 tam olarak 1/2 eder. Açık aralığın içine henüz girmedi."
    },
    "1/3 ve 1/2": {
      "at": 740,
      "question": "Aynı 2/4 çentiği bu kez nerede?",
      "description": "Bu kez sağ uç 1/2. 2/4 çentiği sağ uçta kaldığı için yine sayılmıyor."
    }
  }
};
