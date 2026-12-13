window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["envanter-ve-hane-kaydi"] = {
  "slug": "envanter-ve-hane-kaydi",
  "predict": "Kapı numaralarına bakarak hangi eşya kaydını hangi haneyle güvenle birleştirebilirsin?",
  "transfer": {
    "prompt": "Bir konağın eşya dökümünde on iki kahve fincanı var. Konakta on iki yetişkin yaşadığı sonucuna varmadan önce hangi belgeyi ararsın?",
    "answer": "Aynı döneme ait, kişileri tek tek belirten bir hane kaydı arardım. Fincanlar misafirler için ayrılmış veya takım hâlinde alınmış olabilir. Eşya dökümü burada konuk ağırlama alışkanlığına ilişkin bir ipucu verir."
  },
  "title": "Envanter ile Hane Kaydını Ayırmak",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir sokağın geçmiş nüfusunu bulmak istiyorsun. Bir defterde her ev için bir tencere yazması, evlerde yalnızca birer kişinin yaşadığını gösterir mi?",
  "hook": "Bir eşya defterinde 3 numaralı kapıya bir, 4 numaralı kapıya iki bakır tencere yazılmış. Bu iki evde toplam kaç kişi yaşadığını öğrenmek istiyorsun. Eşya defteriyle hane kaydını yan yana koyunca önce hangi bilginin değişmediğini doğrulamalısın?",
  "bigIdea": "Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz. Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır.",
  "story": [
    "Bir sokağın geçmiş nüfusunu bulmak istiyorsun. Elinde ev eşyalarını sayan bir listeyle hanelerdeki kişileri kaydeden başka bir liste var. Satır sayıları aynı görünebilir. Sonucu hesaplamadan önce kâtibin her satırda neyi bir birim olarak saydığını çözmen gerekir.",
    "“Kapı 3: bir bakır tencere / Kapı 4: iki bakır tencere” “Kapı 3: üç kişi / Kapı 4: dört kişi” Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir. Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
  ],
  "core": [
    {
      "heading": "Envanter",
      "body": "Bir koleksiyonun veya mülkün seçili varlıklarını tek tek sıralayan kayıt. İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur. Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz."
    },
    {
      "heading": "Hane",
      "body": "Sayımın kendi ölçütlerine göre birlikte ele aldığı kişiler birimi. Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır. Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir."
    },
    {
      "heading": "Sayım birimi",
      "body": "Bir listede her miktarın neyi temsil ettiğini belirleyen varlık türü. Birim bir ev içi araç veya kayıt geleneğine göre bir vergi birimi olabilir. Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Eşya dökümü · ilk okuma",
        "predict": "Bir defterde her ev için bir tencere yazması, evlerde yalnızca birer kişinin yaşadığını gösterir mi?",
        "do": "“Eşya dökümü” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur.",
        "explain": "Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz."
      },
      {
        "title": "Hane dökümü · karşılaştırma",
        "predict": "“Hane dökümü” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur.",
        "do": "“Hane dökümü” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır.",
        "explain": "Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir."
      },
      {
        "title": "Sayım birimi · sınır",
        "predict": "Kişi başına kaç tencere düştüğünü bulmak isteseydin hangi kayıtları eşleştirirdin?",
        "do": "Kapı numaralarını kullanarak tencere sayılarını ve kişi sayılarını iki ayrı sütuna yaz.",
        "observe": "Aynı gün ve aynı haneler varsayılırsa iki kapıda toplam üç tencere, yedi kayıtlı kişi vardır. Kişi başı değer üç bölü yedidir.",
        "explain": "Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşya dökümü",
      "body": "İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur. Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz."
    },
    {
      "title": "Hane dökümü",
      "body": "Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır. Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte envanter",
    "prompt": "Yeni listede iki hanenin yanında “1 ocak” ve “2 ocak” yazıyor. Bundan üç kişi sonucu çıkar mı?",
    "steps": [
      "Toplam üç, burada “ocak” adı verilen birimin sayımıdır.",
      "Birim bir ev içi araç veya kayıt geleneğine göre bir vergi birimi olabilir."
    ],
    "result": "Ocak ile kişi arasındaki ilişkiyi belgeleyen yönerge olmadan nüfus hesabı yapma."
  },
  "misconceptions": [
    {
      "myth": "Tencere sayısına sabit bir katsayı uygulayıp nüfusu bulmak.",
      "truth": "Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz. Ocak ile kişi arasındaki ilişkiyi belgeleyen yönerge olmadan nüfus hesabı yapma."
    },
    {
      "myth": "İki kapıyı bütün kasabanın nüfusuyla eşitlemek.",
      "truth": "Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir. Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
    }
  ],
  "glossary": [
    {
      "term": "Envanter",
      "definition": "Bir koleksiyonun veya mülkün seçili varlıklarını tek tek sıralayan kayıt."
    },
    {
      "term": "Hane",
      "definition": "Sayımın kendi ölçütlerine göre birlikte ele aldığı kişiler birimi."
    },
    {
      "term": "Sayım birimi",
      "definition": "Bir listede her miktarın neyi temsil ettiğini belirleyen varlık türü."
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
      "Envanter",
      "Hane",
      "Sayım birimi"
    ],
    "body": [
      "“Envanter ile Hane Kaydını Ayırmak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Yeni listede iki hanenin yanında “1 ocak” ve “2 ocak” yazıyor. Bundan üç kişi sonucu çıkar mı? Birim bir ev içi araç veya kayıt geleneğine göre bir vergi birimi olabilir. Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
    ]
  },
  "quiz": [
    {
      "question": "“Eşya dökümü” ile “Hane dökümü” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Tencere sayısına sabit bir katsayı uygulayıp nüfusu bulmak",
        "Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır.",
        "İki kapıyı bütün kasabanın nüfusuyla eşitlemek"
      ],
      "answer": 1,
      "explanation": "Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir."
    },
    {
      "question": "Bir koleksiyonun veya mülkün seçili varlıklarını tek tek sıralayan kayıt Bu tanım hangi terime ait?",
      "options": [
        "Hane",
        "Sayım birimi",
        "Envanter"
      ],
      "answer": 2,
      "explanation": "Envanter bu örnekte şöyle izlenebilir: İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur."
    },
    {
      "question": "Yeni listede iki hanenin yanında “1 ocak” ve “2 ocak” yazıyor. Bundan üç kişi sonucu çıkar mı?",
      "options": [
        "Ocak ile kişi arasındaki ilişkiyi belgeleyen yönerge olmadan nüfus hesabı yapma.",
        "İki kapıyı bütün kasabanın nüfusuyla eşitlemek.",
        "Tencere sayısına sabit bir katsayı uygulayıp nüfusu bulmak."
      ],
      "answer": 0,
      "explanation": "Toplam üç, burada “ocak” adı verilen birimin sayımıdır. Birim bir ev içi araç veya kayıt geleneğine göre bir vergi birimi olabilir."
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
      "title": "U.S. Census Bureau · 1790 sayım soruları",
      "url": "https://www.census.gov/programs-surveys/decennial-census/technical-documentation/questionnaires.1790_Census.html",
      "note": "Hane ve kişi hakkında hangi bilgilerin ayrı tutulduğunu gerçek bir sayım üzerinden karşılaştır."
    },
    {
      "title": "National Archives · Belge inceleme kılavuzları",
      "url": "https://www.archives.gov/education/lessons/worksheets",
      "note": "Belge türü, amaç, muhatap ve içeriği ayırt etmek için örnek çalışma yöntemleri."
    }
  ],
  "revision": "Aralık 2026"
};
