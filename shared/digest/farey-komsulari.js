window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["farey-komsulari"] = {
  "slug": "farey-komsulari",
  "predict": "İki komşunun arasında beliren ilk kesrin paydası kaç olacak?",
  "transfer": {
    "prompt": "Bir cetvelde birimin 2/5’i ile 3/7’si arasına yeni bir işaret koyacaksın. Paydası en çok 10 olan bir kesirle bunu yapabilir misin?",
    "answer": "Çapraz çarpımların farkı 3 × 5 − 2 × 7 = 1’dir. Bu iki komşunun arasına girecek bir kesrin paydası en az 5 + 7 = 12 olmalıdır. İlk mümkün işaret 5/12’dir."
  },
  "title": "Farey Komşuları ve Aradaki İlk Kesir",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kesrin arasına payı ve paydası küçük yeni bir kesir yerleştirmek istesen nereden başlarsın?",
  "hook": "İki komşu kesrin arasına bir çentik daha koymak istiyorsun. Cetveli kaç eşit parçaya bölersen ilk kez bu aralığın içine bir çentik düşer? Bir uca değen çentikle aralığın içine giren çentiği ayır.",
  "bigIdea": "Pozitif paydalı a/b ile c/d için payları ve paydaları ayrı toplayarak (a + c)/(b + d) elde edilir. bc − ad = 1 ise aralarında bulunan her indirgenmiş kesrin paydası en az b + d olur.",
  "story": [
    "Bir cetvelin sol işareti 1/2, sağ işareti x/(2x − 1). İki işaret yaklaştıkça araya ilk hangi paydalı işaretin sığacağını araştırıyorsun. Sağdaki sayının payını seç ve üç değerin sırasını karşılaştır. Sağ uç 2/3 iken yeni kesir kaçtır?",
    "Arada sonsuz sayıda kesir vardır. Komşuluk, paydalara bir üst sınır koyduğunda anlam kazanır. Burada b + d − 1 sınırına kadar iki uç komşudur. Sınır b + d'ye çıkarılınca yeni kesir araya girer. Aradaki u/v kesri için bu − av ve cv − du sayıları pozitif tam sayıdır. Bunları sırasıyla d ve b ile çarpıp topla. bc − ad = 1 olduğunda toplam v eder. Böylece v ≥ b + d sınırı doğrudan tam sayıların yapısından çıkar."
  ],
  "core": [
    {
      "heading": "Farey dizisi",
      "body": "Sıfır ile bir arasındaki indirgenmiş kesirleri, paydaları verilen sınırı aşmayacak biçimde sıralayan dizi. Pozitif paydalı a/b ile c/d için payları ve paydaları ayrı toplayarak (a + c)/(b + d) elde edilir. bc − ad = 1 ise aralarında bulunan her indirgenmiş kesrin paydası en az b + d olur."
    },
    {
      "heading": "Ara kesir",
      "body": "İki kesrin paylarını ve paydalarını ayrı toplayarak elde edilen kesir. Çapraz farkı hesapla. 2 × 4 − 1 × 7 = 1 olduğundan komşuluk koşulu sağlanır. Payları toplayınca 5, paydaları toplayınca 9 elde edilir. 1/2 < 5/9 < 4/7 sırasını çapraz çarparak denetle."
    },
    {
      "heading": "Çapraz fark",
      "body": "Sağ pay ile sol paydanın çarpımından diğer çapraz çarpımın çıkarılması. Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur. Arada sonsuz sayıda kesir vardır. Komşuluk, paydalara bir üst sınır koyduğunda anlam kazanır. Burada b + d − 1 sınırına kadar iki uç komşudur. Sınır b + d'ye çıkarılınca yeni kesir araya girer."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Sağ kesrin payı ayarını değiştirince “Kesrin değeri” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Sağ kesrin payı · 2",
        "predict": "Sağ uç 2/3 iken yeni kesir kaçtır?",
        "do": "“Sağ kesrin payı” ayarını 2 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,6 / Sağ kesir 2/3 = 0,666667. Ara kesir 3/5. Çapraz çarpım farkı 1.",
        "explain": "Paylar 1 + 2, paydalar 2 + 3 olur. 3/5 iki uç arasına girer."
      },
      {
        "title": "Sağ kesrin payı · 4",
        "predict": "Sağ uç 4/7 olunca araya paydası 8 olan bir kesir sığar mı?",
        "do": "“Sağ kesrin payı” ayarını 4 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,555556 / Sağ kesir 4/7 = 0,571429. Ara kesir 5/9. Çapraz çarpım farkı 1.",
        "explain": "Çapraz fark birdir ve aradaki paydanın en az dokuz olması gerekir."
      },
      {
        "title": "Sağ kesrin payı · 7",
        "predict": "Sağdaki pay 7 iken uçlar birbirinden ne kadar uzaktadır?",
        "do": "“Sağ kesrin payı” ayarını 7 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Sol kesir 1/2 = 0,5 / Ara kesir = 0,533333 / Sağ kesir 7/13 = 0,538462. Ara kesir 8/15. Çapraz çarpım farkı 1.",
        "explain": "Farkın payı çapraz çarpım farkı olan birdir. Payda 2 × 13, uzaklık 1/26 olur."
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
    "prompt": "1/2 ile 4/7 arasında paydası en küçük kesir hangisidir?",
    "steps": [
      "Çapraz farkı hesapla. 2 × 4 − 1 × 7 = 1 olduğundan komşuluk koşulu sağlanır.",
      "Payları toplayınca 5, paydaları toplayınca 9 elde edilir. 1/2 < 5/9 < 4/7 sırasını çapraz çarparak denetle."
    ],
    "result": "En küçük mümkün payda 9'dur ve 5/9 bu paydaya ulaşır."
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
      "question": "Sağ kesrin payı → 2. “Ara kesir” satırında hangi değeri bulursun?",
      "options": [
        "≈ 0,6",
        "≈ 0,555556",
        "≈ 0,533333"
      ],
      "answer": 0,
      "explanation": "Paylar 1 + 2, paydalar 2 + 3 olur. 3/5 iki uç arasına girer. Ara kesir 3/5. Çapraz çarpım farkı 1."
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
  "revision": "Aralık 2026"
};
