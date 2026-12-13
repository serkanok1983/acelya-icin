window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortanca-mutlak-sapma"] = {
  "predict": "En uzun parçayı değiştirdiğinde ortadaki mutlak sapma da değişecek mi?",
  "transfer": {
    "prompt": "Beş teslimat 8, 9, 10, 11 ve 12 dakika sürdü. Bütün teslimatlara beşer dakika eklense ortanca ile ortanca mutlak sapma nasıl değişir?",
    "answer": "Ortanca 10 dakikadan 15 dakikaya çıkar. Her süre kendi ortancasıyla aynı miktarda kaydığı için mutlak uzaklıklar hâlâ 2, 1, 0, 1 ve 2 dakikadır. Bu uzaklıkların ortancası yine 1 dakikadır."
  },
  "slug": "ortanca-mutlak-sapma",
  "title": "Ortanca Mutlak Sapma",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir cetvel okuması yanlış yazılırsa yayılımın her özeti aynı ölçüde mi etkilenir? Değişen kaydı ortancaya olan uzaklığıyla izle.",
  "hook": "Bir cetvel okuması yanlış yazılırsa yayılımın her özeti aynı ölçüde mi etkilenir? Değişen kaydı ortancaya olan uzaklığıyla izle.",
  "bigIdea": "Uçtaki tek bir uzaklık büyürken ortanca uzaklık sabit kalabilir. Yayılım ölçüsünün hangi soruya yanıt verdiğini bu ayrım belirler.",
  "story": [
    "Beş uzunluk 7, 8, 9, 10 milimetre ve onlardan daha uzun bir son parçadır. Parçaların ortancası 9 milimetrede kalır. Kalite günlüğünde tek bir büyük değerin diğer dört parçayı görünmez kılmayacağı bir yayılım özeti isteniyor.",
    "Sabit bir MAD bütün parçaların aynı boyda yapıldığı anlamına gelmez. Özellikle tekrar eden çok sayıda ölçüm varsa MAD sıfır bile çıkabilir. Bu durumda gerçek yayılımı anlamak için en küçük, en büyük değerleri ve ölçüm çözünürlüğünü de kaydet."
  ],
  "core": [
    {
      "heading": "Ortanca mutlak sapma",
      "body": "Önce her parça için 9’dan uzaklığı işaretsiz yaz. Sonra bu beş uzaklığı küçükten büyüğe diz ve ortadakini al. Baştaki ve sondaki uçların yalnız sayısı önemlidir. Bu sayfa MAD için normal dağılıma göre ölçekleme katsayısı kullanmaz."
    },
    {
      "heading": "Mutlak uzaklık",
      "body": "Son ölçüm 30 mm iken uzaklıklar 2, 1, 0, 1 ve 21 mm. Bunları sıraladığında 0, 1, 1, 2, 21 çıkar. Ortadaki uzaklık 1 mm'dir. Beşli sıralamanın üçüncü değeri 9 olarak kalır. Değişen parça en sağdadır."
    },
    {
      "heading": "Dayanıklılık",
      "body": "İkinci sıralamadaki sayılar uzunluklar arasındaki işaretsiz farklardır. Aşırı büyüyen son değer yalnız en uç uzaklığı artırır. Merkezi belirleyen üçüncü uzaklık aynı kalır. Sabit bir MAD bütün parçaların aynı boyda yapıldığı anlamına gelmez."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir cetvel okuması yanlış yazılırsa yayılımın her özeti aynı ölçüde mi etkilenir? Değişen kaydı ortancaya olan uzaklığıyla izle.",
    "experiments": [
      {
        "title": "En kısa uç farkı",
        "predict": "“Son ölçüm” için 11 mm seçildiğinde ortanca mutlak sapma için hangi değeri beklersin?",
        "do": "“Son ölçüm” sürgüsünü ilk konuma (11 mm) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kayıt sırası sırasıyla okunduğunda ortancadan mutlak uzaklık (mm) için tabloda şu değerler görülür: 1 → 2 mm, 2 → 1 mm, 3 → 0 mm, 4 → 1 mm, 5 → 2 mm. Hesabın sonucu 1 mm.",
        "explain": "Beşli sıralamanın üçüncü değeri 9 olarak kalır. Değişen parça en sağdadır. Son ölçüm 30 mm iken uzaklıklar 2, 1, 0, 1 ve 21 mm. Bunları sıraladığında 0, 1, 1, 2, 21 çıkar. Ortadaki uzaklık 1 mm'dir."
      },
      {
        "title": "Ortancayı yeniden bul",
        "predict": "Son ölçüm 11 mm yerine 20 mm olduğunda ortanca mutlak sapma nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (11 mm) oku. Ardından 20 mm seçerek aynı göstergeyi karşılaştır.",
        "observe": "Ortanca mutlak sapma ilk ayarda 1 mm, 20 mm seçildiğinde 1 mm. İki durumda da hesap kuralı aynı.",
        "explain": "Önce her parça için 9’dan uzaklığı işaretsiz yaz. Sonra bu beş uzaklığı küçükten büyüğe diz ve ortadakini al. Baştaki ve sondaki uçların yalnız sayısı önemlidir. Bu sayfa MAD için normal dağılıma göre ölçekleme katsayısı kullanmaz."
      },
      {
        "title": "Uç kaydı zorla",
        "predict": "“Son ölçüm” için 50 mm seçildiğinde elde edeceğin ortanca mutlak sapma hangi varsayıma bağlı kalır?",
        "do": "“Son ölçüm” sürgüsünde 50 mm seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "50 mm ayarında ortanca mutlak sapma 1 mm olarak okunur. Başlangıç ayarındaki gösterge 1 mm idi.",
        "explain": "Sabit bir MAD bütün parçaların aynı boyda yapıldığı anlamına gelmez. Özellikle tekrar eden çok sayıda ölçüm varsa MAD sıfır bile çıkabilir. Bu durumda gerçek yayılımı anlamak için en küçük, en büyük değerleri ve ölçüm çözünürlüğünü de kaydet."
      }
    ]
  },
  "wow": [
    {
      "title": "Ortanca mutlak sapma ve başlangıç değeri",
      "body": "“Son ölçüm” için 11 mm seçildiğinde ortanca mutlak sapma 1 mm. Beşli sıralamanın üçüncü değeri 9 olarak kalır. Değişen parça en sağdadır."
    },
    {
      "title": "Mutlak uzaklık ve karşılaştırma",
      "body": "Son ölçüm 30 mm iken uzaklıklar 2, 1, 0, 1 ve 21 mm. Bunları sıraladığında 0, 1, 1, 2, 21 çıkar. Ortadaki uzaklık 1 mm'dir."
    },
    {
      "title": "Dayanıklılık ve yorum sınırı",
      "body": "Sabit bir MAD bütün parçaların aynı boyda yapıldığı anlamına gelmez. Özellikle tekrar eden çok sayıda ölçüm varsa MAD sıfır bile çıkabilir. Bu durumda gerçek yayılımı anlamak için en küçük, en büyük değerleri ve ölçüm çözünürlüğünü de kaydet."
    }
  ],
  "worked": {
    "title": "Ortanca Mutlak Sapma · hesabı kur",
    "prompt": "Ortancayı yeniden bul. Bir cetvel okuması yanlış yazılırsa yayılımın her özeti aynı ölçüde mi etkilenir? Değişen kaydı ortancaya olan uzaklığıyla izle.",
    "steps": [
      "Son ölçüm 30 mm iken uzaklıklar 2, 1, 0, 1 ve 21 mm.",
      "Bunları sıraladığında 0, 1, 1, 2, 21 çıkar.",
      "Ortadaki uzaklık 1 mm'dir."
    ],
    "result": "Uçtaki tek bir uzaklık büyürken ortanca uzaklık sabit kalabilir. Yayılım ölçüsünün hangi soruya yanıt verdiğini bu ayrım belirler."
  },
  "misconceptions": [
    {
      "myth": "Ortanca mutlak sapma büyümüyorsa en büyük uzaklık da büyümez.",
      "truth": "Beşli sıralamanın üçüncü değeri 9 olarak kalır. Değişen parça en sağdadır. İkinci sıralamadaki sayılar uzunluklar arasındaki işaretsiz farklardır."
    },
    {
      "myth": "Mutlak sapmaların ortancası her zaman aritmetik ortalamalarına eşittir.",
      "truth": "Sabit bir MAD bütün parçaların aynı boyda yapıldığı anlamına gelmez. Özellikle tekrar eden çok sayıda ölçüm varsa MAD sıfır bile çıkabilir. Bu durumda gerçek yayılımı anlamak için en küçük, en büyük değerleri ve ölçüm çözünürlüğünü de kaydet."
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
      "why": "Ortanca mutlak sapma ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Mutlak uzaklık yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
