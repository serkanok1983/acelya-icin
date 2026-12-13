window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dilekce-ve-imza-listesi"] = {
  "slug": "dilekce-ve-imza-listesi",
  "title": "Dilekçede İmzalar ve Temsil",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Meydanın aydınlatılması için on iki kişi imza verdi. İmzaları evlerle eşleştir. Kaç ayrı hane temsil ediliyor?",
  "hook": "“Meydan aydınlatılsın” diyen dilekçede on iki imza var. Aynı evde yaşayan iki kardeş de imzaladıysa kaç ayrı haneden imza gelmiş olabilir? Masayı o sabah hiç görmeyenlerin ne düşündüğünü nasıl öğrenirdin?",
  "predict": "Seçtiğin listede ikinci imza ilk imzayla aynı eve giderse iki sayaç nasıl değişir? Masaya kimler ulaşamamış olabilir?",
  "transfer": {
    "prompt": "Bir apartmanda 30 daire var. Bahçe düzenlemesi için 18 kişi imza vermiş. Dairelerin yüzde 60’ının öneriyi desteklediğini yazabilir misin?",
    "answer": "Aynı daireden birden fazla kişi imzalamış olabilir. Önce kaç farklı dairenin temsil edildiğini ve bir imzanın bütün dairenin görüşü sayılıp sayılmadığını belirlemek gerekir. Eldeki liste doğrudan 18 imzacıyı gösterir."
  },
  "bigIdea": "Bir imza, dilekçeye katılan kişiyi gösterir. Bir evden birden çok kişi imza verebilir. Her imzacının hanesini bilsen bile evdeki diğer kişilerin görüşünü ya da masaya uğramayanların ne düşündüğünü ayrıca araştırman gerekir.",
  "story": [
    "Mahallede seksen hane var. Meydanın aydınlatılmasını isteyen on iki kişinin imzasını gördüğünde aklına hemen bir oran gelebilir. Önce aynı evde yaşayan iki kardeşi düşün. Biri dilekçeyi sabah imzalamış, öteki öğleye doğru. İki kişinin yaptığı seçim, listede tek bir evin iki kez görünmesine yol açar.",
    "Canlandırmada imzaları örnek evlere dağıttık. Dilekçeyi açınca imzacıların adreslerini bulamayacaksın. Örneklerle belge arasındaki bu fark önemli. Aynı toplam birden çok dağılıma uyuyor. Öte yandan toplama günlüğündeki “salı sabahı” ifadesi gerçek bir ipucu sunuyor. O saatte çarşıya kim gelebilirdi?"
  ],
  "core": [
    {
      "heading": "Dilekçe",
      "body": "Mahalle sakinleri meydanın aydınlatılmasını istiyor. Başvuru, bu talebin dile getirildiğini belgeler. Talep cümlesinde yer alan “meydan” sözcüğü, imza masasının da oraya kurulduğunu gösterir mi? Bunu ancak toplama günlüğünde okuyabilirsin."
    },
    {
      "heading": "İmzacı",
      "body": "Her imzanın ayrı bir kişiye ait olduğunu doğruladığını düşün. Bir sonraki aşamada bu kişilerin hanelerini eşleştir. Aynı evden ikinci kişi imzaladığında kişi sayısı bir artar, farklı hane sayısı yerinde kalır."
    },
    {
      "heading": "Temsil",
      "body": "Bir kişi evdeki herkes adına konuşma yetkisi almış mı? Çarşıya gelemeyenler için başka bir imza noktası kurulmuş mu? İlk soru kişinin kimi temsil ettiğini, ikincisi kimin katılma fırsatı bulduğunu araştırır."
    }
  ],
  "lab": {
    "intro": "Animasyondaki örnek evleri şimdilik bir yana bırak. Bu ders için hazırlanan dilekçe ve günlükte gerçekten hangi sayıların ve yer adlarının bulunduğunu denetle.",
    "experiments": [
      {
        "title": "İmza sayfası · ilk okuma",
        "predict": "On iki imzanın kaç farklı evden geldiğini yalnız dilekçeye bakarak bulabilir misin?",
        "do": "“İmza sayfası” görünümünde sayıların yanındaki sözcükleri oku. İmzalarla evleri eşleyen bir kayıt ara.",
        "observe": "12 imza ve mahallede toplam 80 hane var. Hangi imzanın hangi haneden geldiğini gösteren bir sütun yok.",
        "explain": "Her imzacının başka bir evde oturması da aynı evden birkaç kişinin imza vermesi de bu sayılarla bağdaşır."
      },
      {
        "title": "Toplama günlüğü · karşılaştırma",
        "predict": "Salı sabahı mahalleden erken ayrılan biri masayı görmüş müdür?",
        "do": "“Toplama günlüğü” kaydında günü, saati ve yeri bul. İşe sabah erkenden giden bir mahallelinin yolunu düşün.",
        "observe": "Günlük yalnız salı sabahını ve çarşıyı anıyor. Akşam kurulmuş ikinci bir masadan söz etmiyor.",
        "explain": "Masanın yeri bazı sakinlerin katılımını zorlaştırabilir. Tek tek kişilerin oradan geçip geçmediğini bilmiyoruz."
      },
      {
        "title": "Temsil · sınır",
        "predict": "İkinci bir meydanda da masa kurulsa imza sayısı aynı kalabilir mi?",
        "do": "Animasyonda iki koşulun son karelerini karşılaştır. Önce imzaları, sonra renkli evleri say.",
        "observe": "İki örnekte de 12 imza var. İlkinde 10, ikincisinde 11 farklı evden imza geliyor.",
        "explain": "Farklı kişiler aynı toplamı verebilir. Gün, yer ve imzacılar birlikte değiştiği için tek başına masanın etkisini ölçmedik."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı listede iki farklı sayı",
      "body": "İki kardeşten biri imzasını geri çekseydi listede bir imza eksilir, diğer kardeşin imzası sayesinde evin işareti kalırdı."
    },
    {
      "title": "Talebin yeri, masanın yeri",
      "body": "Dilekçede aydınlatılması istenen yer meydan. Günlükte kayıtlı imza yeri çarşı. Bu iki yeri aynı kabul edersen katılımı yanlış yorumlayabilirsin."
    },
    {
      "title": "Listede adı olmayan biri",
      "body": "İşi nedeniyle sabah çarşıya gelemeyen bir kişi de talebi destekleyebilir. Bu olasılığı sınamak için farklı saatlerde görüş almayı dene."
    }
  ],
  "worked": {
    "title": "Müzik odası talebi",
    "prompt": "200 öğrencili bir okulda müzik odası isteyen dilekçeyi 50 öğrenci imzaladı. “Öğrencilerin dörtte biri” ifadesiyle başlayan hangi cümleyi güvenle yazarsın?",
    "steps": [
      "İmzaların 50 ayrı öğrenciye ait olduğunu ve bu öğrencilerin okula kayıtlı olduğunu doğrula.",
      "50’yi 200’e böldüğünde dörtte bir bulursun. Hem pay hem payda öğrenci sayıyor.",
      "Kalan 150 öğrencinin dilekçeden haberi olup olmadığını gösteren bir kayıt ara."
    ],
    "result": "Öğrencilerin dörtte biri dilekçeyi imzaladı. Müzik odasını isteyenlerin oranı daha yüksek olabilir."
  },
  "misconceptions": [
    {
      "myth": "İmzalamayanlar meydanın karanlık kalmasını istiyor.",
      "truth": "Kişi masayı görmemiş ya da ismini yazdırmaktan çekinmiş olabilir. Bir itiraz kaydı aramak gerekir."
    },
    {
      "myth": "On iki imza mahallenin yüzde on beşinin desteğini gösterir.",
      "truth": "12’yi 80’e bölersen kişi imzasını haneye oranlarsın. Desteği ölçmek için önce hangi grubun görüşünü araştırdığını belirle."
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
      "Aynı talebi incelemek için bir imza listesiyle bir görüşme çizelgesi tasarla. Hangi haneye gidildiğini, kapıyı kimin açtığını ve görüşmenin gerçekleşip gerçekleşmediğini kaydet. İki belgede görünmeyen kişilerin aynı kişiler olup olmadığını nasıl sınarsın?"
    ]
  },
  "quiz": [
    {
      "question": "Toplama günlüğünde hangi ayrıntı katılım fırsatını anlamaya yardım eder?",
      "options": [
        "Mahalledeki toplam hane sayısı",
        "İmzaların salı sabahı çarşıda toplanması",
        "Aydınlatma talebinin konusu"
      ],
      "answer": 1,
      "explanation": "Gün ve yer, bazı mahalle sakinlerinin masaya ulaşmakta neden zorlanabileceğini düşündürür."
    },
    {
      "question": "Dört imzanın ikisi bir evden, kalanları iki ayrı evden gelirse kaç farklı ev sayarsın?",
      "options": [
        "Dört",
        "İki",
        "Üç"
      ],
      "answer": 2,
      "explanation": "İlk iki imzayı bir hane olarak say. Diğer iki imza birer yeni hane ekler."
    },
    {
      "question": "50 ayrı öğrenci imzaladıysa ve okulda 200 öğrenci varsa hangi sonuç doğrudur?",
      "options": [
        "Öğrencilerin %25’i imzaladı.",
        "Öğrencilerin %75’i itiraz etti.",
        "Ailelerin %25’i imzaladı."
      ],
      "answer": 0,
      "explanation": "Pay ve payda öğrencileri sayıyor. İmzalamayanların görüşleri ve ailelerin katılımı bu verilerde yok."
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
