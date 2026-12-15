window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yapi-fizigi"] = {
  "predict": "Yarık seçtiğin genişliğe ulaştığında açıklıktan ve kapalı bölümden geçen ses güçlerini karşılaştır. Gelen gücün yüzde kaçı karşıya geçer?",
  "transfer": {
    "prompt": "30 dB azaltım sağlayan bir bölmenin %0,25’i tam geçirgen bir açıklık. Yarığın yarısını aynı duvar malzemesiyle kapatırsan karşıya geçen toplam ses gücü de yarıya iner mi?",
    "answer": "Başta 0,9975 × 0,001 + 0,0025 = 0,0034975 oranında güç geçer. Sonra 0,99875 × 0,001 + 0,00125 = 0,00224875 kalır. İlk değerin yaklaşık %64,3’ü geçmeye devam eder. Açıklık yarıya inse de kapalı kısmın katkısı sürer."
  },
  "slug": "yapi-fizigi",
  "title": "Bir Binada Isı, Işık, Ses",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 23,
  "tagline": "Kapının altındaki küçücük yarıktan ne kadar ses geçer? Camı büyütüp ısı kaybını ölç, lambayı uzaklaştırıp sayfaya düşen ışığı karşılaştır.",
  "moments": {
    "%1": {
      "at": 400,
      "question": "Yarık duvarın çok azını kapladığı hâlde neden kapalı bölümden daha çok ses geçiriyor?",
      "description": "Yarık alanı %0,4. Kapalı duvarın ilettiği pay yaklaşık %0,1."
    },
    "%0,25": {
      "at": 400,
      "question": "Alanları bu kadar farklı iki bölümün ilettiği enerji nasıl neredeyse eşit oldu?",
      "description": "Yarık ve kapalı bölüm ayrı ayrı toplam enerjinin yaklaşık %0,1’ini geçiriyor."
    }
  },
  "hook": "Müzik odasının kapısı kapanınca bile koridorda prova duyuluyor. Kapının altında, bölme alanının yalnızca binde biri kadar bir yarık var. Duvardan mı daha çok ses geçer, bu dar yarıktan mı? Bir metrekareye gelen ses gücünden ne kadarının öbür tarafa ulaştığını bulman gerekiyor.",
  "bigIdea": "Önce bir metrekarenin ne kadar ilettiğini bul. Sonra bu değeri kaç metrekarenin o yolla enerji ilettiğiyle çarp. <strong>İki katkı eşitlendiğinde alanların eşit olması gerekmez.</strong>",
  "story": [
    "Pencereli bir duvarda iki hesap yapabilirsin. Önce camın bir metrekaresinden, ardından dolu duvarın bir metrekaresinden geçen ısıyı bul. Daha küçük yüzeyden daha çok ısı geçmesi mümkündür. Şimdi aynı düşünceyi odanın kapısına taşı. Ses için de iki ayrı yol var. Dar yarık karşısına gelen sesin neredeyse tümünü, büyük yüzey ise küçük bir kesrini geçirebilir.",
    "Sıra ışığa geldiğinde başka bir soru sorarsın. Aynı masa lambasını iki kat yükseğe kaldırırsan kitap sayfasına ne kadar ışık düşer? Burada ışığın hangi alana yayıldığını ve sayfaya hangi açıyla geldiğini düşünmek gerekir. Bir odada ısıyı, ışığı ve sesi incelerken ilk iş, ölçtüğün büyüklükle o büyüklüğün dağıldığı alanı eşleştirmektir."
  ],
  "core": [
    {
      "heading": "Kapının altından ne kadarı geçer?",
      "body": "Her metrekareye aynı ses gücü gelsin. 30 desibel (dB) azaltım sağlayan duvar bunun binde birini iletir. 1.000 eş parçadan biri açıksa o aralıktan 1 birim, kalan 999 parçadan 999 × 0,001 = 0,999 birim geçer. Dar aralık toplamın yarısından biraz fazlasını taşır.",
      "more": "Gelen gücün payı ile geçen gücün payı",
      "further": "Yarığın alan payına f diyelim. Bu kez f = 0,01 olsun. Gelen gücün 0,99 × 0,001 + 0,01 = 0,01099 kadarı karşıya geçer. Bunun 0,01’i yarıktan gelir. Dolayısıyla karşıya geçen gücün yaklaşık %91’ini yarık taşır. 40 dB azaltımlı bir duvarda kapalı bölümün birim alan başına katkısı onda bire iner.",
      "formula": "τ<sub>toplam</sub> = (1 − f) τ<sub>duvar</sub> + f<br>R<sub>toplam</sub> = −10 log₁₀(τ<sub>toplam</sub>)",
      "formulaNote": "τ, geçen gücün gelen güce oranıdır. Önce bu oranları alan paylarıyla çarpıp topla, sonra desibele çevir.",
      "advancedFormula": true
    },
    {
      "heading": "Bir metrekaresini camla değiştir",
      "body": "Isıl geçirgenlik U, birim sıcaklık farkında bir metrekareden kaç watt geçtiğini söyler. Sıcaklık farkı 20 dereceyken U değeri 0,35 W/(m²·K) olan duvardan metrekare başına 7 W geçer. U değeri dört kat büyük bir pencere aynı yerde 28 W geçirir.",
      "formula": "Güç = alan × U × sıcaklık farkı",
      "formulaNote": "Her yüzeyin gücünü ayrı bulup topla. Eklediğin her metrekare pencere, duvar alanını bir metrekare azaltır."
    },
    {
      "heading": "Kitabı lambadan uzaklaştır",
      "body": "Bir nokta kaynağın aynı açıyla yaydığı ışık, iki kat uzakta dört kat alana dağılır. Dik tuttuğun sayfanın birim alanına düşen ışık dörtte bire iner. Sayfayı eğdiğinde ışığa dönük alan da küçülür.",
      "more": "Uzaklık ve açıyı birlikte hesaba kat",
      "further": "Kaynağın ışık şiddeti I, uzaklık d olsun. Kaynak doğrultusuyla yüzeye dik doğru arasındaki açı θ ise 60°’de aydınlık dik geliştekinin yarısı olur. Modelde başka kaynak veya yansıma yoktur.",
      "formula": "E = I cos θ / d²",
      "formulaNote": "I kandela, d metre cinsindense aydınlık düzeyi E lüks (lx) cinsindendir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#iki-aciklik-atolyesi'>İki eşit açıklığı sırayla kapatınca hangi adım daha çok desibel kazandırır?</a> Tahminini kaydet, ardından iki müzik odası arasındaki bölmenin üç durumunu incele.",
    "experiments": [
      {
        "title": "Açıklığın alanı",
        "predict": "Aynı cephede daha fazla pencere varsa öğretim modelinde kayıp artar mı?",
        "do": "Duvarın U değerini 0,35 W/(m²·K) olarak bırak. Pencere alanını önce 0 m², sonra 5 m² yap. Her iki durumda pencere ve duvarın güçlerini ayrı oku. Toplam cephe alanı aynı kalırken hangi pay değişti?",
        "observe": "Toplam ısı kaybı 140 W'tan 245 W'a çıkar. Pencerenin payı 140 W.",
        "explain": "Pencere yeni alan eklemiyor. Birim alan başına daha çok kaybeden yol, eski alanın bir kısmını alıyor."
      },
      {
        "title": "Ters kare",
        "predict": "Uzaklık iki katına çıktığında aydınlık yarıya mı iner?",
        "do": "Yüzey dikine göre açı 0° iken kaynağa uzaklığı 2 metreden 4 metreye çıkar. Okuduğun iki değerin oranını bul.",
        "observe": "İki metrede 150 lx, dört metrede 37,5 lx okunur. İkinci değer ilkinin dörtte biridir.",
        "explain": "Noktasal kaynağın ışığı uzaklığın karesiyle artan alana yayılır."
      },
      {
        "title": "Küçük akustik açıklık",
        "predict": "Animasyonda 30 dB’lik duvarda alanın binde biri kadar yarık açtığında iki yoldan neredeyse eşit güç geçmişti. Duvar 40 dB olduğunda hangi yol baskın hâle gelir?",
        "do": "Açıklığın alan payını önce sıfırla, sonra %0,10’a getir. Toplam azaltım ile açıklıktan geçen gücün payını ayrı ayrı oku.",
        "observe": "Birleşik azaltım 40 dB’den yaklaşık 29,59 dB’ye iner. Karşıya geçen gücün yaklaşık %90,92’si açıklıktan gelir.",
        "explain": "Duvarın katkısı 0,999 × 0,0001 = 0,0000999. Açıklığın katkısı 0,001. Toplam gelen gücün %0,10999’u karşıya geçiyor. Açıklıktan gelen payı bulmak için 0,001’i 0,0010999’a bölmen gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Eğimle azalma",
      "body": "Yüzey normaliyle ışık doğrultusu 60° yaptığında, aynı uzaklıkta aydınlık dik gelişin yarısıdır."
    },
    {
      "title": "U ile alan birlikte",
      "body": "Düşük U değerli büyük bir yüzey, yüksek U değerli küçük bir yüzeyden daha fazla ısı kaybedebilir."
    },
    {
      "title": "Daha az yankı ve daha az geçiş",
      "body": "Bir odanın içinde sesi soğurmakla sesi öteki odaya geçirmemek farklı tasarım hedefleridir."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı açıklık, iki farklı duvar",
      "example": "Her iki bölmede de yarık alanın %0,1’ini kaplıyor. Açıklık tam geçirgen. İlk duvar gelen gücün binde birini, ikincisi on binde birini geçiriyor.",
      "prompt": "İkinci bölmede yarığın payının artması, oradan daha fazla ses gücü geçmesi anlamına gelir mi?",
      "model": "Aynı alan ve aynı gelen güç için açıklıktan geçen miktar değişmedi. Kapalı bölümün katkısı onda bire indi. Bu yüzden yarık, geçen gücün önce yaklaşık yarısını, sonra yaklaşık onda dokuzunu taşıyor."
    }
  ],
  "worked": {
    "title": "Pencerenin ve duvarın katkısı",
    "prompt": "İçerisi dışarıdan 20 K daha sıcak. 20 m² cephenin 5 m²’si pencere. Isıl geçirgenlik pencere için 1,40, duvar için 0,35 W/(m²·K). Her iki yüzeyin ısı kaybını hesapla. Cephenin dörtte birini kaplayan pencere toplam kaybın ne kadarına yol açıyor?",
    "steps": [
      "Pencerenin kapladığı alanı çıkar. Dolu duvar 20 − 5 = 15 m².",
      "Duvarın ısı kaybı 15 × 0,35 × 20 = 105 W. Camınki 5 × 1,40 × 20 = 140 W.",
      "Kayıpları topla. Pencerenin payını bulmak için 140’ı toplam kayıp olan 245’e böl."
    ],
    "result": "Pencere alanın %25’ini kaplıyor ve kaybın yaklaşık %57’sinden sorumlu. Camın her metrekaresi duvarın dört metrekaresi kadar ısı geçiriyor."
  },
  "misconceptions": [
    {
      "myth": "Yüksek lux değeri her zaman yüksek görsel konfor getirir.",
      "truth": "Kamaşma, kontrast ve dağılım da görsel konforu etkiler."
    },
    {
      "myth": "Eşit alanlı iki bölümün ses azaltımlarını toplayıp ikiye bölebilirim.",
      "truth": "Desibel logaritmik bir ölçü. Her bölümün güç iletim oranını bul, oranların ortalamasını desibele çevir."
    }
  ],
  "glossary": [
    {
      "term": "U değeri",
      "definition": "Birim alan ve sıcaklık farkı başına ısıl geçirgenlik."
    },
    {
      "term": "Isı köprüsü",
      "definition": "Geometrinin veya malzemenin yerel ısı akısını artırdığı bölge."
    },
    {
      "term": "Aydınlık düzeyi",
      "definition": "Birim yüzey alanına gelen ışık akısı."
    },
    {
      "term": "Lux",
      "definition": "Aydınlık düzeyi birimi, lümen/metrekare."
    },
    {
      "term": "Ses azaltımı",
      "definition": "Gelen ve geçen ses güçlerinin oranını dB ile ifade eden büyüklük."
    }
  ],
  "bridge": {
    "body": [
      "Bina Fiziği dersinde bu hesaplar güneş kazancı, günışığı dağılımı ve frekansa göre ses geçişiyle genişletilir. Ölçüm, kullanım biçimi ve malzeme ayrıntıları hesaba girer."
    ],
    "topics": [
      "Isıl konfor",
      "Günışığı",
      "Mimari akustik"
    ]
  },
  "quiz": [
    {
      "question": "Bu cephede 1 m² duvarın yerine 1 m² pencere açarsan toplam ısı kaybı nasıl değişir?",
      "options": [
        "28 W artar.",
        "21 W artar.",
        "7 W azalır."
      ],
      "answer": 1,
      "explanation": "Yeni pencerenin 28 W katkısından kaldırılan duvarın 7 W katkısını çıkar."
    },
    {
      "question": "Dik duran sayfada 120 lx ölçtün. Noktasal lambayı aynı doğrultuda iki kat uzağa götürürsen ne ölçersin?",
      "options": [
        "60 lx",
        "480 lx",
        "30 lx"
      ],
      "answer": 2,
      "explanation": "Aynı ışık dört kat alana yayılır. 120’yi dörde böl."
    },
    {
      "question": "Açıklık aynı kaldı. Kapalı bölümün ses azaltımı 30 dB’den 40 dB’ye çıktı. Gelen güç aynıysa yarıktan geçen gücün toplam geçen güç içindeki payı ne olur?",
      "options": [
        "Artar.",
        "Azalır.",
        "Sabit kalır."
      ],
      "answer": 0,
      "explanation": "Yarıktan aynı miktarda ses gücü geçiyor. Duvarın katkısı azalınca yarıktan geçen miktarın toplam içindeki payı büyür."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isı Transferi: İletim, Taşınım, Işınım",
      "why": "Cephe kaybında kullanılan ısıl dirençlerin nereden geldiğini öğrenin."
    },
    {
      "href": "kent-planlama.html",
      "title": "Kent Planlama ve Mekân Analizi",
      "why": "Bir binanın çevresindeki ulaşım ağını da modele katın."
    }
  ],
  "sources": [
    {
      "title": "EIA · Commercial Building Shell",
      "url": "https://www.eia.gov/analysis/studies/buildings/buildingshell/pdf/buildingshell.pdf",
      "note": "Alan ağırlıklı ısıl geçirgenlik."
    },
    {
      "title": "CIE · Fotometrik uzaklık yasası",
      "url": "https://cie.co.at/eilvterm/17-25-104",
      "note": "Uzaklık ve yüzey açısı."
    },
    {
      "title": "OpenStax · Ses şiddeti ve desibel",
      "url": "https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level",
      "note": "Logaritmik güç ve şiddet ölçeği."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İncecik bir kapı aralığı koca bir duvardan daha çok ses geçirebilir mi?",
    "intro": "Prova odasının kapısı kapalı ama müziği koridordan duyuyorsun. Duvar, üzerine gelen ses gücünün binde birini geçiriyor. Bu modelde kapı aralığı kendisine gelen gücün tamamını geçiriyor. İki yolun alanlarını da bilmen gerekiyor.",
    "lens": "Açıklık büyürken iki şeridi karşılaştır. Hangi anda yarığın payı duvarın payını geçiyor? Çizimde yarık daha kolay görülsün diye büyütüldü.",
    "practice": "Aynı soruyu şimdi pencere için çöz",
    "takeaway": "Küçük bir açıklıktan büyük bir duvara göre daha çok ses geçebilir. Her yoldan geçen gücü bulmak için alanla o yolun birim alan başına katkısını birlikte düşün. Aynı yöntem pencereyle duvarın ısı kaybını karşılaştırırken de işe yarar."
  }
};
