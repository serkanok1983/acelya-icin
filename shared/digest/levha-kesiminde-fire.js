window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["levha-kesiminde-fire"] = {
  "predict": "Seçtiğin levhada bütün parçaları yatay mı, düşey mi yerleştirirsen daha çok tam parça çıkar? Altta kaç santimetrelik şerit kalır?",
  "transfer": {
    "prompt": "Bir kartondan 5 × 3 cm boyutunda etiketler keseceksin. Kenarları kartona paralel tutarsan 10 × 6 cm ve 12 × 5 cm kartonların ikisinden de dört etiket çıkar mı?",
    "answer": "İlkinde uzun kenarları yatay tutarak iki sıra, iki sütun yerleştirebilirsin. İkincisinde her etiketi çevirip 3 cm’lik kenarları yan yana dizersen tek sırada dört tane sığar. Kesim payı yoksa ikisinde de artık kalmaz."
  },
  "slug": "levha-kesiminde-fire",
  "title": "Levha Yerleşiminde Kesim Firesi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "72 × 60 cm’lik bir levhaya on parça sığacak kadar alan var. Bütün parçaları aynı yöne çevirince neden dokuzda kalıyorsun? Son sırayı döndürmeyi dene.",
  "hook": "Kâğıt üzerinde hesap tam tutuyor. Bir levhanın alanını tek parçanın alanına bölüyorsun ve sonuç 10 çıkıyor. Parçaları yan yana dizdiğinde ise onuncu parça için bir türlü yer açılmıyor. Alan nerede kaldı?",
  "bigIdea": "Alan hesabı en fazla kaç parça elde edebileceğine bir sınır koyar. O sayıya ulaşmak için kenarların da uyduğu bir yerleşim göstermen gerekir. Bazen bir tek sıranın yönünü değiştirmen yeter.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Levhanın enini değiştir</a>. Animasyonda en 72 cm idi ve yüksekliği seçtin. Burada yükseklik daima 60 cm. İki ekranı eşleştirmek için animasyonda 72 × 60 cm, atölyede 72 cm seç.",
    "experiments": [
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
    "title": "On parçayı sığdır ve en iyi olduğunu göster",
    "prompt": "Yönleri karıştırmana izin veriliyor. Kesim izi yok. 72 × 60 cm levhadan 24 × 18 cm boyutunda kaç tam parça çıkarabileceğini bir çizimle ve alan hesabıyla göster.",
    "steps": [
      "İki yatay sıra çiz. Yükseklik 2 × 18 = 36 cm. Her sıraya üç tane yerleştirince altı parça elde edersin.",
      "Kalan alan 72 × 24 cm. Parçaları çevir. 18 cm’lik kenarları yan yana getirince dört parça daha sığar.",
      "On parçanın alanı 10 × 432 = 4.320 cm². Levhanın tamamını kullandın. On birinci parça için alan kalmadı."
    ],
    "result": "Önce bir plan göstererek on parçanın mümkün olduğunu buldun. Sonra alan hesabıyla bundan daha fazlasının sığmayacağını gösterdin."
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
      "question": "72 cm boyunca 18 cm’lik kaç kısa kenar yan yana gelir?",
      "options": [
        "Üç",
        "Dört",
        "Beş"
      ],
      "answer": 1,
      "explanation": "Dört kısa kenar 4 × 18 = 72 cm eder. En tamamen doldu."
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
  }
};
