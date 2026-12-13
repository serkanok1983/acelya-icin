window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kaldirimda-kesintisiz-genislik"] = {
  "slug": "kaldirimda-kesintisiz-genislik",
  "predict": "Kaldırımın en dar yeri hangi engelin hizasında kalır, genişliği kaç metredir?",
  "transfer": {
    "prompt": "Üç metre genişliğindeki bir geçitte karşılıklı iki tezgâhın her biri bir metre yer kaplıyor. Birini birkaç metre ileri taşırsan en dar kesit nasıl değişir?",
    "answer": "Tezgâhlar karşı karşıyayken aralarında bir metre kalır. İlerideki tezgâh ötekiyle artık yan yana gelmiyorsa her birinin önünde iki metre açıklık vardır. Başka engel yoksa en dar kesit iki katına çıkar."
  },
  "title": "Kaldırımın En Dar Kesiti",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı iki donatının kaldırım boyunca yerini değiştirmek geçilebilir genişliği nasıl değiştirir? Bir güzergâhın kesintisiz genişliği en dar kesitinden okunur.",
  "hook": "Dört metrelik kaldırımın bir kenarında, içinde ağaç yetişen 0,8 metre genişliğinde bir saksı var. Karşı kenardaki panoyu ağacın ilerisine taşırsan en dar geçit ne kadar genişler?",
  "bigIdea": "Yolun her kesitinde yalnız o kesitteki engellerin kapladığı genişlikleri çıkar. Kaldırım boyunca kalan açıklıkların en küçüğü <strong>en dar geçişi</strong> verir. Ağaç saksısı ile pano kısmen karşılıklı duruyor olsa bile ortak kesitte ikisini de hesaba katarsın.",
  "story": [
    "Dört metre genişliğinde düz bir kaldırıma bir tarafta 0,8 metrelik saksı, öbür tarafta genişliği değişebilen bir pano yerleşiyor. Bunları karşı karşıya ya da yol boyunca birbirinden uzağa koymayı karşılaştır. Pano henüz yokken iki yerleşimin ölçüleri niçin aynıdır?",
    "Bir güzergâh boyunca farklı saatlerde açılan tezgâhlar varsa en dar kesiti tek bir sabah fotoğrafından çıkarmak neden zorlaşır? Sadece enine açıklığı ölçüyoruz. Dönüş alanı, engeller arası mesafe, eğim ve kullanıcı gereksinimleri ayrıca değerlendirilir. Çizelge erişilebilirlik onayı vermez. Pano iki metreye ulaştığında karşılıklı diziliş ne kadar alan bırakır?"
  ],
  "core": [
    {
      "heading": "Net açıklık",
      "body": "Engeller arasındaki kullanılabilir enine geçiş mesafesi. Bir güzergâhın kesintisiz genişliği en dar kesitinden okunur. Ayrı kesitlerdeki engellerin genişlikleri aynı kesitte yer alıyormuş gibi toplanamaz.",
      "formula": "Karşılıklı açıklık = 4 − 0,8 − x. Ayrı kesitlerde en dar açıklık = 4 − en büyük(0,8, x) metre."
    },
    {
      "heading": "Panonun belirlediği kesit",
      "body": "Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar. Pano bir metre genişken aynı kesitte 2,2 metre kalır. Ayrı kesitlerde kalan genişlikler 3,2 ve 3 metredir. Güzergâhın sınırını üç metre belirler."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Sadece enine açıklığı ölçüyoruz. Dönüş alanı, engeller arası mesafe, eğim ve kullanıcı gereksinimleri ayrıca değerlendirilir. Çizelge erişilebilirlik onayı vermez. Geçiş şeridinin yol boyunca kullanılabilir kalması."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Kaldırımın En Dar Kesiti grafiğine dön</a>. Yatay eksen pano genişliği (m), düşey eksen m. Kesikli çizgi Ayrı kesitlerde donatılar durumunu gösterir.",
    "experiments": [
      {
        "title": "Tek saksılı kaldırım",
        "predict": "Pano henüz yokken iki yerleşimin ölçüleri niçin aynıdır?",
        "do": "“Pano genişliği” sürgüsünde 0 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 0 m değerinde Karşılıklı donatılar için 3,2 m, Ayrı kesitlerde donatılar için 3,2 m okunur.",
        "explain": "Sıfır genişlikteki pano kesiti daraltmaz. İki düzen de yalnız sabit saksının genişliğini kaybeder."
      },
      {
        "title": "Panonun belirlediği kesit",
        "predict": "Bir metrelik pano eklendiğinde ayrı kesitlerden hangisi sınır koyar?",
        "do": "“Pano genişliği” sürgüsünde 1 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 1 m değerinde Karşılıklı donatılar için 2,2 m, Ayrı kesitlerde donatılar için 3 m okunur.",
        "explain": "Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar."
      },
      {
        "title": "İki büyük engel karşı karşıya",
        "predict": "Pano iki metreye ulaştığında karşılıklı diziliş ne kadar alan bırakır?",
        "do": "“Pano genişliği” sürgüsünde 2 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 2 m değerinde Karşılıklı donatılar için 1,2 m, Ayrı kesitlerde donatılar için 2 m okunur.",
        "explain": "Pano büyüdükçe karşılıklı gelen saksının 0,8 metrelik etkisi aynı kesitte sürer."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek saksılı kaldırım",
      "body": "Sıfır genişlikteki pano kesiti daraltmaz. İki düzen de yalnız sabit saksının genişliğini kaybeder. Karşılıklı donatılar için 3,2 m, Ayrı kesitlerde donatılar için 3,2 m okunur."
    },
    {
      "title": "Panonun belirlediği kesit",
      "body": "Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar. Karşılıklı donatılar için 2,2 m, Ayrı kesitlerde donatılar için 3 m okunur."
    },
    {
      "title": "İki büyük engel karşı karşıya",
      "body": "Pano büyüdükçe karşılıklı gelen saksının 0,8 metrelik etkisi aynı kesitte sürer. Karşılıklı donatılar için 1,2 m, Ayrı kesitlerde donatılar için 2 m okunur."
    }
  ],
  "worked": {
    "title": "Panonun belirlediği kesit",
    "prompt": "Dört metre genişliğinde düz bir kaldırıma bir tarafta 0,8 metrelik saksı, öbür tarafta genişliği değişebilen bir pano yerleşiyor. Bunları karşı karşıya ya da yol boyunca birbirinden uzağa koymayı karşılaştır. Pano genişliği 1 m için Karşılıklı donatılar ve Ayrı kesitlerde donatılar değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Pano genişliği 1 m için iki durumu aynı birimle yaz. Karşılıklı açıklık = 4 − 0,8 − x. Ayrı kesitlerde en dar açıklık = 4 − en büyük(0,8, x) metre.",
      "Pano bir metre genişken aynı kesitte 2,2 metre kalır. Ayrı kesitlerde kalan genişlikler 3,2 ve 3 metredir. Güzergâhın sınırını üç metre belirler.",
      "Çizelgenin 1 m satırında hesabı denetle. Karşılıklı donatılar için 2,2 m, Ayrı kesitlerde donatılar için 3 m okunur."
    ],
    "result": "Karşılıklı donatılar için 2,2 m, Ayrı kesitlerde donatılar için 3 m okunur. Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar."
  },
  "misconceptions": [
    {
      "myth": "İki engele ait genişlikler her durumda toplanır.",
      "truth": "Toplama işlemi yalnız aynı enkesitte yer kaplayan donatılar için geçerlidir."
    },
    {
      "myth": "Boş alanın ortalaması yeterlidir.",
      "truth": "Kesintisiz geçiş için en küçük açıklığı ve dönüşleri ayrıca incelemek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Net açıklık",
      "definition": "Engeller arasındaki kullanılabilir enine geçiş mesafesi."
    },
    {
      "term": "Enkesit",
      "definition": "Güzergâha dik bir çizgi üzerinde incelenen kesit."
    },
    {
      "term": "Donatı",
      "definition": "Yürüme yüzeyinde yer kaplayan bank, pano veya saksı gibi nesne."
    },
    {
      "term": "Dar kesit",
      "definition": "Güzergâhta en az net açıklık bırakan nokta."
    },
    {
      "term": "Süreklilik",
      "definition": "Geçiş şeridinin yol boyunca kullanılabilir kalması."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir güzergâh boyunca farklı saatlerde açılan tezgâhlar varsa en dar kesiti tek bir sabah fotoğrafından çıkarmak neden zorlaşır? Sadece enine açıklığı ölçüyoruz. Dönüş alanı, engeller arası mesafe, eğim ve kullanıcı gereksinimleri ayrıca değerlendirilir. Çizelge erişilebilirlik onayı vermez."
    ],
    "topics": [
      "Net açıklık",
      "Donatı",
      "Süreklilik"
    ]
  },
  "quiz": [
    {
      "question": "Ayrı kesitlerdeki 0,8 ve 1 metrelik engellerde sınırı ne belirler?",
      "options": [
        "Bir metrelik engelin bulunduğu kesit",
        "İki engelin ortalama genişliği",
        "Başlangıç noktasının genişliği"
      ],
      "answer": 0,
      "explanation": "Bir güzergâhın kesintisiz genişliği en dar kesitinden okunur. Ayrı kesitlerdeki engellerin genişlikleri aynı kesitte yer alıyormuş gibi toplanamaz. Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar."
    },
    {
      "question": "Kaldırımın En Dar Kesiti örneğinde Pano genişliği 0 m iken “Ayrı kesitlerde donatılar” için hangi değer elde edilir?",
      "options": [
        "3,2 m",
        "4,8 m",
        "8 m"
      ],
      "answer": 0,
      "explanation": "Karşılıklı açıklık = 4 − 0,8 − x. Ayrı kesitlerde en dar açıklık = 4 − en büyük(0,8, x) metre. Karşılıklı donatılar için 3,2 m, Ayrı kesitlerde donatılar için 3,2 m okunur."
    },
    {
      "question": "Kaldırımın En Dar Kesiti örneğinde Pano genişliği 2 m iken “Karşılıklı donatılar” için hangi değer elde edilir?",
      "options": [
        "1,2 m",
        "2,2 m",
        "3,2 m"
      ],
      "answer": 0,
      "explanation": "Karşılıklı açıklık = 4 − 0,8 − x. Ayrı kesitlerde en dar açıklık = 4 − en büyük(0,8, x) metre. Karşılıklı donatılar için 1,2 m, Ayrı kesitlerde donatılar için 2 m okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın net açıklık kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın net açıklık kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Global Designing Cities Initiative · Kaldırım tasarımı",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/sidewalks/design-guidance/",
      "note": "Kaldırımın geçiş ve donatı bölgelerini ayırır."
    },
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    }
  ],
  "revision": "Aralık 2026"
};
