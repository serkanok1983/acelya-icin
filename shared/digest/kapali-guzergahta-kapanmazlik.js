window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapali-guzergahta-kapanmazlik"] = {
  "slug": "kapali-guzergahta-kapanmazlik",
  "predict": "İlk üç kenarı doğuya 103, kuzeye 100 ve batıya 100 metre ölçtün. Seçtiğin kuzey farkıyla son noktadan başlangıca en kısa bağlantı kaç metre olacak?",
  "transfer": {
    "prompt": "Haritada dolaşıp aynı noktaya dönen iki ekipten birinin hesabı 3 metre doğuda ve 4 metre kuzeyde, ötekininki 5 metre batıda bitiyor. Hangisinin kapanmazlığı daha büyük?",
    "answer": "İlk ekibin iki bileşeni dik üçgenin kenarlarıdır. Pisagor bağıntısıyla bileşkenin uzunluğunu 5 metre bulursun. İki ekipte kapanmazlığın büyüklüğü aynı olsa da yönleri farklıdır."
  },
  "title": "Kapalı Güzergâhta Kapanmazlık",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bahçenin dört kenarını ölçerek ilk kazığa dön. Hesabın neden birkaç metre ötede bittiğini bulmak için açıklığı iki yöne ayır.",
  "hook": "Bahçeyi dolaşıp çıktığın yerdeki sarı kazığa elini koydun. Ölçülerini kâğıda geçirince son çizgin kazığın birkaç metre ötesinde bitti. Nerede durduğunu biliyorsun. Peki çizimin ne kadar saptığını nasıl ölçersin?",
  "bigIdea": "Kapalı bir yürüyüşün sonunda doğu ile batı, kuzey ile güney doğrultusundaki adımlar birbirini dengelemeli. Hesapta kalan iki fark bir ok oluşturur. Bu okun boyu doğrusal kapanmazlığı, ucu ise hesaplanan son konumu gösterir.",
  "story": [
    "Bahçeyi dolaşırken bir kişi her kenarı ölçüyor, öteki kareli kâğıda çiziyor. Doğuya giden adımlar sağa, batıya gidenler sola çiziliyor. Bu örnekte her köşede dik açıyla dönülüyor. Kâğıttaki bir çizginin bitişi bir sonraki çizginin başlangıcı oluyor.",
    "Sarı kazığa dönünce kâğıdı incele. İlk ölçüm 103 m doğu, üçüncü ölçüm 100 m batı yönünde. Yatayda hâlâ 3 m açık kalmış. Güneye giden son kenarın boyu bu farkı kapatabilir mi? Karar vermeden önce kapanmayan son iki noktayı büyüteçte birleştir."
  ],
  "core": [
    {
      "heading": "İki ayrı toplam tut",
      "body": "Doğuyu ve kuzeyi pozitif seç. Batıya giden uzunlukları doğuya gidenlerden, güneye gidenleri kuzeye gidenlerden çıkar. Bu iki toplamı ayrı tuttuğunda hem hangi doğrultuda ne kadar fark kaldığını hem de çizimin nerede bittiğini bilirsin.",
      "formula": "ΔE = 103 − 100 = 3 m,   ΔN = 100 − güneye gidiş"
    },
    {
      "heading": "Neden üçle dördü toplamıyoruz?",
      "body": "Son konumu bulmak için 3 m doğuya, 4 m kuzeye yürüyebilirsin. Bu yolun uzunluğu 7 m. Başlangıçla bitişi doğrudan birleştiren çizgi ise aynı dik üçgenin hipotenüsü olduğundan 5 m tutar. Haritacı açıklığın büyüklüğünü bu en kısa uzaklıkla verir.",
      "formula": "Doğrusal kapanmazlık = √(ΔE² + ΔN²)"
    },
    {
      "heading": "Ok neyi söylemez?",
      "body": "Hesabın kazığın 3 m doğusunda bitmesi, doğuya yaptığın ölçümün tam 3 m fazla olduğunu göstermez. Doğuyu doğru ölçüp batıyı 3 m eksik yazmış olabilirsin. Birden çok ölçüye dağılmış küçük sapmalar da aynı açıklığı doğurur. Nedeni ayırt etmek için ayrı bir ölçüm gerekir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Doğu farkı 3 m’de sabit. Sürgüden hesaplanan son noktanın başlangıcın ne kadar kuzeyinde ya da güneyinde kalacağını seç. Önce yönü, sonra uzaklığı tahmin et.",
    "experiments": [
      {
        "title": "Güneydoğuda kapanmazlık",
        "predict": "Kuzey farkını −8 m seçersen son nokta kazığın hangi tarafında kalır? Açıklık 8 metreden uzun olur mu?",
        "do": "Sürgüyü −8 m’ye indir. İki bileşenin işaretini not et. Başlangıçtan son noktaya giden çizgiyi izle.",
        "observe": "Son nokta 3 m doğuda ve 8 m güneyde. Doğrusal kapanmazlık yaklaşık 8,544 m.",
        "explain": "Kuzey farkının eksi olması güneye gittiğini gösteriyor. √(3² + 8²) = √73, iki dik kenardan da büyük."
      },
      {
        "title": "Tek bileşen kaldığında",
        "predict": "Yalnızca kuzey farkını değiştirerek çizgiyi başlangıcına tam döndürebilir misin?",
        "do": "−8 m’den 0 m’ye doğru ilerle. Uzaklığın aldığı en küçük değeri bul.",
        "observe": "Kuzey farkı sıfıra gelince geriye 3 m doğu farkı kaldı. Açıklık da 3 m oldu.",
        "explain": "Toplamın ilk terimi her zaman 3². İkinci terim en az sıfır olabilir. Bu yüzden açıklık 3 metrenin altına inmez."
      },
      {
        "title": "Artığın yönünü çevir",
        "predict": "Kuzey farkının işaretini değiştirdiğinde son noktanın hangi özelliği aynı kalır?",
        "do": "−8 ve +8 m’yi sırayla seç. Son noktanın dikey yerini ve sonuçtaki sayıyı karşılaştır.",
        "observe": "Nokta güneydoğudan kuzeydoğuya geçti. İki konumda da açıklık yaklaşık 8,544 m.",
        "explain": "−8 ile +8’in kareleri eşit. Son noktalar birbirinden 16 m uzakta olmasına rağmen ikisi de kazığa aynı uzaklıkta."
      }
    ]
  },
  "wow": [
    {
      "title": "Ayağın kazıkta, kalemin başka yerde",
      "body": "Ölçülen konumu gösteren nokta bir hesap sonucudur. Bahçenin köşesindeki gerçek kazığın oynadığını öne sürmek için başka kanıt gerekir."
    },
    {
      "title": "Açıklık sıfırken bile",
      "body": "Doğu ve batı kenarlarını aynı miktarda fazla yazarsan bu hatalar toplamda birbirini götürür. Kâğıtta kapalı kalan bahçenin alanını yine de fazla hesaplayabilirsin."
    },
    {
      "title": "Aynı mesafe, başka yön",
      "body": "Sabit bir noktaya 5 m uzaklıkta kalabilecek bütün son noktaları işaretle. Bir çember elde edersin. Doğrusal kapanmazlıktan tek başına yön çıkaramamanın geometrik nedeni budur."
    }
  ],
  "worked": {
    "title": "Son kenarı yeniden ölç",
    "prompt": "Yatay fark 3 m doğu yönünde. Kuzeye 100 m gittin, güneye 96 m döndün. Son kenarı yeniden ölçüp 100 m bulursan açıklık kaç metre azalır?",
    "steps": [
      "İlk durumda kuzey farkı 100 − 96 = 4 m.",
      "Eski açıklık √(3² + 4²) = 5 m.",
      "Yeni kuzey farkı 100 − 100 = 0 m. Yeni açıklık √(3² + 0²) = 3 m.",
      "Açıklığın ne kadar azaldığını bul. 5 − 3 = 2 m."
    ],
    "result": "Son kenar 4 m uzadı. Bileşkenin boyu yalnız 2 m kısaldı."
  },
  "misconceptions": [
    {
      "myth": "Doğrusal kapanmazlıkta iki bileşenin mutlak değerlerini toplarım.",
      "truth": "Kuzey ve doğu birbirine diktir. Düz uzaklığı ararken kareleri topla ve karekökünü al."
    },
    {
      "myth": "Son çizgiyi kazığa bağlamak bütün ölçüleri doğrular.",
      "truth": "Çizgiyi zorla kapatmak sapmanın nereden geldiğini gizleyebilir. Önce ölçüleri ve bağımsız kontrol noktalarını karşılaştır."
    }
  ],
  "glossary": [
    {
      "term": "Kapalı güzergâh",
      "definition": "Başladığı bilinen noktaya dönen ardışık ölçüm hattı."
    },
    {
      "term": "Kapanmazlık vektörü",
      "definition": "Hesaplanan bitiş koordinatının beklenen bitişten işaretli konum farkı."
    },
    {
      "term": "Doğrusal kapanmazlık",
      "definition": "İki dik bileşene ayrılan kapanmazlık vektörünün düzlemdeki uzunluğu."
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
      "Aynı 5 m açıklığın 500 metrelik ve 5 kilometrelik iki güzergâhta ne anlama geldiğini düşün. Doğrusal kapanmazlığı güzergâh uzunluğuna bölersen ilkinde 1/100, ikincisinde 1/1.000 bulursun. Bu göreli karşılaştırma bile tek başına bir ölçümün kabul edilebilir olup olmadığını belirlemez. Kullanılan araçların duyarlılığı, köşe sayısı ve çalışmanın amacı da gerekir."
    ],
    "topics": [
      "Kapalı güzergâh",
      "Kapanmazlık vektörü",
      "Doğrusal kapanmazlık"
    ]
  },
  "quiz": [
    {
      "question": "Kuzey bileşeni 0 ve doğu +3 m ise doğrusal kapanmazlık nedir?",
      "options": [
        "0 m",
        "9 m",
        "3 m"
      ],
      "answer": 2,
      "explanation": "Artık yalnızca doğu eksenindeyse vektör uzunluğu o bileşenin mutlak değeridir."
    },
    {
      "question": "Kuzey bileşeninin yalnızca işaretini çevirmek hangi özelliği korur?",
      "options": [
        "Artığın uzunluğunu",
        "Artığın yönünü",
        "Noktanın kuzey koordinatını"
      ],
      "answer": 0,
      "explanation": "Kareler toplamı işaretten etkilenmez. Yön yine de kuzeyden güneye dönebilir."
    },
    {
      "question": "Kapanmazlığın sıfır çıkması hangi yorumla uyumludur?",
      "options": [
        "Haritanın yönü gerçek kuzeydir",
        "Birden çok hata karşılıklı dengelenmiş olabilir",
        "Her tek kenar kesin doğrudur"
      ],
      "answer": 1,
      "explanation": "Bileşen toplamları tekil kenarların paylaşımını göstermez. Karşıt hatalar toplamda görünmeyebilir."
    }
  ],
  "next": [
    {
      "href": "koordinat-farkindan-semt-acisi.html",
      "title": "Koordinat Farkından Semt Açısı",
      "why": "Kazıktan hesaplanan son noktaya giden okun semt açısını bul."
    },
    {
      "href": "pisagor.html",
      "title": "Pisagor",
      "why": "Doğu ve kuzey bileşenlerinin karelerinin neden toplandığını şekilleri parçalayarak göster."
    }
  ],
  "sources": [
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/coordinate_reference_systems.html",
      "title": "QGIS · Coordinate Reference Systems",
      "note": "Coğrafi ve izdüşürülmüş koordinatların birimlerini örneklerle karşılaştırır."
    },
    {
      "url": "https://pubs.usgs.gov/publication/pp1395",
      "title": "USGS · Map Projections: A Working Manual",
      "note": "Küresel yüzeyden düzleme dönüşümlerin ölçek ve açı özelliklerini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "4 metre": {
      "at": 750,
      "question": "Sıra son kenarda. Güneye 96 metre döndüğünde kazığın kaç metre kuzeyinde kalırsın?",
      "description": "Üçüncü kenar bitti. Kuzeye 100 metre gitmiştin. Güneye 96 metre dönünce 4 metre kuzey farkı kalacak."
    },
    "0 metre": {
      "at": 750,
      "question": "Batı yönündeki 100 metrelik kenar bitti. Güneye 100 metre dönersen kazığa ulaşır mısın?",
      "description": "Kuzey farkı kapanacak. Doğuya 103 metre gidip batıya 100 metre döndüğün için hesap yine 3 metre doğuda bitecek."
    }
  }
};
