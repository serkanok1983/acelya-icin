window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birikimli-gorgul-dagilim"] = {
  "slug": "birikimli-gorgul-dagilim",
  "title": "Görgül Dağılım ve Eşikler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Altı kişi için bir bekleme süresi hedefi konuyor. Tam dört dakika bekleyen iki kişiyi dört dakikalık hedefi tutturmuş saymak grafiği nasıl değiştirir?",
  "hook": "Altı kişi için bir bekleme süresi hedefi konuyor. Tam dört dakika bekleyen iki kişiyi dört dakikalık hedefi tutturmuş saymak grafiği nasıl değiştirir?",
  "predict": "Eşiğe eşit kayıtları da sayınca altı ölçümün kaçını içeri alacaksın?",
  "transfer": {
    "prompt": "Bir kütüphanede beş kitabın iade süreleri 2, 3, 3, 3 ve 6 gün. “Üç günden kısa” ile “en çok üç gün” koşullarını sağlayanların oranları neden bu kadar farklı?",
    "answer": "Üç günden kısa sürede yalnız bir kitap dönmüş, dolayısıyla ilk oran yüzde 20. Tam üçüncü günde dönen üç kitabı da sayınca oran yüzde 80’e çıkıyor. Görgül dağılımdaki basamağın yüksekliği bu üç kitabın payıdır."
  },
  "bigIdea": "Görgül dağılım, eşiği aşmayan kayıtların payını verir; tekrarlanan değerlerde daha büyük bir basamak oluşur.",
  "story": [
    "Gişede kaydedilen süreler 2, 4, 4, 7, 9 ve 10 dakika. Yönetici ortalamadan önce dört dakika içinde hizmet alanların payını istiyor. Her bekleyiş ayrı bir kayıt. İki kişinin aynı sürede hizmet alması veriyi teke indirmek için gerekçe oluşturmuyor.",
    "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
  ],
  "core": [
    {
      "heading": "Eşik",
      "body": "Bir eşik seç. O eşikten küçük veya ona eşit bütün süreleri say, sonra altıya böl. Eşiği iki farklı süre arasında oynatırsan sayım aynı kalır. Dörtte iki kayıt bulunduğundan birikimli pay orada iki kaydın payı kadar sıçrar."
    },
    {
      "heading": "Birikimli pay",
      "body": "Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır. Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar."
    },
    {
      "heading": "Basamak",
      "body": "Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır. On dakikadan sonra altı kaydın her biri eşik altında kalır. Bu basamaklar altı gözleme aittir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Altı kişi için bir bekleme süresi hedefi konuyor. Tam dört dakika bekleyen iki kişiyi dört dakikalık hedefi tutturmuş saymak grafiği nasıl değiştirir?",
    "experiments": [
      {
        "title": "İlk kayıttan önce",
        "predict": "“Bekleme eşiği” için 1 dk seçildiğinde eşiği aşmayanların payı için hangi değeri beklersin?",
        "do": "“Bekleme eşiği” sürgüsünü ilk konuma (1 dk) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kayıt sırası sırasıyla okunduğunda bekleme süresi (dk) için tabloda şu değerler görülür: 1 → 2 dk, 2 → 4 dk, 3 → 4 dk, 4 → 7 dk, 5 → 9 dk, 6 → 10 dk. Hesabın sonucu 0 %.",
        "explain": "Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar. Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır."
      },
      {
        "title": "Aynı dakikada iki ziyaretçi",
        "predict": "Bekleme eşiği 1 dk yerine 5 dk olduğunda eşiği aşmayanların payı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1 dk) oku. Ardından 5 dk seçerek aynı göstergeyi karşılaştır.",
        "observe": "Eşiği aşmayanların payı ilk ayarda 0 %, 5 dk seçildiğinde 50 %. İki durumda da hesap kuralı aynı.",
        "explain": "Bir eşik seç. O eşikten küçük veya ona eşit bütün süreleri say, sonra altıya böl. Eşiği iki farklı süre arasında oynatırsan sayım aynı kalır. Dörtte iki kayıt bulunduğundan birikimli pay orada iki kaydın payı kadar sıçrar."
      },
      {
        "title": "Son kişiye ulaşmak",
        "predict": "“Bekleme eşiği” için 10 dk seçildiğinde elde edeceğin eşiği aşmayanların payı hangi varsayıma bağlı kalır?",
        "do": "“Bekleme eşiği” sürgüsünde 10 dk seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 dk ayarında eşiği aşmayanların payı 100 % olarak okunur. Başlangıç ayarındaki gösterge 50 % idi.",
        "explain": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşik ve başlangıç değeri",
      "body": "“Bekleme eşiği” için 1 dk seçildiğinde eşiği aşmayanların payı 0 %. Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar."
    },
    {
      "title": "Birikimli pay ve karşılaştırma",
      "body": "Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır."
    },
    {
      "title": "Basamak ve yorum sınırı",
      "body": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
    }
  ],
  "worked": {
    "title": "Görgül Dağılım ve Eşikler · hesabı kur",
    "prompt": "Aynı dakikada iki ziyaretçi. Altı kişi için bir bekleme süresi hedefi konuyor. Tam dört dakika bekleyen iki kişiyi dört dakikalık hedefi tutturmuş saymak grafiği nasıl değiştirir?",
    "steps": [
      "Eşik 4 dakikada 2, 4 ve 4 listede kalır.",
      "Üç kaydı altıya böldüğünde %50 bulursun.",
      "Eşiği 3 dakikaya indirince yalnız ilk kişi kalır."
    ],
    "result": "Görgül dağılım, eşiği aşmayan kayıtların payını verir; tekrarlanan değerlerde daha büyük bir basamak oluşur."
  },
  "misconceptions": [
    {
      "myth": "Aynı süreyi iki kez görmek tek ziyaret sayılır.",
      "truth": "Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar. Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır."
    },
    {
      "myth": "Eşikten büyük süreler de birikimli payın payına yazılır.",
      "truth": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
    }
  ],
  "glossary": [
    {
      "term": "Eşik",
      "definition": "Süreleri dahil etmekte kullanılan üst sınır."
    },
    {
      "term": "Birikimli pay",
      "definition": "Eşiği aşmayan gözlem sayısının bütün gözlemlere oranı."
    },
    {
      "term": "Basamak",
      "definition": "Eşik bir gözlem değerini geçtiğinde paydaki artış."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bekleme eşiğini puana, sonra yeniden bekleme süresine çevir. Bu kez soruyu tersinden sor: ziyaretçilerin en az yarısının işini bitirdiği ilk dakika hangisidir? Birikimli eğrinin tersinden okunması, yüzdelikler için bir tanım verir."
    ],
    "topics": [
      "Eşik",
      "Birikimli pay",
      "Basamak"
    ]
  },
  "quiz": [
    {
      "question": "Eşik 4 iken eşit sürelerin kaçı sayılır?",
      "options": [
        "İkisi de",
        "Yalnız biri",
        "Hiçbiri"
      ],
      "answer": 0,
      "explanation": "Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar."
    },
    {
      "question": "Hangi iki eşik aynı birikimli payı verir?",
      "options": [
        "9 ve 10 dakika",
        "4 ve 5 dakika",
        "3 ve 4 dakika"
      ],
      "answer": 1,
      "explanation": "Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır."
    },
    {
      "question": "En uzun sürenin ötesinde pay kaçtır?",
      "options": [
        "Yüzde elli",
        "Yüzde sıfır",
        "Yüzde yüz"
      ],
      "answer": 2,
      "explanation": "On dakikadan sonra altı kaydın her biri eşik altında kalır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Eşik ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Birikimli pay yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ecdf.html",
      "title": "R · Empirical Cumulative Distribution Function",
      "note": "Görgül dağılımın basamaklarını ve eşit değerlerin sayımını açıklar."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html",
      "title": "R · Sample Quantiles",
      "note": "Sıra değerlerinden çeyreklik ve yüzdelik üretme yöntemlerini karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
