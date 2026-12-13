window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapida-binis-ve-durus"] = {
  "slug": "kapida-binis-ve-durus",
  "predict": "Son yolcu kaçıncı saniyede biner, kapı işlemleriyle toplam duruş ne kadar sürer?",
  "transfer": {
    "prompt": "Bir salonun iki girişinde 12 kişi bekliyor. Bir görevli bilet başına bir saniye, öteki iki saniye harcıyor. Her iki sırayı da aynı anda bitirmek için kaç kişiyi hızlı görevliye yönlendirirsin?",
    "answer": "Hızlı görevliye sekiz, diğerine dört kişi gönderirsen ikisi de sekiz saniyede bitirir. Eşit bölüşseler yavaş görevlinin sırası 12 saniye sürerdi."
  },
  "title": "İki Kapıda Biniş Süresi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı yirmi dört yolcu iki kapıya dağıldığında araç ne zaman hareket edebilir? İki paralel kapı kullanıldığında araç, son yolcuyu geçiren kapıyı bekler.",
  "hook": "Aynı yirmi dört yolcu iki kapıya dağıldığında araç ne zaman hareket edebilir? Durakta 24 yolcu hazır bekliyor.",
  "bigIdea": "İki paralel kapı kullanıldığında araç, son yolcuyu geçiren kapıyı bekler. Toplam yolcu sayısı değişmese bile en uzun sırayı kısaltmak duruşu kısaltır.",
  "story": [
    "Durakta 24 yolcu hazır bekliyor. Her kapıdan iki saniyede bir yolcu geçiyor. Kapıyı açıp kapatma için ortak dört saniye ekleniyor. Bir düzende iki kapı, diğerinde yalnız bir kapı binişe ayrılmış. Ön kapı boş kalırsa iki kapılı düzen ne kazandırır?",
    "Bir terminalde iki kapıdan geçiş hızları farklıysa yalnız sıra uzunluğunu kaydetmek hangi gecikmeyi gizler? İniş yapan yolcular ve kart okuma hataları yoktur. Kapı başına işlem süresi eşittir; bu varsayım bozulursa iki eşit sıra aynı anda bitmeyebilir. Yirmi dört kişi ön kapıya yönelirse ilk değerler neden geri gelir?"
  ],
  "core": [
    {
      "heading": "Duruş süresi",
      "body": "Durakta yolcu alışverişi için harcanan toplam zaman. İki paralel kapı kullanıldığında araç, son yolcuyu geçiren kapıyı bekler. Toplam yolcu sayısı değişmese bile en uzun sırayı kısaltmak duruşu kısaltır.",
      "formula": "Paralel duruş = 4 + 2 × en büyük(x, 24 − x). Tek kapıda duruş = 4 + 2 × 24 saniye."
    },
    {
      "heading": "İki kuyruğun bitişi",
      "body": "İki sıranın bitiş süreleri toplanmaz. Araç bunların büyük olanına ortak süreyi ekler. Ön kapıda on iki kişi olduğunda arkada da on iki kişi vardır. İki sıra aynı anda 24 saniyede biter. Ortak süre eklenince araç 28 saniyede hazırdır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "İniş yapan yolcular ve kart okuma hataları yoktur. Kapı başına işlem süresi eşittir; bu varsayım bozulursa iki eşit sıra aynı anda bitmeyebilir. Kapılar kaç yolcuya hizmet verirse versin bir kez eklenen süre."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İki Kapıda Biniş Süresi grafiğine dön</a>. Yatay eksen ön kapıdaki yolcu (kişi), düşey eksen sn. Kesikli çizgi Tek kapı açık durumunu gösterir.",
    "experiments": [
      {
        "title": "Boş duran kapı",
        "predict": "Ön kapı boş kalırsa iki kapılı düzen ne kazandırır?",
        "do": "“Ön kapıdaki yolcu” sürgüsünde 0 kişi değerini seç. İki kapı birlikte ile Tek kapı açık satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ön kapıdaki yolcu 0 kişi değerinde İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur.",
        "explain": "Bir kapı boş kalınca bütün yolcular aynı hizmet noktasından geçer ve paralel seçenek tek kapıyla eşitlenir."
      },
      {
        "title": "İki kuyruğun bitişi",
        "predict": "Dengeli kuyrukta hangi süre iki kapı arasında bölünmez?",
        "do": "“Ön kapıdaki yolcu” sürgüsünde 12 kişi değerini seç. İki kapı birlikte ile Tek kapı açık satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ön kapıdaki yolcu 12 kişi değerinde İki kapı birlikte için 28 sn, Tek kapı açık için 52 sn okunur.",
        "explain": "İki sıranın bitiş süreleri toplanmaz. Araç bunların büyük olanına ortak süreyi ekler."
      },
      {
        "title": "Tek tarafa yığılma",
        "predict": "Yirmi dört kişi ön kapıya yönelirse ilk değerler neden geri gelir?",
        "do": "“Ön kapıdaki yolcu” sürgüsünde 24 kişi değerini seç. İki kapı birlikte ile Tek kapı açık satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ön kapıdaki yolcu 24 kişi değerinde İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur.",
        "explain": "Grafiğin simetrisi ön ve arka kapının modelde aynı hızla çalışmasından kaynaklanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Boş duran kapı",
      "body": "Bir kapı boş kalınca bütün yolcular aynı hizmet noktasından geçer ve paralel seçenek tek kapıyla eşitlenir. İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur."
    },
    {
      "title": "İki kuyruğun bitişi",
      "body": "İki sıranın bitiş süreleri toplanmaz. Araç bunların büyük olanına ortak süreyi ekler. İki kapı birlikte için 28 sn, Tek kapı açık için 52 sn okunur."
    },
    {
      "title": "Tek tarafa yığılma",
      "body": "Grafiğin simetrisi ön ve arka kapının modelde aynı hızla çalışmasından kaynaklanır. İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur."
    }
  ],
  "worked": {
    "title": "İki kuyruğun bitişi",
    "prompt": "Durakta 24 yolcu hazır bekliyor. Her kapıdan iki saniyede bir yolcu geçiyor. Kapıyı açıp kapatma için ortak dört saniye ekleniyor. Bir düzende iki kapı, diğerinde yalnız bir kapı binişe ayrılmış. Ön kapıdaki yolcu 12 kişi için İki kapı birlikte ve Tek kapı açık değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Ön kapıdaki yolcu 12 kişi için iki durumu aynı birimle yaz. Paralel duruş = 4 + 2 × en büyük(x, 24 − x). Tek kapıda duruş = 4 + 2 × 24 saniye.",
      "Ön kapıda on iki kişi olduğunda arkada da on iki kişi vardır. İki sıra aynı anda 24 saniyede biter. Ortak süre eklenince araç 28 saniyede hazırdır.",
      "Çizelgenin 12 kişi satırında hesabı denetle. İki kapı birlikte için 28 sn, Tek kapı açık için 52 sn okunur."
    ],
    "result": "İki kapı birlikte için 28 sn, Tek kapı açık için 52 sn okunur. İki sıranın bitiş süreleri toplanmaz. Araç bunların büyük olanına ortak süreyi ekler."
  },
  "misconceptions": [
    {
      "myth": "İki kapı duruşu her zaman yarıya indirir.",
      "truth": "Kapılardan biri boş kalırsa paralel çalışma gerçekleşmez."
    },
    {
      "myth": "Dört saniyeyi her yolcuya ekleriz.",
      "truth": "Sabit açma ve kapama süresi her duruşta sadece bir kez eklenir."
    }
  ],
  "glossary": [
    {
      "term": "Duruş süresi",
      "definition": "Durakta yolcu alışverişi için harcanan toplam zaman."
    },
    {
      "term": "Paralel işlem",
      "definition": "İki yolcu grubunun ayrı kapılardan eşzamanlı geçmesi."
    },
    {
      "term": "Darboğaz",
      "definition": "Bütün işlemin bitişini belirleyen en yavaş kol."
    },
    {
      "term": "İşlem süresi",
      "definition": "Bir yolcunun kapıdan geçmesi için ayrılan zaman."
    },
    {
      "term": "Ortak süre",
      "definition": "Kapılar kaç yolcuya hizmet verirse versin bir kez eklenen süre."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir terminalde iki kapıdan geçiş hızları farklıysa yalnız sıra uzunluğunu kaydetmek hangi gecikmeyi gizler? İniş yapan yolcular ve kart okuma hataları yoktur. Kapı başına işlem süresi eşittir; bu varsayım bozulursa iki eşit sıra aynı anda bitmeyebilir."
    ],
    "topics": [
      "Duruş süresi",
      "Darboğaz",
      "Ortak süre"
    ]
  },
  "quiz": [
    {
      "question": "Sırayı bir kişiden diğer kapıya aktarmak ne zaman duruşu azaltabilir?",
      "options": [
        "Daha uzun sıradan kısa sıraya geçişte",
        "İki sıra uzunluğundan bağımsız olarak",
        "Yalnız açma süresi sıfırken"
      ],
      "answer": 0,
      "explanation": "İki paralel kapı kullanıldığında araç, son yolcuyu geçiren kapıyı bekler. Toplam yolcu sayısı değişmese bile en uzun sırayı kısaltmak duruşu kısaltır. İki sıranın bitiş süreleri toplanmaz. Araç bunların büyük olanına ortak süreyi ekler."
    },
    {
      "question": "İki Kapıda Biniş Süresi örneğinde Ön kapıdaki yolcu 0 kişi iken “Tek kapı açık” için hangi değer elde edilir?",
      "options": [
        "52 sn",
        "78 sn",
        "130 sn"
      ],
      "answer": 0,
      "explanation": "Paralel duruş = 4 + 2 × en büyük(x, 24 − x). Tek kapıda duruş = 4 + 2 × 24 saniye. İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur."
    },
    {
      "question": "İki Kapıda Biniş Süresi örneğinde Ön kapıdaki yolcu 24 kişi iken “İki kapı birlikte” için hangi değer elde edilir?",
      "options": [
        "52 sn",
        "78 sn",
        "130 sn"
      ],
      "answer": 0,
      "explanation": "Paralel duruş = 4 + 2 × en büyük(x, 24 − x). Tek kapıda duruş = 4 + 2 × 24 saniye. İki kapı birlikte için 52 sn, Tek kapı açık için 52 sn okunur."
    }
  ],
  "next": [
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Kuyruk Hangi Hızda Büyür? dersindeki örneği bu çalışmada kullandığın duruş süresi kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın duruş süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "NACTO · Biniş düzeni",
      "url": "https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/fares-boarding/",
      "note": "Yolcunun araca biniş biçiminin durakta geçirilen süreye etkisini inceler."
    },
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
