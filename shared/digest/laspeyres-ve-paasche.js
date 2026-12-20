window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["laspeyres-ve-paasche"] = {
  "predict": "Pahalılaşan ürünün miktarı değişince hangi sepet daha yüksek fiyat artışı gösterecek?",
  "transfer": {
    "prompt": "Elma fiyatı 2 olarak kalsa ama iki sepetteki miktarlar farklı olsa endeksler ne olur?",
    "answer": "Her sepet kendi eski fiyatıyla aynı tutarı verir. İki endeks de 100 çıkar. İki fişin toplamları birbirinden farklı olabilir."
  },
  "slug": "laspeyres-ve-paasche",
  "title": "Fiyat Endekslerinde İki Sepet",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Fiyat etiketlerinde anlaşan iki kişi enflasyonu neden farklı ölçebilir? Elma fiyatını 4’e getir. Güncel sepette elma sayısını 5’ten 15’e çıkar.",
  "hook": "Fiyat etiketlerinde anlaşan iki kişi enflasyonu neden farklı ölçebilir? Geçen hafta pazardan on elma, on armut aldın. Bu hafta yirmi meyve aldın ama elmaların sayısı azaldı. Yalnızca fiyatlardaki değişimi ölçmek için iki fişi yan yana koymak yeter mi?",
  "bigIdea": "Laspeyres endeksi baz dönemin sepetini, Paasche endeksi güncel sepeti kullanır. İkisinde de seçilen miktarları sabit tutup yeni maliyeti eski maliyete böler, sonucu 100 ile çarparız.",
  "story": [
    "Bir dükkânda ilk dönemde iki ürünün fiyatları 2 ve 4 birimdir. Eski sepet her üründen on tane, güncel sepet ilkinden beş ve ikinciden on beş tane içerir. İkinci ürünün fiyatı sabitken birincinin yeni fiyatı iki sepeti farklı etkiler.",
    "İki dönemli bu oyuncak ekonomide ürünlerin niteliği sabit tutulur. Yeni ürünlerin piyasaya girişi, tüketicinin yarar düzeyi ve resmî zincirleme işlemleri ayrıca ele alınmalıdır. Bir fiyat endeksi tek başına refah ölçüsü değildir.",
    "Eski alışveriş fişinde on elma, on armut vardı. Yenisi de yirmi meyve gösteriyordu. İki toplamı karşılaştıracakken yeni fişte yalnız beş elma olduğunu fark ettim. Önce dükkân sahibinden iki tarihin de fiyat listesini istedim. Şimdi aynı fişi iki kez hesaplayabilirim."
  ],
  "core": [
    {
      "heading": "Baz dönem",
      "body": "Fiyat karşılaştırmasında referans alınan dönem. Laspeyres eski miktarları, Paasche güncel miktarları kullanır. Her endekste aynı sepet önce eski, sonra yeni fiyatla değerlenir. Böylece her oranın kendi içindeki miktar bileşimi sabittir."
    },
    {
      "heading": "Sepet",
      "body": "Karşılaştırmada miktarları belirlenen ürünler bütünü. Eski sepet başlangıçta 60, şimdi 80 birim tutar. Laspeyres 100 × 80 / 60’tır. Güncel sepet eski fiyatla 70, yeni fiyatla 80 birim tutar. Paasche 100 × 80 / 70’tir."
    },
    {
      "heading": "Laspeyres endeksi",
      "body": "Baz dönem miktarlarıyla değerlendirilen fiyat oranı. Miktarların farklılığı daha büyük bir fiyat farkıyla çarpılır. İki dönemli bu oyuncak ekonomide ürünlerin niteliği sabit tutulur. Yeni ürünlerin piyasaya girişi, tüketicinin yarar düzeyi ve resmî zincirleme işlemleri ayrıca ele alınmalıdır. Bir fiyat endeksi tek başına refah ölçüsü değildir."
    },
    {
      "heading": "Aynı tutarın iki başlangıcı",
      "body": "Elma 2’den 4’e çıktığında armutla aynı fiyata gelir. İki sepet de yirmi meyve taşıdığı için 80 birim tutar. Ama başlangıçta daha ucuz olan elmanın ağırlığı arttıkça sepetin eski maliyeti düşer. Aynı son tutara daha büyük bir artışla ulaşırsın.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Fiyatı iki katına çıkan ürün</strong>",
        "Birinci ürünün yeni fiyatı 4 olduğunda iki endeksi eski ve yeni sepet maliyetlerinden hesapla.",
        "Eski sepet başlangıçta 60, şimdi 80 birim tutar. Laspeyres 100 × 80 / 60’tır.",
        "Güncel sepet eski fiyatla 70, yeni fiyatla 80 birim tutar. Paasche 100 × 80 / 70’tir.",
        "Endeksler yaklaşık 133,33 ve 114,29’dur. Pahalılaşan ürün güncel sepette daha az yer tutar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#sepet-miktari\">Aynı fiyatlarla iki fiş yaz</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Aynı fiyatlarla iki fiş yaz",
        "id": "deney-sepet-miktari",
        "predict": "Pahalılaşan üründen daha çok alınırsa hangi sepet daha büyük fiyat artışı gösterir?",
        "do": "Elma fiyatını 4’e getir. Güncel sepette elma sayısını 5’ten 15’e çıkar.",
        "observe": "Sağdaki endeks on elmada soldakine yetişir ve sonra onu geçer.",
        "explain": "Okun solunda sepetin eski, sağında yeni fiyatla tutarı var. Altındaki sayı baz dönem 100 alınarak hesaplanıyor."
      },
      {
        "title": "Birinci ürünün güncel fiyatı · 2 birim",
        "predict": "İlk fiyat 2’de kaldığında farklı sepetler tek başına enflasyon gösterir mi?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 2 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Laspeyres = 100 / Paasche = 100. Eski sepetin bugünkü maliyeti 60, güncel sepetinki 70 birim.",
        "explain": "Her sepetin kendi maliyet oranı bir olduğunda iki endeks de 100’dür.",
        "id": "deney-birinci-urunun-guncel-fiyati-2-birim"
      },
      {
        "title": "Birinci ürünün güncel fiyatı · 4 birim",
        "predict": "Yeni fiyat 4 iken hangi sepet pahalılaşan ürüne daha çok ağırlık verir?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 4 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Laspeyres = 133,333333 / Paasche = 114,285714. Eski sepetin bugünkü maliyeti 80, güncel sepetinki 80 birim.",
        "explain": "Eski sepette on adet bulunduğundan Laspeyres tepkisi daha büyüktür.",
        "id": "deney-birinci-urunun-guncel-fiyati-4-birim"
      },
      {
        "title": "Birinci ürünün güncel fiyatı · 8 birim",
        "predict": "Yeni fiyat 8’e çıktığında aradaki puan farkı neden açılır?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 8 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Laspeyres = 200 / Paasche = 142,857143. Eski sepetin bugünkü maliyeti 120, güncel sepetinki 100 birim.",
        "explain": "Miktarların farklılığı daha büyük bir fiyat farkıyla çarpılır.",
        "id": "deney-birinci-urunun-guncel-fiyati-8-birim"
      }
    ]
  },
  "wow": [
    {
      "title": "Laspeyres endeksi",
      "body": "İlk fiyat 2’de kaldığında farklı sepetler tek başına enflasyon gösterir mi? Her sepetin kendi maliyet oranı bir olduğunda iki endeks de 100’dür. Eski sepetin bugünkü maliyeti 60, güncel sepetinki 70 birim."
    },
    {
      "title": "Paasche endeksi",
      "body": "Yeni fiyat 4 iken hangi sepet pahalılaşan ürüne daha çok ağırlık verir? Eski sepette on adet bulunduğundan Laspeyres tepkisi daha büyüktür. Eski sepetin bugünkü maliyeti 80, güncel sepetinki 80 birim."
    },
    {
      "title": "Endeks puanı",
      "body": "Yeni fiyat 8’e çıktığında aradaki puan farkı neden açılır? Miktarların farklılığı daha büyük bir fiyat farkıyla çarpılır. Eski sepetin bugünkü maliyeti 120, güncel sepetinki 100 birim."
    }
  ],
  "worked": {
    "title": "Elma sayısını artır",
    "prompt": "Güncel sepette 15 elma ve 5 armut varsa elmanın 2’den 4’e çıkması iki endeksi nasıl etkiler?",
    "steps": [
      "Baz sepetin maliyeti 60’tan 80’e çıkar.",
      "Güncel sepetin eski maliyeti 15 × 2 + 5 × 4 = 50’dir.",
      "Yeni fiyatlarla güncel sepet de 80 tutar."
    ],
    "result": "Laspeyres yaklaşık 133,33, Paasche 160 olur. İkincisi %60 artış gösterir."
  },
  "misconceptions": [
    {
      "myth": "Fiyat endeksinin pay ve paydası farklı sepetlerden seçilir.",
      "truth": "Bir sepetin iki fiyat sistemiyle hesaplanan maliyetleri karşılaştırılır."
    },
    {
      "myth": "Endeks 133 ise fiyatlar %133 artmıştır.",
      "truth": "Baz 100 olduğunda 133 değeri yaklaşık yüzde 33 artışa karşılık gelir."
    }
  ],
  "glossary": [
    {
      "term": "Baz dönem",
      "definition": "Fiyat karşılaştırmasında referans alınan dönem."
    },
    {
      "term": "Sepet",
      "definition": "Karşılaştırmada miktarları belirlenen ürünler bütünü."
    },
    {
      "term": "Laspeyres endeksi",
      "definition": "Baz dönem miktarlarıyla değerlendirilen fiyat oranı."
    },
    {
      "term": "Paasche endeksi",
      "definition": "Güncel miktarlarla değerlendirilen fiyat oranı."
    },
    {
      "term": "Endeks puanı",
      "definition": "Baz yüz ölçeğinde iki endeks değeri arasındaki mutlak fark."
    }
  ],
  "bridge": {
    "body": "Bir fiyat haberinde hangi yılın miktarlarının kullanıldığını ara. Fiyatı değişen maldaki tüketim payı düştüyse iki ağırlıklandırmanın vereceği sonuçları ayrı yorumla.",
    "topics": [
      "Baz dönem",
      "Sepet",
      "Laspeyres endeksi"
    ]
  },
  "quiz": [
    {
      "question": "Endeks 160 ise baz döneme göre fiyat artışı nedir?",
      "options": [
        "%60",
        "%160",
        "%16"
      ],
      "answer": 0,
      "explanation": "Başlangıç 100 kabul edildiği için 160 bu başlangıcın 1,6 katını gösterir."
    },
    {
      "question": "Miktar değişimini fiyat karşılaştırmasının dışında tutmak için ne yaparsın?",
      "options": [
        "Bir sepetin iki fiyat sistemiyle hesaplanan maliyetleri karşılaştırılır.",
        "Fiyat endeksinin pay ve paydası farklı sepetlerden seçilir.",
        "Endeks 133 ise fiyatlar %133 artmıştır."
      ],
      "answer": 0,
      "explanation": "Örneğin iki tarihte de beş elma ve on beş armut kullan. Sepetin içindeki miktarlar aynı kaldığında iki fiş arasındaki fark fiyatlardan gelir."
    },
    {
      "question": "Güncel sepette 5 elma ve 15 armut var. Fiyatlar sırasıyla 2 ve 4 iken 8 ve 4 oluyor. Paasche endeksi kaçtır?",
      "options": [
        "100 endeks puanı",
        "142,857143 endeks puanı",
        "114,285714 endeks puanı"
      ],
      "answer": 1,
      "explanation": "Güncel sepet eski fiyatlarla 5 × 2 + 15 × 4 = 70, yeni fiyatlarla 5 × 8 + 15 × 4 = 100 tutar. Endeks 100 × (100 / 70) ile yaklaşık 142,86 çıkar."
    }
  ],
  "next": [
    {
      "href": "dis-ticaret-hadleri.html",
      "title": "Dış Ticaret Haddi ve Satın Alma Gücü",
      "why": "İhracat fiyatları artarken ithalat karşısındaki satın alma gücü yine de düşebilir mi?"
    },
    {
      "href": "buyumeye-katki.html",
      "title": "Toplam Büyümede Alt Grupların Katkısı",
      "why": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?"
    }
  ],
  "sources": [
    {
      "title": "Statistics Canada · Fiyat endeksi formülleri",
      "url": "https://www150.statcan.gc.ca/n1/en/pub/62-553-x/62-553-x2019001-eng.pdf#page=73",
      "note": "Laspeyres ve Paasche endekslerini ağırlık ve fiyat dönemi üzerinden karşılaştırır."
    },
    {
      "title": "ILO · Tüketici fiyat endeksi el kitabı",
      "url": "https://www.ilo.org/publications/consumer-price-index-manual-concepts-and-methods-2020",
      "note": "Tüketici sepetindeki ağırlıkların hangi dönemden alınabileceğini örneklerle ele alır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Fiyat etiketlerinde anlaşan iki kişi enflasyonu neden farklı ölçebilir?",
    "intro": "Geçen hafta pazardan on elma, on armut aldın. Bu hafta yirmi meyve aldın ama elmaların sayısı azaldı. Yalnızca fiyatlardaki değişimi ölçmek için iki fişi yan yana koymak yeter mi?",
    "lens": "İlk ürün pahalanırken sağ sepette ondan kaç tane olduğunu say. Baz sepet ile güncel sepet aynı anda aynı maliyete ulaşırsa endeksleri de eşit mi?",
    "practice": "Elma ve armutları değiştir",
    "takeaway": "Laspeyres endeksi baz dönemin sepetini, Paasche endeksi güncel sepeti kullanır. İkisinde de seçilen miktarları sabit tutup yeni maliyeti eski maliyete böler, sonucu 100 ile çarparız."
  },
  "moments": {
    "5 birim": {
      "at": 930,
      "question": "İki sepet de 80 tuttuğu hâlde sağdaki endeks neden daha küçük?",
      "description": "Sağ sepet 70, soldaki 60 birimden başladı. 80’e çıkarken sağdaki daha az arttı."
    },
    "15 birim": {
      "at": 930,
      "question": "On beş birim pahalılaşan ürün taşıyan sepet hangi tutardan 80’e çıktı?",
      "description": "İlk üründen on beş tane varken eski maliyet 50 olur. 80/50 = 1,6 olduğundan sağdaki endeks 160."
    }
  }
};
