window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["aktarma-penceresi-ve-esgudum"] = {
  "slug": "aktarma-penceresi-ve-esgudum",
  "title": "Aktarma Durağında İki Tarife",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İkinci hattı altı dakika kaydırmak hangi yolcuların aktarmasını kısaltır? Aktarma beklemesini belirleyen, yürüyüş bitiminden sonra yetişilebilen ilk kalkıştır.",
  "hook": "İkinci hattı altı dakika kaydırmak hangi yolcuların aktarmasını kısaltır? Bir besleme hattı yolcusunu terminalde indiriyor.",
  "predict": "Yolcu ikinci perona vardıktan kaç dakika sonra ilk araca binebilir?",
  "transfer": {
    "prompt": "Vapurdan 08.04’te iniyorsun. Tramvay durağına yürümek dört dakika sürüyor. Tramvay 08.07 ve 08.17’de kalkıyor. Vapuru iki dakika erkene almak varışına kaç dakika kazandırır?",
    "answer": "İlk tarifede durağa 08.08’de varır, 08.17 seferine binersin. Yeni tarifede 08.06’da duraktasın ve 08.07 seferine yetişirsin. İki dakikalık kayma sana bir sefer aralığı, yani on dakika kazandırır."
  },
  "bigIdea": "Aktarma beklemesini belirleyen, yürüyüş bitiminden sonra yetişilebilen ilk kalkıştır. Tarifenin kaydırılması bir geliş saatini iyileştirirken başka bir geliş saatini kötüleştirebilir.",
  "story": [
    "Bir besleme hattı yolcusunu terminalde indiriyor. Yolcunun diğer perona yürümesi iki dakika. İkinci hattın araçları on iki dakikada bir kalkıyor. İlk tarifede sıfırıncı, ikinci tarifede altıncı dakika kalkış dakikası. Başlangıçta inen yolcu hangi tarifede daha çabuk devam eder?",
    "Aynı terminalde yürüme süresi iki ile dört dakika arasında değişiyorsa işletmeciden hangi kalkış ve varış kayıtlarını istersin? Tam kalkış anında perona ulaşan yolcunun binebildiği kabul edilir. Araç gecikmesi ve zorunlu bağlantı payı modele girmez. Grafik işaretleri yalnız belirtilen geliş dakikalarını karşılaştırır. On ikinci dakikada geliş, ilk dakikadaki beklemeyi neden tekrarlar?"
  ],
  "core": [
    {
      "heading": "Aktarma",
      "body": "Bir ulaşım yolculuğunda bir araçtan diğerine geçiş. Aktarma beklemesini belirleyen, yürüyüş bitiminden sonra yetişilebilen ilk kalkıştır. Tarifenin kaydırılması bir geliş saatini iyileştirirken başka bir geliş saatini kötüleştirebilir.",
      "formula": "Bekleme = (kalkış fazı − geliş dakikası − 2) sayısının 12 ile bölümünden kalan en küçük negatif olmayan sayıdır."
    },
    {
      "heading": "İki peron arasındaki zaman",
      "body": "Yalnız iniş saatine bakmak yürüyüşü gizler. Kalkış ile perona ulaşma zamanını aynı çizelgeye koymak gerekir. Altıncı dakikada inen yolcu perona sekizinci dakikada ulaşır. İlk tarifede on ikinci dakikaya dört, kaymış tarifede on sekizinci dakikaya on dakika kalır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Tam kalkış anında perona ulaşan yolcunun binebildiği kabul edilir. Araç gecikmesi ve zorunlu bağlantı payı modele girmez. Grafik işaretleri yalnız belirtilen geliş dakikalarını karşılaştırır. Perona varışla erişilebilir kalkış arasında kalan süre."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Aktarma Durağında İki Tarife grafiğine dön</a>. Yatay eksen ilk aracın geliş dakikası (dk), düşey eksen dk. Kesikli çizgi Altıncı dakikadan başlayan durumunu gösterir.",
    "experiments": [
      {
        "title": "İlk otobüsten inmek",
        "predict": "Başlangıçta inen yolcu hangi tarifede daha çabuk devam eder?",
        "do": "“İlk aracın geliş dakikası” sürgüsünde 0 dk değerini seç. Sıfırıncı dakikadan başlayan ile Altıncı dakikadan başlayan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İlk aracın geliş dakikası 0 dk değerinde Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur.",
        "explain": "Yolcu ikinci dakikada perondadır. Altıncı dakika kalkışına dört, on ikinci dakika kalkışına on dakika vardır."
      },
      {
        "title": "İki peron arasındaki zaman",
        "predict": "Altıncı dakikada inen biri neden altıncı dakika kalkışına yetişemez?",
        "do": "“İlk aracın geliş dakikası” sürgüsünde 6 dk değerini seç. Sıfırıncı dakikadan başlayan ile Altıncı dakikadan başlayan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İlk aracın geliş dakikası 6 dk değerinde Sıfırıncı dakikadan başlayan için 4 dk, Altıncı dakikadan başlayan için 10 dk okunur.",
        "explain": "Yalnız iniş saatine bakmak yürüyüşü gizler. Kalkış ile perona ulaşma zamanını aynı çizelgeye koymak gerekir."
      },
      {
        "title": "Çevrimin yeniden başlaması",
        "predict": "On ikinci dakikada geliş, ilk dakikadaki beklemeyi neden tekrarlar?",
        "do": "“İlk aracın geliş dakikası” sürgüsünde 12 dk değerini seç. Sıfırıncı dakikadan başlayan ile Altıncı dakikadan başlayan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İlk aracın geliş dakikası 12 dk değerinde Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur.",
        "explain": "On iki dakika eklemek perona varış ile iki tarifenin kalkışları arasındaki faz farkını değiştirmez."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk otobüsten inmek",
      "body": "Yolcu ikinci dakikada perondadır. Altıncı dakika kalkışına dört, on ikinci dakika kalkışına on dakika vardır. Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur."
    },
    {
      "title": "İki peron arasındaki zaman",
      "body": "Yalnız iniş saatine bakmak yürüyüşü gizler. Kalkış ile perona ulaşma zamanını aynı çizelgeye koymak gerekir. Sıfırıncı dakikadan başlayan için 4 dk, Altıncı dakikadan başlayan için 10 dk okunur."
    },
    {
      "title": "Çevrimin yeniden başlaması",
      "body": "On iki dakika eklemek perona varış ile iki tarifenin kalkışları arasındaki faz farkını değiştirmez. Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur."
    }
  ],
  "worked": {
    "title": "İki peron arasındaki zaman",
    "prompt": "Bir besleme hattı yolcusunu terminalde indiriyor. Yolcunun diğer perona yürümesi iki dakika. İkinci hattın araçları on iki dakikada bir kalkıyor. İlk tarifede sıfırıncı, ikinci tarifede altıncı dakika kalkış dakikası. İlk aracın geliş dakikası 6 dk için Sıfırıncı dakikadan başlayan ve Altıncı dakikadan başlayan değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "İlk aracın geliş dakikası 6 dk için iki durumu aynı birimle yaz. Bekleme = (kalkış fazı − geliş dakikası − 2) sayısının 12 ile bölümünden kalan en küçük negatif olmayan sayıdır.",
      "Altıncı dakikada inen yolcu perona sekizinci dakikada ulaşır. İlk tarifede on ikinci dakikaya dört, kaymış tarifede on sekizinci dakikaya on dakika kalır.",
      "Çizelgenin 6 dk satırında hesabı denetle. Sıfırıncı dakikadan başlayan için 4 dk, Altıncı dakikadan başlayan için 10 dk okunur."
    ],
    "result": "Sıfırıncı dakikadan başlayan için 4 dk, Altıncı dakikadan başlayan için 10 dk okunur. Yalnız iniş saatine bakmak yürüyüşü gizler. Kalkış ile perona ulaşma zamanını aynı çizelgeye koymak gerekir."
  },
  "misconceptions": [
    {
      "myth": "İki dakikalık yürüyüş beklemeye eklenir.",
      "truth": "Burada bekleme yürüyüş bittikten sonra başlar. Toplam aktarma süresi ikisinin toplamıdır."
    },
    {
      "myth": "Tarifeyi geciktirmek herkesin lehinedir.",
      "truth": "Yeni kalkışa yakın gelenler kazanırken az önce kaçıranlar bir çevrime yakın bekler."
    }
  ],
  "glossary": [
    {
      "term": "Aktarma",
      "definition": "Bir ulaşım yolculuğunda bir araçtan diğerine geçiş."
    },
    {
      "term": "Kalkış fazı",
      "definition": "Tekrarlanan sefer dizisinin çevrim içindeki başlangıç dakikası."
    },
    {
      "term": "Aktarma yürüyüşü",
      "definition": "İniş noktası ile sonraki biniş noktası arasındaki süre."
    },
    {
      "term": "Çevrim",
      "definition": "Tarife deseninin aynı biçimde tekrar ettiği zaman aralığı."
    },
    {
      "term": "Bağlantı payı",
      "definition": "Perona varışla erişilebilir kalkış arasında kalan süre."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı terminalde yürüme süresi iki ile dört dakika arasında değişiyorsa işletmeciden hangi kalkış ve varış kayıtlarını istersin? Tam kalkış anında perona ulaşan yolcunun binebildiği kabul edilir. Araç gecikmesi ve zorunlu bağlantı payı modele girmez. Grafik işaretleri yalnız belirtilen geliş dakikalarını karşılaştırır."
    ],
    "topics": [
      "Aktarma",
      "Aktarma yürüyüşü",
      "Bağlantı payı"
    ]
  },
  "quiz": [
    {
      "question": "Bir yolcu dördüncü dakikada inerse hangi bağlantı yürüyüş sonunda hemen kalkar?",
      "options": [
        "Altıncı dakikadan başlayan tarife",
        "Sıfırıncı dakikadan başlayan tarife",
        "Her iki tarife de aynı anda"
      ],
      "answer": 0,
      "explanation": "Aktarma beklemesini belirleyen, yürüyüş bitiminden sonra yetişilebilen ilk kalkıştır. Tarifenin kaydırılması bir geliş saatini iyileştirirken başka bir geliş saatini kötüleştirebilir. Yalnız iniş saatine bakmak yürüyüşü gizler. Kalkış ile perona ulaşma zamanını aynı çizelgeye koymak gerekir."
    },
    {
      "question": "Aktarma Durağında İki Tarife örneğinde İlk aracın geliş dakikası 0 dk iken “Altıncı dakikadan başlayan” için hangi değer elde edilir?",
      "options": [
        "4 dk",
        "6 dk",
        "10 dk"
      ],
      "answer": 0,
      "explanation": "Bekleme = (kalkış fazı − geliş dakikası − 2) sayısının 12 ile bölümünden kalan en küçük negatif olmayan sayıdır. Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur."
    },
    {
      "question": "Aktarma Durağında İki Tarife örneğinde İlk aracın geliş dakikası 12 dk iken “Sıfırıncı dakikadan başlayan” için hangi değer elde edilir?",
      "options": [
        "10 dk",
        "15 dk",
        "25 dk"
      ],
      "answer": 0,
      "explanation": "Bekleme = (kalkış fazı − geliş dakikası − 2) sayısının 12 ile bölümünden kalan en küçük negatif olmayan sayıdır. Sıfırıncı dakikadan başlayan için 10 dk, Altıncı dakikadan başlayan için 4 dk okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın aktarma kavramıyla ilişkilendir."
    },
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Kuyruk Hangi Hızda Büyür? dersindeki örneği bu çalışmada kullandığın aktarma kavramıyla ilişkilendir."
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
