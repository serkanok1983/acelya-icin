window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dilekce-ve-imza-listesi"] = {
  "slug": "dilekce-ve-imza-listesi",
  "title": "Dilekçede İmzalar ve Temsil",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sekiz kişinin imzasını altı hayalî eve dağıtıp kaç evden imza geldiğini sayıyor.",
  "hook": "On iki imza kaç evi temsil eder? Meydanın ışıkları yenilensin diye iki kardeş aynı dilekçeyi imzalıyor. Biri imzasını çekse listede bir kişi eksilecek. Ya imza veren evlerin sayısı?",
  "predict": "İkinci imza birinciyle aynı eve giderse imza ve hane sayılarından hangisi artar?",
  "transfer": {
    "prompt": "Okul çıkışındaki etkinlik için yalnız sabah kapıda imza toplandı. Akşam grubundan imza gelmedi. Hangi bilgi yorumunu değiştirir?",
    "answer": "Akşam grubunun geliş saatini ve masanın açık olduğu süreyi karşılaştırırım. Masaya ulaşmayanların tercihlerini öğrenmek için onlara da katılma fırsatı vermek gerekir."
  },
  "bigIdea": "Bir dilekçe, belirli kişilerin bir isteğe katıldığını gösterir. Her hanenin görüşünü bildiğimizi söyleyebilmek için hem kimlerin imza verebildiğini hem de bu kişilerin kimler adına konuştuğunu araştırmamız gerekir.",
  "story": [
    "Mahallede seksen hane var. Meydanın aydınlatılmasını isteyen on iki kişinin imzasını gördüğünde aklına hemen bir oran gelebilir. Önce aynı evde yaşayan iki kardeşi düşün. Biri dilekçeyi sabah imzalamış, öteki öğleye doğru. İki kişinin yaptığı seçim, listede tek bir evin iki kez görünmesine yol açar.",
    "Canlandırmada imzaları örnek evlere dağıttık. Dilekçeyi açınca imzacıların adreslerini bulamayacaksın. Örneklerle belge arasındaki bu fark önemli. Aynı toplam birden çok dağılıma uyuyor. Öte yandan toplama günlüğündeki “salı sabahı” ifadesi gerçek bir ipucu sunuyor. O saatte çarşıya kim gelebilirdi?"
  ],
  "core": [
    {
      "heading": "Bir masanın çevresinde",
      "body": "İmza masası yalnız gündüzleri açıksa akşam eve dönenler onu hiç görmeyebilir. Bu kişilerin ne düşündüğünü öğrenmek için bir sonraki gün aynı kişilere aynı yerde sormak yeterli olur mu? Günlükteki saatler, kimin sesini henüz duymadığını düşünmeye çağırır."
    },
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
    "intro": "Çizimde evleri görmüştün. Şimdi yalnız dilekçe ve günlükle aynı sonuca ulaşıp ulaşamadığını araştır.",
    "experiments": [
      {
        "title": "On iki imzanın adresi",
        "predict": "İmza sayfasında her imzayı bir eve bağlamanı sağlayan bir bilgi var mı?",
        "do": "“İmza sayfası” görünümünde sayıların yanındaki sözcükleri oku. İmzalarla evleri eşleyen bir kayıt ara.",
        "observe": "12 imza ve mahallede toplam 80 hane var. Hangi imzanın hangi haneden geldiğini gösteren bir sütun yok.",
        "explain": "Her imzacının başka bir evde oturması da aynı evden birkaç kişinin imza vermesi de bu sayılarla bağdaşır.",
        "id": "deney-imza-sayfasi-ilk-okuma"
      },
      {
        "title": "Çarşıdan kim geçti?",
        "predict": "Meydanda ışık isteyenlerin imzasını da meydanda mı toplamışlar?",
        "do": "“Toplama günlüğü” kaydında günü, saati ve yeri bul. İşe sabah erkenden giden bir mahallelinin yolunu düşün.",
        "observe": "Günlük yalnız salı sabahını ve çarşıyı anıyor. Akşam kurulmuş ikinci bir masadan söz etmiyor.",
        "explain": "Masanın yeri bazı sakinlerin katılımını zorlaştırabilir. Tek tek kişilerin oradan geçip geçmediğini bilmiyoruz.",
        "id": "deney-toplama-gunlugu-karsilastirma"
      },
      {
        "title": "İki masa, iki dağılım",
        "predict": "İkinci meydan eklenince imza sayısı mı, imza gelen ev sayısı mı değişti?",
        "do": "Animasyonda iki koşulun son karelerini karşılaştır. Önce imzaları, sonra renkli evleri say.",
        "observe": "İki örnekte de 12 imza var. İlkinde 10, ikincisinde 11 farklı evden imza geliyor.",
        "explain": "Farklı kişiler aynı toplamı verebilir. Gün, yer ve imzacılar birlikte değiştiği için tek başına masanın etkisini ölçmedik.",
        "id": "deney-temsil-sinir"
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
    "title": "Üç kardeş ve komşuları",
    "prompt": "Sekiz daireli bir apartmanda tek daireden üç kardeş ve farklı iki daireden birer kişi imzalıyor. Hangi oranı yazarsın?",
    "steps": [
      "Listede beş kişi var. Kardeşlerin üçü tek daireye karşılık geliyor.",
      "Bir daireye iki komşu dairesini ekle. Toplam üç farklı daire bulursun."
    ],
    "result": "Sekiz dairenin üçünden en az bir imza geldi. Bu cümle evdeki diğer kişilerin görüşü hakkında bir şey söylemez."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "On iki imza kaç evi temsil eder?",
    "intro": "Meydanın ışıkları yenilensin diye iki kardeş aynı dilekçeyi imzalıyor. Biri imzasını çekse listede bir kişi eksilecek. Ya imza veren evlerin sayısı?",
    "lens": "Her imzayı gittiği eve kadar izle. İşaretlenmiş eve ikinci bir çizgi ulaştığında alttaki toplamları karşılaştır.",
    "takeaway": "İmzaları saymak başka, imzacıların geldiği evleri saymak başka. Adı görünmeyen birinin talebe karşı olduğunu da bu listeden öğrenemezsin.",
    "practice": "Dilekçede adres sütununu ara"
  },
  "moments": {
    "Hafta içi çarşı": {
      "at": 975,
      "question": "Kaç eve iki kez uğradın?",
      "description": "Aynı eve ulaşan imzaları birer hane olarak say."
    },
    "Hafta sonu iki meydan": {
      "at": 975,
      "question": "İki meydanın toplamında kaç farklı ev görüyorsun?",
      "description": "İkinci imzada aynı evin işaretli kaldığını izle."
    }
  }
};
