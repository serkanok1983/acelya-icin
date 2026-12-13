window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["laspeyres-ve-paasche"] = {
  "predict": "Pahalılaşan ürünün miktarı değişince hangi sepet daha yüksek fiyat artışı gösterecek?",
  "transfer": {
    "prompt": "Bir evin aldığı kahve miktarı yarıya indi, çay miktarı ikiye çıktı. Bu sırada iki ürünün de fiyatı yüzde 20 arttı. Eski ve yeni sepetle hesaplanan fiyat endeksleri ayrılır mı?",
    "answer": "Hangi sepeti seçersen seç her kalemi yeni fiyatlarla almak eskisine göre 1,2 kat tutar. Bu yüzden taban değeri 100 olan iki endeks de 120 çıkar. Gerçek harcamanın değişimi ise miktarlara da bağlıdır."
  },
  "slug": "laspeyres-ve-paasche",
  "title": "Fiyat Endekslerinde İki Sepet",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı iki fiyat artışını izleyen iki endeks neden ayrı değerler verir?",
  "hook": "Aynı iki fiyat artışını izleyen iki endeks neden ayrı değerler verir?",
  "bigIdea": "Laspeyres eski miktarları, Paasche güncel miktarları kullanır. Her endekste aynı sepet önce eski, sonra yeni fiyatla değerlenir. Böylece her oranın kendi içindeki miktar bileşimi sabittir.",
  "story": [
    "Bir dükkânda ilk dönemde iki ürünün fiyatları 2 ve 4 birimdir. Eski sepet her üründen on tane, güncel sepet ilkinden beş ve ikinciden on beş tane içerir. İkinci ürünün fiyatı sabitken birincinin yeni fiyatı iki sepeti farklı etkiler.",
    "İki dönemli bu oyuncak ekonomide ürünlerin niteliği sabit tutulur. Yeni ürünlerin piyasaya girişi, tüketicinin yarar düzeyi ve resmî zincirleme işlemleri ayrıca ele alınmalıdır. Bir fiyat endeksi tek başına refah ölçüsü değildir."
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
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Birinci ürünün güncel fiyatı ayarını değiştirince “Endeks (baz = 100)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Birinci ürünün güncel fiyatı · 2 birim",
        "predict": "İlk fiyat 2’de kaldığında farklı sepetler tek başına enflasyon gösterir mi?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 2 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Laspeyres = 100 / Paasche = 100. Eski sepetin bugünkü maliyeti 60, güncel sepetinki 70 birim.",
        "explain": "Her sepetin kendi maliyet oranı bir olduğunda iki endeks de 100’dür."
      },
      {
        "title": "Birinci ürünün güncel fiyatı · 4 birim",
        "predict": "Yeni fiyat 4 iken hangi sepet pahalılaşan ürüne daha çok ağırlık verir?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 4 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Laspeyres = 133,333333 / Paasche = 114,285714. Eski sepetin bugünkü maliyeti 80, güncel sepetinki 80 birim.",
        "explain": "Eski sepette on adet bulunduğundan Laspeyres tepkisi daha büyüktür."
      },
      {
        "title": "Birinci ürünün güncel fiyatı · 8 birim",
        "predict": "Yeni fiyat 8’e çıktığında aradaki puan farkı neden açılır?",
        "do": "“Birinci ürünün güncel fiyatı” ayarını 8 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Laspeyres = 200 / Paasche = 142,857143. Eski sepetin bugünkü maliyeti 120, güncel sepetinki 100 birim.",
        "explain": "Miktarların farklılığı daha büyük bir fiyat farkıyla çarpılır."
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
    "prompt": "Birinci ürünün yeni fiyatı 4 olduğunda iki endeksi eski ve yeni sepet maliyetlerinden hesapla.",
    "steps": [
      "Eski sepet başlangıçta 60, şimdi 80 birim tutar. Laspeyres 100 × 80 / 60’tır.",
      "Güncel sepet eski fiyatla 70, yeni fiyatla 80 birim tutar. Paasche 100 × 80 / 70’tir."
    ],
    "result": "Endeksler yaklaşık 133,33 ve 114,29’dur. Pahalılaşan ürün güncel sepette daha az yer tutar."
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
      "question": "Birinci ürünün güncel fiyatı → 2 birim. “Laspeyres” satırında hangi değeri bulursun?",
      "options": [
        "100 endeks puanı",
        "133,333333 endeks puanı",
        "200 endeks puanı"
      ],
      "answer": 0,
      "explanation": "Her sepetin kendi maliyet oranı bir olduğunda iki endeks de 100’dür. Eski sepetin bugünkü maliyeti 60, güncel sepetinki 70 birim."
    },
    {
      "question": "Fiyat Endekslerinde İki Sepet örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Bir sepetin iki fiyat sistemiyle hesaplanan maliyetleri karşılaştırılır.",
        "Fiyat endeksinin pay ve paydası farklı sepetlerden seçilir.",
        "Endeks 133 ise fiyatlar %133 artmıştır."
      ],
      "answer": 0,
      "explanation": "Bir sepetin iki fiyat sistemiyle hesaplanan maliyetleri karşılaştırılır. İki dönemli bu oyuncak ekonomide ürünlerin niteliği sabit tutulur. Yeni ürünlerin piyasaya girişi, tüketicinin yarar düzeyi ve resmî zincirleme işlemleri ayrıca ele alınmalıdır. Bir fiyat endeksi tek başına refah ölçüsü değildir."
    },
    {
      "question": "Birinci ürünün güncel fiyatı → 8 birim. “Paasche” satırında hangi değeri bulursun?",
      "options": [
        "100 endeks puanı",
        "142,857143 endeks puanı",
        "114,285714 endeks puanı"
      ],
      "answer": 1,
      "explanation": "Miktarların farklılığı daha büyük bir fiyat farkıyla çarpılır. Eski sepetin bugünkü maliyeti 120, güncel sepetinki 100 birim."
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
  "revision": "Aralık 2026"
};
