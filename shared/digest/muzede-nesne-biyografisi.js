window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["muzede-nesne-biyografisi"] = {
  "predict": "Kabul fişinde tarih görmek onarım yılını da doldurmaya yeter mi? Hangi ayrıntıyı arayacaksın?",
  "transfer": {
    "prompt": "Bir saatin iç kapağında 1961, müze defterinde 1980 yazıyor. Saatin yapım yılını hangi belgeyle sınarsın?",
    "answer": "Kasa ve mekanizma numaralarını bir üretim kaydıyla eşleştiririm. İç kapaktaki yazı bir bakım tarihi, müze defterindeki ise edinim tarihi olabilir."
  },
  "slug": "muzede-nesne-biyografisi",
  "title": "Müze Nesnesinin Yaşam Öyküsü",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sürahinin iki görünümünü karşılaştırıp telin ne zaman takılmış olabileceğini araştırıyor.",
  "hook": "Vitrindeki tarih tasın yaşı mı? Bakır tasın kenarında iki perçin, tabanında aşınmış bir halka var. Yanındaki kartta 1972 yazıyor. Bu tarih tasın ilk kez çekiçlendiği güne mi, yoksa ömrünün çok daha sonraki bir anına mı ait?",
  "bigIdea": "Nesne biyografisi, eşyanın başından geçenleri yüzeyindeki izleri ve ona ilişkin belgeleri birlikte okuyarak araştırır. Bir yama sana bir onarım öyküsü anlatabilir. Tarih ve onaran kişi için başka kanıtlar ararsın.",
  "story": [
    "Müzede yeni vitrin etiketleri hazırlanıyor. Önünde bakır bir tas var. Eğilip bakınca kenarında küçük bir yama, üzerinde de iki yuvarlak baş görüyorsun. Yanındaki kartta iri rakamlarla 1972 yazıyor. İlk cümlen “Bu tas 1972’de…” diye başlıyor. Hangi fiili seçeceksin?",
    "Kartı eline alıp küçük yazıyı okuyorsun. A. K. tası müzeye bağışlamış. Şimdi bir cümleyi bitirebilirsin. Ama tasın kenarındaki iki perçin hâlâ orada. Onları takan kişinin adı, tamirin yapıldığı yer ve tarih bu kartta yok.",
    "Bağış dosyasından bir tamir kaydı da çıktığını düşün. Aynı tasın iki perçinli yamasını tarif ediyor. Yılı 1956. Vitrin etiketinde 1972’yi silmeden ikinci bir tarih için yer açman gerekiyor. Hangi olayın tarihi hâlâ eksik?"
  ],
  "core": [
    {
      "heading": "Bir iz için iki soru",
      "body": "Çukurun kenarındaki çiziklerin bir alete ait olduğunu düşündün. Önce biçimi betimle. Sonra bu biçimi açıklayabilecek başka kullanımlar ara. Bir fotoğrafta aynı çizikleri görürsen fotoğrafın çekildiği gün izlerin çoktan orada olduğunu da söyleyebilirsin."
    },
    {
      "heading": "Nesnenin yüzeyi",
      "body": "Bir perçin, parçaları birbirine tutturan bağlantı elemanıdır. Burada iki perçin bir yamayı tutuyor. Yamayı ve perçinleri doğrudan tarif edebilirsin. Yamanın hangi hasar yüzünden takıldığı ve onarımın nerede yapıldığı için başka bilgi ararsın."
    },
    {
      "heading": "Müzenin kaydı",
      "body": "Kabul fişinde nesneyi, bağışlayanı ve edinim yılını bul. Edinim, müzenin nesneyi koleksiyonuna katmasıdır. Bağışçının baş harfleri sana bağışı yapanı gösterir. İlk sahibini, ustasını veya tası en çok kullanan kişiyi öğrenmek için başka belgeler gerekir."
    },
    {
      "heading": "Bir tarih için iki bağ",
      "body": "Bir tamir fişinin hangi tasa ait olduğunu ve hangi işlemi anlattığını ayrı ayrı doğrula. Aynı dosyada başka taslar da varsa malzeme tek başına yeterli olmaz. Yamanın yeri, perçinlerin aralığı, bir fotoğraf veya ortak kayıt numarası eşleştirmeyi güçlendirebilir."
    }
  ],
  "lab": {
    "intro": "Tası tarif ederken tarih kullanmadan başlayabilirsin. Sonra kayıt fişini ekle ve her yılı yalnızca bağlayabildiğin olayın yanına yaz.",
    "experiments": [
      {
        "title": "Perçinleri say",
        "predict": "Yüzeydeki onarımı göstermek için hangi iki ayrıntıyı aktarırsın?",
        "do": "“Nesnenin yüzeyi”ni aç. Yamayı tutan parçaları say ve tabandaki izi ayrı bir cümleyle yaz.",
        "observe": "Kenarda iki perçinli yama, tabanda aşınma görülüyor. Yüzeyde bir tarih yok.",
        "explain": "Yama bir onarımı düşündürüyor. Aşınmayı sayarak kaç yıllık kullanım olduğunu bulamazsın.",
        "id": "deney-nesnenin-yuzeyi-ilk-okuma"
      },
      {
        "title": "Yılın yanındaki fiil",
        "predict": "Kayıt fişindeki 1972’yi hangi işlemle eşleştireceksin?",
        "do": "“Müze kayıt fişi”ni seç. Yılı, edinim biçimini ve bağışçının baş harflerini birlikte oku.",
        "observe": "1972’de A. K. tarafından müzeye bağışlanan bakır bir tas kaydedilmiş.",
        "explain": "Fiş koleksiyona giriş olayına tarih veriyor. Üretim tarihi için ustanın işaretini veya yapım kaydını arayabilirsin.",
        "id": "deney-muze-kayit-fisi-karsilastirma"
      },
      {
        "title": "İki olay arası",
        "predict": "İki tarih arasındaki fark tasın bütün yaşını verir mi?",
        "do": "Kartları yan yana getir. Animasyonda “Tarihli tamir kaydı”nı seçip iki tarihi ait oldukları olaylarla yaz.",
        "observe": "Onarım 1956’da, bağış 1972’de. Takvim yılları arasındaki fark 16.",
        "explain": "Tas onarım sırasında zaten vardı. Yapım yılı bilinmediği için 16 yılı tasın yaşı diye yazamayız.",
        "id": "deney-kullanim-izi-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Önce hangi olay?",
      "body": "Tamir fişi doğru tasa aitse nesne en geç 1956’da yapılmış olmalıdır. Kesin bir yapım yılı olmadan da olası tarihleri sınırlayabilirsin."
    },
    {
      "title": "Bir fotoğraf daha",
      "body": "Bağış günü çekilmiş fotoğrafta aynı yamayı görürsen onarımın o çekime kadar yapılmış olduğunu öğrenirsin. Fotoğraf tek başına onarımın gününü vermez."
    },
    {
      "title": "Yamadan sonra",
      "body": "Bir onarım, birinin tası elde tutmak için emek verdiğini düşündürür. Onarımdan sonra onu yemek için mi, süs olarak mı kullandığını öğrenmek için başka izler gerekir."
    }
  ],
  "worked": {
    "title": "Fotoğraftaki kulp",
    "prompt": "Aynı sürahinin 1930 tarihli fotoğrafında kulp sağlam. 1942 tarihli başka bir fotoğrafta kulpta bir tel var. Ne kadar kesin konuşabilirsin?",
    "steps": [
      "İki fotoğrafın aynı kulbu aynı açıdan gösterdiğini ve telin ilkinde görülebileceğini doğrula.",
      "Gözlemini tarihlendir. İlkinde tel görünmüyor, ikincisinde görünüyor."
    ],
    "result": "Telin bu aralıkta eklenmiş olması makul. Yalnız fotoğraflardan takıldığı günü ve bunu yapan kişiyi çıkaramazsın."
  },
  "misconceptions": [
    {
      "myth": "Perçin sayısı bana onarım sayısını verir.",
      "truth": "Tek yamayı iki perçinle tutturabilirsin. İki bağlantı parçası iki ayrı tamir yapıldığını göstermez."
    },
    {
      "myth": "Bağış fişindeki kişi tasın ilk sahibidir.",
      "truth": "Nesne bağışlanmadan önce birçok kez el değiştirmiş olabilir. Fişteki ad yalnız bu devirdeki bağışçıyı tanımlıyor."
    }
  ],
  "glossary": [
    {
      "term": "Nesne biyografisi",
      "definition": "Bir nesnenin yapım, kullanım, onarım ve dolaşım evrelerinin kanıtla izlenmesi."
    },
    {
      "term": "Edinim",
      "definition": "Bir nesnenin koleksiyona hangi işlemle girdiği."
    },
    {
      "term": "Kullanım izi",
      "definition": "Bir yüzey veya parçada kullanım sürecinden kalabilen fiziksel belirti."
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
      "Nesne biyografisi",
      "Edinim",
      "Kullanım izi"
    ],
    "body": [
      "Kendi seçtiğin bir nesne için kısa bir yaşam öyküsü yaz. Her satırda olay, olası tarih aralığı ve dayanağı bulunsun. Fotoğrafla tanıklık uyuşmadığında hangisinin hangi durumu gösterdiğini yeniden incele. Nesnenin kime ait olduğu ile onu kimin kullandığını ayıran iki ayrı kayıt tutmayı dene."
    ]
  },
  "quiz": [
    {
      "question": "Kabul fişinde 1972 hangi olaya bağlanıyor?",
      "options": [
        "Yamanın takılmasına",
        "Tasın yapımına",
        "Müzeye bağışlanmasına"
      ],
      "answer": 2,
      "explanation": "Yılın yanında edinim biçimi ve bağışçının baş harfleri var."
    },
    {
      "question": "Yalnız iki perçinli yamaya bakarak ne söyleyebilirsin?",
      "options": [
        "Tasın kenarında bir onarım izi var.",
        "Tas 1956’da yapılmış.",
        "Tas iki kez el değiştirmiş."
      ],
      "answer": 0,
      "explanation": "Yamanın tutturulduğu yer görülüyor. İşlemin tarihini ya da sahiplerini yüzeyden çıkaramayız."
    },
    {
      "question": "1956’daki onarım ile 1972’deki bağıştan hangi bilgi çıkar?",
      "options": [
        "Tas tam 16 yıl kullanıldı.",
        "İki kayıt arasında 16 takvim yılı var.",
        "Tas bağışlandığında 16 yaşındaydı."
      ],
      "answer": 1,
      "explanation": "1972’den 1956’yı çıkarınca iki yılın farkını bulursun. Kesintisiz kullanım süresi ve yapım tarihi bilinmiyor."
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
      "title": "International Council of Museums · Object ID",
      "url": "https://icom.museum/en/resources/standards-guidelines/objectid/",
      "note": "Bir nesneyi tanımlarken malzemeye, ölçülere ve ayırt edici izlere neden ayrı ayrı bakıldığını incele."
    },
    {
      "title": "National Archives · Belge inceleme kılavuzları",
      "url": "https://www.archives.gov/education/lessons/worksheets",
      "note": "Bir kayıt fişinin kim tarafından ve hangi olay için düzenlendiğini araştır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız kabul fişi": {
      "at": 628,
      "question": "Tasın iki perçininden uzanan çizginin ucunda neden bir soru işareti var?",
      "description": "Yamanın yanındaki çizgi, onarım yılı açık kalan kutuya uzanıyor. 1972 alttaki bağış fişinde yazılı."
    },
    "Tarihli tamir kaydı": {
      "at": 755,
      "question": "Yüzeyde saydığın iki parçayı hangi tarihli kayıt anıyor?",
      "description": "1956 tarihli tamir kaydında iki perçin yazıyor. Alttaki 1972 tarihli fişte bağış ve A. K. harfleri bulunuyor."
    }
  },
  "reading": {
    "question": "Vitrindeki tarih tasın yaşı mı?",
    "intro": "Bakır tasın kenarında iki perçin, tabanında aşınmış bir halka var. Yanındaki kartta 1972 yazıyor. Bu tarih tasın ilk kez çekiçlendiği güne mi, yoksa ömrünün çok daha sonraki bir anına mı ait?",
    "lens": "Önce yamayı tutan iki parçayı say. Sonra çizgilerin tarihleri nereye bağladığına bak. Hangi kayıtta bu iki parçayı yeniden buldun?",
    "takeaway": "Bir nesnenin yapımı, onarımı ve müzeye kabulü farklı tarihler taşıyabilir. Bir tarihi nesneye bağlarken onun hangi olayı gösterdiğini de söyle.",
    "practice": "Yamadan kayıt fişine geç"
  }
};
