window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birlesimlerde-isil-kopru"] = {
  "slug": "birlesimlerde-isil-kopru",
  "title": "Birleşimlerde Çizgisel Isı Köprüsü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı yüzey alanına sahip iki cephede birleşim detayı ısı kaybını nasıl değiştirir? Çizgisel ısı köprüsü hesabı, birleşimin düz yüzey hesabına getirdiği ek ısı geçişini uzunluğu boyunca toplar.",
  "hook": "Aynı yüzey alanına sahip iki cephede birleşim detayı ısı kaybını nasıl değiştirir? İki çizimde de yüzeylerden hesaplanan temel ısı kaybı 120 W.",
  "predict": "Turuncu çizgi boyunca oluşan kayıp her cephede yüzey kaybına kaç watt ekler?",
  "transfer": {
    "prompt": "Aynı toplam cam alanını tek büyük pencereyle veya çok sayıda küçük pencereyle sağlıyorsun. Küçük pencerelerin toplam kenar uzunluğu iki katına çıkarsa kenarlardaki ek ısı kaybı nasıl değişir?",
    "answer": "Birim uzunluk başına kayıp ve sıcaklık farkı aynı kalırsa kenarlardaki ek kayıp iki katına çıkar. Camın düz yüzeyinden geçen ısı için alan aynı kaldığından pencere sisteminin toplam kaybı daha düşük bir oranda artar."
  },
  "bigIdea": "Çizgisel ısı köprüsü hesabı, birleşimin düz yüzey hesabına getirdiği ek ısı geçişini uzunluğu boyunca toplar. Aynı alan ve sıcaklık farkı toplam kaybı tek başına belirlemez.",
  "story": [
    "İki çizimde de yüzeylerden hesaplanan temel ısı kaybı 120 W. İç ve dış ortam arasında 20 K sıcaklık farkı var. Kenar birleşimlerinin çizgisel ek katsayısı bir detayda 0,20 W/(m·K), diğerinde 0,05 W/(m·K). Birleşim uzunluğu sıfırken iki cephe neden hâlâ ısı kaybeder?",
    "Köşe birleşimi çok olan bir planı düz bir planla karşılaştırırken alan çizelgesinin yanına hangi uzunluk dökümünü eklersin? Referans yüzey ölçüleri iki detay için aynıdır. Noktasal köprüler, hava kaçışı ve yüzey sıcaklığı dikkate alınmadı. Katsayılar örnek bir karşılaştırma içindir. Uzunluk kırk metreye gelince detay farkı kaç watta çıkar?"
  ],
  "core": [
    {
      "heading": "Çizgisel ısı köprüsü",
      "body": "Birleşim boyunca düz yüzey hesabından sapan ek ısı geçişi. Çizgisel ısı köprüsü hesabı, birleşimin düz yüzey hesabına getirdiği ek ısı geçişini uzunluğu boyunca toplar. Aynı alan ve sıcaklık farkı toplam kaybı tek başına belirlemez.",
      "formula": "Toplam kayıp gücü = 120 W + ψ × birleşim uzunluğu × 20 K. ψ çizgisel ek ısı geçiş katsayısıdır."
    },
    {
      "heading": "Yirmi metrelik kenar detayı",
      "body": "Katsayı farkı 0,15 W/(m·K) olup yirmi metre ve yirmi kelvinle çarpılınca 60 W ek fark verir. Yirmi metrede ilk birleşim 0,20 × 20 × 20 = 80 W, ikincisi 20 W ekler. Düz yüzeylerle toplamlar 200 W ve 140 W olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Referans yüzey ölçüleri iki detay için aynıdır. Noktasal köprüler, hava kaçışı ve yüzey sıcaklığı dikkate alınmadı. Katsayılar örnek bir karşılaştırma içindir. Etkisi bir çizgi boyunca sürmeyen yerel ek ısı geçişi."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Birleşimlerde Çizgisel Isı Köprüsü grafiğine dön</a>. Yatay eksen birleşim uzunluğu (m), düşey eksen W. Kesikli çizgi Katsayı 0,05 W/(m·K) durumunu gösterir.",
    "experiments": [
      {
        "title": "Birleşimsiz referans yüzey",
        "predict": "Birleşim uzunluğu sıfırken iki cephe neden hâlâ ısı kaybeder?",
        "do": "“Birleşim uzunluğu” sürgüsünde 0 m değerini seç. Katsayı 0,20 W/(m·K) ile Katsayı 0,05 W/(m·K) satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Birleşim uzunluğu 0 m değerinde Katsayı 0,20 W/(m·K) için 120 W, Katsayı 0,05 W/(m·K) için 120 W okunur.",
        "explain": "Sıfır çizgisel katkıda ortak düz yüzey kaybı kalır. Grafiğin iki çizgisi bu yüzden sıfırdan başlamaz."
      },
      {
        "title": "Yirmi metrelik kenar detayı",
        "predict": "Yirmi metrede yalnız ek kayıp ile toplam kayıp nasıl ayrılır?",
        "do": "“Birleşim uzunluğu” sürgüsünde 20 m değerini seç. Katsayı 0,20 W/(m·K) ile Katsayı 0,05 W/(m·K) satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Birleşim uzunluğu 20 m değerinde Katsayı 0,20 W/(m·K) için 200 W, Katsayı 0,05 W/(m·K) için 140 W okunur.",
        "explain": "Katsayı farkı 0,15 W/(m·K) olup yirmi metre ve yirmi kelvinle çarpılınca 60 W ek fark verir."
      },
      {
        "title": "Uzun birleşimde ayrışma",
        "predict": "Uzunluk kırk metreye gelince detay farkı kaç watta çıkar?",
        "do": "“Birleşim uzunluğu” sürgüsünde 40 m değerini seç. Katsayı 0,20 W/(m·K) ile Katsayı 0,05 W/(m·K) satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Birleşim uzunluğu 40 m değerinde Katsayı 0,20 W/(m·K) için 280 W, Katsayı 0,05 W/(m·K) için 160 W okunur.",
        "explain": "Temel kayıp her iki tarafta aynı olduğu için farkı uzunlukla orantılı büyüyen birleşim terimleri belirler."
      }
    ]
  },
  "wow": [
    {
      "title": "Birleşimsiz referans yüzey",
      "body": "Sıfır çizgisel katkıda ortak düz yüzey kaybı kalır. Grafiğin iki çizgisi bu yüzden sıfırdan başlamaz. Katsayı 0,20 W/(m·K) için 120 W, Katsayı 0,05 W/(m·K) için 120 W okunur."
    },
    {
      "title": "Yirmi metrelik kenar detayı",
      "body": "Katsayı farkı 0,15 W/(m·K) olup yirmi metre ve yirmi kelvinle çarpılınca 60 W ek fark verir. Katsayı 0,20 W/(m·K) için 200 W, Katsayı 0,05 W/(m·K) için 140 W okunur."
    },
    {
      "title": "Uzun birleşimde ayrışma",
      "body": "Temel kayıp her iki tarafta aynı olduğu için farkı uzunlukla orantılı büyüyen birleşim terimleri belirler. Katsayı 0,20 W/(m·K) için 280 W, Katsayı 0,05 W/(m·K) için 160 W okunur."
    }
  ],
  "worked": {
    "title": "Yirmi metrelik kenar detayı",
    "prompt": "İki çizimde de yüzeylerden hesaplanan temel ısı kaybı 120 W. İç ve dış ortam arasında 20 K sıcaklık farkı var. Kenar birleşimlerinin çizgisel ek katsayısı bir detayda 0,20 W/(m·K), diğerinde 0,05 W/(m·K). Birleşim uzunluğu 20 m için Katsayı 0,20 W/(m·K) ve Katsayı 0,05 W/(m·K) değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Birleşim uzunluğu 20 m için iki durumu aynı birimle yaz. Toplam kayıp gücü = 120 W + ψ × birleşim uzunluğu × 20 K. ψ çizgisel ek ısı geçiş katsayısıdır.",
      "Yirmi metrede ilk birleşim 0,20 × 20 × 20 = 80 W, ikincisi 20 W ekler. Düz yüzeylerle toplamlar 200 W ve 140 W olur.",
      "Çizelgenin 20 m satırında hesabı denetle. Katsayı 0,20 W/(m·K) için 200 W, Katsayı 0,05 W/(m·K) için 140 W okunur."
    ],
    "result": "Katsayı 0,20 W/(m·K) için 200 W, Katsayı 0,05 W/(m·K) için 140 W okunur. Katsayı farkı 0,15 W/(m·K) olup yirmi metre ve yirmi kelvinle çarpılınca 60 W ek fark verir."
  },
  "misconceptions": [
    {
      "myth": "Isı köprüsü katsayısı doğrudan toplam watt verir.",
      "truth": "Katsayı uzunluk ve sıcaklık farkıyla çarpılınca ek güç bulunur."
    },
    {
      "myth": "Isı köprüsü kaldırılırsa yüzeyden kayıp da biter.",
      "truth": "Düz yüzey kaybı iki detayda da ayrı bir temel terimdir."
    }
  ],
  "glossary": [
    {
      "term": "Çizgisel ısı köprüsü",
      "definition": "Birleşim boyunca düz yüzey hesabından sapan ek ısı geçişi."
    },
    {
      "term": "Çizgisel katsayı",
      "definition": "Birim uzunluk ve sıcaklık farkı başına ek ısı geçiş gücü."
    },
    {
      "term": "Referans yüzey",
      "definition": "Düz yüzey kaybını hesaplarken kullanılan ölçüm sınırı."
    },
    {
      "term": "Sıcaklık farkı",
      "definition": "Akışı yönlendiren iki ortam arasındaki sıcaklık ayrımı."
    },
    {
      "term": "Noktasal köprü",
      "definition": "Etkisi bir çizgi boyunca sürmeyen yerel ek ısı geçişi."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Köşe birleşimi çok olan bir planı düz bir planla karşılaştırırken alan çizelgesinin yanına hangi uzunluk dökümünü eklersin? Referans yüzey ölçüleri iki detay için aynıdır. Noktasal köprüler, hava kaçışı ve yüzey sıcaklığı dikkate alınmadı. Katsayılar örnek bir karşılaştırma içindir."
    ],
    "topics": [
      "Çizgisel ısı köprüsü",
      "Referans yüzey",
      "Noktasal köprü"
    ]
  },
  "quiz": [
    {
      "question": "İki detayın farkını tek başına hangi ifade verir?",
      "options": [
        "Katsayı farkı × uzunluk × sıcaklık farkı",
        "Sadece cephe alanı",
        "120 W × uzunluk"
      ],
      "answer": 0,
      "explanation": "Çizgisel ısı köprüsü hesabı, birleşimin düz yüzey hesabına getirdiği ek ısı geçişini uzunluğu boyunca toplar. Aynı alan ve sıcaklık farkı toplam kaybı tek başına belirlemez. Katsayı farkı 0,15 W/(m·K) olup yirmi metre ve yirmi kelvinle çarpılınca 60 W ek fark verir."
    },
    {
      "question": "Birleşimlerde Çizgisel Isı Köprüsü örneğinde Birleşim uzunluğu 0 m iken “Katsayı 0,05 W/(m·K)” için hangi değer elde edilir?",
      "options": [
        "120 W",
        "180 W",
        "300 W"
      ],
      "answer": 0,
      "explanation": "Toplam kayıp gücü = 120 W + ψ × birleşim uzunluğu × 20 K. ψ çizgisel ek ısı geçiş katsayısıdır. Katsayı 0,20 W/(m·K) için 120 W, Katsayı 0,05 W/(m·K) için 120 W okunur."
    },
    {
      "question": "Birleşimlerde Çizgisel Isı Köprüsü örneğinde Birleşim uzunluğu 40 m iken “Katsayı 0,20 W/(m·K)” için hangi değer elde edilir?",
      "options": [
        "280 W",
        "420 W",
        "700 W"
      ],
      "answer": 0,
      "explanation": "Toplam kayıp gücü = 120 W + ψ × birleşim uzunluğu × 20 K. ψ çizgisel ek ısı geçiş katsayısıdır. Katsayı 0,20 W/(m·K) için 280 W, Katsayı 0,05 W/(m·K) için 160 W okunur."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın çizgisel ısı köprüsü kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın çizgisel ısı köprüsü kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Passive House Institute · Isı köprüleri",
      "url": "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridge_definition",
      "note": "Düz yüzey hesabından sapan yerel ısı akışını tanımlar."
    },
    {
      "title": "Passive House Institute · Isı köprüleri kataloğu",
      "url": "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridges_catalogue",
      "note": "Birleşim detaylarının çizgisel ısı kaybına etkisini örnekler."
    }
  ],
  "revision": "Aralık 2026"
};
