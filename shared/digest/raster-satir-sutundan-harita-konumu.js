window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["raster-satir-sutundan-harita-konumu"] = {
  "slug": "raster-satir-sutundan-harita-konumu",
  "title": "Raster Satır ve Sütunundan Harita Konumu",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Görüntüde aşağı indiğinde haritada doğuya da gidebilir misin? Sütun numarasını 2’de tut. Satırı 2’den 3’e alıp sarı noktanın doğu koordinatını izle.",
  "hook": "Görüntüde aşağı indiğinde haritada doğuya da gidebilir misin? Fotoğrafta bir ağacı işaretledin. Arkadaşın aynı pikseli seçtiği hâlde haritaya koyduğu işaret birkaç metre ötede. Biriniz pikselin köşesini, ötekiniz merkezini kullanmış olabilir.",
  "predict": "Yirmi satır ve on sütun ilerlediğinde doğu koordinatı kaç metre artacak?",
  "transfer": {
    "prompt": "Bu görüntüde bir satır yukarı, bir sütun sağa gidersen net yer değiştirmen ne olur?",
    "answer": "Yukarı adım (−2, 8), sağa adım (8, 2) verir. Toplamda 6 metre doğuya, 10 metre kuzeye giderim."
  },
  "bigIdea": "Her satır ve sütun adımı haritada iki yöne birden katkı yapabilir. Hücrenin köşesinden merkezine geçerken her adımın yarısını eklemek gerekir.",
  "story": [
    "Görüntünün sol üst köşesi (500 m doğu, 900 m kuzey) konumunda. Bir sütun ilerlemek doğuya 2, kuzeye 0,2 m götürüyor. Bir satır inmek doğuya 0,5, güneye 2 m götürüyor. Satırı 20'de sabit tutup sütunu seç.",
    "Başlangıç, sol üst pikselin köşesidir ve dizinler sıfırdan başlar. Aynı pikselin merkezine gitmek için her iki dizine yarım eklenir. Harita birimine doğrudan yarım metre eklemek eğik veya farklı boyutlu piksellerde aynı sonucu vermez.",
    "Bir fotoğrafçı, parkın iki ucundaki ağaçları hem hava fotoğrafına hem arazi planına işaretledi. İki ağacın da işareti aynı miktarda ve aynı yöne kaymıştı. Ağaçlar arasındaki uzaklığı yeniden ölçmek bu hatayı göstermezdi. Fotoğrafçı önce bir pikselin hangi noktasının araziye bağlandığını sordu."
  ],
  "core": [
    {
      "heading": "Afin dönüşüm",
      "body": "Sütun c ve satır r için doğu koordinatı 500 + 2c + 0,5r, kuzey koordinatı 900 + 0,2c − 2r olur. Çizim doğu bileşenine iki dizinin ayrı katkısını gösterir. Bu toplamın üzerine başlangıç koordinatını da ekle."
    },
    {
      "heading": "Piksel köşesi",
      "body": "Satır 20, sütun 25 için doğu konumu 500 + 50 + 10 = 560 m'dir. Kuzey konumu 900 + 5 − 40 = 865 m olur. İki metre genişliğine dayanarak satır katkısını yok saymak doğuya ait sonucu 10 m eksiltirdi. Beş sütunluk artış, sütun başına iki metre katsayısıyla on metre doğuya karşılık gelir."
    },
    {
      "heading": "Çapraz terim",
      "body": "Satırın kuzey katsayısı −2'dir; satır büyüdükçe kuzey koordinatı düşer. Yarım piksel kaymasının yer karşılığı dönüşümün iki yön vektörüne bağlıdır. Başlangıç, sol üst pikselin köşesidir ve dizinler sıfırdan başlar."
    },
    {
      "heading": "Haritanın iki ekseni",
      "body": "İlk köşe (100, 200) noktasında. Sayılar sırayla doğu ve kuzeyi metreyle gösteriyor. Bir sütun sağa gidince doğuya 8, kuzeye 2 metre ilerliyorsun. Bir satır inince doğuya 2, güneye 8 metre gidiyorsun. İki numara da sıfırdan başlar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Raster Satır ve Sütunundan Harita Konumu · hesabı kur</strong>",
        "İki vektörü topla. Eğik yerleştirilmiş bir uydu görüntüsünde bir satır inmek doğu koordinatını da değiştirir mi?",
        "Satır 20, sütun 25 için doğu konumu 500 + 50 + 10 = 560 m'dir.",
        "Kuzey konumu 900 + 5 − 40 = 865 m olur.",
        "İki metre genişliğine dayanarak satır katkısını yok saymak doğuya ait sonucu 10 m eksiltirdi.",
        "Eğik bir rasterde satır ve sütun vektörlerinin ikisi de doğu ve kuzeye katkı yapabilir. Piksel köşesi koordinat başlangıcını belirler."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#piksel-merkezi\">Köşeden merkeze yol bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Köşeden merkeze yol bul",
        "id": "deney-piksel-merkezi",
        "predict": "Izgara eğikken hücre merkezi köşenin tam çaprazında haritada hangi yöne düşer?",
        "do": "Sütun numarasını 2’de tut. Satırı 2’den 3’e alıp sarı noktanın doğu koordinatını izle.",
        "observe": "Sütun sabitken merkezin doğu koordinatı 125 metreden 127 metreye çıkar.",
        "explain": "Turkuaz yol köşede biter. Sarı kırık çizgi bir yarım sütunla bir yarım satırı gösterir."
      },
      {
        "title": "İlk sütunda satır katkısı",
        "predict": "“Sütun numarası” için 0 seçildiğinde piksel köşesinin doğu koordinatı için hangi değeri beklersin?",
        "do": "“Sütun numarası” sürgüsünü ilk konuma (0) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Doğu koordinatına katkı sırasıyla okunduğunda yer değiştirme (m) için tabloda şu değerler görülür: Doğuya katkı → 0 m, Satırdan katkı → 10 m. Hesabın sonucu 510 m.",
        "explain": "Beş sütunluk artış, sütun başına iki metre katsayısıyla on metre doğuya karşılık gelir. Satır 20, sütun 25 için doğu konumu 500 + 50 + 10 = 560 m'dir. Kuzey konumu 900 + 5 − 40 = 865 m olur. İki metre genişliğine dayanarak satır katkısını yok saymak doğuya ait sonucu 10 m eksiltirdi.",
        "id": "deney-ilk-sutunda-satir-katkisi"
      },
      {
        "title": "İki vektörü topla",
        "predict": "Sütun numarası 0 yerine 20 olduğunda piksel köşesinin doğu koordinatı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0) oku. Ardından 20 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Piksel köşesinin doğu koordinatı ilk ayarda 510 m, 20 seçildiğinde 550 m. İki durumda da hesap kuralı aynı.",
        "explain": "Sütun c ve satır r için doğu koordinatı 500 + 2c + 0,5r, kuzey koordinatı 900 + 0,2c − 2r olur. Çizim doğu bileşenine iki dizinin ayrı katkısını gösterir. Bu toplamın üzerine başlangıç koordinatını da ekle.",
        "id": "deney-iki-vektoru-topla"
      },
      {
        "title": "Son sütunun doğusu",
        "predict": "“Sütun numarası” için 50 seçildiğinde elde edeceğin piksel köşesinin doğu koordinatı hangi varsayıma bağlı kalır?",
        "do": "“Sütun numarası” sürgüsünde 50 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "50 ayarında piksel köşesinin doğu koordinatı 610 m olarak okunur. Başlangıç ayarındaki gösterge 550 m idi.",
        "explain": "Başlangıç, sol üst pikselin köşesidir ve dizinler sıfırdan başlar. Aynı pikselin merkezine gitmek için her iki dizine yarım eklenir. Harita birimine doğrudan yarım metre eklemek eğik veya farklı boyutlu piksellerde aynı sonucu vermez.",
        "id": "deney-son-sutunun-dogusu"
      }
    ]
  },
  "wow": [
    {
      "title": "Afin dönüşüm ve başlangıç değeri",
      "body": "“Sütun numarası” için 0 seçildiğinde piksel köşesinin doğu koordinatı 510 m. Beş sütunluk artış, sütun başına iki metre katsayısıyla on metre doğuya karşılık gelir."
    },
    {
      "title": "Piksel köşesi ve karşılaştırma",
      "body": "Satır 20, sütun 25 için doğu konumu 500 + 50 + 10 = 560 m'dir. Kuzey konumu 900 + 5 − 40 = 865 m olur. İki metre genişliğine dayanarak satır katkısını yok saymak doğuya ait sonucu 10 m eksiltirdi."
    },
    {
      "title": "Çapraz terim ve yorum sınırı",
      "body": "Başlangıç, sol üst pikselin köşesidir ve dizinler sıfırdan başlar. Aynı pikselin merkezine gitmek için her iki dizine yarım eklenir. Harita birimine doğrudan yarım metre eklemek eğik veya farklı boyutlu piksellerde aynı sonucu vermez."
    }
  ],
  "worked": {
    "title": "Ağacın yeri",
    "prompt": "İkinci satır ve ikinci sütun numarasını seçince merkez hangi koordinatlara düşer?",
    "steps": [
      "İki sütun sağa git. (100, 200) yerine (116, 204) elde edersin.",
      "İki satır in. Köşe artık (120, 188) noktasındadır.",
      "Yarım sütun (4, 1) ve yarım satır (1, −4) ekle."
    ],
    "result": "Merkez (125, 185) olur. İki yarım adım toplamda 5 m doğuya ve 3 m güneye götürdü."
  },
  "misconceptions": [
    {
      "myth": "Her rasterde sütun yalnızca doğuyu, satır yalnızca kuzeyi değiştirir.",
      "truth": "Beş sütunluk artış, sütun başına iki metre katsayısıyla on metre doğuya karşılık gelir. Satırın kuzey katsayısı −2'dir; satır büyüdükçe kuzey koordinatı düşer."
    },
    {
      "myth": "Pikselin merkezine gitmek bütün haritalarda koordinatlara yarım metre eklemektir.",
      "truth": "Başlangıç, sol üst pikselin köşesidir ve dizinler sıfırdan başlar. Aynı pikselin merkezine gitmek için her iki dizine yarım eklenir. Harita birimine doğrudan yarım metre eklemek eğik veya farklı boyutlu piksellerde aynı sonucu vermez."
    }
  ],
  "glossary": [
    {
      "term": "Afin dönüşüm",
      "definition": "Kaydırma ve iki doğrusal bileşenle piksel dizinini harita konumuna taşıyan eşleme."
    },
    {
      "term": "Piksel köşesi",
      "definition": "Izgaradaki belirli satır ve sütunun başladığı örnekleme sınırı."
    },
    {
      "term": "Çapraz terim",
      "definition": "Bir dizindeki ilerlemenin diğer harita eksenine katkısını veren katsayı."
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
      "Dönüşümü tersine çevirmek için satır ve sütun vektörlerinin aynı doğrultuda olmaması gerekir. İkisi paralelse iki boyutlu bir piksel konumunu bir çizgiye sıkıştırırsın. Bu durumda yer koordinatından tek bir satır-sütun çifti çıkarılamaz."
    ],
    "topics": [
      "Afin dönüşüm",
      "Piksel köşesi",
      "Çapraz terim"
    ]
  },
  "quiz": [
    {
      "question": "Pikselin merkezine geçerken hangi adımları toplarsın?",
      "options": [
        "Bir tam sütun",
        "İki tam satır",
        "Yarım satır ve yarım sütun"
      ],
      "answer": 2,
      "explanation": "Paralelkenarda merkez iki kenarın vektörel toplamının yarısı kadar ötededir."
    },
    {
      "question": "Aynı sütunda bir satır inmek kuzey koordinatını nasıl değiştirir?",
      "options": [
        "2 m azaltır",
        "2 m artırır",
        "0,5 m artırır"
      ],
      "answer": 0,
      "explanation": "Satırın kuzey katsayısı −2'dir; satır büyüdükçe kuzey koordinatı düşer."
    },
    {
      "question": "Piksel merkezini elde etmek için yarım değer nerede eklenir?",
      "options": [
        "Yalnızca haritanın başlangıcında",
        "Her iki piksel dizininde",
        "Yalnızca doğu koordinatında"
      ],
      "answer": 1,
      "explanation": "Yarım piksel kaymasının yer karşılığı dönüşümün iki yön vektörüne bağlıdır."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Afin dönüşüm ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Piksel köşesi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://gdal.org/en/stable/tutorials/geotransforms_tut.html",
      "title": "GDAL · Geotransforms Tutorial",
      "note": "Raster satır ve sütunundan harita koordinatına afin dönüşüm katsayılarını verir."
    },
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/raster_data.html",
      "title": "QGIS · Raster Data",
      "note": "Piksel boyutu, hücre değeri ve çözünürlük arasındaki ilişkiyi açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Görüntüde aşağı indiğinde haritada doğuya da gidebilir misin?",
    "intro": "Fotoğrafta bir ağacı işaretledin. Arkadaşın aynı pikseli seçtiği hâlde haritaya koyduğu işaret birkaç metre ötede. Biriniz pikselin köşesini, ötekiniz merkezini kullanmış olabilir.",
    "lens": "Satır oku bittiğinde doğu koordinatını oku. Sütun okunun katkısını ondan sonra ekle.",
    "practice": "İki yarım adımı izle",
    "takeaway": "Her satır ve sütun adımı haritada iki yöne birden katkı yapabilir. Hücrenin köşesinden merkezine geçerken her adımın yarısını eklemek gerekir."
  },
  "moments": {
    "Satır başına +0,5 m": {
      "at": 465,
      "question": "Sütunlarda henüz ilerlemeden doğu koordinatı neden 510 metre oldu?",
      "description": "Yirmi satırın her biri yarım metre doğu payı ekledi. Başlangıçtaki 500 metreye 10 metre daha geldi."
    },
    "Satır başına 0 m": {
      "at": 465,
      "question": "Nokta yer değiştirdiği hâlde 500 metre okuması neden sabit kaldı?",
      "description": "Bu seçimde satırların doğu bileşeni sıfır. Doğu koordinatı yalnız sütunlarda ilerleyince değişecek."
    }
  }
};
