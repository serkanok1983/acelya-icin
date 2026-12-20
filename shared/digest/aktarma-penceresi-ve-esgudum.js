window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["aktarma-penceresi-ve-esgudum"] = {
  "slug": "aktarma-penceresi-ve-esgudum",
  "title": "Aktarma Durağında İki Tarife",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aktarmada bir dakika kaybetmenin bedeli ne kadar? Gecikmeyi bir dakikada tut. Yürüyüşü beş dakikadan altıya çıkar.",
  "hook": "Aktarmada bir dakika kaybetmenin bedeli ne kadar? Saat 08.00’de inmen gerekiyordu. İlk araç bir dakika gecikti. Diğer perona uzanan altgeçidi beş dakikada geçebiliyorsun. Asansörde bir dakika beklersen bineceğin araç değişir mi?",
  "predict": "Saat 08.03’te inip iki dakika yürürsen hangi araca yetişirsin? İnişten kalkışa kadar geçen sürenin kaç dakikasını peronda beklersin?",
  "transfer": {
    "prompt": "İlk araçtan 08.02’de inip beş dakika yürüyorsun. Yürüyüşü iki dakika kısaltınca ne kazanırsın?",
    "answer": "08.07 yerine 08.05’te gelirim. Böylece 08.12 yerine 08.06 aracını yakalarım. İki dakikalık kısalma kalkışımı altı dakika erkene çeker."
  },
  "bigIdea": "Kalkış anına kadar perona ulaşırsan bağlantıyı yakalarsın. Sınır aşılırsa birkaç saniyelik bir gecikme bile sonraki aracın saatini belirleyici hâle getirir.",
  "story": [
    "İstasyonda iki duvar saati var. İlkine baktığında 08.03’ü görüyorsun. İki peron arasındaki yolu yürüyüp ikinci saate baktığında 08.05 olmuş. Şimdi bekleme süreni ölçmek için kronometreni başlatabilirsin. İlk iki dakika boyunca yürüyordun.",
    "İkinci hattın çizelgesinde 08.00, 08.12 ve 08.24 yazıyor. İlk araç sen daha istasyona gelmeden gitti. Önünde yedi dakika var. Çizelgeyi değiştirip bütün seferleri altışar dakika ileri alalım. Dün kaçırdığın ilk araç bugün 08.06’da, senin yürüyüşü bitirmenden yalnız bir dakika sonra kalkacak.",
    "Artık 08.06’da istasyona inen başka bir yolcuyu düşün. O perona yürürken yeni tarifenin ilk aracı yola çıktı bile. Sen altı dakika kazandın. Aynı değişiklik onun bekleyişini uzatmış olabilir mi? Sürgüde yolcuların yerini değiştirip bu soruyu sınayabilirsin."
  ],
  "core": [
    {
      "heading": "Hangi saati çıkaracaksın?",
      "body": "08.03’te otobüsten inmek ile 08.05’te öteki perona varmak ayrı olaylar. Bekleme hesabına ikincisini yaz. Örneğin 08.12’deki araca bindiğinde istasyonda dokuz dakika geçirdin. Bunun iki dakikasını yürüdün, yedi dakikasını bekledin.",
      "formula": "Bekleme = yetişilen ilk kalkış saati − ikinci perona varış saati"
    },
    {
      "heading": "Tarifenin başlangıcını kaydır",
      "body": "Sıfırdan başlayan tarifede kalkışlar 0, 12, 24. Altıncı dakikada başlayan tarifede 6, 18, 30. Aradaki süre hep on iki dakika. Bu iki düzenin aynı çevrim içinde birbirine göre nereden başladığına kalkış fazı diyebilirsin."
    },
    {
      "heading": "En küçük gecikmenin büyük etkisi",
      "body": "Modelde tam kalkış anında perona varan kişi binebiliyor. İlk tarifede 12. dakikada yetişirsen hiç beklemezsin. Bir dakika daha geç gelirsen sonraki kalkış 24. dakikada. Bu kez on bir dakika beklersin. Gerçekte kapıların kapanması için ayrılan süre de hesaba girebilir."
    },
    {
      "heading": "Beklemeden binme varsayımı",
      "body": "İkinci araç bu alıştırmada 08.06, 08.12 ve 08.18’de kalkıyor. Tam kalkış anında varanların araca yetiştiğini kabul ediyoruz. Kapılar bir dakika önce kapanıyorsa son varış saatini de bir dakika erkene çekmen gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Üç yolcu hangi tarifeyi seçer?</strong>",
        "İki yolcu ilk araçtan saat 08.00’de, üçüncü yolcu 08.06’da iniyor. Her biri iki dakika yürürse hangi tarifede üçünün toplam bekleyişi daha kısa olur?",
        "İlk tarifede ilk iki yolcu onar dakika, üçüncü yolcu dört dakika bekler. Toplam 10 + 10 + 4 = 24 kişi-dakika.",
        "İkinci tarifede ilk ikisi dörder dakika, üçüncüsü on dakika bekler. Toplam 4 + 4 + 10 = 18 kişi-dakika.",
        "Yolcu başına ortalamalar 24 / 3 = 8 ve 18 / 3 = 6 dakikadır.",
        "İkinci tarife toplam bekleme süresini altı kişi-dakika azaltıyor. Üçüncü yolcu ise altı dakika daha uzun bekliyor."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#son-adim\">Bir dakika daha yürü</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bir dakika daha yürü",
        "id": "deney-son-adim",
        "predict": "Bir dakika daha yürümek hangi durumda kalkışını altı dakika geciktirir?",
        "do": "Gecikmeyi bir dakikada tut. Yürüyüşü beş dakikadan altıya çıkar.",
        "observe": "Yeşil aracın yeri altı dakika ilerler. Sarı bekleme aralığı sıfırdan beş dakikaya çıkar.",
        "explain": "Yeşil şerit peronlar arasındaki yürüyüşü gösteriyor. Beyaz nokta varış anın. Sarı şerit bir sonraki kalkışa kadar sürüyor."
      },
      {
        "title": "İlk otobüs tam sekizde",
        "predict": "İstasyona tam sekizde gelirsen 08.00 kalkışını yakalayabilir misin?",
        "do": "İlk aracın geliş dakikasını 0 seç. Yürüyüş süreni ekle. Her iki çizelgede de yetişeceğin kalkışı işaretle.",
        "observe": "Perona 08.02’de varırsın. 08.12 için on dakika, 08.06 için dört dakika beklersin.",
        "explain": "İlk araçtan indiğin saatle ikinci hattın kalkış saatini eşleştirmek iki peron arasındaki süreyi gözden kaçırır.",
        "id": "deney-ilk-otobusten-inmek"
      },
      {
        "title": "Bu kez arkadaşın insin",
        "predict": "Arkadaşın 08.06’da inerse ikinci tarifeyle yine daha kısa mı bekler?",
        "do": "Geliş dakikasını 6 seç. 08.08’den önce kalkan bütün seferleri listenden çıkar.",
        "observe": "İlk tarifede 08.12 aracı için dört dakika var. İkinci tarifede 08.18 aracı için on dakika kalıyor.",
        "explain": "Başlangıç saati altı dakika kayınca bu kez arkadaşın bir önceki aracı kaçırdı. Senin kazandığın altı dakikayı o kaybetti.",
        "id": "deney-iki-peron-arasindaki-zaman"
      },
      {
        "title": "Beklemeden aktarma",
        "predict": "Hangi iniş dakikasında ikinci hattın kapılarına tam kalkış anında ulaşırsın?",
        "do": "Geliş dakikasını önce 4, sonra 10 yap. Her ayarda sıfır çıkan beklemeyi bul.",
        "observe": "08.04’te inersen 08.06’ya, 08.10’da inersen 08.12’ye tam yetişirsin.",
        "explain": "Bekleme sıfır olsa da iki dakika yürüdün. Biniş için fazladan zaman gerekirse bu iki bağlantıyı da kaçırabilirsin.",
        "id": "deney-cevrimin-yeniden-baslamasi"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir dakika geç çıkmanın bedeli",
      "body": "İkinci perona 08.06’da varırsan hemen binebildiğin aracı 08.07’de kaçırırsın. Yeni kalkış 08.18’de. Yola çıkışın on iki dakika gecikir."
    },
    {
      "title": "İki yolcu, eşit ortalama",
      "body": "İlk otobüsten 0 ve 6. dakikalarda inen iki yolcuyu birlikte düşün. Bir tarifede 10 ve 4, diğerinde 4 ve 10 dakika beklerler. Ortalama yine yedi dakika."
    },
    {
      "title": "Bir tur sonra aynı bekleyiş",
      "body": "İlk otobüs on iki dakika geç gelirse yürüyüşün de aynı kadar geç biter. İkinci hattın bütün kalkışları da bu aralıkla tekrarlandığı için aynı süreyi beklersin."
    }
  ],
  "worked": {
    "title": "Asansörde bir dakika",
    "prompt": "İlk araçtan 08.01’de iniyorsun. Beş ve altı dakikalık yürüyüşler hangi bağlantıya çıkar?",
    "steps": [
      "Beş dakika yürürsen perona 08.06’da varırsın.",
      "İlk kalkışla varışın çakışır. Beklemeden binersin.",
      "Altı dakika yürürsen 08.07’de varıp 08.12’ye kadar beklersin."
    ],
    "result": "Bir dakika fazladan yürüdün ve beş dakika bekledin. Kalkışın altı dakika gecikti."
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
      "Bir gün boyunca istasyona her dakika kaç kişinin indiğini bilsen çizelgeyi nasıl seçerdin? Önce her dakika için bekleyişi hesapla. Sonra o dakikada inen kişi sayısıyla çarp. En küçük toplamı veren çizelgeyle en uzun tekil beklemeyi kısaltan çizelge aynı mı?"
    ],
    "topics": [
      "Aktarma",
      "Aktarma yürüyüşü",
      "Bağlantı payı"
    ]
  },
  "quiz": [
    {
      "question": "Hangi durumda yürüyüş uzasa bile aynı araca yetişirsin?",
      "options": [
        "Araç kalktıktan sonra gelirsen",
        "Aracın kapıları zaten kapalıysa",
        "Fazladan süre bekleyişin içinde kalırsa"
      ],
      "answer": 2,
      "explanation": "Yürüyüşe eklenen süre bekleyişten düşer ve kalkış saati değişmez."
    },
    {
      "question": "08.08’de ikinci perondasın. İlk tarifedeki araç için kaç dakika beklersin?",
      "options": [
        "Dört",
        "Altı",
        "On"
      ],
      "answer": 0,
      "explanation": "08.12’den 08.08’i çıkar. Yürüyüşünü zaten bitirmiştin."
    },
    {
      "question": "Aynı tarifede iniş saatini 12 dakika ileri alınca hangisi korunur?",
      "options": [
        "Kalkış saati",
        "Bekleme süresi",
        "Perona varış saati"
      ],
      "answer": 1,
      "explanation": "Seferler 12 dakikada bir yineleniyor. İniş ve biniş saatlerin birlikte kayıyor."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Kente erişimi değerlendirirken yolculuğun kaç dakikasını aktarmalarda geçirdiğini de hesaba kat."
    },
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Aracın kapasitesi yetmediğinde bir sonraki sefere kalan yolcuların oluşturduğu kuyruğu incele."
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
  "revision": "Aralık 2026",
  "moments": {
    "0, 12, 24…": {
      "at": 500,
      "question": "Turkuaz çizgi henüz hangi kalkış halkasına ulaşmadı? Beklemenin ne kadarı kaldı?",
      "description": "Saat 08.08.30. İki dakika yürüdün ve üç buçuk dakika bekledin. Araç 08.12’de kalkacak."
    },
    "6, 18, 30…": {
      "at": 500,
      "question": "Saat ilerlemeye devam ederken turkuaz çizgi neden 6. dakikada bitti?",
      "description": "Saat 08.08.30. Araç 08.06’da kalktı. Bekleyişin 08.05 ile 08.06 arasındaki bir dakikayla sınırlı."
    }
  },
  "reading": {
    "question": "Aktarmada bir dakika kaybetmenin bedeli ne kadar?",
    "intro": "Saat 08.00’de inmen gerekiyordu. İlk araç bir dakika gecikti. Diğer perona uzanan altgeçidi beş dakikada geçebiliyorsun. Asansörde bir dakika beklersen bineceğin araç değişir mi?",
    "lens": "İlk araçtan iniş ile perona varış arasındaki sarı izi bul. İki tarifeyi karşılaştırırken hangi kısmın uzunluğu sabit kalıyor?",
    "practice": "Kalkış eşiğini bul",
    "takeaway": "Kalkış anına kadar perona ulaşırsan bağlantıyı yakalarsın. Sınır aşılırsa birkaç saniyelik bir gecikme bile sonraki aracın saatini belirleyici hâle getirir."
  }
};
