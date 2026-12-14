window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortanca-mutlak-sapma"] = {
  "predict": "Son parça uzadığında hangi uzaklık sıra değiştirecek? Sıraladığın beş uzaklığın üçüncüsü kaç milimetre olacak?",
  "transfer": {
    "prompt": "Beş süreden dördü 6, 8, 10 ve 11 dakika. Son süre 11 dakikadan 18 dakikaya çıkıyor. Ortanca mutlak sapma bu kez sabit kalır mı?",
    "answer": "Ortanca iki durumda da 10. İlk sıralı uzaklıklar 0, 1, 1, 2, 4 iken son durumda 0, 1, 2, 4, 8 olur. Üçüncü uzaklık 1’den 2 dakikaya çıkar. Son ölçüm zaten en büyük değer olsa da merkeze uzaklığı başlangıçta küçük olabilir."
  },
  "slug": "ortanca-mutlak-sapma",
  "title": "Ortanca Mutlak Sapma",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir parçayı uzatırken beş boyu ve merkeze uzaklıklarını ayrı ayrı sırala. Hangi ortanca neden yerinde kalıyor?",
  "moments": {
    "18 mm": {
      "at": 520,
      "question": "Parçaların ortancası 9 mm iken uzaklıkların ortancası neden 1 mm? Yeniden sıraladığın değerler hangileri?",
      "description": "Boylar 7, 8, 9, 10 ve 18 mm. Uzaklıklar aynı sırayla 2, 1, 0, 1 ve 9 mm."
    },
    "14 mm": {
      "at": 520,
      "question": "Son parçanın uzaklığı 5 mm oldu. Hangi üç uzaklık sonucun değişmemesini sağladı?",
      "description": "Son parça 14 mm. Ortancaya uzaklığı 5 mm ve iki komşu uzaklık 1 mm."
    }
  },
  "hook": "Beş parçayı ölçen iki kişi yalnızca son satırda anlaşamıyor. Biri 18 mm, diğeri 50 mm yazmış. İkisinin de ortanca mutlak sapmayı 1 mm bulduğunu görünce hangisinin yanlış yaptığını söyleyebilir misin?",
  "bigIdea": "Ortanca mutlak sapmada iki kez sıralama yaparsın. İlkinde parçaların <strong>boylarını</strong>, ikincisinde her boyun ortancaya olan <strong>uzaklığını</strong> sıralarsın. Ortadaki parça ile ortadaki uzaklık farklı şeyleri ölçer. İkisinin de birimi burada milimetredir.",
  "story": [
    "Kestiğin beş şeridi kısa uçları aynı hizada olacak biçimde masaya yatır. İlk dört uzunluk 7, 8, 9 ve 10 mm. Sonuncusu 12 mm. Ortadaki şeridin bittiği yere bir cetvel koy. Bir şerit bu çizgiye 1 mm kala bitiyor. Bir başkası çizgiyi 1 mm geçiyor. Hangisi ortadan daha uzakta?",
    "Her şeritten yalnızca çizgiye kadar eksik kalan ya da çizgiyi aşan kısmı bir kâğıda aktar. Yönü artık önemsemiyorsun. Uzunlukları farklı iki şerit, bu yeni kâğıtta eşit iki iz bırakabilir. Şimdi izleri kısa olandan başlayarak diz. Ortadaki izin hangi soruya yanıt verdiğine dikkat et."
  ],
  "core": [
    {
      "heading": "İlk sıralama merkezi verir",
      "body": "7, 8, 9, 10 ve 18 mm ölçülerini küçükten büyüğe sırala. 9’un iki yanında ikişer ölçü var. Son parçayı daha da uzatırsan beşinci sıradan ayrılmaz. İlk sıralamada orta değer bu nedenle 9 mm kalır."
    },
    {
      "heading": "İşareti neden kaldırıyoruz?",
      "body": "Her boydan 9’u çıkarınca −2, −1, 0, 1 ve 9 elde edersin. Eksi işareti parçanın kısa tarafta olduğunu söyler. Merkezden ne kadar uzaklaştığını sorunca iki tarafı da aynı cetvelle ölçmek istersin. Bu yüzden her farkın mutlak değerini alırsın.",
      "formula": "dᵢ = |xᵢ − ortanca(x)|"
    },
    {
      "heading": "İkinci sıralamada ne değişti?",
      "body": "Uzaklıkları sıralayınca 0, 1, 1, 2 ve 9 mm elde edilir. Üçüncü sıradaki 1 mm, ölçümlerin en az yarısının merkeze en fazla 1 mm uzaklıkta olduğunu söyler. Burada 8, 9 ve 10 mm’lik üç parça bu koşulu sağlar.",
      "formula": "MAD = ortanca(dᵢ)",
      "formulaNote": "Bu derste ham ortanca mutlak sapmayı kullanıyoruz. Normal dağılımın standart sapmasını kestirmek için ek bir katsayı uygulamıyoruz."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Şeritleri sırala</a>. İki sırada da üçüncü değeri işaretle. Son parça değiştikçe hangi sırada hangi sayı değişiyor?",
    "experiments": [
      {
        "id": "deney-en-kisa-uc-farki",
        "title": "İki farklı boy, tek uzaklık",
        "predict": "11 mm’yi seçmeden önce hangi iki parçanın uzaklığının 2 mm olacağını yazabilir misin?",
        "do": "Son ölçümü 11 mm yap. 7 ve 11’in altındaki uzaklıkları karşılaştır.",
        "observe": "7 ve 11’in uzaklığı 2 mm. Ortancanın iki yanında da 1 mm uzakta birer parça var.",
        "explain": "9 − 7 = 11 − 9. Mutlak değer iki yönün farkını siler. Eşit iki uzaklık, iki parçanın da aynı boyda olduğu anlamına gelmez."
      },
      {
        "id": "deney-ortancayi-yeniden-bul",
        "title": "Sırayı takip et",
        "predict": "20 mm’lik bir parça eklendiğinde 11 mm’lik uçla karşılaştırınca üçüncü uzaklığı hangi değer belirler?",
        "do": "Son ölçümü 11’den 20’ye al. Alt sıradaki ilk üç uzaklığı iki ayarda da oku.",
        "observe": "Alt sıra 0, 1, 1 ile başlar. Son uzaklık 2’den 11 mm’ye çıkar.",
        "explain": "İlk üç parçanın uzaklık sırası değişmedi. En sağdaki uzaklık büyürken ikinci ortancanın neden sabit kaldığını bu sıradan okuyabilirsin."
      },
      {
        "id": "deney-uc-kaydi-zorla",
        "title": "İki rapor yaz",
        "predict": "En uzun parça 50 mm olursa yalnızca ortanca mutlak sapmayı bildirmek atölyede hangi sorunu gizleyebilir?",
        "do": "Son ölçümü 50 mm yap. En uzun ve en kısa parça arasındaki farkı hesapla.",
        "observe": "Açıklık 50 − 7 = 43 mm olur. Ortanca mutlak sapma hâlâ 1 mm.",
        "explain": "Merkezin yakınındaki dağılım ile en uç iki parçanın farkı ayrı soruları yanıtlar. Uygunluğu denetlerken tek tek ölçüleri de incelemek gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Sıfır çıktığında",
      "body": "8, 9, 9, 9 ve 40 mm değerlerinde üç uzaklık sıfır. Ortanca mutlak sapma bu yüzden sıfırdır. Yine de en uzun parça en kısadan 32 mm daha uzun."
    },
    {
      "title": "Cetvelin sıfırı kayarsa",
      "body": "Her ölçüme 3 mm eklersen ortanca da 3 mm artar. İkisinin farkını aldığında eklenen 3 mm silinir. Bu ölçü ortak bir sıfır hatasını yakalayamaz."
    },
    {
      "title": "Ölçek değişirse",
      "body": "Uzunlukları milimetreden santimetreye çevirirsen sıralama korunur. Mutlak uzaklıklar da aynı oranda küçülür. 1 mm’lik sonuç 0,1 cm olur."
    }
  ],
  "worked": {
    "title": "Bir uç, iki farklı sonuç",
    "prompt": "7, 8, 9, 10 ve 30 mm ölçülerinde ortanca mutlak sapma ile açıklığı hesapla. Yalnızca 30’u 50 yapmak hangi sonucu değiştirir?",
    "steps": [
      "Ortanca 9 mm. Ölçüm sırasındaki mutlak farklar 2, 1, 0, 1, 21 mm.",
      "Sırala. 0, 1, 1, 2, 21 dizisinin üçüncü değeri 1. Açıklık ise 30 − 7 = 23 mm.",
      "Son ölçümü 50 mm yapınca son uzaklık 41 olur. Açıklık 50 − 7 = 43 mm’ye çıkar."
    ],
    "result": "Açıklık 20 mm arttı. Ortanca mutlak sapma 1 mm kaldı."
  },
  "misconceptions": [
    {
      "myth": "Sabit kalan MAD hiçbir şeyin değişmediğini kanıtlar.",
      "truth": "Merkeze yakın tipik uzaklık aynı kalabilir. Uçları görmek için ölçü listesini ya da açıklığı da incele."
    },
    {
      "myth": "Ortadaki parçanın uzaklığı sıfırsa sonuç da sıfırdır.",
      "truth": "Ortadaki parçanın uzaklığı tek bir değerdir. İkinci sıralamada onun yanı sıra öteki dört uzaklığın da yeri önemlidir."
    }
  ],
  "glossary": [
    {
      "term": "Ortanca mutlak sapma",
      "definition": "Ortancaya olan mutlak uzaklıkların ortancası."
    },
    {
      "term": "Mutlak uzaklık",
      "definition": "İki konum arasındaki farkın işaretsiz büyüklüğü."
    },
    {
      "term": "Dayanıklılık",
      "definition": "Az sayıdaki uç gözleme karşı bir özetin sınırlı değişmesi."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Normal dağılımın standart sapmasını MAD ile tahmin etmek için farklı bir ölçek katsayısı kullanılır. Burada çıkardığın ham milimetre değeri ile bir yazılımın ölçeklenmiş MAD çıktısını karşılaştırmadan önce katsayıyı ve kullanılan merkezi kontrol et."
    ],
    "topics": [
      "Ortanca mutlak sapma",
      "Mutlak uzaklık",
      "Dayanıklılık"
    ]
  },
  "quiz": [
    {
      "question": "Son parça 50 mm iken merkez kaç mm olur?",
      "options": [
        "10 mm",
        "50 mm",
        "9 mm"
      ],
      "answer": 2,
      "explanation": "Beşli sıralamanın üçüncü değeri 9 olarak kalır. Değişen parça en sağdadır."
    },
    {
      "question": "MAD hesaplanırken ikinci sıralama ne üzerinde yapılır?",
      "options": [
        "Mutlak uzaklıklar",
        "Parça numaraları",
        "Ölçümlerin kareleri"
      ],
      "answer": 0,
      "explanation": "İkinci sıralamadaki sayılar uzunluklar arasındaki işaretsiz farklardır."
    },
    {
      "question": "Bu örnekte MAD sabitken hangi büyüklük artabilir?",
      "options": [
        "Toplam parça sayısı",
        "En uzun parçanın uzaklığı",
        "Ortancanın sıra numarası"
      ],
      "answer": 1,
      "explanation": "Aşırı büyüyen son değer yalnız en uç uzaklığı artırır. Merkezi belirleyen üçüncü uzaklık aynı kalır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Aynı tablodaki farklı özetlerin hangi sorulara yanıt verdiğini incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Uç değerlerin standart sapmaya ve ortanca mutlak sapmaya etkisini karşılaştır."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/mad.html",
      "title": "R · Median Absolute Deviation",
      "note": "Ortanca mutlak sapmada kullanılan ölçek katsayısını belirtir."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
      "title": "NIST · Measures of Scale",
      "note": "Yayılım ölçülerinin aykırı değerlere duyarlılığını karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
