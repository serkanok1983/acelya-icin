window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuku-artirip-azaltirken-histerezis"] = {
  "predict": "Yük 50 birimken artış ve azalış okumaları arasında ne kadar fark olacak?",
  "transfer": {
    "prompt": "Yalnız yükü artırırken ölçüm alırsan iki kolun açıklığını bulabilir misin?",
    "answer": "Boşaltma sırasında aynı yüklere karşılık gelen okumalar eksik kalır. İki yönü karşılaştırmak için yükü geri azaltarak da ölçmeliyim."
  },
  "slug": "yuku-artirip-azaltirken-histerezis",
  "title": "Yükü Artırıp Azaltırken Histerezis",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Terazi elli birime gelirken nereden geldiğini hatırlar mı? Yükü 50’ye ayarla. İki okumaya da 2 ekle. Ardından yükü 100’e çıkar.",
  "hook": "Terazi elli birime gelirken nereden geldiğini hatırlar mı? Önce boş bir kefeyi doldurarak yükü elliye çıkar. Sonra tam dolu kefeden ağırlık alarak elliye dön. Aynı yükte farklı sayılar okuduğunda hangi bilgiyi defterine eklemelisin?",
  "bigIdea": "Histerezis, aynı giriş değerinde okumanın izlenen yola bağlı olmasıdır. Etkisini ölçmek için aynı yükteki artış ve azalış okumalarını karşılaştırırsın.",
  "story": [
    "Bir yaylı göstergenin yükünü önce sıfırdan yüz newtona çıkarıyor, ardından yavaşça geri indiriyorsun. Aynı yükte iki okuma alıyorsun. Öğretim eğrilerinde okuma farkı uçlarda kapanıyor, arada açılıyor. Sürgü gerçek yükü seçiyor.",
    "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir.",
    "Bir göstergenin iğnesi tam istediğim çizgiyi azıcık geçti. Vidayı geri çevirerek işarete döndüm. Yanımdaki usta daha geriye gidip işarete ilk yönden yaklaşmamı istedi. İki denemede de aynı sayıyı okudum. Fakat ayarın yapıldığı yönü yazmadıkça deneyin nasıl tekrar edileceği eksik kalıyordu."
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
    },
    {
      "heading": "İki kol, iki sapma",
      "body": "Her noktada okumadan uygulanan yükü çıkar. Artan yükteki sapmayı yeşil, azalandakini sarı çizgiyle izle. İkisi de aynı yükü çıkardığı için sapmaların arasındaki düşey uzaklık, okumaların arasındaki farkın büyüklüğüne eşittir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yükü Artırıp Azaltırken Histerezis · hesabı kur</strong>",
        "Ortadaki en büyük ayrım. Bir yaya asılı yük aynıyken önceki hareket yönü göstergenin okumasını değiştirebilir mi?",
        "50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir.",
        "Yarı ayrım 1,25 N olur.",
        "Artan kolda 48,75 ve azalan kolda 51,25 N okunur.",
        "Bu iki sayının farkı hesapladığın ayrımı verir.",
        "Aynı yük için artan ve azalan kollardaki okumaların ayrımı, gösterge yanıtının izlenen yola bağımlılığını ölçer."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-kol\">Yük aynıyken izleri ayır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yük aynıyken izleri ayır",
        "id": "deney-iki-kol",
        "predict": "İki okumaya aynı düzeltmeyi eklemek yükleme ile boşaltma arasındaki farkı giderebilir mi?",
        "do": "Yükü 50’ye ayarla. İki okumaya da 2 ekle. Ardından yükü 100’e çıkar.",
        "observe": "Ortak ekleme iki çizgiyi birlikte taşır. Tam yükte çizgiler birleşir.",
        "explain": "Bu örnekte sapmaların ayrılığı orta yükte en büyük, uçlarda sıfır olacak şekilde modellenmiştir. Başka aygıtlarda biçim farklı olabilir."
      },
      {
        "title": "Alt uçta buluşma",
        "predict": "“Uygulanan yük” için 0 N seçildiğinde aynı yükte gösterge farkı için hangi değeri beklersin?",
        "do": "“Uygulanan yük” sürgüsünü ilk konuma (0 N) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Yüke yaklaşım sırasıyla okunduğunda gösterilen yük (n) için tabloda şu değerler görülür: Artan yük → 0 N, Azalan yük → 0 N. Hesabın sonucu 0 N.",
        "explain": "F(100 − F) çarpımı uçlarda sıfırdır ve ortada en büyük değerini alır. 50 N yükte ayrım 50 × 50 / 1000 = 2,5 N'dir. Yarı ayrım 1,25 N olur. Artan kolda 48,75 ve azalan kolda 51,25 N okunur. Bu iki sayının farkı hesapladığın ayrımı verir.",
        "id": "deney-alt-ucta-bulusma"
      },
      {
        "title": "Ortadaki en büyük ayrım",
        "predict": "Uygulanan yük 0 N yerine 50 N olduğunda aynı yükte gösterge farkı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 N) oku. Ardından 50 N seçerek aynı göstergeyi karşılaştır.",
        "observe": "Aynı yükte gösterge farkı ilk ayarda 0 N, 50 N seçildiğinde 2,5 N. İki durumda da hesap kuralı aynı.",
        "explain": "F yükündeki iki kol arası farkı bu örnekte F(100 − F)/1000 olarak tanımladık. Artan yükte gösterge F'den farkın yarısı kadar aşağıda, azalan yükte aynı miktar yukarıdadır. Dikey ayrımı aynı F için oku.",
        "id": "deney-ortadaki-en-buyuk-ayrim"
      },
      {
        "title": "Üst uçta kapanma",
        "predict": "“Uygulanan yük” için 100 N seçildiğinde elde edeceğin aynı yükte gösterge farkı hangi varsayıma bağlı kalır?",
        "do": "“Uygulanan yük” sürgüsünde 100 N seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 N ayarında aynı yükte gösterge farkı 0 N olarak okunur. Başlangıç ayarındaki gösterge 2,5 N idi.",
        "explain": "Bu denklem örnek göstergenin biçimini tanımlar. Başka bir yay farklı bir döngü çizebilir. Gerçek aygıtta yükleme hızı, bekleme süresi ve tepe yükü sonuçları değiştirebildiği için iki kol karşılaştırılırken izlenen yol da kaydedilir.",
        "id": "deney-ust-ucta-kapanma"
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
    "title": "Tek düzeltme neden yetmedi?",
    "prompt": "Elli birimlik yükte 47,5 ve 52,5 okudun. İkisine de iki eklemek aradaki farkı giderir mi?",
    "steps": [
      "Başta iki okuma arasındaki fark 52,5 − 47,5 = 5.",
      "Yeni değerler 49,5 ve 54,5 olur.",
      "Farkı yeniden al. 54,5 − 49,5 = 5."
    ],
    "result": "Okumaların ortalaması 50’den 52’ye çıktı. Ortak düzeltme iki kolu birbirine yaklaştırmadı."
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
      "question": "Histerezisi hangi iki okumayla incelersin?",
      "options": [
        "Aynı yükte iki farklı yönden alınanlarla",
        "Sıfır yük ve tam yükle",
        "İki farklı yükte artış yönündekilerle"
      ],
      "answer": 0,
      "explanation": "Yükü eşit tutarak artış ve azalış yolunun etkisini karşılaştırırsın."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Terazi elli birime gelirken nereden geldiğini hatırlar mı?",
    "intro": "Önce boş bir kefeyi doldurarak yükü elliye çıkar. Sonra tam dolu kefeden ağırlık alarak elliye dön. Aynı yükte farklı sayılar okuduğunda hangi bilgiyi defterine eklemelisin?",
    "lens": "İki ibrenin tam yükte buluştuğu anı yakala. Yük yeniden azalırken aralarındaki açıklık ne zaman en çok büyüyor?",
    "practice": "Aynı yüke iki yönden yaklaş",
    "takeaway": "Histerezis, aynı giriş değerinde okumanın izlenen yola bağlı olmasıdır. Etkisini ölçmek için aynı yükteki artış ve azalış okumalarını karşılaştırırsın."
  },
  "moments": {
    "Dar": {
      "at": 250,
      "question": "Yük 50 iken iki okuma neden 50’nin iki yanına düştü?",
      "description": "Bu modelde artış okuması 48,75 ve azalış okuması 51,25. Eşit büyüklükte zıt sapmalar 2,5 birim ayrılık verir."
    },
    "İki kat geniş": {
      "at": 250,
      "question": "Aynı 50 birimlik yükte açıklık iki katına çıkınca hangi değer aynı kaldı?",
      "description": "47,5 ve 52,5 okumalarının ortalaması yine 50. İki okuma arasındaki fark artık 5 birim."
    }
  }
};
