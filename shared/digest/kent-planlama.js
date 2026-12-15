window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kent-planlama"] = {
  "predict": "Ev ile okul arasında doğuya doğru 524 birim var. Seçtiğin köprü için kuzeye ve güneye kaç birim eklersin? Yürüyüşün toplam uzunluğu ne olur?",
  "transfer": {
    "prompt": "Kütüphaneye yürüyüş 900 metre. Yeni bir geçit yolu 720 metreye indiriyor. Dakikada 75 metre yürüyen biri için on dakikalık erişim nasıl değişir? Geçitte bir dakika beklerse sonucun değişir mi?",
    "answer": "Eski yol 900/75 = 12 dakika. Yeni yol 720/75 = 9,6 dakika, yani 9 dakika 36 saniye. Bekleme yoksa yetişir. Bir dakika beklerse 10 dakika 36 saniye gerekir ve yine eşiğin dışında kalır."
  },
  "slug": "kent-planlama",
  "title": "Bir Şehirde Kim Nereye Ulaşır?",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 22,
  "tagline": "Yeni bir köprü okul yolunu 12 dakika kısaltıyor. Neden bazı saatlerde okula yetişen kişi sayısı aynı kalıyor? Köprüyü aç, kapının kapanış saatini değiştir.",
  "moments": {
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
  "hook": "Sabah pencereyi açtığında okulun bahçesini görebiliyorsun. Zil çalmadan yetişmek içinse önce okuldan uzaklaşman gerekiyor. Aranızdaki nehrin tek köprüsü kuzeyde. Yeni bir köprüye yer seçsen onu nereye koyardın?",
  "bigIdea": "Haritada iki noktanın arasını ölçmek yakınlığı gösterir. <strong>Erişilebilirlik</strong> için bir adım daha gerekir. Hangi yollar açık, onları kimler kullanabiliyor ve hedefe varmak için ne kadar zaman var? Aynı köprü bir mahallenin yürüyüşünü kısaltırken ötekinin yolunu hiç değiştirmeyebilir.",
  "story": [
    "Okulun önüne kadar yürüyüp geldiğinde başladığın yerle aynı hizadasın. Kuzeye doğru çıktığın 168 birimle güneye yürüdüğün 168 birim, son konumunu hesaplarken birbirini götürür. Oysa yürüdüğün yolu hesaplarken ikisini de sayarsın. Çizimde göğüs hizanda bir adım sayacı taşısaydın, dönüşte sayılar geriye gitmezdi.",
    "Şimdi bir şehir plancısının masasındasın. Bir velinin “Yeni köprüyle on iki dakika kazandık” dediğini duyuyorsun. Bir raporda ise okula on sekiz dakikada erişenlerin sayısının değişmediği yazıyor. İkisi de doğru olabilir. Bu kez iki mahallenin yürüyüş sürelerini ayrı ayrı kaydedip raporun nerede sınır çizdiğine bak."
  ],
  "core": [
    {
      "heading": "Evden okula giden yolu parçalara ayır",
      "body": "Haritadaki kavşaklar birer <strong>düğüm</strong>, geçilebilen sokaklar birer <strong>kenar</strong> olsun. Sarı parçaları topladığında doğuya doğru 177 + 170 + 177 = 524 birim ilerlersin. Kuzeydeki köprüye çıkmak ve geri dönmek iki mavi parça daha ekler.",
      "formula": "Eski yol = 524 + 168 + 168 = 860 birim",
      "formulaNote": "Çizimdeki uzunlukların birimiyle atölyedeki dakika değerleri ayrı örneklere aittir.",
      "more": "Aynı hizaya dönünce iki yol neden birbirini götürmez?",
      "further": "Kuzeye 168 birim gidip güneye 168 birim dönünce başlangıçtaki hizana gelirsin. Kuzey yönündeki net yer değiştirmen sıfır. Ayakkabın ise bu sırada 336 birim yol aldı. Şimdi her sokağa uzunluğu yerine yürüme süresini yaz. Bir rotanın süresini de aynı biçimde parçaları toplayarak bulursun."
    },
    {
      "heading": "Aynı okul, iki başlangıç noktası",
      "body": "Şimdi ayrı bir mahalle haritasına geç. Batı’dan meydana 6, Doğu’dan meydana 12 dakika yürü. Meydandan okula 5 dakika daha ekle. Doğu’dan okula doğrudan 5 dakikalık bir köprü açıldığında kısa yol oradan başlar. Batı’dan köprüye ulaşmak içinse önce meydandan geçmen gerekir."
    },
    {
      "heading": "Sınırı bir dakika oynat",
      "body": "Okula varmak için tanınan süreye <strong>eşik</strong> diyelim. Eşik 11 dakikaysa tam 11 dakikada gelenleri de say. Mahallelerin nüfusları farklı olduğundan zamanında varanların sayısını bulurken her mahallede yaşayan kişi sayısını kullan.",
      "more": "Kimleri aynı kabul ettik?",
      "further": "Her mahallede herkesin aynı noktadan aynı hızla yola çıktığını varsaydık. Daha yavaş yürüyen bir öğrenci ya da asansör bekleyen biri bu sürede yetişemeyebilir. Böyle bir durumda her grup için varış süresini yeniden ölçmeden sonuçları herkese genelleyemeyiz."
    }
  ],
  "lab": {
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
  "wow": [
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
  "reasoning": [
    {
      "title": "İki harita, iki kullanıcı",
      "example": "Nehir üzerindeki yeni geçidin iki ucunda da merdiven var. Bir mahalle sakini geçitten yürüyerek okula 5 dakikada varıyor. Tekerlekli sandalye kullanan komşusu ise 17 dakikalık eski güzergâhı kullanabiliyor.",
      "prompt": "10 dakikalık okul erişimini tek bir haritayla göstermek kimin deneyimini gizler? İkinci haritayı nasıl kurarsın?",
      "model": "Köprüyü herkese açık saymak merdiveni kullanamayan kişinin yolunu kısa gösterir. Önce her kullanıcı için geçebildiği bağlantıları işaretlerim. Rampasız köprüyü ikinci ağdan çıkarınca süre 17 dakikaya yükselir. İki süreyi birlikte yayımlamak farkı görünür kılar."
    }
  ],
  "worked": {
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
      "question": "Yeni köprü açıldığında Doğu’dan okula yürüyüş 17 dakikadan 5 dakikaya indi. 18 dakikalık eşikte Doğu’da okula erişenlerin oranı ne oldu?",
      "options": [
        "%0’dan %100’e çıktı.",
        "%100’de kaldı.",
        "%40’ta kaldı."
      ],
      "answer": 1,
      "explanation": "Doğu’nun 400 sakini de her iki yoldan 18 dakika içinde varabiliyor. Hepsi 12 dakika kazandı."
    },
    {
      "question": "Batı’da 600 kişi 11 dakikada, Doğu’da 400 kişi 5 dakikada varıyor. İki mahalleye 10 dakika verirsen nüfusun yüzde kaçı yetişir?",
      "options": [
        "%60",
        "%50",
        "%40"
      ],
      "answer": 2,
      "explanation": "Yalnızca Doğu yetişiyor. 400 kişiyi toplam 1.000 kişiye böl."
    },
    {
      "question": "Köprü açıkken Doğu’dan gelenler yola çıkmadan 3 dakika bekliyor. Batı’dan kimse beklemiyor. Hangi eşikte iki mahalle de yetişir?",
      "options": [
        "11 dakika",
        "8 dakika",
        "10 dakika"
      ],
      "answer": 0,
      "explanation": "Doğu’nun süresi 5 + 3 = 8 dakika. Batı hâlâ 11 dakikaya ihtiyaç duyuyor. Tam 11 dakikada gelenler de sayılıyor."
    }
  ],
  "next": [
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir köprü yolu kısalttığı hâlde okula yetişenlerin sayısı nasıl aynı kalır?",
    "intro": "Okula giden iki yolu karşılaştır. Önce evle okulun arasını düz bir çizgiyle birleştir. Sonra yürüyebildiğin sokakları izle. Nehrin kıyısına geldiğinde köprünün yeri, hangi saatte varacağını belirleyebilir.",
    "lens": "Öğrenci köprünün ortasına geldiğinde dur. Alttaki cetvelde doğuya ve kuzeye yürüdüğü parçaları bul. İki yolda da aynı kalan uzunluk hangisi?",
    "practice": "Kapının kapanış saatini sen belirle",
    "takeaway": "Köprü Doğu’dan yürüyüşü 17 dakikadan 5 dakikaya indirdi. 18 dakika tanırsan herkes eski yoldan da yetişiyordu. Bir ulaşım kararını değerlendirirken kimin kaç dakika kazandığını ve hangi saatte kimlerin yetişebildiğini birlikte göster."
  }
};
