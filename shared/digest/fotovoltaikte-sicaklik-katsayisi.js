window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fotovoltaikte-sicaklik-katsayisi"] = {
  "slug": "fotovoltaikte-sicaklik-katsayisi",
  "predict": "Hücreler seçilen sıcaklığa ulaştığında hangi panel kaç watt fazla güç verir?",
  "transfer": {
    "prompt": "İki panel de 400 W ile başlarsa 15 °C’de hangi panelin gücü daha büyük olur?",
    "answer": "A’nın sıcaklık farkı −10 °C. İki eksi çarpılınca A’nın gücü %5 artarak 420 W olur. B’de %2,5 artışla 410 W bulurum."
  },
  "title": "Güneş Hücresinde Sıcaklık Katsayısı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Güneş aynı parlaklıktayken daha sıcak panel neden daha az güç verebilir? A’yı 410 W’a ayarla. Hücreleri 25 °C’den 45 °C’ye ısıtırken iki noktayı izle.",
  "hook": "Güneş aynı parlaklıktayken daha sıcak panel neden daha az güç verebilir? Bir panelin etiketindeki güç, hücrelerin belirli bir sıcaklıktaki ölçümüdür. Güneşte ısınan hücreler bu koşuldan uzaklaşır. İki paneli karşılaştırırken etiketin yanında hangi sayıya bakarsın?",
  "bigIdea": "Negatif sıcaklık katsayısı, hücre sıcaklığı her derece arttığında referans gücün hangi payının kaybolduğunu gösterir. Bu karşılaştırmada ışınımı sabit tutuyoruz.",
  "story": [
    "Aynı ışınımda 25 °C hücre sıcaklığında 400 W veren iki örnek modül var. Güç sıcaklık katsayıları derece başına sırasıyla −%0,4 ve −%0,3. Hücre sıcaklığını değiştirerek doğru akım güçlerini karşılaştır. Referanstan daha serin hücrede hangi katsayı daha büyük güç verir?",
    "Çatıda güç düşüşü gözlediğinde bunu sıcaklığa bağlamadan önce ışınımı, gölgeyi ve hücre sıcaklığını hangi zamanlarda eşleştirirsin? Işınım sabit ve referans düzeyindedir. Hücre sıcaklığı ortam sıcaklığıyla eşit sayılmaz. Seçilen aralıkta doğrusal yaklaşım kullanılır, dönüştürücü sınırı modele girmez. En sıcak adımda güç eğrileri neden daha çok ayrılır?"
  ],
  "core": [
    {
      "heading": "Sıcaklık katsayısı",
      "body": "Referans gücün bir derece sıcaklık değişimine karşı bağıl değişimi. Sıcaklık katsayısı referans güç üzerinden uygulanır. Negatif katsayılı modüllerde referanstan sıcak koşulda güç azalır, soğuk koşulda artar.",
      "formula": "Güç = 400 × [1 + γ × (hücre sıcaklığı − 25)] W. γ değerleri −0,004 ve −0,003 /°C alınır."
    },
    {
      "heading": "On derecelik ısınma",
      "body": "Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur. 35 °C, referansın on derece üstündedir. İlk modül 400 × 0,96 = 384 W, ikinci modül 400 × 0,97 = 388 W verir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Işınım sabit ve referans düzeyindedir. Hücre sıcaklığı ortam sıcaklığıyla eşit sayılmaz. Seçilen aralıkta doğrusal yaklaşım kullanılır, dönüştürücü sınırı modele girmez. Modülden dönüştürme öncesinde alınan elektrik gücü."
    },
    {
      "heading": "İki doğrunun kesişmesi",
      "body": "Burada 25 °C’de A’nın gücünü sen seçiyorsun. B’ninki 400 W. A her derece için kendi referans gücünün %0,5’ini, B ise %0,25’ini kaybediyor. Çizgiler kesiştiğinde A’nın başlangıçtaki üstünlüğü tükenmiş olur.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>On derecelik ısınma</strong>",
        "İki panel de aynı ışınımda 25 °C’de 400 W veriyor. Sıcaklık katsayıları derece başına −%0,4 ve −%0,3. Hücreler 35 °C’ye ulaştığında aradaki fark kaç watt olur?",
        "Hücre sıcaklığı 35 °C için iki durumu aynı birimle yaz. Güç = 400 × [1 + γ × (hücre sıcaklığı − 25)] W. γ değerleri −0,004 ve −0,003 /°C alınır.",
        "35 °C, referansın on derece üstündedir. İlk modül 400 × 0,96 = 384 W, ikinci modül 400 × 0,97 = 388 W verir.",
        "Çizelgenin 35 °C satırında hesabı denetle. Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur.",
        "Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur. Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#panel-esigi\">Etiketi yüksek paneli sına</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Etiketi yüksek paneli sına",
        "id": "deney-panel-esigi",
        "predict": "25 °C’de 10 W önde olan panelin üstünlüğü 45 °C’de de sürer mi?",
        "do": "A’yı 410 W’a ayarla. Hücreleri 25 °C’den 45 °C’ye ısıtırken iki noktayı izle.",
        "observe": "Önce sarı nokta yukarıda kalır. Yaklaşık 35 °C’de iki çizgi yer değiştirir.",
        "explain": "Doğrular seçilen aralık için yaklaşık bir modeldir. Hücrenin sıcaklığı ile hava sıcaklığı farklı olabilir."
      },
      {
        "title": "Referanstan serin hücre",
        "predict": "Referanstan daha serin hücrede hangi katsayı daha büyük güç verir?",
        "do": "“Hücre sıcaklığı” sürgüsünde 15 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 15 °C değerinde Katsayı −%0,4/°C için 416 W, Katsayı −%0,3/°C için 412 W okunur.",
        "explain": "Derece farkı negatif olduğunda iki eksi çarpan artı verir. Mutlak katsayısı büyük modülün artışı fazladır.",
        "id": "deney-referanstan-serin-hucre"
      },
      {
        "title": "On derecelik ısınma",
        "predict": "On derecelik artış iki modülde kaç watt fark yaratır?",
        "do": "“Hücre sıcaklığı” sürgüsünde 35 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 35 °C değerinde Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur.",
        "explain": "Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur.",
        "id": "deney-on-derecelik-isinma"
      },
      {
        "title": "Sıcak öğleden sonra",
        "predict": "En sıcak adımda güç eğrileri neden daha çok ayrılır?",
        "do": "“Hücre sıcaklığı” sürgüsünde 55 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 55 °C değerinde Katsayı −%0,4/°C için 352 W, Katsayı −%0,3/°C için 364 W okunur.",
        "explain": "Sabit eğimler aynı referans noktasından ayrılır. Sıcaklık farkı büyüdükçe güç farkı da doğrusal artar.",
        "id": "deney-sicak-ogleden-sonra"
      }
    ]
  },
  "wow": [
    {
      "title": "Referanstan serin hücre",
      "body": "Derece farkı negatif olduğunda iki eksi çarpan artı verir. Mutlak katsayısı büyük modülün artışı fazladır. Katsayı −%0,4/°C için 416 W, Katsayı −%0,3/°C için 412 W okunur."
    },
    {
      "title": "On derecelik ısınma",
      "body": "Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur. Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur."
    },
    {
      "title": "Sıcak öğleden sonra",
      "body": "Sabit eğimler aynı referans noktasından ayrılır. Sıcaklık farkı büyüdükçe güç farkı da doğrusal artar. Katsayı −%0,4/°C için 352 W, Katsayı −%0,3/°C için 364 W okunur."
    }
  ],
  "worked": {
    "title": "Etikette 410 W",
    "prompt": "A 410 W ile başlıyor. Hücre 45 °C’ye çıkınca hangi panel önde?",
    "steps": [
      "Sıcaklık artışı 45 − 25 = 20 °C.",
      "A’da kayıp %10 olur. 410’dan 41 W çıkar.",
      "B’de kayıp %5 olur. 400’den 20 W çıkar."
    ],
    "result": "A 369 W, B 380 W verir. Artık B 11 W öndedir."
  },
  "misconceptions": [
    {
      "myth": "Sıcakta güneş hep daha güçlü üretir.",
      "truth": "Işınım sabitken negatif katsayı hücre ısındıkça gücü düşürür."
    },
    {
      "myth": "Yüzde katsayısı her derecede yeniden çarpılır.",
      "truth": "Bu doğrusal yaklaşımda her derece için referans gücün sabit bir payı alınır."
    }
  ],
  "glossary": [
    {
      "term": "Sıcaklık katsayısı",
      "definition": "Referans gücün bir derece sıcaklık değişimine karşı bağıl değişimi."
    },
    {
      "term": "Hücre sıcaklığı",
      "definition": "Elektriği üreten güneş hücresinin kendi sıcaklığı."
    },
    {
      "term": "Referans güç",
      "definition": "Modüle belirli koşullar altında atanan güç değeri."
    },
    {
      "term": "Işınım şiddeti",
      "definition": "Yüzeyin birim alanına ulaşan ışık gücü."
    },
    {
      "term": "Doğru akım gücü",
      "definition": "Modülden dönüştürme öncesinde alınan elektrik gücü."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Çatıda güç düşüşü gözlediğinde bunu sıcaklığa bağlamadan önce ışınımı, gölgeyi ve hücre sıcaklığını hangi zamanlarda eşleştirirsin? Işınım sabit ve referans düzeyindedir. Hücre sıcaklığı ortam sıcaklığıyla eşit sayılmaz. Seçilen aralıkta doğrusal yaklaşım kullanılır, dönüştürücü sınırı modele girmez."
    ],
    "topics": [
      "Sıcaklık katsayısı",
      "Referans güç",
      "Doğru akım gücü"
    ]
  },
  "quiz": [
    {
      "question": "Bu modelde sıcaklık katsayısını hangi güce uygularsın?",
      "options": [
        "25 °C’deki referans güce",
        "Bir önceki derecedeki güce",
        "İki panelin toplam gücüne"
      ],
      "answer": 0,
      "explanation": "Doğrusal model her derece için aynı watt değişimini kullanır. Bu yüzden çarpılan güç sabittir."
    },
    {
      "question": "Hücre 15 °C’ye soğudu. 25 °C’de 400 W veren ve her derecelik artışta 1,2 W kaybeden modül şimdi kaç watt verir?",
      "options": [
        "412 W",
        "618 W",
        "1030 W"
      ],
      "answer": 0,
      "explanation": "Sıcaklık 10 °C düştü. Her derecede 1,2 W geri kazanırsın. Güç 400 + 12 = 412 W olur."
    },
    {
      "question": "25 °C’de 400 W veren panel her derecelik sıcaklık artışında 1,6 W kaybediyor. 55 °C’de gücü nedir?",
      "options": [
        "352 W",
        "528 W",
        "880 W"
      ],
      "answer": 0,
      "explanation": "Sıcaklık farkı 55 − 25 = 30 °C. Kayıp 30 × 1,6 = 48 W olduğundan panelin gücü 400 − 48 = 352 W olur."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın sıcaklık katsayısı kavramıyla ilişkilendir."
    },
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın sıcaklık katsayısı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Sandia PVPMC · PVWatts güç modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
      "note": "Işınım, hücre sıcaklığı ve doğru akım gücü arasındaki basitleştirilmiş ilişkiyi açıklar."
    },
    {
      "title": "Sandia PVPMC · Fuentes sıcaklık modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/cell-temperature/fuentes-cell-temperature/",
      "note": "Modül sıcaklığına katkı yapan ışınım, hava ve montaj koşullarını inceler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Güneş aynı parlaklıktayken daha sıcak panel neden daha az güç verebilir?",
    "intro": "Bir panelin etiketindeki güç, hücrelerin belirli bir sıcaklıktaki ölçümüdür. Güneşte ısınan hücreler bu koşuldan uzaklaşır. İki paneli karşılaştırırken etiketin yanında hangi sayıya bakarsın?",
    "lens": "Kayıp şeritlerini karşılaştır. İki modülün de termometresi aynı yüksekliğe çıktığında geriye kaç watt kaldığına bak.",
    "practice": "Etiket gücünün ötesine bak",
    "takeaway": "Negatif sıcaklık katsayısı, hücre sıcaklığı her derece arttığında referans gücün hangi payının kaybolduğunu gösterir. Bu karşılaştırmada ışınımı sabit tutuyoruz."
  },
  "moments": {
    "50 °C": {
      "at": 500,
      "question": "Sıcaklık yolun yarısındayken kayıp şeritlerinin farkı kaç watt?",
      "description": "12,5 derecelik artışta kayıplar 20 ve 15 W. Aralarındaki fark 5 W."
    },
    "35 °C": {
      "at": 500,
      "question": "Termometreler 30 °C’ye geldiğinde iki kayıp kaç watt oldu?",
      "description": "Beş derecelik artışta ilk panel 8 W, diğeri 6 W kaybeder."
    }
  }
};
