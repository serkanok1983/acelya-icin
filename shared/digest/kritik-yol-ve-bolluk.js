window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kritik-yol-ve-bolluk"] = {
  "predict": "Panolar mı, ışıklar mı önce hazır olacak? Diğer ekip işini bitirene kadar kaç günlük bir pay kalacak?",
  "transfer": {
    "prompt": "Bir sergi için afiş baskısı dört, salon hazırlığı altı gün sürüyor. İkisi aynı anda başlıyor. Her iki iş bittikten sonra kurulum bir gün alıyor. Baskıyı bir güne indirmek açılışı öne çeker mi?",
    "answer": "Salon altıncı günün sonunda hazır olacağı için kurulum yine yedinci gün biter. Baskı kolunun başlangıçta iki günlük boşluğu vardı. Baskıyı hızlandırmak yalnızca bu boşluğu büyütür."
  },
  "slug": "kritik-yol-ve-bolluk",
  "title": "Proje Ağında Kritik Yol ve Bolluk",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Panolar ve aydınlatma aynı anda hazırlanıyor. İki ekibi ortak bir takvimde izle. Hangi gecikmenin serginin açılışını değiştireceğini bul.",
  "hook": "Bir serginin panolarını iki gün erken bitiriyorsun. Açılış yine aynı gün. Uğraştığın iki gün nereye gitti? Işık ekibinin takvimine de bak.",
  "bigIdea": "İki işi birden bekleyen bir görev, son ekip hazır olduğunda başlayabilir. Erken biten kolun gecikme payına bolluk denir. Bir işin süresi değiştiğinde hangi kolun takvimi belirlediği de değişebilir.",
  "story": [
    "Bir galerinin anahtarını pazartesi sabahı aldın. Bir ekip üç gün boyunca panoları hazırlayacak. Ardından resimleri bu panolara yerleştirecek. Öteki ekip ilk günden itibaren aydınlatma üzerinde çalışacak. Galerinin ortasında ise iki ekibi de bekleyen son bir iş var. Panoları asıp ışıkların yönünü ayarlamak.",
    "Pano ekibinin altı günde, ışık ekibinin sekiz günde hazır olduğunu düşün. Panolar altıncı günün sonunda beklemeye başlar. İki gün boyunca ışık ekibi çalışmaya devam eder. Sergiyi bir gün öne çekmek istiyorsan hangi ekibin işini kısaltman daha etkili olur?"
  ],
  "core": [
    {
      "heading": "Sırayla ve aynı anda",
      "body": "A tamamlanmadan B başlayamaz. Bu iki işin sürelerini toplarsın. C ise ilk gün kendi ekibiyle başlar. Ortak cetvelde A ile C’nin yan yana geçen ilk üç gününü iki kez sayma."
    },
    {
      "heading": "Bolluk kimin zamanı?",
      "body": "Üst kol altı, alt kol sekiz gün sürerse üst kolun iki günü vardır. A bir gün gecikir ve B de bir gün gecikirse bu iki günlük payı birlikte tüketirler. Her işe ayrı ayrı iki gün eklemek açılışı sarkıtır."
    },
    {
      "heading": "Kritik yol değişebilir",
      "body": "En erken bitişi belirleyen yolun gecikme payı sıfırdır. İki kol da sekizinci günün sonunda tamamlanırsa iki kritik yol oluşur. O durumda yalnızca bir kolu hızlandırmak son kurulumu öne çekmez."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Karşılaştırmayı aç</a>. B işinin süresini değiştir. Sabit örnekle seçtiğin örneğin önce iki hazırlık süresini, sonra ortak kurulumla birlikte bitiş gününü karşılaştır.",
    "experiments": [
      {
        "title": "B işinin süresi · 3 gün",
        "predict": "B üç gün sürerse hazırlıkların bitişini hangi ekip belirler?",
        "do": "Üç günü seçip örneği sabitle. A’nın üç gününü B’nin üç gününe ekle.",
        "observe": "Panolar altı günde bitiyor. Sekiz günlük ışık işi henüz tamamlanmadığı için iki gün bekleniyor.",
        "explain": "Kurulum sekiz gün geçince başlayabilir. Son iki günü ekleyince on gün bulursun."
      },
      {
        "title": "B işinin süresi · 5 gün",
        "predict": "B’ye iki gün daha eklemek açılışı da iki gün geciktirecek mi?",
        "do": "B’yi beş gün yap. İki paneldeki toplam süreyi ve bolluk değerlerini karşılaştır.",
        "observe": "Panoların süresi sekiz güne çıktı. İki ekip aynı anda hazır. Proje hâlâ on gün.",
        "explain": "Önceki örnekteki iki günlük pay kullanıldı. Bundan sonra hangi ekip gecikirse geciksin açılış etkilenir."
      },
      {
        "title": "B işinin süresi · 8 gün",
        "predict": "B sekiz gün olursa ışık ekibinin bir günü daha olması neyi değiştirir?",
        "do": "B için sekiz günü seç. A ile B toplamından C’nin sekiz gününü çıkar.",
        "observe": "Pano işleri on bir gün sürüyor. Işıkların üç günlük payı var. Toplam süre on üç gün.",
        "explain": "C bir gün uzarsa hâlâ iki gün erken hazır olur. Panoların on birinci günün sonunda bitmesi kurulumu belirler."
      }
    ]
  },
  "wow": [
    {
      "title": "İki işi hızlandırmak",
      "body": "Kollar aynı anda bitiyorsa ikisini de birer gün hızlandır. Bu durumda başlangıçta kazandığın iki iş gününün takvimdeki karşılığı bir gündür."
    },
    {
      "title": "Ortak işin etkisi",
      "body": "Baştaki iki kolun hangisi daha uzun olursa olsun, son kurulumu iki günden bir güne indirmek bu örnekte hep bir gün kazandırır."
    },
    {
      "title": "Bir merdiven, iki ekip",
      "body": "İki ekip aynı merdiveni aynı saatte kullanmak zorundaysa takvimde yeni bir bağımlılık doğar. İlk çizimde ekiplerin birbirini engellemediğini varsaydık."
    }
  ],
  "worked": {
    "title": "İki günlük gecikmenin izi",
    "prompt": "B dört gün sürecekti. Malzeme gecikince altı güne çıktı. Sergi kaç gün ertelenir?",
    "steps": [
      "İlk durumda A + B = 3 + 4 = 7. Işık ekibi sekiz günde hazır olur. Kurulumla süre 10 gün.",
      "Yeni durumda A + B = 3 + 6 = 9. Pano ekibi bu kez bir gün daha geç bitirir.",
      "Kurulumu da ekle. Yeni bitiş 9 + 2 = 11 gün."
    ],
    "result": "B iki gün uzadı. İlk gün eski bolluğu tüketti, ikinci gün açılışı bir gün geciktirdi."
  },
  "misconceptions": [
    {
      "myth": "Bütün görevlerin süresini toplamak proje süresini verir.",
      "truth": "Ayrı ekiplerin aynı gün çalışabildiği paralel kollar bu toplamı kısaltır."
    },
    {
      "myth": "Kritik yol her zaman tektir.",
      "truth": "İki paralel kol aynı anda tamamlandığında ikisi de sıfır bolluk taşıyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Öncül iş",
      "definition": "Diğer iş başlayabilsin diye önce tamamlanması gereken görev."
    },
    {
      "term": "Kritik yol",
      "definition": "Projenin en erken bitişini belirleyen en uzun süreli öncelik yolu."
    },
    {
      "term": "Bolluk",
      "definition": "Proje bitişini etkilemeden kullanılabilen gecikme payı."
    },
    {
      "term": "Birleşme noktası",
      "definition": "Birden çok kolun tamamlanmasını gerektiren başlangıç."
    },
    {
      "term": "Proje süresi",
      "definition": "Başlangıçtan son zorunlu işin bitimine kadar geçen zaman."
    }
  ],
  "bridge": {
    "body": "Bir okul sergisinin hazırlık listesinde önce öncülleri, sonra ortak kullanılan kişileri işaretle. Sadece önceliklerden çıkan takvimi kaynak çakışmalarıyla karşılaştır.",
    "topics": [
      "Öncül iş",
      "Kritik yol",
      "Bolluk"
    ]
  },
  "quiz": [
    {
      "question": "B yedi gün sürerse son iki günlük kurulum dâhil proje ne kadar sürer?",
      "options": [
        "10 gün",
        "12 gün",
        "20 gün"
      ],
      "answer": 1,
      "explanation": "A ve B toplam 10 gün. C o sırada bittiği için 10 güne yalnızca son iki gün eklenir."
    },
    {
      "question": "B beş günse hangi hazırlık kolunda gecikme payı var?",
      "options": [
        "Yalnız A ve B’de",
        "Yalnız C’de",
        "İkisinde de yok"
      ],
      "answer": 2,
      "explanation": "İki kol da sekiz gün sürer. Birinin uzaması ortak işi geciktirir."
    },
    {
      "question": "B üç günken A bir gün gecikiyor. A ve B kolunun kalan bolluğu kaç gün?",
      "options": [
        "1 gün",
        "2 gün",
        "0 gün"
      ],
      "answer": 0,
      "explanation": "Pano işleri altı günden yedi güne çıktı. Sekiz günde hazır olan ışıklara göre bir günlük pay kaldı."
    }
  ],
  "next": [
    {
      "href": "en-erken-teslim-tarihi.html",
      "title": "Tek Makinede En Erken Teslim Tarihi",
      "why": "Geç kalan en kötü işi korumak için süreleri mi, teslim tarihlerini mi sıralamalısın?"
    },
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    }
  ],
  "sources": [
    {
      "title": "Sedgewick ve Wayne · Yönlü ağda kritik yol",
      "url": "https://algs4.cs.princeton.edu/44sp/",
      "note": "Öncelik kısıtlarıyla bağlı işlerin bitiş zamanını bir çizgedeki en uzun yol üzerinden hesaplar."
    },
    {
      "title": "Carnegie Mellon · Proje çizelgesinde kritik yollar ve bolluk",
      "url": "https://www.cmu.edu/cee/projects/PMbook/10_Fundamental_Scheduling_Procedures.html",
      "note": "Birbirine bağımlı işlerde gecikmenin hangi durumlarda proje bitişine taşındığını anlatır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3 gün": {
      "at": 700,
      "question": "Yedi gün geçmişken panolar ne kadar süredir bekliyor?",
      "description": "Üst kol altıncı günde bitmiş. Düşey çizgi yedide. Aydınlatma için bir gün daha gerekiyor."
    },
    "7 gün": {
      "at": 750,
      "question": "Dokuzuncu günün sonunda hangi ekip bir gün önce hazırdı?",
      "description": "Işıklar sekizinci günün sonunda hazır. Düşey çizgi dokuzda, pano ekibi on gün dolunca bitecek."
    }
  }
};
