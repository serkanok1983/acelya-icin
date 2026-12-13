window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-yontem-arasinda-uyum"] = {
  "slug": "iki-yontem-arasinda-uyum",
  "predict": "İki yöntemin ortalama farkı kaç olacak, her nesnede aynı farkı görecek misin?",
  "transfer": {
    "prompt": "İki kronometrenin aynı dört yarışta verdiği sürelerin farkları sırayla +3, −3, +3 ve −3 saniye. Bir saniyelik hassasiyet arıyorsan ortalama farka güvenir misin?",
    "answer": "Artı ve eksi farklar birbirini götürür, ortalama sıfır çıkar. Oysa tek bir yarışta bile iki ölçüm arasındaki fark bir saniyenin altına düşmez. Burada her farkın büyüklüğünü de incelemelisin."
  },
  "title": "İki Ölçüm Yönteminde Uyum",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "İki cetvel nesneleri aynı sıraya koyuyorsa ölçümleri birbirinin yerine kullanılabilir mi? Önce her parçadaki farkın yönüne bak.",
  "hook": "İki cetvel nesneleri aynı sıraya koyuyorsa ölçümleri birbirinin yerine kullanılabilir mi? Önce her parçadaki farkın yönüne bak.",
  "bigIdea": "Ortalama yöntem farkı sıfıra yakınken tek tek nesnelerde büyük farklar bulunabilir; uyum için farkların yayılımı da gerekir.",
  "story": [
    "Aynı beş parçanın iki aletle okunduğu bir karşılaştırmada başlangıçtaki B − A farkları −2, −1, 0, 1 ve 2 milimetredir. B aletinin bütün okumalarına aynı kaymayı ekle. Parçaları yeniden sıralamadan her ölçümü kendi eşiyle karşılaştır.",
    "Bir yöntemi diğerinin yerine kullanmak için ne kadarlık farkın kabul edilebilir olduğunu uygulama belirler. Farkların parça büyüklüğüyle ilişkisini denetlemek de gerekir. Bu beş çift yalnız sabit kayma örneğidir, genel bir uyum garantisi vermez."
  ],
  "core": [
    {
      "heading": "Yöntem farkı",
      "body": "Farkların ortalaması sabit yöntem sapmasını özetler. Hepsine aynı k eklenince ortalama k kadar artar, farkların etrafındaki yayılım aynı kalır. Yalnız ortalama farkına bakmak pozitif ve negatif bireysel hataların birbirini götürdüğünü gizleyebilir."
    },
    {
      "heading": "Sabit kayma",
      "body": "Kayma 2 mm iken eşli farklar 0, 1, 2, 3 ve 4 mm olur. Ortalama 2 mm, açıklık 4 mm'dir. Bütün kayıtlarda aynı fark yoktur. Ortalama tüm gözlemlere eklenen aynı sabitle bire bir değişir."
    },
    {
      "heading": "Uyum",
      "body": "En büyük ve en küçük fark birlikte kaydığı için aralarındaki mesafe korunur. Artı ve eksi farklar birbirini götürebilir. Toplam sıfır tek tek farkları belirlemez. Bir yöntemi diğerinin yerine kullanmak için ne kadarlık farkın kabul edilebilir olduğunu uygulama belirler."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. İki cetvel nesneleri aynı sıraya koyuyorsa ölçümleri birbirinin yerine kullanılabilir mi? Önce her parçadaki farkın yönüne bak.",
    "experiments": [
      {
        "title": "Negatif kayma",
        "predict": "“İkinci yönteme eklenen kayma” için -3 mm seçildiğinde ortalama yöntem farkı için hangi değeri beklersin?",
        "do": "“İkinci yönteme eklenen kayma” sürgüsünü ilk konuma (-3 mm) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Parça sırası sırasıyla okunduğunda b eksi a (mm) için tabloda şu değerler görülür: 1 → -5 mm, 2 → -4 mm, 3 → -3 mm, 4 → -2 mm, 5 → -1 mm. Hesabın sonucu -3 mm.",
        "explain": "Ortalama tüm gözlemlere eklenen aynı sabitle bire bir değişir. Kayma 2 mm iken eşli farklar 0, 1, 2, 3 ve 4 mm olur. Ortalama 2 mm, açıklık 4 mm'dir. Bütün kayıtlarda aynı fark yoktur."
      },
      {
        "title": "Merkezde dengelenme",
        "predict": "İkinci yönteme eklenen kayma -3 mm yerine 0 mm olduğunda ortalama yöntem farkı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-3 mm) oku. Ardından 0 mm seçerek aynı göstergeyi karşılaştır.",
        "observe": "Ortalama yöntem farkı ilk ayarda -3 mm, 0 mm seçildiğinde 0 mm. İki durumda da hesap kuralı aynı.",
        "explain": "Farkların ortalaması sabit yöntem sapmasını özetler. Hepsine aynı k eklenince ortalama k kadar artar, farkların etrafındaki yayılım aynı kalır. Yalnız ortalama farkına bakmak pozitif ve negatif bireysel hataların birbirini götürdüğünü gizleyebilir."
      },
      {
        "title": "Sabit yöntem yanlılığı",
        "predict": "“İkinci yönteme eklenen kayma” için 3 mm seçildiğinde elde edeceğin ortalama yöntem farkı hangi varsayıma bağlı kalır?",
        "do": "“İkinci yönteme eklenen kayma” sürgüsünde 3 mm seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "3 mm ayarında ortalama yöntem farkı 3 mm olarak okunur. Başlangıç ayarındaki gösterge 0 mm idi.",
        "explain": "Bir yöntemi diğerinin yerine kullanmak için ne kadarlık farkın kabul edilebilir olduğunu uygulama belirler. Farkların parça büyüklüğüyle ilişkisini denetlemek de gerekir. Bu beş çift yalnız sabit kayma örneğidir, genel bir uyum garantisi vermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Yöntem farkı ve başlangıç değeri",
      "body": "“İkinci yönteme eklenen kayma” için -3 mm seçildiğinde ortalama yöntem farkı -3 mm. Ortalama tüm gözlemlere eklenen aynı sabitle bire bir değişir."
    },
    {
      "title": "Sabit kayma ve karşılaştırma",
      "body": "Kayma 2 mm iken eşli farklar 0, 1, 2, 3 ve 4 mm olur. Ortalama 2 mm, açıklık 4 mm'dir. Bütün kayıtlarda aynı fark yoktur."
    },
    {
      "title": "Uyum ve yorum sınırı",
      "body": "Bir yöntemi diğerinin yerine kullanmak için ne kadarlık farkın kabul edilebilir olduğunu uygulama belirler. Farkların parça büyüklüğüyle ilişkisini denetlemek de gerekir. Bu beş çift yalnız sabit kayma örneğidir, genel bir uyum garantisi vermez."
    }
  ],
  "worked": {
    "title": "İki Ölçüm Yönteminde Uyum · hesabı kur",
    "prompt": "Merkezde dengelenme. İki cetvel nesneleri aynı sıraya koyuyorsa ölçümleri birbirinin yerine kullanılabilir mi? Önce her parçadaki farkın yönüne bak.",
    "steps": [
      "Kayma 2 mm iken eşli farklar 0, 1, 2, 3 ve 4 mm olur.",
      "Ortalama 2 mm, açıklık 4 mm'dir.",
      "Bütün kayıtlarda aynı fark yoktur."
    ],
    "result": "Ortalama yöntem farkı sıfıra yakınken tek tek nesnelerde büyük farklar bulunabilir; uyum için farkların yayılımı da gerekir."
  },
  "misconceptions": [
    {
      "myth": "Yüksek korelasyon iki aleti birbirinin yerine kullanmak için yeterlidir.",
      "truth": "Ortalama tüm gözlemlere eklenen aynı sabitle bire bir değişir. En büyük ve en küçük fark birlikte kaydığı için aralarındaki mesafe korunur."
    },
    {
      "myth": "Ortalama fark sıfırsa tek bir ölçümde bile fark yoktur.",
      "truth": "Bir yöntemi diğerinin yerine kullanmak için ne kadarlık farkın kabul edilebilir olduğunu uygulama belirler. Farkların parça büyüklüğüyle ilişkisini denetlemek de gerekir. Bu beş çift yalnız sabit kayma örneğidir, genel bir uyum garantisi vermez."
    }
  ],
  "glossary": [
    {
      "term": "Yöntem farkı",
      "definition": "Aynı parçada iki yöntemle elde edilen değerlerin yönlü farkı."
    },
    {
      "term": "Sabit kayma",
      "definition": "Her ölçüme aynı miktarda eklenen veya çıkarılan fark."
    },
    {
      "term": "Uyum",
      "definition": "İki ölçüm yönteminin gereken tolerans içinde benzer değerler vermesi."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Her çift için iki okumanın ortalamasını yatay, farkını düşey eksene yerleştir. Büyük parçalar için farkların genişleyip genişlemediği bu çizimde görülebilir. Değiştirilebilirlik kararı vermeden önce kabul edilebilir hatanın uygulamadaki sınırını belirle."
    ],
    "topics": [
      "Yöntem farkı",
      "Sabit kayma",
      "Uyum"
    ]
  },
  "quiz": [
    {
      "question": "Kayma bir milimetre artarsa ortalama fark ne yapar?",
      "options": [
        "Yarıya iner",
        "Bir milimetre artar",
        "Aynı kalır"
      ],
      "answer": 1,
      "explanation": "Ortalama tüm gözlemlere eklenen aynı sabitle bire bir değişir."
    },
    {
      "question": "Bütün farklara aynı sabit eklenince hangisi korunur?",
      "options": [
        "Farkların ortalaması",
        "Farkların işaretleri",
        "Farkların açıklığı"
      ],
      "answer": 2,
      "explanation": "En büyük ve en küçük fark birlikte kaydığı için aralarındaki mesafe korunur."
    },
    {
      "question": "Sıfır ortalama fark neyi garanti eder?",
      "options": [
        "İşaretli farkların toplamının sıfır olmasını",
        "Her iki ölçümün eşitliğini",
        "Bütün parçaların aynı boyda olmasını"
      ],
      "answer": 0,
      "explanation": "Artı ve eksi farklar birbirini götürebilir. Toplam sıfır tek tek farkları belirlemez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Yöntem farkı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Sabit kayma yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Paired observations",
      "note": "Eşleştirilmiş gözlemler arasındaki farkların nasıl incelendiğini açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
