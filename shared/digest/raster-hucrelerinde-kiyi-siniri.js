window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["raster-hucrelerinde-kiyi-siniri"] = {
  "slug": "raster-hucrelerinde-kiyi-siniri",
  "title": "Raster Hücrelerinde Kıyı Sınırı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kıyı bir metre ilerlediğinde haritadaki su alanı yüz metrekare artabilir mi? Aynı kıyıyı iki farklı kuralla karelere ayır.",
  "hook": "Kıyının iki fotoğrafını karşılaştırıyorsun. Su bir metre ilerlemiş. Dört kareden oluşan haritadaysa bir karenin tamamı maviye dönmüş. Haritaya göre yüz metrekarelik bir değişim var. Bu sayı nereden geldi?",
  "predict": "Kıyı üçüncü hücrenin 6 metre içine girdiğinde, dört kareden kaçını suya boyayacaksın? Boyadığın alan gerçek alandan büyük mü olacak?",
  "transfer": {
    "prompt": "Bir uydu görüntüsünde dört eş hücrenin her biri yüzde 40 suyla kaplı. Yüzde 50 eşiğiyle hazırlanan harita bu bölgeyi tümüyle kara gösteriyor. Hücreler 100’er metrekareyse kaç metrekare su görünmez oldu?",
    "answer": "Her hücrede suyun kapladığı alan 40 metrekaredir. Dört hücrede toplam 160 metrekare su bulunmasına rağmen hiçbiri tek başına eşiği aşmaz. Örtü oranlarını saklamak bu kaybı görmeni sağlar."
  },
  "bigIdea": "Bir hücrede hem su hem kara bulunabilir. Hücreye tek bir ad verdiğinde içindeki oranı kaybedersin. Bu yüzden kıyı sürekli hareket ederken haritada ölçtüğün alan birer hücrelik basamaklarla değişebilir.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Sürgüyle suyun soldan ne kadar ilerlediğini belirle. Atölyede eşik %50 ve tam yarısı su olan kare suya katılıyor. Animasyonun iki kuralından hangisi bu çizimle uyuşuyor?",
    "experiments": [
      {
        "title": "Kuru hücreler",
        "predict": "Su soldan 4 m içeri girdiğinde haritada kaç metrekare su göreceksin? Gerçekte ne kadar su var?",
        "do": "Genişliği önce 0 m’ye, sonra 4 m’ye getir. İlk hücrenin payıyla sınıflanan toplam alanı karşılaştır.",
        "observe": "Su payı %0’dan %40’a çıktı. İki durumda da haritada su sınıfına giren alan 0 m².",
        "explain": "Dört metrelik ilerleme 40 m² su demek. Bu alan yarım hücreyi bulmadığı için bir kareyi maviye boyamaya yetmedi."
      },
      {
        "title": "Yarım hücre kararı",
        "predict": "Su 14 metreden 15 metreye geldiğinde gerçek alanla haritadaki alan aynı miktarda mı artar?",
        "do": "14 m’de ikinci hücrenin yüzdesini oku. Bir adım ilerleyip 15 m’de aynı hücreye ve toplam alana bak.",
        "observe": "İkinci karede pay %40’tan %50’ye çıktı. Sınıflanan su alanı 100 m²’den 200 m²’ye sıçradı.",
        "explain": "Gerçekte artış yalnız 10 m². İkinci karenin su payı tam eşikteyken haritaya o karenin tamamı ekleniyor."
      },
      {
        "title": "Şeridin sonu",
        "predict": "Su 35 metreye ulaştığında haritadaki alan daha da büyüyebilir mi?",
        "do": "Önce 35 m seç. Son hücrenin payını not et. Ardından 40 m’ye geçip son renge ve alana tekrar bak.",
        "observe": "Son kare %50’den %100’e çıktı. İki haritada da dört kare mavi ve alan 400 m².",
        "explain": "35 m’de gerçekte 350 m² su vardı. Kalan 50 m² suyla dolunca haritanın fazla gösterdiği alan sıfırlandı."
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
    "title": "Aynı kıyıdan iki farklı harita",
    "prompt": "Kıyı şeridin 26 metresini kapladı. İki eşiğin gerçeğe göre ne kadar ve hangi yönde yanıldığını bul.",
    "steps": [
      "İlk iki kare tamamen su. Üçüncüde 6 × 10 = 60 m² su var. Dördüncü kuru. Gerçek alan 260 m².",
      "%50 kuralıyla üç kare suya katılır. 300 − 260 = 40 m² fazla okursun.",
      "%75 kuralıyla iki kare suya katılır. 200 − 260 = −60 m² fark bulursun."
    ],
    "result": "İki harita birbirinden 100 m² farklı. Birisi gerçeğin 40 m² üstünde, diğeri 60 m² altında."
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
      "question": "%50 eşiğiyle 24 m genişlikte kaç kare suya boyanır?",
      "options": [
        "Bir",
        "İki",
        "Üç"
      ],
      "answer": 1,
      "explanation": "İlk iki kare tümüyle suda. Üçüncünün %40’ı ıslak ve eşik henüz geçilmedi."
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
  }
};
