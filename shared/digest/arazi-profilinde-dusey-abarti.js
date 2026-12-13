window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["arazi-profilinde-dusey-abarti"] = {
  "slug": "arazi-profilinde-dusey-abarti",
  "title": "Arazi Profilinde Düşey Abartı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı tepe iki kitapta farklı diklikte çizilmişse hangi eksenin ölçeğini kontrol edersin?",
  "hook": "Aynı tepe iki kitapta farklı diklikte çizilmişse hangi eksenin ölçeğini kontrol edersin?",
  "predict": "İlk yamaç çizimde kaç derece görünecek, gerçek eğimi de değişecek mi?",
  "transfer": {
    "prompt": "Bir bisiklet rotası yatayda 500 metre ilerlerken 25 metre yükseliyor. Profil çiziminde düşey ölçüler yataya göre dört kat büyütülmüş. Çizimden okuduğun eğim kaç olur?",
    "answer": "Gerçek eğim 25/500 = 0,05, yani yüzde 5’tir. Çizimde aynı yatay uzaklığa karşılık dört kat yükselme gördüğün için eğimi yüzde 20 okursun. Rotanın gerçek eğimini bulmak için bu oranı dörde bölmelisin."
  },
  "bigIdea": "Düşey abartı doğrudan açıya değil yükselme/gidiş oranına uygulanır. Çizimdeki açı gerçek arazinin açısını aşabilir.",
  "story": [
    "Yatayda 100 m ilerlerken 10 m yükselen bir yamaç var. Arazi sabit kalıyor. Bir kitaptaki kesitte yükseklik ekseni, uzaklık eksenine göre daha büyük çiziliyor. Seçtiğin çarpan düşey bir metrenin çizimde yatay bir metreye göre ne kadar uzun görüneceğini belirliyor.",
    "Düşey abartı alçak kabartıları okumayı kolaylaştırır. Çizimden açı ölçerek arazinin gerçek eğimini çıkarmak için iki eksenin de ölçeği gerekir. Açıyı doğrudan abartı çarpanına bölmek büyük açılarda hatalı sonuç verir."
  ],
  "core": [
    {
      "heading": "Düşey abartı",
      "body": "Önce gerçek oranı 10/100 = 0,1 olarak yaz. Düşey ölçek x kat büyütüldüğünde çizimdeki yükselme/gidiş oranı 0,1x olur. Görsel açı arctan(0,1x) ile bulunur. Artan şey gerçek yükselme veya yürüyüş mesafesi değildir."
    },
    {
      "heading": "Görünen eğim",
      "body": "Çarpan 5 iken çizimdeki oran 0,5 olur; bu oran yaklaşık 26,57°'ye karşılık gelir. Gerçek açı arctan(0,1) ≈ 5,71°'dir. Gerçek eğimi geri bulmak için tan(26,57°) değerini 5'e böl, sonra arktanjant al. Gerçek 0,1 oranı çizimde 1'e çıkar ve arktanjantı 45 derecedir."
    },
    {
      "heading": "Gerçek eğim",
      "body": "Bir katsayısı bir birim yüksekliği ve bir birim yatay uzaklığı aynı çizim uzunluğuna dönüştürür. Ölçek çarpanı açıya değil yükselme/gidiş oranına uygulanır. Düşey abartı alçak kabartıları okumayı kolaylaştırır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Aynı tepe iki kitapta farklı diklikte çizilmişse hangi eksenin ölçeğini kontrol edersin?",
    "experiments": [
      {
        "title": "Ölçekler eşit",
        "predict": "“Düşey abartı çarpanı” için 1 kat seçildiğinde çizimde görünen eğim açısı için hangi değeri beklersin?",
        "do": "“Düşey abartı çarpanı” sürgüsünü ilk konuma (1 kat) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Profil sırasıyla okunduğunda yüzde eğim (%) için tabloda şu değerler görülür: Gerçek eğim → 10 %, Çizimdeki eğim → 10 %. Hesabın sonucu 5,7106 °.",
        "explain": "Gerçek 0,1 oranı çizimde 1'e çıkar ve arktanjantı 45 derecedir. Çarpan 5 iken çizimdeki oran 0,5 olur; bu oran yaklaşık 26,57°'ye karşılık gelir. Gerçek açı arctan(0,1) ≈ 5,71°'dir. Gerçek eğimi geri bulmak için tan(26,57°) değerini 5'e böl, sonra arktanjant al."
      },
      {
        "title": "Kabartıyı büyüt",
        "predict": "Düşey abartı çarpanı 1 kat yerine 4 kat olduğunda çizimde görünen eğim açısı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1 kat) oku. Ardından 4 kat seçerek aynı göstergeyi karşılaştır.",
        "observe": "Çizimde görünen eğim açısı ilk ayarda 5,7106 °, 4 kat seçildiğinde 21,8014 °. İki durumda da hesap kuralı aynı.",
        "explain": "Önce gerçek oranı 10/100 = 0,1 olarak yaz. Düşey ölçek x kat büyütüldüğünde çizimdeki yükselme/gidiş oranı 0,1x olur. Görsel açı arctan(0,1x) ile bulunur. Artan şey gerçek yükselme veya yürüyüş mesafesi değildir."
      },
      {
        "title": "Görünen 45 derece",
        "predict": "“Düşey abartı çarpanı” için 10 kat seçildiğinde elde edeceğin çizimde görünen eğim açısı hangi varsayıma bağlı kalır?",
        "do": "“Düşey abartı çarpanı” sürgüsünde 10 kat seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 kat ayarında çizimde görünen eğim açısı 45 ° olarak okunur. Başlangıç ayarındaki gösterge 21,8014 ° idi.",
        "explain": "Düşey abartı alçak kabartıları okumayı kolaylaştırır. Çizimden açı ölçerek arazinin gerçek eğimini çıkarmak için iki eksenin de ölçeği gerekir. Açıyı doğrudan abartı çarpanına bölmek büyük açılarda hatalı sonuç verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Düşey abartı ve başlangıç değeri",
      "body": "“Düşey abartı çarpanı” için 1 kat seçildiğinde çizimde görünen eğim açısı 5,7106 °. Gerçek 0,1 oranı çizimde 1'e çıkar ve arktanjantı 45 derecedir."
    },
    {
      "title": "Görünen eğim ve karşılaştırma",
      "body": "Çarpan 5 iken çizimdeki oran 0,5 olur; bu oran yaklaşık 26,57°'ye karşılık gelir. Gerçek açı arctan(0,1) ≈ 5,71°'dir. Gerçek eğimi geri bulmak için tan(26,57°) değerini 5'e böl, sonra arktanjant al."
    },
    {
      "title": "Gerçek eğim ve yorum sınırı",
      "body": "Düşey abartı alçak kabartıları okumayı kolaylaştırır. Çizimden açı ölçerek arazinin gerçek eğimini çıkarmak için iki eksenin de ölçeği gerekir. Açıyı doğrudan abartı çarpanına bölmek büyük açılarda hatalı sonuç verir."
    }
  ],
  "worked": {
    "title": "Arazi Profilinde Düşey Abartı · hesabı kur",
    "prompt": "Kabartıyı büyüt. Aynı tepe iki kitapta farklı diklikte çizilmişse hangi eksenin ölçeğini kontrol edersin?",
    "steps": [
      "Çarpan 5 iken çizimdeki oran 0,5 olur; bu oran yaklaşık 26,57°'ye karşılık gelir.",
      "Gerçek açı arctan(0,1) ≈ 5,71°'dir.",
      "Gerçek eğimi geri bulmak için tan(26,57°) değerini 5'e böl, sonra arktanjant al."
    ],
    "result": "Düşey abartı doğrudan açıya değil yükselme/gidiş oranına uygulanır. Çizimdeki açı gerçek arazinin açısını aşabilir."
  },
  "misconceptions": [
    {
      "myth": "Düşey ölçeği beş kat büyütmek çizilen açıyı da tam beşle çarpar.",
      "truth": "Gerçek 0,1 oranı çizimde 1'e çıkar ve arktanjantı 45 derecedir. Bir katsayısı bir birim yüksekliği ve bir birim yatay uzaklığı aynı çizim uzunluğuna dönüştürür."
    },
    {
      "myth": "Kesitte daha dik görünen yamaç mutlaka arazide daha diktir.",
      "truth": "Düşey abartı alçak kabartıları okumayı kolaylaştırır. Çizimden açı ölçerek arazinin gerçek eğimini çıkarmak için iki eksenin de ölçeği gerekir. Açıyı doğrudan abartı çarpanına bölmek büyük açılarda hatalı sonuç verir."
    }
  ],
  "glossary": [
    {
      "term": "Düşey abartı",
      "definition": "Çizimde düşey uzunluk ölçeğinin yatay uzunluk ölçeğine oranı."
    },
    {
      "term": "Görünen eğim",
      "definition": "Kesitte çizilmiş yükselmenin aynı çizimdeki yatay gidişe oranı."
    },
    {
      "term": "Gerçek eğim",
      "definition": "Arazide ölçülen yükselmenin gerçekteki yatay gidişe oranı."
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
      "İki kesitin yatay ve düşey ölçeklerini aynı yapıp eğimleri tekrar karşılaştır. Görsel etkiyi standartlaştırmak jeolojik yorumdan önce gelir. Bir kesitte düşey abartı etiketi eksikse profilden ölçülen açıyı gerçek yamaç açısı olarak kullanmak belirsizdir."
    ],
    "topics": [
      "Düşey abartı",
      "Görünen eğim",
      "Gerçek eğim"
    ]
  },
  "quiz": [
    {
      "question": "Düşey abartı 10 iken bu kesitte görünen açı kaç derecedir?",
      "options": [
        "10°",
        "90°",
        "45°"
      ],
      "answer": 2,
      "explanation": "Gerçek 0,1 oranı çizimde 1'e çıkar ve arktanjantı 45 derecedir."
    },
    {
      "question": "Abartı çarpanı 1 olduğunda çizim hakkında ne söyleyebilirsin?",
      "options": [
        "Düşey ve yatay birim uzunlukları aynı ölçekte çizilmiştir",
        "Arazinin kot farkı sıfırdır",
        "Bütün kesitler yatay görünür"
      ],
      "answer": 0,
      "explanation": "Bir katsayısı bir birim yüksekliği ve bir birim yatay uzaklığı aynı çizim uzunluğuna dönüştürür."
    },
    {
      "question": "Çizimdeki açıdan gerçek açıyı geri bulmak için hangi sıra uygundur?",
      "options": [
        "Açıya çarpanı ekle",
        "Tanjantı al, çarpana böl, arktanjantı al",
        "Açıyı doğrudan çarpana böl"
      ],
      "answer": 1,
      "explanation": "Ölçek çarpanı açıya değil yükselme/gidiş oranına uygulanır."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Düşey abartı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Görünen eğim yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide",
      "title": "USGS · US Topo Map Symbol Guide",
      "note": "Haritadaki eş yükselti aralıklarının ve yamaç dikliğinin nasıl okunduğunu açıklar."
    },
    {
      "url": "https://pubs.usgs.gov/gip/usgsmaps/usgsmaps.html",
      "title": "USGS · USGS Maps",
      "note": "Harita ölçeği, düşey ayrıntı ve topografik gösterimi örneklerle karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
