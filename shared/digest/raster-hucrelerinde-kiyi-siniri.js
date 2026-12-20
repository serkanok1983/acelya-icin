window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["raster-hucrelerinde-kiyi-siniri"] = {
  "slug": "raster-hucrelerinde-kiyi-siniri",
  "title": "Raster Hücrelerinde Kıyı Sınırı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Gölün suyu çekilmeden haritadaki mavi alan küçülebilir mi? Kıyıyı 14 metrede tutup ağı sıklaştır. Sonra suyu 20 metreye ilerlet.",
  "hook": "Gölün suyu çekilmeden haritadaki mavi alan küçülebilir mi? Aynı gün çekilen iki görüntü var. Kıyı boyunca uzanan on metrelik şeritte hangisinin daha çok su göstereceğini bulmak için önce görüntüdeki karelerin kenarını ölç.",
  "predict": "Kıyı üçüncü hücrenin 6 metre içine girdiğinde, dört kareden kaçını suya boyayacaksın? Boyadığın alan gerçek alandan büyük mü olacak?",
  "transfer": {
    "prompt": "Kıyı 17,5 metredeyken küçük karelerde alan kaç metrekare çıkar?",
    "answer": "Dördüncü sütunun tam yarısı suyla kaplıdır. Eşitliği de sayınca dört sütun, yani 200 m² boyanır. Gerçek alan 175 m² olur."
  },
  "bigIdea": "Bir hücreyi bütünüyle su ya da kara saymak kıyıdaki kesirleri siler. Alanın ne kadar eksik veya fazla çıktığı hem eşiğe hem de hücrenin boyuna bağlıdır.",
  "story": [
    "Kıyı boyunca on metre genişliğinde dar bir şerit seç. Şeridi suyun içinden karaya doğru uzatıp yan yana dört eş kareye böl. Her birinin kenarı on metre. Su soldan sağa ilerlerken kıyı bu deneyde hep düz ve karelerin bir kenarına paralel kalıyor. Böylece sudan yana her bir metrelik ilerlemenin kaç metrekare olduğunu biliyorsun.",
    "Birinci haritacı, bir karede en az yarısı su altında kaldığı anda karenin tamamını maviye boyuyor. İkinci haritacı karenin dörtte üçünün suyla örtülmesini bekliyor. İkisine de aynı fotoğrafı verdiğini düşün. Haritalar farklı çıkarsa kimin ne ölçtüğünü anlamak için önce hangi soruyu sorarsın?"
  ],
  "core": [
    {
      "heading": "Bir karede iki yüzey",
      "body": "Kıyı bir karenin içine 6 m girmişse suyun o karede örttüğü dikdörtgen 6 × 10 = 60 m² tutar. Kalan 40 m² karadır. Bu iki bilgiyi tek bir sayıyla da saklayabilirsin. Hücrenin su payı 60/100 = 0,60 olur.",
      "formula": "Su payı = suyla kaplı alan / hücrenin alanı"
    },
    {
      "heading": "Renk hangi anda değişir?",
      "body": "Bir hücrenin su payını belirlediğin eşikle karşılaştır. Biz eşitliği su sınıfına katıyoruz. Dolayısıyla %50 kuralında kıyının 5 m içeri girmesi yeterli. %75 kuralında ise aynı kare 7,5 m’ye kadar kara renginde kalır. Bu aralıkta iki haritanın su alanları arasında tam 100 m² fark vardır."
    },
    {
      "heading": "Alanı iki yoldan bul",
      "body": "Gerçek alan için hücrelerdeki su paylarını toplayıp bir hücrenin alanıyla çarp. Renkli haritadan alacağın sonuç içinse su sınıfındaki hücreleri sayıp 100 ile çarp. İlk hesapta parça parça suyu hesaba katıyorsun. İkincisinde yalnız tam kareler var.",
      "formula": "Gerçek alan = 100 m² × su payları toplamı",
      "formulaNote": "Kıyı eğri ya da eğikse tek bir noktada ölçtüğün ilerleme hücrenin su payını vermeyebilir. Bu kısa yol düz kıyı örneğimize özgü."
    },
    {
      "heading": "İki ölçümün birimi",
      "body": "Bir kenarı 10 metre olan kareyi dörde bölersen her yeni karenin kenarı 5 metre, alanı 25 metrekare olur. Kıyı tam dikeyse aynı sütundaki iki kare eşiğe birlikte ulaşır. Böylece haritadaki artış her seferinde 50 metrekaredir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Aynı kıyıdan iki farklı harita</strong>",
        "Kıyı şeridin 26 metresini kapladı. İki eşiğin gerçeğe göre ne kadar ve hangi yönde yanıldığını bul.",
        "İlk iki kare tamamen su. Üçüncüde 6 × 10 = 60 m² su var. Dördüncü kuru. Gerçek alan 260 m².",
        "%50 kuralıyla üç kare suya katılır. 300 − 260 = 40 m² fazla okursun.",
        "%75 kuralıyla iki kare suya katılır. 200 − 260 = −60 m² fark bulursun.",
        "İki harita birbirinden 100 m² farklı. Birisi gerçeğin 40 m² üstünde, diğeri 60 m² altında."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kiyi-kareleri\">Aynı kıyıyı iki ağla ölç</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı kıyıyı iki ağla ölç",
        "id": "deney-kiyi-kareleri",
        "predict": "Aynı kıyıyı daha küçük karelerle gösterince hatanın yönü değişebilir mi?",
        "do": "Kıyıyı 14 metrede tutup ağı sıklaştır. Sonra suyu 20 metreye ilerlet.",
        "observe": "Sarı çizginin sağında kalan mavi parçalar karadan alınan paydır. Sınır 20 metreye gelince iki çizim uyuşur.",
        "explain": "Bu karşılaştırmada eşik hep yarıdır. Üst ve alt şeritteki sarı çizgi aynı gerçek kıyıyı gösterir."
      },
      {
        "title": "Kuru hücreler",
        "predict": "Su soldan 4 m içeri girdiğinde haritada kaç metrekare su göreceksin? Gerçekte ne kadar su var?",
        "do": "Genişliği önce 0 m’ye, sonra 4 m’ye getir. İlk hücrenin payıyla sınıflanan toplam alanı karşılaştır.",
        "observe": "Su payı %0’dan %40’a çıktı. İki durumda da haritada su sınıfına giren alan 0 m².",
        "explain": "Dört metrelik ilerleme 40 m² su demek. Bu alan yarım hücreyi bulmadığı için bir kareyi maviye boyamaya yetmedi.",
        "id": "deney-kuru-hucreler"
      },
      {
        "title": "Yarım hücre kararı",
        "predict": "Su 14 metreden 15 metreye geldiğinde gerçek alanla haritadaki alan aynı miktarda mı artar?",
        "do": "14 m’de ikinci hücrenin yüzdesini oku. Bir adım ilerleyip 15 m’de aynı hücreye ve toplam alana bak.",
        "observe": "İkinci karede pay %40’tan %50’ye çıktı. Sınıflanan su alanı 100 m²’den 200 m²’ye sıçradı.",
        "explain": "Gerçekte artış yalnız 10 m². İkinci karenin su payı tam eşikteyken haritaya o karenin tamamı ekleniyor.",
        "id": "deney-yarim-hucre-karari"
      },
      {
        "title": "Şeridin sonu",
        "predict": "Su 35 metreye ulaştığında haritadaki alan daha da büyüyebilir mi?",
        "do": "Önce 35 m seç. Son hücrenin payını not et. Ardından 40 m’ye geçip son renge ve alana tekrar bak.",
        "observe": "Son kare %50’den %100’e çıktı. İki haritada da dört kare mavi ve alan 400 m².",
        "explain": "35 m’de gerçekte 350 m² su vardı. Kalan 50 m² suyla dolunca haritanın fazla gösterdiği alan sıfırlandı.",
        "id": "deney-seridin-sonu"
      }
    ]
  },
  "wow": [
    {
      "title": "Fotoğraf sabitken kıyıyı oynat",
      "body": "Kıyıyı 16 metrede durdurup eşiği değiştir. 160 m² su var. İlk kural 200, ikinci kural 100 m² su gösterir. Görüntüye dokunmadan haritadaki kıyıyı bir hücre kaydırdın."
    },
    {
      "title": "Bir sözcük yüz metrekareyi değiştirir",
      "body": "Bir hücrenin tam yarısı suysa “en az yarısı” ve “yarıdan fazlası” kuralları ayrı sonuçlar verir. Eşik değerinin yanında eşitliğin hangi tarafa gittiğini de yazmalısın."
    },
    {
      "title": "Tek bir sınır karesi",
      "body": "Bu örnekte en çok bir kare aynı anda iki yüzey içerir. %50 kuralında alan hatasının büyüklüğü en çok yarım karedir. Kıvrımlı bir kıyıda çok sayıda kare aynı anda sınırda kalabilir."
    }
  ],
  "worked": {
    "title": "Harita fazladan neyi boyadı?",
    "prompt": "Su 14 metre ilerledi. En az yarısı ıslak kareleri boyarsak hangi ağ daha yakın sonuç verir?",
    "steps": [
      "Gerçek alan 14 × 10 = 140 m² olur.",
      "Büyük karelerde ilk sütun dolu, ikincisi %40 ıslak. Harita 100 m² gösterir.",
      "Küçük karelerde iki sütun dolu, üçüncüsü %80 ıslak. Altı kare 150 m² eder."
    ],
    "result": "Kenar 5 metreye inince hata 40 m² eksikten 10 m² fazlaya döndü."
  },
  "misconceptions": [
    {
      "myth": "Mavi karede hiç kara yoktur.",
      "truth": "Mavi renk yalnız su payının eşiğe ulaştığını gösterir. Hücredeki gerçek alanı bulmak için payı da bilmen gerekir."
    },
    {
      "myth": "Haritada değişim yoksa kıyı yerinde durmuştur.",
      "truth": "Kıyı bir eşiği geçmeden de ilerleyebilir. 5 m ile 9 m arasında haritadaki tek mavi kare aynı kalır."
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
      "Hücrelerin kenarını yarıya indirince alanları dörtte bire düşer. Peki ölçüm hatası da dörtte bire iner mi? Aynı kıyı çizgisi artık daha çok hücreden geçebilir. İki çözünürlükte aynı bölgeyi karşılaştırırken eşik kuralını ve ızgaranın başlangıç konumunu da sabit tut. Bunları değiştirirsen farkın ne kadarının hücre boyutundan kaynaklandığını ayırmak zorlaşır."
    ],
    "topics": [
      "Raster hücresi",
      "Karma hücre",
      "Sınıflama eşiği"
    ]
  },
  "quiz": [
    {
      "question": "Kenar yarıya inerse tek karenin alanı ne olur?",
      "options": [
        "Yarıya iner",
        "Dörtte bire iner",
        "Aynı kalır"
      ],
      "answer": 1,
      "explanation": "Alan iki dik kenarın çarpımıdır. İki kenarın da yarıya inmesi dört eş parça verir."
    },
    {
      "question": "Kuralı “yarıdan fazlası” diye değiştirirsen 15 m genişlikte haritada ne kadar su görünür?",
      "options": [
        "100 m²",
        "150 m²",
        "200 m²"
      ],
      "answer": 0,
      "explanation": "İkinci kare tam yarıda kaldığı için yalnız ilk kareyi suya boyarsın."
    },
    {
      "question": "Su payları %100, %100, %30 ve %0. Gerçek su alanı nedir?",
      "options": [
        "200 m²",
        "300 m²",
        "230 m²"
      ],
      "answer": 2,
      "explanation": "İki tam hücre 200 m², üçüncüdeki su 30 m². Payları korursan bu son parçayı da sayabilirsin."
    }
  ],
  "next": [
    {
      "href": "mercator-izdusumunde-yerel-alan.html",
      "title": "Mercator İzdüşümünde Yerel Alan",
      "why": "Bir hücrenin kâğıt üzerindeki alanıyla gerçek alanı arasına izdüşüm nasıl girer?"
    },
    {
      "href": "histogram-sinif-baslangici.html",
      "title": "Histogramda Sınıf Başlangıcı",
      "why": "Aynı ölçümleri farklı aralıklara ayırınca görünümün nasıl değiştiğini sınayabilirsin."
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
  "revision": "Aralık 2026",
  "moments": {
    "En az yarısı": {
      "at": 500,
      "question": "Kıyı 16 metrede. Harita ikinci karede kaç metrekare karayı suya kattı?",
      "description": "Karede 60 m² su var. %50 eşiği geçildiği için tamamı mavi. 40 m² kara da su sınıfına girdi."
    },
    "En az dörtte üçü": {
      "at": 500,
      "question": "İkinci karedeki suyun işaretlenmesi için kıyı kaç metre daha ilerlemeli?",
      "description": "Kıyı ikinci karenin 6 metre içinde. Eşiğe ulaşmak için 7,5 metre gerekiyor. Kalan uzaklık 1,5 metre."
    }
  },
  "reading": {
    "question": "Gölün suyu çekilmeden haritadaki mavi alan küçülebilir mi?",
    "intro": "Aynı gün çekilen iki görüntü var. Kıyı boyunca uzanan on metrelik şeritte hangisinin daha çok su göstereceğini bulmak için önce görüntüdeki karelerin kenarını ölç.",
    "lens": "Sarı sınır ikinci karenin içindeyken haritanın renk değiştirdiği anı bul. Eşiği yükseltince o an nereye kayıyor?",
    "practice": "Ağı sıklaştır",
    "takeaway": "Bir hücreyi bütünüyle su ya da kara saymak kıyıdaki kesirleri siler. Alanın ne kadar eksik veya fazla çıktığı hem eşiğe hem de hücrenin boyuna bağlıdır."
  }
};
