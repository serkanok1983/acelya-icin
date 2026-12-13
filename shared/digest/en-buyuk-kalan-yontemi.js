window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["en-buyuk-kalan-yontemi"] = {
  "slug": "en-buyuk-kalan-yontemi",
  "predict": "Tam kotalar dağıtıldıktan sonra hangi gruplara birer ek koltuk düşecek?",
  "transfer": {
    "prompt": "Bir sergide yedi pano, beş, üç ve iki kişilik ekiplere üye sayılarıyla orantılı biçimde paylaştırılacak. En büyük kalan yönteminde son panoyu en kalabalık ekip mi alır?",
    "answer": "İlk ekibin payı 3,5 pano, ikincininki 2,1 ve üçüncününki 1,4 panodur. Tam kısımları dağıtınca altı pano kullanırsın. Son panoyu ilk ekip, 0,5’lik kalanı diğer ikisinden büyük olduğu için alır."
  },
  "title": "Tam Sayılı Temsilde En Büyük Kalan",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kotalar kesirli, sandalyeler tam sayılı olduğunda temsil toplamını nasıl korursun?",
  "hook": "Kotalar kesirli, sandalyeler tam sayılı olduğunda temsil toplamını nasıl korursun?",
  "bigIdea": "Hamilton yönteminde her bölge önce kotasının aşağı yuvarlanmış kısmını alır. Artan sandalyeler kesirli kısımları büyükten küçüğe izler. Bu örnekte tam eşit kalan olursa harf sırası önceden belirlenmiş bağ çözme kuralıdır.",
  "story": [
    "Üç bölgenin nüfus payları yüzde 46, 33 ve 21. Kurul için seçtiğin sandalye sayısını önce bu paylarla çarp. Sonucun tam kısmı verildikten sonra boş sandalyelerin hangi bölgeye gitmesi gerektiğine kalan kesirler karar verir.",
    "Bir dağılımın kotaların alt ve üst tam sayıları içinde kalması her temsil amacı için en iyi olduğu anlamına gelmez. Sandalye sayısı veya bölge nüfusları değiştiğinde aynı yöntem yeniden uygulanır. Buradaki örnek bir seçim mevzuatını temsil etmez."
  ],
  "core": [
    {
      "heading": "Kota",
      "body": "Bir bölgenin nüfus payıyla sandalye sayısının çarpımı. Hamilton yönteminde her bölge önce kotasının aşağı yuvarlanmış kısmını alır. Artan sandalyeler kesirli kısımları büyükten küçüğe izler. Bu örnekte tam eşit kalan olursa harf sırası önceden belirlenmiş bağ çözme kuralıdır."
    },
    {
      "heading": "Alt kota",
      "body": "Kesirli kotanın aşağı yuvarlanmasıyla bulunan tam sayı. Kotalar 4,6, 3,3 ve 2,1 olur. Tam kısımlar 4 + 3 + 2 = 9 eder. Bir sandalye için 0,6, 0,3 ve 0,1 kalanlarını karşılaştır. En yüksek A’dadır."
    },
    {
      "heading": "Kalan",
      "body": "Kotanın tam kısmı ayrıldıktan sonra geriye kalan kesir. Her bölgenin yalnız bir kesirli artığı vardır; kalanlar birer kez değerlendirilir. Bir dağılımın kotaların alt ve üst tam sayıları içinde kalması her temsil amacı için en iyi olduğu anlamına gelmez. Sandalye sayısı veya bölge nüfusları değiştiğinde aynı yöntem yeniden uygulanır. Buradaki örnek bir seçim mevzuatını temsil etmez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Dağıtılacak sandalye sayısı ayarını değiştirince “Temsilci sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Dağıtılacak sandalye sayısı · 5 sandalye",
        "predict": "Beş sandalyede ilk tam kısımlardan sonra hangi bölgenin kalanı en büyük?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 5 sandalye olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A · %46 = 2 / B · %33 = 2 / C · %21 = 1. Kesirli kotalar 2,3 / 1,65 / 1,05. Dağıtılan temsilci sayısı 5.",
        "explain": "Kotalar 2,30, 1,65 ve 1,05’tir. Boş tek sandalye B’ye gider."
      },
      {
        "title": "Dağıtılacak sandalye sayısı · 10 sandalye",
        "predict": "On sandalyede kalanları tam kotalardan ayırmak hangi yanlışı engeller?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 10 sandalye olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A · %46 = 5 / B · %33 = 3 / C · %21 = 2. Kesirli kotalar 4,6 / 3,3 / 2,1. Dağıtılan temsilci sayısı 10.",
        "explain": "En büyük nüfusla en büyük kesir aynı şey değildir, son sandalye için kesirler kullanılır."
      },
      {
        "title": "Dağıtılacak sandalye sayısı · 15 sandalye",
        "predict": "On beş sandalyede iki boş sandalye tek bölgeye verilir mi?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 15 sandalye olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A · %46 = 7 / B · %33 = 5 / C · %21 = 3. Kesirli kotalar 6,9 / 4,95 / 3,15. Dağıtılan temsilci sayısı 15.",
        "explain": "Her bölgenin yalnız bir kesirli artığı vardır; kalanlar birer kez değerlendirilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Kalan",
      "body": "Beş sandalyede ilk tam kısımlardan sonra hangi bölgenin kalanı en büyük? Kotalar 2,30, 1,65 ve 1,05’tir. Boş tek sandalye B’ye gider. Kesirli kotalar 2,3 / 1,65 / 1,05. Dağıtılan temsilci sayısı 5."
    },
    {
      "title": "Bağ çözme",
      "body": "On sandalyede kalanları tam kotalardan ayırmak hangi yanlışı engeller? En büyük nüfusla en büyük kesir aynı şey değildir, son sandalye için kesirler kullanılır. Kesirli kotalar 4,6 / 3,3 / 2,1. Dağıtılan temsilci sayısı 10."
    },
    {
      "title": "Temsil toplamı",
      "body": "On beş sandalyede iki boş sandalye tek bölgeye verilir mi? Her bölgenin yalnız bir kesirli artığı vardır; kalanlar birer kez değerlendirilir. Kesirli kotalar 6,9 / 4,95 / 3,15. Dağıtılan temsilci sayısı 15."
    }
  ],
  "worked": {
    "prompt": "On sandalye için ilk dağıtım ve kalan sandalyenin adresi nedir?",
    "steps": [
      "Kotalar 4,6, 3,3 ve 2,1 olur. Tam kısımlar 4 + 3 + 2 = 9 eder.",
      "Bir sandalye için 0,6, 0,3 ve 0,1 kalanlarını karşılaştır. En yüksek A’dadır."
    ],
    "result": "Son dağılım 5, 3 ve 2’dir. Her bölge alt veya üst tam kotasına ulaşır."
  },
  "misconceptions": [
    {
      "myth": "Her kotayı en yakına yuvarlamak toplamı da korur.",
      "truth": "Bağımsız yuvarlamalar toplamda eksik ya da fazla sandalye bırakabilir."
    },
    {
      "myth": "Son sandalyeyi en kalabalık bölge her zaman alır.",
      "truth": "Kararı belirleyen, ilk dağıtımdan sonra kalan kesirlerin sırasıdır."
    }
  ],
  "glossary": [
    {
      "term": "Kota",
      "definition": "Bir bölgenin nüfus payıyla sandalye sayısının çarpımı."
    },
    {
      "term": "Alt kota",
      "definition": "Kesirli kotanın aşağı yuvarlanmasıyla bulunan tam sayı."
    },
    {
      "term": "Kalan",
      "definition": "Kotanın tam kısmı ayrıldıktan sonra geriye kalan kesir."
    },
    {
      "term": "Bağ çözme",
      "definition": "Eşit değerler arasında kullanılan önceden bilinen kural."
    },
    {
      "term": "Temsil toplamı",
      "definition": "Tüm bölgelere ayrılan tam sandalye sayılarının toplamı."
    }
  ],
  "bridge": {
    "body": "Bir kulübün komitelerine sabit sayıda koltuk ayır. Payları önce bağımsız yuvarlayıp sonra en büyük kalanla dağıt, toplamın hangi yöntemde güvence altında kaldığını göster.",
    "topics": [
      "Kota",
      "Alt kota",
      "Kalan"
    ]
  },
  "quiz": [
    {
      "question": "Dağıtılacak sandalye sayısı → 5 sandalye. “A · %46” satırında hangi değeri bulursun?",
      "options": [
        "2 sandalye",
        "5 sandalye",
        "7 sandalye"
      ],
      "answer": 0,
      "explanation": "Kotalar 2,30, 1,65 ve 1,05’tir. Boş tek sandalye B’ye gider. Kesirli kotalar 2,3 / 1,65 / 1,05. Dağıtılan temsilci sayısı 5."
    },
    {
      "question": "Tam Sayılı Temsilde En Büyük Kalan örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Bağımsız yuvarlamalar toplamda eksik ya da fazla sandalye bırakabilir.",
        "Her kotayı en yakına yuvarlamak toplamı da korur.",
        "Son sandalyeyi en kalabalık bölge her zaman alır."
      ],
      "answer": 0,
      "explanation": "Bağımsız yuvarlamalar toplamda eksik ya da fazla sandalye bırakabilir. Bir dağılımın kotaların alt ve üst tam sayıları içinde kalması her temsil amacı için en iyi olduğu anlamına gelmez. Sandalye sayısı veya bölge nüfusları değiştiğinde aynı yöntem yeniden uygulanır. Buradaki örnek bir seçim mevzuatını temsil etmez."
    },
    {
      "question": "Dağıtılacak sandalye sayısı → 15 sandalye. “A · %46” satırında hangi değeri bulursun?",
      "options": [
        "2 sandalye",
        "7 sandalye",
        "5 sandalye"
      ],
      "answer": 1,
      "explanation": "Her bölgenin yalnız bir kesirli artığı vardır; kalanlar birer kez değerlendirilir. Kesirli kotalar 6,9 / 4,95 / 3,15. Dağıtılan temsilci sayısı 15."
    }
  ],
  "next": [
    {
      "href": "banzhaf-oy-gucu.html",
      "title": "Ağırlıklı Oylamada Banzhaf Gücü",
      "why": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?"
    },
    {
      "href": "lorenz-egrisi-ve-gini.html",
      "title": "Lorenz Eğrisi ve Gini Katsayısı",
      "why": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?"
    }
  ],
  "sources": [
    {
      "title": "ABD Nüfus Bürosu · Sandalye dağıtım yöntemleri",
      "url": "https://www.census.gov/about/history/historical-censuses-and-surveys/census-programs-surveys/decennial-census/methods.html",
      "note": "Hamilton yönteminde tam kotalardan sonra kalan sandalyelerin nasıl dağıtıldığını anlatır."
    },
    {
      "title": "ABD Nüfus Bürosu · Temsil dağıtımının tarihçesi",
      "url": "https://www.census.gov/topics/public-sector/congressional-apportionment/about/historical-perspective.html",
      "note": "Temsilci sayısına göre farklı paylaştırma yöntemlerinin tarihi kullanımını karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
