window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["surekli-kesir-yakinsaklari"] = {
  "slug": "surekli-kesir-yakinsaklari",
  "predict": "Ondalık gösterimi sağdan kesmekle sürekli kesir kullanmak hedefin iki yanını da görmeni sağlar mı?",
  "transfer": {
    "prompt": "Bir sonraki kesri hesaplayıp hedefin hangi yanında kaldığını göster.",
    "answer": "Yeni pay 17 + 24 = 41, payda 17 + 12 = 29. 41² = 1681, 2 × 29² = 1682. Bu kez √2’nin altındayız."
  },
  "title": "Sürekli Kesirle Karekök İkiye Yaklaşmak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Karekök ikinin rakamlarını bilmeden bir kesrin büyük mü küçük mü kaldığını nasıl anlarsın? Kesrin payından bir kare, paydasından iki eş kare oluştur.",
  "hook": "Karekök ikinin rakamlarını bilmeden bir kesrin büyük mü küçük mü kaldığını nasıl anlarsın? Bir kareye köşegen kadar uzun bir çıta arıyorsun. Ölçü birimlerini küçülttüğünde iki uzunluk gözle ayırt edilemez hâle geliyor. Bu kez uzunlukların karelerini karşılaştır.",
  "bigIdea": "Pozitif p ve q için p/q ile √2’yi sıralamak, p² ile 2q²’yi sıralamakla aynı şeydir. İki tam sayının farkı, çizimde görünmeyecek kadar küçük bir sapmanın yönünü bile verir.",
  "story": [
    "Kare döşemede kenarın köşegene oranını ters çevirerek köşegen/kenar = √2 elde edersin. Bu irrasyonel uzunluğu tam sayı oranıyla işaretlemek istiyorsun. İlk oran 1/1. Her adım bir önceki pay ve paydadan yeni bir yaklaşım kuruyor.",
    "Mutlak hata hangi taraftan yaklaşıldığını gizler. Yönü bulmak için p² ile 2q²'yi karşılaştır: birincisi küçükse kesir √2'nin altındadır. Ondalık çıktının sıfıra yuvarlanması kesrin tam olarak √2 olduğu anlamına gelmez."
  ],
  "core": [
    {
      "heading": "Köşegeni ölç",
      "body": "Kenarı q birim olan karede köşegenin karesi q² + q² eder. Uzunluğu p olan bir çubuk köşegene tam yetseydi p² = 2q² olurdu. Kısa kalan çubuğun karesi de küçük kalır.",
      "more": "Sürekli kesir",
      "further": [
        "<strong>Sürekli kesir</strong> Bir sayının iç içe ters alma ve tam sayı ekleme işlemleriyle gösterimi. Bir p/q yaklaşımından sonra yeni pay p + 2q, yeni payda p + q olur. Bu kural √2 = [1; 2, 2, …] sürekli kesrinin yakınsaklarını üretir. Çizimde her sütun o kesrin √2'den mutlak uzaklığını gösterir."
      ]
    },
    {
      "heading": "İki sayıyı birlikte güncelle",
      "body": "İlk yaklaşım 1/1. Her adımda payı p + 2q, paydayı p + q yap. İki yeni değeri de eski çiftten hesapla. Böylece önce 3/2, sonra 7/5 ve ardından 17/12 kesirlerini elde edersin.",
      "more": "Yakınsak",
      "further": [
        "<strong>Yakınsak</strong> Sürekli kesir belirli bir basamakta durdurularak elde edilen rasyonel yaklaşım. Pay 7 + 2 × 5 = 17, payda 7 + 5 = 12 olur. 17² = 289 ve 2 × 12² = 288 olduğundan 17/12 sayısı √2'nin biraz üzerindedir."
      ]
    },
    {
      "heading": "Bir birim neden kalıyor?",
      "body": "Yeni farkı açtığında (p + 2q)² − 2(p + q)² = 2q² − p² çıkar. Eski farkın işareti tersine döndü. İlk fark −1 olduğu için bu dizide alanlar her adımda bir birim farklıdır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Mutlak hata</strong> Tahmini değerle hedef arasındaki farkın işaretsiz büyüklüğü. Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir. Mutlak hata hangi taraftan yaklaşıldığını gizler. Yönü bulmak için p² ile 2q²'yi karşılaştır: birincisi küçükse kesir √2'nin altındadır. Ondalık çıktının sıfıra yuvarlanması kesrin tam olarak √2 olduğu anlamına gelmez.",
        "<strong>undefined</strong>",
        "7/5 yaklaşımından sonraki kesir nedir ve √2'nin hangi tarafındadır?",
        "Pay 7 + 2 × 5 = 17, payda 7 + 5 = 12 olur.",
        "17² = 289 ve 2 × 12² = 288 olduğundan 17/12 sayısı √2'nin biraz üzerindedir.",
        "17/12 ≈ 1,416667 ve mutlak hata yaklaşık 0,002453'tür."
      ]
    }
  ],
  "lab": {
    "intro": "Sıra numarasını artırırken mutlak hataya bak. Alan farkının sabit büyüklüğüyle uzunluk hatasını karıştırma.",
    "experiments": [
      {
        "title": "İlk köşegen",
        "predict": "1/1 yaklaşımı hedefe kısa mı kalır?",
        "do": "“Yaklaşım sıra numarası” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "1/1 = 0,414214. Son yaklaşım 1/1. Mutlak hata 0,4142136.",
        "explain": "İlk kesir 1/1'dir. Bir birimlik köşegen, birim karenin gerçek köşegeninden kısadır.",
        "id": "deney-yaklasim-sira-numarasi-0"
      },
      {
        "title": "Üç geçiş",
        "predict": "Üçüncü adımda işaret hangi yanda olur?",
        "do": "“Yaklaşım sıra numarası” ayarını 3 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "1/1 = 0,414214 / 3/2 = 0,085786 / 7/5 = 0,014214 / 17/12 = 0,002453. Son yaklaşım 17/12. Mutlak hata 0,0024531.",
        "explain": "7/5 alt tarafta, 17/12 üst taraftadır. Hedefin aralarında kaldığını karelerini karşılaştırarak sınayabilirsin.",
        "id": "deney-yaklasim-sira-numarasi-3"
      },
      {
        "title": "Yedi adım",
        "predict": "Kesrin paydası büyürken mutlak hata da büyür mü?",
        "do": "“Yaklaşım sıra numarası” ayarını 7 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "1/1 = 0,414214 / 3/2 = 0,085786 / 7/5 = 0,014214 / 17/12 = 0,002453 / 41/29 = 0,00042 / 99/70 = 0,000072 / 239/169 = 0,000012 / 577/408 = 0,000002. Son yaklaşım 577/408. Mutlak hata 0,0000021.",
        "explain": "Bir önceki 239/169 oranından payda 239 + 169 = 408 çıkar. Son yakınsak 577/408'dir.",
        "id": "deney-yaklasim-sira-numarasi-7"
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
    "title": "On yedi birim yeter mi?",
    "prompt": "Bir karenin kenarı 12 birim. 17 birimlik çıta köşegenden uzun mu?",
    "steps": [
      "Çıtanın uzunluğunun karesi 17² = 289.",
      "Köşegenin karesi 2 × 12² = 288.",
      "İki pozitif uzunlukta büyük kare daha büyük uzunluk demektir."
    ],
    "result": "17/12 oranı √2’nin hemen üstünde. Bir birimlik fark alanlara aittir."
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
      "question": "7/5 için 49 − 50 = −1 sonucu ne söyler?",
      "options": [
        "Kesir √2’den büyük.",
        "Kesir √2’den küçük.",
        "Kesir √2’ye eşit."
      ],
      "answer": 1,
      "explanation": "Payın karesi paydanın karesinin iki katından küçüktür."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Karekök ikinin rakamlarını bilmeden bir kesrin büyük mü küçük mü kaldığını nasıl anlarsın?",
    "intro": "Bir kareye köşegen kadar uzun bir çıta arıyorsun. Ölçü birimlerini küçülttüğünde iki uzunluk gözle ayırt edilemez hâle geliyor. Bu kez uzunlukların karelerini karşılaştır.",
    "lens": "Sağdaki büyüteçte kesrin ucuna bak. İlk üç kesirde işaretin hangi tarafa geçtiğini izle.",
    "practice": "İki alanı tam sayılarla karşılaştır",
    "takeaway": "Bir birimlik alan farkının anlamını değerlendirirken karelerin büyüklüğünü de hesaba kat. Aynı mutlak fark, büyük bir karenin içinde çok daha küçük bir pay tutar."
  },
  "moments": {
    "Sürekli kesir": {
      "at": 650,
      "question": "7/5 işareti köşegenin hangi yanında?",
      "description": "7/5 = 1,4 olduğu için uç hedefin solunda kalıyor. Önceki kesir 3/2 ise sağdaydı."
    },
    "Ondalık basamakları kes": {
      "at": 650,
      "question": "Yüzde birlere kadar kestiğinde sağ tarafa geçtin mi?",
      "description": "1,41 hedefin biraz altında kaldı. Ondalık basamakları kesince aşağıdan yaklaşıyoruz."
    }
  }
};
