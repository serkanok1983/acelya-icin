window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["raster-hucrelerinde-kiyi-siniri"] = {
  "slug": "raster-hucrelerinde-kiyi-siniri",
  "title": "Raster Hücrelerinde Kıyı Sınırı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kıyı çizgisi hücrenin ortasından geçiyorsa haritada o hücre kaç metrekare su sayılır?",
  "hook": "Bir kıyı çizgisi hücrenin ortasından geçiyorsa haritada o hücre kaç metrekare su sayılır?",
  "predict": "Hücrenin yüzde 60’ı suyla kaplandığında haritada hangi sınıf görünecek?",
  "transfer": {
    "prompt": "Bir uydu görüntüsünde dört eş hücrenin her biri yüzde 40 suyla kaplı. Yüzde 50 eşiğiyle hazırlanan harita bu bölgeyi tümüyle kara gösteriyor. Hücreler 100’er metrekareyse kaç metrekare su görünmez oldu?",
    "answer": "Her hücrede suyun kapladığı alan 40 metrekaredir. Dört hücrede toplam 160 metrekare su bulunmasına rağmen hiçbiri tek başına eşiği aşmaz. Örtü oranlarını saklamak bu kaybı görmeni sağlar."
  },
  "bigIdea": "Bir hücreye tek etiket vermek kısmi örtüyü kaybettirir. Eşikteki tercih, sınıflanmış alanı bir hücre kadar sıçratabilir.",
  "story": [
    "Yan yana dört kare hücrenin her biri 10 × 10 m. Islak alan soldan sağa uzanan, 10 m yüksekliğinde düzgün bir şerit. Şerit sağa doğru ilerledikçe hücre içindeki gerçek su payı değişiyor. Hücreyi en az yarısı ıslaksa bütünüyle su olarak etiketliyoruz.",
    "Yüzde elli eşiği bu dersin sınıflama kuralıdır. Pikseldeki su yüzdesini saklayan bir veri kümesi başka bir alan hesabına izin verir. Girintili kıyılar, farklı yönlerde uzanan şeritler ve piksel büyüklüğü yanılgının biçimini değiştirir."
  ],
  "core": [
    {
      "heading": "Raster hücresi",
      "body": "Her hücre için kaplanan genişliği 10 m'ye bölerek ıslak payı bul. Payı yüzde elliye ulaşmış hücreleri sayıp her biri için 100 m² yaz. Gerçek şerit alanını ise 10 × genişlik ile hesapla ve sınıflamanın sonucuyla karşılaştır."
    },
    {
      "heading": "Karma hücre",
      "body": "Şerit genişliği 15 m iken ilk hücrenin tamamı, ikinci hücrenin yarısı ıslaktır. Eşik eşitliği dahil olduğu için ikisi de su sayılır. Sınıflanmış alan 200 m², şeridin geometrik alanı 150 m²'dir. İkinci hücredeki 4 m genişlik yüzde kırk eder ve yüzde ellilik eşiğe ulaşmaz."
    },
    {
      "heading": "Sınıflama eşiği",
      "body": "İkinci hücre tam sınırda kaldığından sadece tamamı su olan ilk hücre etiketlenir. Her payı 100 m² ile çarpmak o hücredeki gerçek su miktarını verir. Yüzde elli eşiği bu dersin sınıflama kuralıdır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir kıyı çizgisi hücrenin ortasından geçiyorsa haritada o hücre kaç metrekare su sayılır?",
    "experiments": [
      {
        "title": "Kuru hücreler",
        "predict": "“Islak şeridin genişliği” için 0 m seçildiğinde ıslak sınıflanan alan için hangi değeri beklersin?",
        "do": "“Islak şeridin genişliği” sürgüsünü ilk konuma (0 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Sütun sırasıyla okunduğunda ıslak pay (%) için tabloda şu değerler görülür: Hücre 1 → 0 %, Hücre 2 → 0 %, Hücre 3 → 0 %, Hücre 4 → 0 %. Hesabın sonucu 0 m².",
        "explain": "İkinci hücredeki 4 m genişlik yüzde kırk eder ve yüzde ellilik eşiğe ulaşmaz. Şerit genişliği 15 m iken ilk hücrenin tamamı, ikinci hücrenin yarısı ıslaktır. Eşik eşitliği dahil olduğu için ikisi de su sayılır. Sınıflanmış alan 200 m², şeridin geometrik alanı 150 m²'dir."
      },
      {
        "title": "Yarım hücre kararı",
        "predict": "Islak şeridin genişliği 0 m yerine 15 m olduğunda ıslak sınıflanan alan nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 m) oku. Ardından 15 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Islak sınıflanan alan ilk ayarda 0 m², 15 m seçildiğinde 200 m². İki durumda da hesap kuralı aynı.",
        "explain": "Her hücre için kaplanan genişliği 10 m'ye bölerek ıslak payı bul. Payı yüzde elliye ulaşmış hücreleri sayıp her biri için 100 m² yaz. Gerçek şerit alanını ise 10 × genişlik ile hesapla ve sınıflamanın sonucuyla karşılaştır."
      },
      {
        "title": "Şeridin sonu",
        "predict": "“Islak şeridin genişliği” için 40 m seçildiğinde elde edeceğin ıslak sınıflanan alan hangi varsayıma bağlı kalır?",
        "do": "“Islak şeridin genişliği” sürgüsünde 40 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "40 m ayarında ıslak sınıflanan alan 400 m² olarak okunur. Başlangıç ayarındaki gösterge 200 m² idi.",
        "explain": "Yüzde elli eşiği bu dersin sınıflama kuralıdır. Pikseldeki su yüzdesini saklayan bir veri kümesi başka bir alan hesabına izin verir. Girintili kıyılar, farklı yönlerde uzanan şeritler ve piksel büyüklüğü yanılgının biçimini değiştirir."
      }
    ]
  },
  "wow": [
    {
      "title": "Raster hücresi ve başlangıç değeri",
      "body": "“Islak şeridin genişliği” için 0 m seçildiğinde ıslak sınıflanan alan 0 m². İkinci hücredeki 4 m genişlik yüzde kırk eder ve yüzde ellilik eşiğe ulaşmaz."
    },
    {
      "title": "Karma hücre ve karşılaştırma",
      "body": "Şerit genişliği 15 m iken ilk hücrenin tamamı, ikinci hücrenin yarısı ıslaktır. Eşik eşitliği dahil olduğu için ikisi de su sayılır. Sınıflanmış alan 200 m², şeridin geometrik alanı 150 m²'dir."
    },
    {
      "title": "Sınıflama eşiği ve yorum sınırı",
      "body": "Yüzde elli eşiği bu dersin sınıflama kuralıdır. Pikseldeki su yüzdesini saklayan bir veri kümesi başka bir alan hesabına izin verir. Girintili kıyılar, farklı yönlerde uzanan şeritler ve piksel büyüklüğü yanılgının biçimini değiştirir."
    }
  ],
  "worked": {
    "title": "Raster Hücrelerinde Kıyı Sınırı · hesabı kur",
    "prompt": "Yarım hücre kararı. Bir kıyı çizgisi hücrenin ortasından geçiyorsa haritada o hücre kaç metrekare su sayılır?",
    "steps": [
      "Şerit genişliği 15 m iken ilk hücrenin tamamı, ikinci hücrenin yarısı ıslaktır.",
      "Eşik eşitliği dahil olduğu için ikisi de su sayılır.",
      "Sınıflanmış alan 200 m², şeridin geometrik alanı 150 m²'dir."
    ],
    "result": "Bir hücreye tek etiket vermek kısmi örtüyü kaybettirir. Eşikteki tercih, sınıflanmış alanı bir hücre kadar sıçratabilir."
  },
  "misconceptions": [
    {
      "myth": "Bir su pikselinin her metrekaresi mutlaka sudur.",
      "truth": "İkinci hücredeki 4 m genişlik yüzde kırk eder ve yüzde ellilik eşiğe ulaşmaz. İkinci hücre tam sınırda kaldığından sadece tamamı su olan ilk hücre etiketlenir."
    },
    {
      "myth": "Piksel sayımı her eşik seçiminde aynı alanı verir.",
      "truth": "Yüzde elli eşiği bu dersin sınıflama kuralıdır. Pikseldeki su yüzdesini saklayan bir veri kümesi başka bir alan hesabına izin verir. Girintili kıyılar, farklı yönlerde uzanan şeritler ve piksel büyüklüğü yanılgının biçimini değiştirir."
    }
  ],
  "glossary": [
    {
      "term": "Raster hücresi",
      "definition": "Bir ızgarada tek konumu veya alan parçasını temsil eden veri birimi."
    },
    {
      "term": "Karma hücre",
      "definition": "İçinde birden fazla yüzey ya da örtü türü bulunan hücre."
    },
    {
      "term": "Sınıflama eşiği",
      "definition": "Sürekli bir payı iki etiketten birine çevirmek için belirlenen kesme değeri."
    },
    {
      "term": "Ölçek",
      "definition": "Haritadaki bir uzunluğun karşılık geldiği yer uzunluğuyla ilişkisi."
    },
    {
      "term": "Referans sistemi",
      "definition": "Konumların hangi başlangıç, eksen ve birimle yazıldığını belirleyen düzen."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Izgarayı kıyı çizgisine göre beş metre öteye kaydırıp sınıflamayı tekrarla. Gerçek kıyı aynı kaldığı halde karma hücrelerin sayısı ve payları değişebilir. Alan raporunda çözünürlüğü ve sınıflama kuralını vermenin gerekçesi bu konuma duyarlılıktır."
    ],
    "topics": [
      "Raster hücresi",
      "Karma hücre",
      "Sınıflama eşiği"
    ]
  },
  "quiz": [
    {
      "question": "Islak genişlik 14 m ise kaç hücre su sayılır?",
      "options": [
        "Dört",
        "Bir",
        "İki"
      ],
      "answer": 1,
      "explanation": "İkinci hücredeki 4 m genişlik yüzde kırk eder ve yüzde ellilik eşiğe ulaşmaz."
    },
    {
      "question": "Yüzde elli eşitliği dışarıda bırakılsaydı 15 m genişlikte alan kaç olurdu?",
      "options": [
        "200 m²",
        "150 m²",
        "100 m²"
      ],
      "answer": 2,
      "explanation": "İkinci hücre tam sınırda kaldığından sadece tamamı su olan ilk hücre etiketlenir."
    },
    {
      "question": "Kesirli hücre paylarını korumak bu dik şeritte neyi mümkün kılar?",
      "options": [
        "Payları hücre alanıyla çarpıp gerçek alanı toplamak",
        "Hücreleri sonsuz küçültmeden ölçememek",
        "Şeridin genişliğini her zaman yukarı yuvarlamak"
      ],
      "answer": 0,
      "explanation": "Her payı 100 m² ile çarpmak o hücredeki gerçek su miktarını verir."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Raster hücresi ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Karma hücre yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/raster_data.html",
      "title": "QGIS · Raster Data",
      "note": "Piksel boyutu, hücre değeri ve çözünürlük arasındaki ilişkiyi açıklar."
    },
    {
      "url": "https://gdal.org/en/stable/tutorials/geotransforms_tut.html",
      "title": "GDAL · Geotransforms Tutorial",
      "note": "Raster satır ve sütunundan harita koordinatına afin dönüşüm katsayılarını verir."
    }
  ],
  "revision": "Aralık 2026"
};
