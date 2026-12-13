window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["doseme-motifi-ve-oteleme"] = {
  "slug": "doseme-motifi-ve-oteleme",
  "title": "Döşeme motifinde tekrar adımı",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir seramik bordürünün ortasından bakıyorsun. Komşu iki motifin merkezleri aynı uzaklıktayken desenin kendini hangi kaydırmada yinelediğini nasıl bulursun?",
  "hook": "Bir seramik şeridinde komşu üçgenlerin merkezleri 40 birim aralıklı. Şeridin bir kopyasını 40 birim kaydırdığında merkezler örtüşüyor. Peki sivri uçlar da aynı yöne bakacak mı?",
  "predict": "Üçgenler döndükten sonra ilk üçgenin yönü kaç adım ötede yinelenecek?",
  "transfer": {
    "prompt": "Bir bordürde her 3 cm’de bir yaprak var. Renkler sarı ve yeşil diye sırayla değişiyor, yaprak uçlarıysa yukarı, yukarı, aşağı düzenini izliyor. Desen kaç santimetrede bir yinelenir?",
    "answer": "Renk iki adımda, yön üç adımda başlangıç düzenine döner. İki düzenin birlikte tekrarı için gereken en küçük adım sayısı altıdır. Her adım 3 cm olduğundan bordürü 18 cm kaydırınca hem renkler hem yönler çakışır."
  },
  "bigIdea": "Bir <strong>öteleme</strong> sırasında biçimleri döndürmeden aynı yönde ve aynı miktarda kaydırırsın. Uçlar hep sağa bakıyorsa 40 birim yeter. Yönler sırayla değişiyorsa 40 birimde merkezler çakışır ama uçlar ters düşer. Aynı yön iki adımda, yani 80 birimde yeniden bulunur.",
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
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Tek yönlü bordür · ilk okuma",
        "predict": "Komşu iki motifin merkezleri aynı uzaklıktayken desenin kendini hangi kaydırmada yinelediğini nasıl bulursun?",
        "do": "“Tek yönlü bordür” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır.",
        "explain": "Üçgenlerin yönleri de eş olduğu için komşu merkez aralığı tüm iç desenin tekrar adımıdır."
      },
      {
        "title": "Dönüşümlü bordür · karşılaştırma",
        "predict": "“Dönüşümlü bordür” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Bir motif aralığı kadar kaydırınca örtüşen bölümde merkezler ve uçlar çakışır.",
        "do": "“Dönüşümlü bordür” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Yalnızca 40 birim kaydırıldığında merkezler çakışır ama uçlar ters düşer.",
        "explain": "Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir."
      },
      {
        "title": "Yön dizisi · sınır",
        "predict": "Dönüşümlü bordürde 120 birim kaydırmak desenin örtüşmesi için yeterli olur mu?",
        "do": "120 birimi üç merkez aralığına böl. Seçtiğin ilk üçgenin yeni komşusunun yönünü incele.",
        "observe": "Üç adım yön dizisini ters eşler. İç desende 80 ve 160 birim kaydırmalar iki yönü de kendi karşılığıyla buluşturur.",
        "explain": "Altı parçalık çizimin iki ucunu dışarıda bırakıp desenin aynı kuralla sürdüğünü varsaydık. Sonlu bir bordür tüm dış sınırıyla birlikte sıfırdan farklı bir kaydırmada kendisiyle çakışmaz."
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
    "title": "Yeni bir örnekte motif",
    "prompt": "Her 5 cm’de bir yerleştirilen kuşların yönü sağ, sağ, sol diye dönüyor. Aynı yön dizisi hangi en küçük kaydırmada yinelenir?",
    "steps": [
      "Bir veya iki adım kaydırmada üçlü dizinin her elemanını karşılaştır.",
      "Üç adımda kuş yönleri ilk sırayla yeniden üst üste gelir."
    ],
    "result": "Desenin içindeki yatay tekrar uzunluğu 15 cm olur."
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
      "question": "“Tek yönlü bordür” ile “Dönüşümlü bordür” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Merkez uzaklığı değişmedikçe tekrar adımı daima aynı kalır",
        "Yalnızca 40 birim kaydırıldığında merkezler çakışır ama uçlar ters düşer.",
        "Desende bir üçgeni döndürmek tüm bordürü ötelemekle aynı işlemdir"
      ],
      "answer": 1,
      "explanation": "Desenin yön dizisi iki konumda bir başa döner. İç bölgedeki en küçük pozitif yatay tekrar 80 birimdir."
    },
    {
      "question": "Desenin kurulmasında kullanılan ayırt edilebilir biçim birimi Bu tanım hangi terime ait?",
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
  "revision": "Aralık 2026"
};
