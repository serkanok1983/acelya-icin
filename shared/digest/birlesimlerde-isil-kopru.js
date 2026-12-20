window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birlesimlerde-isil-kopru"] = {
  "slug": "birlesimlerde-isil-kopru",
  "title": "Birleşimlerde Çizgisel Isı Köprüsü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Cam alanı aynı kaldığı hâlde çerçeveler neden ısı kaybını artırıyor? Tek sırada iki pencereyi, iki sırada birer pencereyle karşılaştır.",
  "hook": "Cam alanı aynı kaldığı hâlde çerçeveler neden ısı kaybını artırıyor? Altı metre genişliğinde ve üç metre yüksekliğinde bir cephe çizdin. Her pencereyi ayrı çerçeveleyeceksin. Camı bölünce toplam alanı biliyorsun. Peki kenarlara ne kadar malzeme gerekeceğini de biliyor musun?",
  "predict": "İzlediğin birleşim tamamlanınca solda ve sağda kaç watt ek kayıp göreceksin? İki cephenin toplamları arasında kaç watt fark kalacak?",
  "transfer": {
    "prompt": "Çerçevelerin toplamı 30 m kalırken sıcaklık farkı 20 K’den 10 K’ye inerse ek kayıp kaç olur?",
    "answer": "Çizgisel katsayı aynıysa metre başına kayıp 2 W’tan 1 W’a iner. Otuz metre boyunca 30 W ek kayıp beklerim."
  },
  "bigIdea": "Çizgisel ısı köprüsü, düz yüzey hesabına eklenen bir etkidir. Birleşimin uzunluğunu çizgisel ısı geçiş katsayısı ve sıcaklık farkıyla çarparız.",
  "story": [
    "Bir cetvel ve bir rulo ip al. Duvar boyası için gereken alanı bulurken eni ve boyu ölçüp çarparsın. Şimdi ipi döşemenin duvarla buluştuğu kenara ser. Bu kez metrekaresini hesaplayacağın bir yüzey yok. Aradığın, iki parçanın kaç metre boyunca birbirine değdiği.",
    "Döşeme boyunca dışarıya uzanan bir malzeme, ısıya düz duvardakinden farklı bir yol açabilir. O bölge için ayrıntılı bir hesap yaptığını düşün. Düz yüzeyden beklediğin kaybı zaten saymıştın. Aynı kısmı yeniden saymamak için ayrıntılı hesaptan yalnızca aradaki farkı al."
  ],
  "core": [
    {
      "heading": "Önce düz duvarı kur",
      "body": "İçerisi 22 °C, dışarısı 2 °C olsun. Aradaki 20 °C fark, 20 K büyüklüğündedir. İki cephede de düz yüzeylerin bu koşullarda 120 W ısı kaybettiğini kabul ediyoruz. Karşılaştırmanın ortak başlangıcı bu değer."
    },
    {
      "heading": "Bir metrenin payını bul",
      "body": "Çizgisel ısı geçiş katsayısını ψ harfiyle gösteriyoruz. 0,20 W/(m·K) değeri, bir metre birleşim ve bir kelvin sıcaklık farkı için 0,20 W ek ısı geçişi demek. 20 K farkta aynı metre 4 W ekler.",
      "formula": "Birim uzunluk başına ek kayıp = ψ × sıcaklık farkı"
    },
    {
      "heading": "Çizgiyi yüzeye ekle",
      "body": "Birleşim boyunca kesit aynıysa metre başına bulduğun katkıyı uzunlukla çarp. 10 m boyunca 4 W/m, toplam 40 W ek kayıp demektir. Bu katkıyı düz yüzeyden gelen 120 W’a bir kez eklersin.",
      "formula": "Toplam kayıp gücü = 120 W + ψ × uzunluk × 20 K",
      "formulaNote": "Bu modelde hava sızıntısı ve tek tek bağlantı noktalarının etkisi hesaba katılmıyor."
    },
    {
      "heading": "Sınırın iki yanı",
      "body": "Her pencerenin dört kenarı ayrı bir birleşim. İki bitişik kenar arasında boşluk bırakmasak bile ayrı çerçeveler varsaydığımız için ikisini de sayıyoruz. Gerçek bir ortak dikmede kesite uygun katsayı gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Çizginin katsayısını geriye doğru bul</strong>",
        "Bir cephede 30 m boyunca aynı birleşim var. Düz duvar hesabı 120 W, birleşimli hesap 150 W gösteriyor. Sıcaklık farkı 20 K iken ψ kaçtır?",
        "Birleşime düşen fazlayı ayır. 150 − 120 = 30 W.",
        "Bir metreye düşen katkı 30 W / 30 m = 1 W/m.",
        "Sıcaklık farkını hesaptan çıkar. 1 W/m değerini 20 K’ye böl.",
        "Katsayı 0,05 W/(m·K). Bunu 30 m ve 20 K ile çarpıp 120 W’a eklediğinde yeniden 150 W bulursun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#cerceve-payi\">Aynı açıklığı küçük pencerelere böl</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Aynı açıklığı küçük pencerelere böl",
        "id": "deney-cerceve-payi",
        "predict": "6 × 3 metrelik açıklığı yatay veya düşey olarak iki eşit pencereye bölersen ek kayıp aynı olur mu?",
        "do": "Tek sırada iki pencereyi, iki sırada birer pencereyle karşılaştır.",
        "observe": "Düşey bölme 3 metrelik iki kenar, yatay bölme 6 metrelik iki kenar ekler.",
        "explain": "Sarı kalınlık görünürlük için büyütüldü. Hesapta çerçevenin alanını ihmal ediyoruz."
      },
      {
        "title": "Birleşimsiz referans yüzey",
        "predict": "Sürgüyü sıfıra çekince iki şeridin tamamı da kaybolacak mı?",
        "do": "0 m’yi seç. Ortak kalan bölümün rengini ve değerini kaydet.",
        "observe": "Renkli bölümler yok oluyor. İki gri şerit de 120 W gösteriyor.",
        "explain": "Birleşimin ek katkısını sıfıra indirdin. Düz duvarlar hâlâ ısı kaybediyor.",
        "id": "deney-birlesimsiz-referans-yuzey"
      },
      {
        "title": "Yirmi metrelik kenar detayı",
        "predict": "20 m’de iki ek kaybın oranı toplam kayıpların oranına eşit mi?",
        "do": "20 m’yi seç. İki toplamdan da 120 W’ı çıkar, kalan değerleri birbirine böl.",
        "observe": "Ek katkılar 80 W ve 20 W. Toplamlar ise 200 W ve 140 W.",
        "explain": "Ek katkının oranı 4. İki değere de aynı 120 W eklendiğinde oran 200/140 ≈ 1,43 oluyor.",
        "id": "deney-yirmi-metrelik-kenar-detayi"
      },
      {
        "title": "Uzun birleşimde ayrışma",
        "predict": "Uzunluk 20 m’den 40 m’ye çıktığında iki cephe arasındaki fark nasıl değişir?",
        "do": "20 m ve 40 m ayarlarında her defasında büyük toplamdan küçük toplamı çıkar.",
        "observe": "İlk fark 200 − 140 = 60 W. İkinci fark 280 − 160 = 120 W.",
        "explain": "Ortak 120 W fark hesabında birbirini götürür. Her metre 4 − 1 = 3 W fark yarattığından iki kat uzunlukta fark da iki katına çıkar.",
        "id": "deney-uzun-birlesimde-ayrisma"
      }
    ]
  },
  "wow": [
    {
      "title": "Gri şeridin yaptığı",
      "body": "Beş metrede ek kayıp 5 W’tan 20 W’a yükseldiğinde toplam 125 W’tan 140 W’a çıkar. Oranlar ile farkları aynı karşılaştırmada ayrı ayrı okumayı dene."
    },
    {
      "title": "Köşe saymak yeter mi?",
      "body": "İki cephenin köşe sayısı aynı olabilir. Biri daha yüksekse düşey köşe çizgisi daha uzundur. Birleşim hesabında bu ayrım önem taşır."
    },
    {
      "title": "Wattı saate bağla",
      "body": "İki cephe arasında 60 W sabit kayıp farkı varsa on saatte 600 Wh enerji farkı oluşur. Sıcaklık farkı gün içinde değişirse süreleri ayrı ayrı ele al."
    }
  ],
  "worked": {
    "title": "Pencereyi ortadan ayır",
    "prompt": "Kenarları üçer metre olan iki kare pencerenin çizgisel katsayısı 0,1 W/(m·K) ve sıcaklık farkı 20 K. Ek kayıp kaç watt?",
    "steps": [
      "Üç metre kenarlı bir karenin çevresi 12 metredir.",
      "İki ayrı çerçeve için 24 metre gerekir.",
      "Metre başına kayıp 0,1 × 20 = 2 W olur."
    ],
    "result": "Toplam ek kayıp 48 W. Tek büyük pencerenin 18 metrelik çevresinde ise 36 W hesaplanır."
  },
  "misconceptions": [
    {
      "myth": "Birleşimi iki kat uzatmak bütün kaybı ikiye katlar.",
      "truth": "Sabit kalan yüzey kaybı 120 W. Bu örnekte iki katına çıkan yalnızca birleşimin getirdiği ek kayıp."
    },
    {
      "myth": "Çizgisel katsayı duvarın her metrekaresine uygulanır.",
      "truth": "ψ için uzunluğu metreyle ölçersin. Alanı kullandığın düz yüzey hesabında birimler farklıdır."
    }
  ],
  "glossary": [
    {
      "term": "Çizgisel ısı köprüsü",
      "definition": "Birleşim boyunca ısı akışının düz yüzey hesabından farklılaştığı bölge."
    },
    {
      "term": "Çizgisel katsayı",
      "definition": "Referans yüzey hesabına göre birim uzunluk ve birim sıcaklık farkı başına ısı geçişindeki değişim."
    },
    {
      "term": "Referans yüzey",
      "definition": "Birleşimin etkisini ayırmak için temel hesapta kullanılan düz yüzey."
    },
    {
      "term": "Sıcaklık farkı",
      "definition": "Bu örnekte iç ve dış ortam sıcaklıklarının birbirinden ayrıldığı miktar."
    },
    {
      "term": "Noktasal köprü",
      "definition": "Tek bir bağlantı yeri gibi sınırlı bir noktada ısı geçişini değiştiren ayrıntı."
    }
  ],
  "bridge": {
    "heading": "İki odada neyi sabit tutardın?",
    "body": [
      "İki odanın gece boyunca harcadığı enerjiler farklı çıktı. Farkı birleşimlere bağlamadan önce pencere alanı, sıcaklık değişimi ve hava sızıntısı hakkında hangi ölçümleri isterdin?"
    ],
    "topics": [
      "Çizgisel ısı köprüsü",
      "Referans yüzey",
      "Noktasal köprü"
    ]
  },
  "quiz": [
    {
      "question": "İki kez saydığımız iç kenar hangi varsayıma dayanır?",
      "options": [
        "Camın iki yüzü var",
        "Her pencerenin ayrı çerçevesi var",
        "Pencereler çift camlı"
      ],
      "answer": 1,
      "explanation": "Her panelin çevresi bağımsız sayılıyor. Ortak bir kesitte aynı yöntemi doğrudan kullanamazsın."
    },
    {
      "question": "Temel kayıp 120 W. Birleşim her metrede 4 W ekliyorsa 10 m’de toplam kaç watt olur?",
      "options": [
        "40 W",
        "124 W",
        "160 W"
      ],
      "answer": 2,
      "explanation": "Önce 10 × 4 = 40 W ek katkıyı bul, sonra 120 W ekle."
    },
    {
      "question": "İki çizginin ek kayıpları 4 ve 1 W/m. 20 m birleşimde toplamlar arasındaki fark kaç watt olur?",
      "options": [
        "60 W",
        "80 W",
        "120 W"
      ],
      "answer": 0,
      "explanation": "Ortak yüzey kaybı farkı etkilemez. Metre başına 3 W fark, 20 m’de 60 W eder."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Düz duvar boyunca iletimle geçen ısıyı malzeme ve kalınlık üzerinden hesapla."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Bir cephede döşeme kenarlarının dış duvarla nasıl birleştiğini çizimden oku."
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
  "revision": "Aralık 2026",
  "moments": {
    "10 m": {
      "at": 500,
      "question": "Beş metrede oluşan 15 W farkı hangi iki sayıdan çıkardın? Kalan beş metreyi eklerken 120 W’ı nasıl hesaba kattın?",
      "description": "İlk 5 m tarandı. Soldaki şerit 120 + 20 W, sağdaki 120 + 5 W gösteriyor."
    },
    "5 m": {
      "at": 500,
      "question": "Tarama bittiğinde hangi renkli bölümler iki katına uzayacak? Şeritlerin tamamı neden iki katına çıkmayacak?",
      "description": "Tarama 2,5 m’ye ulaştı. Ek kayıplar 10 ve 2,5 W. İki şeridin ilk 120 W’lık bölümleri aynı."
    }
  },
  "reading": {
    "question": "Cam alanı aynı kaldığı hâlde çerçeveler neden ısı kaybını artırıyor?",
    "intro": "Altı metre genişliğinde ve üç metre yüksekliğinde bir cephe çizdin. Her pencereyi ayrı çerçeveleyeceksin. Camı bölünce toplam alanı biliyorsun. Peki kenarlara ne kadar malzeme gerekeceğini de biliyor musun?",
    "lens": "Renkli şeritlerin nereden uzamaya başladığını bul. İlk 120 W’ı birleşimden gelen ek kayıptan ayır.",
    "practice": "Çerçevenin çevresini izle",
    "takeaway": "Çizgisel ısı köprüsü, düz yüzey hesabına eklenen bir etkidir. Birleşimin uzunluğunu çizgisel ısı geçiş katsayısı ve sıcaklık farkıyla çarparız."
  }
};
