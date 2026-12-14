window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karbon-geri-odeme-suresi"] = {
  "slug": "karbon-geri-odeme-suresi",
  "predict": "Seçtiğin başlangıç salımını kaç yıllık tasarruf karşılar? Beşinci yıl bittiğinde iki evin toplam salımları arasında ne kadar fark kalır?",
  "transfer": {
    "prompt": "Bir aydınlatma sistemini yenilemek başlangıçta 90 kilogram ek karbon salımına yol açıyor. Yıllık tasarruf 15 kilogram. Salon beş yıl sonra kapanırsa bu sürede ne kadar fark kalır?",
    "answer": "Beş yılda 75 kilogram salımı önlersin. Başlangıçtaki ek salımın 15 kilogramı henüz karşılanmamıştır. Sistem aynı koşullarda bir yıl daha çalışırsa iki seçeneğin toplam salımı eşitlenir."
  },
  "title": "Bir İyileştirmenin Karbon Geri Ödeme Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Evi yalıtmak ilk gün ek salıma yol açıyor. Sonraki yıllarda daha az enerji gerekiyor. İki hesabın eşitlendiği yılı bul, ardından bir yıl daha izle.",
  "hook": "Bir okulun duvarlarını bu yaz yalıtmayı düşünüyorsun. Yeni malzemenin üretiminden kaynaklanan salım hemen hesaba giriyor. Kazanç ise her kış biraz daha birikiyor. Okul üç yıl sonra taşınırsa hangi seçeneğin toplamı daha düşük kalır?",
  "bigIdea": "Yalıtımın başlangıçta yol açtığı ek salımı her yıl önlenen salımla karşılaştır. Yıllık fark sabitse ilk miktarı bu farka bölerek toplamların eşitlendiği süreyi bulabilirsin. Eşitlikten sonra da iki ev salım üretmeye devam eder.",
  "story": [
    "Bir binanın geçmiş yıllarına dönüp farklı bir karar veremeyiz. Bu yüzden hesabı bugün açalım. İlk deftere binayı olduğu gibi bırakınca bundan sonra ortaya çıkacak salımları yaz. İkinci deftere yalıtım malzemesinin üretimini ve uygulanmasını da ekle. Daha ilk kış gelmeden iki defterin toplamı farklı.",
    "İlk kışın sonunda mevcut düzende 100, yalıtımlı evde 70 kg CO₂e işletme salımı yazdığını düşün. İki tutarı ayrı ayrı karşılaştırmak yerine her iki satırdaki ortak 70’i parmağınla kapat. Sol defterdeki fazladan 30, sağdakinin başlangıçta ne kadar geride olduğunu her yıl biraz azaltıyor.",
    "Şimdi açılıştaki okul sorusuna geri dön. Üç yıl boyunca toplam 90 kg CO₂e önlendi. Malzemeyle gelen ek yük 60 ise bu süre yeterli. Başta 120 yazdıysan bir yıl daha gerekecek. Binayı yeni bir grup kullanmaya devam ederse taşınma tarihini hesabın son günü seçmek hâlâ anlamlı mı?"
  ],
  "core": [
    {
      "heading": "Bugün hangi kalemi ekledin?",
      "body": "İki seçenekte de geçmişte aynı binayı inşa ettin. Geçmişin ortak salımları fark hesabından çıkar. Bugün satın alınan malzemenin ve yalıtım işinin salımı ise yalnız yenileme seçeneğine yazılır. Buradaki 60 ve 120 değerleri karşılaştırma için seçilmiş örnek sayılardır."
    },
    {
      "heading": "İki sütunda ortak rengi çıkar",
      "body": "Yalıtım sonrasında yıllık salım 100’den 70 kg CO₂e’ye iniyor. Her yıl koşullar aynı kaldığı için önlenen miktar sabit. Onu ilk ek yükle aynı birimde toplayabilmek için önce yıl sayısıyla çarparsın.",
      "formula": "Birikmiş tasarruf (kg CO₂e) = 30 (kg CO₂e/yıl) × süre (yıl)"
    },
    {
      "heading": "Sıfıra inen hangi sayı?",
      "body": "Geri ödeme anında sıfır olan büyüklük iki toplamın farkı. İkisi de o ana kadar salım üretmiş durumda. Yıllık tasarruf sıfırsa ya da yalıtımlı seçenek her yıl daha fazla salıma yol açıyorsa pozitif bir başlangıç yükü bu yolla dengelenemez.",
      "formula": "Geri ödeme süresi = başlangıçtaki ek salım / yıllık salım tasarrufu",
      "formulaNote": "Bu bölüm, yıllık tasarrufun sabit ve pozitif olduğu durumda geçerlidir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Kullanım süresini seç</a>. Atölyede başlangıçtaki 120 kg CO₂e’yi alt sıranın ilk pembe dilimi gösteriyor. Animasyondaki 60 kg CO₂e seçeneğini sınamak için iyileştirme toplamından her seferinde 60 çıkar. Sonra iki hesabın farkını bul.",
    "experiments": [
      {
        "id": "deney-ilk-gunun-ek-yuku",
        "title": "İlk gün hangi kalem var?",
        "predict": "Karşılaştırmanın ilk günü henüz bitmeden iki toplam neden farklı görünebilir?",
        "do": "Sürgüyü sıfır yıla getir. İki seçeneğin de işletme süresini ve başlangıç toplamlarını oku.",
        "observe": "Mevcut düzende 0, iyileştirmede 120 kg CO₂e var. Hiçbir yıllık salım henüz eklenmedi.",
        "explain": "Yalıtımı üretip uygulamak için ortaya çıkan ek salım ilk günden hesaba giriyor."
      },
      {
        "id": "deney-kesismedeki-iki-hesap",
        "title": "İki hesap ne zaman buluşur?",
        "predict": "İkinci yılın sonunda kalan farkı iki yılda daha kapatabilir misin?",
        "do": "Önce 2 yılı, sonra 4 yılı seç. İki şeritte her adımda ne kadar salım eklendiğini bul.",
        "observe": "İki yılda 200 ve 260, dört yılda 400 ve 400 kg CO₂e görüyorsun. İki toplam da büyürken aralarındaki 60 kg CO₂e fark kapanıyor.",
        "explain": "Mevcut ev iki yılda 200, yalıtımlı ev 140 kg CO₂e ekliyor. Toplamlar eşitlendiğinde her ikisi de salım üretmeyi sürdürüyor."
      },
      {
        "id": "deney-uzun-donemde-birikim",
        "title": "Eşitlikten dört yıl sonra",
        "predict": "Sekizinci yıl sonunda farkın büyüklüğü ilk günküyle aynı olursa hangi seçenek öne geçer?",
        "do": "0 ve 8 yıl sonuçlarını karşılaştır. İkisinde de yalıtımlı evden mevcut evin toplamını çıkar.",
        "observe": "Başta 120 − 0 = 120, sekiz yıl sonra 680 − 800 = −120 kg CO₂e buluyorsun.",
        "explain": "Dört yılda ilk yük dengeleniyor. Sonraki dört yılda aynı miktarda ek tasarruf biriktiği için farkın işareti değişiyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Kayıtları birlikte kaydır",
      "body": "Her iki hesabın başına da geçmişten kalan 500 kg CO₂e ekle. Toplamlar şimdi 900’de buluşur. Aralarındaki farkı değiştirmediğin için eşitlik yılı yine dördüncü yıldır."
    },
    {
      "title": "Aynı sonuç, iki değişiklik",
      "body": "Başlangıç salımını yarıya indirirsen dört yıllık süre iki yıla iner. Başlangıcı aynı tutup yıllık tasarrufu 30’dan 60 kg CO₂e’ye çıkarmak da aynı süreyi verir."
    },
    {
      "title": "Eşitlik takvime denk gelmeyebilir",
      "body": "Başlangıç 75 kg CO₂e ve sabit yıllık tasarruf 30 kg CO₂e ise eşitlik iki buçuk yıl sonra gelir. Buçuk yılı yorumlarken tasarrufun yıl içine eşit dağıldığını varsaydık."
    }
  ],
  "worked": {
    "title": "Kıştan kışa değişen kazanç",
    "prompt": "Başlangıç 90 kg CO₂e. İlk üç yılda sırasıyla 20, 25 ve 30 kg CO₂e salım önleniyor. Dördüncü yıl boyunca tasarruf eşit hızla 30 kg CO₂e daha artarsa toplamlar ne zaman eşitlenir?",
    "steps": [
      "İlk üç yılın tasarrufu 20 + 25 + 30 = 75 kg CO₂e.",
      "Karşılanması gereken miktar 90 − 75 = 15 kg CO₂e kaldı.",
      "Dördüncü yılda gerçekleşecek 30 kg CO₂e tasarrufun yarısı yeterli. Sabit hızla bu yarım yıl sürer."
    ],
    "result": "Eşitlik üç buçuk yıl sonra gerçekleşir. İlk yılı tek başına bütün yılları temsil ediyor saysaydın dört buçuk yıl bulurdun."
  },
  "misconceptions": [
    {
      "myth": "Geri ödeme anında şimdiye kadar salınan gazlar ortadan kalkar.",
      "truth": "İki seçeneğin birikimli salımları eşitlenir. Bu, geçmiş salımların atmosferden geri alındığını göstermez."
    },
    {
      "myth": "Yıllık tasarruf 30 kg CO₂e ise ertesi yılın toplamı 30 azalır.",
      "truth": "Yalıtımlı evin toplamına her yıl 70 kg CO₂e eklenir. Diğer seçenekteki artıştan yılda 30 kg CO₂e daha azdır."
    }
  ],
  "glossary": [
    {
      "term": "Gömülü salım",
      "definition": "Malzeme ve iyileştirmenin üretimi gibi başlangıç işlemlerinden doğan emisyon."
    },
    {
      "term": "İşletme salımı",
      "definition": "Hizmeti sürdürürken enerji kullanımı gibi süreçlerden doğan emisyon."
    },
    {
      "term": "Geri ödeme süresi",
      "definition": "Başlangıç ek etkisinin birikimli işletme tasarrufuyla dengelendiği süre."
    },
    {
      "term": "CO₂ eşdeğeri",
      "definition": "Sera gazlarının iklim etkilerini ortak birimde ifade etme yolu."
    },
    {
      "term": "İnceleme dönemi",
      "definition": "Karşılaştırmanın başladığı ve bittiği tarih aralığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Tek bir geri ödeme yılı vermeden önce, yapının hangi işlevi kaç yıl sürdüreceğini düşün. İki seçenekte ısıtılan alan veya iç ortam sıcaklığı farklı olsaydı hesap aynı hizmeti karşılaştırır mıydı? Karşılaştırmayı kurmak için hangi kayıtları isterdin?"
    ],
    "topics": [
      "Gömülü salım",
      "Geri ödeme süresi",
      "İnceleme dönemi"
    ]
  },
  "quiz": [
    {
      "question": "Yıllık salım 100’den 70 kg CO₂e’ye düşünce yılda ne kadar salım önlenir?",
      "options": [
        "30 kg CO₂e",
        "70 kg CO₂e",
        "170 kg CO₂e"
      ],
      "answer": 0,
      "explanation": "Aynı hizmetin iki seçenekteki salımlarını birbirinden çıkarırsın."
    },
    {
      "question": "İlk yük 60 kg CO₂e iken iki yılın sonunda yalıtımlı evin toplamı kaçtır?",
      "options": [
        "140 kg CO₂e",
        "60 kg CO₂e",
        "200 kg CO₂e"
      ],
      "answer": 2,
      "explanation": "İki yılın 140 kg CO₂e işletme salımını başlangıçtaki 60’a ekle."
    },
    {
      "question": "İlk yük pozitif ama yıllık tasarruf sıfır. Toplamlar ne zaman eşitlenir?",
      "options": [
        "İlk yılın sonunda",
        "Bu koşullarda eşitlenmez",
        "Tutarlar her yıl ikiye katlanınca"
      ],
      "answer": 1,
      "explanation": "Her yıl iki toplam aynı miktarda artarsa başlangıçtaki fark kapanmaz."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Yalıtımın duvar boyunca ısı aktarımını nasıl değiştirdiğini incele."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Farklı dönemlerde yapıların kullanımının ve geçirdiği onarımların izini sür."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yapı malzemelerinde gömülü salımlar",
      "url": "https://www.epa.gov/greenerproducts/cmore",
      "note": "Malzeme üretimindeki iklim etkisinin yaşam döngüsü ve ürün beyanlarıyla değerlendirilmesini açıklar."
    },
    {
      "title": "Passive House Institute · Isı köprüleri",
      "url": "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridge_definition",
      "note": "Düz yüzey hesabından sapan yerel ısı akışını tanımlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "120 kg CO₂e": {
      "at": 800,
      "question": "Dördüncü yılda hangi dört şerit sağdaki altın katmanın yerini tutuyor?",
      "description": "İki toplam da 400 kg CO₂e. Soldaki her pembe şerit 30 kg CO₂e gösteriyor. Dördü sağdaki 120 kg CO₂e’lik başlangıç katmanına eşit."
    },
    "60 kg CO₂e": {
      "at": 400,
      "question": "İkinci yılda iki sütunu aynı yüksekliğe getiren parçalar hangileri?",
      "description": "Soldaki iki pembe şerit 60 kg CO₂e, sağdaki altın katman yine 60 kg CO₂e. İki sütunda ortak yeşil katmanların toplamı ayrı ayrı 140 kg CO₂e."
    }
  }
};
