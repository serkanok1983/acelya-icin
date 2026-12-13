window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ceyreklikler-ve-tukey-citleri"] = {
  "slug": "ceyreklikler-ve-tukey-citleri",
  "title": "Çeyreklikler ve Tukey Çitleri",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "En uzun teslimat kaç dakikaya çıktığında kutu grafiğinde ayrı bir nokta olur? Sekiz teslimatı sıralayıp önce kutunun iki kenarını bul.",
  "hook": "En uzun teslimat kaç dakikaya çıktığında kutu grafiğinde ayrı bir nokta olur? Sekiz teslimatı sıralayıp önce kutunun iki kenarını bul.",
  "predict": "En büyük değer üst çitin içinde mi kalacak, dışına mı taşacak?",
  "transfer": {
    "prompt": "Bir müzik arşivinde alt çeyrek 2, üst çeyrek 4 dakika. Tukey’in 1,5 çeyrekler açıklığı kuralında tam 7 dakikalık bir kayıt çitin dışında mı kalır?",
    "answer": "Çeyrekler açıklığı iki dakika olduğu için üst çit 4 + 1,5 × 2 = 7 dakikadır. Tam yedi dakikalık kayıt sınırda kalır. Bu kuralda ancak yedi dakikayı aşan kayıtlar üst çitin ötesinde işaretlenir."
  },
  "bigIdea": "Bir kaydın kutudan uzaklığı, veri birimi yerine çeyrekler açıklığıyla ölçülünce çit kuralı farklı ölçeklere taşınabilir.",
  "story": [
    "Teslimat süreleri 3, 5, 6, 8, 10, 12, 13 dakika ve değiştirilebilir bir son süreden oluşuyor. Son kayıt her ayarda en uzun olanı. Dağıtım sorumlusu tipik bir aralığı göstermek ve ayrıca dikkat isteyen uç kayıtları belirlemek istiyor.",
    "Çitin dışına çıkan kayıt gözden geçirilir. Bir yolun gerçekten kapanmış olması da süreyi büyütebilir. Kartta kullanılan yarım örneklem yöntemi açıkça belirtilir çünkü yazılımlardaki farklı çeyreklik tanımları küçük veri kümelerinde farklı sonuç verebilir."
  ],
  "core": [
    {
      "heading": "Üst çeyrek",
      "body": "Sekiz değeri iki dörtlüye böl. Alt dörtlünün ortancası 5,5 ve üst dörtlünün ortancası 12,5 dakikadır. Kutunun genişliği 7 dakika eder. Üst çit için üst çeyreğe kutu genişliğinin 1,5 katını ekle. Çitin tam üstündeki değer bu kuralda dışarıda kalmaz."
    },
    {
      "heading": "Çeyrekler açıklığı",
      "body": "Üst çit 12,5 + 1,5 × 7 = 23 dakikadır. 23 dakikalık teslimat eşikte durur. 24 dakikalık kayıt çiti bir dakika geçer. Son değer üst yarının en ucunda kalır. O yarının ortasındaki 12 ile 13 değişmez."
    },
    {
      "heading": "İç çit",
      "body": "Çitin üstüne çıkma koşulu sıkı eşitsizliktir. 23, üst sınırın kendisidir. Uç değer tek başına hatanın nereden geldiğini göstermez. Bir olay günlüğü gecikmeyi açıklayabilir. Çitin dışına çıkan kayıt gözden geçirilir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. En uzun teslimat kaç dakikaya çıktığında kutu grafiğinde ayrı bir nokta olur? Sekiz teslimatı sıralayıp önce kutunun iki kenarını bul.",
    "experiments": [
      {
        "title": "Kutunun kenarları",
        "predict": "“En büyük süre” için 14 dk seçildiğinde üst çeyrekten uzaklık için hangi değeri beklersin?",
        "do": "“En büyük süre” sürgüsünü ilk konuma (14 dk) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Sıra özeti sırasıyla okunduğunda süre (dk) için tabloda şu değerler görülür: En küçük → 3 dk, Q1 → 5,5 dk, Ortanca → 9 dk, Q3 → 12,5 dk, En büyük → 14 dk. Hesabın sonucu 0,2143 IQR.",
        "explain": "Son değer üst yarının en ucunda kalır. O yarının ortasındaki 12 ile 13 değişmez. Üst çit 12,5 + 1,5 × 7 = 23 dakikadır. 23 dakikalık teslimat eşikte durur. 24 dakikalık kayıt çiti bir dakika geçer."
      },
      {
        "title": "En uzun teslimatı büyüt",
        "predict": "En büyük süre 14 dk yerine 23 dk olduğunda üst çeyrekten uzaklık nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (14 dk) oku. Ardından 23 dk seçerek aynı göstergeyi karşılaştır.",
        "observe": "Üst çeyrekten uzaklık ilk ayarda 0,2143 IQR, 23 dk seçildiğinde 1,5 IQR. İki durumda da hesap kuralı aynı.",
        "explain": "Sekiz değeri iki dörtlüye böl. Alt dörtlünün ortancası 5,5 ve üst dörtlünün ortancası 12,5 dakikadır. Kutunun genişliği 7 dakika eder. Üst çit için üst çeyreğe kutu genişliğinin 1,5 katını ekle. Çitin tam üstündeki değer bu kuralda dışarıda kalmaz."
      },
      {
        "title": "Çitin ötesi",
        "predict": "“En büyük süre” için 30 dk seçildiğinde elde edeceğin üst çeyrekten uzaklık hangi varsayıma bağlı kalır?",
        "do": "“En büyük süre” sürgüsünde 30 dk seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "30 dk ayarında üst çeyrekten uzaklık 2,5 IQR olarak okunur. Başlangıç ayarındaki gösterge 1,5 IQR idi.",
        "explain": "Çitin dışına çıkan kayıt gözden geçirilir. Bir yolun gerçekten kapanmış olması da süreyi büyütebilir. Kartta kullanılan yarım örneklem yöntemi açıkça belirtilir çünkü yazılımlardaki farklı çeyreklik tanımları küçük veri kümelerinde farklı sonuç verebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Üst çeyrek ve başlangıç değeri",
      "body": "“En büyük süre” için 14 dk seçildiğinde üst çeyrekten uzaklık 0,2143 IQR. Son değer üst yarının en ucunda kalır. O yarının ortasındaki 12 ile 13 değişmez."
    },
    {
      "title": "Çeyrekler açıklığı ve karşılaştırma",
      "body": "Üst çit 12,5 + 1,5 × 7 = 23 dakikadır. 23 dakikalık teslimat eşikte durur. 24 dakikalık kayıt çiti bir dakika geçer."
    },
    {
      "title": "İç çit ve yorum sınırı",
      "body": "Çitin dışına çıkan kayıt gözden geçirilir. Bir yolun gerçekten kapanmış olması da süreyi büyütebilir. Kartta kullanılan yarım örneklem yöntemi açıkça belirtilir çünkü yazılımlardaki farklı çeyreklik tanımları küçük veri kümelerinde farklı sonuç verebilir."
    }
  ],
  "worked": {
    "title": "Çeyreklikler ve Tukey Çitleri · hesabı kur",
    "prompt": "En uzun teslimatı büyüt. En uzun teslimat kaç dakikaya çıktığında kutu grafiğinde ayrı bir nokta olur? Sekiz teslimatı sıralayıp önce kutunun iki kenarını bul.",
    "steps": [
      "Üst çit 12,5 + 1,5 × 7 = 23 dakikadır.",
      "23 dakikalık teslimat eşikte durur.",
      "24 dakikalık kayıt çiti bir dakika geçer."
    ],
    "result": "Bir kaydın kutudan uzaklığı, veri birimi yerine çeyrekler açıklığıyla ölçülünce çit kuralı farklı ölçeklere taşınabilir."
  },
  "misconceptions": [
    {
      "myth": "Uç kayıt kutu genişliğini daima aynı miktarda büyütür.",
      "truth": "Son değer üst yarının en ucunda kalır. O yarının ortasındaki 12 ile 13 değişmez. Çitin üstüne çıkma koşulu sıkı eşitsizliktir. 23, üst sınırın kendisidir."
    },
    {
      "myth": "Üst çitin üstündeki her teslimat bir kayıt hatasıdır.",
      "truth": "Çitin dışına çıkan kayıt gözden geçirilir. Bir yolun gerçekten kapanmış olması da süreyi büyütebilir. Kartta kullanılan yarım örneklem yöntemi açıkça belirtilir çünkü yazılımlardaki farklı çeyreklik tanımları küçük veri kümelerinde farklı sonuç verebilir."
    }
  ],
  "glossary": [
    {
      "term": "Üst çeyrek",
      "definition": "Burada sıralı üst yarının ortancasından bulunan değer."
    },
    {
      "term": "Çeyrekler açıklığı",
      "definition": "Üst ve alt çeyrek arasındaki fark, IQR."
    },
    {
      "term": "İç çit",
      "definition": "Çeyrekten 1,5 IQR uzaklıkta belirlenen inceleme sınırı."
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
      "Aynı dağıtım sürelerini saniyeye çevirsen çit de altmış katına çıkar. Kutunun boyuyla ölçülen uzaklık değişmez. Veri raporlarında ayrıca hangi çeyreklik tanımının kullanıldığını kaydetmek, küçük örneklerde karşılaştırmayı yeniden üretilebilir kılar."
    ],
    "topics": [
      "Üst çeyrek",
      "Çeyrekler açıklığı",
      "İç çit"
    ]
  },
  "quiz": [
    {
      "question": "En büyük değer 30 olursa kutunun genişliği kaç dakika olur?",
      "options": [
        "27 dakika",
        "30 dakika",
        "7 dakika"
      ],
      "answer": 2,
      "explanation": "Son değer üst yarının en ucunda kalır. O yarının ortasındaki 12 ile 13 değişmez."
    },
    {
      "question": "Teslimat tam 23 dakika sürerse üst çite göre konumu nedir?",
      "options": [
        "Çitin üzerinde",
        "Çitin ötesinde",
        "Kutunun ortasında"
      ],
      "answer": 0,
      "explanation": "Çitin üstüne çıkma koşulu sıkı eşitsizliktir. 23, üst sınırın kendisidir."
    },
    {
      "question": "Çiti geçen bir ölçüm için hangi işlem savunulabilir?",
      "options": [
        "Ortancayı sıfırlamak",
        "Kaydın koşullarını araştırmak",
        "Kaydı koşulsuz silmek"
      ],
      "answer": 1,
      "explanation": "Uç değer tek başına hatanın nereden geldiğini göstermez. Bir olay günlüğü gecikmeyi açıklayabilir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Üst çeyrek ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Çeyrekler açıklığı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html",
      "title": "R · Sample Quantiles",
      "note": "Sıra değerlerinden çeyreklik ve yüzdelik üretme yöntemlerini karşılaştırır."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/boxplot.stats.html",
      "title": "R · Box Plot Statistics",
      "note": "Çeyrekler açıklığına dayalı uç inceleme kuralını açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
