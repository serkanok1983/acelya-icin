window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["stok-devir-hizi"] = {
  "slug": "stok-devir-hizi",
  "predict": "Dükkânın bir yıllık satış maliyeti ortalama stok değerinin kaç katı olacak?",
  "transfer": {
    "prompt": "Bir kırtasiye yıl boyunca maliyeti toplam 60 bin lira olan ürünleri 90 bin liraya satıyor. Ortalama stok maliyeti 15 bin liraysa stok yılda kaç kez devretmiş sayılır?",
    "answer": "Stok maliyetle ölçüldüğü için satışların da maliyetini kullanırsın. 60 bini 15 bine böldüğünde dört devir bulursun. Satış tutarı üzerinden bulacağın altı devir, fiyat farkını da stok hareketine katmış olur."
  },
  "title": "Stok Devir Hızı ve Stokta Kalma Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Satış hacmi değişmezken depoda daha az ürün tutmak devir oranını hangi yönde değiştirir?",
  "hook": "Satış hacmi değişmezken depoda daha az ürün tutmak devir oranını hangi yönde değiştirir?",
  "bigIdea": "Pay ve paydanın değerleme temeli aynı olmalıdır. Satılan malın maliyetini maliyetle ölçülen ortalama stoka bölmek bir yıl içindeki çevrim sayısını verir. Gün karşılığı aynı yılın gün sayısının bu devre bölünmesidir.",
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
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Dönem sonu stok maliyeti ayarını değiştirince “Maliyet birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Dönem sonu stok maliyeti · 40 birim",
        "predict": "Kapanış 40’a inerse ortalama stok 40 mı olur?",
        "do": "“Dönem sonu stok maliyeti” ayarını 40 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 40 / Ortalama stok = 50. Devir 12 kez/yıl. 365 günlük yılda yaklaşık 30,4 gün.",
        "explain": "Başlangıç 60 olduğu için iki uç stok ortalaması 50 olur."
      },
      {
        "title": "Dönem sonu stok maliyeti · 60 birim",
        "predict": "Kapanış 60 iken devir hesabında ciroyu kullanmak neden sakıncalı?",
        "do": "“Dönem sonu stok maliyeti” ayarını 60 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 60 / Ortalama stok = 60. Devir 10 kez/yıl. 365 günlük yılda yaklaşık 36,5 gün.",
        "explain": "Stok maliyetle yazıldığında satış fiyatı kâr marjını paydayla uyumsuz biçimde hesaba sokar."
      },
      {
        "title": "Dönem sonu stok maliyeti · 100 birim",
        "predict": "Kapanış 100’e çıktığında devir neden düşer?",
        "do": "“Dönem sonu stok maliyeti” ayarını 100 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Dönem başı stoku = 60 / Dönem sonu stoku = 100 / Ortalama stok = 80. Devir 7,5 kez/yıl. 365 günlük yılda yaklaşık 48,7 gün.",
        "explain": "Satılan mal maliyeti sabitken ortalama stok büyüyen payda olur."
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
    "prompt": "Kapanış stoku 60 ise devir ve ortalama gün eşdeğerini hesapla.",
    "steps": [
      "Başlangıç ve kapanış aynı olduğundan iki uç nokta ortalaması 60 birimdir.",
      "600 / 60 = 10 devir çıkar. 365 günlük yılı on devre böl."
    ],
    "result": "Yaklaşık 36,5 günlük stok bulunur. Bu toplulaştırılmış oran tek tek ürünlerin depoda geçirdiği süreyi söylemez."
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
      "question": "Dönem sonu stok maliyeti → 40 birim. “Ortalama stok” satırında hangi değeri bulursun?",
      "options": [
        "60 birim",
        "50 birim",
        "80 birim"
      ],
      "answer": 1,
      "explanation": "Başlangıç 60 olduğu için iki uç stok ortalaması 50 olur. Devir 12 kez/yıl. 365 günlük yılda yaklaşık 30,4 gün."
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
  "revision": "Aralık 2026"
};
