window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kent-planlama"] = {
  predict: "Ev ile okul arasında doğuya doğru 524 birim var. Seçtiğin köprü için kuzeye ve güneye kaç birim eklersin? Yürüyüşün toplam uzunluğu ne olur?",
  transfer: {
    "prompt": "Kütüphaneye yürüyüş 900 metre. Yeni bir geçit yolu 720 metreye indiriyor. Dakikada 75 metre yürüyen biri için on dakikalık erişim nasıl değişir? Geçitte bir dakika beklerse sonucun değişir mi?",
    "answer": "Eski yol 900/75 = 12 dakika. Yeni yol 720/75 = 9,6 dakika, yani 9 dakika 36 saniye. Bekleme yoksa yetişir. Bir dakika beklerse 10 dakika 36 saniye gerekir ve yine eşiğin dışında kalır."
  },
  "slug": "kent-planlama",
  "title": "Bir Şehirde Kim Nereye Ulaşır?",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 22,
  tagline: "Nehir okul yolunu nerede uzatıyor? Geçidin yerini değiştir, yürüdüğün yolu ölç. Bir köprünün hangi mahalleye kaç dakika kazandırdığını hesapla.",
  moments: {
    "Mevcut köprü": {
      "at": 500,
      "question": "Köprünün ortasında 262 birim doğudasın. Cetvel neden 430 birim gösteriyor? Karşı kıyıda hangi renkli parçayı bir kez daha ekleyeceksin?",
      "description": "Öğrenci kuzeydeki köprünün ortasında. Alttaki şeritte 262 birim sarı ve 168 birim mavi parça var. Toplam 430 birim."
    },
    "Yakın köprü açık": {
      "at": 500,
      "question": "Eski köprü hâlâ haritada. Şeridin tümü neden sarı? Şu ana kadarki 262 birimin yolun tam yarısı olduğunu haritadan nasıl anlarsın?",
      "description": "Öğrenci yeni köprünün ortasında, evle okulun hizasında. Şeritte 262 birim sarı var. Kuzey ve güney toplamı sıfır."
    }
  },
  hook: "Sabah pencereyi açtığında okulun bahçesini görebiliyorsun. Zil çalmadan yetişmek içinse önce okuldan uzaklaşman gerekiyor. Aranızdaki nehrin tek köprüsü kuzeyde. Yeni bir köprüye yer seçsen onu nereye koyardın?",
  bigIdea: "Haritada iki noktanın arasını ölçmek yakınlığı gösterir. <strong>Erişilebilirlik</strong> için bir adım daha gerekir. Hangi yollar açık, onları kimler kullanabiliyor ve hedefe varmak için ne kadar zaman var? Aynı köprü bir mahallenin yürüyüşünü kısaltırken ötekinin yolunu hiç değiştirmeyebilir.",
  story: [
    "Okulun önüne kadar yürüyüp geldiğinde başladığın yerle aynı hizadasın. Kuzeye doğru çıktığın 168 birimle güneye yürüdüğün 168 birim, son konumunu hesaplarken birbirini götürür. Oysa yürüdüğün yolu hesaplarken ikisini de sayarsın. Çizimde göğüs hizanda bir adım sayacı taşısaydın, dönüşte sayılar geriye gitmezdi.",
    "Şimdi bir şehir plancısının masasındasın. Bir velinin “Yeni köprüyle on iki dakika kazandık” dediğini duyuyorsun. Bir raporda ise okula on sekiz dakikada erişenlerin sayısının değişmediği yazıyor. İkisi de doğru olabilir. Bu kez iki mahallenin yürüyüş sürelerini ayrı ayrı kaydedip raporun nerede sınır çizdiğine bak."
  ],
  core: [
    {
      "heading": "Evden okula giden yolu parçalara ayır",
      "body": "Kavşakları birer noktayla, geçilebilen sokakları birer çizgiyle göster. Bu noktalara <strong>düğüm</strong>, bağlantılara <strong>kenar</strong> denir. Çizimdeki sarı parçalar 177 + 170 + 177 = 524 birim. Kuzey köprüsüne çıkış ve dönüş iki mavi parça daha ekler. Yeni geçit açıldığında aynı üç sarı parçayı kesintisiz yürürsün. Ölçü birimi olarak dakika seçersen her bağlantı için orada harcanan süreyi toplarsın.",
      "formula": "Eski yol = 524 + 168 + 168 = 860 birim",
      "formulaNote": "Çizimdeki uzunlukların birimiyle atölyedeki dakika değerleri ayrı örneklere aittir."
    },
    {
      "heading": "Köprüden kim geçer?",
      "body": "Atölyede iki mahalle var. Batı’dan meydana yürümek 6, Doğu’dan meydana yürümek 12 dakika sürüyor. Meydandan okulun kapısına kadar 5 dakika daha ekle. Şimdi Doğu’dan okula doğrudan 5 dakikada varan bir yaya köprüsü aç. Batı’dan yola çıkan biri için yeni köprüye ulaşmak zaten meydandan geçmeyi gerektiriyor. En kısa yolunu değiştirmesine gerek var mı?"
    },
    {
      "heading": "Sınırı bir dakika oynat",
      "body": "Planlamacı “en çok 11 dakika” diyorsa 11 dakikada varanlar da sayılır. <strong>Süre eşiği</strong> 10 dakikaya çekilirse 11 dakikada varanların hepsi bir anda hesabın dışında kalır. Bu yüzden bir erişim raporuna bakarken önce süreyi ve hangi mahallede kaç kişinin yaşadığını sor. İki mahalleden birinin kapsama girmesi her zaman nüfusun yarısının kapsandığı anlamına gelmez."
    }
  ],
  lab: {
    "intro": "<a href='#kopru-esigi-atolyesi'>Köprünün kazancı hangi eşikte görünür?</a> Doğu’dan okula iki yolu da dene. Sonra aynı değişikliği önce 12, sonra 18 dakika içinde okula varabilenlerin gözünden değerlendir.",
    "experiments": [
      {
        "title": "Bir bağlantı ekle",
        "predict": "Yeni köprü açılınca hangi mahalleden 10 dakika içinde okula varılır?",
        "do": "Süreyi 10 dakikada tut. Yaya bağlantısını önce Mevcut ağ, sonra Yeni köprü olarak seç.",
        "observe": "Doğu’dan yürüyüş 17 dakikadan 5 dakikaya iner. Batı’dan yol hâlâ 11 dakikadır. Erişen nüfusun payı sıfırdan %40’a çıkar.",
        "explain": "Eşik aynı kaldı. Doğu’daki 400 kişi yeni bağlantı sayesinde eşiğin içine girdi."
      },
      {
        "title": "Eşiğin sınırındaki erişim",
        "predict": "Yeni bir yol açmadan, yalnızca süre sınırını bir dakika artırarak hangi mahalleyi hesaba katabilirsin?",
        "do": "Mevcut ağı seç. Süreyi 10 dakikadan 11 dakikaya çıkar. Veri tablosunda okul satırlarını karşılaştır.",
        "observe": "Batı’daki 600 kişi tam 11 dakikada varır. Doğu’dan yürüyüş hâlâ 17 dakika sürer. Erişenlerin payı %60 olur.",
        "explain": "Batı’dan yola çıkanların geçirdiği süre aynı. Kimin zamanında vardığını belirleyen ölçüt değişti."
      },
      {
        "title": "Okul ve tüm hizmetler",
        "predict": "İki mahalle de okula erişiyorsa aynı süre içinde parka da erişebilir mi?",
        "do": "Yeni köprüyü seçip sınırı 11 dakika yap. İki mahalle için park ve okul sürelerini oku.",
        "observe": "Herkes okula erişir. Parka yürüyüş Batı’dan 12 dakika, Doğu’dan 14 dakika sürer.",
        "explain": "Aynı kişilerin okula erişimi %100 iken parka erişimi sıfırdır. Köprünün okul yolunda sağladığı kazanç parka giden sokakları kısaltmadı."
      }
    ]
  },
  wow: [
    {
      "title": "Aynı köprüye iki ayrı karne",
      "body": "Sınır 12 dakikaysa yeni köprü Doğu’dan 400 kişiyi hesaba katar. Sınır 18 dakikaysa o kişiler eskiden de yetişiyordu. İki raporda da Doğu’nun kazancı 12 dakikadır."
    },
    {
      "title": "Eşik çizgisi",
      "body": "Bir dakikalık değişiklik, sınırdakileri erişim sayısına bir anda ekleyebilir. Sürenin kendisi de incelenmeli."
    },
    {
      "title": "Yakınlık ve kapasite",
      "body": "Okula ulaşmak kayıt olup ders almakla aynı ölçüm değildir. Hizmet kapasitesi ayrıca hesaba katılır."
    }
  ],
  reasoning: [
    {
      "title": "İki harita, iki kullanıcı",
      "example": "Nehir üzerindeki yeni geçidin iki ucunda da merdiven var. Bir mahalle sakini geçitten yürüyerek okula 5 dakikada varıyor. Tekerlekli sandalye kullanan komşusu ise 17 dakikalık eski güzergâhı kullanabiliyor.",
      "prompt": "10 dakikalık okul erişimini tek bir haritayla göstermek kimin deneyimini gizler? İkinci haritayı nasıl kurarsın?",
      "model": "Köprüyü herkese açık saymak merdiveni kullanamayan kişinin yolunu kısa gösterir. Önce her kullanıcı için geçebildiği bağlantıları işaretlerim. Rampasız köprüyü ikinci ağdan çıkarınca süre 17 dakikaya yükselir. İki süreyi birlikte yayımlamak farkı görünür kılar."
    }
  ],
  worked: {
    "title": "Kapı bir dakika erken kapansa",
    "prompt": "Batı’da 600, Doğu’da 400 kişi yaşıyor. Yeni köprü açık. 08.00’de evinden çıkanların kaçı 08.11’de kapanan okul kapısına yetişebilir? Kapının tam kapanış anında varanları da say. Ardından kapanışı 08.10’a çek.",
    "steps": [
      "Batı’dan meydana 6, oradan okula 5 dakika yürünür. Varış 08.11. Doğu’dan yeni köprüyle varış 08.05.",
      "İlk sınırda her iki mahalle de zamanında yetişir. 600 + 400 = 1.000 kişi.",
      "İkinci sınırda yalnız Doğu’dan çıkanlar yetişir. Payları 400/1.000 = %40."
    ],
    "result": "Yürüyüş süreleri hiç değişmedi. Kapının bir dakika erken kapanması 600 kişiyi dışarıda bıraktı. Raporun yanına varış saatlerini de eklersen farkın nedenini gösterebilirsin."
  },
  "misconceptions": [
    {
      "myth": "Cetvelde en yakın okul en kolay ulaşılan okuldur.",
      "truth": "Yürüyüş ağı, engeller ve geçitler kuş uçuşu mesafeden farklı rotalar oluşturur."
    },
    {
      "myth": "Kentin ortalama erişimi yükselirse herkes kazanır.",
      "truth": "Bir grubun büyük kazancı başkalarının sabit kalan ya da düşen erişimini ortalamada gizleyebilir."
    }
  ],
  "glossary": [
    {
      "term": "Düğüm",
      "definition": "Ağda konumu veya kavşağı temsil eden nokta."
    },
    {
      "term": "Kenar",
      "definition": "İki düğüm arasındaki geçilebilir bağlantı."
    },
    {
      "term": "Erişilebilirlik",
      "definition": "Belirlenen koşullarda fırsatlara ulaşabilme ölçüsü."
    },
    {
      "term": "Süre eşiği",
      "definition": "Bir hedefi erişilebilir saymak için kabul edilen üst süre."
    },
    {
      "term": "Arazi kullanımı",
      "definition": "Konut, hizmet, çalışma ve açık alanların yer seçimi."
    }
  ],
  "bridge": {
    "body": [
      "Şehir ve Bölge Planlama derslerinde ağ çözümlemesine toplu taşıma tarifesi, erişilebilir tasarım, hizmet kapasitesi ve katılım verileri eklenir. Sonuçların dağılımı ve kimin ölçüldüğü açıklanır."
    ],
    "topics": [
      "Coğrafi bilgi sistemleri",
      "Ulaşım planlaması",
      "Kamusal katılım"
    ]
  },
  "quiz": [
    {
      "question": "Köprü hangi büyüklüğü doğrudan değiştirir?",
      "options": [
        "Kuş uçuşu mesafe",
        "Ağdaki bağlantı",
        "Mahalle nüfusu"
      ],
      "answer": 1,
      "explanation": "Öğretim modelinde bir kenar eklenir. Konumlar ve nüfus sabit kalır."
    },
    {
      "question": "Sabit bir ağda süre eşiği artarsa erişen nüfus nasıl değişir?",
      "options": [
        "Azalır",
        "Kesin iki katına çıkar",
        "Aynı kalır ya da artar"
      ],
      "answer": 2,
      "explanation": "Daha önce erişebilenler erişmeye devam eder. Bazıları yeni sınıra dahil olabilir."
    },
    {
      "question": "Erişim eşiğinde iki mahalleden yalnız 400 kişilik olan erişiyorsa toplam 1000 kişinin ne kadarı erişir?",
      "options": [
        "% 40",
        "% 50",
        "% 60"
      ],
      "answer": 0,
      "explanation": "Mahalle sayısını değil, erişen mahalledeki nüfusu toplam nüfusa bölün."
    }
  ],
  next: [
    {
      "href": "demografi-ve-nufus.html",
      "title": "Demografi: Doğurganlık, Yaşam Tablosu, Nüfus Piramidi ve Projeksiyon",
      "why": "Bir göstergenin nüfusun dağılımına göre nasıl değiştiğini incele."
    },
    {
      "href": "yol-bulma-algoritmalari.html",
      "title": "Yol Bulma: Az Adım mı, Az Maliyet mi?",
      "why": "Kavşaklar arasında en kısa süreyi bulan algoritmaları dene."
    }
  ],
  "sources": [
    {
      "title": "OECD/ITF · Benchmarking Accessibility in Cities",
      "url": "https://www.itf-oecd.org/sites/default/files/docs/accessibility-proximity-transport-performance.pdf",
      "note": "Zaman içinde erişim ve yakınlık ayrımı."
    },
    {
      "title": "UN-Habitat · Urban and Territorial Planning",
      "url": "https://unhabitat.org/sites/default/files/download-manager-files/IG-UTP_English.pdf",
      "note": "Planlama ölçeği, kamusal katılım ve kapsayıcılık."
    }
  ],
  "revision": "Aralık 2026"
};
