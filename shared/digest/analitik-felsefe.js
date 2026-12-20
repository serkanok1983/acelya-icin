window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["analitik-felsefe"] = {
  "slug": "analitik-felsefe",
  "title": "Analitik Felsefe: Dil, Mantık ve Kanıt",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Aynı kilidi iki kez açtın. Kaç farklı anahtar kullandın? Frege’nin özdeşlik sorusunu ve Russell’ın teklik koşulunu kapı defterindeki kayıtlarla incele.",
  "hook": "Kapı iki kez açıldı. İki anahtar mı kullanıldı? Atölyede bir paslı, bir de parlak anahtar var. Paslı olanın numarası 17, parlak olanınki 42. Sabah ve öğlen kapı açılmış. Deftere “Birden çok anahtar işe yarıyor” yazmadan önce hangi ayrıntıyı kontrol edersin?",
  "predict": "Öğlen ikinci açılış kaydedilince kaç farklı anahtar saymış olacaksın? Akşam hangi sonuç bu sayıyı artırır?",
  "transfer": {
    "prompt": "Sergide iki fotoğrafın altında “sabah ağı kuran balıkçı” ve “akşam tekneyi bağlayan balıkçı” yazıyor. Bir ziyaretçi o gün en az iki balıkçının çalıştığını söylüyor. Onun çıkarımını nasıl sınarsın?",
    "answer": "İki işi sayabilirim. Aynı kişi ikisini de yapmış olabilir. Fotoğraflardaki kişilerin o gün kullandıkları benzersiz kimlik numaralarını karşılaştırırım. Aynı numara iki tarifin tek kişiye gittiğini gösterir. Bu, iskelede başka kimsenin çalışmadığını kanıtlamaz."
  },
  "bigIdea": "Analitik felsefede bir cümleyi anlamanın yollarından biri onu doğru kılacak koşulları tek tek yazmaktır. “Kapıyı iki kez açtık” derken olayları, “Kapıyı iki anahtarla açtık” derken farklı nesneleri sayarsın. Aynı defterde iki soruya farklı yanıt bulabilirsin.",
  "story": [
    "İlk vardiyada görevli olan kişi kapı defterine “çekmeceden aldığım anahtar” diye yazmış. Öğle vardiyasındaki kişi ise “ustanın bana verdiği anahtar” demiş. İkisi de kilidi açtığına göre atölyenin bir yedeği mi var? Numaraları görmeden yedek anahtar sözü vermek istemiyorsun.",
    "İki satırda da 17 yazdığını fark edince önemli bir bilgi edindin. Ustanın verdiği anahtarla çekmeceden alınanın aynı nesne olduğunu öğrendin. Frege’nin özdeşlik sorusu burada karşına çıkar. Bir nesneyi iki ayrı yoldan tanıyorsan bu yolların aynı nesneye çıktığını öğrenmen dünyaya ilişkin bilgini genişletebilir.",
    "Kapıya bir not asacaksın. “Bu kilidi açan tek anahtar paslıdır.” Russell’ın çözümlemesini denemek için önce kaç adayın olduğunu yaz. İki anahtardan parlak olanı da denemeden notu asar mısın? Akşam 42 de açarsa sabahki kaydı silmen gerekmez. Değişmesi gereken cümle kapıya asmayı düşündüğün nottur.",
    "Usta elini uzatıp “Anahtar!” diye sesleniyor. Sözcüğü duydun, hangi aleti kastettiğini biliyorsun. Karşılık olarak aletin adını tekrarlamak yerine onu uzatıyorsun. Wittgenstein’ın dil oyunlarını incelerken bu kez aynı sözcüğün farklı işlerin içinde nasıl kullanıldığını izle."
  ],
  "core": [
    {
      "heading": "İki kayıt, tek nesne",
      "body": "Her anahtarın kendine özgü bir numarası var. Sabah açan ile öğlen açanın numarası 17 ise iki ifade aynı anahtarı gösteriyor. Frege’nin terimiyle <strong>gönderimleri</strong> aynı. Biri onu sabahki işiyle, öteki öğlenki işiyle tanıtıyor.",
      "more": "Venüs’ü iki kez tanımak",
      "further": "“Sabah yıldızı sabah yıldızıdır” sözünü duyan biri için araştıracak pek bir şey kalmaz. “Sabah yıldızı akşam yıldızıdır” sözü ise gökyüzündeki iki gözlemi birbirine bağlar. Frege’nin terimleriyle iki ifadenin <strong>gönderimi</strong> aynı, nesneyi <strong>sunuş biçimleri</strong> farklıdır. Bu yüzden iki cümlenin bilgi değeri farklı olabilir."
    },
    {
      "heading": "“Tek” sözü ne gerektirir?",
      "body": "Russell’ın çözümlemesini “Bu kilidi açan tek anahtar paslıdır” cümlesine uygula. Kilidi açan en az bir anahtar bul. Başka bir anahtarın açmadığını göster. Son olarak bulduğun anahtarın paslı olup olmadığına bak.",
      "more": "Listeyi nasıl kapatırsın?",
      "further": "İki anahtarın olduğu atölyede ikisini de denemek mümkün. Bir üçüncüsünü bulduğunda önceki gözlemlerin hâlâ doğru olabilir. Teklik hakkında genişleyen liste için yeniden karar vermelisin. Gündelik konuşmada konuşanların hangi listeyi kastettiği çoğu zaman bağlamdan anlaşılır."
    },
    {
      "heading": "Denemenin varsayımları",
      "body": "42 öğlen açtı, akşam açmadı. Defterde yanlış numara mı yazıyor? Kilit arada sıkışmış olabilir mi? Quine’ın bütüncül sınama düşüncesini bu örnekte dene. Başarısızlık, beklediğin sonucu çıkarırken kullandığın birkaç varsayımla birden ilgili olabilir.",
      "more": "Hangi deneyi tekrarlarsın?",
      "further": "17’yi hemen tekrar dene. O da dönmezse kilidin sıkışmış olabileceğini araştır. 17 açarsa 42’nin dişlerine ve öğle kaydına yeniden bak. Bir varsayımı sınarken ötekileri nasıl denetlediğini açıkla."
    },
    {
      "heading": "Sözcükle yapılan iş",
      "body": "Bir çocuk aletin adını öğrenirken “Anahtar” deyip doğru nesneyi gösterir. Bir usta aynı sözcükle yardımcısından aleti ister. İlkinde sözcüğün uygunluğunu işaret edilen nesneden, ikincisinde işin nasıl sürdüğünden anlayabilirsin. Wittgenstein bu tür ortak etkinliklere bağlı dil kullanımlarını <strong>dil oyunları</strong> olarak ele alır.",
      "more": "Bir kuralı hangi kayıt sınar?",
      "further": "“Bu kutudaki her anahtar kilidi açar” diyen birinin savını, kapıyı açmayan tek örnek çürütebilir. Bir tek başarılı deneme bütün kutu için yeterli mi? Kutudaki sayıyı biliyorsan kalanları deneyebilirsin. Kapsamı bütün zamanlara yayılan bir yasada listeyi böyle tüketemezsin. Viyana Çevresi’nde sınanabilirlik üzerine tartışmalar bu güçlüğü de kapsıyordu."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "İki tarif aynı şeyi gösterirse",
        "predict": "Sabah açanla öğlen açanın aynı nesne olduğunu öğrenince hangi yeni bağlantıyı kurarsın?",
        "do": "Öğle kaydında önce okunmayan numarayı, sonra 17’yi seç. Akşam denemesini yapma. Haritada Frege’nin Venüs örneğini oku.",
        "observe": "Açılış sayısı değişmedi. İkinci seçimde iki kaydın aynı anahtardan söz ettiğini biliyorsun. 42’nin çalışıp çalışmadığı hâlâ belirsiz.",
        "explain": "Adları veya tarifleri saymak nesneleri saymaya yetmez. İki tarifin aynı nesneye gittiğini öğrenmek başlı başına bilgi olabilir.",
        "id": "deney-frege-ve-ayni-gonderim"
      },
      {
        "title": "Üç koşulu ayır",
        "predict": "Yalnız 42 açarsa “Kilidi açan tek anahtar paslıdır” cümlesinin hangi parçası aksar?",
        "do": "İki anahtarı sına bölümünde yalnız parlak anahtarı işaretle. Sonra paslı olanı da işaretle. Her durumda başarının hangi anahtara ait olduğunu yaz.",
        "observe": "Önce yalnız parlak anahtar açıyor. Sonra iki anahtar da açıyor. İkinci cümle iki durumda da yanlış kalıyor.",
        "explain": "İlkinde teklik sağlanır ama paslılık koşulu bozulur. İkincisinde paslı bir anahtar açar ama artık tek değildir.",
        "id": "deney-russell-ve-belirli-betimleme"
      },
      {
        "title": "Tutarsız bir kayıt",
        "predict": "Aynı numarayla çelişen iki kayıt görsen önce neyi yeniden denersin?",
        "do": "Kapı defterinde öğleye 42 yaz. Akşam 42’nin açmadığını seç. Haritada Quine’ın savını aç. Başka bir anahtarla yapabileceğin bir deneme öner.",
        "observe": "Aynı anahtarın aynı koşullarda her seferinde aynı sonucu vereceği kabulü bu iki kayıtla bağdaşmıyor.",
        "explain": "Kayıt hatası, kilidin durumu ve anahtarın durumu ayrı ayrı sınanabilir. Çelişki tek başına hatanın yerini belirlemez.",
        "id": "deney-quine-ve-onermelerin-agi"
      }
    ],
    "intro": "<a href=\"#anahtar-kaydi\">Kapı defterini</a> ve <a href=\"#kilit\">iki anahtarın sonuçlarını</a> ayrı ayrı değiştir. Ardından <a href=\"#argumanlar\">argüman haritasında</a> bir itirazı incele."
  },
  "wow": [
    {
      "title": "Tek bir tanık",
      "body": "“En az bir anahtar kapıyı açmaz” sözünü doğrulamak için kaç başarısızlık ararsın? Tek örnek yeter. Sözün içinde “açmaz” geçmesi örnek sayısını artırmıyor."
    },
    {
      "title": "İki ayrı liste",
      "body": "“Masada tek anahtar var” ile “Masada kilidi açan tek anahtar var” cümlelerinde saydığın şeyleri yaz. Masaya işe yaramayan üçüncü bir anahtar koyunca ikinci sayım değişmez."
    },
    {
      "title": "Teklik korunabilir",
      "body": "Paslı anahtarın yerine parlak olan çalışsın. Hâlâ tek bir anahtar kapıyı açar. Bu kez cümlenin yalnızca paslı olma koşulu bozulur."
    }
  ],
  "worked": {
    "title": "İki satırdan yedek anahtar çıkar mı?",
    "prompt": "Defterde iki başarılı açılış var. Sabah satırında 17 yazıyor. Öğle satırındaki numara okunmuyor. Kilit sağlam ve her anahtar her seferinde aynı sonucu veriyor. Yalnız 17 ile 42 var. Bir yedek bulunduğunu söyleyebilir misin?",
    "steps": [
      "Önce kesin bildiğini yaz. Sabah 17 açtı. Demek ki paslı bir anahtar bu kilidi açıyor.",
      "Öğleye 17 yazmayı dene. İki başarılı açılış kaydın var. İkisi de aynı anahtara ait. 42’nin açıp açmadığını hâlâ bilmiyorsun.",
      "Şimdi öğleye 42 yaz. Açılış sayısı yine iki. Bu kez iki ayrı anahtar da açtı. Artık bir yedek var.",
      "İki ihtimali ayırmak için 42’yi dene. Açmazsa öğlen 17 kullanılmış olmalı. Açarsa bir yedek olduğunu bilirsin ama öğlen hangisinin kullanıldığı yine belirsiz kalabilir."
    ],
    "result": "İki açılış kaydı yedek bulunduğunu göstermeye yetmez. Akşam 42’yi deneyerek yedek sorusunu çözebilirsin. Öğlen gerçekte hangi anahtarın kullanıldığını sormak ise ayrı bir araştırma gerektirebilir."
  },
  "misconceptions": [
    {
      "myth": "Analitik felsefe yalnız sembolik mantıktır.",
      "truth": "Kullanım, dil oyunu, bilimsel kanıt ve açıklama da bu geleneğin yöntemleri arasındadır."
    },
    {
      "myth": "Quine’a göre hiçbir gözlem anlamlı değildir.",
      "truth": "Gözlem sınamayı mümkün kılar. Tartışma, gözlemin hangi varsayımı tek başına değiştirebileceği hakkındadır."
    }
  ],
  "glossary": [
    {
      "term": "Gönderim",
      "definition": "Bir ifadenin yöneldiği nesne, kişi veya başka anlamsal değer."
    },
    {
      "term": "Sunuş biçimi",
      "definition": "Frege’de bir gönderimin düşünceye nasıl verildiği."
    },
    {
      "term": "Belirli betimleme",
      "definition": "Bir nesneyi tekil olarak betimleyen ifade."
    },
    {
      "term": "Dil oyunu",
      "definition": "Sözcük kullanımını ve ilgili insan etkinliğini birlikte ele alan kavram."
    },
    {
      "term": "Bütüncül sınama",
      "definition": "Bir gözlemi birbirine bağlı varsayımlar takımıyla karşılaştırma."
    }
  ],
  "bridge": {
    "body": [
      "Mantıkta bir varlık iddiası ile bir teklik iddiasını farklı niceleyicilerle yazabilirsin. Dil felsefesinde aynı soruya geri dönüp konuşanın tekliği açıkça ileri sürüp sürmediğini, yoksa dinleyicinin zaten bildiğini mi varsaydığını tartışabilirsin."
    ],
    "topics": [
      "Dil",
      "Mantık",
      "Bilimsel sınama"
    ]
  },
  "quiz": [
    {
      "question": "Bir defterde “17 açtı, 17 açtı, 42 açmadı” yazıyor. Hangi iki sayıyı raporlarsın?",
      "options": [
        "İki açılış ve bir başarılı anahtar",
        "İki açılış ve iki başarılı anahtar",
        "Üç açılış ve bir başarılı anahtar"
      ],
      "answer": 0,
      "explanation": "Üç denemenin ikisi başarılı. İki başarı da aynı numaraya ait."
    },
    {
      "question": "Kilit yalnız parlak anahtarla açılıyor. “Kilidi açan tek anahtar paslıdır” cümlesinde hangi koşul aksıyor?",
      "options": [
        "Varlık",
        "Teklik",
        "Paslı olma"
      ],
      "answer": 2,
      "explanation": "Bir anahtar var ve başka hiçbiri açmıyor. Bu tek adayın özelliği cümledekiyle uyuşmuyor."
    },
    {
      "question": "Öğle kaydı okunmuyor. Akşam 42 de açtı. Koşullar sabitken hangi soru hâlâ açık?",
      "options": [
        "Yedek var mı?",
        "Öğlen hangi anahtar kullanıldı?",
        "17 bu kilidi açabiliyor mu?"
      ],
      "answer": 1,
      "explanation": "İki anahtarın da işe yaradığını bildiğinde öğlen ikisinden biri kullanılmış olabilir. Hangisinin kullanıldığını gösteren bir kayda ihtiyacın var."
    }
  ],
  "next": [
    {
      "href": "mantik-ve-argumantasyon.html",
      "title": "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      "why": "Gündelik önermeleri ve çıkarımları biçimsel olarak sına"
    },
    {
      "href": "pragmatizm.html",
      "title": "Pragmatizm: Peirce, James ve Dewey",
      "why": "Bir kavramın pratik sonuçları üzerinden nasıl açıklığa kavuştuğuna bak"
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy, Gottlob Frege",
      "url": "https://plato.stanford.edu/entries/frege/",
      "note": "Anlam ve gönderim ayrımı."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Descriptions",
      "url": "https://plato.stanford.edu/entries/descriptions/",
      "note": "Russell’ın varlık ve teklik çözümlemesi ile gündelik kullanıma dayalı itirazları karşılaştır."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Ludwig Wittgenstein",
      "url": "https://plato.stanford.edu/entries/wittgenstein/",
      "note": "Erken ve geç dönem ile dil oyunları."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Vienna Circle",
      "url": "https://plato.stanford.edu/entries/vienna-circle/",
      "note": "Manifesto, mantık ve empirik ölçüt."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Willard Van Orman Quine",
      "url": "https://plato.stanford.edu/entries/quine/",
      "note": "İki Dogma ve doğrulama bütüncülüğü."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "İki anahtar": {
      "at": 914,
      "question": "Kapının üçüncü kez açılmasıyla hangi numara ilk kez başarı hanesine girdi?",
      "description": "Sabah ve öğlen 17, akşam 42 açtı. Üç açılışın ikisini aynı anahtar sağladı. Farklı anahtarların sayısı ancak akşam ikiye çıktı."
    },
    "Yalnız paslı anahtar": {
      "at": 914,
      "question": "İki başarılı kaydın hangi ayrıntısı “tek” sözüyle bağdaşıyor?",
      "description": "Sabah ve öğlen aynı 17 numarası var. Akşam 42 numara denendi ve kapı kapalı kaldı. Bu iki adaydan yalnızca biri açtı."
    }
  },
  "reading": {
    "question": "Kapı iki kez açıldı. İki anahtar mı kullanıldı?",
    "intro": "Atölyede bir paslı, bir de parlak anahtar var. Paslı olanın numarası 17, parlak olanınki 42. Sabah ve öğlen kapı açılmış. Deftere “Birden çok anahtar işe yarıyor” yazmadan önce hangi ayrıntıyı kontrol edersin?",
    "lens": "Her denemeden sonra sağdaki kayda bak. Aynı numara yeniden göründüğünde alttaki iki sayaçtan hangisi ilerliyor? Akşam 42 numaranın ne yaptığına dikkat et.",
    "practice": "Kapı defterindeki eksik bilgiyi tamamla",
    "takeaway": "Sabah ve öğlen kapı iki kez açıldı ama iki kayıtta da 17 yazıyordu. “Bir anahtar açtı” demek için bu yeter. “Tek anahtar açtı” diyebilmek için listedeki öteki adayın ne yaptığını da bilmen gerekir. Bir cümleyi sınarken önce neyi saydığını, sonra hangi adayları kapsadığını söyle."
  }
};
