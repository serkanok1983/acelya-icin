window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["havza-hidrograflari"] = {
  "slug": "havza-hidrograflari",
  "predict": "Her havzada damlaların çıkışa en sık ulaştığı an ne zaman olur?",
  "transfer": {
    "prompt": "Bir kol en çok 2 m³/s, diğeri 3 m³/s taşıyor. Ortak tepe 2 m³/s olabilir mi?",
    "answer": "Olamaz. İkinci kol tek başına 3 m³/s’ye ulaştığında ilk kolun katkısı sıfır bile olsa toplam en az 3 m³/s olur."
  },
  "title": "İki Havzanın Hidrografı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki derenin getirdiği toplam su değişmeden taşkın tepesi alçalabilir mi? İkinci kolun tepesini 2 m³/s yap. Gecikmeyi sıfırdan dört saate çıkar.",
  "hook": "İki derenin getirdiği toplam su değişmeden taşkın tepesi alçalabilir mi? Köprünün hemen yukarısında iki dere birleşiyor. İki kol da aynı hacimde su taşıyor. İlk kolun suyu çekilirken ikincisi kabarsa köprünün altındaki en yüksek debi nasıl değişir?",
  "bigIdea": "Hidrografta eğrinin altında kalan alan su hacmini, tepenin yüksekliği birim zamanda geçen en büyük hacmi verir. Kolların varış saatleri değişince tepeler ayrılabilir.",
  "story": [
    "Birer kilometrekarelik iki havzanın her birinde 10 mm etkin yağış akışa katılıyor. Birincide su hızla toplanıyor. İkincide izlediği yollar zamana yayılıyor. Çıkış kesitindeki debiyi yağışın başladığı andan itibaren izle. Yağış ilk başladığında çıkıştaki iki debi neden aynı olabilir?",
    "Bir kentleşme araştırmasında yüksek tepeyi tek başına daha fazla yağışa bağlamak yanıltıcı olur. Eş alanlı olayların sürelerini ve etkin yağış hacimlerini ayrı ayrı denetleyen bir eşleştirme kurabilirsin. Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir. Sekizinci saatte iki debinin eşitliği daha önce neyi gizler?"
  ],
  "core": [
    {
      "heading": "Hidrograf",
      "body": "Debinin belirli bir kesitte zaman boyunca izlediği eğri. Hidrograf bir kesitten geçen debinin zamanla değişimini gösterir. Eğrinin altındaki alan su hacmini, en yüksek noktanın konumu ise tepe zamanını verir.",
      "formula": "Hacim = taban süresi × tepe debisi / 2. Hızlı havza 4 saatte, yavaş havza 8 saatte boşalır. Tepeler sırasıyla 1. ve 3. saattedir."
    },
    {
      "heading": "Dördüncü saatte iki çıkış",
      "body": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer. Dördüncü saatte ilk üçgen tabana iner. İkincisi tepeden sıfıra beş saatte iner ve tepe debisinin 4/5’ini taşır. 2 × 10.000 m³ / (8 × 3.600 s) × 4/5 ≈ 0,556 m³/s."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir. Suyunu ortak çıkış kesitine gönderen arazinin tamamı."
    },
    {
      "heading": "Her saati kendi içinde topla",
      "body": "Ortak noktadaki debiyi bulmak için iki kolun aynı andaki debilerini toplarsın. Farklı saatlerde ölçülen en yüksek değerleri toplamak, bu iki tepenin aynı anda geldiğini varsaymak olur. Bu örnekte birleşim ile ölçüm noktası arasında ek depolama yok.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dört saat sonra</strong>",
        "On bin metreküp suyu sekiz saatte boşaltan üçgen biçimli akış eğrisi üçüncü saatte tepeye ulaşıyor. Dördüncü saatte debi ne olur?",
        "Tepe debisi 2 × 10.000 / (8 × 3.600) ≈ 0,694 m³/s. İnişin beş saatinden biri geçince tepe değerinin beşte dördü kalır.",
        "Debi yaklaşık 0,556 m³/s olur. Dört saatte boşalan hızlı havzada ise doğrudan akış biter."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kollar-bulusunca\">İki kolun tepesini ayır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki kolun tepesini ayır",
        "id": "deney-kollar-bulusunca",
        "predict": "İki dere kolundan aynı hacimler akarken birleşim yerindeki en yüksek debi yarıya inebilir mi?",
        "do": "İkinci kolun tepesini 2 m³/s yap. Gecikmeyi sıfırdan dört saate çıkar.",
        "observe": "Yeşil eğrinin tepesi önce alçalır. Dört saat farkta iki ayrı üçgeni seçebilirsin.",
        "explain": "Mavi çizgi ilk kolu, sarı çizgi ikinci kolu, kalın yeşil çizgi toplamı gösterir. Aynı anda aynı debideki çizgiler örtüşür."
      },
      {
        "title": "Başlangıç debisi",
        "predict": "Yağış ilk başladığında çıkıştaki iki debi neden aynı olabilir?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 0 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 0 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur.",
        "explain": "Sıfır debi, örnek olayın henüz çıkışa katkıda bulunmadığı başlangıç koşuludur.",
        "id": "deney-baslangic-debisi"
      },
      {
        "title": "Dördüncü saatte iki çıkış",
        "predict": "Dördüncü saatte hangi dere hâlâ yağış olayının suyunu taşır?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 4 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 4 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur.",
        "explain": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer.",
        "id": "deney-dorduncu-saatte-iki-cikis"
      },
      {
        "title": "Eğrinin sonu",
        "predict": "Sekizinci saatte iki debinin eşitliği daha önce neyi gizler?",
        "do": "“Yağış başlangıcından geçen süre” sürgüsünde 8 saat değerini seç. Hızlı havza ile Yavaş havza satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış başlangıcından geçen süre 8 saat değerinde Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur.",
        "explain": "Her iki dere başlangıç düzeyine döner. Buna rağmen dere yatakları aynı saatlerde aynı debiyi görmemiştir.",
        "id": "deney-egrinin-sonu"
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıç debisi",
      "body": "Sıfır debi, örnek olayın henüz çıkışa katkıda bulunmadığı başlangıç koşuludur. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    },
    {
      "title": "Dördüncü saatte iki çıkış",
      "body": "Hızlı havzadaki doğrudan akış sona ererken yavaş havzanın iniş kolu sürer. Hızlı havza için 0 m³/s, Yavaş havza için 0,556 m³/s okunur."
    },
    {
      "title": "Eğrinin sonu",
      "body": "Her iki dere başlangıç düzeyine döner. Buna rağmen dere yatakları aynı saatlerde aynı debiyi görmemiştir. Hızlı havza için 0 m³/s, Yavaş havza için 0 m³/s okunur."
    }
  ],
  "worked": {
    "title": "İki eş üçgen",
    "prompt": "Her kolun debisi iki saatte sıfırdan 2 m³/s’ye ulaşıp iki saatte sıfıra iniyor. Bir kol dört saat gecikirse ne olur?",
    "steps": [
      "Bir üçgenin tabanı dört saat, yani 14.400 saniye. Yüksekliği 2 m³/s.",
      "Hacim 14.400 × 2 ÷ 2 = 14.400 m³. İki kolda toplam 28.800 m³ su var.",
      "Aynı anda gelirse iki tepe 4 m³/s eder. Dört saat fark varsa ilk akış biterken ikincisi başlar."
    ],
    "result": "Ortak tepe 2 m³/s’ye düşer. Toplam su hacmi değişmedi."
  },
  "misconceptions": [
    {
      "myth": "Yüksek tepe her zaman daha büyük hacimdir.",
      "truth": "Kısa ve sivri bir eğri ile uzun ve basık bir eğrinin alanları eşit olabilir."
    },
    {
      "myth": "Havzanın yarısı dördüncü saatte boşalmıştır.",
      "truth": "Geçen sürenin oranı, değişken debinin taşıdığı hacim oranını doğrudan vermez."
    }
  ],
  "glossary": [
    {
      "term": "Hidrograf",
      "definition": "Debinin belirli bir kesitte zaman boyunca izlediği eğri."
    },
    {
      "term": "Etkin yağış",
      "definition": "Bu modelde dere çıkışına yüzey akışı olarak ulaşan yağış payı."
    },
    {
      "term": "Tepe debisi",
      "definition": "Bir olay sırasında görülen en yüksek anlık su geçişi."
    },
    {
      "term": "Taban süresi",
      "definition": "Doğrudan akışın başlayıp bitmesi arasında geçen süre."
    },
    {
      "term": "Havza",
      "definition": "Suyunu ortak çıkış kesitine gönderen arazinin tamamı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir kentleşme araştırmasında yüksek tepeyi tek başına daha fazla yağışa bağlamak yanıltıcı olur. Eş alanlı olayların sürelerini ve etkin yağış hacimlerini ayrı ayrı denetleyen bir eşleştirme kurabilirsin. Eğriler gözlemden alınmış taşkın kayıtları değil, alanları eşit iki üçgendir. Taban akımı sıfır alınır. Bir dere için taşkın tahmini yapabilmek üzere yağışın dağılımı ve gerçek debi ölçümleri gerekir."
    ],
    "topics": [
      "Hidrograf",
      "Tepe debisi",
      "Havza"
    ]
  },
  "quiz": [
    {
      "question": "Ortak hidrografın tek bir noktasını bulmak için ne toplarsın?",
      "options": [
        "Aynı andaki iki debiyi",
        "İki tepenin saatini",
        "Toplam hacimlerin yarısını"
      ],
      "answer": 0,
      "explanation": "Her saniye iki koldan o saniyede gelen su birleşir. Tek tek en yüksek değerler farklı anlara ait olabilir."
    },
    {
      "question": "Yavaş havzanın üçgen akış eğrisinde yağış başladığı anda doğrudan akış debisi kaçtır?",
      "options": [
        "0 m³/s",
        "1 m³/s",
        "2 m³/s"
      ],
      "answer": 0,
      "explanation": "Üçgenin sol köşesi zaman eksenindedir. Yağıştan gelen su henüz çıkışa ulaşmamıştır."
    },
    {
      "question": "Doğrudan akışı dördüncü saatte biten hızlı havzada, yeni yağış olmazsa sekizinci saatte doğrudan akış debisi ne olur?",
      "options": [
        "0 m³/s",
        "1 m³/s",
        "2 m³/s"
      ],
      "answer": 0,
      "explanation": "Sekizinci saat üçgenin dışında kalır. Doğrudan akış sıfırdır."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın hidrograf kavramıyla ilişkilendir."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Atmosfer ve Hava dersindeki örneği bu çalışmada kullandığın hidrograf kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "USGS · Akarsu debisi ve su döngüsü",
      "url": "https://www.usgs.gov/water-science-school/science/streamflow-and-water-cycle",
      "note": "Akarsu akışının yağış, zaman ve havza yüzeyiyle ilişkisini açıklar."
    },
    {
      "title": "USGS · Yüzey akışı",
      "url": "https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle",
      "note": "Yüzeyde ilerleyen suyu sızma ve depolamadan ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki derenin getirdiği toplam su değişmeden taşkın tepesi alçalabilir mi?",
    "intro": "Köprünün hemen yukarısında iki dere birleşiyor. İki kol da aynı hacimde su taşıyor. İlk kolun suyu çekilirken ikincisi kabarsa köprünün altındaki en yüksek debi nasıl değişir?",
    "lens": "Damlaların çıkış çizgisine vardığı zaman aralıklarını karşılaştır. Aynı sayıda damla hangi havzada daha yüksek bir sütun kuruyor?",
    "practice": "Akışların saatini ayarla",
    "takeaway": "Hidrografta eğrinin altında kalan alan su hacmini, tepenin yüksekliği birim zamanda geçen en büyük hacmi verir. Kolların varış saatleri değişince tepeler ayrılabilir."
  },
  "moments": {
    "Tek sağanak": {
      "at": 500,
      "question": "Bu anda hangi çıkışta on damlanın tamamı birikti?",
      "description": "Solda son damla da çıkışa vardı. Sağdaki şeritte henüz yalnız iki damla var."
    },
    "İki sağanak": {
      "at": 500,
      "question": "İkinci sağanağı geciktirmek sol çıkışta kaç damlanın yolda kalmasına yol açtı?",
      "description": "İlk beş damla çıktı, ikinci beşli hâlâ yolda. İki sağanakta da toplam on damla olacak."
    }
  }
};
