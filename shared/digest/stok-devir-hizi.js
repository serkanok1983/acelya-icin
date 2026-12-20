window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["stok-devir-hizi"] = {
  "slug": "stok-devir-hizi",
  "predict": "Dükkânın bir yıllık satış maliyeti ortalama stok değerinin kaç katı olacak?",
  "transfer": {
    "prompt": "Orta stok 40’a inerse başlangıç ve bitiş yine 60 iken devir nasıl değişir?",
    "answer": "Ortalama 50 birime iner. Aynı 600 birimlik satış maliyeti için devir 12’ye yükselir."
  },
  "title": "Stok Devir Hızı ve Stokta Kalma Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yılın ilk ve son günündeki aynı iki fotoğraf neyi saklar? Son stoku 60 yap. Orta stoku 60’tan 100’e çıkarırken iki yatay çizgiyi karşılaştır.",
  "hook": "Yılın ilk ve son günündeki aynı iki fotoğraf neyi saklar? Ocakta ve aralık sonunda rafta altmışar kutu var. Bir dükkân yazın deposunu doldurmuş, öteki yıl boyunca aynı sayıda kutu tutmuş. Hangi dükkânın daha çok mal beklettiğini iki fotoğraftan göremezsin.",
  "bigIdea": "Devir hızı, satılan malın dönem maliyetinin ortalama stok değerine bölümüdür. İki tarih arasındaki büyük dalgalanmalar uçlardan yapılan tahmini değiştirebilir.",
  "story": [
    "Bir dükkânın dönem başı stoku maliyetle 60 birim, yılda satılan malların maliyeti 600 birimdir. Son stoku seçtiğinde iki uç değerin ortalaması üzerinden devir ve yaklaşık stok günü hesaplanır. Kapanış 40’a inerse ortalama stok 40 mı olur?",
    "Sadece ilk ve son tarihin ortalaması mevsimsel dalgaları saklayabilir. Stok sık tükendiği için devir yükselmiş olabilir. Bu yüzden daha yüksek oranı hemen daha iyi hizmet veya daha yüksek kârlılık diye yorumlamak yanıltıcıdır."
  ],
  "core": [
    {
      "heading": "Devir hızı",
      "body": "Satılan malın dönem maliyetinin ortalama stoka oranı. Pay ve paydanın değerleme temeli aynı olmalıdır. Satılan malın maliyetini maliyetle ölçülen ortalama stoka bölmek bir yıl içindeki çevrim sayısını verir. Gün karşılığı aynı yılın gün sayısının bu devre bölünmesidir."
    },
    {
      "heading": "Stok günü",
      "body": "Dönem gün sayısının aynı döneme ait devir hızına bölümü. Başlangıç ve kapanış aynı olduğundan iki uç nokta ortalaması 60 birimdir. 600 / 60 = 10 devir çıkar. 365 günlük yılı on devre böl."
    },
    {
      "heading": "Satılan mal maliyeti",
      "body": "Satışı gerçekleşen malların maliyet değeri. Satılan mal maliyeti sabitken ortalama stok büyüyen payda olur. Sadece ilk ve son tarihin ortalaması mevsimsel dalgaları saklayabilir. Stok sık tükendiği için devir yükselmiş olabilir. Bu yüzden daha yüksek oranı hemen daha iyi hizmet veya daha yüksek kârlılık diye yorumlamak yanıltıcıdır."
    },
    {
      "heading": "Orta değere neden iki pay düşer?",
      "body": "Stok iki eşit yarıyıl boyunca doğrusal değişiyorsa ilk yarının ortalaması başlangıç ve orta değerin, ikinci yarınınki orta ve son değerin ortalamasıdır. Ortadaki ölçüm her iki hesaba da girer.",
      "more": "Bir örnek daha çöz",
      "further": [
        "Kapanış stoku 60 ise devir ve ortalama gün eşdeğerini hesapla.",
        "Başlangıç ve kapanış aynı olduğundan iki uç nokta ortalaması 60 birimdir.",
        "600 / 60 = 10 devir çıkar. 365 günlük yılı on devre böl.",
        "Yaklaşık 36,5 günlük stok bulunur. Bu toplulaştırılmış oran tek tek ürünlerin depoda geçirdiği süreyi söylemez."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#orta-stok\">İki sayım arasını görünür kıl</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki sayım arasını görünür kıl",
        "id": "deney-orta-stok",
        "predict": "İki mağaza yılı aynı stokla açıp kapattığı hâlde mallarının ortalama bekleme süreleri ayrılabilir mi?",
        "do": "Son stoku 60 yap. Orta stoku 60’tan 100’e çıkarırken iki yatay çizgiyi karşılaştır.",
        "observe": "Altın çizgi 60’ta duruyor. Yeşil çizgi 80’e yükselirken devir hızı düşüyor.",
        "explain": "Yıl 365 gün kabul edildi. Gün karşılığı tek bir kutunun rafta ne kadar durduğunu söylemez."
      },
      {
        "title": "Dönem sonu stok maliyeti · 40 birim",
        "predict": "Kapanış 40’a inerse ortalama stok 40 mı olur?",
        "do": "“Dönem sonu stok maliyeti” ayarını 40 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 40 / Ortalama stok = 50. Devir 12 kez/yıl. 365 günlük yılda yaklaşık 30,4 gün.",
        "explain": "Başlangıç 60 olduğu için iki uç stok ortalaması 50 olur.",
        "id": "deney-donem-sonu-stok-maliyeti-40-birim"
      },
      {
        "title": "Dönem sonu stok maliyeti · 60 birim",
        "predict": "Kapanış 60 iken devir hesabında ciroyu kullanmak neden sakıncalı?",
        "do": "“Dönem sonu stok maliyeti” ayarını 60 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 60 / Ortalama stok = 60. Devir 10 kez/yıl. 365 günlük yılda yaklaşık 36,5 gün.",
        "explain": "Stok maliyetle yazıldığında satış fiyatı kâr marjını paydayla uyumsuz biçimde hesaba sokar.",
        "id": "deney-donem-sonu-stok-maliyeti-60-birim"
      },
      {
        "title": "Dönem sonu stok maliyeti · 100 birim",
        "predict": "Kapanış 100’e çıktığında devir neden düşer?",
        "do": "“Dönem sonu stok maliyeti” ayarını 100 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 100 / Ortalama stok = 80. Devir 7,5 kez/yıl. 365 günlük yılda yaklaşık 48,7 gün.",
        "explain": "Satılan mal maliyeti sabitken ortalama stok büyüyen payda olur.",
        "id": "deney-donem-sonu-stok-maliyeti-100-birim"
      }
    ]
  },
  "wow": [
    {
      "title": "Satılan mal maliyeti",
      "body": "Kapanış 40’a inerse ortalama stok 40 mı olur? Başlangıç 60 olduğu için iki uç stok ortalaması 50 olur. Devir 12 kez/yıl. 365 günlük yılda yaklaşık 30,4 gün."
    },
    {
      "title": "Ortalama stok",
      "body": "Kapanış 60 iken devir hesabında ciroyu kullanmak neden sakıncalı? Stok maliyetle yazıldığında satış fiyatı kâr marjını paydayla uyumsuz biçimde hesaba sokar. Devir 10 kez/yıl. 365 günlük yılda yaklaşık 36,5 gün."
    },
    {
      "title": "Dönem sonu stoku",
      "body": "Kapanış 100’e çıktığında devir neden düşer? Satılan mal maliyeti sabitken ortalama stok büyüyen payda olur. Devir 7,5 kez/yıl. 365 günlük yılda yaklaşık 48,7 gün."
    }
  ],
  "worked": {
    "title": "Yazın dolan depo",
    "prompt": "Başta 60, ortada 100, sonda 60 birim stok var. Satılan malın maliyeti 600 birimse devir kaçtır?",
    "steps": [
      "İlk yarının ortalaması (60 + 100) / 2 = 80.",
      "İkinci yarıda da 80 birim bulursun.",
      "Yıllık ortalama 80 olduğundan 600’ü 80’e böl."
    ],
    "result": "Yılda 7,5 devir. Yalnız uçlardan hesaplasaydın 10 devir bulurdun."
  },
  "misconceptions": [
    {
      "myth": "Devir sayısı satılan fiziksel ürün sayısıdır.",
      "truth": "Devir, maliyet akışının ortalama stok değerine oranıdır ve çevrim sayısı olarak okunur."
    },
    {
      "myth": "On devir her ürünün 36,5 gün kaldığını gösterir.",
      "truth": "Ortalama eşdeğer süre farklı ürünlerin giriş ve çıkış tarihlerinin yerini tutmaz."
    }
  ],
  "glossary": [
    {
      "term": "Devir hızı",
      "definition": "Satılan malın dönem maliyetinin ortalama stoka oranı."
    },
    {
      "term": "Stok günü",
      "definition": "Dönem gün sayısının aynı döneme ait devir hızına bölümü."
    },
    {
      "term": "Satılan mal maliyeti",
      "definition": "Satışı gerçekleşen malların maliyet değeri."
    },
    {
      "term": "Ortalama stok",
      "definition": "Bir dönemi temsil etmek için hesaplanan stok düzeyi."
    },
    {
      "term": "Dönem sonu stoku",
      "definition": "Hesap döneminin sonunda elde kalan malların değeri."
    }
  ],
  "bridge": {
    "body": "Bir mağazanın aylık stok kayıtları eline geçerse iki uç nokta ortalamasıyla aylık ortalamayı karşılaştır. Mevsimlik yüklenmenin devir hesabını ne kadar değiştirdiğini ölç.",
    "topics": [
      "Devir hızı",
      "Stok günü",
      "Satılan mal maliyeti"
    ]
  },
  "quiz": [
    {
      "question": "İki uçtan tahmini hangi gözlem en çok sorgulatır?",
      "options": [
        "Kutuların renginin değişmesi",
        "Uzun süren mevsimlik stok artışı",
        "Rafların yerinin değişmesi"
      ],
      "answer": 1,
      "explanation": "İki sayım arasında biriken mallar uçlardaki tek günlük görüntülerde yer almayabilir."
    },
    {
      "question": "Stok Devir Hızı ve Stokta Kalma Süresi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Devir sayısı satılan fiziksel ürün sayısıdır.",
        "Devir, maliyet akışının ortalama stok değerine oranıdır ve çevrim sayısı olarak okunur.",
        "On devir her ürünün 36,5 gün kaldığını gösterir."
      ],
      "answer": 1,
      "explanation": "Devir, maliyet akışının ortalama stok değerine oranıdır ve çevrim sayısı olarak okunur. Sadece ilk ve son tarihin ortalaması mevsimsel dalgaları saklayabilir. Stok sık tükendiği için devir yükselmiş olabilir. Bu yüzden daha yüksek oranı hemen daha iyi hizmet veya daha yüksek kârlılık diye yorumlamak yanıltıcıdır."
    },
    {
      "question": "Dönem sonu stok maliyeti → 100 birim. “Ortalama stok” satırında hangi değeri bulursun?",
      "options": [
        "50 birim",
        "60 birim",
        "80 birim"
      ],
      "answer": 2,
      "explanation": "Satılan mal maliyeti sabitken ortalama stok büyüyen payda olur. Devir 7,5 kez/yıl. 365 günlük yılda yaklaşık 48,7 gün."
    }
  ],
  "next": [
    {
      "href": "ekonomik-siparis-miktari.html",
      "title": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek",
      "why": "Daha seyrek sipariş vermek sipariş giderini düşürürken toplam gideri neden artırabilir?"
    },
    {
      "href": "buyumeye-katki.html",
      "title": "Toplam Büyümede Alt Grupların Katkısı",
      "why": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?"
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Stok verimliliği ve finansal oranlar",
      "url": "https://openstax.org/books/principles-financial-accounting/pages/10-5-examine-the-efficiency-of-inventory-management-using-financial-ratios",
      "note": "Satılan malın maliyetinden stok devrini ve stokta kalma gününü hesaplar."
    },
    {
      "title": "OpenStax · Stok maliyetinin ölçülmesi",
      "url": "https://openstax.org/books/principles-financial-accounting/pages/10-1-describe-and-demonstrate-the-basic-inventory-valuation-methods-and-their-cost-flow-assumptions",
      "note": "Stok değerleme yöntemlerinin dönem sonu stok tutarını nasıl etkilediğini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yılın ilk ve son günündeki aynı iki fotoğraf neyi saklar?",
    "intro": "Ocakta ve aralık sonunda rafta altmışar kutu var. Bir dükkân yazın deposunu doldurmuş, öteki yıl boyunca aynı sayıda kutu tutmuş. Hangi dükkânın daha çok mal beklettiğini iki fotoğraftan göremezsin.",
    "lens": "Başlangıçla bitiş arasına yerleşen orta raftaki kutuları say. İkinci rafta daha çok kutu varsa 600’ü hangi sayıya bölüyorsun?",
    "practice": "Yıl ortasındaki rafı hesaba kat",
    "takeaway": "Devir hızı, satılan malın dönem maliyetinin ortalama stok değerine bölümüdür. İki tarih arasındaki büyük dalgalanmalar uçlardan yapılan tahmini değiştirebilir."
  },
  "moments": {
    "40 birim": {
      "at": 940,
      "question": "Ortada neden beş kutu var?",
      "description": "Her kutu on birim. 60 ile 40’ın ortalaması 50 olduğu için rafta beş kutu görürsün."
    },
    "100 birim": {
      "at": 940,
      "question": "Devir neden 12’nin altına düştü?",
      "description": "Kapanış 100’e yükseldi. Ortalama 80 iken 600 birimlik satış maliyeti 7,5 devre denk geliyor."
    }
  }
};
