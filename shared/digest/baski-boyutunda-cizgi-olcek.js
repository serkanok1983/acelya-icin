window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["baski-boyutunda-cizgi-olcek"] = {
  "slug": "baski-boyutunda-cizgi-olcek",
  "title": "Baskı Boyutu Değişince Çizgi Ölçek",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir harita fotokopide küçültülürse üzerindeki ölçek çubuğu yol uzunluğunu hâlâ doğru verir mi?",
  "hook": "Bir harita fotokopide küçültülürse üzerindeki ölçek çubuğu yol uzunluğunu hâlâ doğru verir mi?",
  "predict": "Haritayı büyüttüğünde çizgi ölçekle bulduğun yol uzunluğu aynı kalacak mı?",
  "transfer": {
    "prompt": "Bir haritanın fotoğrafını yalnız yatay yönde iki kat esnettin. Alttaki yatay ölçek çubuğuyla kuzeye doğru uzanan dikey bir yolu ölçersen nasıl bir hata yaparsın?",
    "answer": "Yolun görüntüdeki uzunluğu aynı kaldı, ölçek çubuğuysa iki kat uzadı. Örneğin başlangıçta bir çubuk boyu olan yol artık yarım çubuk boyu görünür. Okuduğun mesafe gerçek değerin yarısı olur."
  },
  "bigIdea": "Çizgi ölçek ve harita birlikte her yönde aynı oranda büyütülürse güzergâhın çubuğa oranı ve yer uzunluğu korunur.",
  "story": [
    "Asıl haritada ölçek çubuğunun 4 cm'si yerde 2 km'ye karşılık geliyor. Aynı kâğıttaki güzergâh 7 cm. Harita ve çizgi ölçek birlikte, iki yönde eşit oranda büyütülüp küçültülüyor. Yeni baskıdaki iki uzunluğu karşılaştır.",
    "İlk basımdaki sayısal oran 1:50 000'dir. Yeniden boyutlandırılmış bir çıktıda aynı yazıyı kullanmak hatalı olabilir. Tarayıcı görüntüyü bir yönde esnetmişse tek bir yatay çubuk her yönün ölçüsünü kurtaramaz."
  ],
  "core": [
    {
      "heading": "Çizgi ölçek",
      "body": "Güzergâhın ölçülen santimetresini çubuğun ölçülen santimetresine böl. Bu oran kaç çubuk uzunluğu yüründüğünü söyler. Oranı çubuğun gösterdiği 2 km ile çarptığında baskı büyütme çarpanı sadeleşir."
    },
    {
      "heading": "Sayısal ölçek",
      "body": "Çarpanı 0,5 al. Çubuk 2 cm, güzergâh 3,5 cm olur. Güzergâh hâlâ 3,5/2 = 1,75 çubuktur. Bu değeri 2 km ile çarptığında yer uzunluğu 3,5 km kalır. Çizgi ve harita birlikte yeniden boyutlandırılır; çubuğun yazılı arazi karşılığı korunur."
    },
    {
      "heading": "Eş yönlü büyütme",
      "body": "İki kilometreyi dört eşit kâğıt santimetresine paylaştırınca her birine 0,5 km düşer. Yalnız bir yönde esneme olduğunda diğer yönün çubuğu o yöndeki uzaklığı doğrulamaz. İlk basımdaki sayısal oran 1:50 000'dir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir harita fotokopide küçültülürse üzerindeki ölçek çubuğu yol uzunluğunu hâlâ doğru verir mi?",
    "experiments": [
      {
        "title": "Küçük baskı",
        "predict": "“Baskı büyütme çarpanı” için 0,5 kat seçildiğinde güzergâhın yer uzunluğu için hangi değeri beklersin?",
        "do": "“Baskı büyütme çarpanı” sürgüsünü ilk konuma (0,5 kat) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Ölçülen çizgi sırasıyla okunduğunda kâğıt uzunluğu (cm) için tabloda şu değerler görülür: Basılı çubuk → 2 cm, Basılı güzergâh → 3,5 cm. Hesabın sonucu 3,5 km.",
        "explain": "Çizgi ve harita birlikte yeniden boyutlandırılır; çubuğun yazılı arazi karşılığı korunur. Çarpanı 0,5 al. Çubuk 2 cm, güzergâh 3,5 cm olur. Güzergâh hâlâ 3,5/2 = 1,75 çubuktur. Bu değeri 2 km ile çarptığında yer uzunluğu 3,5 km kalır."
      },
      {
        "title": "İki kâğıt uzunluğu",
        "predict": "Baskı büyütme çarpanı 0,5 kat yerine 1,25 kat olduğunda güzergâhın yer uzunluğu nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,5 kat) oku. Ardından 1,25 kat seçerek aynı göstergeyi karşılaştır.",
        "observe": "Güzergâhın yer uzunluğu ilk ayarda 3,5 km, 1,25 kat seçildiğinde 3,5 km. İki durumda da hesap kuralı aynı.",
        "explain": "Güzergâhın ölçülen santimetresini çubuğun ölçülen santimetresine böl. Bu oran kaç çubuk uzunluğu yüründüğünü söyler. Oranı çubuğun gösterdiği 2 km ile çarptığında baskı büyütme çarpanı sadeleşir."
      },
      {
        "title": "Büyük baskı",
        "predict": "“Baskı büyütme çarpanı” için 2 kat seçildiğinde elde edeceğin güzergâhın yer uzunluğu hangi varsayıma bağlı kalır?",
        "do": "“Baskı büyütme çarpanı” sürgüsünde 2 kat seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "2 kat ayarında güzergâhın yer uzunluğu 3,5 km olarak okunur. Başlangıç ayarındaki gösterge 3,5 km idi.",
        "explain": "İlk basımdaki sayısal oran 1:50 000'dir. Yeniden boyutlandırılmış bir çıktıda aynı yazıyı kullanmak hatalı olabilir. Tarayıcı görüntüyü bir yönde esnetmişse tek bir yatay çubuk her yönün ölçüsünü kurtaramaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Çizgi ölçek ve başlangıç değeri",
      "body": "“Baskı büyütme çarpanı” için 0,5 kat seçildiğinde güzergâhın yer uzunluğu 3,5 km. Çizgi ve harita birlikte yeniden boyutlandırılır; çubuğun yazılı arazi karşılığı korunur."
    },
    {
      "title": "Sayısal ölçek ve karşılaştırma",
      "body": "Çarpanı 0,5 al. Çubuk 2 cm, güzergâh 3,5 cm olur. Güzergâh hâlâ 3,5/2 = 1,75 çubuktur. Bu değeri 2 km ile çarptığında yer uzunluğu 3,5 km kalır."
    },
    {
      "title": "Eş yönlü büyütme ve yorum sınırı",
      "body": "İlk basımdaki sayısal oran 1:50 000'dir. Yeniden boyutlandırılmış bir çıktıda aynı yazıyı kullanmak hatalı olabilir. Tarayıcı görüntüyü bir yönde esnetmişse tek bir yatay çubuk her yönün ölçüsünü kurtaramaz."
    }
  ],
  "worked": {
    "title": "Baskı Boyutu Değişince Çizgi Ölçek · hesabı kur",
    "prompt": "İki kâğıt uzunluğu. Bir harita fotokopide küçültülürse üzerindeki ölçek çubuğu yol uzunluğunu hâlâ doğru verir mi?",
    "steps": [
      "Çarpanı 0,5 al. Çubuk 2 cm, güzergâh 3,5 cm olur.",
      "Güzergâh hâlâ 3,5/2 = 1,75 çubuktur.",
      "Bu değeri 2 km ile çarptığında yer uzunluğu 3,5 km kalır."
    ],
    "result": "Çizgi ölçek ve harita birlikte her yönde aynı oranda büyütülürse güzergâhın çubuğa oranı ve yer uzunluğu korunur."
  },
  "misconceptions": [
    {
      "myth": "Küçültülen kâğıtta her ölçülen santimetre yine aynı yer uzunluğunu verir.",
      "truth": "Çizgi ve harita birlikte yeniden boyutlandırılır; çubuğun yazılı arazi karşılığı korunur. İki kilometreyi dört eşit kâğıt santimetresine paylaştırınca her birine 0,5 km düşer."
    },
    {
      "myth": "Çizgi ölçek, tek yönde uzatılmış görüntüde bütün yönler için güvenilirdir.",
      "truth": "İlk basımdaki sayısal oran 1:50 000'dir. Yeniden boyutlandırılmış bir çıktıda aynı yazıyı kullanmak hatalı olabilir. Tarayıcı görüntüyü bir yönde esnetmişse tek bir yatay çubuk her yönün ölçüsünü kurtaramaz."
    }
  ],
  "glossary": [
    {
      "term": "Çizgi ölçek",
      "definition": "Üzerine gerçek uzaklıkları yazılmış, haritayla aynı oranda boyut değiştiren ölçek çubuğu."
    },
    {
      "term": "Sayısal ölçek",
      "definition": "Harita uzunluğunu ve yer uzunluğunu aynı birimle karşılaştıran oran."
    },
    {
      "term": "Eş yönlü büyütme",
      "definition": "Görüntünün her iki yatay doğrultuda aynı katsayıyla yeniden boyutlandırılması."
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
      "Bir taramanın iki doğrultudaki oranını sınamak için uzunlukları bilinen yatay ve düşey iki çizgi kullan. Gerekirse eksenlere ayrı düzeltme uygula. Kâğıdın eşit büyütülmesi, harita izdüşümünün farklı konumlardaki yerel ölçek değişimini ayrıca düzeltmez."
    ],
    "topics": [
      "Çizgi ölçek",
      "Sayısal ölçek",
      "Eş yönlü büyütme"
    ]
  },
  "quiz": [
    {
      "question": "Baskı iki katına çıktığında ölçek çubuğu hangi yer uzunluğunu temsil eder?",
      "options": [
        "Yine 2 km",
        "4 km",
        "1 km"
      ],
      "answer": 0,
      "explanation": "Çizgi ve harita birlikte yeniden boyutlandırılır; çubuğun yazılı arazi karşılığı korunur."
    },
    {
      "question": "Başlangıçta 1 cm harita uzunluğu yerde ne kadardır?",
      "options": [
        "5 km",
        "500 m",
        "50 m"
      ],
      "answer": 1,
      "explanation": "İki kilometreyi dört eşit kâğıt santimetresine paylaştırınca her birine 0,5 km düşer."
    },
    {
      "question": "Dikey yönde esnetilmiş taramada hangi ölçüm ayrıca denetlenmelidir?",
      "options": [
        "Haritanın başlığındaki harf sayısı",
        "Çubuğun yanında km yazması",
        "Dikey güzergâhın ölçeği"
      ],
      "answer": 2,
      "explanation": "Yalnız bir yönde esneme olduğunda diğer yönün çubuğu o yöndeki uzaklığı doğrulamaz."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Çizgi ölçek ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Sayısal ölçek yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://pubs.usgs.gov/gip/usgsmaps/usgsmaps.html",
      "title": "USGS · USGS Maps",
      "note": "Harita ölçeği, düşey ayrıntı ve topografik gösterimi örneklerle karşılaştırır."
    },
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/coordinate_reference_systems.html",
      "title": "QGIS · Coordinate Reference Systems",
      "note": "Coğrafi ve izdüşürülmüş koordinatların birimlerini örneklerle karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
