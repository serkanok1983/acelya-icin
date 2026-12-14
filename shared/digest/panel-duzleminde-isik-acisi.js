window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["panel-duzleminde-isik-acisi"] = {
  "predict": "Seçtiğin açıda panelin sarı izi ilk genişliğinin ne kadarını koruyacak? Bu oranla panelin aldığı doğrudan ışınımı nasıl bulursun?",
  "transfer": {
    "prompt": "Güneş ışığı bir tavan penceresine dik düşüyor. Işınların yönüyle pencerenin normali arasındaki açıyı 60° yaparsan içeri giren doğrudan ışık nasıl değişir?",
    "answer": "Işınlara karşıdan bakınca pencerenin görünen alanı yarıya iner çünkü 60°’nin kosinüsü 0,5’tir. Camdaki kayıpları yok sayarsan içeri giren doğrudan ışığın gücü de yarıya iner. Gökyüzünden yayılan ışık için aynı oranı kullanamazsın."
  },
  "slug": "panel-duzleminde-isik-acisi",
  "title": "Panel Düzleminde Işığın Geliş Açısı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Paneli ışığa doğru çevir. Sarı gölgenin boyunu ölç ve aynı açıyı birim çemberde aç. 800 W/m² hangi açıda yarıya iner?",
  "hook": "Bir kitabı lambanın altında düz tut. Şimdi kitabı bir kenarından kaldır. Sayfa küçülmedi ama masaya düşen gölge daraldı. Güneş paneli için bu gölgenin genişliği bize ne söyler?",
  "bigIdea": "Bir yüzeyin yakaladığı doğrudan ışık, ışınlara dik bir düzlemde kapladığı alana bağlı. Bir eksen çevresinde dönen panelde bu alanın hangi oranda küçüldüğünü, değişen kenarın izdüşümünden okuyabilirsin.",
  "story": [
    "Panelin yerine boş bir resim çerçevesi koy. Üstünden birbirine paralel ipler sarkıt. Çerçeve yatay durduğunda içinden çok sayıda ip geçer. Çerçeveyi bir kenarı boyunca çevirince bazı ipler dışında kalır. Tam yan döndüğünde açıklığı yukarıdan ince bir çizgi gibi görürsün.",
    "Şimdi ipleri birer güneş ışını gibi düşün. Soldaki çizimde panelin iki ucu arasındaki gerçek uzaklık hep aynı. Uçlardan aşağıya birer çizgi indirdiğinde arada kalan sarı iz ise kısalıyor. Öteki kenar sabit olduğu için bu iz yarıya indiğinde üstten gördüğün alan da yarıya iner.",
    "Sağdaki çember bir hesap aracı. Panelin kenarı yataydan ne kadar döndüyse yüzeye dik beyaz çizgi de düşeyden o kadar döndü. Çemberin yarıçapını aynı açıyla döndürüp ucundan yatay eksene in. Başlangıçtaki bir birimin ne kadarı kaldı? Bu sayıyla ışınımı çarparsan panelin bir metrekaresine ulaşan doğrudan gücü bulursun."
  ],
  "core": [
    {
      "heading": "Sıfırı nereye koyacağız?",
      "body": "Kitabın kapağına dik duran bir kalem hayal et. Geometride bu doğrultuya yüzey normali denir. Kalem ışık kaynağına bakıyorsa geliş açısı sıfırdır. Paneli çevirdiğinde önce kalemin baktığı yönü bul, ardından bu yön ile Güneş’in doğrultusu arasındaki açıyı oku.",
      "formula": "G<sub>doğrudan</sub> = 800 × cos θ  W/m²   (0° ≤ θ ≤ 90°)"
    },
    {
      "heading": "Çemberin yatay izi paneli nasıl ölçer?",
      "body": "Panelin ilk genişliğini bir birim say. 60°’de yeni genişlik 0,5 birim. 30°’de ise yaklaşık 0,866 birim. Açıyı iki katına çıkarmak genişliği ikiye bölmüyor. Aradaki bağı veren kosinüs, dönen birim okun yatay koordinatıdır."
    },
    {
      "heading": "Güneş görünmese de gökyüzü aydınlık",
      "body": "Elinle Güneş’in doğrudan gelen ışığını kesince bir kâğıdı hâlâ okuyabilirsin. Gökyüzünün başka noktalarından da ışık geliyor. İkinci hesapta bu katkıyı her açı için 100 W/m² aldık. Gerçekte gökyüzünün parlaklığı, panelin çevresindeki yapılar ve yerden yansıyan ışık da sonucu etkiler."
    }
  ],
  "lab": {
    "intro": "<a href='#karsilastirma'>Panelin açısını seç</a>. Önce alttaki sarı izi oku. Sonucun yanındaki bağlantı aynı açıyı birim çemberde açar. İki serinin tamamı için <strong>Tüm ayarları grafikte karşılaştır</strong> satırını aç.",
    "experiments": [
      {
        "title": "İlk ışınları say",
        "predict": "Güneş tam karşıdaysa ilk genişliğin ne kadarı ışığı yakalar?",
        "do": "Açıyı 0° yap. Panelin iki ucuyla alttaki sarı çizginin uçlarını karşılaştır.",
        "observe": "Sarı iz bütün genişliği kaplar. Doğrudan katkı 800 W/m², yayılı ışığı da saydığında toplam 900 W/m² olur.",
        "explain": "Normal ışık kaynağına bakarken ışınımı ölçtüğün yüzey ile panel aynı doğrultuda duruyor. Bu yüzden kosinüs çarpanı 1.",
        "id": "deney-tam-karsidan-gelen-isik"
      },
      {
        "title": "İki çizimde tek bir açı",
        "predict": "45°’de sarı çizgi ilk genişliğinin yarısına indi mi?",
        "do": "45°’yi seçip birim çembere geç. Yatay koordinatı oku. Çemberde 60°’yi seçip panele geri dön.",
        "observe": "45°’de doğrudan katkı yaklaşık 565,7 W/m². 60°’de yatay koordinat 0,5’e, ışınım da 400 W/m²’ye indi.",
        "explain": "45°’lik dik üçgende eşit iki dik kenarın her biri hipotenüsün yaklaşık 0,707 katı. Yarı genişlik için daha büyük bir açı gerekiyor.",
        "id": "deney-yuzeyin-izdusumu"
      },
      {
        "title": "Son 100 W/m² nereden geliyor?",
        "predict": "Panel ışınlara paralel durduğunda iki okuma da sıfır olur mu?",
        "do": "Açıyı 90° yap. Sarı izin genişliğiyle iki satırdaki sonuçları karşılaştır.",
        "observe": "Doğrudan ışık okuması sıfır. İkinci okumada 100 W/m² kalıyor.",
        "explain": "İkinci seriye gökyüzünden geldiğini varsaydığımız sabit bir katkı ekledik. Bu değer modelde yaptığımız bir seçim.",
        "id": "deney-siyiran-isin-ve-gokyuzu"
      }
    ]
  },
  "wow": [
    {
      "title": "Tek ışın, iki açı",
      "body": "Yüzeyle 30° yapan ışın, o yüzeye dik çizgiyle 60° yapar. İki kişi aynı panel için farklı açı söylüyorsa önce hangi çizgiyi başlangıç aldıklarını sor."
    },
    {
      "title": "Bir derecenin değeri",
      "body": "0°’den 15°’ye döndüğünde doğrudan katkı yaklaşık 27 W/m² azalır. 75°’den 90°’ye yine 15° dönersin ama bu kez yaklaşık 207 W/m² kaybedersin."
    },
    {
      "title": "Watt ile vattsaat",
      "body": "Bir metrekareye 400 W güç bir saat boyunca sabit gelirse o yüzeye 400 Wh ışık enerjisi ulaşır. Elektrik çıkışını bulmak için ayrıca panelin dönüşüm verimini bilmelisin."
    }
  ],
  "worked": {
    "title": "İki metrekarelik bir panel",
    "prompt": "İki metrekarelik panelin normali Güneş yönüyle 60° açı yapıyor. Dik ölçülen ışınım 800 W/m². Sabit 100 W/m² yayılı katkı da varsa bütün panele ne kadar ışık gücü gelir?",
    "steps": [
      "60°’nin kosinüsü 0,5. Bir metrekareye gelen doğrudan katkı 800 × 0,5 = 400 W/m².",
      "Yayılı katkıyı ekle. Bir metrekare için 400 + 100 = 500 W/m² elde edersin.",
      "İki metrekare için 500 W/m² ile 2 m²’yi çarp. Alan birimleri sadeleşir."
    ],
    "result": "Panelin tamamına 1.000 W ışık gücü ulaşıyor. Bunun 800 W’ı doğrudan, 200 W’ı yayılı bileşenden geliyor."
  },
  "misconceptions": [
    {
      "myth": "Açı yüzeyden ölçülür.",
      "truth": "Bu bağıntıda başlangıç doğrultusu yüzeye dik normaldir."
    },
    {
      "myth": "Doksan derecede panel kesinlikle hiç ışık almaz.",
      "truth": "Doğrudan katkı sıfıra inerken yayılı ve yansıyan ışık bulunabilir."
    }
  ],
  "glossary": [
    {
      "term": "Yüzey normali",
      "definition": "Yüzeye dik doğrultudaki hayali çizgi."
    },
    {
      "term": "Geliş açısı",
      "definition": "Işın doğrultusunun yüzey normaliyle yaptığı açı."
    },
    {
      "term": "Doğrudan ışınım",
      "definition": "Güneş doğrultusundan saçılmadan gelen ışınım bileşeni."
    },
    {
      "term": "Yayılı ışınım",
      "definition": "Gökyüzünün farklı yönlerinden gelen saçılmış ışınım."
    },
    {
      "term": "İzdüşüm",
      "definition": "Bir yüzeyin başka bir doğrultuya dik görünür alanı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Açısı değişebilen bir yüzeyin önünden bulut geçtiğinde hangi iki ölçümü aynı anda almak isterdin? Birinde doğrudan ışığı ölçen, ötekinde gökyüzünün farklı yönlerinden gelen ışığı da toplayan iki algılayıcının verileriyle sabit 100 W/m² varsayımını nasıl sınardın?"
    ],
    "topics": [
      "Yüzey normali",
      "Doğrudan ışınım",
      "İzdüşüm"
    ]
  },
  "quiz": [
    {
      "question": "Işın yüzeyle 30° yapıyor. Hesapta hangi geliş açısını kullanırsın?",
      "options": [
        "30°",
        "60°",
        "90°"
      ],
      "answer": 1,
      "explanation": "Yüzeye dik normal ile ışının doğrultusu arasında 90° − 30° = 60° var."
    },
    {
      "question": "800 W/m² doğrudan ışınımın yarısı hangi açıda panele düşer?",
      "options": [
        "30°",
        "45°",
        "60°"
      ],
      "answer": 2,
      "explanation": "60°’nin kosinüsü 0,5. Çarpım 400 W/m² verir."
    },
    {
      "question": "Doğrudan katkı sıfıra indiğinde örnekteki ikinci okumada ne kalır?",
      "options": [
        "100 W/m²",
        "400 W/m²",
        "800 W/m²"
      ],
      "answer": 0,
      "explanation": "Bu örnekte ikinci okumaya her açıda 100 W/m² yayılı katkı ekleniyor."
    }
  ],
  "next": [
    {
      "href": "birim-cember.html",
      "title": "Birim Çember",
      "why": "Çemberde 30° ve 60°’yi seç. Yatay koordinatı 800 ile çarpıp paneldeki okumayla karşılaştır."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın yüzey normali kavramıyla ilişkilendir."
    },
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın yüzey normali kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Sandia PVPMC · Panel düzlemindeki ışınım",
      "url": "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/",
      "note": "Doğrudan, yayılı ve yerden yansıyan ışınım bileşenlerini ayırır."
    },
    {
      "title": "Sandia PVPMC · PVWatts güç modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
      "note": "Işınım, hücre sıcaklığı ve doğru akım gücü arasındaki basitleştirilmiş ilişkiyi açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "60°": {
      "at": 500,
      "question": "60°’ye giderken yolun yarısında açı kaç derece? Genişliğin de yarısı mı kaldı?",
      "description": "Panel şu anda 30°’de. Sarı çizgi başlangıç genişliğinin yaklaşık %86,6’sını koruyor."
    },
    "30°": {
      "at": 500,
      "question": "15° döndüğünde kenardan kaçan ışınlara bak. İlk genişliğin onda birinden fazlasını kaybettin mi?",
      "description": "Panelin normali 15° döndü. Sarı iz başlangıç genişliğinin yaklaşık %96,6’sı kadar."
    }
  }
};
