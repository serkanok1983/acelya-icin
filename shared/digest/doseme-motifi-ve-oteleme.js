window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["doseme-motifi-ve-oteleme"] = {
  "slug": "doseme-motifi-ve-oteleme",
  "title": "Döşeme motifinde tekrar adımı",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir taşın yerine oturması bütün deseni eşleştirir mi? Her üçüncü taşı boya. İlk taşın kopyasını ikinci, üçüncü ve altıncı adımlarda karşılaştır.",
  "hook": "Bir taşın yerine oturması bütün deseni eşleştirir mi? Bir çini bordürünün eksik kısmı için şablon kestin. Uçlar aynı yöne bakıyor ama renkler yerini tutmuyor. Şablonu ne kadar kaydırmalısın?",
  "predict": "Üçgenler döndükten sonra ilk üçgenin yönü kaç adım ötede yinelenecek?",
  "transfer": {
    "prompt": "Bir başka sırada yön iki, renk dört taşta tekrarlanıyor. İlk kez sekiz adım sonra mı desen tutar?",
    "answer": "Dört adım yeter. Dördüncü adım yönün ikinci tam tekrarına denk gelir. İki sayıyı çarpmak burada gerekenden uzun bir parça verir."
  },
  "bigIdea": "Ötelemede bütün desen tek bir yönde aynı miktarda kayar. En küçük tekrar mesafesini bulurken şeklin yerini, yönünü ve rengini birlikte sınarsın.",
  "story": [
    "Bir seramik bordürünün ortasından bakıyorsun. Ustalar üçgenleri eşit aralıklarla yerleştirmiş. Bir bordürde tüm sivri uçlar aynı yöne bakıyor, diğerinde yön değişiyor. Hayalinde şeffaf bir kopyayı sağa kaydır ve hem merkezleri hem de uçları çakıştır.",
    "“Altı üçgenin her biri sağa bakıyor. Merkezler arasındaki adım 40 birim.” “Üçgenler sırayla sağa ve sola bakıyor. Merkezler yine 40 birim aralıklı.” Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir. Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
  ],
  "core": [
    {
      "heading": "Motif",
      "body": "Desenin kurulmasında kullanılan ayırt edilebilir biçim birimi. Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır. Üçgenlerin yönleri de eş olduğu için komşu merkez aralığı tüm iç desenin tekrar adımıdır."
    },
    {
      "heading": "Tekrar adımı",
      "body": "Desenin bir ötelemeden sonra yeniden çakıştığı en küçük pozitif uzaklık. Yalnızca 40 birim kaydırıldığında merkezler çakışır ama uçlar ters düşer. Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir."
    },
    {
      "heading": "Yön dizisi",
      "body": "Ardışık motiflerin baktığı yönlerin izlediği düzen. Üç adımda kuş yönleri ilk sırayla yeniden üst üste gelir. Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
    },
    {
      "heading": "Kenarın ötesini düşün",
      "body": "Bordürün iki yönde de aynı kuralla sürdüğünü düşün. Parçanın en solundaki taşı başka bir taşın üzerine götürdüğünde sonraki komşuyu da denetle. Tek bir tesadüfi eşleşme tekrar kuralını göstermeye yetmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni bir örnekte motif</strong>",
        "Her 5 cm’de bir yerleştirilen kuşların yönü sağ, sağ, sol diye dönüyor. Aynı yön dizisi hangi en küçük kaydırmada yinelenir?",
        "Bir veya iki adım kaydırmada üçlü dizinin her elemanını karşılaştır.",
        "Üç adımda kuş yönleri ilk sırayla yeniden üst üste gelir.",
        "Desenin içindeki yatay tekrar uzunluğu 15 cm olur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#motif-donusu\">Kopya ne zaman oturuyor?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kopya ne zaman oturuyor?",
        "id": "deney-motif-donusu",
        "predict": "Yön iki, renk üç adımda tekrarlanıyorsa desenin tamamı ilk kez kaç adımda eşleşir?",
        "do": "Her üçüncü taşı boya. İlk taşın kopyasını ikinci, üçüncü ve altıncı adımlarda karşılaştır.",
        "observe": "İkinci adımda yön, üçüncüde renk ve altıncıda iki özellik de eşleşir.",
        "explain": "İlk altı adımın düzenini yan yana tekrar ettiğini varsayıyoruz. Kesilmiş bir döşemenin iki uç kenarını karşılaştırmaya katmıyoruz."
      },
      {
        "title": "Tek yönlü bordür",
        "predict": "Komşu iki motifin merkezleri aynı uzaklıktayken desenin kendini hangi kaydırmada yinelediğini nasıl bulursun?",
        "do": "“Tek yönlü bordür” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır.",
        "explain": "Üçgenlerin yönleri de eş olduğu için komşu merkez aralığı tüm iç desenin tekrar adımıdır.",
        "id": "deney-tek-yonlu-bordur-ilk-okuma"
      },
      {
        "title": "Dönüşümlü bordür",
        "predict": "“Dönüşümlü bordür” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır.",
        "do": "“Dönüşümlü bordür” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Yalnızca 40 birim kaydırıldığında merkezler çakışır ama uçlar ters düşer.",
        "explain": "Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir.",
        "id": "deney-donusumlu-bordur-karsilastirma"
      },
      {
        "title": "Yön dizisi",
        "predict": "Dönüşümlü bordürde 120 birim kaydırmak desenin örtüşmesi için yeterli olur mu?",
        "do": "120 birimi üç merkez aralığına böl. Seçtiğin ilk üçgenin yeni komşusunun yönünü incele.",
        "observe": "Üç adım yön dizisini ters eşler. İç desende 80 ve 160 birim kaydırmalar iki yönü de kendi karşılığıyla buluşturur.",
        "explain": "Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz.",
        "id": "deney-yon-dizisi-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Tek yönlü bordür",
      "body": "Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır. Üçgenlerin yönleri de eş olduğu için komşu merkez aralığı tüm iç desenin tekrar adımıdır."
    },
    {
      "title": "Dönüşümlü bordür",
      "body": "Yalnızca 40 birim kaydırıldığında merkezler çakışır ama uçlar ters düşer. Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
    }
  ],
  "worked": {
    "title": "İki ayrı ritim",
    "prompt": "Bir bordürde üçgenlerin yönü iki adımda, renkleri üç adımda yineleniyor. Merkezler 5 cm aralıklı. En kısa tam öteleme kaç santimetre?",
    "steps": [
      "Yön için 2, 4, 6 adımlarını sırala.",
      "Renk için 3 ve 6 adımlarını işaretle. İlk ortak sayı 6.",
      "Altı adımın her biri 5 cm olduğundan 6 × 5 = 30 cm."
    ],
    "result": "Yalnız yönü kopyalayan 10 cm’lik bir şablon altın taşların yerini tutturamaz."
  },
  "misconceptions": [
    {
      "myth": "Merkez uzaklığı değişmedikçe tekrar adımı daima aynı kalır.",
      "truth": "Üçgenlerin yönleri de eş olduğu için komşu merkez aralığı tüm iç desenin tekrar adımıdır. Desenin içindeki yatay tekrar uzunluğu 15 cm olur."
    },
    {
      "myth": "Desende bir üçgeni döndürmek tüm bordürü ötelemekle aynı işlemdir.",
      "truth": "Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir. Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
    }
  ],
  "glossary": [
    {
      "term": "Motif",
      "definition": "Desenin kurulmasında kullanılan ayırt edilebilir biçim birimi."
    },
    {
      "term": "Tekrar adımı",
      "definition": "Desenin bir ötelemeden sonra yeniden çakıştığı en küçük pozitif uzaklık."
    },
    {
      "term": "Yön dizisi",
      "definition": "Ardışık motiflerin baktığı yönlerin izlediği düzen."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Motif",
      "Tekrar adımı",
      "Yön dizisi"
    ],
    "body": [
      "“Döşeme motifinde tekrar adımı” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Her 5 cm’de bir yerleştirilen kuşların yönü sağ, sağ, sol diye dönüyor. Aynı yön dizisi hangi en küçük kaydırmada yinelenir? Üç adımda kuş yönleri ilk sırayla yeniden üst üste gelir. Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
    ]
  },
  "quiz": [
    {
      "question": "Bir adımlık kayma merkezleri eşliyor ama bütün oklar ters. Ne eksik?",
      "options": [
        "Merkezler arası mesafe",
        "Yön eşleşmesi",
        "Taşların büyüklüğü"
      ],
      "answer": 1,
      "explanation": "Merkezlerin üst üste gelmesi her motifin ucunun da aynı yönü göstermesini sağlamaz."
    },
    {
      "question": "Desenin kurulmasında kullanılan ayırt edilebilir biçim birimi. Bu tanım hangi terime ait?",
      "options": [
        "Tekrar adımı",
        "Yön dizisi",
        "Motif"
      ],
      "answer": 2,
      "explanation": "Motif bu örnekte şöyle izlenebilir: Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır."
    },
    {
      "question": "Her 5 cm’de bir yerleştirilen kuşların yönü sağ, sağ, sol diye dönüyor. Aynı yön dizisi hangi en küçük kaydırmada yinelenir?",
      "options": [
        "Desenin içindeki yatay tekrar uzunluğu 15 cm olur.",
        "Desende bir üçgeni döndürmek tüm bordürü ötelemekle aynı işlemdir.",
        "Merkez uzaklığı değişmedikçe tekrar adımı daima aynı kalır."
      ],
      "answer": 0,
      "explanation": "Bir veya iki adım kaydırmada üçlü dizinin her elemanını karşılaştır. Üç adımda kuş yönleri ilk sırayla yeniden üst üste gelir."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir taşın yerine oturması bütün deseni eşleştirir mi?",
    "intro": "Bir çini bordürünün eksik kısmı için şablon kestin. Uçlar aynı yöne bakıyor ama renkler yerini tutmuyor. Şablonu ne kadar kaydırmalısın?",
    "lens": "Saydam üçgenin merkeziyle ucunu ayrı izle. İlk komşuda çakışan ve ters kalan ayrıntıları say.",
    "practice": "İki tekrarı eşleştir",
    "takeaway": "Ötelemede bütün desen tek bir yönde aynı miktarda kayar. En küçük tekrar mesafesini bulurken şeklin yerini, yönünü ve rengini birlikte sınarsın."
  },
  "moments": {
    "Yalnız çizim": {
      "at": 700,
      "question": "İlk komşunun üzerinde üçgenin ucu hangi tarafa bakıyor?",
      "description": "Taşın merkezi kopyanın merkezine denk geldi. Biri sağa, diğeri sola bakıyor."
    },
    "Kılavuzları göster": {
      "at": 700,
      "question": "Kılavuzun gösterdiği tek aralık tam eşleşmeye yetti mi?",
      "description": "40 birim öteleme merkezleri buluşturdu. Yönü tutturmak için bir aralık daha gerekiyor."
    }
  }
};
