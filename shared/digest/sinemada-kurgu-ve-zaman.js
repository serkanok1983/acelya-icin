window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sinemada-kurgu-ve-zaman"] = {
  "slug": "sinemada-kurgu-ve-zaman",
  "predict": "Yolcu kapağı kaldırdığı anda anahtarı en son kimin tuttuğunu söyleyebilecek misin? Hangi görüntüyü daha önce görmen gerekir?",
  "transfer": {
    "prompt": "Koşucuyu pistten ayrılırken görüyoruz. Son planda aynı anı tribünden izliyoruz. Bu kez pistin kenarında yerde yatan bir arkadaşını da görüyoruz. İlk yorumun nasıl değişebilir?",
    "answer": "İlkinde yarışı bıraktığını düşündüm. Geniş açıdan aynı ayrılışı izleyince arkadaşına yardım etmeye koştuğunu da düşünebilirim. İki kez pistten ayrıldığını söylemeden önce hareketin başlangıcını ve tribündeki kişilerin tepkilerini eşleştiririm."
  },
  "title": "Sinemada Kurgu ve Zaman",
  "field": "Sinema",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Yolcu boş bir kutu buldu. O anda sen ondan fazla ne biliyorsun? Üç planın yerini değiştir, sonra iki ayrı yerdeki saatleri karşılaştır.",
  "hook": "Kurgucu sana üç parça film uzatıyor. Parçaların üzerindeki saatleri değiştiremezsin. Yalnızca sıralarını değiştirebilirsin. Bir yolcunun bilmediği şeyi seyirciye ne zaman göstereceksin?",
  "bigIdea": "Bir plandaki saat <strong>olay zamanını</strong> gösterir. O planı filmin başında mı, sonunda mı gördüğün ise <strong>anlatma sırasına</strong> bağlıdır. Kurgu masasında saati 18.00’de duran görüntüyü sona taşıdığında görevlinin davranışı aynı kalır. Seyircinin boş kutuya bakarken bildikleri değişir.",
  "story": [
    "Bir pencerenin önünde durmuş yolcuyu izliyorsun. Kutuyu açıyor, elini cebine götürüyor, arkasına bakıyor. İlk izleyişte onunla birlikte etrafı tarıyorsun. Şimdi bu üç hareketin başına, kapı görevlisinin kutudan anahtarı aldığı beş saniyeyi ekle.",
    "İkinci izleyişte elin cebe gitmesini beklerken koridora bakabilirsin. Görevli henüz uzaklaşmamışsa yolcu ona yetişebilir. Yolcunun bir sonraki davranışına ilişkin bu beklentinin doğması için kurgucu yüz ifadesinde tek kareyi bile değiştirmedi.",
    "Bu kez görevlinin olduğu planı ikiye ayır. Kutuyu açışını başta, avucundaki anahtarı sonda göster. Seyirci bir kişiden kuşkulanabilir ama elin ne aldığını ancak sonradan görür. Kurguda bir planın nerede bittiği de öteki planın nereye yerleştiği kadar söz sahibidir."
  ],
  "core": [
    {
      "heading": "Önce ne oldu, önce ne gördün?",
      "body": "17.40, 18.00, 18.20. Saatler ilerliyorsa bu üç plan <strong>kronolojik</strong> sırada. Önce 18.20’yi gösterip 17.40’a geçersen bir <strong>geri dönüş</strong> kurarsın. Seyirci, sonucu öğrendikten sonra nedenini aramaya başlar.",
      "more": "Geri dönüş kimin anısı?",
      "further": "Yolcu, bakıcının anahtarı bıraktığını görmemiş olabilir. Filmin geçmişi göstermesi, yolcunun o ânı hatırladığını kanıtlamaz. Bir bakış, bir anlatıcı sesi veya kişinin o sırada orada olduğunu gösteren başka bir plan ara."
    },
    {
      "heading": "Kırk dakika bir kesmeye sığar",
      "body": "Dolu kutudan doğrudan boş kutuya geçtiğinde kırk dakika atlanır. Bu boşluğa <strong>elips</strong> denir. Anahtarın artık orada olmadığını görürsün. Kim aldı, nereye götürdü? Bunu gösterecek planı kurgu dışında bıraktın."
    },
    {
      "heading": "İki yerde aynı anda mı?",
      "body": "Bir kurye köprüden geçiyor. Bir görevli iskele kapısını kapatıyor. Yeniden kuryeye dönüyoruz. İki eylem arasında gidip gelen bu <strong>paralel kurgu</strong> bir yarış duygusu uyandırabilir. Saatler uyuşmazsa bu yorumu gözden geçir.",
      "more": "Ya arada otuz yıl varsa?",
      "further": "Eski bir vapura binenlerle bugün aynı iskelede bekleyenleri sırayla gösterebilirsin. Aynı basamağa uzanan ayaklar iki dönemin ulaşım alışkanlıklarını karşılaştırmana yardım eder."
    },
    {
      "heading": "Bir hareket kaç kez oldu?",
      "body": "Anahtar kutuya düşerken önce eli, sonra aynı düşüşü camdaki yansımadan izlediğini düşün. Bir kez gerçekleşen eylemi iki kez gösterdin. Bu <strong>yineleme</strong>, ilk bakışta kaçırdığın bir ayrıntıyı fark ettirebilir."
    },
    {
      "heading": "Kesmeyi biraz geciktir",
      "body": "El çekilince planı bitir. Sonra aynı görüntüyü üç saniye daha sürdür. Gözüne çarpan ilk şey ne oldu? Bu ek <strong>süre</strong>, arka plandaki bir gölgeye bakman ya da kapıdan ses gelmesini beklemen için zaman bırakır."
    }
  ],
  "lab": {
    "intro": "Kuryenin iki planında saatleri denedikten sonra <a href=\"#iki-plan-sirasi\">boş kutu için iki ayrı seyirci sorusu yaz</a>. Aşağıdaki denemelerde her defasında tek bir kurgu kararını değiştir.",
    "experiments": [
      {
        "title": "Kronolojik anlatı",
        "predict": "Kutu açılmadan önce yolcuya ne söylemek isterdin?",
        "do": "Kurgu biçimlerinden kronolojik anlatıyı aç. Son plandan önce dur ve yolcuya bir cümlelik uyarı yaz.",
        "observe": "17.40’taki planda anahtar görünür. Onu kime sorabileceğini 18.00’deki plan düşündürür.",
        "explain": "“Görevliye sor” diyebilirim. “Anahtar hâlâ cebinde” diyebilmek için sonraki yirmi dakikada ne yaptığını da bilmem gerekir."
      },
      {
        "title": "Paralel kurgu",
        "predict": "Saatleri saklarsan iki kişinin buluşma olasılığını neye dayandırırsın?",
        "do": "Paralel kurguyu seç. Saatlerin üstünü kapatıp içerideki ve dışarıdaki eylemleri sırayla oku. Sonra saatleri aç.",
        "observe": "İlk iki planda da saat 18.00. Üçüncü plandaki 18.05, yolcunun kapıya ne zaman ulaştığını bildiriyor.",
        "explain": "Ortak saat iki eylemi aynı dakikaya yerleştiriyor. Saniyeler görünmediğinden o dakika içinde kimin önce harekete geçtiğini belirleyemem."
      },
      {
        "title": "Elips ve boşluk",
        "predict": "Anahtarın kayboluşunu hangi iki görüntü arasında ararsın?",
        "do": "Elipsi aç. İki görüntünün arasına, görevlinin yer almadığı başka bir açıklama ekle.",
        "observe": "Dolu kutu ve boş kutu var. Aradaki kırk dakika boyunca anahtarı izleyemiyorsun.",
        "explain": "Bakıcı geri gelip anahtarı kendisi almış da olabilir. Bu sürümde görevliyle ilgili bilgi öteki kurgudan aklımda kalmıştı."
      }
    ]
  },
  "wow": [
    {
      "title": "Kesmeyi bir sesle gizle",
      "body": "Kapı gıcırtısını görüntü değiştikten sonra sürdür. Ses, iki ayrı saatteki görüntünün kesintisiz bir an gibi algılanmasına yol açabilir."
    },
    {
      "title": "Bekleme payı",
      "body": "El çekildikten sonra kutuyu üç saniye daha göster. Uzakta bir ayak sesi başlarsa aynı üç saniyede artık neyi bekliyorsun?"
    },
    {
      "title": "Bir ayrıntıyla geçmişe dön",
      "body": "İkinci bir izlemede kutunun içindeki çizik gözüne çarpabilir. Aynı çiziği iki farklı saatteki görüntüde bulmak, aynı kutuya baktığın yorumunu güçlendirir."
    }
  ],
  "worked": {
    "title": "Yolcudan ne kadar öndesin?",
    "prompt": "17.40’ta bakıcı anahtarı masadaki kutuya bırakıyor. 18.00’de görevli anahtarı kutudan alıp cebine koyuyor. 18.20’de yolcu kutuyu açıyor. Boş kutu göründüğü anda seyirci hangi kurguda daha çok şey biliyor?",
    "steps": [
      "Olay sırasını seç. 18.20 planına geldiğinde 17.40 ve 18.00 planlarını gördün. Görevlinin elini sen izledin, yolcu o sırada orada yoktu.",
      "“Önce boş kutu” seçeneğine geç. Yalnızca ilk planı oku. Kutu boş. Anahtarın orada daha önce bulunup bulunmadığı bile henüz görünmedi.",
      "Şimdi kalan iki planı oku. Görevli anahtarı iki kurguda da 18.00’de alıyor. Seyirci bu hareketi birinde ikinci, ötekinde üçüncü sırada görüyor."
    ],
    "result": "Saat sırasıyla izlersem yolcuya “Görevliye sor!” diyebilirim. Boş kutuyla başlarsam o anda benim de sorum var. “Burada ne olmalıydı?” İki sürüm bittiğinde aynı üç olayı öğrendim."
  },
  "misconceptions": [
    {
      "myth": "Paralel kurgu her zaman eşzamanlılıktır.",
      "truth": "Tematik ve zamansal bağlantı ayrı yorumlanır. Ortak eylem ve saat gibi kanıtları gözle."
    },
    {
      "myth": "Geri dönüş ile kesilerek atlama aynı işlemdir.",
      "truth": "Geri dönüş önceki bir olay anına gider. Elips belirli bir sürenin sunumunu atlar."
    }
  ],
  "glossary": [
    {
      "term": "Olay zamanı",
      "definition": "Eylemlerin kurmaca dünyada gerçekleştiği sıra ve süre."
    },
    {
      "term": "Anlatma zamanı",
      "definition": "Eylemlerin izleyiciye sunulduğu sıra ve süre."
    },
    {
      "term": "Paralel kurgu",
      "definition": "Birden çok eylem çizgisi arasında düzenli olarak gidip gelen kurgu."
    },
    {
      "term": "Geri dönüş",
      "definition": "Sürmekte olan anlatıdan önceki bir olay zamanına geçiş."
    },
    {
      "term": "Elips",
      "definition": "Olay süresindeki bir bölümü göstermeden geçme."
    },
    {
      "term": "Yineleme",
      "definition": "Bir olayı anlatıda birden çok kez gösterme."
    }
  ],
  "bridge": {
    "body": "Sinema Dili ve Kurgu dersinde planların süre ve yön ilişkisini dene. Film çözümleme atölyesinde tren soygunu, haberin ulaşması ve takibin hangi sırada verildiğini izleyerek paralellik iddialarını arşiv filminde sınayabilirsin.",
    "topics": [
      "Montaj",
      "Anlatı yapısı",
      "Film çözümleme"
    ]
  },
  "quiz": [
    {
      "question": "Film 18.20’deki yolcudan 17.40’taki bakıcıya geçti. Hangisi görüntü sırasından çıkarılabilir?",
      "options": [
        "Film daha önceki bir olaya döndü.",
        "Yolcu o ânı hatırlıyor.",
        "İki olay aynı anda yaşandı."
      ],
      "answer": 0,
      "explanation": "Saat öncesine döndük. Bu görüntünün kimin belleğine ait olduğunu belirlemek için kişiye bağlı başka bir işaret gerekir."
    },
    {
      "question": "Dolu kutudan kırk dakika sonraki boş kutuya geçiliyor. Aradaki sürenin atlanmasına ne denir?",
      "options": [
        "Yineleme",
        "Elips",
        "Geri dönüş"
      ],
      "answer": 1,
      "explanation": "Saat ilerledi. Atlanan kırk dakikada anahtarı kimin aldığını görmedik."
    },
    {
      "question": "Bir koşucu ile kapanan kapıyı sırayla izliyoruz. Yarışın gerçekten aynı dakikada geçtiğini hangi ipucu en iyi destekler?",
      "options": [
        "Kapı ile ayakkabıların benzer rengi",
        "İki planın eşit sürmesi",
        "Aynı güne ait iki kayıtta eşlenmiş saatlerin aynı dakikayı göstermesi"
      ],
      "answer": 2,
      "explanation": "Eşlenmiş saatler olayları ortak bir zaman çizgisine yerleştirir. Planların uzunluğu ise ekranda ne kadar kaldıklarını gösterir."
    }
  ],
  "reasoning": [
    {
      "title": "Köprü ve iskele",
      "example": "Özgün kurgu taslağı. Kurye köprüde bisiklet sürer. Bir sonraki planda görevli iskele kapısını kapatmaya başlar. Kurye iskeleye varır ve kapı kapanmış hâlde görünür. İlk iki planda ortak bir zaman işareti yoktur.",
      "prompt": "Hangi plan sırası eşzamanlı bir yarış izlenimi doğuruyor? Eşzamanlılığı güçlendirmek için iki mekânda algılanabilen bir olay öner. Mevcut kurguda açık kalan başka bir olay sırası yaz.",
      "model": "Köprüdeki sürüşle kapanmaya başlayan kapının art arda gelmesi iki eylemi bir yarış gibi okutabilir. Her iki planda aynı tekneden gelen tek korna duyulursa, sesin aynı olaydan geldiği kurulmak koşuluyla eşzamanlılık güçlenir. Varış planı kapının o ana dek kapandığını gösterir. Görevlinin kapıyı kapatmaya sürüşten önce başlamış olması da mevcut çekimlerle bağdaşır."
    }
  ],
  "next": [
    {
      "href": "sinema-dili-ve-kurgu.html",
      "title": "Sinema Dili ve Kurgu: Kare Hızı, Kadraj, 180° Kuralı ve Montaj",
      "why": "Montaj, ritim ve süreklilik deneylerine dön."
    },
    {
      "href": "film-cozumleme-atolyesi.html",
      "title": "Film Çözümleme Atölyesi",
      "why": "Arşiv filmlerinde planları ve yoruma dayanak olan ayrıntıları bul."
    },
    {
      "href": "anlatim-teknikleri.html",
      "title": "Anlatım Teknikleri ve Bakış Açısı",
      "why": "Zaman ve bilgi sırasının edebiyatta nasıl kurulduğuna bak."
    }
  ],
  "sources": [
    {
      "title": "David Bordwell, Poetics of Cinema · Three Dimensions of Film Narrative",
      "url": "https://www.davidbordwell.net/books/poetics_03narrative.pdf",
      "note": "Olay dünyası, olay örgüsü yapısı ve anlatma bilgisi üzerine yazarın makalesi."
    },
    {
      "title": "David Bordwell, Classical Hollywood Cinema",
      "url": "https://davidbordwell.net/essays/classical.php",
      "note": "Klasik anlatıda amaç, nedensellik ve mekân sürekliliğine ilişkin yazarın açıklaması."
    },
    {
      "title": "Library of Congress, The Great Train Robbery",
      "url": "https://www.loc.gov/item/00694220/",
      "note": "Edwin S. Porter’ın 1903 tarihli filminin arşiv kaydı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Boş kutu ilk planda görünürse neyi merak edersin?",
    "intro": "Bir bakıcı anahtarı kutuya bırakıyor. Bir görevli onu alıyor. Yolcu kutuyu açıyor. Her kesintisiz görüntüye bir plan diyelim. Bu üç planı hangi sırayla gösterirsen göster, kutuyu açan kişi aynı boşlukla karşılaşacak.",
    "lens": "Yolcu kapağı kaldırdığında dur. O ana kadar gördüğün elleri say. Daha sonra öğrendiğin bir bilgiyi önceki bir plana taşıyor olabilir misin?",
    "practice": "İki planı aynı saate getir",
    "takeaway": "Önce olayların ne zaman yaşandığını, sonra hangi anda ne öğrendiğini yaz. Kurgu bir nedeni saklayabilir, geçmişe dönebilir ya da iki yerdeki insanları zamana karşı yarıştırabilir. Her seferinde bu yorumu taşıyan kesmeyi göster."
  },
  "moments": {
    "Olay sırası": {
      "at": 650,
      "question": "Yolcu henüz görünmedi. Anahtarı en son nerede gördün? Şimdi yolcuya ne söylemek isterdin?",
      "description": "Saat 18.00. Görevli anahtarı kutudan çıkarmış. Sıradaki planın saati 18.20."
    },
    "Boş kutuyla başla": {
      "at": 300,
      "question": "Kapağı açık kutuyu görüyorsun. Şu ana kadar izlediğin görüntü, anahtarı kimin aldığını söylemeye yeter mi?",
      "description": "İlk planda saat 18.20. Yolcu açık kutuya bakıyor. 17.40 ve 18.00 planları henüz başlamadı."
    }
  }
};
