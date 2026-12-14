window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["baski-boyutunda-cizgi-olcek"] = {
  "slug": "baski-boyutunda-cizgi-olcek",
  "title": "Baskı Boyutu Değişince Çizgi Ölçek",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Mahalle haritanı büyüt. Yolun kaç santimetre uzadığını ölç. Aynı yolun kaç kilometre olduğunu bulmak için baskıdaki çubuğu sınamayı unutma.",
  "hook": "Bir arkadaşın küçük haritadan yürüyüş yolunu 3,5 km ölçtü. Sen daha rahat görmek için aynı haritayı büyüttün ve 4 km’den fazla buldun. Aynı iki durak arasındaki bu farkın sebebini cetvelle bulabilir misin?",
  "predict": "Baskıyı %18 büyütüyorsun. Ölçek çubuğu da uzarsa yolu kaç kilometre okursun? Çubuk eski boyunda kalırsa ne değişir?",
  "transfer": {
    "prompt": "Bir haritanın fotoğrafını yalnız yatay yönde iki kat esnettin. Alttaki yatay ölçek çubuğuyla kuzeye doğru uzanan dikey bir yolu ölçersen nasıl bir hata yaparsın?",
    "answer": "Yolun görüntüdeki uzunluğu aynı kaldı, ölçek çubuğuysa iki kat uzadı. Örneğin başlangıçta bir çubuk boyu olan yol artık yarım çubuk boyu görünür. Okuduğun mesafe gerçek değerin yarısı olur."
  },
  "bigIdea": "Çizgi ölçek, kâğıttaki iki uzunluğu karşılaştırır. Yol ve ölçek çubuğu aynı oranda büyürse birbirlerine oranları korunur. Kaç kilometre okuduğunu belirleyen bu oran ile çubuğun üzerinde yazan mesafedir.",
  "story": [
    "Elindeki haritada yol önce dört santimetre sağa gidiyor, sonra köşeyi dönüp üç santimetre yukarı uzanıyor. Bir ipi bu iki parça boyunca ser. Başlangıcı, köşeyi ve bitişi ip üzerinde işaretle. İpi doğrultup çizgi ölçeğin yanına koyduğunda yolun uzunluğunu tek seferde görebilirsin.",
    "İlk çizimde köşe, iki kilometrelik ölçek çubuğunun tam ucuna geliyor. Bitiş ise bir tam çubuğun üstüne üç çeyrek çubuk daha ekliyor. Şimdi bu haritayı bir sayfaya sığdırırken çubuğu ayrı bir katmanda tuttuğunu düşün. Kilometre cinsinden okumayı denetlemek için önce köşedeki işareti ara."
  ],
  "core": [
    {
      "heading": "İpin üzerinde kilometre saymak",
      "body": "Çubuk 4 cm uzunluğunda ve üzerinde 2 km yazıyor. Yol boyunca gerdiğin ip 7 cm. Önce yolun kaç çubuk ettiğini bul. 7/4 = 1,75. Bir çubuk 2 km’ye karşılık geldiğinden yürüyüşün uzunluğu 3,5 km olur.",
      "formula": "Yer uzunluğu = (kâğıttaki yol / kâğıttaki çubuk) × çubuğun gösterdiği uzaklık",
      "formulaNote": "İki kâğıt uzunluğunu aynı birimde ölç. İstersen ikisini de ekrandan piksel olarak okuyabilirsin."
    },
    {
      "heading": "Büyütme çarpanı nereye gitti?",
      "body": "Haritayı ve çubuğu her yönde k katına çıkar. Yol 7k, çubuk 4k santimetre olur. k pozitif olduğundan bölümde sadeleşir. Okuduğun 3,5 km’yi koruyan işlem, iki uzunluğa da aynı çarpanı uygulamandır."
    },
    {
      "heading": "Basılı sayı ne zaman eskir?",
      "body": "İlk haritada 1 cm gerçekte 500 m, yani 50.000 cm gösterir. Sayısal ölçek 1/50.000 olur. Haritayı iki kat büyüttüğünde aynı 500 metre artık 2 cm yer tutar. Yeni sayısal ölçek 1/25.000 olmalı. Kâğıtla birlikte büyüyen eski rakamlar bu hesabı kendiliğinden yapamaz."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Burada çubukla harita her baskıda birlikte boyutlanıyor. Ölçülen iki uzunluğu tablodan alıp birbirine böl. Sonucu, animasyonda çubuğu eski boyunda bıraktığın denemeyle karşılaştır.",
    "experiments": [
      {
        "title": "Küçük baskı",
        "predict": "Yarım boy baskıda 7 cm’lik ip ne kadar kısalır? Çubuğun gösterdiği kilometre de yarıya iner mi?",
        "do": "Baskı büyütme çarpanını 0,5 yap. Basılı çubuğun ve güzergâhın uzunluğunu oku.",
        "observe": "Çubuk 2 cm, yol 3,5 cm. Kâğıttaki yol uzunluğu ile yolun kilometre cinsinden değeri tesadüfen aynı sayıya geldi.",
        "explain": "Küçük baskıda her 1 cm gerçekten 1 km gösteriyor. Başka bir baskıda bu sayısal eşitliği bekleme."
      },
      {
        "title": "İki kâğıt uzunluğu",
        "predict": "Bir önceki baskıdaki çubuğun 2,5 katı kadar uzun bir çubuk elde edersen yol kaç santimetre olur?",
        "do": "Çarpanı 0,5’ten 1,25’e getir. Ölçülerdeki artışları ve iki uzunluğun birbirine oranını karşılaştır.",
        "observe": "Yeni çubuk 5 cm, güzergâh 8,75 cm. Her ikisi de önceki baskıdakinin 2,5 katı. Oran yine 1,75.",
        "explain": "Artışlar santimetre cinsinden farklı. Ama 8,75/5 ile 3,5/2 eşit. Her iki baskıda da yolu 3,5 km okuyorsun."
      },
      {
        "title": "Büyük baskı",
        "predict": "Yeni baskıda 1 cm kaç metre gösterecek? İlk haritanın sayısal ölçeği hâlâ kullanılabilir mi?",
        "do": "Çarpanı 2 yap. Çubuğun gösterdiği 2.000 metreyi basılı çubuğun santimetre cinsinden boyuna böl.",
        "observe": "Çubuk 8 cm’ye, yol 14 cm’ye çıktı. 2.000/8 = 250 olduğundan her santimetreye 250 m düşüyor.",
        "explain": "İlk baskıda bir santimetre 500 metreydi. O ilişkiyi yeni baskıya uygulasaydın yolu 7 km okuyup iki katına çıkarırdın."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı köşeyi bul",
      "body": "Beyaz işaret ölçeğin 2 km çizgisinden ayrılırsa büyütme sırasında bir şeyler değişmiş demektir. Bilinen iki nokta, haritadaki ölçeği sınamanın bir yolu olabilir."
    },
    {
      "title": "Aradaki kuş uçuşu",
      "body": "Dört ve üç santimetrelik dik yol parçalarının uçlarını birleştir. Pisagor bağıntısı 5 cm verir. Bu haritada kuş uçuşu 2,5 km iken yürüyüş 3,5 km tutar."
    },
    {
      "title": "Santimetreye gerek kalmadan",
      "body": "Telefon ekranında ölçek çubuğu iki parmak arası kadar yer tutuyorsa aynı açıklığı yol boyunca taşı. Ekranı sabit tutabildiğin sürece kabaca bir çubuk ve dörtte üç çubuk sayarsın."
    }
  ],
  "worked": {
    "title": "Yanlış katmanı yakala",
    "prompt": "Haritanın iki boyutu %18 büyüdü. Ölçek çubuğunu sonradan eski boyuyla ekledin. Yolu kaç metre fazla okursun?",
    "steps": [
      "Kâğıttaki yeni yol uzunluğu 7 × 1,18 = 8,26 cm.",
      "Elindeki çubuk 4 cm. Bu çubukla 8,26/4 × 2 = 4,13 km okursun.",
      "Birlikte büyütülmüş çubuk 4,72 cm olurdu. Bu kez 8,26/4,72 × 2 = 3,5 km.",
      "İki okumanın farkı 0,63 km, yani 630 m."
    ],
    "result": "Çubuğu haritayla birlikte büyüttüğünde 630 metrelik fazlalık kaybolur."
  },
  "misconceptions": [
    {
      "myth": "Haritayı büyütünce yol da aynı oranda uzar.",
      "truth": "Değişen kâğıttaki uzunluktur. Baskı büyüdüğünde bir santimetreye düşen arazi uzunluğu azalır."
    },
    {
      "myth": "Çubuk görünüyorsa ölçü her yönde güvenilirdir.",
      "truth": "Yalnız yatay yönde gerilmiş bir görüntüde yatay çubuk dikey mesafeleri ölçmek için uygun olmaz. İki yöndeki büyütmeyi ayrı denetle."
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
      "Ölçek yatayda ve düşeyde aynıysa yerel çizim bir benzerlik dönüşümüdür. Bütün doğrultulardaki uzunluklar aynı katsayıyla çarpılırken açılar korunur. Çıktıyı alırken iki farklı katsayı kullanırsan bir karenin görüntüsü dikdörtgene dönüşür. Çapraz bir yolu ölçmek için yatay ve düşey bileşenleri kendi katsayılarına bölüp gerçek uzunluğu bu iki bileşenden hesaplayabilirsin."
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
      "explanation": "Çizgi ve harita birlikte yeniden boyutlandırılır. Çubuğun yazılı arazi karşılığı korunur."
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
      "href": "arazi-profilinde-dusey-abarti.html",
      "title": "Arazi Profilinde Düşey Abartı",
      "why": "Yalnız bir ekseni büyüttüğünde bir arazinin görünür eğimi nasıl değişiyor?"
    },
    {
      "href": "mercator-izdusumunde-yerel-alan.html",
      "title": "Mercator İzdüşümünde Yerel Alan",
      "why": "Bir dünya haritasında aynı çubuğun her enlemde neden işe yaramadığını incele."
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
  "revision": "Aralık 2026",
  "moments": {
    "Haritayla birlikte": {
      "at": 500,
      "question": "Köşe işareti hâlâ 2 km çizgisinin üzerinde mi?",
      "description": "Harita %9 büyüdü. İlk parça ve çubuk birlikte 4,36 cm’ye çıktı. Köşe yine çubuğun tam ucunda."
    },
    "Ayrı, eski boyda": {
      "at": 500,
      "question": "Beyaz köşe işareti 2 km çizgisini kaç santimetre geçti?",
      "description": "İlk parça 4,36 cm oldu, eski çubuk 4 cm kaldı. Arada 0,36 cm var. Bu baskıda köşeyi yanlışlıkla 2,18 km’de okursun."
    }
  }
};
