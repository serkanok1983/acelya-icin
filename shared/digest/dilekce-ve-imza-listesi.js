window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dilekce-ve-imza-listesi"] = {
  "slug": "dilekce-ve-imza-listesi",
  "title": "Dilekçede İmzalar ve Temsil",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir mahalle dilekçesinden ortak bir talebi öğrenirsin. Bir meydanın aydınlatılmasını isteyen on iki imza hangi grubun sesini belgeliyor?",
  "hook": "Bir meydanın aydınlatılmasını isteyen on iki imza hangi grubun sesini belgeliyor?",
  "predict": "On iki imza kimlerin görüşünü yansıtabilir, kimler masaya hiç ulaşamamış olabilir?",
  "transfer": {
    "prompt": "Bir apartmanda 30 daire var. Bahçe düzenlemesi için 18 kişi imza vermiş. Dairelerin yüzde 60’ının öneriyi desteklediğini yazabilir misin?",
    "answer": "Aynı daireden birden fazla kişi imzalamış olabilir. Önce kaç farklı dairenin temsil edildiğini ve bir imzanın bütün dairenin görüşü sayılıp sayılmadığını belirlemek gerekir. Eldeki liste doğrudan 18 imzacıyı gösterir."
  },
  "bigIdea": "İmza sayısı ile imza veren hane sayısı farklı olabilir. Destek veren hanelerin oranını bulmak için önce imzaların kaç haneyi temsil ettiğini belirlemeliyiz. Çarşıya salı sabahı gelebilenlerin imza vermesi daha kolaydır. Katılım yolu eşit değildir.",
  "story": [
    "Bir mahalle dilekçesinden ortak bir talebi öğrenirsin. Ancak imza toplama biçimi sonuçları doğrudan etkiler. Sayının neyi saydığını sormak için başlık, imza türü ve araştırdığın nüfus arasındaki bağı kur. Sessizlik, bazen fırsat yokluğundan da doğabilir.",
    "““Meydan aydınlatılsın.” / 12 imza / Mahallede 80 hane” ““İmzalar salı sabahı yalnız çarşıda toplandı.”” Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir. İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
  ],
  "core": [
    {
      "heading": "Dilekçe",
      "body": "Bir isteği belli bir makama yönelten yazılı başvuru. Dilekçede on iki imza vardır. İmzacıların her birinin farklı haneyi temsil ettiği yazmıyor. İmza sayısı ile imza veren hane sayısı farklı olabilir. Destek veren hanelerin oranını bulmak için önce imzaların kaç haneyi temsil ettiğini belirlemeliyiz."
    },
    {
      "heading": "İmzacı",
      "body": "Başvuruya adı veya işaretiyle katılmış görünen kişi. Çarşıya salı sabahı gelebilenlerin imza vermesi daha kolaydır. Katılım yolu eşit değildir. Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir."
    },
    {
      "heading": "Temsil",
      "body": "Bir kişinin veya grubun başkaları adına konuşma ilişkisinin niteliği. Dilekçeyi görme fırsatı ve imza koşulları diğer öğrenciler için bilinmiyor. İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "İmza sayfası · ilk okuma",
        "predict": "Bir meydanın aydınlatılmasını isteyen on iki imza hangi grubun sesini belgeliyor?",
        "do": "“İmza sayfası” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Dilekçede on iki imza vardır. İmzacıların her birinin farklı haneyi temsil ettiği yazmıyor.",
        "explain": "İmza sayısı ile imza veren hane sayısı farklı olabilir. Destek veren hanelerin oranını bulmak için önce imzaların kaç haneyi temsil ettiğini belirlemeliyiz."
      },
      {
        "title": "Toplama günlüğü · karşılaştırma",
        "predict": "“Toplama günlüğü” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Dilekçede on iki imza vardır. İmzacıların her birinin farklı haneyi temsil ettiği yazmıyor.",
        "do": "“Toplama günlüğü” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Çarşıya salı sabahı gelebilenlerin imza vermesi daha kolaydır. Katılım yolu eşit değildir.",
        "explain": "Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir."
      },
      {
        "title": "Temsil · sınır",
        "predict": "On iki imzayı seksen haneye bölerek mahalledeki desteği ölçmüş olur musun?",
        "do": "Paydaki birimi ve paydadaki birimi adlandır. İmzaların nerede toplandığı notunu yanlarına yaz.",
        "observe": "Pay kişi imzası, payda hanedir. Üstelik yalnız salı sabahı çarşıdakiler dilekçeye erişmiş olabilir.",
        "explain": "İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "İmza sayfası",
      "body": "Dilekçede on iki imza vardır. İmzacıların her birinin farklı haneyi temsil ettiği yazmıyor. İmza sayısı ile imza veren hane sayısı farklı olabilir. Destek veren hanelerin oranını bulmak için önce imzaların kaç haneyi temsil ettiğini belirlemeliyiz."
    },
    {
      "title": "Toplama günlüğü",
      "body": "Çarşıya salı sabahı gelebilenlerin imza vermesi daha kolaydır. Katılım yolu eşit değildir. Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte dilekçe",
    "prompt": "Bir okulda 50 öğrencinin hazırladığı müzik odası dilekçesini 200 kişilik okula oranlıyorsun. Dörtte bir oranını nasıl adlandırırsın?",
    "steps": [
      "İmzaların 50 ayrı kayıtlı öğrenciye ait olduğunu doğrula.",
      "Dilekçeyi görme fırsatı ve imza koşulları diğer öğrenciler için bilinmiyor."
    ],
    "result": "Yüzde 25'i imzalayanların kayıtlı öğrencilere oranı olarak ver, bütün desteğin oranı olarak yorumlama."
  },
  "misconceptions": [
    {
      "myth": "İmzalamayan herkesin aydınlatmaya karşı olduğunu söylemek.",
      "truth": "İmza sayısı ile imza veren hane sayısı farklı olabilir. Destek veren hanelerin oranını bulmak için önce imzaların kaç haneyi temsil ettiğini belirlemeliyiz. Yüzde 25'i imzalayanların kayıtlı öğrencilere oranı olarak ver, bütün desteğin oranı olarak yorumlama."
    },
    {
      "myth": "Kişi sayısını hiçbir ek varsayım olmadan hane sayısına bölmek.",
      "truth": "Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir. İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
    }
  ],
  "glossary": [
    {
      "term": "Dilekçe",
      "definition": "Bir isteği belli bir makama yönelten yazılı başvuru."
    },
    {
      "term": "İmzacı",
      "definition": "Başvuruya adı veya işaretiyle katılmış görünen kişi."
    },
    {
      "term": "Temsil",
      "definition": "Bir kişinin veya grubun başkaları adına konuşma ilişkisinin niteliği."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Dilekçe",
      "İmzacı",
      "Temsil"
    ],
    "body": [
      "“Dilekçede İmzalar ve Temsil” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir okulda 50 öğrencinin hazırladığı müzik odası dilekçesini 200 kişilik okula oranlıyorsun. Dörtte bir oranını nasıl adlandırırsın? Dilekçeyi görme fırsatı ve imza koşulları diğer öğrenciler için bilinmiyor. İmza vermemek karşı çıkmakla eş anlamlı değildir. Dilekçeyi görmemek, çekinmek veya o gün mahallede bulunmamak da aynı görünür sonucu doğurabilir."
    ]
  },
  "quiz": [
    {
      "question": "“İmza sayfası” ile “Toplama günlüğü” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "İmzalamayan herkesin aydınlatmaya karşı olduğunu söylemek",
        "Çarşıya salı sabahı gelebilenlerin imza vermesi daha kolaydır. Katılım yolu eşit değildir.",
        "Kişi sayısını hiçbir ek varsayım olmadan hane sayısına bölmek"
      ],
      "answer": 1,
      "explanation": "Dilekçe bir talebin ifade edildiğini belgeler. Başka zaman ve yerde bulunanların görüşlerini ölçmek için kapsayıcı ek kanıt gerekir."
    },
    {
      "question": "Bir isteği belli bir makama yönelten yazılı başvuru Bu tanım hangi terime ait?",
      "options": [
        "İmzacı",
        "Temsil",
        "Dilekçe"
      ],
      "answer": 2,
      "explanation": "Dilekçe bu örnekte şöyle izlenebilir: Dilekçede on iki imza vardır. İmzacıların her birinin farklı haneyi temsil ettiği yazmıyor."
    },
    {
      "question": "Bir okulda 50 öğrencinin hazırladığı müzik odası dilekçesini 200 kişilik okula oranlıyorsun. Dörtte bir oranını nasıl adlandırırsın?",
      "options": [
        "Yüzde 25'i imzalayanların kayıtlı öğrencilere oranı olarak ver, bütün desteğin oranı olarak yorumlama.",
        "Kişi sayısını hiçbir ek varsayım olmadan hane sayısına bölmek.",
        "İmzalamayan herkesin aydınlatmaya karşı olduğunu söylemek."
      ],
      "answer": 0,
      "explanation": "İmzaların 50 ayrı kayıtlı öğrenciye ait olduğunu doğrula. Dilekçeyi görme fırsatı ve imza koşulları diğer öğrenciler için bilinmiyor."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "National Archives · 1871 Kongre dilekçesi",
      "url": "https://www.archives.gov/education/lessons/woman-suffrage/petition-to-congress",
      "note": "Bir dilekçenin metni, tarihi ve siyasi bağlamını arşivlenmiş örnekte incele."
    },
    {
      "title": "National Archives · Belge inceleme kılavuzları",
      "url": "https://www.archives.gov/education/lessons/worksheets",
      "note": "Belge türü, amaç, muhatap ve içeriği ayırt etmek için örnek çalışma yöntemleri."
    }
  ],
  "revision": "Aralık 2026"
};
