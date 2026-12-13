window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fotovoltaikte-sicaklik-katsayisi"] = {
  "slug": "fotovoltaikte-sicaklik-katsayisi",
  "predict": "Hücreler seçilen sıcaklığa ulaştığında hangi panel kaç watt fazla güç verir?",
  "transfer": {
    "prompt": "Aynı ışınımda 25 °C’de 300 W veren bir panelin hücreleri 45 °C’ye ulaşıyor. Güç katsayısı derece başına −%0,4 ise kaybı her derecede kalan güçten mi hesaplarsın?",
    "answer": "Doğrusal model, her derece için 300 W’ın yüzde 0,4’ünü kullanır. Bu, derece başına 1,2 W kayıp demektir. Yirmi derecelik farkta 24 W eksilir ve panel 276 W verir."
  },
  "title": "Güneş Hücresinde Sıcaklık Katsayısı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı ışınımı alan eş güçte iki modül sıcak bir öğleden sonra neden farklı güç verir? Sıcaklık katsayısı referans güç üzerinden uygulanır.",
  "hook": "İki güneş paneli de 25 °C hücre sıcaklığında 400 W güç veriyor. Işık aynı kaldığı hâlde hücreler ısındığında neden biri daha fazla güç kaybediyor?",
  "bigIdea": "Bu örnekte iki panelin de <strong>sıcaklık katsayısı</strong> negatif. Hücre sıcaklığı her derece arttığında bir panel 400 W’ın %0,4’ünü, diğeri %0,3’ünü kaybeder. Sıfıra daha yakın olan −%0,3/°C katsayısı burada her derecede daha az güç kaybı demektir.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Güneş Hücresinde Sıcaklık Katsayısı grafiğine dön</a>. Yatay eksen hücre sıcaklığı (°C), düşey eksen W. Kesikli çizgi Katsayı −%0,3/°C durumunu gösterir.",
    "experiments": [
      {
        "title": "Referanstan serin hücre",
        "predict": "Referanstan daha serin hücrede hangi katsayı daha büyük güç verir?",
        "do": "“Hücre sıcaklığı” sürgüsünde 15 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 15 °C değerinde Katsayı −%0,4/°C için 416 W, Katsayı −%0,3/°C için 412 W okunur.",
        "explain": "Derece farkı negatif olduğunda iki eksi çarpan artı verir. Mutlak katsayısı büyük modülün artışı fazladır."
      },
      {
        "title": "On derecelik ısınma",
        "predict": "On derecelik artış iki modülde kaç watt fark yaratır?",
        "do": "“Hücre sıcaklığı” sürgüsünde 35 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 35 °C değerinde Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur.",
        "explain": "Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur."
      },
      {
        "title": "Sıcak öğleden sonra",
        "predict": "En sıcak adımda güç eğrileri neden daha çok ayrılır?",
        "do": "“Hücre sıcaklığı” sürgüsünde 55 °C değerini seç. Katsayı −%0,4/°C ile Katsayı −%0,3/°C satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hücre sıcaklığı 55 °C değerinde Katsayı −%0,4/°C için 352 W, Katsayı −%0,3/°C için 364 W okunur.",
        "explain": "Sabit eğimler aynı referans noktasından ayrılır. Sıcaklık farkı büyüdükçe güç farkı da doğrusal artar."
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
    "title": "On derecelik ısınma",
    "prompt": "Aynı ışınımda 25 °C hücre sıcaklığında 400 W veren iki örnek modül var. Güç sıcaklık katsayıları derece başına sırasıyla −%0,4 ve −%0,3. Hücre sıcaklığını değiştirerek doğru akım güçlerini karşılaştır. Hücre sıcaklığı 35 °C için Katsayı −%0,4/°C ve Katsayı −%0,3/°C değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Hücre sıcaklığı 35 °C için iki durumu aynı birimle yaz. Güç = 400 × [1 + γ × (hücre sıcaklığı − 25)] W. γ değerleri −0,004 ve −0,003 /°C alınır.",
      "35 °C, referansın on derece üstündedir. İlk modül 400 × 0,96 = 384 W, ikinci modül 400 × 0,97 = 388 W verir.",
      "Çizelgenin 35 °C satırında hesabı denetle. Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur."
    ],
    "result": "Katsayı −%0,4/°C için 384 W, Katsayı −%0,3/°C için 388 W okunur. Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur."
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
      "question": "Hangi sıcaklıkta katsayıları farklı iki modül de 400 W verir?",
      "options": [
        "25 °C",
        "0 °C",
        "55 °C"
      ],
      "answer": 0,
      "explanation": "Sıcaklık katsayısı referans güç üzerinden uygulanır. Negatif katsayılı modüllerde referanstan sıcak koşulda güç azalır, soğuk koşulda artar. Katsayılar arasındaki 0,001 birimlik fark on derece ve 400 W ile çarpılınca dört watt olur."
    },
    {
      "question": "Güneş Hücresinde Sıcaklık Katsayısı örneğinde Hücre sıcaklığı 15 °C iken “Katsayı −%0,3/°C” için hangi değer elde edilir?",
      "options": [
        "412 W",
        "618 W",
        "1030 W"
      ],
      "answer": 0,
      "explanation": "Güç = 400 × [1 + γ × (hücre sıcaklığı − 25)] W. γ değerleri −0,004 ve −0,003 /°C alınır. Katsayı −%0,4/°C için 416 W, Katsayı −%0,3/°C için 412 W okunur."
    },
    {
      "question": "Güneş Hücresinde Sıcaklık Katsayısı örneğinde Hücre sıcaklığı 55 °C iken “Katsayı −%0,4/°C” için hangi değer elde edilir?",
      "options": [
        "352 W",
        "528 W",
        "880 W"
      ],
      "answer": 0,
      "explanation": "Güç = 400 × [1 + γ × (hücre sıcaklığı − 25)] W. γ değerleri −0,004 ve −0,003 /°C alınır. Katsayı −%0,4/°C için 352 W, Katsayı −%0,3/°C için 364 W okunur."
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
  "revision": "Aralık 2026"
};
