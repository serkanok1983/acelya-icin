window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dram-ve-tiyatro"] = {
  "slug": "dram-ve-tiyatro",
  "title": "Dram ve Tiyatro",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir mührü kır, bir anahtarı oyuncunun elinde tut. Aynı sözleri iki kez sahneleyip seyircinin neyi ne zaman öğrendiğini karşılaştır.",
  "hook": "Oyuncu “Kapıyı kapatan benmişim” diyor. Sonra elinden bir anahtar düşüyor. Sahneyi bir saniye erken bitirsen seyirci hangi bilgiyi yine edinir, hangi duyguyu yorumlamakta zorlanır?",
  "predict": "Giden kişinin geçmişte yaptığını anladığı anı hangi sözle, hangi hareketle açıklayabileceksin?",
  "transfer": {
    "prompt": "Oyuncu “Geç kalmadın” derken duvardaki saati seyirciye çeviriyor. Aynı cümleyi saatin üstünü örterek söylese sahnedeki ilişki nasıl değişebilir?",
    "answer": "Saati göstermek seyirciyi gecikmeye tanık eder ve söze sitem katabilir. Saati örtmekse karşısındakini mahcup olmaktan koruma çabası gibi okunabilir. Bu iki yorumu sınamak için diğer oyuncunun bakışını ve yanıt vermeden önceki duraksamasını izle."
  },
  "bigIdea": "Sahnede bir olayı öğrenmekle o olayın kişideki etkisini görmek farklı anlara denk gelebilir. Repliği, hareketi ve sesi sırayla değiştirerek yorumunun neye dayandığını bulabilirsin.",
  "story": [
    "Prova salonunda ışıkları kapat. Önce yalnız sesleri dinlediğini düşün. Bekçi “Bu mühür senindi” diyor. Karşısındaki “Kapıyı kapatan benmişim” diye yanıtlıyor. Şimdi görüntüyü geri getir. İki kişi arasındaki bilgi alışverişine ne ekleniyor?",
    "İlk provada anahtar yere çarpıyor. İkinci provada oyuncu onu elinde tutuyor. İlkine şaşkınlık, ikincisine soğukkanlılık demek kolay. Ya ilk oyuncunun eli zaten titriyorsa? Ya ikinci oyuncu elindekini sıkıca kavrayarak korkusunu gizliyorsa?",
    "Seyirciye vereceğin bir sonraki ipucunu seç. Oyuncu kapıya mı, bekçiye mi bakacak? Bakışını bekçiye çevirdiğinde geçmişini öğrenen birinin, karşısındaki kişinin ne zamandır bunu bildiğini merak ettiğini düşünebilirsin. Bunu bir yönetmen kararı olarak yaz."
  ],
  "core": [
    {
      "heading": "Tanıma anını bulmak",
      "body": "Aristoteles’in tanıma kavramı, kişinin bilmediği bir şeyi öğrenmesiyle ilgilidir. Örnekte mühür bir eşyayı geçmişe bağlar. Kişinin kapıyı kimin kapattığını anladığını kendi sözünden öğrenirsin. Bu bilgiden sonra kapıyı açma kararının hangi yeni anlamı taşıyacağını sor."
    },
    {
      "heading": "Seyircinin bildiği",
      "body": "Sahnede bekçi varken susan birinin o çıktıktan sonra seyirciye döndüğünü düşün. Soruyu bekçi duymayacak. Seyirci ile sahnedeki öteki kişi arasında bir bilgi farkı doğar. Tek başına konuşmayı yorumlarken sesin kime ulaştığını da hesaba kat."
    },
    {
      "heading": "Bir nesne ne zaman çatışma yaratır?",
      "body": "Masaya bir borç senedi koy. İmza tartışmalıysa kapıyı çekip gitmek, birinin üstüne kalabilecek borçla ilişki kazanır. İmzanın kime ait olduğunu seyirciye önce ya da sonra göstermeyi dene. Aynı çıkış hareketi nasıl değişti?"
    },
    {
      "heading": "Alt metni dinlemek",
      "body": "“Çay soğudu” diyen kişiye yanıt gelmez. Uzakta bir testere çalışır. İkinci kişi fincanı kaldırmaz. Gündelik konuşmanın altındaki kaygıyı böyle bir susuşa dayandırabilirsin. Sesin neyi kestiğini bilmeden kaygının nedenini kesinleştirme."
    },
    {
      "heading": "Bekleyişi kim düzenliyor?",
      "body": "Levha mahalledeki insanların üç yıldır beklediğini söylerse tek kapıdaki soruna kamusal bir geçmiş eklenir. Absürt tiyatro örneğinde aynı soru ve sessizlik yinelenir. Birinde bekleyişin sorumlusunu, diğerinde neden hiçbir şeyin ilerlemediğini sorabilirsin."
    }
  ],
  "lab": {
    "intro": "Önce mühür sahnesinde iki repliği oku. Sonra <a href=\"#tren-sesi-atolyesi\">tren sesinin yerini seçip yönetmen notunu kaydet</a>. Bu kez seyircinin ne zaman şüpheye düştüğünü izle.",
    "experiments": [
      {
        "title": "Aristoteles · Eylem ve tanıma",
        "predict": "Kişinin kendi payını fark ettiğini hangi sözcükte duyarsın?",
        "do": "Aristoteles okumasında son yönergeyi elinle kapat. İki repliği oku, ardından yönergeyi aç.",
        "observe": "Bekçi mührün sahibini, “benmişim” sözü kapıyı kapatanı bildiriyor.",
        "explain": "Düşüşü silince tanıma hâlâ anlaşılır. Hareketin hangi duygu yorumunu desteklediğini ayrıca yaz."
      },
      {
        "title": "Shakespeare · Kamusal söz ve yalnız ses",
        "predict": "Bekçi sahnede kalsaydı aynı soru kime yönelirdi?",
        "do": "Shakespeare okumasını seç. Bekçinin çıkışını önce uygula, sonra o sahnedeyken aynı soruyu tekrarla.",
        "observe": "İlkinde soruyu yalnız seyirci işitiyor. İkinci provada bekçi de olası bir muhatap.",
        "explain": "Yanıt bekleme biçimi değişiyor. Bir iç hesaplaşmayı, bekçiye yöneltilen bir itiraz gibi de sahneleyebilirsin."
      },
      {
        "title": "Ibsen · Nesne ve toplumsal çatışma",
        "predict": "Borç senedi görünmezse kapının kapanmasını nasıl yorumlarsın?",
        "do": "Ibsen okumasında imzayı gizle. Oyuncuyu kapıdan çıkar. Aynı hareketi bu kez senedi öne alarak düşün.",
        "observe": "Kapı iki kez de kapanıyor. Tartışmalı imza, gidenin geride bıraktığı olası yükü görünür kılıyor.",
        "explain": "Senedin kime ait olduğunu ve çıkışla bağını öğrenmeden kişiyi borçtan kaçmakla suçlayamazsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir sessizlik ikiye bölünür",
      "body": "“Çay soğudu.” Testere sesini cümlenin hemen arkasına koy, sonra beş saniye beklet. İkinci provada ses gelene kadar beklediğin yanıtı ilkinde de bekledin mi?"
    },
    {
      "title": "Kapı açıkken kimse geçmiyor",
      "body": "Bir kapının açık olduğunu öğrenmek genellikle bir engeli kaldırır. Aynı soruyu bir kez daha duyunca dikkatin kilitten oyuncunun neden kıpırdamadığına kayabilir."
    },
    {
      "title": "Levha sahneyi geriye götürür",
      "body": "Oyuncu birkaç saniyedir bekliyor. Levhadaki “üç yıldır” ifadesiyle seyirci aynı anda çok daha uzun bir bekleyişi düşünmeye başlıyor. Sahne değişmeden zaman ölçeği değişti."
    }
  ],
  "worked": {
    "title": "İki provada bir tren",
    "prompt": "Deniz “Daha vaktimiz var” diyor. Hızlanıp uzaklaşan tren sesini nereye koyarsan seyirci bu söze ilk anda kuşkuyla bakabilir?",
    "steps": [
      "Önce treni duyur. Seyirci uzaklaşan sesi işittikten sonra Deniz’in güven veren sözünü duysun.",
      "Sırayı değiştir. Önce replikle bir beklenti kur, sonra tren sesiyle onu sars.",
      "İki provada da Ece’nin valizi dizlerine aldığı anı koru. Davranışını hangi ipucuyla ilişkilendirdiğini yaz."
    ],
    "result": "Önce ses gelirse seyirci daha ilk sözcükte kuşkulanabilir. Önce söz gelirse kuşku sonradan doğabilir. Deniz’in yalan söylediğine karar vermek için onun da treni duyduğunu bilmek gerekir."
  },
  "misconceptions": [
    {
      "myth": "Sahne yönergesi sadece dekor tarifidir.",
      "truth": "Süre, ses, bakış ve rol değişimi seyircinin neyi nasıl anlayacağını etkiler."
    },
    {
      "myth": "Brecht’te düşünme duyguyu ortadan kaldırır.",
      "truth": "Oyunculuk ve çerçeve, duygu ile sorgulamayı bir arada tutabilir."
    }
  ],
  "glossary": [
    {
      "term": "Tanıma",
      "definition": "Kişinin eylemi veya ilişkiyi değiştiren bilgiyi edinmesi."
    },
    {
      "term": "Alt metin",
      "definition": "Söz, beden ve bağlamla sezilen söylenmemiş ilişki."
    },
    {
      "term": "Sahne dışı ses",
      "definition": "Kaynağı sahnede görünmeyen işitsel olay."
    },
    {
      "term": "Epik tiyatro",
      "definition": "Eylemin toplumsal koşullarını görünür kılan tiyatro yaklaşımı."
    },
    {
      "term": "Absürt tiyatro",
      "definition": "Tekrar ve aksayan iletişim gibi biçimleriyle okunan tarihsel eleştiri kategorisi."
    }
  ],
  "bridge": {
    "body": "Karakter dersinin seçim örneğini sahnele. Bir oyuncu eylemi yaparken öteki kalabalığa bir süre veya koşul duyursun. Ardından anlatım tekniklerindeki bilgi dağılımıyla, seyircinin bu yeni sürümdeki bilgi sırasını karşılaştır.",
    "topics": [
      "Karakter",
      "Odaklanma",
      "Toplumsal bağlam"
    ]
  },
  "quiz": [
    {
      "question": "Kişinin kapıyı kimin kapattığını o anda öğrenmesine ne ad verilir?",
      "options": [
        "Tanıma",
        "Sahne yönergesi",
        "Alt metin"
      ],
      "answer": 0,
      "explanation": "“Benmişim” sözü, tanıma anını, yani kişinin geçmişteki payını öğrenmesini işitilir kılar."
    },
    {
      "question": "“Çay soğudu” sözünden sonraki susuşa hangi işitsel ayrıntı eşlik ediyor?",
      "options": [
        "Uzakta çalışan testere",
        "Anahtarın düşmesi",
        "Uzaklaşan tren"
      ],
      "answer": 0,
      "explanation": "Uzakta çalışan testereyi duyarız. İkinci kişinin fincanı kaldırmaması susuşa görsel bir karşılık verir."
    },
    {
      "question": "Levha seyircinin hangi bilgiyi edinmesini sağlıyor?",
      "options": [
        "Kapının neden kapalı kaldığını",
        "Mahallenin ne kadar süredir beklediğini",
        "Bekçinin kime hizmet ettiğini"
      ],
      "answer": 1,
      "explanation": "“Üç yıldır” sözü mahallenin bekleyiş süresini verir. Bekçinin kime hizmet ettiği seyirciye yöneltilen sorudur."
    }
  ],
  "next": [
    {
      "href": "turlerin-poetikasi.html",
      "title": "Türlerin Poetikası",
      "why": "Tragedya, komedi ve başka türlerdeki beklenti farklarını karşılaştır."
    },
    {
      "href": "karakter-ve-karakter-psikolojisi.html",
      "title": "Karakter ve Karakter Psikolojisi",
      "why": "Sahne kararını kişinin önceki seçimleriyle birlikte çözümle."
    }
  ],
  "sources": [
    {
      "title": "Aristoteles, Poetika",
      "url": "https://www.gutenberg.org/ebooks/1974",
      "note": "Olay örgüsü ve tragedya üzerine birincil metin, S. H. Butcher çevirisi."
    },
    {
      "title": "Folger Shakespeare Library, Hamlet",
      "url": "https://www.folger.edu/explore/shakespeares-works/hamlet/read/",
      "note": "Konuşma ve sahne düzeni için birincil metin."
    },
    {
      "title": "Henrik Ibsen, A Doll’s House",
      "url": "https://www.gutenberg.org/ebooks/2542",
      "note": "Birincil metin, İngilizce çeviri."
    },
    {
      "title": "Anton Çehov, Plays",
      "url": "https://www.gutenberg.org/ebooks/7986",
      "note": "Vişne Bahçesi’ni içeren İngilizce birincil metin seçkisi."
    },
    {
      "title": "Bertolt Brecht, Brecht on Theatre",
      "url": "https://www.bloomsbury.com/ca/brecht-on-theatre-9781472558633/",
      "note": "Yayınevi, epik tiyatroya ilişkin birincil metinler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Anahtar düşer": {
      "at": 862,
      "question": "Anahtar yere değmeden önce kapıyı kimin kapattığını biliyor musun? Hangi sözü hatırlıyorsun?",
      "description": "Mühür ikiye ayrıldı. Parmaklar açıldı ve anahtar havada."
    },
    "Anahtar elde kalır": {
      "at": 797,
      "question": "Parmaklar açılmadığında kişinin ne öğrendiğini hangi replikten çıkarabiliyorsun?",
      "description": "Sahne ışığı elin üzerinde. Oyuncu iki replikten sonra da anahtarı tutuyor."
    }
  }
};
