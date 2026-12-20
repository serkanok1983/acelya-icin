window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["levha-kesiminde-fire"] = {
  "predict": "Seçtiğin levhada bütün parçaları yatay mı, düşey mi yerleştirirsen daha çok tam parça çıkar? Altta kaç santimetrelik şerit kalır?",
  "transfer": {
    "prompt": "Beş adet 10 cm parça arasında üçer milimetrelik aralık olacak. 51 cm yeter mi?",
    "answer": "Dört aralık toplam 12 mm yer tutar. Gereken en 51,2 cm olur. Yalnız 2 mm eksik kalmasına rağmen beşinci tam parça sığmaz."
  },
  "slug": "levha-kesiminde-fire",
  "title": "Levha Yerleşiminde Kesim Firesi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir çizginin kalınlığı kaç parçaya mal olur? Eni 72 cm yapıp kesim payını ekle. Sonra eni bir santimetre artır.",
  "hook": "Bir çizginin kalınlığı kaç parçaya mal olur? Kâğıt üzerinde levhayı dört eşit şeride ayırdın. Gerçek kesimde çizgilerin yerinden ince birer şerit eksiliyor. Son parçanın da ilk üçüyle aynı genişlikte kalması için ne kadar ek pay gerekir?",
  "bigIdea": "Parçaların alanı kaç tane çıkarılabileceğine bir üst sınır koyar. Kenar uzunlukları, yerleştirme yönü ve kesim kalınlığı hangi sayıya gerçekten ulaşacağını belirler.",
  "story": [
    "Atölyede on tane aynı boyda çekmece önü isteniyor. Elinde 72 × 60 cm’lik bir levha var. Parçaların her biri 24 × 18 cm. Bir sıraya yan yana üç tane koyduğunda 72 cm tam doluyor. Üç sıra tamamlanınca dokuz çekmece hazır. Geriye kalanın alanını ölçüyorsun. Tuhaf, tam bir parçalık yer var.",
    "Artığı gözünün önüne getir. 72 cm uzunluğunda ama yalnız 6 cm genişliğinde bir şerit. Dikdörtgenin kısa kenarı bile 18 cm. Şeridi parçalayıp yapıştırma iznin yoksa tek başına işine yaramıyor. Yine de bu durum levhadan onuncu parçanın hiç çıkmayacağını kanıtlamaz.",
    "Henüz hiçbir kesim yapmadığını varsay. İlk iki sırayı olduğu gibi bırak. Üçüncü sıranın 18 santimetresiyle alttaki 6 santimetreyi birleştir. Açılan alana parçaların uzun kenarını dik yerleştirdiğinde bir sıraya kaç tane sığıyor? Çözümü bulduğunda ilk iki düzenden hangisinin kuralını değiştirdiğine dikkat et."
  ],
  "core": [
    {
      "heading": "Alanla bir üst sınır koy",
      "body": "Levhanın alanı 4.320 cm². Tek parçanın alanı 432 cm². Parçalar üst üste binemez. Bu yüzden on bir parçanın kaplayacağı alan levhaya sığmaz. On parçanın mümkün olup olmadığıysa bir yerleşim sorusu.",
      "formula": "Tam parça sayısı ≤ levha alanı / parça alanı"
    },
    {
      "heading": "Sıraya ve sütuna ayrı ayrı bak",
      "body": "Uzun kenar yatayken en boyunca 24 cm, yükseklik boyunca 18 cm ilerle. Kesirli sıra veya yarım sütun kullanamayacağın için her bölümün yalnız tam kısmını al. Parçayı döndürdüğünde iki kenarın görevleri de değişir.",
      "formula": "72 × 60 cm levhada yatay dizilim = ⌊72/24⌋ × ⌊60/18⌋ = 3 × 3"
    },
    {
      "heading": "Fireyi birimle anlat",
      "body": "Artık tek bir tam şerit hâlinde kaldığında boyunu ve enini çarparak alanını bulabilirsin. Düzensiz boşluklar varsa levhanın alanından tamamlanan parçaların toplam alanını çıkar. Bu ders kesim izini ve malzeme kusurlarını hesaba katmıyor.",
      "formula": "Fire oranı = artan alan / başlangıç alanı"
    },
    {
      "heading": "Aralığın sayısı",
      "body": "Dört kartı yan yana koy. Kartların arasına üç ayraç yerleştirirsin. Dış kenarlarda ayrıca düzeltme yapılmıyorsa gereken en, kartların enleri ile yalnız bu iç ayraçların toplamıdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>On parçayı sığdır ve en iyi olduğunu göster</strong>",
        "Yönleri karıştırmana izin veriliyor. Kesim izi yok. 72 × 60 cm levhadan 24 × 18 cm boyutunda kaç tam parça çıkarabileceğini bir çizimle ve alan hesabıyla göster.",
        "İki yatay sıra çiz. Yükseklik 2 × 18 = 36 cm. Her sıraya üç tane yerleştirince altı parça elde edersin.",
        "Kalan alan 72 × 24 cm. Parçaları çevir. 18 cm’lik kenarları yan yana getirince dört parça daha sığar.",
        "On parçanın alanı 10 × 432 = 4.320 cm². Levhanın tamamını kullandın. On birinci parça için alan kalmadı.",
        "Önce bir plan göstererek on parçanın mümkün olduğunu buldun. Sonra alan hesabıyla bundan daha fazlasının sığmayacağını gösterdin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kesim-payi\">Testere payını ekle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Testere payını ekle",
        "id": "deney-kesim-payi",
        "predict": "Dört parçanın toplam eni 72 cm iken 72 cm genişliğindeki levha neden yetmeyebilir?",
        "do": "Eni 72 cm yapıp kesim payını ekle. Sonra eni bir santimetre artır.",
        "observe": "72 cm’de bir sıraya üç, 73 cm’de dört tam parça sığıyor.",
        "explain": "Şema yalnız en boyunca iç aralıkları ayırıyor. İki sıranın yüksekliği için gereken yerin hazır olduğunu varsayıyoruz."
      },
      {
        "id": "deney-dar-levhada-iki-yon",
        "title": "Dar levhada ilk tahmin",
        "predict": "48 cm eninde iki planın hangisinde bir sıraya daha çok parça girer?",
        "do": "Sürgüyü 48 cm’ye çek. Her iki planda da önce tek bir sıra düşün. Sonra yüksekliğe kaç sıra sığdığına bak.",
        "observe": "İki planda da bir sıraya iki parça sığıyor. Yatay planda üç, düşey planda iki sıra olduğu için toplamlar altı ve dört.",
        "explain": "Düşey yerleşimde bir sıradaki iki parçanın kapladığı en 36 cm. Kalan 12 cm üçüncü parçayı almaya yetmiyor."
      },
      {
        "id": "deney-ayni-alanda-farkli-yerlesim",
        "title": "Aynı sayı, farklı boşluk",
        "predict": "En 60 cm’ye çıktığında iki planda da altı parça elde edersen artan alanların şekli de aynı mı olur?",
        "do": "60 cm ayarını seç. Yatay ve düşey dizilimlerin kapladığı dikdörtgenlerin kenarlarını ayrı ayrı bul.",
        "observe": "Yatay yerleşim 48 × 54 cm, düşey yerleşim 54 × 48 cm kaplıyor. Kalan boşluklardan biri ötekinin döndürülmüş hâli.",
        "explain": "Kare levhada parçaların yönünü değiştirdiğinde satır ve sütun sayıları yer değiştiriyor. Elde ettiğin toplam korunuyor."
      },
      {
        "id": "deney-genis-levhanin-son-satiri",
        "title": "On iki santimetre ne kazandırdı?",
        "predict": "En 72 cm’den 84 cm’ye çıkınca yeni bir parça için yer açılır mı?",
        "do": "72, 84 ve 96 cm ayarlarını sırayla seç. Tek bir yeni sütunun toplamı nasıl değiştirdiğini izle.",
        "observe": "İlk iki ayarda sayılar dokuz ve sekizde kalıyor. 96 cm’ye vardığında yatay planda on iki, düşeyde on parça var.",
        "explain": "Yatay dördüncü sütun için 96 cm, düşey beşinci sütun için 90 cm gerekli. 84 cm en bu iki eşiğin de altında."
      }
    ]
  },
  "wow": [
    {
      "title": "Onuncu parçanın saklandığı yer",
      "body": "Son yatay sırayı çizimden sil. Üç parçanın yerine dört düşey parça koy. Aynı levhada üç artı üç artı dört, alanın izin verdiği on parçayı veriyor."
    },
    {
      "title": "Daha küçük levhanın üstünlüğü",
      "body": "Sadece düşey yerleşimi deneyeceksen 72 × 60 ve 72 × 48 cm levhaların ikisinden de sekiz parça çıkıyor. İkinci levhada bunu hiç şerit artırmadan başarıyorsun."
    },
    {
      "title": "Artan şeride başka bir iş ver",
      "body": "6 × 72 cm’lik şeridi ikinci bir siparişte kullanabilirsen atölyenin toplam malzeme kaybı değişir. Bu derste fireyi yalnız ilk siparişten arta kalan alan olarak saydık."
    }
  ],
  "worked": {
    "title": "Dördüncü parçanın eşiği",
    "prompt": "Bir sırada dört adet 18 cm parça istiyorsun. Komşu parçaların arasına 2 mm ayırınca gereken en kaç olur?",
    "steps": [
      "Dört parçanın toplam eni 72 cm.",
      "Üç iç aralık 6 mm, yani 0,6 cm tutar.",
      "Gereken en 72 + 0,6 = 72,6 cm olur."
    ],
    "result": "Tam santimetrelerle seçilen ilk uygun en 73 cm. Dışta 0,4 cm kalır."
  },
  "misconceptions": [
    {
      "myth": "Parça alanı levha alanını tam bölüyorsa hiç fire kalmaz.",
      "truth": "Altı santimetrelik şeridin alanı tek parça kadardır ama en kısa kenarı bile sığmaz. Yerleşimi değiştirmek gerekebilir."
    },
    {
      "myth": "Artan her santimetre üretimi artırır.",
      "truth": "Bir sütun ekleyebilmek için parçanın kaplayacağı enin tamamına ulaşmalısın. 72 ve 84 cm ayarları bunu gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Fire",
      "definition": "İstenen parçaya dönüşmeyen malzeme alanı."
    },
    {
      "term": "Yerleşim",
      "definition": "Kesilecek parçaların hammadde üzerindeki konum düzeni."
    },
    {
      "term": "Tam parça",
      "definition": "Kenar ölçülerinin ikisini de sağlayan tek ürün."
    },
    {
      "term": "Kesim izi",
      "definition": "Kesici takımın işlem sırasında kaldırdığı dar malzeme şeridi."
    },
    {
      "term": "Yön kısıtı",
      "definition": "Damar, desen veya kullanım gereği parçanın dönüşünü sınırlayan koşul."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Yeni siparişte desenlerin aynı yönde akması istenirse karışık planı kullanabilir misin? Önce hangi dönüşlere izin verildiğini yaz, ardından o kurala uyan en iyi yerleşimi bul. Bir tasarım koşulunun üretim miktarını nasıl değiştirdiğini karşılaştır."
    ],
    "topics": [
      "Fire",
      "Tam parça",
      "Yön kısıtı"
    ]
  },
  "quiz": [
    {
      "question": "Altı parçanın arasında kaç iç aralık vardır?",
      "options": [
        "Altı",
        "Beş",
        "Yedi"
      ],
      "answer": 1,
      "explanation": "Birinci parçadan sonra eklenen her yeni parça bir aralık daha gerektirir."
    },
    {
      "question": "72 × 60 cm levhanın altındaki tam şerit 6 cm yüksekliğinde. Fire oranı kaç?",
      "options": [
        "%6",
        "%12",
        "%10"
      ],
      "answer": 2,
      "explanation": "Şerit tüm eni kaplıyor. Yükseklik oranı 6/60 = 0,1 olduğu için alanın %10’u kaldı."
    },
    {
      "question": "Alan hesabı on parça veriyor. Bu hedefe ulaşıldığını hangi kanıt gösterir?",
      "options": [
        "Ölçülü ve çakışmasız bir plan",
        "Yalnız alanların bölümü",
        "Tek yönde dokuz parça çıkması"
      ],
      "answer": 0,
      "explanation": "Üst sınıra gerçekten erişilebildiğini, bütün parçaları levhaya yerleştirerek gösterirsin."
    }
  ],
  "next": [
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Üçgenleri taşıyarak alanı korurken çevrenin ve kenarların nasıl değiştiğini araştır."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Malzeme sınırına sipariş miktarını da ekleyerek hangi parçadan kaç tane üreteceğini düşün."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yapı malzemesinin yeniden kullanımı",
      "url": "https://www.epa.gov/smm/best-practices-reducing-reusing-and-recycling-construction-and-demolition-materials",
      "note": "Yapı parçasının sökülmesi, yeniden kullanılması ve malzeme kaybının azaltılmasını anlatır."
    },
    {
      "title": "EPA · Malzeme yönetimi sıralaması",
      "url": "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
      "note": "Kaynağında azaltma, tekrar kullanım ve geri dönüşüm arasındaki işlev farklarını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "72 × 60 cm": {
      "at": 825,
      "question": "Solda üç yatay sıranın sonuncusunu kaldırırsan 6 cm’lik şeritle birlikte kaç santimetre yer açılır?",
      "description": "Solda dokuz parça yerleşmiş durumda. Üçüncü sıra 18 cm, altındaki boşluk 6 cm. Bu ikisi birlikte düşey bir sıra için 24 cm bırakıyor."
    },
    "72 × 48 cm": {
      "at": 825,
      "question": "Her iki planda da iki sıra var. Sağdaki sıraların hangi ölçüsü levhayı tam doldurdu?",
      "description": "İki planda da iki sıra var. Soldaki iki sıra 36 cm, sağdaki iki sıra 48 cm yüksekliğe ulaşıyor. Sağda boş şerit kalmıyor."
    }
  },
  "reading": {
    "question": "Bir çizginin kalınlığı kaç parçaya mal olur?",
    "intro": "Kâğıt üzerinde levhayı dört eşit şeride ayırdın. Gerçek kesimde çizgilerin yerinden ince birer şerit eksiliyor. Son parçanın da ilk üçüyle aynı genişlikte kalması için ne kadar ek pay gerekir?",
    "lens": "Levhanın uzun ve kısa kenarındaki tam parçaları say. Döndürünce kalan şeritlerin biçimini karşılaştır.",
    "practice": "Kesim aralığını dene",
    "takeaway": "Parçaların alanı kaç tane çıkarılabileceğine bir üst sınır koyar. Kenar uzunlukları, yerleştirme yönü ve kesim kalınlığı hangi sayıya gerçekten ulaşacağını belirler."
  }
};
