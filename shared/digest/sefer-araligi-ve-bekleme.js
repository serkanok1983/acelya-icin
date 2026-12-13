window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sefer-araligi-ve-bekleme"] = {
  "slug": "sefer-araligi-ve-bekleme",
  "title": "Sefer Aralığı ve Durakta Bekleme",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı sayıda otobüs geçen iki durakta rastgele gelen bir yolcu neden farklı süre bekler? Uzun aralığa denk gelme olasılığı aralığın uzunluğuyla artar.",
  "hook": "Durağa tam otobüs geçerken varırsan hiç beklemezsin. Peki birçok gün durağa rastgele saatlerde gelirsen beklediğin sürelerin ortalaması ne olur? Saatte aynı sayıda araç geçen iki hat düşün.",
  "predict": "Günün rastgele bir anında durağa gelen yolcu hangi hatta ortalama ne kadar bekler?",
  "transfer": {
    "prompt": "Bir vapurun sefer aralıkları sırayla 5 ve 15 dakika. İskeleye rastgele bir anda gelen yolcunun 10 dakikadan fazla bekleme olasılığı nedir?",
    "answer": "Kısa aralıkta böyle bir bekleyiş mümkün değildir. Uzun aralığın ilk 5 dakikasında gelenlerse 10 dakikadan fazla bekler. Bu süre 20 dakikalık döngünün dörtte birini kapladığı için aradığın olasılık yüzde 25’tir."
  },
  "bigIdea": "Sefer aralığı 15 dakika ise bu aralığa denk gelen bir yolcu ortalama 7,5 dakika bekler. Beş dakikalık aralıkta ortalama 2,5 dakikadır. Uzun aralığa denk gelme olasılığı üç kat fazla olduğundan <strong>beklenen süreyi</strong> hesaplarken onun payını üç kat alırız.",
  "story": [
    "İki hatta uzun bir gün boyunca saatte aynı sayıda sefer yapılıyor. Birinde otobüsler eşit aralıklarla, öbüründe ise kısa ve uzun aralıklarla geliyor. Yolcu tarifeye bakmadan durağa geliyor ve ilk otobüse binebiliyor. Araçlar sık geldiğinde bile iki düzen arasındaki fark sürer mi?",
    "Akşam saatlerinde iş çıkışları belli dakikalarda yığılıyorsa rastgele varış varsayımını hangi durak gözlemleriyle sorgularsın? İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır. Aralık büyürken iki hat arasındaki dakika farkı nasıl değişir?"
  ],
  "core": [
    {
      "heading": "Sefer aralığı",
      "body": "Aynı noktadan art arda geçen iki aracın zaman farkı. Uzun aralığa denk gelme olasılığı aralığın uzunluğuyla artar. Yolcunun ortalama beklemesi, sefer aralıklarının basit ortalamasının yarısını aşabilir.",
      "formula": "Bekleme = aralık karelerinin toplamı / (2 × aralıkların toplamı). Eşit aralıklı hatta h/2, değişken aralıklı hatta 5h/8 elde edilir."
    },
    {
      "heading": "Uzun aralığın ağırlığı",
      "body": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir. Ortalama aralık 10 dakika olduğunda kısa aralık 5, uzun aralık 15 dakikadır. (25 + 225) / 40 = 6,25 dakika, eşit aralıklı hattın beklemesi ise 5 dakikadır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır. Yolcunun durağa gelişiyle araca binişi arasında geçen süre."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Sefer Aralığı ve Durakta Bekleme grafiğine dön</a>. Yatay eksen ortalama sefer aralığı (dk), düşey eksen dk. Kesikli çizgi Kısa ve uzun aralıklı hat durumunu gösterir.",
    "experiments": [
      {
        "title": "Sık seferli iki hat",
        "predict": "Araçlar sık geldiğinde bile iki düzen arasındaki fark sürer mi?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 6 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 6 dk değerinde Eşit aralıklı hat için 3 dk, Kısa ve uzun aralıklı hat için 3,75 dk okunur.",
        "explain": "İki çizginin başlangıçta ayrılması, düzenliliğin sık seferde de etkili olduğunu gösterir."
      },
      {
        "title": "Uzun aralığın ağırlığı",
        "predict": "On dakikalık hatta rastgele gelen yolcu daha çok hangi aralığa düşer?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 10 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 10 dk değerinde Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur.",
        "explain": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir."
      },
      {
        "title": "Seyrekleşen hizmet",
        "predict": "Aralık büyürken iki hat arasındaki dakika farkı nasıl değişir?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 14 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 14 dk değerinde Eşit aralıklı hat için 7 dk, Kısa ve uzun aralıklı hat için 8,75 dk okunur.",
        "explain": "Dakika cinsinden fark h/8 kadar artar. Göreli oran aynı kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Sık seferli iki hat",
      "body": "İki çizginin başlangıçta ayrılması, düzenliliğin sık seferde de etkili olduğunu gösterir. Eşit aralıklı hat için 3 dk, Kısa ve uzun aralıklı hat için 3,75 dk okunur."
    },
    {
      "title": "Uzun aralığın ağırlığı",
      "body": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir. Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur."
    },
    {
      "title": "Seyrekleşen hizmet",
      "body": "Dakika cinsinden fark h/8 kadar artar. Göreli oran aynı kalır. Eşit aralıklı hat için 7 dk, Kısa ve uzun aralıklı hat için 8,75 dk okunur."
    }
  ],
  "worked": {
    "title": "Uzun aralığın ağırlığı",
    "prompt": "İki hatta uzun bir gün boyunca saatte aynı sayıda sefer yapılıyor. Birinde otobüsler eşit aralıklarla, öbüründe ise kısa ve uzun aralıklarla geliyor. Yolcu tarifeye bakmadan durağa geliyor ve ilk otobüse binebiliyor. Ortalama sefer aralığı 10 dk için Eşit aralıklı hat ve Kısa ve uzun aralıklı hat değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Ortalama sefer aralığı 10 dk için iki durumu aynı birimle yaz. Bekleme = aralık karelerinin toplamı / (2 × aralıkların toplamı). Eşit aralıklı hatta h/2, değişken aralıklı hatta 5h/8 elde edilir.",
      "Ortalama aralık 10 dakika olduğunda kısa aralık 5, uzun aralık 15 dakikadır. (25 + 225) / 40 = 6,25 dakika, eşit aralıklı hattın beklemesi ise 5 dakikadır.",
      "Çizelgenin 10 dk satırında hesabı denetle. Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur."
    ],
    "result": "Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur. On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir."
  },
  "misconceptions": [
    {
      "myth": "Her aralık eşit sayıda yolcu içerir.",
      "truth": "Sabit geliş yoğunluğunda on beş dakikada beş dakikanın üç katı yolcu gelir."
    },
    {
      "myth": "Aynı sıklık aynı beklemeyi verir.",
      "truth": "Sıklık ortalamayı anlatır, bekleme aralıkların dağılımına da bağlıdır."
    }
  ],
  "glossary": [
    {
      "term": "Sefer aralığı",
      "definition": "Aynı noktadan art arda geçen iki aracın zaman farkı."
    },
    {
      "term": "Hizmet sıklığı",
      "definition": "Birim sürede o noktaya gelen ortalama araç sayısı."
    },
    {
      "term": "Rastgele varış",
      "definition": "Yolcu varışının tarifedeki dakika ile bağlantısız oluşu."
    },
    {
      "term": "Zaman ağırlığı",
      "definition": "Bir aralığa düşen yolcu payının aralığın süresine bağlı olması."
    },
    {
      "term": "Bekleme",
      "definition": "Yolcunun durağa gelişiyle araca binişi arasında geçen süre."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Akşam saatlerinde iş çıkışları belli dakikalarda yığılıyorsa rastgele varış varsayımını hangi durak gözlemleriyle sorgularsın? İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır."
    ],
    "topics": [
      "Sefer aralığı",
      "Rastgele varış",
      "Bekleme"
    ]
  },
  "quiz": [
    {
      "question": "Eşit ortalamada hangi gözlem daha uzun beklemeyi açıklar?",
      "options": [
        "Uzun aralıklarda daha çok yolcu birikir",
        "Otobüslerin renkleri farklıdır",
        "Durak tabelası daha yüksektir"
      ],
      "answer": 0,
      "explanation": "Uzun aralığa denk gelme olasılığı aralığın uzunluğuyla artar. Yolcunun ortalama beklemesi, sefer aralıklarının basit ortalamasının yarısını aşabilir. On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir."
    },
    {
      "question": "Sefer Aralığı ve Durakta Bekleme örneğinde Ortalama sefer aralığı 6 dk iken “Kısa ve uzun aralıklı hat” için hangi değer elde edilir?",
      "options": [
        "3,75 dk",
        "5,625 dk",
        "9,375 dk"
      ],
      "answer": 0,
      "explanation": "Bekleme = aralık karelerinin toplamı / (2 × aralıkların toplamı). Eşit aralıklı hatta h/2, değişken aralıklı hatta 5h/8 elde edilir. Eşit aralıklı hat için 3 dk, Kısa ve uzun aralıklı hat için 3,75 dk okunur."
    },
    {
      "question": "Sefer Aralığı ve Durakta Bekleme örneğinde Ortalama sefer aralığı 14 dk iken “Eşit aralıklı hat” için hangi değer elde edilir?",
      "options": [
        "7 dk",
        "10,5 dk",
        "17,5 dk"
      ],
      "answer": 0,
      "explanation": "Bekleme = aralık karelerinin toplamı / (2 × aralıkların toplamı). Eşit aralıklı hatta h/2, değişken aralıklı hatta 5h/8 elde edilir. Eşit aralıklı hat için 7 dk, Kısa ve uzun aralıklı hat için 8,75 dk okunur."
    }
  ],
  "next": [
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Kuyruk Hangi Hızda Büyür? dersindeki örneği bu çalışmada kullandığın sefer aralığı kavramıyla ilişkilendir."
    },
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın sefer aralığı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    },
    {
      "title": "Transportation Research Board · Yolcu açısından hizmet kalitesi",
      "url": "https://www.nationalacademies.org/read/24766/chapter/5",
      "note": "Hizmet sıklığı, erişim, güvenilirlik ve seyahat süresini yolcu açısından inceler."
    }
  ],
  "revision": "Aralık 2026"
};
