window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["en-buyuk-kalan-yontemi"] = {
  "slug": "en-buyuk-kalan-yontemi",
  "predict": "Tam kotalar dağıtıldıktan sonra hangi gruplara birer ek koltuk düşecek?",
  "transfer": {
    "prompt": "Kurul beş kişiye inerse aynı bir puanlık hareket dağılımı değiştirir mi?",
    "answer": "Başlangıçta kalanlar 0,30 ile 0,65 ve 0,05. Sonra 0,25 ile 0,70 ve 0,05 olur. Tek ek sandalyeyi iki durumda da B alır. Dağılım 2, 2, 1 olarak kalır."
  },
  "title": "Tam Sayılı Temsilde En Büyük Kalan",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir puanlık oy farkıyla nasıl olur da bir sandalye el değiştirir? Sekiz kişilik kurul seç. A’nın oy payını %46’dan %45’e düşürürken sağdaki şeritleri izle.",
  "hook": "Bir puanlık oy farkıyla nasıl olur da bir sandalye el değiştirir? Sekiz sandalyeli bir kurulda iki sandalye hâlâ boş. A ve C’nin kesirli payları aynı, B hemen arkalarında. A’dan B’ye bir yüzde puanlık oy aktarınca hangi iki gruba ek sandalye düşer?",
  "bigIdea": "En büyük kalan yönteminde her grup önce kotasının tam kısmını alır. Boş sandalyeler kesirli payı en büyük gruptan başlayarak birer birer dağıtılır.",
  "story": [
    "Üç bölgenin nüfus payları yüzde 46, 33 ve 21. Kurul için seçtiğin sandalye sayısını önce bu paylarla çarp. Sonucun tam kısmı verildikten sonra boş sandalyelerin hangi bölgeye gitmesi gerektiğine kalan kesirler karar verir.",
    "Bir dağılımın kotaların alt ve üst tam sayıları içinde kalması her temsil amacı için en iyi olduğu anlamına gelmez. Sandalye sayısı veya bölge nüfusları değiştiğinde aynı yöntem yeniden uygulanır. Buradaki örnek bir seçim mevzuatını temsil etmez.",
    "Üç mahallenin ortak kurulundaki beş sandalyeyi yerlerine taşıdık. Mahallelerin nüfuslarına göre hazırlanan çizelgede küsuratlı sayılar görünüyordu. Kâğıtta kalan parçaları toplayınca eksik sandalyeyi bulduk. Fakat sandalye üzerinde kimin oturacağını hangi sırayla belirleyeceğiz?"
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
    },
    {
      "heading": "Bir puanın etkisi",
      "body": "Sekiz sandalyeli kurulda bir yüzde puanlık oy 8 × 0,01 = 0,08 sandalye eder. Tam kısmı geçmeden de kesirlerin sırası değişebilir. İki grup son yer için tam eşitse önceden belirlenmiş bir karar kuralı gerekir. Burada harf sırasını kullanıyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>On sandalye, üç bölge</strong>",
        "On sandalye için ilk dağıtım ve kalan sandalyenin adresi nedir?",
        "Kotalar 4,6, 3,3 ve 2,1 olur. Tam kısımlar 4 + 3 + 2 = 9 eder.",
        "Bir sandalye için 0,6, 0,3 ve 0,1 kalanlarını karşılaştır. En yüksek A’dadır.",
        "Son dağılım 5, 3 ve 2’dir. Her bölge alt veya üst tam kotasına ulaşır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#kesir-yarisi\">Son sandalyeyi kime verirsin?</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Son sandalyeyi kime verirsin?",
        "id": "deney-kesir-yarisi",
        "predict": "Sekiz sandalyede A bir yüzde puan kaybettiğinde tam kotası değişmeden sandalye kaybedebilir mi?",
        "do": "Sekiz kişilik kurul seç. A’nın oy payını %46’dan %45’e düşürürken sağdaki şeritleri izle.",
        "observe": "Yeşil sandalyeler değişmeden A’nın sarı sandalyesi B’ye geçer.",
        "explain": "Solda yeşil kutular tam kotaları, sarılar ek yerleri gösterir. Sağda her şeridin tam genişliği bir sandalyedir."
      },
      {
        "title": "Dağıtılacak sandalye sayısı · 5 sandalye",
        "predict": "Beş sandalyede ilk tam kısımlardan sonra hangi bölgenin kalanı en büyük?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 5 sandalye olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A · %46 = 2 / B · %33 = 2 / C · %21 = 1. Kesirli kotalar 2,3 / 1,65 / 1,05. Dağıtılan temsilci sayısı 5.",
        "explain": "Kotalar 2,30, 1,65 ve 1,05’tir. Boş tek sandalye B’ye gider.",
        "id": "deney-dagitilacak-sandalye-sayisi-5-sandalye"
      },
      {
        "title": "Dağıtılacak sandalye sayısı · 10 sandalye",
        "predict": "On sandalyede kalanları tam kotalardan ayırmak hangi yanlışı engeller?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 10 sandalye olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A · %46 = 5 / B · %33 = 3 / C · %21 = 2. Kesirli kotalar 4,6 / 3,3 / 2,1. Dağıtılan temsilci sayısı 10.",
        "explain": "En büyük nüfusla en büyük kesir aynı şey değildir, son sandalye için kesirler kullanılır.",
        "id": "deney-dagitilacak-sandalye-sayisi-10-sandalye"
      },
      {
        "title": "Dağıtılacak sandalye sayısı · 15 sandalye",
        "predict": "On beş sandalyede iki boş sandalye tek bölgeye verilir mi?",
        "do": "“Dağıtılacak sandalye sayısı” ayarını 15 sandalye olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A · %46 = 7 / B · %33 = 5 / C · %21 = 3. Kesirli kotalar 6,9 / 4,95 / 3,15. Dağıtılan temsilci sayısı 15.",
        "explain": "Her bölgenin yalnız bir kesirli artığı vardır; kalanlar birer kez değerlendirilir.",
        "id": "deney-dagitilacak-sandalye-sayisi-15-sandalye"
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
    "title": "İki sandalye için üç aday",
    "prompt": "Oylar %46, %33 ve %21. Sekiz sandalye için A’dan B’ye bir puan geçerse ne olur?",
    "steps": [
      "İlk kotalar 3,68 ile 2,64 ve 1,68 olur. A ile C birer ek yer alır.",
      "Yeni oylar %45, %34 ve %21. Kotalar 3,60 ile 2,72 ve 1,68 olur.",
      "Tam kısımlar yine 3, 2 ve 1. Bu kez en büyük iki kalan B ile C’de."
    ],
    "result": "Dağılım 4, 2, 2’den 3, 3, 2’ye geçer. C’nin 0,68’lik kalanı iki kez de sandalye kazanır."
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
      "question": "İki grup en büyük kalanı paylaşıyor. İki boş yer varsa aralarında seçim gerekir mi?",
      "options": [
        "Hayır, ikisi de yer alır",
        "Evet, bir grup iki yeri alır",
        "Evet, her iki grup da elenir"
      ],
      "answer": 0,
      "explanation": "Eşitlik ancak son yer için yarışanların sayısı boş yerden fazlaysa bir seçim gerektirir."
    },
    {
      "question": "Tam kotaları dağıtıp kalan koltukları ayrıca saymanın gerekçesi nedir?",
      "options": [
        "Bağımsız yuvarlamalar toplamda eksik ya da fazla sandalye bırakabilir.",
        "Her kotayı en yakına yuvarlamak toplamı da korur.",
        "Son sandalyeyi en kalabalık bölge her zaman alır."
      ],
      "answer": 0,
      "explanation": "Üç grup eşit oy aldıysa beş kişilik bir kurulda grup başına 1,67 sandalye düşer. Her gruba ikişer yer verirsen beş kişilik kurula altı kişi seçersin."
    },
    {
      "question": "A, B ve C’nin payları %46, %33 ve %21. On beş sandalyenin kaçı A’ya gider?",
      "options": [
        "2 sandalye",
        "7 sandalye",
        "5 sandalye"
      ],
      "answer": 1,
      "explanation": "Kotalar 6,90 ile 4,95 ve 3,15. Tam kısımların toplamı 13 eder. Kalan iki sandalye 0,95’le B’ye ve 0,90’la A’ya gider. A’nın sandalye sayısı 6 + 1 = 7 olur."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir puanlık oy farkıyla nasıl olur da bir sandalye el değiştirir?",
    "intro": "Sekiz sandalyeli bir kurulda iki sandalye hâlâ boş. A ve C’nin kesirli payları aynı, B hemen arkalarında. A’dan B’ye bir yüzde puanlık oy aktarınca hangi iki gruba ek sandalye düşer?",
    "lens": "Tam koltuklar yerleştikten sonra sağdaki kesirli şeritleri karşılaştır. Altın renge dönüşecek şeritleri kaç boş koltuk belirliyor?",
    "practice": "Kalanları sırala",
    "takeaway": "En büyük kalan yönteminde her grup önce kotasının tam kısmını alır. Boş sandalyeler kesirli payı en büyük gruptan başlayarak birer birer dağıtılır."
  },
  "moments": {
    "5": {
      "at": 660,
      "question": "Beş sandalyede tam kotalardan sonra hangi kalan en büyük?",
      "description": "0,65’lik B kalanı, A’nın 0,30 ve C’nin 0,05 değerlerini geçer."
    },
    "8": {
      "at": 660,
      "question": "Sekiz sandalyede iki eşit kalan bir çekiliş gerektirir mi?",
      "description": "İki sandalye var. 0,68’lik A ve C kalanlarının ikisi de birer sandalye alabilir."
    }
  }
};
