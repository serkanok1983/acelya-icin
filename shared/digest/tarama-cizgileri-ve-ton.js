window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tarama-cizgileri-ve-ton"] = {
  "slug": "tarama-cizgileri-ve-ton",
  "predict": "Sağdaki vazoya bir sıra çizgi daha eklendiğinde tek bir izin eni ve aradaki açık şerit nasıl değişir?",
  "transfer": {
    "prompt": "Eşit aralıklarla basılmış izlerde mürekkep iki yana taşıyor. Çizgi merkezleri yerinde kaldıysa koyu pay ne olur?",
    "answer": "Adım sabitken izin eni artar. Örneğin 10 birimdeki iz 2’den 3’e çıkınca koyu pay %20’den %30’a yükselir."
  },
  "title": "Tarama çizgileriyle ton kurmak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Daha kalın çizgi her zaman daha koyu bir yüzey mi verir? Sağdaki çizgiyi kalınlaştır. Sol örneğin koyu alan payını yeniden yakalamak için aralığı değiştir.",
  "hook": "Daha kalın çizgi her zaman daha koyu bir yüzey mi verir? Bir gravürü küçük bir kitapta ve büyük bir afişte görüyorsun. Afişteki çizgiler kalınlaşmış ama uzaktan bakınca iki gölge birbirine çok benziyor. Çizgilerin arasında ne değişmiş olabilir?",
  "bigIdea": "Düzenli bir taramada koyu alan payını çizginin eniyle tekrar aralığının oranı belirler. Oran sabitken yakından seçilen doku değişebilir.",
  "story": [
    "Bir vazonun boynunu ve gövdesini tek çizgiyle çevrele. Dış çizgi sana sınırı verir. Vazonun hangi tarafının gölgede kaldığıysa henüz belirsiz. Şimdi gövdeyi dikey çizgilerle tara. Kalemi her kaldırışında bir karar veriyorsun. Sonraki çizgiye kadar ne kadar kâğıt görünsün?",
    "Bir kopyada her iki çizginin ortasına bir çizgi daha çek. Yakından baktığında eski çizgiler yerli yerinde. Birkaç adım geri çekildiğinde ise gözün tek tek izleri ayırmakta zorlanır ve ikinci vazo daha koyu görünebilir. Kalemin ucuyla yapamadığın işi aralıklarla yaptın.",
    "Bir sonraki denemede yalnızca vazonun sağ yarısını sıklaştır. Sınırda sert bir geçiş görürsen araya bir ara ton ekle. Bunu yapmak için çizgiler arasındaki her boşluğu doldurmak yerine birini doldurup birini açık bırakabilirsin. Sınır yumuşayınca vazo hâlâ düz mü görünüyor?"
  ],
  "core": [
    {
      "heading": "Çizgi kalınlığı ve tarama adımı",
      "body": "İki komşu çizginin merkezleri arasındaki uzaklığa adım diyelim. Adımın içinde bir tam çizgi eni kadar mürekkep ve bir açık aralık vardır. Kalınlık 2, adım 12 birimse iki çizginin birbirine bakan kenarları arasında 10 birim kâğıt kalır."
    },
    {
      "heading": "Büyüteçte görülen pay",
      "body": "Düz, paralel çizgilerin eşit uzunlukta olduğu bir kesit al. 12 birimin 2’si koyuysa pay 1/6 olur. Araya ikinci çizgiyi ekleyince 4/12, yani 1/3 elde edersin. Kıvrımlı dış sınırı hesaba katmadan vazonun ortasındaki küçük pencereyi bu yüzden ölçüyoruz."
    },
    {
      "heading": "Koyuluk ile kaplanan alan",
      "body": "Mürekkebin payını iki katına çıkardın. Bir izleyicinin de tam iki kat koyuluk algılayacağını söylemek için ayrı bir algı deneyi gerekir. Aynı çizime yakından ve uzaktan bakarak çizgilerin ne zaman tek bir tona dönüştüğünü kendin sınayabilirsin."
    },
    {
      "heading": "Aralığı nereden ölçersin?",
      "body": "Komşu iki izin sol kenarlarını işaretle. Aralarındaki uzaklığa bir çizginin eni ile onu izleyen açık boşluk birlikte girer. Kalınlığı yalnızca beyaz boşluğa bölersen koyu alanın bütün içindeki payını bulamazsın.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki vazo arasına bir ton daha</strong>",
        "İlk vazoda tarama adımı 12, ikincide 6 birim. Mürekkep payı ikisinin tam ortasında olan üçüncü bir vazo için adım kaç olmalı?",
        "24 birimlik bir kesitte ilk desen 2, ikincisi 4 tam tekrar yapar.",
        "Her çizgi 2 birimse 4 ve 8 birimlik koyu alanların ortası 6 birimdir.",
        "6 birimlik koyu alanı 3 eşit iz verir. Adım 24 / 3 = 8 birimdir.",
        "8 birimde bir çizgi çek. Aralıkların aritmetik ortalaması olan 9’u seçersen koyu alanın payı hedefin altında kalır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#tarama-dokusu\">Aynı koyuluk, başka doku</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı koyuluk, başka doku",
        "id": "deney-tarama-dokusu",
        "predict": "Çizgiyi kalınlaştırınca aynı ton oranını hangi adımla geri getirirsin?",
        "do": "Sağdaki çizgiyi kalınlaştır. Sol örneğin koyu alan payını yeniden yakalamak için aralığı değiştir.",
        "observe": "İki birimlik çizgi sekizde, dört birimlik çizgi on altıda aynı paya ulaşır.",
        "explain": "Yüzdeler bir tam tekrar için hesaplandı. Örneğin kenarında yarım kalan adımlar ve mürekkebin kâğıtta dağılması hesaba katılmadı."
      },
      {
        "title": "Seyrek tarama",
        "predict": "Birbirine en yakın iki çizgi 12 birim aralıklıysa aradaki kâğıt da 12 birim genişliğinde midir?",
        "do": "Seyrek taramada bir çizginin sol kenarından ötekinin sol kenarına ilerle. Mürekkepli bölümü ayır.",
        "observe": "12 birimlik yolun 2 birimi çizgi, 10 birimi açık kâğıt.",
        "explain": "Merkezden merkeze ölçülen adım çizginin enini de içerir. Açık aralığı bulmak için bu eni çıkarırsın.",
        "id": "deney-seyrek-tarama-ilk-okuma"
      },
      {
        "title": "Sık tarama",
        "predict": "Adım yarıya indiğinde açık aralık 5 birime mi iner?",
        "do": "Sık taramayı aç. Önceki 12 birimlik şeritte şimdi kaç tam tekrar olduğunu say.",
        "observe": "İki tekrarda toplam 4 birim mürekkep ve iki ayrı 4 birimlik boşluk var.",
        "explain": "İzin eni yine 2 birim. Yeni adım 6 birim olunca açıklık 6 − 2 = 4 birime iner. Açıklık 10’dan 4’e düştü.",
        "id": "deney-sik-tarama-karsilastirma"
      },
      {
        "title": "Ton değeri",
        "predict": "Çizgileri daha kolay seçmek, mürekkebin payını değiştirir mi?",
        "do": "İki resmi yan yana aç. Önce çizgileri ayırt edebileceğin kadar yakından, sonra biraz geriden bak.",
        "observe": "Bakış uzaklığın değişse de çizginin eni ile adımı arasındaki oran her örnekte korunur.",
        "explain": "Ekranın çözünürlüğü ve bakış uzaklığı çizgileri ayrı ayrı görmeni etkiler. Mürekkep oranı ise çizimin geometrisinden gelir.",
        "id": "deney-ton-degeri-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Çizgi eklemeden gölge",
      "body": "Kâğıdın iki ayrı parçasında aynı sayıda çizgi kullan. Birinde çizgileri sağa doğru sıklaştır. Sağ yan koyulaşırken solda hangi aralıkların açıldığını izle."
    },
    {
      "title": "İkinci yönde tarama",
      "body": "Yatay ve dikey çizgiler yüzeyin ayrı ayrı yarısını kaplasa kesişimler iki kez sayılır. Açıkta kalan küçük karelerin toplamı bütünün dörtte biridir."
    },
    {
      "title": "Bir çizginin iki işi",
      "body": "Aynı tonu veren düz ve kıvrık taramaları yan yana düşün. Bir vazonun gövdesini saran eğri çizgiler, gözünü yüzeyin yuvarlaklığı boyunca da gezdirebilir."
    }
  ],
  "worked": {
    "title": "Dörtte bir koyu",
    "prompt": "Bir çizgi 3 mm kalınlığında. Her tam adımın dörtte birini boyamak için iki çizgi arasında kaç milimetre açık bırakmalısın?",
    "steps": [
      "Koyu iz bir pay ise tam adım dört pay tutar.",
      "Üçü dörtle çarpınca adım 12 mm çıkar.",
      "12 mm’den 3 mm çizgi enini çıkar."
    ],
    "result": "İki iz arasında 9 mm açık kalmalı. Adımı çizgilerin aynı tarafındaki kenarlar arasında ölç."
  },
  "misconceptions": [
    {
      "myth": "Adım yarıya inerse çizgiler arasındaki beyaz da yarıya iner.",
      "truth": "Kalınlık sabit kalıyor. 12 birimlik adımda 10, 6 birimlik adımda 4 birim beyaz görüyorsun."
    },
    {
      "myth": "Kaç çizgi varsa ton o kadar koyudur.",
      "truth": "Aynı sayıda çizgiyi iki kat geniş bir alana yayarsan birim alandaki mürekkep azalır. Çizgilerin enini ve hangi alanı taradığını da bilmelisin."
    }
  ],
  "glossary": [
    {
      "term": "Tarama",
      "definition": "Bir yüzeyi çizgilerle bölerek ton veya yön etkisi kurma yöntemi."
    },
    {
      "term": "Çizgi aralığı",
      "definition": "Yan yana iki çizginin merkezleri arasındaki mesafe."
    },
    {
      "term": "Ton değeri",
      "definition": "Bir görsel alanın açık ya da koyu görünme derecesi."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Tarama",
      "Çizgi aralığı",
      "Ton değeri"
    ],
    "body": [
      "Sayısal görüntü işlemede bir fotoğrafı küçük siyah noktalarla baskıya hazırlarken benzer bir soruyla karşılaşırsın. Gri alanı daha sık noktalarla mı, daha büyük noktalarla mı kuracaksın? Aynı siyah payını veren iki desenin ince ayrıntıyı nasıl taşıdığını karşılaştırabilirsin."
    ]
  },
  "quiz": [
    {
      "question": "Çizgi eni 2, açık boşluk 6 birim. Koyu pay kaçtır?",
      "options": [
        "%33,3",
        "%25",
        "%75"
      ],
      "answer": 1,
      "explanation": "Bir tekrar 2 + 6 = 8 birimdir. İki birimlik iz bu tekrarın dörtte birini kaplar."
    },
    {
      "question": "Hangi tarama 2 birim kalınlık ve 12 birim adımla aynı koyu alan payını verir?",
      "options": [
        "1 birim kalınlık, 12 birim adım",
        "3 birim kalınlık, 12 birim adım",
        "1 birim kalınlık, 6 birim adım"
      ],
      "answer": 2,
      "explanation": "2/12 ile 1/6 aynı paydır. İz de adım da yarıya indi."
    },
    {
      "question": "İki çizimin ton farkını yalnızca sıklığa bağlamak için hangi karşılaştırmayı yaparsın?",
      "options": [
        "Aynı uç ve kâğıtla iki ayrı adım",
        "Biri siyah, biri gri kalemle iki ayrı adım",
        "İki uç kalınlığı ve tek adım"
      ],
      "answer": 0,
      "explanation": "Ucu, mürekkebi ve zemini koruyup yalnızca adımı değiştirdiğinde sıklığın etkisini ayırırsın."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Çizgi",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-line",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "National Gallery of Art · Doku",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-texture",
      "note": "Gerçek yüzey ile çizimden çıkarılan doku etkisi arasındaki farkı incele."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 765,
      "question": "Sağdaki vazonun hangi yanı koyulaştı ve hangi yanı hâlâ soldakiyle aynı tonda?",
      "description": "Sağdaki vazonun sol yanı sıklaştı. En sağda hâlâ ilk geçişin açık aralıkları var."
    },
    "Kılavuzları göster": {
      "at": 765,
      "question": "İki büyütülmüş kesitte birer çizginin enini ve kapladıkları toplam yeri karşılaştırınca ne görüyorsun?",
      "description": "12 birimlik kesitte solda bir, sağda iki çizgi var. Her birinin eni 2 birim."
    }
  },
  "reading": {
    "question": "Daha kalın çizgi her zaman daha koyu bir yüzey mi verir?",
    "intro": "Bir gravürü küçük bir kitapta ve büyük bir afişte görüyorsun. Afişteki çizgiler kalınlaşmış ama uzaktan bakınca iki gölge birbirine çok benziyor. Çizgilerin arasında ne değişmiş olabilir?",
    "lens": "Sağdaki vazoda yeni çizgilerin nereye girdiğini bul. Tek tek çizgilerin enini ve aradaki boşluğu ayrı izle.",
    "practice": "Tonunu koru, dokunu değiştir",
    "takeaway": "Düzenli bir taramada koyu alan payını çizginin eniyle tekrar aralığının oranı belirler. Oran sabitken yakından seçilen doku değişebilir."
  }
};
