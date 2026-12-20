window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kaldirimda-kesintisiz-genislik"] = {
  "slug": "kaldirimda-kesintisiz-genislik",
  "predict": "Kaldırımın en dar yeri hangi engelin hizasında kalır, genişliği kaç metredir?",
  "transfer": {
    "prompt": "Panoyu yarım metreye daraltıp saksının ilerisine aldığında en dar kesit nerede olur?",
    "answer": "Saksının yanında 4 − 0,8 = 3,2 metre, panonun yanında 4 − 0,5 = 3,5 metre açıklık var. Geçişi saksı sınırlar."
  },
  "title": "Kaldırımın En Dar Kesiti",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Pano taşındı ama kaldırım neden genişlemedi? Panonun taşmasını 1,2 metreye ayarla. İleri kaymayı 1’den 2 metreye çıkar.",
  "hook": "Pano taşındı ama kaldırım neden genişlemedi? Dört metre enindeki kaldırımın karşılıklı kenarlarında bir saksı ve bir pano var. Görevli panoyu yarım metre ileri götürüyor. İki engel arasında kalan en dar yerin genişleyip genişlemediğini nasıl anlarsın?",
  "bigIdea": "Kaldırımın her kesitindeki açıklığı ayrı hesapla. Yol boyunca en küçük açıklık, kısa bir bölümde bile oluşsa tüm güzergâhın geçiş genişliğini sınırlar.",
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
    },
    {
      "heading": "En ve boy farklı sorulara yanıt verir",
      "body": "Bu çizimde her iki engelin kaldırım boyunca uzunluğu 1,5 metre. İleri kaydırma onların ortak bölümünü kısaltır. Karşılıklı bir bölüm kaldığı sürece en dar yerde iki engelin de enini dört metreden çıkarman gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Panoyu biraz ileri taşı</strong>",
        "Dört metrelik kaldırımda karşılıklı duran iki engel 0,8 ve 1 metre yer kaplıyor. Birini birkaç metre ileri alınca ne kazanırsın?",
        "Aynı kesitteyken geçiş için 4 − 0,8 − 1 = 2,2 metre kalır.",
        "Ayırınca iki açıklık 3,2 ve 3 metre olur. En dar yer 0,8 metre genişler."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ortak-kesit\">Karşılıklı bölüm ne kadar uzun?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Karşılıklı bölüm ne kadar uzun?",
        "id": "deney-ortak-kesit",
        "predict": "Dar bölümün boyu kısaldığında en dar geçişin eni de hemen artar mı?",
        "do": "Panonun taşmasını 1,2 metreye ayarla. İleri kaymayı 1’den 2 metreye çıkar.",
        "observe": "Taralı bölüm kaybolunca beyaz ölçü çizgisi 2 metreden 2,8 metreye uzar.",
        "explain": "Basitleştirilmiş çizimde yalnızca pozitif uzunluktaki ortak bölümü sayıyoruz. Yolun yön değiştirdiği yerde gerekli dönüş alanını ayrıca incelemek gerekir."
      },
      {
        "title": "Tek saksılı kaldırım",
        "predict": "Pano henüz yokken iki yerleşimin ölçüleri niçin aynıdır?",
        "do": "“Pano genişliği” sürgüsünde 0 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 0 m değerinde Karşılıklı donatılar için 3,2 m, Ayrı kesitlerde donatılar için 3,2 m okunur.",
        "explain": "Sıfır genişlikteki pano kesiti daraltmaz. İki düzen de yalnız sabit saksının genişliğini kaybeder.",
        "id": "deney-tek-saksili-kaldirim"
      },
      {
        "title": "Panonun belirlediği kesit",
        "predict": "Bir metrelik pano eklendiğinde ayrı kesitlerden hangisi sınır koyar?",
        "do": "“Pano genişliği” sürgüsünde 1 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 1 m değerinde Karşılıklı donatılar için 2,2 m, Ayrı kesitlerde donatılar için 3 m okunur.",
        "explain": "Ayrı dizilimde büyük engel tüm güzergâhı sınırlar. Karşılıklı dizilimde iki engel birlikte yer kaplar.",
        "id": "deney-panonun-belirledigi-kesit"
      },
      {
        "title": "İki büyük engel karşı karşıya",
        "predict": "Pano iki metreye ulaştığında karşılıklı diziliş ne kadar alan bırakır?",
        "do": "“Pano genişliği” sürgüsünde 2 m değerini seç. Karşılıklı donatılar ile Ayrı kesitlerde donatılar satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Pano genişliği 2 m değerinde Karşılıklı donatılar için 1,2 m, Ayrı kesitlerde donatılar için 2 m okunur.",
        "explain": "Pano büyüdükçe karşılıklı gelen saksının 0,8 metrelik etkisi aynı kesitte sürer.",
        "id": "deney-iki-buyuk-engel-karsi-karsiya"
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
    "title": "Bir metrelik kaydırma",
    "prompt": "Saksı 0,8 metre, pano 1,2 metre yer kaplıyor. Pano bir metre ilerlerse geçiş ne kadar genişler?",
    "steps": [
      "İlk açıklık 4 − 0,8 − 1,2 = 2 metredir.",
      "Panoyu bir metre ileri alınca hâlâ 1,5 − 1 = 0,5 metre ortak bölüm kalır.",
      "Bu bölümde saksı ve pano karşılıklı durur. Hesap yine 4 − 0,8 − 1,2 olur."
    ],
    "result": "En dar açıklık hiç artmadı. Dar kesimin boyu ise bir metre kısaldı."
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
      "question": "Hangi durumda en dar geçişi bulmak için engel enlerini toplarsın?",
      "options": [
        "İki engel aynı kesitte karşılıklıysa",
        "Her zaman",
        "Engeller birbirinden uzaktaysa"
      ],
      "answer": 0,
      "explanation": "İki engelin de eni aynı geçişten düşülür. Ayrı kesitlerdeyse her biri kendi yanında yer tutar."
    },
    {
      "question": "Dört metrelik kaldırımda yalnız 0,8 metrelik engel kaldı. Yanından geçmek için ne kadar genişlik var?",
      "options": [
        "3,2 m",
        "4,8 m",
        "8 m"
      ],
      "answer": 0,
      "explanation": "Dört metreden 0,8 metre çıkarınca 3,2 metre kalır."
    },
    {
      "question": "Dört metrelik kaldırımda iki metrelik pano ile 0,8 metrelik engel karşı karşıya. Aradaki açıklık ne kadar?",
      "options": [
        "1,2 m",
        "2,2 m",
        "3,2 m"
      ],
      "answer": 0,
      "explanation": "Aynı kesitte iki genişliği de çıkarırsın. 4 − 2 − 0,8 = 1,2 metre."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Pano taşındı ama kaldırım neden genişlemedi?",
    "intro": "Dört metre enindeki kaldırımın karşılıklı kenarlarında bir saksı ve bir pano var. Görevli panoyu yarım metre ileri götürüyor. İki engel arasında kalan en dar yerin genişleyip genişlemediğini nasıl anlarsın?",
    "lens": "Panonun saksıyla karşı karşıya olduğu taralı kısmı izle. Bu kısım küçülürken düşey ölçü çizgisi de uzuyor mu?",
    "practice": "Ortak kesiti ayır",
    "takeaway": "Kaldırımın her kesitindeki açıklığı ayrı hesapla. Yol boyunca en küçük açıklık, kısa bir bölümde bile oluşsa tüm güzergâhın geçiş genişliğini sınırlar."
  },
  "moments": {
    "Ağacın ilerisinde": {
      "at": 500,
      "question": "Pano yarı yolda. Hangi engelin yanındaki geçiş daha dar?",
      "description": "İki engel artık ayrı kesitlerde. Panonun yanında 2,8 metre kalırken saksı yanında 3,2 metre kalır."
    },
    "Ağaçla kısmen karşılıklı": {
      "at": 500,
      "question": "Taralı bölüm daralırken iki metre okuması neden sabit?",
      "description": "Herhangi bir ortak kesitte iki engel 0,8 ve 1,2 metre yer tutmaya devam eder. Yol boyunca en küçük açıklık iki metredir."
    }
  }
};
