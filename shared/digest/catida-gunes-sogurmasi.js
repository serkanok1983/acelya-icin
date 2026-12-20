window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["catida-gunes-sogurmasi"] = {
  "slug": "catida-gunes-sogurmasi",
  "title": "Çatı Rengi ve Soğurulan Güneş Gücü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Açık renkli bir çatıya iki kat ışık düşerse ne olur? Önce ışınımı sabitle ve yansıyan payı artır. Ardından ışınımı da değiştir.",
  "hook": "Açık renkli bir çatıya iki kat ışık düşerse ne olur? İki çatının kaplamasını karşılaştırıyorsun. Birinde ölçümü sabah, diğerinde öğlen yaptın. Daha çok güç soğuranın yüzeyi hakkında karar vermeden önce hangi sayıyı eşitlemelisin?",
  "predict": "Açık çatıda kaç işaret yukarı dönecek? Çatıda kalan işaretlerin temsil ettiği güç ile koyu çatının soğurduğu güç arasında kaç watt fark olacak?",
  "transfer": {
    "prompt": "Çatı 400 W gücü yarım saat boyunca sabit soğuruyor. Bir saatin sonunda 400 Wh soğurduğunu söyleyebilir misin?",
    "answer": "İlk yarım saatin katkısı 400 × 0,5 = 200 Wh. İkinci yarım saatteki gücü bilmeden toplam enerjiyi belirleyemem."
  },
  "bigIdea": "Opak yüzeyde gelen güneş gücü yansıyan ve soğurulan iki parçaya ayrılır. Oranları karşılaştırırken yüzey alanı ve gelen ışınımı da hesaba kat.",
  "story": [
    "İki damdan birer metrekarelik bölüm seç. Bu bölümler aynı anda, aynı açıyla, eşit miktarda güneş ışığı alsın. Çatıların altına ışık sızmadığını da biliyorsun. Böylece tek bir soruya odaklanabilirsin. Güneşten gelen gücün ne kadarı yeniden gökyüzüne yöneliyor?",
    "Her bir çatıya 800 W ulaştığını düşün. Açık çatıdan 600 W geri dönüyorsa bir saniyede gelen 800 joule enerjinin 200 joule’ü yüzeyde soğuruldu. Koyu çatıdan yalnızca 200 W geri dönüyor. Aynı çıkarma işlemini onun için de yap. Bu kez neden daha büyük bir sayı buldun?",
    "Bir süre sonra iki çatının sıcaklığını ölçmek istediğinde yeni bir hesap başlar. Rüzgâr bir çatının üzerinden daha hızlı esiyor olabilir. Ötekinin altında kalın bir yalıtım tabakası bulunabilir. Bu ayrıntılar, soğurulan enerjinin ne kadarının yüzeyin sıcaklığını değiştirdiğini etkiler."
  ],
  "core": [
    {
      "heading": "Bir metrekareden tüm çatıya",
      "body": "Işınımı yüzeyin her metrekaresine düşen güç olarak veriyoruz. Örneğin metrekareye 800 W düşüyorsa aynı koşullardaki 3 m² yüzey 2.400 W alır. Çizimde her örnek 1 m² olduğundan iki sayının eşit çıkması birimlerin aynı olduğu anlamına gelmez.",
      "formula": "Gelen güç (W) = birim alana düşen güç (W/m²) × alan (m²)"
    },
    {
      "heading": "Dört işarete birden bak",
      "body": "Yansıtıcılık 0,25 ise gelen gücün dörtte biri yansır. Işık geçirmeyen yüzey kalan dörtte üçü soğurur. 0,75 için aynı iki payın yer değiştirdiğini görürsün. İki oranın toplamı bir olduğu için bu örnekte bir çatının yansıttığı gücü öteki soğurur.",
      "formula": "Soğurulan güç = gelen güç × (1 − yansıtıcılık)"
    },
    {
      "heading": "Turuncu nokta neyi anlatıyor?",
      "body": "Turuncu bir işaret, gelen gücün 100 W’lık bölümünün yüzeyde soğurulduğunu anlatır. Bu enerji daha sonra çevredeki havaya, çatı katmanlarına veya ısıl ışınımla gökyüzüne aktarılabilir. Noktaların sayısı bize kaç derecelik bir sıcaklık artışı olduğunu söylemez."
    },
    {
      "heading": "Birimi izleyerek denetle",
      "body": "Yüzeye gelen ışınımı metrekare başına watt cinsinden al. Alanla çarpınca watt bulursun. Bu anlık güçten gün boyunca alınan enerjiye geçmek için her güç düzeyinin ne kadar sürdüğünü de bilmen gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yansıtıcılığı geriye doğru bul</strong>",
        "İki metrekarelik opak bir yüzeye metrekare başına 600 W düşüyor. Tamamında 300 W soğurulduğunu ölçtün. Güneş yansıtıcılığı kaçtır?",
        "Yüzeye gelen güç 2 × 600 = 1.200 W.",
        "Işık arkaya geçemiyor. Yansıyan güç 1.200 − 300 = 900 W.",
        "Geri dönen gücü gelen güce böl. 900 / 1.200 = 0,75.",
        "Yüzey 0,75 yansıtıcılığa sahip. Önce alanı hesaba katmasaydın 300 W’ı 600 W/m² ile karşılaştırıp yanlış bir oran bulurdun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#cati-enerjisi\">Yansıyanı bütünden çıkar</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yansıyanı bütünden çıkar",
        "id": "deney-cati-enerjisi",
        "predict": "Daha çok yansıtan bir çatı daha çok güç soğurabilir mi?",
        "do": "Önce ışınımı sabitle ve yansıyan payı artır. Ardından ışınımı da değiştir.",
        "observe": "600 W/m² altında yansıma %30’dan %70’e çıkınca soğurulan güç 840 W’tan 360 W’a iner.",
        "explain": "Bu denge güneşten gelen kısa dalgalı ışınıma ait. Çatının sıcaklığını hesaplamak için çevreyle ısı alışverişini de bilmek gerekir."
      },
      {
        "id": "deney-gunessiz-andaki-durum",
        "title": "Güneş battığında",
        "predict": "Gelen güneş ışınımı sıfıra düştüğünde iki çatı da aynı sıcaklıkta mı olur?",
        "do": "Sürgüyü 0 W/m² değerine getir. Sıfırın yanında yazan birimi kontrol et.",
        "observe": "İki okumada da 0 W var. Bu anda iki çatının da güneşten soğurduğu güç sıfır.",
        "explain": "Bir yüzeyde gün içinde biriken enerji, yüzeyin gece ne kadar hızlı soğuduğu ve çevre sıcaklığı bu grafikten okunamıyor."
      },
      {
        "id": "deney-gelen-gucu-iki-paya-bol",
        "title": "Bir çatının eksiğini ötekinde ara",
        "predict": "500 W geldiğinde koyu çatıdan geri dönen güç, açık çatının soğurduğu güce eşit mi?",
        "do": "500 W/m² ayarını seç. Koyu çatının soğurduğu gücü 500 W’tan çıkar. Bulduğun sonucu öteki okumayla karşılaştır.",
        "observe": "Koyu yüzey 375 W soğurup 125 W yansıtıyor. Açık yüzeyin soğurduğu güç de 125 W.",
        "explain": "Yansıtıcılıkların toplamını özellikle bir seçtik. 0,25 ve 0,60 seçseydik bu eşitliği elde edemezdik."
      },
      {
        "id": "deney-ogle-isiniminda-sogurma",
        "title": "Fark mı büyüdü, oran mı?",
        "predict": "Gelen ışınım iki katına çıkınca iki çatının soğurduğu güçler arasındaki fark ve oran nasıl değişir?",
        "do": "500 ve 1.000 W/m² ayarlarını karşılaştır. Her birinde önce iki sayıyı çıkar, sonra büyüğü küçüğe böl.",
        "observe": "İlkinde 375 ve 125 W ile fark 250 W. İkincisinde 750 ve 250 W ile fark 500 W. İki bölüm de 3 ediyor.",
        "explain": "Çatılar aynı çarpanla daha çok ışık alıyor. Soğurulan güçler de bu çarpanla büyüdüğü için oranları sabit kalıyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Gözün bütün ışığı görmez",
      "body": "Yüzeylerin güneş ışığını yansıtma özellikleri görünür bölgenin ötesinde de değişir. Fotoğrafta benzer görünen iki malzemenin güneş yansıtıcılıkları farklı olabilir."
    },
    {
      "title": "Şeffaf bir çatı düşün",
      "body": "Bir cam panelin altına ışık geçiyorsa yansımayan payı bütünüyle soğurulmuş sayamazsın. Bu kez gelen güçten yansıyanı da, geçen ışığın gücünü de çıkarman gerekir."
    },
    {
      "title": "Bir saniyeyi bir saate uzat",
      "body": "İki çatı arasındaki 400 W’lık fark bir saat boyunca aynen sürseydi enerji farkı 400 Wh, yani 0,4 kWh olurdu. Bu hesabı tüm güne yaymak için ışınımın gün içinde nasıl değiştiğini bilmelisin."
    }
  ],
  "worked": {
    "title": "Farklı iki saat",
    "prompt": "İki metrekarelik bir çatıya sabah 300 W/m² düşüyor ve %20 yansıyor. Öğlen 800 W/m² düşüp %60 yansırsa hangisinde soğurulan güç fazla?",
    "steps": [
      "Sabah toplam 600 W gelir. %80’i 480 W eder.",
      "Öğlen toplam 1.600 W gelir. Bunun %40’ı kalır.",
      "Öğlen soğurulan 640 W ile sabahki 480 W’ı karşılaştır."
    ],
    "result": "Öğlen 160 W daha çok soğuruldu. Gelen gücün artması oran düşüşünü aştı."
  },
  "misconceptions": [
    {
      "myth": "Açık renkli her çatı güneş ışığının %75’ini yansıtır.",
      "truth": "Bu oran örnekteki malzemeye aittir. Başka bir kaplamanın güneş yansıtıcılığını ayrıca ölçmen gerekir."
    },
    {
      "myth": "400 W daha az soğurma, odada 400 W daha az soğutma ihtiyacı demektir.",
      "truth": "Çatı ile oda arasındaki katmanlarda ısı aktarımını ve çevreye giden enerjiyi ayrıca hesaplamak gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Güneş yansıtıcılığı",
      "definition": "Gelen güneş enerjisinin yüzeyden geri yansıyan payı."
    },
    {
      "term": "Soğurma oranı",
      "definition": "Gelen enerjinin malzemede kalan kesri."
    },
    {
      "term": "Opak yüzey",
      "definition": "İncelenen güneş ışınımını arka tarafa geçirmeyen yüzey."
    },
    {
      "term": "Isıl yayma",
      "definition": "Yüzeyin sıcaklığına bağlı kızılötesi enerji yayması."
    },
    {
      "term": "Enerji dengesi",
      "definition": "Giren, çıkan ve biriken enerji terimlerinin birlikte hesabı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "İki kaplamayı aynı saatlerde ölçtüğünü düşün. Yüzey sıcaklıklarındaki farkı yalnız yansıtıcılığa bağlamadan önce alanı, yönü, alt tabakayı ve rüzgâr koşullarını nasıl karşılaştırırsın? Ölçüm çizelgende her biri için bir sütun aç."
    ],
    "topics": [
      "Güneş yansıtıcılığı",
      "Opak yüzey",
      "Enerji dengesi"
    ]
  },
  "quiz": [
    {
      "question": "Toplam 900 W gücün 270 W’ı yansıyor. Ne kadarı soğurulur?",
      "options": [
        "270 W",
        "630 W",
        "1.170 W"
      ],
      "answer": 1,
      "explanation": "Opak yüzeyde yansıyan 270 wattı 900 wattan çıkarırsın."
    },
    {
      "question": "3 m² yüzeye metrekare başına 500 W düşüyor. Toplam güç nedir?",
      "options": [
        "1.500 W",
        "500 W",
        "167 W"
      ],
      "answer": 0,
      "explanation": "Aynı ışınımı alan üç metrekareye toplam 3 × 500 W düşer."
    },
    {
      "question": "Soğurulan gücü biliyorsun. Hangisini belirlemek için hâlâ bilgi eksik?",
      "options": [
        "Bir saniyede soğurulan enerji",
        "Güç sabitse bir saatte soğurulan enerji",
        "Yüzeyin sıcaklığı"
      ],
      "answer": 2,
      "explanation": "Çevreye aktarılan ısı ve malzeme özellikleri de sıcaklığı etkiler."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Soğurulan enerjinin yüzeyden havaya ve çatı katmanlarına nasıl geçtiğini incele."
    },
    {
      "href": "renk-teorisi.html",
      "title": "Renk",
      "why": "Bir yüzeyin gözümüze hangi ışığı geri gönderdiğiyle gördüğümüz renk arasında bağ kur."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Serin çatılar rehberi",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_cool_roofs.pdf",
      "note": "Bir yüzeyde güneş yansıtıcılığı ve ısıl yaymanın etkilerini açıklar."
    },
    {
      "title": "Sandia PVPMC · Panel düzlemindeki ışınım",
      "url": "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/",
      "note": "Doğrudan, yayılı ve yerden yansıyan ışınım bileşenlerini ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "800 W": {
      "at": 450,
      "question": "İlk dört işaretten hangileri açık çatıda kaldı? Aynı paylaşım bir kez daha tekrarlanırsa sonuç ne olur?",
      "description": "İki çatıda da ilk dört işaret yüzeye ulaştı. Açık çatıda bir, koyu çatıda üç turuncu nokta var. Kalan dört sarı işaret henüz yolda."
    },
    "400 W": {
      "at": 770,
      "question": "Açık çatının geri yolladığı gücün aynısını öteki çatıda hangi işaretler gösteriyor?",
      "description": "Açık çatıda üç mavi ok 300 W yansımayı gösteriyor. Koyu çatıdaki üç turuncu nokta da 300 W soğurmayı gösteriyor."
    }
  },
  "reading": {
    "question": "Açık renkli bir çatıya iki kat ışık düşerse ne olur?",
    "intro": "İki çatının kaplamasını karşılaştırıyorsun. Birinde ölçümü sabah, diğerinde öğlen yaptın. Daha çok güç soğuranın yüzeyi hakkında karar vermeden önce hangi sayıyı eşitlemelisin?",
    "lens": "Çatının alanına bak. Her metrekareye gelen güç artarken iki renkteki payların toplamını izle.",
    "practice": "Çatının güç hesabını kapat",
    "takeaway": "Opak yüzeyde gelen güneş gücü yansıyan ve soğurulan iki parçaya ayrılır. Oranları karşılaştırırken yüzey alanı ve gelen ışınımı da hesaba kat."
  }
};
