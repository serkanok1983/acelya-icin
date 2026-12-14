window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["esit-mesafede-harmonik-ortalama"] = {
  "slug": "esit-mesafede-harmonik-ortalama",
  "predict": "Fenere kadar 12 kilometreyi bir saatte aldın. Seçtiğin dönüş süratiyle saat kaçta iskeleye varırsın? Bütün turdaki ortalama süratin kaç olur?",
  "transfer": {
    "prompt": "Bir tren 90 kilometreyi saatte 45, sonraki 90 kilometreyi saatte 90 kilometre hızla gidiyor. Duraksız yolculuğun ortalama sürati neden 67,5 çıkmaz?",
    "answer": "İlk bölüm iki saat, ikinci bölüm bir saat sürer. Tren 180 kilometreyi üç saatte aldığı için ortalama sürati saatte 60 kilometredir. Düşük hızda geçirilen süre iki kat olduğu için bu hızın ağırlığı da iki kattır."
  },
  "title": "Eşit Mesafede Harmonik Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bisikletle fenere gidip aynı yoldan geri dön. Dönüşte iki kat hızlı sürersen turun ortalama sürati neden saatte 18 kilometreye ulaşmıyor?",
  "hook": "İskeleden saat 10’da yola çıktın. Deniz fenerine vardığında saatin 11’i gösteriyor. Dönüşte arkadaşınla yarışacaksın. O, bütün turu saatte ortalama 18 kilometreyle bitirebilmen için dönüşte 24 km/sa ile gitmenin yeteceğini söylüyor. Bunu yalnız saate bakarak nasıl sınarsın?",
  "bigIdea": "Turun ortalama süratini bulmak için toplam yolu geçen süreye böl. Eşit uzunluktaki iki yolun yavaş olanında daha çok zaman geçirirsin. İki süratin harmonik ortalaması bunu hesaba katar.",
  "story": [
    "Gidiş yolunda her beş dakikada bir kilometre taşı geçiyorsun. On ikinci taşı görünce fenerdesin ve bir saat geçti. Mola vermeden geri dön. Saatte 24 kilometreyle sürersen aynı beş dakikaya iki kilometre taşı sığar. Böylece dönüş yarım saatte bitecek.",
    "Bisiklete bir kamera bağlayıp her beş dakikalık bölüm için bir kare alsaydın gidişten on iki, dönüşten yalnız altı kare görürdün. Kayıtlardan rastgele birini seçsen yavaş gittiğin bölüme denk gelme olasılığın iki kat. İki sürati toplarken neden ikisine aynı ağırlığı vermediğini bu karelerle açıklayabilirsin."
  ],
  "core": [
    {
      "heading": "Kronometreyle başla",
      "body": "İki yönde de 12 kilometre var. Dönüş süratin v km/sa ise dönüşte 12/v saat geçirirsin. Toplam süreyi bulurken iki yöndeki saatleri topla. İki yolun toplamı 24 kilometre. Bu sayıyı toplam saate böldüğünde sonucun birimi km/sa olur.",
      "formula": "Turun ortalama sürati = 24 / (1 + 12/v)"
    },
    {
      "heading": "Bir kilometreye kaç dakika düşüyor?",
      "body": "Saatte 12 kilometre giderken her kilometre beş dakika, saatte 24 kilometre giderken iki buçuk dakika sürüyor. Eşit sayıda kilometre boyunca bu iki süreyi kullandığın için kilometre başına ortalama süren (5 + 2,5) / 2 = 3,75 dakika. Bir saatte 60/3,75 = 16 kilometre gidersin.",
      "formula": "H = 2 / (1/u + 1/v) = 2uv / (u + v)",
      "formulaNote": "Pozitif u ve v süratleri için önce kilometre başına süreleri ortaladık. Sonra bu ortalamanın tersini aldık."
    },
    {
      "heading": "Bir turun iki ölçüsü",
      "body": "Atölyede günlük dildeki “ortalama hız” ifadesi, toplam yolun geçen süreye oranını anlatıyor. Fizikte bu niceliğe <strong>ortalama sürat</strong> denir. Vektörel ortalama hız için başlangıçtan bitişe yer değiştirmeyi süreye bölmen gerekir. İskeleye döndüğünde yer değiştirmen sıfır, katettiğin yol 24 kilometredir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Gidiş boyunca saat hep 60 dakika ilerliyor. Dönüş süratini değiştirirken önce toplam süreyi tahmin et. İkinci adımda saatte kaç kilometreye karşılık geldiğini bul.",
    "experiments": [
      {
        "id": "deney-yavas-donus",
        "title": "Dönüş daha yavaşsa",
        "predict": "Dönüş süratini 6 km/sa seçersen hangi yönde iki kat zaman geçireceksin?",
        "do": "Sürgüyü 6’ya indir. Gidiş ve dönüş sürelerini toplayıp saate çevir.",
        "observe": "Gidiş 60, dönüş 120 dakika. Üç saatte 24 kilometre yol aldın. Ortalama sürat 8 km/sa.",
        "explain": "Saatte 6 kilometreyle iki saat sürüyorsun. Bu yüzden ortalama sürat 6’ya, 12’den daha yakın."
      },
      {
        "id": "deney-esit-mesafe-ve-sure",
        "title": "Süreler ne zaman eşit?",
        "predict": "Dönüşte hangi sürati seçersen iki süre de aynı olur? O zaman iki ortalama eşit çıkar mı?",
        "do": "Dönüşü önce 12, sonra 18 km/sa yap. Her ayarda süratlerin aritmetik ortalamasını turdaki sonuçla karşılaştır.",
        "observe": "12’de iki hesap da 12 km/sa verir. 18’de dönüş 40 dakika. Toplam 100 dakika için tur ortalaması 14,4 km/sa. Aritmetik ortalama 15 km/sa.",
        "explain": "İlk ayarda iki sürat de eşit. Sonrakinde her 100 dakikanın 60’ını daha yavaş sürüyorsun. Zaman paylarını kullanınca 0,6 × 12 + 0,4 × 18 = 14,4."
      },
      {
        "id": "deney-hizli-donusun-siniri",
        "title": "Arkadaşının tahminini sına",
        "predict": "Saatte ortalama 18 kilometreyle bitirmek için dönüşe kaç dakika kalıyor?",
        "do": "24 km/sa ve 36 km/sa seçeneklerini sırayla dene. Her seferinde üstteki tur ortalamasıyla iki sürenin toplamını karşılaştır.",
        "observe": "İlk deneme 90 dakika ve 16 km/sa. İkinci deneme 80 dakika ve 18 km/sa.",
        "explain": "Yirmi dört kilometreyi saatte 18 kilometreyle almak 4/3 saat, yani 80 dakika sürer. Gidişte bir saati kullandın. Kalan 20 dakikaya 12 kilometre sığdırmalısın."
      }
    ]
  },
  "wow": [
    {
      "title": "Dönüş ne kadar hızlanabilir?",
      "body": "Turun ilk 60 dakikası geride kaldı. Dönüşü bir dakikaya bile indirsen toplam süre bir saati geçer. Bu yüzden 24 kilometrelik turda ortalama süratin sonlu hiçbir dönüş süratiyle 24 km/sa olamaz."
    },
    {
      "title": "Hızların yerini değiştir",
      "body": "Gidiş 24, dönüş 12 km/sa olsun. Bu kez fenere daha erken varırsın. Ancak toplam süre yine 90 dakika. Gidiş ve dönüş eşit uzunlukta olduğu için iki sürenin sırası değişti."
    },
    {
      "title": "Yarım saatlik iki bölüm",
      "body": "Yarım saat 12, yarım saat 24 km/sa sürersen toplam 6 + 12 = 18 kilometre gidersin. Eşit sürelere sahip bu örnekte tur ortalamasını aritmetik ortalama verir."
    }
  ],
  "worked": {
    "title": "İskeleye 11.20’de varmak",
    "prompt": "Saat 10’da başladın. İlk 12 kilometre bir saat sürdü. Saat 11.20’de iskeleye varabilmek için dönüşteki sabit süratin ne olmalı? Turun ortalama süratini de hesapla.",
    "steps": [
      "Fenerde saat 11.00. Dönüş için 20 dakika, yani 1/3 saat var.",
      "12 kilometreyi 1/3 saate böl. Gerekli sürat 36 km/sa.",
      "İki yönde toplam süre 4/3 saat. 24 / (4/3) = 18 km/sa."
    ],
    "result": "Saat 11.20’de iskeleye varmak için dönüşte saatte 36 kilometreyle gitmelisin. İki süratin harmonik ortalaması 18 km/sa."
  },
  "misconceptions": [
    {
      "myth": "Aynı yolu iki kez geçtiğim için hızları toplayıp ikiye bölebilirim.",
      "truth": "Bu hesap iki süratte eşit süre geçirdiğini varsayar. Hızın ikiye çıktığında aynı yolun süresi yarıya iner."
    },
    {
      "myth": "Dönüşü iki kat hızlandırınca turun tamamı yarı sürede biter.",
      "truth": "İki saatlik turda yalnız ikinci saati yarıya indirdin. Toplam süre bir buçuk saate düştü."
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
      "Yol uzunlukları farklı olsaydı her bölümün yolunu kendi süratine bölüp süreleri tek tek toplardın. İki bölüm için (d₁ + d₂) / (d₁/u + d₂/v) elde edilir. Bu, süratlerin yol uzunluklarıyla ağırlıklandırılmış harmonik ortalamasıdır."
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
      "explanation": "Gidişte bir saat, dönüşte yarım saat geçti. Bu iki süre 90 dakika eder."
    },
    {
      "question": "Farklı süratlerle ilerlediğinde aritmetik ortalamayı hangi durumda kullanabilirsin?",
      "options": [
        "İki yol aynı uzunluktaysa",
        "Dönüş çok kısaysa",
        "İki sürüşün süreleri eşitse"
      ],
      "answer": 2,
      "explanation": "Aynı süre boyunca iki farklı süratle gittiğinde iki süratin toplam süre içindeki payları eşit olur."
    },
    {
      "question": "Sıfırdan uzun bir molayı da tur süresine katarsan ortalama sürat nasıl değişir?",
      "options": [
        "Azalır",
        "Artar",
        "İşaret değiştirir"
      ],
      "answer": 0,
      "explanation": "Mola boyunca alınan yol sabit kalır. Aynı toplamı daha uzun bir süreye böldüğünde sonuç küçülür."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Bisikletçinin süratini her dakikada bir kaydetmekle her kilometrede bir kaydetmenin farkını araştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Farklı günlerde aynı yolun ne kadar sürdüğünü ölç ve sürelerin dağılımına bak."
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
  "revision": "Aralık 2026",
  "moments": {
    "24 km/sa": {
      "at": 800,
      "question": "Saatte 24 kilometreyle 12 dakika geri döndün. İskeleye kaç kilometre kaldı?",
      "description": "12 dakika saatin beşte biri. Dönüşte 4,8 kilometre aldın. İskeleye 7,2 kilometre kaldı."
    },
    "36 km/sa": {
      "at": 800,
      "question": "Toplam 72 dakika geçti. Fenerden bu yana dönüş yolunun yarısını geçtin mi?",
      "description": "Dönüşte 12 dakika boyunca saatte 36 kilometreyle ilerledin. 7,2 kilometre aldın. Yarı yolu 1,2 kilometre geçtin."
    }
  }
};
