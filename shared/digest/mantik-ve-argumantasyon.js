window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mantik-ve-argumantasyon"] = {
  "predict": "Kıyıdan gördüğün ışığa göre hangi denemeyi eleyebilirsin? Alarmın çalıp çalmadığına karar vermek için bu yeter mi?",
  "transfer": {
    "prompt": "Kütüphane görevlisi “Ayırtılan her kitabın sırtına bir yıldız yapıştırıyoruz” diyor. Yıldızlı bir kitap gördün. Kitabın ayırtıldığını söyleyebilmek için hangi ek kural gerekir? O kural yoksa bir karşı örnek kur.",
    "answer": "Örneğin yeni gelen kitaplara da yıldız yapıştırılıyor olabilir. Henüz kimsenin ayırtmadığı yeni bir kitapta yıldız olması ilk kurala uyar. Sonucu çıkarabilmem için “Yıldız taşıyan her kitap ayırtılmıştır” kuralını da bilmem gerekir."
  },
  "slug": "mantik-ve-argumantasyon",
  "title": "Mantık ve Argümantasyon: Biçim, Kanıt ve Paradoks",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Limanın ışığı yandığında alarm çalmış mıdır? Kuledeki iki denemeyi karşılaştır. Bir kuralı tersine çevirince hangi olasılığın elendiğini bul.",
  "hook": "Kıyıdan ışığı gördün. Alarmın çaldığını söyleyebilir misin? Limandaki alarm çalarsa kulenin ışığı mutlaka yanıyor. Görevli de bir düğmeye basıp aynı ışığı yakabiliyor. Bulunduğun yerden sesi duyamıyor, yalnız ışığı görebiliyorsun.",
  "bigIdea": "Bir <strong>argüman</strong>, dayanak olarak sunduğun cümlelerden bir sonuca geçer. Bu dayanaklara <strong>öncül</strong> denir. Tümdengelimde öncüllerin hepsi doğruyken sonuç yanlış olamıyorsa çıkarım geçerlidir.",
  "story": [
    "Sabah vardiyasında görevli gece kaydına “Işık yandı” diye yazdı. Bir arkadaşı bunu okudu ve “Demek ki alarm çalmış” diye ekledi. O sırada limana giren gemi gerçekten de alarmı çalıştırmıştı. İkinci cümle doğru çıktı. Peki ilk cümle bunu söylemek için yeterli miydi?",
    "Ertesi gece bakım ekibi düğmeyi denedi. Işık aynı parlaklıkta yandı. Alarmın sesi hiç duyulmadı. İki geceyi aynı deftere yazarsan ilk sütunda iki kez “yandı”, ikincisinde bir kez “çaldı”, bir kez “çalmadı” okursun. İkinci gece, ilk gece yapılan çıkarımdaki boşluğu açığa çıkardı.",
    "Bu kez defterin bir satırında “Işık hiç yanmadı” yazsın. Alarmın çaldığını varsay. Kural gereği ışık yanmış olurdu. Oysa satır bununla çelişiyor. Artık görevlinin ne yaptığını öğrenmeden de alarmı eleyebilirsin. Bu geriye doğru akıl yürütme biçimine <em>modus tollens</em> denir.",
    "Limanı bir okuma kulübüyle değiştirdiğinde aynı sınama işine yarar. Her üye en az bir kitap okumuş olabilir. O hâlde ortak bir kitapları var mıdır? Herkesin başka kitap seçtiği bir liste yaz. Kuledeki ikinci denemenin işini şimdi listenin kendisi görüyor."
  ],
  "core": [
    {
      "heading": "Kural hangi durumu eler?",
      "body": "“Alarm çalarsa ışık yanar” kuralı, alarmın çaldığı ama ışığın sönük kaldığı durumu eler. Alarm sessizken ışığın durumunu açık bırakır. Bu yüzden <strong>ışığı görmek</strong>, alarmın çaldığını göstermeye yetmez.",
      "more": "Koşulu simgelerle oku",
      "further": [
        "“Alarm çalıyor” yerine p, “ışık yanıyor” yerine q yaz. p → q ifadesi “p ise q” diye okunur. Klasik doğruluk tablosunda yalnız p doğru (D), q yanlış (Y) iken bu koşul yanlıştır. Gündelik konuşmada “ise” sözüyle ayrıca bir neden ilişkisi kastetmiş olabiliriz. Tabloda o ilişkiyi sınamıyoruz.",
        "İki önerme için dört, üç önerme için sekiz satır gerekir. Her biri iki değer alabilen n önerme için 2ⁿ satır vardır. Bir formül her satırda doğruysa totoloji, her satırda yanlışsa çelişki, bazı satırlarda doğruysa olumsal önermedir."
      ]
    },
    {
      "heading": "Sonucu yanlış yapmayı dene",
      "body": "Kural doğru, ışık yanıyor ama alarm sessiz. Görevli düğmeye bastığında üçü de gerçekleşebilir. Böylece iki öncülü koruyup “Alarm çaldı” sonucunu çürüten bir <strong>karşı model</strong> buldun.",
      "more": "Doğruluk ile sağlamlığı ayır",
      "further": [
        "Peki alarm gerçekten çalmışsa? Sonuç bu kez doğrudur. Aynı öncüllerle sonucun yanlış olduğu durumu hâlâ kurabiliyorsun. Geçerlilik, bu tek gecedeki olgulardan daha fazlasını ister.",
        "“Bütün kuşlar uçar. Penguen bir kuştur. Öyleyse penguen uçar.” Çıkarım geçerli, ilk öncül yanlış. Geçerli bir argümanın bütün öncülleri gerçekten doğruysa argüman <strong>sağlamdır</strong>."
      ]
    },
    {
      "heading": "Sönük lambadan geriye git",
      "body": "Işık sönükken alarmın çaldığını varsay. Kural, lambanın yanmasını gerektiriyor. Bu, gözleminle çelişiyor. Kuralı ve gözlemi doğru kabul ettiğin için varsayımdan vazgeçersin. Alarm çalmadı.",
      "more": "Evrik, karşıt ters ve kanıt",
      "further": [
        "¬ işareti olumsuzluk bildirir. “Işık yanmıyorsa alarm çalmıyordur” önermesi ¬q → ¬p biçiminde yazılır. Buna koşulun karşıt tersi denir. İlk kuralla aynı satırı eler. “Işık yanıyorsa alarm çalıyordur” ise evriktir. q → p yazılır ve başka bir satırı eler.",
        "Stoacı Khrysippos’un üzerinde çalıştığı çıkarım biçimlerinden ikisini burada deneyebilirsin. p → q ve p kabul edilirse q çıkar (modus ponens). p → q ve ¬q kabul edilirse ¬p çıkar (modus tollens). İkincisini kanıtlamak için geçici olarak p varsay. İlk biçimle q elde edersin. ¬q da elinde olduğundan çelişki çıkar. Alt kanıtı kapatıp ¬p yaz. Artık p varsayımına bağlı q satırını tek başına kullanamazsın."
      ]
    },
    {
      "heading": "Cümlede “her” sözcüğünü ara",
      "body": "Bir üyeye okuduğu kitabı sorup sonra diğerine geçiyorsun. İki üye farklı adlar söyleyebilir. Herkesin okuduğu ortak bir kitap arıyorsan tek bir kitap seçip o kitabı bütün üyelere sorman gerekir.",
      "more": "Niceleyicilerin sırasını değiştir",
      "further": [
        "O(x,y) ifadesi “x kişisi y kitabını okudu” anlamına gelsin. ∀ “her”, ∃ “en az bir” demektir. ∀x ∃y O(x,y) yazdığında her kişi için ayrı kitap seçebilirsin. ∃y ∀x O(x,y) yazdığında aynı kitabın herkese uyması gerekir. Ortak kitap varsa ilk koşul kendiliğinden sağlanır. Tersi için iki ayrı okur ve iki ayrı kitap yeterli bir karşı model verir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk üç deneyde ışığı anlatan koşulun yönünü izle. <a href=\"#ortak-kitap-atolyesi\">Okuma kulübünde</a> aynı sınamayı bu kez bir kitap listesiyle yap. Son deneyde sonsuz sayıda adımın sonsuz süre gerektirdiği iddiasını denetle.",
    "experiments": [
      {
        "title": "İki koşul aynı satırı mı eliyor?",
        "predict": "İlk kuralla evriği dört satırdan kaçında aynı sonucu verir? Kuralın karşıt tersi için kaç satır bekliyorsun?",
        "do": "İlk sekmede <strong>Evrik (tuzak)</strong> düğmesini seç. İki formülün değerlerinin ayrıldığı satırları bul. Ardından <strong>Karşıt ters</strong> düğmesini seç.",
        "observe": "Evrikte 2. ve 3. satırlarda sonuçlar ayrılıyor. İki formül dört satırın ikisinde aynı değeri alıyor. Karşıt terste dört satır da uyuşuyor.",
        "explain": "İlk kural alarmın çalıp ışığın yanmadığı 2. satırı, evriği ise yalnız düğmenin çalıştığı 3. satırı yasaklıyor. Karşıt ters yine 2. satırı yasaklıyor.",
        "id": "deney-evrik-bir-tuzak-mi"
      },
      {
        "title": "Işık bir öncül olduğunda",
        "predict": "Kuralı koruyup “Işık yanıyor” yerine “Işık sönük” dersen alarmı hangi yönde çıkarabilirsin?",
        "do": "İkinci sekmenin hazır biçimlerinde <strong>Sonucu doğrulama</strong> ile <strong>Modus tollens</strong> seçeneklerini karşılaştır. Her seferinde öncüllerin tümünün doğru olduğu satırları ara.",
        "observe": "İlk biçimde 3. satır bir karşı model. İkincisinde bütün öncüller yalnız 4. satırda doğru ve o satırda sonuç da doğru.",
        "explain": "Üçüncü satırda alarm sessiz olduğu hâlde ışık yanıyor. Dördüncüde ışık sönük ve alarm sessiz. Işık sönükken alarmın çaldığı ikinci satır ilk öncüle zaten aykırı.",
        "id": "deney-karsi-modeli-yakala"
      },
      {
        "title": "Hangi satır artık kullanılamaz?",
        "predict": "Alarm çaldı diye varsayıp ışığın yandığını kanıtladın. Varsayımı geri çekince ışığın yandığını yine savunabilir misin?",
        "do": "Üçüncü sekmede <strong>Modus tollens</strong> görevini seçip çözümü aç. Formüle q yaz. Tekrar kuralını seç, dayanak olarak 4 gir ve satırı ekle.",
        "observe": "Dördüncü satırda q var. Fakat o satır kapanmış bir alt kanıtın içinde kaldığı için yeni satır kabul edilmiyor.",
        "explain": "Dördüncü satırın dayanağı geçici p varsayımıydı. Çelişkiyle birlikte bu varsayımı bıraktın. Dışarıya taşıyabildiğin sonuç ¬p oldu.",
        "id": "deney-kanit-yalan-soyleyemez"
      },
      {
        "title": "Sonsuz adım ne kadar sürer?",
        "predict": "Akhilleus saniyede 10 metre, kaplumbağa 5 metre gidiyor. Kaplumbağa 90 metre öndeyse aradaki fark ne zaman kapanır?",
        "do": "Paradokslar sekmesinde Akhilleus bölümünü aç. Kaplumbağanın hızını 5 m/s yap. Toplam yolu ve buluşma süresini oku. Sonra hızı 10 m/s yap.",
        "observe": "İlk denemede buluşma 18 saniye sonra, başlangıçtan 180 metre ileride gerçekleşiyor. Hızları eşitlediğinde aradaki 90 metre hiç kapanmıyor.",
        "explain": "İlk denemede her saniye 5 metre kazanılıyor. 90 ÷ 5 = 18 saniye. Yolu 90, 45, 22,5 metre diye giderek küçülen sonsuz parçaya ayırmak toplamı değiştirmiyor.",
        "id": "deney-sonsuz-asama-sonlu-yol"
      }
    ]
  },
  "wow": [
    {
      "title": "Tek karşı model yeter",
      "body": "Bin gecede alarm çalmış ve ışık yanmış olabilir. Düğmeyle ışığın yandığı tek bir gece bile “Işık yanarsa mutlaka alarm çalmıştır” iddiasını çürütür."
    },
    {
      "title": "“Veya” iki seçimi de kapsayabilir",
      "body": "Çayına şeker veya bal katabileceğin söylendi. İkisini birden katmak yasak mı? p ∨ q yazımı buna izin verir. Yalnız birini seçmek zorundaysan p ↔ ¬q yazarak ikisinin birlikte doğru olduğu satırı da dışarıda bırakırsın."
    },
    {
      "title": "Kendi doğruluğunu sorgulayan cümle",
      "body": "“Bu cümle yanlıştır” cümlesini doğru kabul edersen yanlış olduğu, yanlış kabul edersen doğru olduğu çıkar. Paradokslar bölümünde bu çıkmazı çözmek için dilin hangi özelliğinden vazgeçilebileceğini araştır."
    }
  ],
  "worked": {
    "title": "Görevlinin raporuna ne yazılır?",
    "prompt": "Saat dokuzda ışık yanıyor, onda sönük. İki anda da alarm çalarsa ışığın yanacağını biliyorsun. Raporun “Alarm çalıyor mu?” sütununa her iki saat için ne yazarsın?",
    "steps": [
      "Dokuzda alarmın çaldığını düşün. Kural ışığın yanmasını gerektiriyor ve gözlem bunu doğruluyor.",
      "Şimdi aynı saatte yalnız görevlinin düğmeye bastığını düşün. Işık yine yanıyor. İki olay gözlemden ayırt edilemiyor.",
      "Onda alarm çalsaydı ışık yanardı. Işık sönük olduğuna göre bu olasılığı ele."
    ],
    "result": "Dokuz için “Belirsiz”, on için “Hayır” yaz. İlk kayıtta alarmın çaldığını kanıtlayamadın. Sessiz kaldığını da kanıtlayamadın."
  },
  "misconceptions": [
    {
      "myth": "Sonuç doğru çıktıysa çıkarım geçerlidir.",
      "truth": "Düğmenin ışığı tek başına yakabildiği bir limanda, alarmın gerçekten çaldığı gece bile ışığa bakarak yapılan çıkarımın bir karşı modeli var."
    },
    {
      "myth": "Alarm çalmadıysa ışık kesinlikle sönüktür.",
      "truth": "Kural, alarmın sustuğu durumlarda ışığı serbest bırakıyor. Düğmeye basılmış olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Geçerlilik",
      "definition": "Tüm öncüller doğruyken sonucun yanlış olduğu bir durumun bulunmaması."
    },
    {
      "term": "Sağlamlık (argüman)",
      "definition": "Geçerli bir argümanın bütün öncüllerinin de doğru olması."
    },
    {
      "term": "Karşı model",
      "definition": "Öncüllerin hepsini doğru, sonucu yanlış yapan durum."
    },
    {
      "term": "Totoloji",
      "definition": "Doğruluk tablosunun her satırında doğru olan formül. Örneğin p ∨ ¬p bir totolojidir."
    },
    {
      "term": "Gerektirme (⊨)",
      "definition": "İlk önermenin doğru olduğu her durumda ikinci önermenin de doğru olması."
    },
    {
      "term": "Maddi koşul (→)",
      "definition": "p → q koşulu yalnız p doğru, q yanlışken yanlıştır."
    },
    {
      "term": "Alt kanıt",
      "definition": "Bir varsayıma bağlı adımların bulunduğu kanıt bölümü. Kapandıktan sonra içindeki bir satır tek başına kullanılamaz."
    },
    {
      "term": "Safsata",
      "definition": "İkna edici görünebilen hatalı akıl yürütme. Koşulun sonucunu doğrulayarak ön bölümünü çıkarmak bir örnektir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir matematik kanıtında hangi varsayımı kullandığını işaretle. Sonra iddianın tersini yazıp ona bir karşı model ara. Bir yönü kanıtladığında ters yönün de geçerli olduğunu nasıl sınarsın?",
      "Bir bilgisayar programının tüm girdileri için verilen bir güvenceyi düşün. Bir tek girdide koşullar sağlanıp beklenen çıktı elde edilemiyorsa bu girdi, genel güvenceye karşı bir örnektir."
    ],
    "topics": [
      "Yüklem mantığı",
      "Sağlamlık ve tamlık",
      "Gödel'in eksiklik teoremleri",
      "Modal mantık",
      "Kanıt kuramı",
      "SAT ve otomatik kanıt",
      "Belirsizlik ve doğruluk kuramları"
    ]
  },
  "quiz": [
    {
      "question": "Bilet okunduğunda kapı açılıyor. Kapının açık olması hangi durumda bilet okunduğunu kanıtlamaz?",
      "options": [
        "Kapı yalnızca bilet okununca açılıyorsa",
        "Görevli kapıyı anahtarla da açabiliyorsa",
        "Biletsiz açılması imkânsızsa"
      ],
      "answer": 1,
      "explanation": "Anahtarla açılan kapıda gözlem doğru, “Bilet okundu” sonucu yanlış olabilir."
    },
    {
      "question": "“Yağmur yağarsa avlu ıslanır” öncülü doğru ve avlu kuru. Hangi sonuç zorunlu?",
      "options": [
        "Yağmur yağmadı.",
        "Avlu başka yolla ıslanamaz.",
        "Avlunun üstü kapalı."
      ],
      "answer": 0,
      "explanation": "Yağmur yağsaydı avlu ıslanırdı. Kuru avlu bu olasılığı eliyor."
    },
    {
      "question": "Her takımın en az bir kaptanı var. Bütün takımların ortak kaptanı olduğu iddiasına hangi liste karşı örnek verir?",
      "options": [
        "İki takımın da tek kaptanı Ece.",
        "Bir takımın kaptanı yok.",
        "İlk takımın tek kaptanı Ece, ikincininki Ali."
      ],
      "answer": 2,
      "explanation": "Son listede her takımın kaptanı var ama iki takımı da yöneten kimse yok. Kaptansız takım ise öncülü bozardı."
    }
  ],
  "next": [
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları Laboratuvarı",
      "why": "Alarm ve düğmeyi bir VEYA kapısına bağlayıp çıkışın ne zaman yandığına bak."
    },
    {
      "href": "anlambilim-ve-edimbilim.html",
      "title": "Anlambilim ve Edimbilim: Anlam İlişkileri, Frege, Kapsam, Grice, Söz Edimleri",
      "why": "Bir konuşmada ima edilenle söylenenden zorunlu olarak çıkan sonucu ayır."
    },
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Bir iddiayı destekleyen kanıtın hangi durumlarda kesin sonuca yetmediğini incele."
    },
    {
      "href": "ispat-yontemleri.html",
      "title": "İspat Yöntemleri: Doğrudan, Karşıt Ters, Çelişki ve Tümevarım",
      "why": "Karşıt ters kullanarak kanıt kur ve hatalı bir satırın hangi varsayıma dayandığını bul."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Classical Logic",
      "url": "https://plato.stanford.edu/entries/logic-classical/",
      "note": "Geçerlilik tanımını, önerme dilini ve doğal çıkarımla kanıtın tabloyla ilişkisini inceleyebilirsin (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Ancient Logic",
      "url": "https://plato.stanford.edu/entries/logic-ancient/",
      "note": "Aristoteles'in kıyas kuramı ve on dört geçerli kip, Eubulides'in paradoksları, Khrysippos'un beş kanıtlanamazı ve Stoacıların dışlayıcı “veya”sı, Philon'un ve Diodoros'un koşul tanımları (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Natural Deduction Systems in Logic",
      "url": "https://plato.stanford.edu/entries/natural-deduction/",
      "note": "Varsayımı hangi adımda kullanabildiğini ve alt kanıtı ne zaman kapattığını örnekler üzerinden izle (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Fallacies",
      "url": "https://plato.stanford.edu/entries/fallacies/",
      "note": "Sofistik Çürütmeler'deki on üç tür, Locke'un ad hominem'i, Hamblin'in 1970 eleştirisi ve pragma-diyalektik yaklaşım (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Liar Paradox",
      "url": "https://plato.stanford.edu/entries/liar-paradox/",
      "note": "Tarski'nin dil hiyerarşisi, Kripke'nin 1975 kısmi doğruluk yüklemi, Priest'in diyaleteizmi ve intikam sorunu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kıyıdan ışığı gördün. Alarmın çaldığını söyleyebilir misin?",
    "intro": "Limandaki alarm çalarsa kulenin ışığı mutlaka yanıyor. Görevli de bir düğmeye basıp aynı ışığı yakabiliyor. Bulunduğun yerden sesi duyamıyor, yalnız ışığı görebiliyorsun.",
    "lens": "Aynı kuleyi iki ayrı denemede izle. Solda alarm çalıyor, sağda sessiz. Hangi denemenin ışığı kıyıdan gördüğün ışıkla uyuşuyor?",
    "practice": "Kuledeki dört olasılığı ele",
    "takeaway": "Işığı yakmanın iki yolu var. Bu yüzden yanan lamba alarmın çaldığını kanıtlamıyor. Sönük lamba ise alarmın çalmadığını gösteriyor. Başka bir iddiayı sınarken de bütün öncülleri doğru tutup sonucu yanlış yapmayı dene. Bunu bir kez bile başarabilirsen çıkarım geçersizdir."
  },
  "moments": {
    "Işık sönük": {
      "at": 800,
      "question": "Sağdaki denemede iki kaynak da kapalı. Soldaki hangi ayrıntı alarmın çaldığı olasılığını eliyor?",
      "description": "Solda alarmdan kuleye giden çizgi parlak ve fener denizi aydınlatıyor. Sağdaki karanlık kule gözleme uyuyor."
    },
    "Işık yanıyor": {
      "at": 800,
      "question": "Sağdaki kulenin ışığı hangi yoldan yandı? Alarmın çaldığını kesin olarak söylemek için neden bir kayıt daha gerekir?",
      "description": "Sol denemede yalnız alarm çalıştı. Sağda yalnız düğme işledi. İki kule de denizi aydınlatıyor."
    }
  }
};
