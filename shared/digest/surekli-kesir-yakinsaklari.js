window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["surekli-kesir-yakinsaklari"] = {
  "slug": "surekli-kesir-yakinsaklari",
  "predict": "Ardışık yaklaşımlar köşegenin hep aynı tarafında mı kalacak?",
  "transfer": {
    "prompt": "Kenar uzunluğu 12 santimetre olan bir karenin köşegeni için 17 santimetrelik bir şerit kestin. Hesap makinesi kullanmadan şeridin kısa mı uzun mu olduğunu nasıl anlarsın?",
    "answer": "Köşegen uzunluğunun karesi 12’nin karesinin iki katı, yani 288’dir. Şerit uzunluğunun karesi 289 olduğu için şerit biraz uzun gelir. Demek ki 17/12 kesri de √2’nin biraz üzerindedir."
  },
  "title": "Sürekli Kesirle Karekök İkiye Yaklaşmak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Payda büyürken bir kesrin karekök ikiye hangi yönden ve ne hızla yaklaştığını nasıl ölçersin?",
  "hook": "Payda büyürken bir kesrin karekök ikiye hangi yönden ve ne hızla yaklaştığını nasıl ölçersin?",
  "bigIdea": "Bir p/q yaklaşımından sonra yeni pay p + 2q, yeni payda p + q olur. Bu kural √2 = [1; 2, 2, …] sürekli kesrinin yakınsaklarını üretir. Çizimde her sütun o kesrin √2'den mutlak uzaklığını gösterir.",
  "story": [
    "Kare döşemede kenarın köşegene oranını ters çevirerek köşegen/kenar = √2 elde edersin. Bu irrasyonel uzunluğu tam sayı oranıyla işaretlemek istiyorsun. İlk oran 1/1. Her adım bir önceki pay ve paydadan yeni bir yaklaşım kuruyor.",
    "Mutlak hata hangi taraftan yaklaşıldığını gizler. Yönü bulmak için p² ile 2q²'yi karşılaştır: birincisi küçükse kesir √2'nin altındadır. Ondalık çıktının sıfıra yuvarlanması kesrin tam olarak √2 olduğu anlamına gelmez."
  ],
  "core": [
    {
      "heading": "Sürekli kesir",
      "body": "Bir sayının iç içe ters alma ve tam sayı ekleme işlemleriyle gösterimi. Bir p/q yaklaşımından sonra yeni pay p + 2q, yeni payda p + q olur. Bu kural √2 = [1; 2, 2, …] sürekli kesrinin yakınsaklarını üretir. Çizimde her sütun o kesrin √2'den mutlak uzaklığını gösterir."
    },
    {
      "heading": "Yakınsak",
      "body": "Sürekli kesir belirli bir basamakta durdurularak elde edilen rasyonel yaklaşım. Pay 7 + 2 × 5 = 17, payda 7 + 5 = 12 olur. 17² = 289 ve 2 × 12² = 288 olduğundan 17/12 sayısı √2'nin biraz üzerindedir."
    },
    {
      "heading": "Mutlak hata",
      "body": "Tahmini değerle hedef arasındaki farkın işaretsiz büyüklüğü. Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir. Mutlak hata hangi taraftan yaklaşıldığını gizler. Yönü bulmak için p² ile 2q²'yi karşılaştır: birincisi küçükse kesir √2'nin altındadır. Ondalık çıktının sıfıra yuvarlanması kesrin tam olarak √2 olduğu anlamına gelmez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Yaklaşım sıra numarası ayarını değiştirince “Mutlak yaklaşım hatası” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Yaklaşım sıra numarası · 0",
        "predict": "Sıra sıfırdaki hata neden sıfırdan büyüktür?",
        "do": "“Yaklaşım sıra numarası” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "1/1 = 0,414214. Son yaklaşım 1/1. Mutlak hata 0,4142136.",
        "explain": "İlk kesir 1/1'dir. Bir birimlik köşegen, birim karenin gerçek köşegeninden kısadır."
      },
      {
        "title": "Yaklaşım sıra numarası · 3",
        "predict": "Üçüncü sırada oluşan 17/12 hangi önceki kesirle √2'yi kuşatır?",
        "do": "“Yaklaşım sıra numarası” ayarını 3 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "1/1 = 0,414214 / 3/2 = 0,085786 / 7/5 = 0,014214 / 17/12 = 0,002453. Son yaklaşım 17/12. Mutlak hata 0,0024531.",
        "explain": "7/5 alt tarafta, 17/12 üst taraftadır. Hedefin aralarında kaldığını karelerini karşılaştırarak sınayabilirsin."
      },
      {
        "title": "Yaklaşım sıra numarası · 7",
        "predict": "Yedinci sıranın paydası kaçtır?",
        "do": "“Yaklaşım sıra numarası” ayarını 7 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "1/1 = 0,414214 / 3/2 = 0,085786 / 7/5 = 0,014214 / 17/12 = 0,002453 / 41/29 = 0,00042 / 99/70 = 0,000072 / 239/169 = 0,000012 / 577/408 = 0,000002. Son yaklaşım 577/408. Mutlak hata 0,0000021.",
        "explain": "Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir."
      }
    ]
  },
  "wow": [
    {
      "title": "Mutlak hata",
      "body": "Sıra sıfırdaki hata neden sıfırdan büyüktür? İlk kesir 1/1'dir. Bir birimlik köşegen, birim karenin gerçek köşegeninden kısadır. Son yaklaşım 1/1. Mutlak hata 0,4142136."
    },
    {
      "title": "İrrasyonel sayı",
      "body": "Üçüncü sırada oluşan 17/12 hangi önceki kesirle √2'yi kuşatır? 7/5 alt tarafta, 17/12 üst taraftadır. Hedefin aralarında kaldığını karelerini karşılaştırarak sınayabilirsin. Son yaklaşım 17/12. Mutlak hata 0,0024531."
    },
    {
      "title": "Yineleme",
      "body": "Yedinci sıranın paydası kaçtır? Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir. Son yaklaşım 577/408. Mutlak hata 0,0000021."
    }
  ],
  "worked": {
    "prompt": "7/5 yaklaşımından sonraki kesir nedir ve √2'nin hangi tarafındadır?",
    "steps": [
      "Pay 7 + 2 × 5 = 17, payda 7 + 5 = 12 olur.",
      "17² = 289 ve 2 × 12² = 288 olduğundan 17/12 sayısı √2'nin biraz üzerindedir."
    ],
    "result": "17/12 ≈ 1,416667 ve mutlak hata yaklaşık 0,002453'tür."
  },
  "misconceptions": [
    {
      "myth": "Her yakınsak √2'nin altındadır.",
      "truth": "İlk yaklaşım altta, ikinci yaklaşım üstte bulunur. Bu dizide hata yönü art arda gelen basamaklarda değişir."
    },
    {
      "myth": "Hatanın ekranda çok küçük çıkması tam eşitlik demektir.",
      "truth": "Sonlu pay ve paydayla yazılan yakınsak rasyoneldir. √2 irrasyonel kaldığı için küçük bir fark her zaman vardır."
    }
  ],
  "glossary": [
    {
      "term": "Sürekli kesir",
      "definition": "Bir sayının iç içe ters alma ve tam sayı ekleme işlemleriyle gösterimi."
    },
    {
      "term": "Yakınsak",
      "definition": "Sürekli kesir belirli bir basamakta durdurularak elde edilen rasyonel yaklaşım."
    },
    {
      "term": "Mutlak hata",
      "definition": "Tahmini değerle hedef arasındaki farkın işaretsiz büyüklüğü."
    },
    {
      "term": "İrrasyonel sayı",
      "definition": "İki tam sayının oranı olarak tam biçimde yazılamayan sayı."
    },
    {
      "term": "Yineleme",
      "definition": "Yeni terimi önceki terime uygulanacak bir kuralla üretme işlemi."
    }
  ],
  "bridge": {
    "body": "Bir basamak ilerlediğinde p² − 2q² ifadesinin işaret çevirdiğini yeni pay ve paydayı yerine koyarak kanıtla. Böylece yaklaşımın neden hedefin öteki yanına geçtiği ondalık hesap yapmadan anlaşılır.",
    "topics": [
      "Sürekli kesir",
      "Yakınsak",
      "Mutlak hata"
    ]
  },
  "quiz": [
    {
      "question": "Yaklaşım sıra numarası → 0. “1/1” satırında hangi değeri bulursun?",
      "options": [
        "≈ 1,414214",
        "≈ 0,414214",
        "≈ 2,414214"
      ],
      "answer": 1,
      "explanation": "İlk kesir 1/1'dir. Bir birimlik köşegen, birim karenin gerçek köşegeninden kısadır. Son yaklaşım 1/1. Mutlak hata 0,4142136."
    },
    {
      "question": "Sürekli Kesirle Karekök İkiye Yaklaşmak örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Her yakınsak √2'nin altındadır.",
        "İlk yaklaşım altta, ikinci yaklaşım üstte bulunur. Bu dizide hata yönü art arda gelen basamaklarda değişir.",
        "Hatanın ekranda çok küçük çıkması tam eşitlik demektir."
      ],
      "answer": 1,
      "explanation": "İlk yaklaşım altta, ikinci yaklaşım üstte bulunur. Bu dizide hata yönü art arda gelen basamaklarda değişir. Mutlak hata hangi taraftan yaklaşıldığını gizler. Yönü bulmak için p² ile 2q²'yi karşılaştır: birincisi küçükse kesir √2'nin altındadır. Ondalık çıktının sıfıra yuvarlanması kesrin tam olarak √2 olduğu anlamına gelmez."
    },
    {
      "question": "Yaklaşım sıra numarası → 7. “577/408” satırında hangi değeri bulursun?",
      "options": [
        "≈ 0,414214",
        "≈ 0,085786",
        "≈ 0,000002"
      ],
      "answer": 2,
      "explanation": "Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir. Son yaklaşım 577/408. Mutlak hata 0,0000021."
    }
  ],
  "next": [
    {
      "href": "farey-komsulari.html",
      "title": "Farey Komşuları ve Aradaki İlk Kesir",
      "why": "İki kesrin arasına payı ve paydası küçük yeni bir kesir yerleştirmek istesen nereden başlarsın?"
    },
    {
      "href": "ikili-sabit-nokta.html",
      "title": "İkili Sabit Noktada Onda Üç",
      "why": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Sürekli kesir",
      "url": "https://mathworld.wolfram.com/ContinuedFraction.html",
      "note": "Bir gerçek sayının iç içe terslerle açılımını ve sonlu kesme fikrini açıklar."
    },
    {
      "title": "MathWorld · Yakınsak kesir",
      "url": "https://mathworld.wolfram.com/Convergent.html",
      "note": "Sürekli kesrin ilk terimlerinde kesilmesiyle elde edilen rasyonel yakınsakları tanımlar."
    }
  ],
  "revision": "Aralık 2026"
};
