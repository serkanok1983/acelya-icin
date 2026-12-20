window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["terazi-kollarini-degistirme"] = {
  "predict": "Turkuaz taşı sağ kefeye alınca onu dengelemek için kaç gram gerekir? İlk tartıma göre artış mı, azalış mı, aynı sonuç mu bekliyorsun?",
  "transfer": {
    "prompt": "İki konumda 80 g ve 125 g ile denge sağlandı. Taş kaç gramdır?",
    "answer": "80 × 125 = 10.000 g². Karekökle 100 g bulurum. Aritmetik ortalama olan 102,5 g burada kol oranını gidermez."
  },
  "slug": "terazi-kollarini-degistirme",
  "title": "Terazide Kefeleri Değiştirmek",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir taş nasıl iki farklı ağırlıkla dengelenebilir? Sol kolu 15 cm yap. Taşı karşıya alıp iki değeri oku. Sonra kolları eşitle.",
  "hook": "Bir taş nasıl iki farklı ağırlıkla dengelenebilir? Bir taşı terazinin sol kefesine koydun. Sağdaki ağırlıkları değiştire değiştire dengeye geldin. Şimdi taşı sağa, bütün ağırlıkları sola geçir. Kirişin yine yatay kalacağına emin misin?",
  "bigIdea": "Terazi dengedeyken her kütlenin kendi kol uzunluğuyla çarpımı iki yanda eşittir. Kolların etkisini ayırmak için ters yerleşimlerdeki denge kütlelerinin geometrik ortalamasını al.",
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
    },
    {
      "heading": "Neden çarpıp kök alıyoruz?",
      "body": "Sol kolun sağ kola oranı r ise m kütleli taş soldayken karşı kefeye m × r gerekir. Taş sağa geçince m/r yeterlidir. İki değeri çarptığında oran sadeleşir ve m² kalır. Pozitif karekökü almak taşın kütlesini verir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Aynı taş iki kefede</strong>",
        "Bir taş soldayken 90 g, sağdayken 160 g ile dengeleniyor. Taşın kütlesi ve sol kolun sağ kola oranı nedir?",
        "İki denge kütlesinin çarpımı 90 × 160 = 14.400 g². Pozitif karekök 120 g verir.",
        "Sol kefedeki 120 gramı sağda 90 gram dengeliyorsa sol kolun sağa oranı 90 / 120 = 0,75’tir.",
        "Taşı sağ kefeye alıp hesabı doğrula. Sol kefede 120 / 0,75 = 160 gram gerekiyor.",
        "Taş 120 gramdır. Sol kol, sağ kolun dörtte üçü uzunluğundadır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#destegin-yeri\">Kefeleri değiştir, iki kez dengele</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kefeleri değiştir, iki kez dengele",
        "id": "deney-destegin-yeri",
        "predict": "Sol kol sağdan uzunsa taşı sola koyduğunda karşı kefeye daha çok mu daha az mı ağırlık gerekir?",
        "do": "Sol kolu 15 cm yap. Taşı karşıya alıp iki değeri oku. Sonra kolları eşitle.",
        "observe": "Uzun kolda taş varken daha büyük karşı ağırlık gerekir. Eşit kollarda iki tartım da 100 gramdır.",
        "explain": "Sarı kütle dengeyi kurar. Hesapta boş kefelerin dengeli, kolların sabit ve sürtünmenin önemsiz olduğunu varsayıyoruz. Ekran değerleri yuvarlanır."
      },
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
    "title": "Uzun kolun avantajı",
    "prompt": "Sol kol 15, sağ kol 10 cm. Soldaki 100 gramlık taşı kaç gram dengeler?",
    "steps": [
      "Sol tarafta 100 × 15 = 1.500 g·cm bulursun.",
      "Sağda 1.500 ÷ 10 = 150 g gerekir.",
      "Taşı sağa koyarsan solda 1.000 ÷ 15 = 66⅔ g yeter."
    ],
    "result": "150 × 66⅔ = 10.000 g². Karekökünü alınca taşın 100 gramını geri bulursun."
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
      "question": "Kol boyları farklıyken iki denge kütlesini nasıl birleştirirsin?",
      "options": [
        "Toplayıp ikiye bölerim",
        "Farkı alıp mutlak değerini bulurum",
        "Çarpıp karekök alırım"
      ],
      "answer": 2,
      "explanation": "Bir tartımda çarpan olan kol oranı ötekinde bölen olur. Çarpımda oran sadeleşir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir taş nasıl iki farklı ağırlıkla dengelenebilir?",
    "intro": "Bir taşı terazinin sol kefesine koydun. Sağdaki ağırlıkları değiştire değiştire dengeye geldin. Şimdi taşı sağa, bütün ağırlıkları sola geçir. Kirişin yine yatay kalacağına emin misin?",
    "lens": "Taşın desteğe uzaklığını izle. Kısa kola geçtiğinde karşı ağırlığın nasıl değiştiğine bak.",
    "practice": "İki dengeyi bir araya getir",
    "takeaway": "Terazi dengedeyken her kütlenin kendi kol uzunluğuyla çarpımı iki yanda eşittir. Kolların etkisini ayırmak için ters yerleşimlerdeki denge kütlelerinin geometrik ortalamasını al."
  },
  "moments": {
    "1": {
      "at": 940,
      "question": "Taşın tarafı değiştiği hâlde karşı kefede neden yine 100 g var?",
      "description": "İki kolun da uzunluğu 10 cm. Dönme etkisini eşitlemek için iki tarafta eşit kütle gerekiyor."
    },
    "1,2": {
      "at": 100,
      "question": "İlk dengede neden 100 gramdan fazla karşı ağırlık var?",
      "description": "Turkuaz taş desteğe 12 cm, karşı ağırlık 10 cm uzakta. Eşit dönme etkisi için karşı tarafa 120 g gerekiyor."
    }
  }
};
