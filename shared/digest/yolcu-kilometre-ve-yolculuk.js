window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yolcu-kilometre-ve-yolculuk"] = {
  "predict": "Son dört kilometrede araçta kalanlar toplama kaç yolcu-kilometre ekler?",
  "transfer": {
    "prompt": "Aynı on yolcu 12 kilometrelik yolculuğun ortasında otobüs değiştiriyor. Önceden bu yolu tek otobüsle gidiyorlardı. Aktarma biniş sayısını ve yolcu-kilometreyi nasıl değiştirir?",
    "answer": "Her yolcu artık iki kez bindiği için toplam biniş 10’dan 20’ye çıkar. İki kesitte de on yolcu altışar kilometre gider. Taşınan yolcuların toplam mesafesi 60 + 60 = 120 yolcu-kilometrede kalır."
  },
  "slug": "yolcu-kilometre-ve-yolculuk",
  "title": "Otuz Yolculuk Kaç Yolcu-Kilometre Eder?",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Biniş sayısı aynı olan iki hatta sunulan ulaşım miktarı hangi ölçüyle ayrışır? Yolcu-kilometre, her kesitin uzunluğuyla o kesitte taşınan yolcu sayısının çarpımlarını toplar.",
  "hook": "Bir otobüse aynı durakta 30 kişi biniyor. İlk iki kilometreden sonra yolcuların bir bölümü iniyor. Kalan dört kilometrede otobüs 10 kişi yerine 20 kişi taşırsa toplam yolcu-kilometre ne kadar artar?",
  "bigIdea": "Yolcu-kilometreyi bulmak için her kesitteki yolcu sayısını o kesitin uzunluğuyla çarp, sonra çarpımları topla. Böylece <strong>kaç kişinin bindiği</strong> kadar araçta ne kadar yol gittiklerini de hesaba katarsın.",
  "story": [
    "İki hatta da aynı anda otuz yolcu biniyor. İlk hatta herkes iki kilometre gidiyor, sonra seçtiğin sayıda yolcu dört kilometre daha devam ediyor. Karşılaştırma hattında otuz yolcunun her biri üç kilometre gidiyor. Herkes ilk iki kilometrede inerse hangi hat daha çok yolcu-kilometre üretir?",
    "Sadece turnike girişini ölçen bir işletmeci, yolcu-kilometreyi tahmin etmek için hangi iniş veya kesit doluluğu bilgisini toplamalıdır? Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz. Herkes son durağa gittiğinde biniş sayısının sabitliği neyi gizler?"
  ],
  "core": [
    {
      "heading": "Yolcu-kilometre",
      "body": "Bir yolcunun bir kilometre taşınmasına karşılık gelen miktar. Yolcu-kilometre, her kesitin uzunluğuyla o kesitte taşınan yolcu sayısının çarpımlarını toplar. Biniş sayısı tek başına yolcuların ne kadar uzağa taşındığını vermez.",
      "formula": "İlk hat = 30 × 2 + x × 4 yolcu·km. Karşılaştırma hattı = 30 × 3 yolcu·km."
    },
    {
      "heading": "İkinci kesitte yarı doluluk",
      "body": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez. On beş yolcu devam ederse ilk kesitte 60, ikinci kesitte 60 yolcu·km oluşur. İki kesitin toplamı 120, diğer hattın toplamı 90 yolcu·km olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz. Toplam yolcu-kilometrenin yolculuk sayısına bölümü."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Otuz Yolculuk Kaç Yolcu-Kilometre Eder? grafiğine dön</a>. Yatay eksen ikinci kesitte kalan yolcu (kişi), düşey eksen yolcu·km. Kesikli çizgi Üç kilometrelik hat durumunu gösterir.",
    "experiments": [
      {
        "title": "İlk durakta herkes iner",
        "predict": "Herkes ilk iki kilometrede inerse hangi hat daha çok yolcu-kilometre üretir?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 0 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 0 kişi değerinde İki kesitli hat için 60 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Yolcular ilk kesitten sonra inince ikinci kesit yolcu-kilometreye katkı yapmaz. Diğer hatta daha uzun yolculuk yapılır."
      },
      {
        "title": "İkinci kesitte yarı doluluk",
        "predict": "Yolcuların yarısı devam ederse iki kesitin katkıları eşit olur mu?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 15 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 15 kişi değerinde İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez."
      },
      {
        "title": "Bütün yolcular son durakta",
        "predict": "Herkes son durağa gittiğinde biniş sayısının sabitliği neyi gizler?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 30 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 30 kişi değerinde İki kesitli hat için 180 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Araçtaki otuz yolcu altı kilometre boyunca kalınca ortalama yolculuk da altı kilometreye ulaşır."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk durakta herkes iner",
      "body": "Yolcular ilk kesitten sonra inince ikinci kesit yolcu-kilometreye katkı yapmaz. Diğer hatta daha uzun yolculuk yapılır. İki kesitli hat için 60 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    },
    {
      "title": "İkinci kesitte yarı doluluk",
      "body": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez. İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    },
    {
      "title": "Bütün yolcular son durakta",
      "body": "Araçtaki otuz yolcu altı kilometre boyunca kalınca ortalama yolculuk da altı kilometreye ulaşır. İki kesitli hat için 180 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    }
  ],
  "worked": {
    "title": "İkinci kesitte yarı doluluk",
    "prompt": "İki hatta da aynı anda otuz yolcu biniyor. İlk hatta herkes iki kilometre gidiyor, sonra seçtiğin sayıda yolcu dört kilometre daha devam ediyor. Karşılaştırma hattında otuz yolcunun her biri üç kilometre gidiyor. İkinci kesitte kalan yolcu 15 kişi için İki kesitli hat ve Üç kilometrelik hat değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "İkinci kesitte kalan yolcu 15 kişi için iki durumu aynı birimle yaz. İlk hat = 30 × 2 + x × 4 yolcu·km. Karşılaştırma hattı = 30 × 3 yolcu·km.",
      "On beş yolcu devam ederse ilk kesitte 60, ikinci kesitte 60 yolcu·km oluşur. İki kesitin toplamı 120, diğer hattın toplamı 90 yolcu·km olur.",
      "Çizelgenin 15 kişi satırında hesabı denetle. İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    ],
    "result": "İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur. Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez."
  },
  "misconceptions": [
    {
      "myth": "Otuz biniş otuz yolcu-kilometredir.",
      "truth": "Her yolcunun bir kilometre gittiği özel durumda bu iki sayısal değer eşleşir."
    },
    {
      "myth": "Boş koltuklar yolcu-kilometreye katılır.",
      "truth": "Boş kapasite bir yolcu taşımadığı için yolcu-kilometre üretmez."
    }
  ],
  "glossary": [
    {
      "term": "Yolcu-kilometre",
      "definition": "Bir yolcunun bir kilometre taşınmasına karşılık gelen miktar."
    },
    {
      "term": "Biniş sayısı",
      "definition": "İncelenen hatta araçlara yapılan girişlerin toplamı."
    },
    {
      "term": "Kesit yükü",
      "definition": "İki ardışık durak arasında araçta bulunan yolcu sayısı."
    },
    {
      "term": "Yolculuk mesafesi",
      "definition": "Bir yolcunun binişten inişe kadar kat ettiği yol."
    },
    {
      "term": "Ortalama yolculuk",
      "definition": "Toplam yolcu-kilometrenin yolculuk sayısına bölümü."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Sadece turnike girişini ölçen bir işletmeci, yolcu-kilometreyi tahmin etmek için hangi iniş veya kesit doluluğu bilgisini toplamalıdır? Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz."
    ],
    "topics": [
      "Yolcu-kilometre",
      "Kesit yükü",
      "Ortalama yolculuk"
    ]
  },
  "quiz": [
    {
      "question": "İkinci kesitte bir yolcu daha kalırsa toplam neden dört artar?",
      "options": [
        "O yolcu dört kilometre daha gider",
        "Dört yeni yolcu biner",
        "Her yolculuk dört kesite bölünür"
      ],
      "answer": 0,
      "explanation": "Yolcu-kilometre, her kesitin uzunluğuyla o kesitte taşınan yolcu sayısının çarpımlarını toplar. Biniş sayısı tek başına yolcuların ne kadar uzağa taşındığını vermez. Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez."
    },
    {
      "question": "Otuz Yolculuk Kaç Yolcu-Kilometre Eder? örneğinde İkinci kesitte kalan yolcu 0 kişi iken “Üç kilometrelik hat” için hangi değer elde edilir?",
      "options": [
        "90 yolcu·km",
        "135 yolcu·km",
        "225 yolcu·km"
      ],
      "answer": 0,
      "explanation": "İlk hat = 30 × 2 + x × 4 yolcu·km. Karşılaştırma hattı = 30 × 3 yolcu·km. İki kesitli hat için 60 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    },
    {
      "question": "Otuz Yolculuk Kaç Yolcu-Kilometre Eder? örneğinde İkinci kesitte kalan yolcu 30 kişi iken “İki kesitli hat” için hangi değer elde edilir?",
      "options": [
        "180 yolcu·km",
        "270 yolcu·km",
        "450 yolcu·km"
      ],
      "answer": 0,
      "explanation": "İlk hat = 30 × 2 + x × 4 yolcu·km. Karşılaştırma hattı = 30 × 3 yolcu·km. İki kesitli hat için 180 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın yolcu-kilometre kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın yolcu-kilometre kavramıyla ilişkilendir."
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
