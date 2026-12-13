window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ruzgar-hizinin-dagilimi"] = {
  "slug": "ruzgar-hizinin-dagilimi",
  "title": "Aynı Ortalama Hızda İki Rüzgâr",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ortalama rüzgâr hızı aynı olan iki günde havanın taşıdığı ortalama güç yoğunluğu eşit midir? Rüzgârın kinetik güç yoğunluğu hızın küpüne bağlıdır.",
  "hook": "Ortalama rüzgâr hızı aynı olan iki günde havanın taşıdığı ortalama güç yoğunluğu eşit midir? Bir gün boyunca rüzgâr hep 6 m/s essin.",
  "predict": "Ortalama güç yoğunluğu, rüzgârın sürekli 6 m/s estiği güne göre nasıl değişir?",
  "transfer": {
    "prompt": "Rüzgâr üç saat boyunca 4 m/s, ardından bir saat boyunca 8 m/s hızla esiyor. Aynı hava yoğunluğunda hangi bölümde birim alandan daha çok kinetik enerji geçer?",
    "answer": "Hız ikiye katlanınca güç yoğunluğu sekiz katına çıkar. Yavaş geçen bir saatte taşınan enerjiyi bir birim sayarsan ilk bölümde üç, son bölümde sekiz birim enerji geçer. Kısa süren hızlı rüzgârın payı daha büyüktür."
  },
  "bigIdea": "Rüzgârın kinetik güç yoğunluğu hızın küpüne bağlıdır. Dolayısıyla ortalama hızın küpü ile hız küplerinin zaman ortalaması genellikle farklıdır.",
  "story": [
    "Bir gün boyunca rüzgâr hep 6 m/s essin. Öbür günde sürenin yarısında bundan seçtiğin kadar yavaş, yarısında aynı miktar hızlı essin. Hava yoğunluğu her iki günde de 1,2 kg/m³. Sapma sıfırken iki gün hangi bakımdan aynılaşır?",
    "Aynı yıllık ortalama hızı bildiren iki ölçüm istasyonunu değerlendirirken hız sınıflarının süreleri ve ölçüm yüksekliği neden gerekir? Hesap havadaki kinetik güç içindir. Türbin çıkışı, güç eğrisi, çalışmaya başlama eşiği ve durma koşulları farklı bir hesap gerektirir. Sapma dört olduğunda hızlı yarım günün etkisi nasıl değişir?"
  ],
  "core": [
    {
      "heading": "Güç yoğunluğu",
      "body": "Akıma dik birim alandan geçen kinetik enerji hızı. Rüzgârın kinetik güç yoğunluğu hızın küpüne bağlıdır. Dolayısıyla ortalama hızın küpü ile hız küplerinin zaman ortalaması genellikle farklıdır.",
      "formula": "Güç yoğunluğu = 0,5 × 1,2 × v³. Değişken günde 6 − x ve 6 + x hızları için bulunan iki yoğunluğun ortalamasını al."
    },
    {
      "heading": "Küplerin ağırlığı",
      "body": "Sekiz metrelik hızın küpü dört metrelik hızın küpünün sekiz katıdır. Eşit süre bu farkı silmez. Sapma 2 m/s için hızlar 4 ve 8 m/s olur. (0,6 × 64 + 0,6 × 512) / 2 = 172,8 W/m², sabit günde 129,6 W/m² bulunur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Hesap havadaki kinetik güç içindir. Türbin çıkışı, güç eğrisi, çalışmaya başlama eşiği ve durma koşulları farklı bir hesap gerektirir. Gerçek türbin çıkışının rüzgâr hızına bağlı davranışı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Aynı Ortalama Hızda İki Rüzgâr grafiğine dön</a>. Yatay eksen ortalama hızdan sapma (m/s), düşey eksen W/m². Kesikli çizgi İki eş süreli hız durumunu gösterir.",
    "experiments": [
      {
        "title": "Tek hızlı iki gün",
        "predict": "Sapma sıfırken iki gün hangi bakımdan aynılaşır?",
        "do": "“Ortalama hızdan sapma” sürgüsünde 0 m/s değerini seç. Sabit altı metre/saniye ile İki eş süreli hız satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama hızdan sapma 0 m/s değerinde Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 129,6 W/m² okunur.",
        "explain": "Sapma olmadığında iki zaman dilimindeki hava da aynı hızla geçer ve iki eğri aynı değerle başlar."
      },
      {
        "title": "Küplerin ağırlığı",
        "predict": "Dört ile sekiz metre/saniyenin katkıları neden birbirini götürmez?",
        "do": "“Ortalama hızdan sapma” sürgüsünde 2 m/s değerini seç. Sabit altı metre/saniye ile İki eş süreli hız satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama hızdan sapma 2 m/s değerinde Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 172,8 W/m² okunur.",
        "explain": "Sekiz metrelik hızın küpü dört metrelik hızın küpünün sekiz katıdır. Eşit süre bu farkı silmez."
      },
      {
        "title": "Büyüyen hız salınımı",
        "predict": "Sapma dört olduğunda hızlı yarım günün etkisi nasıl değişir?",
        "do": "“Ortalama hızdan sapma” sürgüsünde 4 m/s değerini seç. Sabit altı metre/saniye ile İki eş süreli hız satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama hızdan sapma 4 m/s değerinde Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 302,4 W/m² okunur.",
        "explain": "Aynı ortalama korunurken hız dağılımı yayılır. Hızlı bölüm güç yoğunluğunun daha büyük payını taşır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek hızlı iki gün",
      "body": "Sapma olmadığında iki zaman dilimindeki hava da aynı hızla geçer ve iki eğri aynı değerle başlar. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 129,6 W/m² okunur."
    },
    {
      "title": "Küplerin ağırlığı",
      "body": "Sekiz metrelik hızın küpü dört metrelik hızın küpünün sekiz katıdır. Eşit süre bu farkı silmez. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 172,8 W/m² okunur."
    },
    {
      "title": "Büyüyen hız salınımı",
      "body": "Aynı ortalama korunurken hız dağılımı yayılır. Hızlı bölüm güç yoğunluğunun daha büyük payını taşır. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 302,4 W/m² okunur."
    }
  ],
  "worked": {
    "title": "Küplerin ağırlığı",
    "prompt": "Bir gün boyunca rüzgâr hep 6 m/s essin. Öbür günde sürenin yarısında bundan seçtiğin kadar yavaş, yarısında aynı miktar hızlı essin. Hava yoğunluğu her iki günde de 1,2 kg/m³. Ortalama hızdan sapma 2 m/s için Sabit altı metre/saniye ve İki eş süreli hız değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Ortalama hızdan sapma 2 m/s için iki durumu aynı birimle yaz. Güç yoğunluğu = 0,5 × 1,2 × v³. Değişken günde 6 − x ve 6 + x hızları için bulunan iki yoğunluğun ortalamasını al.",
      "Sapma 2 m/s için hızlar 4 ve 8 m/s olur. (0,6 × 64 + 0,6 × 512) / 2 = 172,8 W/m², sabit günde 129,6 W/m² bulunur.",
      "Çizelgenin 2 m/s satırında hesabı denetle. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 172,8 W/m² okunur."
    ],
    "result": "Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 172,8 W/m² okunur. Sekiz metrelik hızın küpü dört metrelik hızın küpünün sekiz katıdır. Eşit süre bu farkı silmez."
  },
  "misconceptions": [
    {
      "myth": "Ortalama hız küpü her zaman ortalama gücü verir.",
      "truth": "Doğrusal olmayan hız bağıntısı nedeniyle önce her hızdaki güç hesaplanır."
    },
    {
      "myth": "Havadaki gücün tamamı elektrik olur.",
      "truth": "Rotor, çalışma aralığı ve dönüşüm kayıpları elektrik çıkışını ayrıca belirler."
    }
  ],
  "glossary": [
    {
      "term": "Güç yoğunluğu",
      "definition": "Akıma dik birim alandan geçen kinetik enerji hızı."
    },
    {
      "term": "Zaman ortalaması",
      "definition": "Değerlerin sürme paylarıyla ağırlıklandırılmış ortalaması."
    },
    {
      "term": "Hız sapması",
      "definition": "Anlık hız ile örnekteki ortalama hız arasındaki farkın büyüklüğü."
    },
    {
      "term": "Hava yoğunluğu",
      "definition": "Bir metreküp havanın kütlesi."
    },
    {
      "term": "Güç eğrisi",
      "definition": "Gerçek türbin çıkışının rüzgâr hızına bağlı davranışı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı yıllık ortalama hızı bildiren iki ölçüm istasyonunu değerlendirirken hız sınıflarının süreleri ve ölçüm yüksekliği neden gerekir? Hesap havadaki kinetik güç içindir. Türbin çıkışı, güç eğrisi, çalışmaya başlama eşiği ve durma koşulları farklı bir hesap gerektirir."
    ],
    "topics": [
      "Güç yoğunluğu",
      "Hız sapması",
      "Güç eğrisi"
    ]
  },
  "quiz": [
    {
      "question": "Eşit süreli hızlardan hızlı olanın katkısını büyüten terim hangisidir?",
      "options": [
        "Hızın üçüncü kuvveti",
        "Günün takvim tarihi",
        "Yalnız ortalama hız etiketi"
      ],
      "answer": 0,
      "explanation": "Rüzgârın kinetik güç yoğunluğu hızın küpüne bağlıdır. Dolayısıyla ortalama hızın küpü ile hız küplerinin zaman ortalaması genellikle farklıdır. Sekiz metrelik hızın küpü dört metrelik hızın küpünün sekiz katıdır. Eşit süre bu farkı silmez."
    },
    {
      "question": "Aynı Ortalama Hızda İki Rüzgâr örneğinde Ortalama hızdan sapma 0 m/s iken “İki eş süreli hız” için hangi değer elde edilir?",
      "options": [
        "129,6 W/m²",
        "194,4 W/m²",
        "324 W/m²"
      ],
      "answer": 0,
      "explanation": "Güç yoğunluğu = 0,5 × 1,2 × v³. Değişken günde 6 − x ve 6 + x hızları için bulunan iki yoğunluğun ortalamasını al. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 129,6 W/m² okunur."
    },
    {
      "question": "Aynı Ortalama Hızda İki Rüzgâr örneğinde Ortalama hızdan sapma 4 m/s iken “Sabit altı metre/saniye” için hangi değer elde edilir?",
      "options": [
        "129,6 W/m²",
        "194,4 W/m²",
        "324 W/m²"
      ],
      "answer": 0,
      "explanation": "Güç yoğunluğu = 0,5 × 1,2 × v³. Değişken günde 6 − x ve 6 + x hızları için bulunan iki yoğunluğun ortalamasını al. Sabit altı metre/saniye için 129,6 W/m², İki eş süreli hız için 302,4 W/m² okunur."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın güç yoğunluğu kavramıyla ilişkilendir."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın güç yoğunluğu kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Küçük rüzgâr sistemleri",
      "url": "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook",
      "note": "Rüzgâr gücünün hız ve süpürülen alanla ilişkisini ve gerçek güç eğrilerini açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
