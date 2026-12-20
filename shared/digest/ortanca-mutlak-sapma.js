window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortanca-mutlak-sapma"] = {
  "predict": "Son parça uzadığında hangi uzaklık sıra değiştirecek? Sıraladığın beş uzaklığın üçüncüsü kaç milimetre olacak?",
  "transfer": {
    "prompt": "Her ölçüme 5 mm eklediğinde merkez ve ortanca mutlak sapma nasıl değişir?",
    "answer": "Ortanca 15 mm olur. Her parçayla yeni merkez arasındaki fark korunduğu için ortanca mutlak sapma yine 1 mm kalır."
  },
  "slug": "ortanca-mutlak-sapma",
  "title": "Ortanca Mutlak Sapma",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "En uzun parça uzarken tipik sapma aynı kalabilir mi? Son ölçüyü 40’a getir. Uzaklıkları sıralayıp ortadaki değeri bul.",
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
  "hook": "En uzun parça uzarken tipik sapma aynı kalabilir mi? Bir atölyede beş parçanın boyunu ölçtün. Dördü birbirine çok yakın. Beşinci uzadıkça grubu tek bir sayıyla anlatmanın sınırlarını fark ediyorsun.",
  "bigIdea": "Ortanca mutlak sapma için önce ölçümlerin ortancasını, ardından bu merkeze mutlak uzaklıkların ortancasını bulursun. İkinci sıralamada parçaların yerleri değişebilir.",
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
    },
    {
      "heading": "Sıfır neden ortadan ayrılır?",
      "body": "Ölçümlerin ortasındaki parça merkeze tam denk gelir. Onun uzaklığı sıfır olduğu için ikinci sıralamada en başa geçer. Merkezin iki yanındaki eşit uzaklıklar ise yan yana gelir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir uç, iki farklı sonuç</strong>",
        "7, 8, 9, 10 ve 30 mm ölçülerinde ortanca mutlak sapma ile açıklığı hesapla. Yalnızca 30’u 50 yapmak hangi sonucu değiştirir?",
        "Ortanca 9 mm. Ölçüm sırasındaki mutlak farklar 2, 1, 0, 1, 21 mm.",
        "Sırala. 0, 1, 1, 2, 21 dizisinin üçüncü değeri 1. Açıklık ise 30 − 7 = 23 mm.",
        "Son ölçümü 50 mm yapınca son uzaklık 41 olur. Açıklık 50 − 7 = 43 mm’ye çıkar.",
        "Açıklık 20 mm arttı. Ortanca mutlak sapma 1 mm kaldı."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ikinci-siralama\">Ortadaki uzaklığı seç</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Ortadaki uzaklığı seç",
        "id": "deney-ikinci-siralama",
        "predict": "Son parçayı uzattığında ortanca uzaklığın değişmemesi bütün parçaların aynı kaldığını gösterir mi?",
        "do": "Son ölçüyü 40’a getir. Uzaklıkları sıralayıp ortadaki değeri bul.",
        "observe": "Son uzaklık 30 mm olur. İki adet bir milimetrelik uzaklık hâlâ sıranın ikinci ve üçüncü yerindedir.",
        "explain": "Ortanca mutlak sapma tipik uzaklığı özetler. En büyük sapmanın ne kadar olduğunu tek başına vermez."
      },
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
    "title": "Otuz milimetrelik fark",
    "prompt": "Parçalar 8, 9, 10, 11 ve 40 mm. Ortanca mutlak sapmayı hesapla.",
    "steps": [
      "Ortadaki üçüncü ölçüm 10 mm.",
      "Uzaklıkları 2, 1, 0, 1, 30 olarak yaz.",
      "Sıralayınca 0, 1, 1, 2, 30 dizisini bulursun."
    ],
    "result": "Yeni dizinin ortancası 1 mm. Son parçanın 30 mm uzak olduğunu ayrıca belirtmek gerekir."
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
      "question": "Merkez 10 mm ise 7 ve 13 mm parçalar hangi uzaklığı paylaşır?",
      "options": [
        "6 mm",
        "10 mm",
        "3 mm"
      ],
      "answer": 2,
      "explanation": "İki ölçüm merkezin farklı yanlarındadır. Mutlak değer alındığında yön kaybolur."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "En uzun parça uzarken tipik sapma aynı kalabilir mi?",
    "intro": "Bir atölyede beş parçanın boyunu ölçtün. Dördü birbirine çok yakın. Beşinci uzadıkça grubu tek bir sayıyla anlatmanın sınırlarını fark ediyorsun.",
    "lens": "Önce ortanca parçayı bul. Sonra boyları unutup yalnız merkezden uzaklıkların sırasına bak.",
    "practice": "İki kez sırala",
    "takeaway": "Ortanca mutlak sapma için önce ölçümlerin ortancasını, ardından bu merkeze mutlak uzaklıkların ortancasını bulursun. İkinci sıralamada parçaların yerleri değişebilir."
  }
};
