window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["envanter-ve-hane-kaydi"] = {
  "slug": "envanter-ve-hane-kaydi",
  "predict": "Eski defterdeki 4 numaralı kapıyı yeni defterde hangi kayıtla eşleştirebilirsin?",
  "transfer": {
    "prompt": "Bir okulun sıra defterinde “2B”, öğrenci listesinde “B şubesi” yazıyor. Sınıftaki her sıraya kaç kişi düştüğünü nasıl araştırırsın?",
    "answer": "Önce aynı yıl ve aynı sınıf düzeyi için B şubesinin hangi dersliği kullandığını bulurum. Ancak o zaman öğrenci sayısını o dersliğin sıra sayısına bölerim."
  },
  "title": "Envanter ile Hane Kaydını Ayırmak",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Eski ve yeni kapı numaralarını bir cetvelle eşleyip aynı hanede oturanları buluyor.",
  "hook": "Bir kapı numarası iki defteri birleştirmeye yeter mi? Bir evde iki bakır tencere var. Bu evde kaç kişi yaşıyordu? Tencere sayısına bakarak tahmin yürütmek yerine aynı sokağın hane defterine uzanıyorsun.",
  "bigIdea": "Bir envanter eşyaları, bir hane defteri insanları kayda alabilir. Bunları birlikte okumak için kayıtların aynı yeri ve zamanı gösterdiğini doğrularız. Eşya sayısı insan sayısının yerine geçmez.",
  "story": [
    "Bir sokağın geçmiş nüfusunu bulmak istiyorsun. Elinde ev eşyalarını sayan bir listeyle hanelerdeki kişileri kaydeden başka bir liste var. Satır sayıları aynı görünebilir. Sonucu hesaplamadan önce kâtibin her satırda neyi bir birim olarak saydığını çözmen gerekir.",
    "“Kapı 3: bir bakır tencere / Kapı 4: iki bakır tencere” “Kapı 3: üç kişi / Kapı 4: dört kişi” Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir. Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir."
  ],
  "core": [
    {
      "heading": "Satır sırası yanıltabilir",
      "body": "Bir kâtip sokağı baştan sona gezmiş, diğeri evleri aile adlarına göre yazmış olabilir. İlk satırı ilk satıra bağlamak bu yüzden güvenli sayılmaz. Kapı numarası da ancak numaralar aynı düzen içinde verilmişse işe yarar."
    },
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
    "intro": "Önce eşya ve kişi sayılarını ayır. Son adımda her iki defterde de aynı kapı düzeninin kullanıldığını varsay.",
    "experiments": [
      {
        "title": "Bakır kapları say",
        "predict": "Kapı 4’teki iki tencere orada iki kişi yaşadığını gösterir mi?",
        "do": "Eşya dökümünde iki kapının karşısındaki tencereleri topla.",
        "observe": "İki kapıda toplam üç tencere kayıtlıdır. İnsan sayısı için doğrudan bir sütun yoktur.",
        "explain": "Envanter nesneleri belirli bir amaçla seçer. Eldeki tencere sayısı ile hane büyüklüğü arasında zorunlu bir oran kurulamaz.",
        "id": "deney-esya-dokumu-ilk-okuma"
      },
      {
        "title": "Kayıtlı kişiler",
        "predict": "Hane defterindeki sayıları toplarsan hangi grubun büyüklüğünü bulursun?",
        "do": "Hane dökümünde 3 ve 4 numaralı kapılara kayıtlı kişileri say.",
        "observe": "Kişi sütununa göre bu iki hanede yedi kişi kayıtlıdır. Kapsam iki kapıyla sınırlıdır.",
        "explain": "Bir sayımın verdiği toplamı başka mahallelere taşımadan önce hangi haneleri içerdiğini ve kimleri dışarıda bıraktığını araştırmak gerekir.",
        "id": "deney-hane-dokumu-karsilastirma"
      },
      {
        "title": "Paydadaki fark",
        "predict": "Üç tencereyi hane başına ve kişi başına hesaplarsan hangi iki payda gerekir?",
        "do": "Kapı numaralarını kullanarak tencere sayılarını ve kişi sayılarını iki ayrı sütuna yaz.",
        "observe": "Aynı gün ve aynı haneler varsayılırsa iki kapıda toplam üç tencere, yedi kayıtlı kişi vardır. Kişi başı değer üç bölü yedidir.",
        "explain": "Kayıt günü yolculukta olanların nasıl işleme alındığı belirtilmemiştir. Toplam, kullanılan hane tanımı ve sayım yönergesiyle birlikte verilmelidir.",
        "id": "deney-sayim-birimi-sinir"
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
    "title": "Bir haneye mi, bir kişiye mi?",
    "prompt": "Aynı gün sayılan iki evde sırasıyla 1 ve 2 tencere, 3 ve 4 kişi var. Her bir kişiye ortalama kaç tencere düşüyor?",
    "steps": [
      "Önce yalnız eşyaları topla. Bir evdeki 1 ile diğerindeki 2 toplam 3 tencere eder.",
      "Sonra kişi sayısını topla. İki hanede 3 + 4 = 7 kişi var."
    ],
    "result": "Kişi başına 3/7 tencere düşüyor. Aynı 3 tencereyi 2 haneye bölersen hane başına 1,5 bulursun."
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
      "question": "İki listede de kapı 7 var. Eşleştirme için en çok neye ihtiyaç duyarsın?",
      "answer": 1,
      "options": [
        "Aynı mürekkep rengine",
        "Aynı sokak, dönem ve numaralandırma bilgisine",
        "İki satırın aynı sayfada olmasına"
      ],
      "explanation": "Kapı numaraları başka sokaklarda tekrarlanabilir veya zamanla değişebilir."
    },
    {
      "question": "Altı sandalye, üç hane ve dokuz kişi kaydedilmiş. Hane başına sandalye sayısı kaç?",
      "answer": 2,
      "options": [
        "Bir sandalyenin üçte ikisi",
        "Üç sandalye",
        "İki sandalye"
      ],
      "explanation": "Hane başına ortalama için altı sandalyeyi üç haneye böleriz."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir kapı numarası iki defteri birleştirmeye yeter mi?",
    "intro": "Bir evde iki bakır tencere var. Bu evde kaç kişi yaşıyordu? Tencere sayısına bakarak tahmin yürütmek yerine aynı sokağın hane defterine uzanıyorsun.",
    "lens": "Önce kapıların iki defterdeki numaralarını izle. Hangi koşulda bir satırı öbür defterdeki tek bir satıra bağlayabiliyorsun?",
    "takeaway": "Önce iki defterin aynı evleri aynı dönemde nasıl tanıdığını göster. Sonra her sütunu kendi birimiyle topla.",
    "practice": "Kapıları eşleştir, toplamları ayır"
  },
  "moments": {
    "Aynı kapı numarası": {
      "at": 880,
      "question": "Dördüncü kapıda kişi sütunu ne söylüyor?",
      "description": "İki listedeki 4’ü bul, ardından sayılanların adını oku."
    },
    "Kapılar yeniden numaralanmış": {
      "at": 880,
      "question": "Yeni 14’ün eski 4 olduğunu ne kanıtlar?",
      "description": "Numaraları birbirine bağlayan cetvelin olup olmadığına bak."
    }
  }
};
