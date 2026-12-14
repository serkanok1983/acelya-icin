window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["koordinat-farkindan-semt-acisi"] = {
  "predict": "Hedefe varmak için önce 100 metre kuzeye, sonra seçtiğin yana 100 metre git. İbre kuzeyden başlayıp yalnız saat yönünde dönerse kaç derece ilerler?",
  "transfer": {
    "prompt": "Bir yürüyüş rotası ızgarada 300 metre doğuya, 300 metre güneye ilerliyor. Başlangıçtan bitişe çizilen doğrunun semt açısı kaç derecedir? Geriye bakınca kaç derece okursun?",
    "answer": "Eşit doğu ve güney bileşenleri doğrultuyu güneydoğuya taşır. Kuzeyden saat yönünde 90° dönerek doğuya, 45° daha dönerek hedefe ulaşırsın. Ters doğrultu 180° ötede, yani 315°’dedir."
  },
  "slug": "koordinat-farkindan-semt-acisi",
  "title": "Koordinat Farkından Semt Açısı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hedefi haritanın doğusundan batısına taşı. Kuzeye aynı uzaklıkta görünen iki yönün pusulada nasıl 45° ve 315° okunduğunu keşfet.",
  "hook": "Bir arkadaşın ‘Kuzeyden 45° dön’ diye tarif verdi. Sen sağa döndün, o sola. İkiniz de kuzey çizgisiyle aynı dar açıyı yapıyorsunuz ama iki ayrı hedefe bakıyorsunuz. Bu tarifte hangi bilgi eksik?",
  "bigIdea": "Bir doğrultuyu tek bir açıyla anlatmak için hem başlangıç yönünü hem dönüş yönünü seç. Burada sıfır harita ızgarasının kuzeyidir. Semt açısını oradan başlayarak saat yönünde, bir tam turu tamamlamadan okursun.",
  "story": [
    "Kareli bir kâğıda bir buluşma yeri işaretle. Her karenin bir kenarı 50 metre olsun. Buluşma yerinden iki kare yukarı, iki kare sağa gidip ilk hedefi çiz. İkinci hedefi aynı yükseklikte, bu kez başlangıcın iki kare solunda işaretle. İkisine de kuş uçuşu aynı uzaklıktasın.",
    "Başlangıçtan hedeflere iki ip uzattığını düşün. Kâğıdı kuzey çizgisinden katladığında ipler çakışır. Fakat açtığında saat yönünde dönen ibre bunlardan birine daha ilk çeyrek turda, diğerine neredeyse bütün turu bitirdiğinde değer. Açıyı yazarken bu iki yönü ayıran şey seçtiğin dönüş kuralıdır."
  ],
  "core": [
    {
      "heading": "Hangi kuzeyden dönüyorsun?",
      "body": "Bu deneyde haritanın düşey ızgara çizgileri kuzeyi gösterir. Pusula resmi dönüşü saymaya yarar. Haritada seçtiğin kuzey, arazide manyetik iğnenin gösterdiği yönle her konumda çakışmayabilir. Önce kullandığın referansı belirt."
    },
    {
      "heading": "Koordinatları bileşenlere ayır",
      "body": "Hedefin doğu koordinatından başlangıcın doğu koordinatını çıkar. Batıya giden adımlar eksi işaretlidir. Aynısını kuzey için yap. İki farkı birleştirince hedefe uzanan okun yatay ve düşey bileşenlerini bulursun.",
      "formula": "ΔE = E₂ − E₁,   ΔN = N₂ − N₁",
      "formulaNote": "Burada E doğu, N kuzey koordinatıdır. İki fark da sıfırsa iki nokta çakışır. Bir yön belirleyemezsin."
    },
    {
      "heading": "Küçük açıyı tam turda yerine koy",
      "body": "Bu deneyde ΔN hep pozitif. Kuzeyle yaptığın dar açıyı bulmak için yatay farkın büyüklüğünü kuzey farkına böl ve arktanjantını al. Hedef doğudaysa bu açıyı doğrudan oku. Batıdaysa tam turdan çıkar. Böylece −100 m doğu ve 100 m kuzey farkı için 360° − 45° = 315° bulursun."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Kuzey bileşeni hep 100 metrede kalıyor. Sürgüde eksi değer hedefi batıya, artı değer doğuya taşıyor. Aynı büyüklükte zıt işaretli iki değer seç ve yönleri karşılaştır.",
    "experiments": [
      {
        "title": "Kuzeybatı yönü",
        "predict": "Hedef kuzeye 100, batıya 150 metre ötede. Semt açısı 315°’den büyük mü küçük mü?",
        "do": "Doğu yönündeki farkı −150 m yap. Hedefin kuzeye mi, batıya mı daha yakın bir doğrultuda olduğuna bak.",
        "observe": "Batıya gidiş kuzeye gidişten fazla. Yön 270° ile 315° arasında. Göstergede yaklaşık 303,69° okuyorsun.",
        "explain": "Kuzey çizgisiyle yapılan açı arctan(150/100) ≈ 56,31°. Saat yönünde bu hedefe ulaşmak için 360° − 56,31° dönersin."
      },
      {
        "title": "Izgaranın kuzeyi",
        "predict": "Hedef kuzey çizgisine gelince tam bir tur atman gerekir mi?",
        "do": "Sürgüyü −50 m’ye ve ardından 0 m’ye getir. Yatay bileşenin sıfırlandığı ana bak.",
        "observe": "İlk açı yaklaşık 333,43°. Hedef tam kuzeydeyken 0° okunuyor. Kuzeyi gösteren ışın hedefin üzerinden geçiyor.",
        "explain": "360° ile 0° aynı doğrultuyu gösterir. Her yöne tek bir sayı vermek için aralığın başındaki 0°’yi kullanıyoruz."
      },
      {
        "title": "Kuzeydoğu yönü",
        "predict": "Hedefi kuzey çizgisinde yansıttığında ilk ve son semt açılarının toplamı ne olur?",
        "do": "Doğu farkını +150 m’ye getir. İlk deneyde kaydettiğin 303,69° ile yeni açıyı topla.",
        "observe": "Doğu bileşeni artı olunca açı 56,31°’ye indi. İki değer birlikte bir tam tur ediyor.",
        "explain": "Bir hedefe giderken geçtiğin uzun yay ile öteki hedefin kısa yayı, kuzeye göre ayna simetrisi nedeniyle birbirini 360°’ye tamamlar."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir derecelik komşu",
      "body": "359° ile 0° sayıları cetvelde uzak, pusulada yan yanadır. İki yön arasındaki küçük açıyı ararken sayıları çıkardıktan sonra tam turun kalanına da bak."
    },
    {
      "title": "İki kat uzağa",
      "body": "100 m doğu ve 100 m kuzey yerine 200 m doğu ve 200 m kuzey ölç. Hedefin uzaklığı ikiye katlanır. İbre yine 45°’de aynı doğrultuyu bulur."
    },
    {
      "title": "Dönüş yolunun açısı",
      "body": "Kuzeybatıya 315° doğrultusunda yürüdün. Geriye bakmak için yarım tur ekle. 495°’den bir tam tur çıkarınca 135° bulursun. Artık güneydoğuya bakıyorsun."
    }
  ],
  "worked": {
    "title": "İki noktadan bir yön bul",
    "prompt": "Başlangıcın doğu ve kuzey koordinatları 350 m ve 120 m, hedefinkiler 300 m ve 220 m. Hedef hangi yönde? İki noktanın kuş uçuşu uzaklığı kaç metre?",
    "steps": [
      "Doğu farkı 300 − 350 = −50 m. Kuzey farkı 220 − 120 = 100 m.",
      "Yatay fark eksi olduğu için hedef kuzeybatıda. Kuzeyden sola olan açı arctan(50/100) ≈ 26,57°.",
      "Semt açısı 360° − 26,57° = 333,43°. Uzaklık √(50² + 100²) ≈ 111,80 m."
    ],
    "result": "Yaklaşık 333,43° yönünde 111,80 m uzanan bir ok hedefe ulaşır."
  },
  "misconceptions": [
    {
      "myth": "Bir nokta batıdaysa semt açısını eksi yazmalıyım.",
      "truth": "Batıyı yatay farkın eksi işareti anlatır. Semt açısını saat yönünde pozitif sayarsın. Tam batı 270°’dir."
    },
    {
      "myth": "Bir semt açısı hedefin yerini tek başına belirler.",
      "truth": "Aynı ışın üzerindeki bütün noktalar aynı açıyla tarif edilir. Hangi noktanın arandığını belirtmek için uzaklık da gerekir."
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
      "Bir yazılımda atan2(y, x) işlevi açıyı pozitif x ekseninden saat yönünün tersine ölçüyorsa semt açısı hesabında girişleri atan2(ΔE, ΔN) sırasıyla ver. Böylece başlangıç ekseni kuzey, artış yönü doğu olur. Radyan cinsinden çıkan sonucu dereceye çevir. Negatifse 360° ekle. Aynı konumdaki iki nokta için sayısal sonuç çıksa bile fiziksel bir yön tanımlanamaz."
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
      "explanation": "Saat yönünde batı 270°’dir. Oradan kuzeye devam edilirken 360°’ye yaklaşılır."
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
      "href": "kapali-guzergahta-kapanmazlik.html",
      "title": "Kapalı Güzergâhta Kapanmazlık",
      "why": "Kapanmayan bir güzergâhın son noktasının hangi yönde kaldığını bileşenlerinden bul."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "İki okun toplamında yön ve uzaklığın ayrı ayrı nasıl değiştiğine bak."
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
    "Doğuya taşı": {
      "at": 500,
      "question": "İbre ilk uzun çizgiye geldi mi? Daha kaç derece dönmesi gerekiyor?",
      "description": "İbre 22,5°’de. Hedef ilk uzun çizgide, yani 45°’de. Kalan dönüş de 22,5°."
    },
    "Batıya taşı": {
      "at": 500,
      "question": "İbre şu anda hangi iki ana yön arasında? Hedef de aynı bölgede mi?",
      "description": "İbre 157,5°’de, doğu ile güney arasında. Hedef kuzeybatıda. Oraya ulaşmak için henüz 157,5° daha dönmen gerekiyor."
    }
  }
};
