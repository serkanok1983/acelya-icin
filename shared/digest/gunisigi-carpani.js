window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gunisigi-carpani"] = {
  "slug": "gunisigi-carpani",
  "predict": "Dışarıdaki aydınlık seçilen düzeye geldiğinde masalarda kaçar lüks okunur?",
  "transfer": {
    "prompt": "A masası 300 lx, dışarısı 15.000 lx. Başka bir anda B masası 200 lx, dışarısı 5.000 lx. Hangi masanın oranı yüksek?",
    "answer": "A için %2, B için %4 bulurum. B’de ölçülen aydınlık daha az olsa da kendi anındaki dış aydınlıktan aldığı pay daha büyüktür."
  },
  "title": "Günışığı Çarpanı ile İç Mekânı Okumak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Daha aydınlık bir masa her zaman daha iyi günışığı alıyor mu? Dış okumayı dondurup göğü aydınlat. Sonra iki sensörü eşzamanlı çalıştır.",
  "hook": "Daha aydınlık bir masa her zaman daha iyi günışığı alıyor mu? Sabah pencere yanında, öğleden sonra iç masada ölçüm yaptın. Öğleden sonra hava açılmıştı. İki sayıyı doğrudan karşılaştırırsan gökyüzündeki değişimi de odanın özelliği sayabilirsin.",
  "bigIdea": "Günışığı çarpanı için iç aydınlığı aynı anda ölçülen engelsiz dış yatay aydınlığa bölüp yüzdeye çevirirsin. Kapalı gök modelinde doğrudan güneş katkısı yoktur.",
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
    },
    {
      "heading": "Ölçümlerin zaman damgası",
      "body": "Bir bulut geçerken iç ve dış ölçüm birlikte yarıya inebilir. Birini eski saatten alırsan değişen gök koşulu yüzde hesabına karışır. İki sensörün aynı dakika içinde kaydedip kaydetmediğini denetle.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dış ölçümü içeri taşımak</strong>",
        "Kapalı bir gökte doğrudan güneş yok. Engel görmeyen yatay bir dış sensör ile pencereye yakın ve uzak iki masanın yatay yüzeylerini aynı anda ölçüyoruz. Örnek günışığı çarpanları yüzde 4 ve yüzde 1,5. Dış yatay aydınlık 10000 lx için Pencere yanı %4 ve İç masa %1,5 değerlerini hesaplayıp aradaki farkı açıkla.",
        "Dış yatay aydınlık 10000 lx için iki durumu aynı birimle yaz. Masa aydınlığı (lx) = dış yatay aydınlık (lx) × günışığı çarpanı (%) / 100.",
        "Dışarıda 10.000 lx ölçülünce pencere yanındaki masa 10.000 × 0,04 = 400 lx, uzaktaki masa 10.000 × 0,015 = 150 lx alır.",
        "Çizelgenin 10000 lx satırında hesabı denetle. Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur.",
        "Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur. Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-isik-olcer\">İki ölçümü aynı saate getir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki ölçümü aynı saate getir",
        "id": "deney-iki-isik-olcer",
        "predict": "Sensörlerden biri eski değeri gösterirse odada değişiklik olmadığı hâlde oran artabilir mi?",
        "do": "Dış okumayı dondurup göğü aydınlat. Sonra iki sensörü eşzamanlı çalıştır.",
        "observe": "16.000 lükste masada 480 lüks var. Eski payda %6, güncel payda %3 veriyor.",
        "explain": "Modelde masa aynı konumda ve günışığı çarpanı sabit. Hatanın tek kaynağı karşılaştırılan zamanlar."
      },
      {
        "title": "Loş gökte iki masa",
        "predict": "En düşük dış aydınlıkta hangi masa daha yüksek okuma verir?",
        "do": "“Dış yatay aydınlık” sürgüsünde 2000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 2000 lx değerinde Pencere yanı %4 için 80 lx, İç masa %1,5 için 30 lx okunur.",
        "explain": "Pencere yanındaki masanın oranı yüksek olduğu için dış aydınlık düşükken bile aynı andaki iç masa değerini aşar.",
        "id": "deney-los-gokte-iki-masa"
      },
      {
        "title": "Dış ölçümü içeri taşımak",
        "predict": "İç masa neden dışarıda on bin lüks varken yalnız yüz elli lükstür?",
        "do": "“Dış yatay aydınlık” sürgüsünde 10000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 10000 lx değerinde Pencere yanı %4 için 400 lx, İç masa %1,5 için 150 lx okunur.",
        "explain": "Yüzde 1,5 dış değerin 0,015 ile çarpılmasıdır. İki ölçümün ortak birimi lükstür.",
        "id": "deney-dis-olcumu-iceri-tasimak"
      },
      {
        "title": "Parlak kapalı gök",
        "predict": "Gök aydınlanınca iki masa ölçümünün oranı değişiyor mu?",
        "do": "“Dış yatay aydınlık” sürgüsünde 18000 lx değerini seç. Pencere yanı %4 ile İç masa %1,5 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Dış yatay aydınlık 18000 lx değerinde Pencere yanı %4 için 720 lx, İç masa %1,5 için 270 lx okunur.",
        "explain": "Gök dağılımı ve oda aynı kalınca iki masa değeri aynı çarpanla ölçeklenir. Oranları 4/1,5 olarak kalır.",
        "id": "deney-parlak-kapali-gok"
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
    "title": "Bulut geçerken",
    "prompt": "Dışarısı 8.000 lüksten 4.000’e, masa 240 lüksten 120’ye indi. Yüzde nasıl değişti?",
    "steps": [
      "İlk ölçümde 240 ÷ 8.000 = 0,03.",
      "İkinci ölçümde 120 ÷ 4.000 = 0,03.",
      "Yeni masa ile eski dış okumayı bölersen 120 ÷ 8.000 = 0,015 çıkar."
    ],
    "result": "Doğru eşleşmede oran iki kez de %3. Yanlış saatleri eşleştirmek oranı %1,5 gösterdi."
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
      "question": "İç ve dış aydınlık iki katına çıkarsa oran ne olur?",
      "options": [
        "Sabit kalır",
        "İki katına çıkar",
        "Yarıya iner"
      ],
      "answer": 0,
      "explanation": "Pay ile payda aynı sayıyla çarpıldığında bölüm değişmez."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Daha aydınlık bir masa her zaman daha iyi günışığı alıyor mu?",
    "intro": "Sabah pencere yanında, öğleden sonra iç masada ölçüm yaptın. Öğleden sonra hava açılmıştı. İki sayıyı doğrudan karşılaştırırsan gökyüzündeki değişimi de odanın özelliği sayabilirsin.",
    "lens": "Dış sensörle iki masanın sayılarını aynı karede oku. İlk masanın ikinciye oranı değişiyor mu?",
    "practice": "İki saati eşleştir",
    "takeaway": "Günışığı çarpanı için iç aydınlığı aynı anda ölçülen engelsiz dış yatay aydınlığa bölüp yüzdeye çevirirsin. Kapalı gök modelinde doğrudan güneş katkısı yoktur."
  },
  "moments": {
    "10.000 lx": {
      "at": 500,
      "question": "Dış sensör 6.000 lüksteyken pencere yanındaki masada kaç lüks var?",
      "description": "Pencere yanında 240, iç masada 90 lüks okunur. İki değer de aynı dış aydınlığa ait."
    },
    "5.000 lx": {
      "at": 500,
      "question": "Dışarıda 3.500 lüks varken ilk masadaki aydınlık dışarının hangi payı?",
      "description": "140 lüks, 3.500 lüksün yüzde dördü. Daha düşük dış değer ilk masanın oranını değiştirmedi."
    }
  }
};
