window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["panel-duzleminde-isik-acisi"] = {
  "predict": "Seçtiğin açıda panelin sarı izi ilk genişliğinin ne kadarını koruyacak? Bu oranla panelin aldığı doğrudan ışınımı nasıl bulursun?",
  "transfer": {
    "prompt": "Açı 90° olduğunda bu model neden sıfır verir? Gerçek panel de tümüyle karanlık mı kalır?",
    "answer": "Doğrudan ışınlar panele paraleldir ve izdüşüm sıfır olur. Dağınık ışık veya çevreden yansıyan ışık yine de yüzeye ulaşabilir."
  },
  "slug": "panel-duzleminde-isik-acisi",
  "title": "Panel Düzleminde Işığın Geliş Açısı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kat büyük panel neden iki kat ışık yakalamıyor? Önce 1 m² ve 0° seç. Ardından alanı 2 m² yapıp açıyı 60°’ye çıkar.",
  "hook": "İki kat büyük panel neden iki kat ışık yakalamıyor? Bir kitabı pencerenin önünde tut. Kitabı eğince sayfanın alanı değişmez ama pencereyi daha az kapatır. Güneş panelini ışının geldiği yönden görebilseydin hangi alanı ölçerdin?",
  "bigIdea": "Doğrudan gelen ışık gücü, ışınlara dik birim alana düşen güçle panelin o düzlemdeki izdüşüm alanının çarpımıdır. Açıyı panelin normalinden ölçeriz.",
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
    },
    {
      "heading": "Kitabın kenarından bak",
      "body": "Çizimde panele yandan bakıyorsun. Sayfanın içine doğru derinliği bir metre kabul et. Panelin yatayda kapladığı genişliği bu derinlikle çarptığında ışınların gördüğü alanı bulursun. Yatay genişlik, panel uzunluğunun geliş açısının kosinüsüyle çarpımıdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki metrekarelik bir panel</strong>",
        "İki metrekarelik panelin normali Güneş yönüyle 60° açı yapıyor. Dik ölçülen ışınım 800 W/m². Sabit 100 W/m² yayılı katkı da varsa bütün panele ne kadar ışık gücü gelir?",
        "60°’nin kosinüsü 0,5. Bir metrekareye gelen doğrudan katkı 800 × 0,5 = 400 W/m².",
        "Yayılı katkıyı ekle. Bir metrekare için 400 + 100 = 500 W/m² elde edersin.",
        "İki metrekare için 500 W/m² ile 2 m²’yi çarp. Alan birimleri sadeleşir.",
        "Panelin tamamına 1.000 W ışık gücü ulaşıyor. Bunun 800 W’ı doğrudan, 200 W’ı yayılı bileşenden geliyor."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#isik-demeti\">Paneli ışınların önünde döndür</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Paneli ışınların önünde döndür",
        "id": "deney-isik-demeti",
        "predict": "Eğik duran iki metrekarelik panel hangi açıda ışığı dik alan bir metrekarelik panelle eşitlenir?",
        "do": "Önce 1 m² ve 0° seç. Ardından alanı 2 m² yapıp açıyı 60°’ye çıkar.",
        "observe": "Mavi kenar uzasa bile alttaki altın çizgi ilk genişliğine döner.",
        "explain": "Yalnız paralel gelen doğrudan ışığı izliyoruz. Gökyüzünden dağılarak gelen ışık bu hesapta yer almıyor."
      },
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
    "title": "İki panel tek gölge",
    "prompt": "İki metrekarelik yüzeye 60° açıyla gelen ışınlar kaç watt güç taşır?",
    "steps": [
      "60°’nin kosinüsü 0,5 eder.",
      "İzdüşüm alanı 2 × 0,5 = 1 m² olur.",
      "Dik ışınımı bu alanla çarp. 800 × 1 = 800 W."
    ],
    "result": "Doğrudan ışığa bakan 1 m² panel de bu kadar güç alır. Elektrik üretimini bulmak için ayrıca dönüşüm verimi gerekir."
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
      "question": "Işınlar yüzeye tam dik geliyorsa geliş açısı kaç derecedir?",
      "options": [
        "45°",
        "0°",
        "90°"
      ],
      "answer": 1,
      "explanation": "Yüzeyin normali ile Güneş yönü aynı doğrultudadır."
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
      "question": "Yüzeyi ışınlara paralel tutarsan doğrudan katkı sıfırlanır. Her açıda 100 W/m² yayılı ışık alan yüzeyde toplam ne kalır?",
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
  },
  "reading": {
    "question": "İki kat büyük panel neden iki kat ışık yakalamıyor?",
    "intro": "Bir kitabı pencerenin önünde tut. Kitabı eğince sayfanın alanı değişmez ama pencereyi daha az kapatır. Güneş panelini ışının geldiği yönden görebilseydin hangi alanı ölçerdin?",
    "lens": "Panel dönerken sarı izin iki ucunu takip et. Açı iki katına çıktığında izin uzunluğunun hangi oranda değiştiğini karşılaştır.",
    "practice": "Işınların önündeki alanı bul",
    "takeaway": "Doğrudan gelen ışık gücü, ışınlara dik birim alana düşen güçle panelin o düzlemdeki izdüşüm alanının çarpımıdır. Açıyı panelin normalinden ölçeriz."
  }
};
