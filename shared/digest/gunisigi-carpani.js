window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gunisigi-carpani"] = {
  "slug": "gunisigi-carpani",
  "predict": "Dışarıdaki aydınlık seçilen düzeye geldiğinde masalarda kaçar lüks okunur?",
  "transfer": {
    "prompt": "Kapalı bir günde dışarıda 12.000 lüks, masanda 240 lüks ölçtün. Gökyüzündeki parlaklık dağılımı aynı kalırken dışarıdaki değer 8.000 lükse inerse masanda ne beklersin?",
    "answer": "İlk ölçümde masadaki aydınlığın dış aydınlığa oranı yüzde 2’dir. Aynı oranla 8.000 lüksün yüzde 2’si 160 lüks eder. Birinin perdeyi çekmesi bu tahminin dayandığı koşulu değiştirir."
  },
  "title": "Günışığı Çarpanı ile İç Mekânı Okumak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kapalı gökyüzünde dışarıdaki aydınlık değişirken bir odanın iki masasındaki ölçümler nasıl ölçeklenir? Günışığı çarpanı belirli bir gökyüzü koşulunda iç aydınlığın dış yatay aydınlığa oranıdır.",
  "hook": "Bulutlu bir günde pencere kenarındaki masayla odanın içindeki masaya birer ışıkölçer koy. Dışarıdaki aydınlık iki katına çıkınca iki göstergede aynı sayıyı mı, aynı oranda artışı mı beklersin?",
  "bigIdea": "<strong>Günışığı çarpanı</strong>, masa yüzeyindeki aydınlığın aynı anda açık havada yatay bir yüzeyde ölçülen aydınlığa oranıdır. Göğün parlaklık dağılımı orantılı biçimde değiştiğinde iki masada okunan lüks değerleri değişir, oranlar aynı kalır.",
  "story": [
    "Kapalı bir gökte doğrudan güneş yok. Engel görmeyen yatay bir dış sensör ile pencereye yakın ve uzak iki masanın yatay yüzeylerini aynı anda ölçüyoruz. Örnek günışığı çarpanları yüzde 4 ve yüzde 1,5. En düşük dış aydınlıkta hangi masa daha yüksek okuma verir?",
    "Bir kütüphanede pencereye uzak masanın aydınlığını başka günle karşılaştırmadan önce hangi eşzamanlı dış ölçümü ve gök durumunu kaydedersin? Yapay ışıklar kapalıdır. Gökyüzünün bağıl dağılımı ve oda yüzeyleri sabit tutulur. Doğrudan güneş, kamaşma veya bütün yıl aydınlatma yeterliliği bu tek oranla ölçülmez. Gök aydınlanınca iki masa ölçümünün oranı değişiyor mu?"
  ],
  "core": [
    {
      "heading": "Günışığı çarpanı",
      "body": "İç noktadaki günışığı aydınlığının eşzamanlı dış yatay aydınlığa yüzde oranı. Günışığı çarpanı belirli bir gökyüzü koşulunda iç aydınlığın dış yatay aydınlığa oranıdır. Aynı dağılımı koruyan gök aydınlanınca aynı çarpanla daha yüksek lüks elde edilir.",
      "formula": "Masa aydınlığı (lx) = dış yatay aydınlık (lx) × günışığı çarpanı (%) / 100."
    },
    {
      "heading": "Dış ölçümü içeri taşımak",
      "body": "Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür. Dışarıda 10.000 lx ölçülünce pencere yanındaki masa 10.000 × 0,04 = 400 lx, uzaktaki masa 10.000 × 0,015 = 150 lx alır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Yapay ışıklar kapalıdır. Gökyüzünün bağıl dağılımı ve oda yüzeyleri sabit tutulur. Doğrudan güneş, kamaşma veya bütün yıl aydınlatma yeterliliği bu tek oranla ölçülmez. Doğrudan güneş içermeyen örnek gökyüzü koşulu."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Günışığı Çarpanı ile İç Mekânı Okumak grafiğine dön</a>. Yatay eksen dış yatay aydınlık (lx), düşey eksen lx. Kesikli çizgi İç masa %1,5 durumunu gösterir.",
    "experiments": [
      {
        "title": "Loş gökte iki masa",
        "predict": "En düşük dış aydınlıkta hangi masa daha yüksek okuma verir?",
        "do": "“Dış yatay aydınlık” sürgüsünde 2000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 2000 lx değerinde Pencere yanı %4 için 80 lx, İç masa %1,5 için 30 lx okunur.",
        "explain": "Pencere yanındaki masanın oranı yüksek olduğu için dış aydınlık düşükken bile aynı andaki iç masa değerini aşar."
      },
      {
        "title": "Dış ölçümü içeri taşımak",
        "predict": "İç masa neden dışarıda on bin lüks varken yalnız yüz elli lükstür?",
        "do": "“Dış yatay aydınlık” sürgüsünde 10000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 10000 lx değerinde Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur.",
        "explain": "Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür."
      },
      {
        "title": "Parlak kapalı gök",
        "predict": "Gök aydınlanınca iki masa ölçümünün oranı değişiyor mu?",
        "do": "“Dış yatay aydınlık” sürgüsünde 18000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 18000 lx değerinde Pencere yanı %4 için 720 lx, İç masa %1,5 için 270 lx okunur.",
        "explain": "Gök dağılımı ve oda aynı kalınca iki masa değeri aynı çarpanla ölçeklenir. Oranları 4/1,5 olarak kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Loş gökte iki masa",
      "body": "Pencere yanındaki masanın oranı yüksek olduğu için dış aydınlık düşükken bile aynı andaki iç masa değerini aşar. Pencere yanı %4 için 80 lx, İç masa %1,5 için 30 lx okunur."
    },
    {
      "title": "Dış ölçümü içeri taşımak",
      "body": "Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür. Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur."
    },
    {
      "title": "Parlak kapalı gök",
      "body": "Gök dağılımı ve oda aynı kalınca iki masa değeri aynı çarpanla ölçeklenir. Oranları 4/1,5 olarak kalır. Pencere yanı %4 için 720 lx, İç masa %1,5 için 270 lx okunur."
    }
  ],
  "worked": {
    "title": "Dış ölçümü içeri taşımak",
    "prompt": "Kapalı bir gökte doğrudan güneş yok. Engel görmeyen yatay bir dış sensör ile pencereye yakın ve uzak iki masanın yatay yüzeylerini aynı anda ölçüyoruz. Örnek günışığı çarpanları yüzde 4 ve yüzde 1,5. Dış yatay aydınlık 10000 lx için Pencere yanı %4 ve İç masa %1,5 değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Dış yatay aydınlık 10000 lx için iki durumu aynı birimle yaz. Masa aydınlığı (lx) = dış yatay aydınlık (lx) × günışığı çarpanı (%) / 100.",
      "Dışarıda 10.000 lx ölçülünce pencere yanındaki masa 10.000 × 0,04 = 400 lx, uzaktaki masa 10.000 × 0,015 = 150 lx alır.",
      "Çizelgenin 10000 lx satırında hesabı denetle. Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur."
    ],
    "result": "Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur. Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür."
  },
  "misconceptions": [
    {
      "myth": "Yüzde dört çarpanı dört lükstür.",
      "truth": "Çarpan bir orandır, lüks elde etmek için dış aydınlıkla çarpılır."
    },
    {
      "myth": "Eşit günışığı çarpanı her gün aynı lüksü verir.",
      "truth": "Dış aydınlık değiştikçe aynı oran farklı iç aydınlık üretir."
    }
  ],
  "glossary": [
    {
      "term": "Günışığı çarpanı",
      "definition": "İç noktadaki günışığı aydınlığının eşzamanlı dış yatay aydınlığa yüzde oranı."
    },
    {
      "term": "Aydınlık düzeyi",
      "definition": "Bir yüzeye düşen ışık akısının birim alana düşen miktarı."
    },
    {
      "term": "Lüks",
      "definition": "Metrekare başına bir lümene eşit aydınlık birimi."
    },
    {
      "term": "Ölçüm düzlemi",
      "definition": "Sensörün yerleştirildiği yön ve yükseklikteki yüzey."
    },
    {
      "term": "Kapalı gök",
      "definition": "Doğrudan güneş içermeyen örnek gökyüzü koşulu."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir kütüphanede pencereye uzak masanın aydınlığını başka günle karşılaştırmadan önce hangi eşzamanlı dış ölçümü ve gök durumunu kaydedersin? Yapay ışıklar kapalıdır. Gökyüzünün bağıl dağılımı ve oda yüzeyleri sabit tutulur. Doğrudan güneş, kamaşma veya bütün yıl aydınlatma yeterliliği bu tek oranla ölçülmez."
    ],
    "topics": [
      "Günışığı çarpanı",
      "Lüks",
      "Kapalı gök"
    ]
  },
  "quiz": [
    {
      "question": "Gerçek bir günışığı çarpanı ölçümünde hangi çift gerekir?",
      "options": [
        "Eşzamanlı iç ve dış aydınlık",
        "Masa yüksekliği ve oda adı",
        "Yalnız yapay ışık gücü"
      ],
      "answer": 0,
      "explanation": "Günışığı çarpanı belirli bir gökyüzü koşulunda iç aydınlığın dış yatay aydınlığa oranıdır. Aynı dağılımı koruyan gök aydınlanınca aynı çarpanla daha yüksek lüks elde edilir. Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür."
    },
    {
      "question": "Günışığı Çarpanı ile İç Mekânı Okumak örneğinde Dış yatay aydınlık 2000 lx iken “İç masa %1,5” için hangi değer elde edilir?",
      "options": [
        "30 lx",
        "45 lx",
        "75 lx"
      ],
      "answer": 0,
      "explanation": "Masa aydınlığı (lx) = dış yatay aydınlık (lx) × günışığı çarpanı (%) / 100. Pencere yanı %4 için 80 lx, İç masa %1,5 için 30 lx okunur."
    },
    {
      "question": "Günışığı Çarpanı ile İç Mekânı Okumak örneğinde Dış yatay aydınlık 18000 lx iken “Pencere yanı %4” için hangi değer elde edilir?",
      "options": [
        "720 lx",
        "1080 lx",
        "1800 lx"
      ],
      "answer": 0,
      "explanation": "Masa aydınlığı (lx) = dış yatay aydınlık (lx) × günışığı çarpanı (%) / 100. Pencere yanı %4 için 720 lx, İç masa %1,5 için 270 lx okunur."
    }
  ],
  "next": [
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın günışığı çarpanı kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın günışığı çarpanı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Illuminating Engineering Society · Günışığı çarpanı",
      "url": "https://ies.org/definitions/daylight-factor/",
      "note": "İç ve dış aydınlık düzeylerinin oranında gökyüzü koşulunun ve konumun rolünü tanımlar."
    },
    {
      "title": "ABD Enerji Bakanlığı · Günışığı kullanımı",
      "url": "https://www.energy.gov/articles/energy-101-daylighting",
      "note": "Yapının yerleşimi, pencere açıklıkları ve aydınlatma arasındaki ilişkiyi gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
