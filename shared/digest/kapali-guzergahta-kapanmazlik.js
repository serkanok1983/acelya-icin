window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapali-guzergahta-kapanmazlik"] = {
  "slug": "kapali-guzergahta-kapanmazlik",
  "predict": "Yürüyüş bittiğinde başlangıçla son nokta arasında kaç metre kalacak?",
  "transfer": {
    "prompt": "Haritada dolaşıp aynı noktaya dönen iki ekipten birinin hesabı 3 metre doğuda ve 4 metre kuzeyde, ötekininki 5 metre batıda bitiyor. Hangisinin kapanmazlığı daha büyük?",
    "answer": "İlk ekibin iki bileşeni dik üçgenin kenarlarıdır. Pisagor bağıntısıyla bileşkenin uzunluğunu 5 metre bulursun. İki ekipte kapanmazlığın büyüklüğü aynı olsa da yönleri farklıdır."
  },
  "title": "Kapalı Güzergâhta Kapanmazlık",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı taşa geri döndüğünü biliyorsan ölçülen koordinatların başlangıçtan uzak düşmesi sana ne söyler?",
  "hook": "Aynı taşa geri döndüğünü biliyorsan ölçülen koordinatların başlangıçtan uzak düşmesi sana ne söyler?",
  "bigIdea": "Kapalı bir hatta doğu ve kuzey artıklarının vektör uzunluğu kapanmazlığı verir; bu sayı hatalı kenarı tek başına saptamaz.",
  "story": [
    "Bir ekip dikdörtgen avlunun çevresini dolaşıp başlangıç taşına dönüyor. Her kenar için doğu ve kuzey yer değiştirmelerini topluyor. Doğu bileşenleri toplamı +3 m kalmış. Kuzey toplamını sürgüden değiştirerek kayıtların kapanmadığı mesafeyi bul.",
    "Kapanmazlık tek başına hangi kenarda hata olduğunu belirlemez. Farklı hatalar birbirini götürebilir; sıfır kapanmazlık da bütün köşelerin doğru olduğunu kanıtlamaz. Bağımsız bir kontrol noktası başka türden bilgi sağlar."
  ],
  "core": [
    {
      "heading": "Kapalı güzergâh",
      "body": "Gerçekte kapalı bir hat için her iki koordinat farkı toplamı sıfır olmalıdır. Hesaplanan bitiş ile başlangıç arasındaki doğrusal artık, doğu ve kuzey artıklarının kareleri toplamının kareköküdür. Bileşenlerin işareti artık vektörünün yönünde saklanır."
    },
    {
      "heading": "Kapanmazlık vektörü",
      "body": "Doğu artığı +3 m, kuzey artığı −4 m olsun. Kareler 9 ve 16 m² verir. Toplamın karekökü 5 m'dir. Kuzey artığını +4 m yapsan uzaklık yine 5 m kalır, fakat artık vektörü farklı yöne bakar. Artık yalnızca doğu eksenindeyse vektör uzunluğu o bileşenin mutlak değeridir."
    },
    {
      "heading": "Doğrusal kapanmazlık",
      "body": "Kareler toplamı işaretten etkilenmez; yön yine de kuzeyden güneye dönebilir. Bileşen toplamları tekil kenarların paylaşımını göstermez; karşıt hatalar toplamda görünmeyebilir. Kapanmazlık tek başına hangi kenarda hata olduğunu belirlemez."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Aynı taşa geri döndüğünü biliyorsan ölçülen koordinatların başlangıçtan uzak düşmesi sana ne söyler?",
    "experiments": [
      {
        "title": "Güneydoğuda kapanmazlık",
        "predict": "“Kuzey doğrultusunda kalan fark” için -8 m seçildiğinde doğrusal kapanmazlık için hangi değeri beklersin?",
        "do": "“Kuzey doğrultusunda kalan fark” sürgüsünü ilk konuma (-8 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Bileşen sırasıyla okunduğunda artık konum farkı (m) için tabloda şu değerler görülür: Doğu kapanmazlığı → 3 m, Kuzey kapanmazlığı → -8 m. Hesabın sonucu 8,544 m.",
        "explain": "Artık yalnızca doğu eksenindeyse vektör uzunluğu o bileşenin mutlak değeridir. Doğu artığı +3 m, kuzey artığı −4 m olsun. Kareler 9 ve 16 m² verir. Toplamın karekökü 5 m'dir. Kuzey artığını +4 m yapsan uzaklık yine 5 m kalır, fakat artık vektörü farklı yöne bakar."
      },
      {
        "title": "Tek bileşen kaldığında",
        "predict": "Kuzey doğrultusunda kalan fark -8 m yerine 0 m olduğunda doğrusal kapanmazlık nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-8 m) oku. Ardından 0 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Doğrusal kapanmazlık ilk ayarda 8,544 m, 0 m seçildiğinde 3 m. İki durumda da hesap kuralı aynı.",
        "explain": "Gerçekte kapalı bir hat için her iki koordinat farkı toplamı sıfır olmalıdır. Hesaplanan bitiş ile başlangıç arasındaki doğrusal artık, doğu ve kuzey artıklarının kareleri toplamının kareköküdür. Bileşenlerin işareti artık vektörünün yönünde saklanır."
      },
      {
        "title": "Artığın yönünü çevir",
        "predict": "“Kuzey doğrultusunda kalan fark” için 8 m seçildiğinde elde edeceğin doğrusal kapanmazlık hangi varsayıma bağlı kalır?",
        "do": "“Kuzey doğrultusunda kalan fark” sürgüsünde 8 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "8 m ayarında doğrusal kapanmazlık 8,544 m olarak okunur. Başlangıç ayarındaki gösterge 3 m idi.",
        "explain": "Kapanmazlık tek başına hangi kenarda hata olduğunu belirlemez. Farklı hatalar birbirini götürebilir; sıfır kapanmazlık da bütün köşelerin doğru olduğunu kanıtlamaz. Bağımsız bir kontrol noktası başka türden bilgi sağlar."
      }
    ]
  },
  "wow": [
    {
      "title": "Kapalı güzergâh ve başlangıç değeri",
      "body": "“Kuzey doğrultusunda kalan fark” için -8 m seçildiğinde doğrusal kapanmazlık 8,544 m. Artık yalnızca doğu eksenindeyse vektör uzunluğu o bileşenin mutlak değeridir."
    },
    {
      "title": "Kapanmazlık vektörü ve karşılaştırma",
      "body": "Doğu artığı +3 m, kuzey artığı −4 m olsun. Kareler 9 ve 16 m² verir. Toplamın karekökü 5 m'dir. Kuzey artığını +4 m yapsan uzaklık yine 5 m kalır, fakat artık vektörü farklı yöne bakar."
    },
    {
      "title": "Doğrusal kapanmazlık ve yorum sınırı",
      "body": "Kapanmazlık tek başına hangi kenarda hata olduğunu belirlemez. Farklı hatalar birbirini götürebilir; sıfır kapanmazlık da bütün köşelerin doğru olduğunu kanıtlamaz. Bağımsız bir kontrol noktası başka türden bilgi sağlar."
    }
  ],
  "worked": {
    "title": "Kapalı Güzergâhta Kapanmazlık · hesabı kur",
    "prompt": "Tek bileşen kaldığında. Aynı taşa geri döndüğünü biliyorsan ölçülen koordinatların başlangıçtan uzak düşmesi sana ne söyler?",
    "steps": [
      "Doğu artığı +3 m, kuzey artığı −4 m olsun.",
      "Kareler 9 ve 16 m² verir.",
      "Toplamın karekökü 5 m'dir.",
      "Kuzey artığını +4 m yapsan uzaklık yine 5 m kalır, fakat artık vektörü farklı yöne bakar."
    ],
    "result": "Kapalı bir hatta doğu ve kuzey artıklarının vektör uzunluğu kapanmazlığı verir; bu sayı hatalı kenarı tek başına saptamaz."
  },
  "misconceptions": [
    {
      "myth": "Ölçülen hat kapanıyorsa her köşe doğru koordinattadır.",
      "truth": "Artık yalnızca doğu eksenindeyse vektör uzunluğu o bileşenin mutlak değeridir. Kareler toplamı işaretten etkilenmez; yön yine de kuzeyden güneye dönebilir."
    },
    {
      "myth": "Kapanmazlık büyüklüğü tek başına yanlış kenarı belirler.",
      "truth": "Kapanmazlık tek başına hangi kenarda hata olduğunu belirlemez. Farklı hatalar birbirini götürebilir; sıfır kapanmazlık da bütün köşelerin doğru olduğunu kanıtlamaz. Bağımsız bir kontrol noktası başka türden bilgi sağlar."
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
      "Ara kontrol noktaları olan bir hat düşün. Bütün çevre toplamı çok küçük çıkarken iki ara nokta arasında büyük bir fark kalabilir. Düzeltmeyi tek bir kenara yüklemek için bağımsız kanıt ya da ölçüm belirsizliklerini içeren açık bir dağıtım modeli gerekir."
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
      "explanation": "Kareler toplamı işaretten etkilenmez; yön yine de kuzeyden güneye dönebilir."
    },
    {
      "question": "Kapanmazlığın sıfır çıkması hangi yorumla uyumludur?",
      "options": [
        "Haritanın yönü gerçek kuzeydir",
        "Birden çok hata karşılıklı dengelenmiş olabilir",
        "Her tek kenar kesin doğrudur"
      ],
      "answer": 1,
      "explanation": "Bileşen toplamları tekil kenarların paylaşımını göstermez; karşıt hatalar toplamda görünmeyebilir."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Kapalı güzergâh ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Kapanmazlık vektörü yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
  "revision": "Aralık 2026"
};
