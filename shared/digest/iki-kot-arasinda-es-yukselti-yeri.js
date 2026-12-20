window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-kot-arasinda-es-yukselti-yeri"] = {
  "slug": "iki-kot-arasinda-es-yukselti-yeri",
  "predict": "Su çizgisi 80 metreden başlayan yamacın hangi kesrine ulaşacak?",
  "transfer": {
    "prompt": "Yamaçta 100 m kotunda düz bir teras olursa aynı kot için tek bir konum seçebilir misin?",
    "answer": "Terasın tüm noktaları aynı kottadır. Bir konum yerine aralık belirtirim. Burada kot farkı sıfır olduğu için doğrusal oranı bölerek hesaplayamam."
  },
  "title": "İki Kot Arasında Eş Yükseltinin Yeri",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir gölün kıyısı su bir metre yükselince kaç metre ilerler? Suyu 100 metrede tut. Orta kotu 90’dan 110 metreye çıkar. Kıyının hangi tarafa gittiğini izle.",
  "hook": "Bir gölün kıyısı su bir metre yükselince kaç metre ilerler? Batı kazığı 80, doğu kazığı 120 metre kotunda. Kazıkların arası yatayda iki yüz metre. Su 100 metreye ulaştığında kıyı tam ortada mı olur? Bir de ortadaki zeminin kotunu ölç.",
  "bigIdea": "Doğrusal bir yamaçta yükselme payı ile yatay yolun payı aynıdır. Arada eğim değişiyorsa önce aradığın kotun hangi parçaya düştüğünü bul, sonra o parçanın içindeki payı hesapla.",
  "story": [
    "Bir arazide doğu-batı doğrultusunda 200 m aralıklı iki kazık var. Batıdaki kazığın kotu 80 m, doğudakinin 120 m. Harita çizerken aradaki belirli bir eş yükseltinin bu doğrultuyu nerede kestiğini tahmin ediyorsun.",
    "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir.",
    "Kıyıdaki patikaya doğru ilerlerken uzun süre neredeyse dümdüz yürüdük. Sonra birkaç adımda dik bir kıyıya ulaştık. Yolun iki ucunu birleştirip çizdiğim doğru bu küçük düzlüğü hiç göstermiyordu. Patikanın bittiği yerde aldığımız tek ek yükseklik ölçümü kıyı çizgisini yeniden çizmemizi sağladı."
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
    },
    {
      "heading": "İki noktadan fazlasını biliyorsan",
      "body": "Birinci yüz metrede 80’den 90 metreye, ikinci yüz metrede 90’dan 120 metreye yükseldiğini düşün. Su 100 metredeyse ilk parçayı çoktan geçmiş demektir. Kıyıyı ikinci parçanın başlangıcından itibaren ölçüp ilk yüz metreyi sonuca ekle.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki Kot Arasında Eş Yükseltinin Yeri · hesabı kur</strong>",
        "Yolun ortası. Yalnızca iki noktada yükseklik ölçtüysen aradaki 110 metre çizgisini nereye koyarsın?",
        "110 m çizgisi batı kazığından 30 m daha yüksektir.",
        "Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir.",
        "Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer.",
        "İki kot arasında doğrusal değişim varsayılırsa bir seviyenin kot farkındaki payı, yatay uzaklıktaki payına eşittir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#yamac-kirigi\">İki uç arasına yeni ölçüm ekle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki uç arasına yeni ölçüm ekle",
        "id": "deney-yamac-kirigi",
        "predict": "İki uç aynı yüksekliklerde kalsa bile ortadaki ölçüm kıyı tahminini değiştirebilir mi?",
        "do": "Suyu 100 metrede tut. Orta kotu 90’dan 110 metreye çıkar. Kıyının hangi tarafa gittiğini izle.",
        "observe": "Sarı tahmin sabit durur. Mavi nokta 133,33 metreden yaklaşık 66,67 metreye geçer.",
        "explain": "Sarı kesikler ilk doğruyu, yeşil çizgi yeni ölçümle kurulan iki parçayı gösteriyor. Her parçanın kendi içinde düz olduğunu varsayıyoruz."
      },
      {
        "title": "Batıdaki seviye",
        "predict": "“Aranan çizginin kotu” için 80 m seçildiğinde batıdan kesişime uzaklık için hangi değeri beklersin?",
        "do": "“Aranan çizginin kotu” sürgüsünü ilk konuma (80 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kot bilgisi sırasıyla okunduğunda yükseklik (m) için tabloda şu değerler görülür: Batı ucu → 80 m, Seçilen seviye → 80 m, Doğu ucu → 120 m. Hesabın sonucu 0 m.",
        "explain": "İlk 10 m yükseliş toplam 40 m'nin dörtte biridir; 200 m'nin dörtte biri 50 m eder. 110 m çizgisi batı kazığından 30 m daha yüksektir. Toplam artış 40 m olduğu için aranan pay 30/40 = 0,75'tir. Kazıkların yatay aralığı 200 m olduğundan çizgi batıdan yaklaşık 150 m uzakta geçer.",
        "id": "deney-batidaki-seviye"
      },
      {
        "title": "Yolun ortası",
        "predict": "Aranan çizginin kotu 80 m yerine 100 m olduğunda batıdan kesişime uzaklık nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (80 m) oku. Ardından 100 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Batıdan kesişime uzaklık ilk ayarda 0 m, 100 m seçildiğinde 100 m. İki durumda da hesap kuralı aynı.",
        "explain": "Seçilen kotun batı kotundan farkını bütün kot artışına böl. Bulduğun oran, doğrusal değişim varsayımı altında toplam yatay uzaklığın da aynı payıdır. Bu payı 200 m ile çarpıp konumu batı kazığından ölç.",
        "id": "deney-yolun-ortasi"
      },
      {
        "title": "Doğudaki seviye",
        "predict": "“Aranan çizginin kotu” için 120 m seçildiğinde elde edeceğin batıdan kesişime uzaklık hangi varsayıma bağlı kalır?",
        "do": "“Aranan çizginin kotu” sürgüsünde 120 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "120 m ayarında batıdan kesişime uzaklık 200 m olarak okunur. Başlangıç ayarındaki gösterge 100 m idi.",
        "explain": "Yalnızca uç kotları bilindiği için gerçek yüzeyin arada doğrusal olup olmadığı açık değildir. Küçük bir çukur aynı kotun birden fazla yerde kesilmesine yol açabilir. Komşu hatlarla birleştirilen çizginin biçimi için başka ölçüler gerekir.",
        "id": "deney-dogudaki-seviye"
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
    "title": "Orta nokta suyun altında",
    "prompt": "Orta kazığın kotu 90 m. Su 100 m’ye ulaştığında kıyı batıdan ne kadar uzaktadır?",
    "steps": [
      "İlk yüz metre bittiğinde su hâlâ 10 metre yukarıda.",
      "İkinci parçanın yükselmesi 120 − 90 = 30 m.",
      "Bu parçanın 10/30’unu git. 100/3 ≈ 33,33 m eder."
    ],
    "result": "Batıdan yaklaşık 133,33 metreye geldin. Uçları tek doğruyla birleştirseydin 100 metre bulacaktın."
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
      "question": "Yamaç ortasında 110 metre ölçtün. 100 metrelik su çizgisini hangi aralıkta ararsın?",
      "options": [
        "80 ile 110 metre arasındaki parçada",
        "110 ile 120 metre arasında",
        "Doğu kazığının ötesinde"
      ],
      "answer": 0,
      "explanation": "100 kotu ilk parçanın iki ucu arasında kalır. İkinci parçanın başlangıcı su düzeyinden yüksektir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir gölün kıyısı su bir metre yükselince kaç metre ilerler?",
    "intro": "Batı kazığı 80, doğu kazığı 120 metre kotunda. Kazıkların arası yatayda iki yüz metre. Su 100 metreye ulaştığında kıyı tam ortada mı olur? Bir de ortadaki zeminin kotunu ölç.",
    "lens": "Su yükselirken alt ve üst kazığı izle. Yüksekliğin hangi payına gelindiğinde yatay yolun yarısı tamamlanıyor?",
    "practice": "Ara ölçümle kıyıyı yeniden bul",
    "takeaway": "Doğrusal bir yamaçta yükselme payı ile yatay yolun payı aynıdır. Arada eğim değişiyorsa önce aradığın kotun hangi parçaya düştüğünü bul, sonra o parçanın içindeki payı hesapla."
  },
  "moments": {
    "100 m": {
      "at": 980,
      "question": "Kıyı neden iki kazığa eşit uzaklıkta kaldı?",
      "description": "100 m kotu toplam yükselmenin yarısıdır. Sabit eğimle iki yüz metrelik yatay yolun yarısı da tamamlanır."
    },
    "110 m": {
      "at": 980,
      "question": "Su 110 metreye yaklaşınca batıdan ne kadar ilerledin?",
      "description": "Otuz metrelik yükselme toplam kırk metrenin dörtte üçü. İki yüz metrenin dörtte üçü 150 metredir."
    }
  }
};
