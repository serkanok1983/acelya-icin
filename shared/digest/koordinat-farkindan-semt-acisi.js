window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["koordinat-farkindan-semt-acisi"] = {
  "predict": "Kuzeyden başlayıp saat yönünde döndüğünde hedefi kaç derecede bulacaksın?",
  "transfer": {
    "prompt": "Bir yürüyüş rotası ızgarada 300 metre doğuya, 300 metre güneye ilerliyor. Başlangıçtan bitişe çizilen doğrunun semt açısı kaç derecedir? Geriye bakınca kaç derece okursun?",
    "answer": "Eşit doğu ve güney bileşenleri doğrultuyu güneydoğuya taşır. Kuzeyden saat yönünde 90° dönerek doğuya, 45° daha dönerek hedefe ulaşırsın. Ters doğrultu 180° ötede, yani 315°’dedir."
  },
  "slug": "koordinat-farkindan-semt-acisi",
  "title": "Koordinat Farkından Semt Açısı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hedef biraz batıya kayınca kuzeye yakın bir doğrultunun açısı neden birden 360'a yaklaşır?",
  "hook": "Hedef biraz batıya kayınca kuzeye yakın bir doğrultunun açısı neden birden 360'a yaklaşır?",
  "bigIdea": "Semt açısı yön bileşenlerinden kuzey referansına göre hesaplanır. Batıya kaymak küçük negatif açıyı 360° çevresine taşıyabilir.",
  "story": [
    "Bir yürüyüş parkurunun hedefi başlangıç noktasından 100 m ızgara kuzeyinde. Sürgü hedefin doğu bileşenini değiştiriyor. Negatif değer batıya düşer. Haritadaki ızgara kuzeyini sıfır alıp saat yönünde dönen bir yön açısı arıyorsun.",
    "Izgara kuzeyi, gerçek kuzey ve manyetik kuzey farklı referanslar olabilir. Burada kâğıt düzleminde yerel koordinat kullanıyoruz. Ayrıca yön açısı bir uzaklık bilgisi taşımaz; aynı ışın üzerindeki iki hedef aynı açıyı verir."
  ],
  "core": [
    {
      "heading": "Semt açısı",
      "body": "Doğu ve kuzey bileşenlerini birlikte kullanan açı atan2(ΔE, ΔN) olur. Sonucu dereceye çevir; negatif açı çıktığında 360° ekleyerek 0 ile 360 arasına getir. Bileşenlerin fonksiyondaki sırası, kuzeyden ölçme seçimine bağlıdır."
    },
    {
      "heading": "Izgara kuzeyi",
      "body": "Hedef 100 m batıda ve 100 m kuzeyde ise ΔE = −100 ve ΔN = 100 olur. Kuzeye göre açı −45°'dir. 360° ekleyince 315° bulunur. Doğu bileşeninin işaretini değiştirirsen 45° elde edersin. Doğu bileşeni sıfır, kuzey bileşeni pozitifse yön tam seçilmiş kuzeye bakar."
    },
    {
      "heading": "Yön bileşeni",
      "body": "Saat yönünde batı 270°'dir; oradan kuzeye devam edilirken 360°'ye yaklaşılır. Pozitif bir ortak çarpan iki bileşenin oranını ve çeyreği korur. Izgara kuzeyi, gerçek kuzey ve manyetik kuzey farklı referanslar olabilir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Hedef biraz batıya kayınca kuzeye yakın bir doğrultunun açısı neden birden 360'a yaklaşır?",
    "experiments": [
      {
        "title": "Kuzeybatı yönü",
        "predict": "“Doğu yönündeki fark” için -150 m seçildiğinde ızgara kuzeyinden semt açısı için hangi değeri beklersin?",
        "do": "“Doğu yönündeki fark” sürgüsünü ilk konuma (-150 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Koordinat bileşeni sırasıyla okunduğunda işaretli fark (m) için tabloda şu değerler görülür: Doğu bileşeni → -150 m, Kuzey bileşeni → 100 m. Hesabın sonucu 303,6901 °.",
        "explain": "Doğu bileşeni sıfır, kuzey bileşeni pozitifse yön tam seçilmiş kuzeye bakar. Hedef 100 m batıda ve 100 m kuzeyde ise ΔE = −100 ve ΔN = 100 olur. Kuzeye göre açı −45°'dir. 360° ekleyince 315° bulunur. Doğu bileşeninin işaretini değiştirirsen 45° elde edersin."
      },
      {
        "title": "Izgaranın kuzeyi",
        "predict": "Doğu yönündeki fark -150 m yerine 0 m olduğunda ızgara kuzeyinden semt açısı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-150 m) oku. Ardından 0 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Izgara kuzeyinden semt açısı ilk ayarda 303,6901 °, 0 m seçildiğinde 0 °. İki durumda da hesap kuralı aynı.",
        "explain": "Doğu ve kuzey bileşenlerini birlikte kullanan açı atan2(ΔE, ΔN) olur. Sonucu dereceye çevir; negatif açı çıktığında 360° ekleyerek 0 ile 360 arasına getir. Bileşenlerin fonksiyondaki sırası, kuzeyden ölçme seçimine bağlıdır."
      },
      {
        "title": "Kuzeydoğu yönü",
        "predict": "“Doğu yönündeki fark” için 150 m seçildiğinde elde edeceğin ızgara kuzeyinden semt açısı hangi varsayıma bağlı kalır?",
        "do": "“Doğu yönündeki fark” sürgüsünde 150 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "150 m ayarında ızgara kuzeyinden semt açısı 56,3099 ° olarak okunur. Başlangıç ayarındaki gösterge 0 ° idi.",
        "explain": "Izgara kuzeyi, gerçek kuzey ve manyetik kuzey farklı referanslar olabilir. Burada kâğıt düzleminde yerel koordinat kullanıyoruz. Ayrıca yön açısı bir uzaklık bilgisi taşımaz; aynı ışın üzerindeki iki hedef aynı açıyı verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Semt açısı ve başlangıç değeri",
      "body": "“Doğu yönündeki fark” için -150 m seçildiğinde ızgara kuzeyinden semt açısı 303,6901 °. Doğu bileşeni sıfır, kuzey bileşeni pozitifse yön tam seçilmiş kuzeye bakar."
    },
    {
      "title": "Izgara kuzeyi ve karşılaştırma",
      "body": "Hedef 100 m batıda ve 100 m kuzeyde ise ΔE = −100 ve ΔN = 100 olur. Kuzeye göre açı −45°'dir. 360° ekleyince 315° bulunur. Doğu bileşeninin işaretini değiştirirsen 45° elde edersin."
    },
    {
      "title": "Yön bileşeni ve yorum sınırı",
      "body": "Izgara kuzeyi, gerçek kuzey ve manyetik kuzey farklı referanslar olabilir. Burada kâğıt düzleminde yerel koordinat kullanıyoruz. Ayrıca yön açısı bir uzaklık bilgisi taşımaz; aynı ışın üzerindeki iki hedef aynı açıyı verir."
    }
  ],
  "worked": {
    "title": "Koordinat Farkından Semt Açısı · hesabı kur",
    "prompt": "Izgaranın kuzeyi. Hedef biraz batıya kayınca kuzeye yakın bir doğrultunun açısı neden birden 360'a yaklaşır?",
    "steps": [
      "Hedef 100 m batıda ve 100 m kuzeyde ise ΔE = −100 ve ΔN = 100 olur.",
      "Kuzeye göre açı −45°'dir.",
      "360° ekleyince 315° bulunur.",
      "Doğu bileşeninin işaretini değiştirirsen 45° elde edersin."
    ],
    "result": "Semt açısı yön bileşenlerinden kuzey referansına göre hesaplanır. Batıya kaymak küçük negatif açıyı 360° çevresine taşıyabilir."
  },
  "misconceptions": [
    {
      "myth": "Kuzeyin hemen batısındaki yön mutlaka küçük pozitif açıyla yazılır.",
      "truth": "Doğu bileşeni sıfır, kuzey bileşeni pozitifse yön tam seçilmiş kuzeye bakar. Saat yönünde batı 270°'dir; oradan kuzeye devam edilirken 360°'ye yaklaşılır."
    },
    {
      "myth": "Izgara kuzeyi her yerde pusula kuzeyiyle aynıdır.",
      "truth": "Izgara kuzeyi, gerçek kuzey ve manyetik kuzey farklı referanslar olabilir. Burada kâğıt düzleminde yerel koordinat kullanıyoruz. Ayrıca yön açısı bir uzaklık bilgisi taşımaz; aynı ışın üzerindeki iki hedef aynı açıyı verir."
    }
  ],
  "glossary": [
    {
      "term": "Semt açısı",
      "definition": "Seçilen kuzey doğrultusundan saat yönünde ölçülen yatay yön açısı."
    },
    {
      "term": "Izgara kuzeyi",
      "definition": "Haritadaki düzlem koordinat ızgarasında artan kuzey koordinatının doğrultusu."
    },
    {
      "term": "Yön bileşeni",
      "definition": "Bir yer değiştirmenin seçili eksen boyunca işaretli izdüşümü."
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
      "İki parkurun semt açıları 359° ve 1° olduğunda sıradan aritmetik ortalama 180° verir. Yönleri önce birim vektörlere çevirip bileşen ortalamalarını almak dairesel veriye uygun bir merkez tanımlar. Referans kuzeyi ortak tutulmalıdır."
    ],
    "topics": [
      "Semt açısı",
      "Izgara kuzeyi",
      "Yön bileşeni"
    ]
  },
  "quiz": [
    {
      "question": "Hedef yalnızca 100 m ızgara kuzeyindeyse semt açısı kaçtır?",
      "options": [
        "0°",
        "90°",
        "180°"
      ],
      "answer": 0,
      "explanation": "Doğu bileşeni sıfır, kuzey bileşeni pozitifse yön tam seçilmiş kuzeye bakar."
    },
    {
      "question": "Hedef kuzeybatı çeyreğindeyse hangi aralık beklenir?",
      "options": [
        "90° ile 180° arası",
        "270° ile 360° arası",
        "0° ile 90° arası"
      ],
      "answer": 1,
      "explanation": "Saat yönünde batı 270°'dir; oradan kuzeye devam edilirken 360°'ye yaklaşılır."
    },
    {
      "question": "İki bileşen de iki katına çıkınca hangi özellik korunur?",
      "options": [
        "Hedefe uzaklık",
        "Doğuya yürünecek mesafe",
        "Yön açısı"
      ],
      "answer": 2,
      "explanation": "Pozitif bir ortak çarpan iki bileşenin oranını ve çeyreği korur."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Semt açısı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Izgara kuzeyi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
