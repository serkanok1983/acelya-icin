window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yaya-gecidinde-dolambac"] = {
  "predict": "Karşı kapıya ulaştığında iki kaldırımda toplam kaç metre yürümüş olursun?",
  "transfer": {
    "prompt": "Sokağın karşısındaki durak, kapının hizasından 40 metre sağda. Geçit kapının tam karşısındayken yürüdüğün yolu, geçidi 15 metre sağa kaydırarak kısaltabilir misin?",
    "answer": "İlk düzende karşıya geçtikten sonra 40 metre yürürsün. Yeni düzende önce 15 metre, karşıya geçince 25 metre yürürsün. Geçit iki noktanın hizaları arasında kaldığı ve yol genişliği değişmediği sürece toplam yol aynı kalır."
  },
  "slug": "yaya-gecidinde-dolambac",
  "title": "Yaya Geçidinin Konumu ve Dolambaç",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Karşı kaldırımdaki bir hedefe gitmek için geçidin uzaklığı yürüme yoluna kaç kez eklenir? Geçit iki kapının hizasından uzaklaşınca önce bir kaldırım boyunca gidilir, karşıya geçilir, sonra diğer kaldırımda geri yürünür.",
  "hook": "Karşı kaldırımdaki bir hedefe gitmek için geçidin uzaklığı yürüme yoluna kaç kez eklenir? Bir sokağın karşılıklı iki kapısı birbirine tam bakıyor.",
  "bigIdea": "Geçit iki kapının hizasından uzaklaşınca önce bir kaldırım boyunca gidilir, karşıya geçilir, sonra diğer kaldırımda geri yürünür. Yana kayma mesafesi bu yüzden iki kez eklenir.",
  "story": [
    "Bir sokağın karşılıklı iki kapısı birbirine tam bakıyor. Kaldırımlar arası geçiş 20 metre. Yerinde bir geçit ile aynı sokakta yana kaydırılmış bir geçidin sunduğu iki yasal güzergâhı karşılaştır. Kayma sıfırken iki güzergâh neden aynı uzunluktadır?",
    "Arazi fotoğrafından bir geçidin okula erişimini incelerken kapının gerçek konumu ve yürüme yolunun sürekliliği hangi sonuca etki eder? Sokak düz, kaldırımlar paralel ve süreklidir. Sinyal beklemesi, rampa, başka bağlantı ve güvenlik koşulları bu mesafe hesabının dışındadır. Yüz metre ötede yer alan geçitte en uzun iki parça hangileridir?"
  ],
  "core": [
    {
      "heading": "Yürüme güzergâhı",
      "body": "Yayanın sokak ağı üzerinde izleyebildiği bağlantılı yol. Geçit iki kapının hizasından uzaklaşınca önce bir kaldırım boyunca gidilir, karşıya geçilir, sonra diğer kaldırımda geri yürünür. Yana kayma mesafesi bu yüzden iki kez eklenir.",
      "formula": "Yerindeki geçitte yol = 20 m. Kaymış geçitte yol = x + 20 + x = 20 + 2x metre."
    },
    {
      "heading": "Geçide gidip hizaya dönmek",
      "body": "İki doğrusal bölüm aynı yönde yol uzunluğu ekler. Birbirini ancak yer değiştirme hesabında götürür. Geçit kapılardan 50 metre ötede olursa önce 50, sonra 20, son olarak 50 metre yürünür. Toplam 120 metredir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Sokak düz, kaldırımlar paralel ve süreklidir. Sinyal beklemesi, rampa, başka bağlantı ve güvenlik koşulları bu mesafe hesabının dışındadır. Bu örnekte karşılıklı iki kaldırım arasındaki enine mesafe."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Yaya Geçidinin Konumu ve Dolambaç grafiğine dön</a>. Yatay eksen geçidin yana kayması (m), düşey eksen m. Kesikli çizgi Kaydırılmış geçit durumunu gösterir.",
    "experiments": [
      {
        "title": "Kapıların hizasından geçiş",
        "predict": "Kayma sıfırken iki güzergâh neden aynı uzunluktadır?",
        "do": "“Geçidin yana kayması” sürgüsünde 0 m değerini seç. Kapı hizasında geçit ile Kaydırılmış geçit satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Geçidin yana kayması 0 m değerinde Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 20 m okunur.",
        "explain": "Geçit iki kapıyı doğruca bağlar. Kaldırım boyunca yürümeye ayrılan iki parça da sıfırdır."
      },
      {
        "title": "Geçide gidip hizaya dönmek",
        "predict": "Elli metre kaydırılan bir geçit yürüyüşe kaç metre ekler?",
        "do": "“Geçidin yana kayması” sürgüsünde 50 m değerini seç. Kapı hizasında geçit ile Kaydırılmış geçit satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Geçidin yana kayması 50 m değerinde Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 120 m okunur.",
        "explain": "İki doğrusal bölüm aynı yönde yol uzunluğu ekler. Birbirini ancak yer değiştirme hesabında götürür."
      },
      {
        "title": "Uzak bağlantının mesafesi",
        "predict": "Yüz metre ötede yer alan geçitte en uzun iki parça hangileridir?",
        "do": "“Geçidin yana kayması” sürgüsünde 100 m değerini seç. Kapı hizasında geçit ile Kaydırılmış geçit satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Geçidin yana kayması 100 m değerinde Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 220 m okunur.",
        "explain": "Geçide ulaşmak ve öbür tarafta geri yürümek aynı uzunluktadır. Enine geçiş sabit kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Kapıların hizasından geçiş",
      "body": "Geçit iki kapıyı doğruca bağlar. Kaldırım boyunca yürümeye ayrılan iki parça da sıfırdır. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 20 m okunur."
    },
    {
      "title": "Geçide gidip hizaya dönmek",
      "body": "İki doğrusal bölüm aynı yönde yol uzunluğu ekler. Birbirini ancak yer değiştirme hesabında götürür. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 120 m okunur."
    },
    {
      "title": "Uzak bağlantının mesafesi",
      "body": "Geçide ulaşmak ve öbür tarafta geri yürümek aynı uzunluktadır. Enine geçiş sabit kalır. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 220 m okunur."
    }
  ],
  "worked": {
    "title": "Geçide gidip hizaya dönmek",
    "prompt": "Bir sokağın karşılıklı iki kapısı birbirine tam bakıyor. Kaldırımlar arası geçiş 20 metre. Yerinde bir geçit ile aynı sokakta yana kaydırılmış bir geçidin sunduğu iki yasal güzergâhı karşılaştır. Geçidin yana kayması 50 m için Kapı hizasında geçit ve Kaydırılmış geçit değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Geçidin yana kayması 50 m için iki durumu aynı birimle yaz. Yerindeki geçitte yol = 20 m. Kaymış geçitte yol = x + 20 + x = 20 + 2x metre.",
      "Geçit kapılardan 50 metre ötede olursa önce 50, sonra 20, son olarak 50 metre yürünür. Toplam 120 metredir.",
      "Çizelgenin 50 m satırında hesabı denetle. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 120 m okunur."
    ],
    "result": "Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 120 m okunur. İki doğrusal bölüm aynı yönde yol uzunluğu ekler. Birbirini ancak yer değiştirme hesabında götürür."
  },
  "misconceptions": [
    {
      "myth": "Geçidin ötelenmesi yalnız bir yönde ek yol yaratır.",
      "truth": "Hedef ilk kapının tam karşısındaysa karşı kaldırımda başlangıç hizasına dönmek gerekir."
    },
    {
      "myth": "Kısa yol her durumda hızlı yoldur.",
      "truth": "Sinyal beklemesi ile eğim ve hareket koşulları süreyi ayrıca değiştirebilir."
    }
  ],
  "glossary": [
    {
      "term": "Yürüme güzergâhı",
      "definition": "Yayanın sokak ağı üzerinde izleyebildiği bağlantılı yol."
    },
    {
      "term": "Geçit konumu",
      "definition": "Yolun iki yanı arasında geçişin sağlandığı nokta."
    },
    {
      "term": "Yanal sapma",
      "definition": "Kapı hizasından geçide kadar kaldırım boyunca gidilen mesafe."
    },
    {
      "term": "Dolambaç",
      "definition": "Güzergâha bağlantıların konumu yüzünden eklenen yol."
    },
    {
      "term": "Sokak genişliği",
      "definition": "Bu örnekte karşılıklı iki kaldırım arasındaki enine mesafe."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Arazi fotoğrafından bir geçidin okula erişimini incelerken kapının gerçek konumu ve yürüme yolunun sürekliliği hangi sonuca etki eder? Sokak düz, kaldırımlar paralel ve süreklidir. Sinyal beklemesi, rampa, başka bağlantı ve güvenlik koşulları bu mesafe hesabının dışındadır."
    ],
    "topics": [
      "Yürüme güzergâhı",
      "Yanal sapma",
      "Sokak genişliği"
    ]
  },
  "quiz": [
    {
      "question": "Kayma 25 metre daha artarsa kaydırılmış güzergâh ne kadar uzar?",
      "options": [
        "50 metre",
        "25 metre",
        "20 metre"
      ],
      "answer": 0,
      "explanation": "Geçit iki kapının hizasından uzaklaşınca önce bir kaldırım boyunca gidilir, karşıya geçilir, sonra diğer kaldırımda geri yürünür. Yana kayma mesafesi bu yüzden iki kez eklenir. İki doğrusal bölüm aynı yönde yol uzunluğu ekler. Birbirini ancak yer değiştirme hesabında götürür."
    },
    {
      "question": "Yaya Geçidinin Konumu ve Dolambaç örneğinde Geçidin yana kayması 0 m iken “Kaydırılmış geçit” için hangi değer elde edilir?",
      "options": [
        "20 m",
        "30 m",
        "50 m"
      ],
      "answer": 0,
      "explanation": "Yerindeki geçitte yol = 20 m. Kaymış geçitte yol = x + 20 + x = 20 + 2x metre. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 20 m okunur."
    },
    {
      "question": "Yaya Geçidinin Konumu ve Dolambaç örneğinde Geçidin yana kayması 100 m iken “Kapı hizasında geçit” için hangi değer elde edilir?",
      "options": [
        "20 m",
        "30 m",
        "50 m"
      ],
      "answer": 0,
      "explanation": "Yerindeki geçitte yol = 20 m. Kaymış geçitte yol = x + 20 + x = 20 + 2x metre. Kapı hizasında geçit için 20 m, Kaydırılmış geçit için 220 m okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın yürüme güzergâhı kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın yürüme güzergâhı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Global Designing Cities Initiative · Yaya geçişleri",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-crossings/",
      "note": "Geçitlerin konumunu, sürekliliğini ve yayaların izlediği güzergâhı tartışır."
    },
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    }
  ],
  "revision": "Aralık 2026"
};
