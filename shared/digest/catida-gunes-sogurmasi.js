window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["catida-gunes-sogurmasi"] = {
  "slug": "catida-gunes-sogurmasi",
  "title": "Çatı Rengi ve Soğurulan Güneş Gücü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı güneş ışığı iki opak çatıdan hangisine daha fazla güç aktarır? Opak bir yüzeyde gelen güneş enerjisi yansıyan ve soğurulan paylara ayrılır.",
  "hook": "Aynı güneş ışığı iki opak çatıdan hangisine daha fazla güç aktarır? Bir metrekarelik iki çatı örneğinin güneş yansıtıcılığı 0,25 ve 0,75.",
  "predict": "Gelen ışın paketlerinden kaçı açık çatıdan geri döner, kaçı soğurulur?",
  "transfer": {
    "prompt": "Bir gölgeliğin opak yüzeyine metrekare başına 600 W güneş ışınımı düşüyor. Boya değişince yansıtıcılık 0,3’ten 0,5’e çıkıyor. Soğurulan güç metrekare başına ne kadar azalır?",
    "answer": "Önce ışınımın yüzde 70’i, sonra yüzde 50’si soğurulur. Aradaki 20 yüzde puanlık fark, metrekare başına 120 W eder. Yüzey sıcaklığının ne kadar değişeceğini bulmak için çevreyle ısı alışverişini de bilmek gerekir."
  },
  "bigIdea": "Opak bir yüzeyde gelen güneş enerjisi yansıyan ve soğurulan paylara ayrılır. Soğurulan güç yüzey sıcaklığının hesaplanmasına katkı yapan girdilerden yalnız biridir.",
  "story": [
    "Bir metrekarelik iki çatı örneğinin güneş yansıtıcılığı 0,25 ve 0,75. Üzerlerine düşen toplam güneş ışınımını değiştir. İki yüzey de ışığı geçirmiyor. Grafikte o anda yüzeyde soğurulan güneş gücü gösteriliyor. Gece güneşten soğurulan güç sıfırken çatılar aynı sıcaklıkta mıdır?",
    "Yazın aynı saatte iki çatının sıcaklığını ölçerken yansıtıcılığa ek hangi malzeme özelliklerini ve çevre koşullarını eşleştirirsin? Isıl yayma, rüzgâr, yüzeyin ısı kapasitesi ve iç mekâna geçiş grafikte yoktur. Yansıtıcılık görünür rengin yanı sıra güneş tayfının diğer dalga boylarına da bağlıdır. En yüksek ışınımda iki yüzeyin soğurduğu güçlerin oranı nedir?"
  ],
  "core": [
    {
      "heading": "Güneş yansıtıcılığı",
      "body": "Gelen güneş enerjisinin yüzeyden geri yansıyan payı. Opak bir yüzeyde gelen güneş enerjisi yansıyan ve soğurulan paylara ayrılır. Soğurulan güç yüzey sıcaklığının hesaplanmasına katkı yapan girdilerden yalnız biridir.",
      "formula": "Soğurulan güç (W) = ışınım (W/m²) × 1 m² × (1 − güneş yansıtıcılığı)."
    },
    {
      "heading": "Gelen gücü iki paya böl",
      "body": "Yansıtıcılığı düşük çatı daha büyük payı soğurur. Grafik yüzeyler arasındaki güç farkını gösterir. Işınım 500 W/m² iken ilk çatı 500 × 0,75 = 375 W, ikinci çatı 500 × 0,25 = 125 W soğurur. Aradaki 250 W bu örnek alan içindir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Isıl yayma, rüzgâr, yüzeyin ısı kapasitesi ve iç mekâna geçiş grafikte yoktur. Yansıtıcılık görünür rengin yanı sıra güneş tayfının diğer dalga boylarına da bağlıdır. Giren, çıkan ve biriken enerji terimlerinin birlikte hesabı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Çatı Rengi ve Soğurulan Güneş Gücü grafiğine dön</a>. Yatay eksen yüzeye gelen güneş ışınımı (W/m²), düşey eksen W. Kesikli çizgi Yansıtıcılığı 0,75 olan durumunu gösterir.",
    "experiments": [
      {
        "title": "Güneşsiz andaki durum",
        "predict": "Gece güneşten soğurulan güç sıfırken çatılar aynı sıcaklıkta mıdır?",
        "do": "“Yüzeye gelen güneş ışınımı” sürgüsünde 0 W/m² değerini seç. Yansıtıcılığı 0,25 olan ile Yansıtıcılığı 0,75 olan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yüzeye gelen güneş ışınımı 0 W/m² değerinde Yansıtıcılığı 0,25 olan için 0 W, Yansıtıcılığı 0,75 olan için 0 W okunur.",
        "explain": "Gelen ışınım sıfırken güneşten katkı gelmez. Önceden birikmiş ısı ve çevre alışverişi sıcaklıkta fark yaratabilir."
      },
      {
        "title": "Gelen gücü iki paya böl",
        "predict": "Beş yüz wattlık girişte hangi çatı enerjinin dörtte üçünü soğurur?",
        "do": "“Yüzeye gelen güneş ışınımı” sürgüsünde 500 W/m² değerini seç. Yansıtıcılığı 0,25 olan ile Yansıtıcılığı 0,75 olan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yüzeye gelen güneş ışınımı 500 W/m² değerinde Yansıtıcılığı 0,25 olan için 375 W, Yansıtıcılığı 0,75 olan için 125 W okunur.",
        "explain": "Yansıtıcılığı düşük çatı daha büyük payı soğurur. Grafik yüzeyler arasındaki güç farkını gösterir."
      },
      {
        "title": "Öğle ışınımında soğurma",
        "predict": "En yüksek ışınımda iki yüzeyin soğurduğu güçlerin oranı nedir?",
        "do": "“Yüzeye gelen güneş ışınımı” sürgüsünde 1000 W/m² değerini seç. Yansıtıcılığı 0,25 olan ile Yansıtıcılığı 0,75 olan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yüzeye gelen güneş ışınımı 1000 W/m² değerinde Yansıtıcılığı 0,25 olan için 750 W, Yansıtıcılığı 0,75 olan için 250 W okunur.",
        "explain": "Eşit alan ve ışınımda güç oranı 0,75 / 0,25 = 3 olur. Bu oran sıcaklık oranı olarak okunamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Güneşsiz andaki durum",
      "body": "Gelen ışınım sıfırken güneşten katkı gelmez. Önceden birikmiş ısı ve çevre alışverişi sıcaklıkta fark yaratabilir. Yansıtıcılığı 0,25 olan için 0 W, Yansıtıcılığı 0,75 olan için 0 W okunur."
    },
    {
      "title": "Gelen gücü iki paya böl",
      "body": "Yansıtıcılığı düşük çatı daha büyük payı soğurur. Grafik yüzeyler arasındaki güç farkını gösterir. Yansıtıcılığı 0,25 olan için 375 W, Yansıtıcılığı 0,75 olan için 125 W okunur."
    },
    {
      "title": "Öğle ışınımında soğurma",
      "body": "Eşit alan ve ışınımda güç oranı 0,75 / 0,25 = 3 olur. Bu oran sıcaklık oranı olarak okunamaz. Yansıtıcılığı 0,25 olan için 750 W, Yansıtıcılığı 0,75 olan için 250 W okunur."
    }
  ],
  "worked": {
    "title": "Gelen gücü iki paya böl",
    "prompt": "Bir metrekarelik iki çatı örneğinin güneş yansıtıcılığı 0,25 ve 0,75. Üzerlerine düşen toplam güneş ışınımını değiştir. İki yüzey de ışığı geçirmiyor. Grafikte o anda yüzeyde soğurulan güneş gücü gösteriliyor. Yüzeye gelen güneş ışınımı 500 W/m² için Yansıtıcılığı 0,25 olan ve Yansıtıcılığı 0,75 olan değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Yüzeye gelen güneş ışınımı 500 W/m² için iki durumu aynı birimle yaz. Soğurulan güç (W) = ışınım (W/m²) × 1 m² × (1 − güneş yansıtıcılığı).",
      "Işınım 500 W/m² iken ilk çatı 500 × 0,75 = 375 W, ikinci çatı 500 × 0,25 = 125 W soğurur. Aradaki 250 W bu örnek alan içindir.",
      "Çizelgenin 500 W/m² satırında hesabı denetle. Yansıtıcılığı 0,25 olan için 375 W, Yansıtıcılığı 0,75 olan için 125 W okunur."
    ],
    "result": "Yansıtıcılığı 0,25 olan için 375 W, Yansıtıcılığı 0,75 olan için 125 W okunur. Yansıtıcılığı düşük çatı daha büyük payı soğurur. Grafik yüzeyler arasındaki güç farkını gösterir."
  },
  "misconceptions": [
    {
      "myth": "Soğurulan watt çatı sıcaklığını verir.",
      "truth": "Sıcaklık için ısı geçişlerinin ve birikimin birlikte çözülmesi gerekir."
    },
    {
      "myth": "Yüzeyin yansıttığı ve soğurduğu paylar bağımsızdır.",
      "truth": "Opak yüzeyde aynı güneş ışınımı için bu iki payın toplamı birdir."
    }
  ],
  "glossary": [
    {
      "term": "Güneş yansıtıcılığı",
      "definition": "Gelen güneş enerjisinin yüzeyden geri yansıyan payı."
    },
    {
      "term": "Soğurma oranı",
      "definition": "Gelen enerjinin malzemede kalan kesri."
    },
    {
      "term": "Opak yüzey",
      "definition": "İncelenen güneş ışınımını arka tarafa geçirmeyen yüzey."
    },
    {
      "term": "Isıl yayma",
      "definition": "Yüzeyin sıcaklığına bağlı kızılötesi enerji yayması."
    },
    {
      "term": "Enerji dengesi",
      "definition": "Giren, çıkan ve biriken enerji terimlerinin birlikte hesabı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Yazın aynı saatte iki çatının sıcaklığını ölçerken yansıtıcılığa ek hangi malzeme özelliklerini ve çevre koşullarını eşleştirirsin? Isıl yayma, rüzgâr, yüzeyin ısı kapasitesi ve iç mekâna geçiş grafikte yoktur. Yansıtıcılık görünür rengin yanı sıra güneş tayfının diğer dalga boylarına da bağlıdır."
    ],
    "topics": [
      "Güneş yansıtıcılığı",
      "Opak yüzey",
      "Enerji dengesi"
    ]
  },
  "quiz": [
    {
      "question": "Bir opak çatı gelen güneş ışığının %75'ini yansıtıyorsa ne kadarı soğurulur?",
      "options": [
        "%25",
        "%75",
        "%100"
      ],
      "answer": 0,
      "explanation": "Opak bir yüzeyde gelen güneş enerjisi yansıyan ve soğurulan paylara ayrılır. Soğurulan güç yüzey sıcaklığının hesaplanmasına katkı yapan girdilerden yalnız biridir. Yansıtıcılığı düşük çatı daha büyük payı soğurur. Grafik yüzeyler arasındaki güç farkını gösterir."
    },
    {
      "question": "Çatı Rengi ve Soğurulan Güneş Gücü örneğinde Yüzeye gelen güneş ışınımı 0 W/m² iken “Yansıtıcılığı 0,75 olan” için hangi değer elde edilir?",
      "options": [
        "0 W",
        "1 W",
        "2 W"
      ],
      "answer": 0,
      "explanation": "Soğurulan güç (W) = ışınım (W/m²) × 1 m² × (1 − güneş yansıtıcılığı). Yansıtıcılığı 0,25 olan için 0 W, Yansıtıcılığı 0,75 olan için 0 W okunur."
    },
    {
      "question": "Çatı Rengi ve Soğurulan Güneş Gücü örneğinde Yüzeye gelen güneş ışınımı 1000 W/m² iken “Yansıtıcılığı 0,25 olan” için hangi değer elde edilir?",
      "options": [
        "750 W",
        "1125 W",
        "1875 W"
      ],
      "answer": 0,
      "explanation": "Soğurulan güç (W) = ışınım (W/m²) × 1 m² × (1 − güneş yansıtıcılığı). Yansıtıcılığı 0,25 olan için 750 W, Yansıtıcılığı 0,75 olan için 250 W okunur."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın güneş yansıtıcılığı kavramıyla ilişkilendir."
    },
    {
      "href": "renk-teorisi.html",
      "title": "Renk",
      "why": "Renk dersindeki örneği bu çalışmada kullandığın güneş yansıtıcılığı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Serin çatılar rehberi",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_cool_roofs.pdf",
      "note": "Bir yüzeyde güneş yansıtıcılığı ve ısıl yaymanın etkilerini açıklar."
    },
    {
      "title": "Sandia PVPMC · Panel düzlemindeki ışınım",
      "url": "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/",
      "note": "Doğrudan, yayılı ve yerden yansıyan ışınım bileşenlerini ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
