window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuku-artirip-azaltirken-histerezis"] = {
  predict: "Yük 50 birimken artış ve azalış okumaları arasında ne kadar fark olacak?",
  transfer: {
    prompt: "Bir ölçümde yükü artırırken gösterge 18 mm, aynı yüke geri dönerken 22 mm okudun. Tabloya yalnızca 20 mm yazarsan hangi bilgiyi kaybedersin?",
    answer: "Ortalama, iki okuma arasındaki 4 mm farkı gizler. Her iki yönde de 20 mm okuyan bir düzenek aynı ortalamayı verirdi. Yükü hangi yönde değiştirdiğini her okumayla birlikte kaydetmek bu iki durumu ayırır.",
  },
  "slug": "yuku-artirip-azaltirken-histerezis",
  "title": "Yükü Artırıp Azaltırken Histerezis",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir yaya asılı yük aynıyken önceki hareket yönü göstergenin okumasını değiştirebilir mi?",
  "hook": "Bir yaya asılı yük aynıyken önceki hareket yönü göstergenin okumasını değiştirebilir mi?",
  "bigIdea": "Aynı yük için artan ve azalan kollardaki okumaların ayrımı, gösterge yanıtının izlenen yola bağımlılığını ölçer.",
  "story": [
    "Bir yaylı göstergenin yükünü önce sıfırdan yüz newtona çıkarıyor, ardından yavaşça geri indiriyorsun. Aynı yükte iki okuma alıyorsun. Öğretim eğrilerinde okuma farkı uçlarda kapanıyor, arada açılıyor. Sürgü gerçek yükü seçiyor.",
    "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir."
  ],
  "core": [
    {
      "heading": "Histerezis",
      "body": "F yükündeki iki kol arası farkı bu örnekte F(100 − F)/1000 olarak tanımladık. Artan yükte gösterge F'den farkın yarısı kadar aşağıda, azalan yükte aynı miktar yukarıdadır. Dikey ayrımı aynı F için oku."
    },
    {
      "heading": "Yükleme kolu",
      "body": "50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir. Yarı ayrım 1,25 N olur. Artan kolda 48,75 ve azalan kolda 51,25 N okunur. Bu iki sayının farkı hesapladığın ayrımı verir. F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır."
    },
    {
      "heading": "Boşaltma kolu",
      "body": "İkinci kol ölçülmeden aynı yükte yönün etkisini karşılaştıracak veri yoktur. İki kol örnek modelde gerçek yük çevresinde simetriktir. Bu denklem örnek göstergenin biçimini tanımlar."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir yaya asılı yük aynıyken önceki hareket yönü göstergenin okumasını değiştirebilir mi?",
    "experiments": [
      {
        "title": "Alt uçta buluşma",
        "predict": "“Uygulanan yük” için 0 N seçildiğinde aynı yükte gösterge farkı için hangi değeri beklersin?",
        "do": "“Uygulanan yük” sürgüsünü ilk konuma (0 N) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Yüke yaklaşım sırasıyla okunduğunda gösterilen yük (n) için tabloda şu değerler görülür: Artan yük → 0 N, Azalan yük → 0 N. Hesabın sonucu 0 N.",
        "explain": "F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır. 50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir. Yarı ayrım 1,25 N olur. Artan kolda 48,75 ve azalan kolda 51,25 N okunur. Bu iki sayının farkı hesapladığın ayrımı verir."
      },
      {
        "title": "Ortadaki en büyük ayrım",
        "predict": "Uygulanan yük 0 N yerine 50 N olduğunda aynı yükte gösterge farkı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 N) oku. Ardından 50 N seçerek aynı göstergeyi karşılaştır.",
        "observe": "Aynı yükte gösterge farkı ilk ayarda 0 N, 50 N seçildiğinde 2,5 N. İki durumda da hesap kuralı aynı.",
        "explain": "F yükündeki iki kol arası farkı bu örnekte F(100 − F)/1000 olarak tanımladık. Artan yükte gösterge F'den farkın yarısı kadar aşağıda, azalan yükte aynı miktar yukarıdadır. Dikey ayrımı aynı F için oku."
      },
      {
        "title": "Üst uçta kapanma",
        "predict": "“Uygulanan yük” için 100 N seçildiğinde elde edeceğin aynı yükte gösterge farkı hangi varsayıma bağlı kalır?",
        "do": "“Uygulanan yük” sürgüsünde 100 N seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 N ayarında aynı yükte gösterge farkı 0 N olarak okunur. Başlangıç ayarındaki gösterge 2,5 N idi.",
        "explain": "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Histerezis ve başlangıç değeri",
      "body": "“Uygulanan yük” için 0 N seçildiğinde aynı yükte gösterge farkı 0 N. F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır."
    },
    {
      "title": "Yükleme kolu ve karşılaştırma",
      "body": "50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir. Yarı ayrım 1,25 N olur. Artan kolda 48,75 ve azalan kolda 51,25 N okunur. Bu iki sayının farkı hesapladığın ayrımı verir."
    },
    {
      "title": "Boşaltma kolu ve yorum sınırı",
      "body": "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir."
    }
  ],
  "worked": {
    "title": "Yükü Artırıp Azaltırken Histerezis · hesabı kur",
    "prompt": "Ortadaki en büyük ayrım. Bir yaya asılı yük aynıyken önceki hareket yönü göstergenin okumasını değiştirebilir mi?",
    "steps": [
      "50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir.",
      "Yarı ayrım 1,25 N olur.",
      "Artan kolda 48,75 ve azalan kolda 51,25 N okunur.",
      "Bu iki sayının farkı hesapladığın ayrımı verir."
    ],
    "result": "Aynı yük için artan ve azalan kollardaki okumaların ayrımı, gösterge yanıtının izlenen yola bağımlılığını ölçer."
  },
  "misconceptions": [
    {
      "myth": "Aynı yük tek bir gösterge değerini zorunlu kılar.",
      "truth": "F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır. İkinci kol ölçülmeden aynı yükte yönün etkisini karşılaştıracak veri yoktur."
    },
    {
      "myth": "Bir göstergenin her yükteki farkı tepe yükündeki farkına eşittir.",
      "truth": "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir."
    }
  ],
  "glossary": [
    {
      "term": "Histerezis",
      "definition": "Bir sistemin aynı girdiye verdiği yanıtın o girdiye hangi yoldan gelindiğine bağlı olması."
    },
    {
      "term": "Yükleme kolu",
      "definition": "Girdinin artış yönünde izlendiği ölçüm dizisi."
    },
    {
      "term": "Boşaltma kolu",
      "definition": "Önce yükseltilmiş girdinin geri azaltılması sırasında izlenen ölçüm dizisi."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Başka bir deneyde yükleme kolunu farklı iki hızda kaydet ve aynı bekleme süresinden sonraki okumaları da karşılaştır. Hızla azalan fark, zamana bağlı gecikme hakkında ipucu verir. Tek bir döngü, histerezis ile bütün dinamik etkileri birbirinden ayırmaz."
    ],
    "topics": [
      "Histerezis",
      "Yükleme kolu",
      "Boşaltma kolu"
    ]
  },
  "quiz": [
    {
      "question": "Bu modelde iki kolun en fazla ayrıldığı yük hangisidir?",
      "options": [
        "50 N",
        "0 N",
        "100 N"
      ],
      "answer": 0,
      "explanation": "F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır."
    },
    {
      "question": "Tek bir yükleme kolunu kaydetmek hangi bilgiyi eksik bırakır?",
      "options": [
        "Başlangıçta eklenen yükün adını",
        "Aynı yüke geri dönüşte göstergenin nereye geldiğini",
        "Yüklerin birimini"
      ],
      "answer": 1,
      "explanation": "İkinci kol ölçülmeden aynı yükte yönün etkisini karşılaştıracak veri yoktur."
    },
    {
      "question": "50 N yükte okumaların aritmetik ortalaması nedir?",
      "options": [
        "48,75 N",
        "2,5 N",
        "50 N"
      ],
      "answer": 2,
      "explanation": "İki kol örnek modelde gerçek yük çevresinde simetriktir."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Histerezis ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Yükleme kolu yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
