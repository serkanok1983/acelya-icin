window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-kot-arasinda-es-yukselti-yeri"] = {
  "slug": "iki-kot-arasinda-es-yukselti-yeri",
  "predict": "Su çizgisi 80 metreden başlayan yamacın hangi kesrine ulaşacak?",
  "transfer": {
    "prompt": "Düzgün eğimli bir rampanın uçları 48 ve 56 metre kotunda. Planda 12 santimetre uzunluğundaki rampada 54 metre çizgisini hangi uca yakın çizersin?",
    "answer": "Yüksek uca yakın çizersin. Alçak uçtan itibaren 8 metrelik yükselmenin 6 metresini tamamladığında yolun dörtte üçünü almış olursun. Planda bu nokta yüksek uçtan 3 santimetre uzaktadır."
  },
  "title": "İki Kot Arasında Eş Yükseltinin Yeri",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yalnızca iki noktada yükseklik ölçtüysen aradaki 110 metre çizgisini nereye koyarsın?",
  "hook": "Yalnızca iki noktada yükseklik ölçtüysen aradaki 110 metre çizgisini nereye koyarsın?",
  "bigIdea": "İki kot arasında doğrusal değişim varsayılırsa bir seviyenin kot farkındaki payı, yatay uzaklıktaki payına eşittir.",
  "story": [
    "Bir arazide doğu-batı doğrultusunda 200 m aralıklı iki kazık var. Batıdaki kazığın kotu 80 m, doğudakinin 120 m. Harita çizerken aradaki belirli bir eş yükseltinin bu doğrultuyu nerede kestiğini tahmin ediyorsun.",
    "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir."
  ],
  "core": [
    {
      "heading": "Kot hesabı",
      "body": "Seçilen kotun batı kotundan farkını bütün kot artışına böl. Bulduğun oran, doğrusal değişim varsayımı altında toplam yatay uzaklığın da aynı payıdır. Bu payı 200 m ile çarpıp konumu batı kazığından ölç."
    },
    {
      "heading": "Doğrusal ara değer",
      "body": "110 m çizgisi batı kazığından 30 m daha yüksektir. Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir. Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer. İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder."
    },
    {
      "heading": "Kot aralığı",
      "body": "Daha dik doğrusal artış aynı kot farkını daha kısa yatay yolda tamamlar. Ara kot, iki uçtan çizilen doğru için bağımsız bir denetim sağlar. Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Yalnızca iki noktada yükseklik ölçtüysen aradaki 110 metre çizgisini nereye koyarsın?",
    "experiments": [
      {
        "title": "Batıdaki seviye",
        "predict": "“Aranan çizginin kotu” için 80 m seçildiğinde batıdan kesişime uzaklık için hangi değeri beklersin?",
        "do": "“Aranan çizginin kotu” sürgüsünü ilk konuma (80 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kot bilgisi sırasıyla okunduğunda yükseklik (m) için tabloda şu değerler görülür: Batı ucu → 80 m, Seçilen seviye → 80 m, Doğu ucu → 120 m. Hesabın sonucu 0 m.",
        "explain": "İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder. 110 m çizgisi batı kazığından 30 m daha yüksektir. Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir. Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer."
      },
      {
        "title": "Yolun ortası",
        "predict": "Aranan çizginin kotu 80 m yerine 100 m olduğunda batıdan kesişime uzaklık nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (80 m) oku. Ardından 100 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Batıdan kesişime uzaklık ilk ayarda 0 m, 100 m seçildiğinde 100 m. İki durumda da hesap kuralı aynı.",
        "explain": "Seçilen kotun batı kotundan farkını bütün kot artışına böl. Bulduğun oran, doğrusal değişim varsayımı altında toplam yatay uzaklığın da aynı payıdır. Bu payı 200 m ile çarpıp konumu batı kazığından ölç."
      },
      {
        "title": "Doğudaki seviye",
        "predict": "“Aranan çizginin kotu” için 120 m seçildiğinde elde edeceğin batıdan kesişime uzaklık hangi varsayıma bağlı kalır?",
        "do": "“Aranan çizginin kotu” sürgüsünde 120 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "120 m ayarında batıdan kesişime uzaklık 200 m olarak okunur. Başlangıç ayarındaki gösterge 100 m idi.",
        "explain": "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Kot ve başlangıç değeri",
      "body": "“Aranan çizginin kotu” için 80 m seçildiğinde batıdan kesişime uzaklık 0 m. İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder."
    },
    {
      "title": "Doğrusal ara değer ve karşılaştırma",
      "body": "110 m çizgisi batı kazığından 30 m daha yüksektir. Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir. Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer."
    },
    {
      "title": "Kot aralığı ve yorum sınırı",
      "body": "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir."
    }
  ],
  "worked": {
    "title": "İki Kot Arasında Eş Yükseltinin Yeri · hesabı kur",
    "prompt": "Yolun ortası. Yalnızca iki noktada yükseklik ölçtüysen aradaki 110 metre çizgisini nereye koyarsın?",
    "steps": [
      "110 m çizgisi batı kazığından 30 m daha yüksektir.",
      "Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir.",
      "Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer."
    ],
    "result": "İki kot arasında doğrusal değişim varsayılırsa bir seviyenin kot farkındaki payı, yatay uzaklıktaki payına eşittir."
  },
  "misconceptions": [
    {
      "myth": "İki uç arasındaki her ara kot her arazide yalnızca bir kez görülür.",
      "truth": "İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder. Daha dik doğrusal artış aynı kot farkını daha kısa yatay yolda tamamlar."
    },
    {
      "myth": "Kazıklar arasındaki orta nokta bütün eş yükseltilerin yeridir.",
      "truth": "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Kot",
      "definition": "Bir noktanın seçilen düşey referans yüzeyinden yüksekliği."
    },
    {
      "term": "Doğrusal ara değer",
      "definition": "İki uç arasında büyüklüğün uzaklıkla sabit oranda değiştiğini varsayan kestirim."
    },
    {
      "term": "Kot aralığı",
      "definition": "İki farklı yükselti seviyesi arasındaki düşey fark."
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
      "Komşu ölçüm hatlarının her birinde aynı kotun geçtiği noktaları işaretle. Noktaları birleştirme kararında sırt, çukur ve akarsu gibi ek bilgiler gerekebilir. Tek bir kenar üzerindeki doğru ara değer bütün yüzeyin topolojisini belirlemez."
    ],
    "topics": [
      "Kot",
      "Doğrusal ara değer",
      "Kot aralığı"
    ]
  },
  "quiz": [
    {
      "question": "90 m kotu doğrusal modelde batıdan kaç metrededir?",
      "options": [
        "50 m",
        "90 m",
        "150 m"
      ],
      "answer": 0,
      "explanation": "İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder."
    },
    {
      "question": "Aynı yatay aralıkta kot artışı iki katına çıksa ilk 10 m yükseliş nerede tamamlanır?",
      "options": [
        "Her zaman orta noktada",
        "Batıya daha yakın",
        "Doğudaki kazığın ötesinde"
      ],
      "answer": 1,
      "explanation": "Daha dik doğrusal artış aynı kot farkını daha kısa yatay yolda tamamlar."
    },
    {
      "question": "Ara ölçüm modelden çok düşük çıkarsa hangi yorum savunulabilir?",
      "options": [
        "Batı kazığı mutlaka kaybolmuştur",
        "Bütün ölçümü ikiye bölmek zorunludur",
        "Yüzeyin sabit eğim varsayımı gözden geçirilmeli"
      ],
      "answer": 2,
      "explanation": "Ara kot, iki uçtan çizilen doğru için bağımsız bir denetim sağlar."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Kot ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Doğrusal ara değer yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide",
      "title": "USGS · US Topo Map Symbol Guide",
      "note": "Haritadaki eş yükselti aralıklarının ve yamaç dikliğinin nasıl okunduğunu açıklar."
    },
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/spatial_analysis_interpolation.html",
      "title": "QGIS · Spatial Analysis: Interpolation",
      "note": "Ölçülmüş konumlar arasına değer atamanın varsayımlarını ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
