window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["esit-mesafede-harmonik-ortalama"] = {
  "slug": "esit-mesafede-harmonik-ortalama",
  "predict": "İki yöndeki süreleri toplarsan bütün yolun ortalama hızı kaç çıkar?",
  "transfer": {
    "prompt": "Bir tren 90 kilometreyi saatte 45, sonraki 90 kilometreyi saatte 90 kilometre hızla gidiyor. Duraksız yolculuğun ortalama hızı neden 67,5 çıkmaz?",
    "answer": "İlk bölüm iki saat, ikinci bölüm bir saat sürer. Tren 180 kilometreyi üç saatte aldığı için ortalama hızı saatte 60 kilometredir. Düşük hızda geçirilen süre iki kat olduğu için bu hızın ağırlığı da iki kattır."
  },
  "title": "Eşit Mesafede Harmonik Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bisikletle 12 kilometre gidip aynı yoldan döneceksin. Dönüşte hızını iki katına çıkarırsan turun ortalama hızı neden 18 km/sa olmaz?",
  "hook": "Bisikletle 12 kilometre gidip aynı yoldan döneceksin. Dönüşte hızını iki katına çıkarırsan turun ortalama hızı neden 18 km/sa olmaz?",
  "bigIdea": "Eşit mesafelerde toplam zamanı yavaş bölüm daha çok belirlediği için ortalama hız harmonik ortalamadır.",
  "story": [
    "Gidiş hızı 12 km/sa ve yol 12 kilometre. Dönüşte de 12 kilometre var. Yokuş, meraklı bir bisikletçinin iki hızın aritmetik ortalamasını almasına yol açıyor. Kronometreye bakınca yavaş bölümün daha uzun süreyi kapladığı görülüyor.",
    "Burada duraklama süresi sıfır kabul ediliyor. Yarım saatlik bir mola eklersen toplam kilometre aynı kalır ve payda büyür. Ortalama hız ile başlangıçtan bitişe yer değiştirmeyi süreye bölen ortalama vektörel hızı da ayır."
  ],
  "core": [
    {
      "heading": "Harmonik ortalama",
      "body": "Her bölümün süresini yolun uzunluğunu o bölümün hızına bölerek bul. İki süreyi topla ve toplam 24 kilometreyi bu toplama böl. Eşit uzunluktaki bölümler için sonuç iki hızın harmonik ortalamasıdır. Zamanlar eşit olsaydı aritmetik ortalama uygun olurdu."
    },
    {
      "heading": "Bölüm süresi",
      "body": "Dönüş 24 km/sa ise gidiş 60, dönüş 30 dakika sürer. 24 km / 1,5 sa = 16 km/sa bulunur. İki uçtaki anlık hızın aritmetik ortalaması bundan büyüktür. Gidiş 12/12 saat, dönüş 12/24 saattir. Süreleri toplayınca bir buçuk saat bulursun."
    },
    {
      "heading": "Toplam yol",
      "body": "Eşit süreler boyunca alınan yollar hızlarla orantılıdır. Toplam yolu toplam süreye bölmek o durumda aritmetik ortalamayı verir. Mola mesafeye bir şey eklemeden süreyi büyütür. Burada duraklama süresi sıfır kabul ediliyor."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bisikletle 12 kilometre gidip aynı yoldan döneceksin. Dönüşte hızını iki katına çıkarırsan turun ortalama hızı neden 18 km/sa olmaz?",
    "experiments": [
      {
        "title": "Yavaş dönüş",
        "predict": "“Dönüş hızı” için 6 km/sa seçildiğinde turun ortalama hızı için hangi değeri beklersin?",
        "do": "“Dönüş hızı” sürgüsünü ilk konuma (6 km/sa) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Turun bölümü sırasıyla okunduğunda geçen süre (dk) için tabloda şu değerler görülür: Gidiş → 60 dk, Dönüş → 120 dk. Hesabın sonucu 8 km/sa.",
        "explain": "Gidiş 12/12 saat, dönüş 12/24 saattir. Süreleri toplayınca bir buçuk saat bulursun. Dönüş 24 km/sa ise gidiş 60, dönüş 30 dakika sürer. 24 km / 1,5 sa = 16 km/sa bulunur. İki uçtaki anlık hızın aritmetik ortalaması bundan büyüktür."
      },
      {
        "title": "Eşit mesafe ve süre",
        "predict": "Dönüş hızı 6 km/sa yerine 18 km/sa olduğunda turun ortalama hızı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (6 km/sa) oku. Ardından 18 km/sa seçerek aynı göstergeyi karşılaştır.",
        "observe": "Turun ortalama hızı ilk ayarda 8 km/sa, 18 km/sa seçildiğinde 14,4 km/sa. İki durumda da hesap kuralı aynı.",
        "explain": "Her bölümün süresini yolun uzunluğunu o bölümün hızına bölerek bul. İki süreyi topla ve toplam 24 kilometreyi bu toplama böl. Eşit uzunluktaki bölümler için sonuç iki hızın harmonik ortalamasıdır. Zamanlar eşit olsaydı aritmetik ortalama uygun olurdu."
      },
      {
        "title": "Hızlı dönüşün sınırı",
        "predict": "“Dönüş hızı” için 36 km/sa seçildiğinde elde edeceğin turun ortalama hızı hangi varsayıma bağlı kalır?",
        "do": "“Dönüş hızı” sürgüsünde 36 km/sa seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "36 km/sa ayarında turun ortalama hızı 18 km/sa olarak okunur. Başlangıç ayarındaki gösterge 14,4 km/sa idi.",
        "explain": "Burada duraklama süresi sıfır kabul ediliyor. Yarım saatlik bir mola eklersen toplam kilometre aynı kalır ve payda büyür. Ortalama hız ile başlangıçtan bitişe yer değiştirmeyi süreye bölen ortalama vektörel hızı da ayır."
      }
    ]
  },
  "wow": [
    {
      "title": "Harmonik ortalama ve başlangıç değeri",
      "body": "“Dönüş hızı” için 6 km/sa seçildiğinde turun ortalama hızı 8 km/sa. Gidiş 12/12 saat, dönüş 12/24 saattir. Süreleri toplayınca bir buçuk saat bulursun."
    },
    {
      "title": "Bölüm süresi ve karşılaştırma",
      "body": "Dönüş 24 km/sa ise gidiş 60, dönüş 30 dakika sürer. 24 km / 1,5 sa = 16 km/sa bulunur. İki uçtaki anlık hızın aritmetik ortalaması bundan büyüktür."
    },
    {
      "title": "Toplam yol ve yorum sınırı",
      "body": "Burada duraklama süresi sıfır kabul ediliyor. Yarım saatlik bir mola eklersen toplam kilometre aynı kalır ve payda büyür. Ortalama hız ile başlangıçtan bitişe yer değiştirmeyi süreye bölen ortalama vektörel hızı da ayır."
    }
  ],
  "worked": {
    "title": "Eşit Mesafede Harmonik Ortalama · hesabı kur",
    "prompt": "Eşit mesafe ve süre. Bisikletle 12 kilometre gidip aynı yoldan döneceksin. Dönüşte hızını iki katına çıkarırsan turun ortalama hızı neden 18 km/sa olmaz?",
    "steps": [
      "Dönüş 24 km/sa ise gidiş 60, dönüş 30 dakika sürer.",
      "24 km / 1,5 sa = 16 km/sa bulunur.",
      "İki uçtaki anlık hızın aritmetik ortalaması bundan büyüktür."
    ],
    "result": "Eşit mesafelerde toplam zamanı yavaş bölüm daha çok belirlediği için ortalama hız harmonik ortalamadır."
  },
  "misconceptions": [
    {
      "myth": "Gidiş ve dönüş aynı yol olduğundan iki hızın aritmetik ortalaması otomatik olarak tur hızıdır.",
      "truth": "Gidiş 12/12 saat, dönüş 12/24 saattir. Süreleri toplayınca bir buçuk saat bulursun. Eşit süreler boyunca alınan yollar hızlarla orantılıdır. Toplam yolu toplam süreye bölmek o durumda aritmetik ortalamayı verir."
    },
    {
      "myth": "Dönüşü iki kat hızlandırmak bütün turu iki kat hızlandırır.",
      "truth": "Burada duraklama süresi sıfır kabul ediliyor. Yarım saatlik bir mola eklersen toplam kilometre aynı kalır ve payda büyür. Ortalama hız ile başlangıçtan bitişe yer değiştirmeyi süreye bölen ortalama vektörel hızı da ayır."
    }
  ],
  "glossary": [
    {
      "term": "Harmonik ortalama",
      "definition": "İki eşit mesafe için toplam mesafeyi toplam süreye eşitleyen hız."
    },
    {
      "term": "Bölüm süresi",
      "definition": "Sabit hızlı bir yolda mesafenin hızla bölümü."
    },
    {
      "term": "Toplam yol",
      "definition": "Gidiş ve dönüşte alınan yolların skaler toplamı."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sürüşleri ikişer eşit süreli bölüme ayıran bir kayıt düzeni kur. Bu kez mesafeler değiştiği için toplam yolun toplam süreye bölümü hızların aritmetik ortalamasına döner. Hız ortalamasını seçmeden önce neyin eşit tutulduğunu sor."
    ],
    "topics": [
      "Harmonik ortalama",
      "Bölüm süresi",
      "Toplam yol"
    ]
  },
  "quiz": [
    {
      "question": "Dönüş hızı 24 km/sa iken tur kaç dakika sürer?",
      "options": [
        "60 dakika",
        "90 dakika",
        "120 dakika"
      ],
      "answer": 1,
      "explanation": "Gidiş 12/12 saat, dönüş 12/24 saattir. Süreleri toplayınca bir buçuk saat bulursun."
    },
    {
      "question": "Hızların aritmetik ortalaması hangi durumda tur hızına eşittir?",
      "options": [
        "İki yol aynı uzunluktaysa",
        "Dönüş çok kısaysa",
        "İki sürüşün süreleri eşitse"
      ],
      "answer": 2,
      "explanation": "Eşit süreler boyunca alınan yollar hızlarla orantılıdır. Toplam yolu toplam süreye bölmek o durumda aritmetik ortalamayı verir."
    },
    {
      "question": "Mola da saate dahil edilirse ortalama hız nasıl değişir?",
      "options": [
        "Azalır",
        "Artar",
        "İşaret değiştirir"
      ],
      "answer": 0,
      "explanation": "Mola mesafeye bir şey eklemeden süreyi büyütür."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Harmonik ortalama ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Bölüm süresi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.hmean.html",
      "title": "SciPy · Harmonic mean",
      "note": "Harmonik ortalamayı ters değerler üzerinden tanımlar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      "title": "NIST · Measures of Location",
      "note": "Bir veri kümesinin merkezini özetleyen farklı ölçüleri açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
