window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["terazi-kollarini-degistirme"] = {
  "predict": "Turkuaz taşı sağ kefeye alınca onu dengelemek için kaç gram gerekir? İlk tartıma göre artış mı, azalış mı, aynı sonuç mu bekliyorsun?",
  "transfer": {
    "prompt": "Bir müze parçasını terazinin bir kefesine koyduğunda 80 gramla, diğerine koyduğunda 125 gramla denge sağlanıyor. Boşken dengedeki terazinin kolları sabitse parçanın kütlesi kaç gramdır?",
    "answer": "Kefeleri değiştirdiğinde bir tartımda kütleyi büyüten kol oranı, ötekinde aynı oranda küçültür. Bu yüzden iki ölçümün çarpımı gerçek kütlenin karesidir. 80 ile 125’in çarpımının karekökünü alırsan 100 gram bulursun."
  },
  "slug": "terazi-kollarini-degistirme",
  "title": "Terazide Kefeleri Değiştirmek",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kolları eşit olmayan bir terazide aynı taşı iki kefede sırayla tart. İki farklı ölçümden taşın gerçek kütlesini nasıl bulursun?",
  "hook": "Bir taş, terazinin sol kefesinde 120 gramla dengeleniyor. Sağa taşıyınca bu kez 84 gram bile fazla geliyor. Taşın kütlesini bulmak için hangi iki sayıyı çarparsın? Terazinin boşken dengede olduğunu biliyorsun.",
  "bigIdea": "Dengeyi belirleyen, kuvvet ile kuvvet kolunun çarpımıdır. Taşı öteki kefeye alınca ilk tartımda kütleyi çarpan kol oranı ikinci tartımda bölen olur. İki denge kütlesini çarpıp karekökünü aldığında taşın kütlesi kalır.",
  "story": [
    "Bir terazinin iki kefesini boşken dengeye getir. Destek tam ortada olmak zorunda mı? Kol uzunlukları farklıysa aynı kütle uzun kolun ucunda daha büyük bir döndürme etkisi yaratır. Bunu bir kapıyı açarken de hissedebilirsin. Menteşeye yakın bir noktadan itmekle kolu tutup itmenin etkisi farklıdır.",
    "Sol kolu 12 cm, sağ kolu 10 cm düşün. Taşı sol kefeye koyduğunda sağdaki kısa kolu telafi etmek için daha fazla ağırlık gerekir. Taşı sağa alınca bu kez karşı ağırlık uzun kolda kalır. İlk okumadaki fazlalığı ikinci okumadaki eksiklikle nasıl birleştireceksin?"
  ],
  "core": [
    {
      "heading": "Dönme etkisi",
      "body": "Yatay kirişte her kütlenin ağırlığı aşağı doğru etkir. Desteğe uzaklık iki katına çıkarsa aynı kuvvet iki kat döndürme etkisi yaratır. Dengeyi bulurken iki tarafta da aynı olan yerçekimi ivmesini sadeleştirebilirsin."
    },
    {
      "heading": "İki yönlü tartım",
      "body": "Sol kolun uzunluğunu sağınkine bölüp bu orana k diyelim. Kütlesi m olan taş soldayken karşı kefede m × k gerekir. Taş sağdayken karşı kefedeki kütle m / k olur."
    },
    {
      "heading": "Oranı nasıl elersin?",
      "body": "İlk ve ikinci değerleri çarptığında (m × k) × (m / k) = m² elde edersin. Kütle pozitif olduğu için karekök alabilirsin. Ölçümlerin bu şekilde birleştirilmesine geometrik ortalama denir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Terazinin kol oranını değiştir</a>. Her ayarda üst ve alt çizimde aynı taş var. Destek noktası ile taş arasındaki mesafeyi karşılaştır.",
    "experiments": [
      {
        "id": "deney-kisa-kol",
        "title": "Sol kol kısa",
        "predict": "Sol kol sağın 0,8 katıysa sol kefedeki 100 gramlık taşı sağda kaç gram dengeler?",
        "do": "Oranı 0,8’e getir. Önce taşı solda, sonra sağda gösteren düzeneği oku.",
        "observe": "Taş soldayken sağda 80 g, sağdayken solda 125 g gerekir.",
        "explain": "Sol kol kısaldığı için soldaki bir gramın etkisi daha azdır. 100 × 0,8 = 80 ve 100 / 0,8 = 125 olur."
      },
      {
        "id": "deney-esit-kollar",
        "title": "Destek ortada",
        "predict": "İki tartımın eşit çıktığı ayarda destek noktasını nerede görmeyi beklersin?",
        "do": "Kol oranını 1 yap. Her kefenin desteğe uzaklığına bak.",
        "observe": "Destek ortadadır. İki yerleşimde de karşı kütle 100 g olur.",
        "explain": "Her iki tartımda da moment kolları eşit. Geometrik ortalamanın iki çarpanı bu kez aynı."
      },
      {
        "id": "deney-uzun-kol",
        "title": "Sol kol uzun",
        "predict": "Oranı 0,8’den 1,25’e geçirirsen iki tartımın hangileri yer değiştirir?",
        "do": "Oranı 1,25 yap. Taş soldayken ve sağdayken gereken kütleleri sırasıyla yaz.",
        "observe": "Bu kez önce 125 g, sonra 80 g görülür. Hesaplanan taş kütlesi yine 100 g.",
        "explain": "1,25 ile 0,8 birbirinin çarpmaya göre tersidir. İlk ayardaki iki değer yer değiştirir. Çarpımları 10.000 g² kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Neden toplayıp ikiye bölmedik?",
      "body": "80 ve 125’in aritmetik ortalaması 102,5. İkinin toplamında 20 gramlık eksikle 25 gramlık fazlalık birbirini götürmez. Çarpımda ise 0,8 ve 1,25 tam olarak sadeleşir."
    },
    {
      "title": "Kol oranını da bul",
      "body": "Taş soldayken 125 g, sağdayken 80 g gerekiyorsa iki değeri birbirine böl. Bölüm k² olur. √(125/80) = 1,25 sonucu sol kolun sağdan dörtte bir daha uzun olduğunu söyler."
    },
    {
      "title": "Destek oynarsa",
      "body": "İlk tartımdan sonra desteği kaydırdığını düşün. İlk çarpanda k₁, ikincide 1/k₂ kalır. Kütleyi kurtaran sadeleştirme ancak iki oran aynı olduğunda gerçekleşir."
    }
  ],
  "worked": {
    "title": "Aynı taş iki kefede",
    "prompt": "Bir taş soldayken 90 g, sağdayken 160 g ile dengeleniyor. Taşın kütlesi ve sol kolun sağ kola oranı nedir?",
    "steps": [
      "İki denge kütlesinin çarpımı 90 × 160 = 14.400 g². Pozitif karekök 120 g verir.",
      "Sol kefedeki 120 gramı sağda 90 gram dengeliyorsa sol kolun sağa oranı 90 / 120 = 0,75’tir.",
      "Taşı sağ kefeye alıp hesabı doğrula. Sol kefede 120 / 0,75 = 160 gram gerekiyor."
    ],
    "result": "Taş 120 gramdır. Sol kol, sağ kolun dörtte üçü uzunluğundadır."
  },
  "misconceptions": [
    {
      "myth": "İki tartımın aritmetik ortalaması her zaman gerçek kütledir.",
      "truth": "90 g ve 160 g için bu işlem 125 g verir. İki moment eşitliğini birden sağlayan değer 120 gramdır."
    },
    {
      "myth": "Yer değiştirme her ölçüm hatasını giderir.",
      "truth": "Boş terazi dengede olmalı, kollar tartımlar arasında değişmemeli ve sürtünme ihmal edilebilmelidir. Sabit bir sıfır hatasını çarpım yöntemiyle gideremezsin."
    }
  ],
  "glossary": [
    {
      "term": "Denge momenti",
      "definition": "Kuvvetin dönme eksenine göre dik uzaklığıyla çarpımının karşılıklı dengelendiği durum."
    },
    {
      "term": "Kol oranı",
      "definition": "Terazinin iki etkin moment kolu uzunluğunun birbirine bölümü."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "İki pozitif değerin çarpımının pozitif karekökü."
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
      "Sürtünmeyi sınamak için aynı dengeye, karşı kefeye yük ekleyerek ve kefeden yük çıkararak iki yönden yaklaş. Bu iki yaklaşım farklı sonuç verirse yalnız kol oranını düzelten geometrik ortalama bütün düzeneği açıklamaya yetmez."
    ],
    "topics": [
      "Denge momenti",
      "Kol oranı",
      "Geometrik ortalama"
    ]
  },
  "quiz": [
    {
      "question": "İki dengeleyen kütle 125 ve 80 g çıkarsa hangi işlem kol oranını giderir?",
      "options": [
        "Farkı ikiye bölmek",
        "Sayıların toplamını kullanmak",
        "Çarpımın karekökünü almak"
      ],
      "answer": 2,
      "explanation": "Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir."
    },
    {
      "question": "Kol oranı tam 1 olduğunda iki yönün okumaları nasıldır?",
      "options": [
        "İkisi de nesnenin kütlesine eşittir",
        "Biri nesnenin iki katıdır",
        "Çarpımları sıfırdır"
      ],
      "answer": 0,
      "explanation": "Eşit kollarda her iki moment dengesinde de karşı kefede aynı kütle gerekir."
    },
    {
      "question": "Kefeler değişirken kol uzunluğu da değişirse hangi varsayım bozulur?",
      "options": [
        "Karekökün pozitif alınması",
        "İki tartımda aynı k oranının kullanılması",
        "Kütle biriminin gram olması"
      ],
      "answer": 1,
      "explanation": "İki farklı kol oranı kullanılırsa çarpımda oranların bölümü kalır."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Denge momenti ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Kol oranı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
      "title": "SciPy · Geometric mean",
      "note": "Pozitif çarpanların geometrik ortalamasını tanımlar."
    }
  ],
  "revision": "Aralık 2026"
};
