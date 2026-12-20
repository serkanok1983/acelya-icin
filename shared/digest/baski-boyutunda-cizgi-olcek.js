window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["baski-boyutunda-cizgi-olcek"] = {
  "slug": "baski-boyutunda-cizgi-olcek",
  "title": "Baskı Boyutu Değişince Çizgi Ölçek",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Haritayı büyütmek iki durağın arasını açar mı? Baskıyı %50’ye indir. Çubuğu eski boyda bırakıp iki sonucu karşılaştır.",
  "hook": "Haritayı büyütmek iki durağın arasını açar mı? Bir yol haritada altı santimetre. Bir kilometreyi gösteren çubuk iki santimetre. Fotokopide haritayı büyüttün ama çubuğu ayrı bir kâğıttan kesip yapıştırdın. Şimdi kaç kilometre okuyorsun?",
  "predict": "Baskıyı %18 büyütüyorsun. Ölçek çubuğu da uzarsa yolu kaç kilometre okursun? Çubuk eski boyunda kalırsa ne değişir?",
  "transfer": {
    "prompt": "Eski çubukla 4,5 km okuduğun yol %150 boyda basılmış. Gerçek uzunluk ne kadar?",
    "answer": "Yol kâğıtta 1,5 katına çıktı. Ölçek çubuğu sabit kaldığı için okuduğum 4,5’i 1,5’e bölerim. Gerçek yol 3 km’dir."
  },
  "bigIdea": "Harita ve çizgi ölçek aynı oranda büyütülürse uzunlukların oranı korunur. Çubuğu eski boyda bırakırsan baskıdaki değişim, ölçtüğün uzaklığa da yansır.",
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
    },
    {
      "heading": "Çubuk ile yazılı oran",
      "body": "Başlangıçta 2 cm bir kilometreyi, yani 100.000 cm’yi gösteriyorsa ölçek 1/50.000’dir. Yarı boy baskıda 1 cm aynı kilometreye karşılık gelir. Payda artık 100.000’dir. Eski yazılı oran çizgiyle birlikte küçülse bile üzerindeki rakamlar kendiliğinden güncellenmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yanlış katmanı yakala</strong>",
        "Haritanın iki boyutu %18 büyüdü. Ölçek çubuğunu sonradan eski boyuyla ekledin. Yolu kaç metre fazla okursun?",
        "Kâğıttaki yeni yol uzunluğu 7 × 1,18 = 8,26 cm.",
        "Elindeki çubuk 4 cm. Bu çubukla 8,26/4 × 2 = 4,13 km okursun.",
        "Birlikte büyütülmüş çubuk 4,72 cm olurdu. Bu kez 8,26/4,72 × 2 = 3,5 km.",
        "İki okumanın farkı 0,63 km, yani 630 m.",
        "Çubuğu haritayla birlikte büyüttüğünde 630 metrelik fazlalık kaybolur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#olcek-kopyasi\">Bir yolu iki baskıda ölç</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bir yolu iki baskıda ölç",
        "id": "deney-olcek-kopyasi",
        "predict": "Baskıyı yarıya indirip ölçek çubuğunu değiştirmezsen hangi uzunluğu okursun?",
        "do": "Baskıyı %50’ye indir. Çubuğu eski boyda bırakıp iki sonucu karşılaştır.",
        "observe": "Yol iki durumda da 3 cm görünür. Çubuğun boyuna göre 3 veya 1,5 km okursun.",
        "explain": "Yeşil doğru parçası ölçülen yoldur. Mavi çizgi dereyi gösterir. Bu hesap baskının iki yönde eşit oranda değiştiğini varsayar."
      },
      {
        "title": "Küçük baskı",
        "predict": "Yarım boy baskıda 7 cm’lik ip ne kadar kısalır? Çubuğun gösterdiği kilometre de yarıya iner mi?",
        "do": "Baskı büyütme çarpanını 0,5 yap. Basılı çubuğun ve güzergâhın uzunluğunu oku.",
        "observe": "Çubuk 2 cm, yol 3,5 cm. Kâğıttaki yol uzunluğu ile yolun kilometre cinsinden değeri tesadüfen aynı sayıya geldi.",
        "explain": "Küçük baskıda her 1 cm gerçekten 1 km gösteriyor. Başka bir baskıda bu sayısal eşitliği bekleme.",
        "id": "deney-kucuk-baski"
      },
      {
        "title": "İki kâğıt uzunluğu",
        "predict": "Bir önceki baskıdaki çubuğun 2,5 katı kadar uzun bir çubuk elde edersen yol kaç santimetre olur?",
        "do": "Çarpanı 0,5’ten 1,25’e getir. Ölçülerdeki artışları ve iki uzunluğun birbirine oranını karşılaştır.",
        "observe": "Yeni çubuk 5 cm, güzergâh 8,75 cm. Her ikisi de önceki baskıdakinin 2,5 katı. Oran yine 1,75.",
        "explain": "Artışlar santimetre cinsinden farklı. Ama 8,75/5 ile 3,5/2 eşit. Her iki baskıda da yolu 3,5 km okuyorsun.",
        "id": "deney-iki-kagit-uzunlugu"
      },
      {
        "title": "Büyük baskı",
        "predict": "Yeni baskıda 1 cm kaç metre gösterecek? İlk haritanın sayısal ölçeği hâlâ kullanılabilir mi?",
        "do": "Çarpanı 2 yap. Çubuğun gösterdiği 2.000 metreyi basılı çubuğun santimetre cinsinden boyuna böl.",
        "observe": "Çubuk 8 cm’ye, yol 14 cm’ye çıktı. 2.000/8 = 250 olduğundan her santimetreye 250 m düşüyor.",
        "explain": "İlk baskıda bir santimetre 500 metreydi. O ilişkiyi yeni baskıya uygulasaydın yolu 7 km okuyup iki katına çıkarırdın.",
        "id": "deney-buyuk-baski"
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
    "title": "Yarı boyda iki cetvel",
    "prompt": "Yolu ve çubuğu eski uzunluklarının yarısına indirirsen ne okursun?",
    "steps": [
      "Haritadaki 6 cm’lik yol 3 cm’ye iner.",
      "Çubuk 2 cm’den 1 cm’ye iner. Bir çubuk hâlâ 1 km’dir.",
      "3 ÷ 1 = 3 çubuk sayarsın."
    ],
    "result": "Yol yine üç kilometre. Eski çubuğu yapıştırsaydın 3 ÷ 2 = 1,5 kilometre okuyacaktın."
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
      "question": "Baskı boyutu değişince çizgi ölçek hangi koşulda doğru sonuç verir?",
      "options": [
        "Çubuk da haritayla aynı oranda değişirse",
        "Çubuk her zaman 2 cm kalırsa",
        "Kâğıttaki ölçek sayısı hiç değişmezse"
      ],
      "answer": 0,
      "explanation": "Uzunlukların ikisi de aynı çarpanla değiştiğinde oran korunur."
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
  },
  "reading": {
    "question": "Haritayı büyütmek iki durağın arasını açar mı?",
    "intro": "Bir yol haritada altı santimetre. Bir kilometreyi gösteren çubuk iki santimetre. Fotokopide haritayı büyüttün ama çubuğu ayrı bir kâğıttan kesip yapıştırdın. Şimdi kaç kilometre okuyorsun?",
    "lens": "Köşe ile ölçek işaretini karşılaştır. İkisi birlikte büyüdüğünde ve çubuk yerinde kaldığında yolun kaç çubuğa eşit olduğunu bul.",
    "practice": "Haritayı yeniden boyutlandır",
    "takeaway": "Harita ve çizgi ölçek aynı oranda büyütülürse uzunlukların oranı korunur. Çubuğu eski boyda bırakırsan baskıdaki değişim, ölçtüğün uzaklığa da yansır."
  }
};
