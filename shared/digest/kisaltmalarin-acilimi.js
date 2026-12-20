window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kisaltmalarin-acilimi"] = {
  "predict": "Elif’in kaydında birim adı açıkça geçecek mi? İki “kr.” yan yana gelse neyi bilebilirsin?",
  "transfer": {
    "prompt": "Bir dizinde “s. 18” ifadesini “sayfa 18” diye açmayı düşündün. Aynı dizinde hangi kaydı ararsın?",
    "answer": "Benzer başlıkların ardından açık yazılmış bir “sayfa” ya da işaretleri açıklayan bir anahtar ararım. Yalnız “s.” tekrarları kelimenin tamamını göstermiyor."
  },
  "slug": "kisaltmalarin-acilimi",
  "title": "Yazmada Kısaltma Nasıl Açılır?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir ambar kaydında kısaltmayı açmak için sütun başlığını ve komşu satırı ayrı ayrı inceliyor.",
  "hook": "“12 kr.” satırında yazmayan harfleri nereden buluruz? Bir hesap defterinde Hasan’ın yanında “12 kr.” yazıyor. İki harfi okumak kolay. Peki kelimenin tamamını yazman istense bu defterin neresine bakarsın?",
  "bigIdea": "Önce işareti noktasına kadar olduğu gibi kaydet. Sonra aynı sütunun başlığına ve aynı işi gören satırlara bak. Açılımı, belgede okuduğun işaretten ayrı sun ki başka bir okur önerini denetleyebilsin.",
  "story": [
    "Bir defterin tek satırını okurken gözün tanıdık harfleri hemen bir sözcüğe tamamlar. Önce bu alışkanlığı yavaşlat. Hasan’ın adı, 12 sayısı ve “kr.” işareti sayfada gerçekten var. “Kuruş” sözcüğünü ise henüz sen ekledin. Sayfanın hangi ayrıntısı bu eklemeyi başka bir okur için de ikna edici kılabilir?",
    "Elif’in adını ve 8 sayısını parmağınla kapat. Geriye kalan “kuruş” sözcüğü, Hasan’ın satırındaki “kr.” ile aynı sütuna düşüyor. Üstte “Ödenen kuruş” yazdığını da gördüğünde hem başlık hem satır düzeni aynı okumayı destekliyor. Başka bir yazıcının tuttuğu borç defterine geçtiğinde bu sınamayı baştan yap."
  ],
  "core": [
    {
      "heading": "Tekrar ve doğrulama",
      "body": "Yan yana beş tutarın sonunda “kr.” görsen işaretin birim bildirdiğine dair iyi bir ipucu elde edersin. Aynı sütunda tek bir “kuruş” sözcüğü görmen ise bir başka soruyu cevaplar. Bu yüzden bir tanığın sayısı kadar ne tür bilgi eklediği de önemlidir."
    },
    {
      "heading": "Kısaltma",
      "body": "Metni kopyalarken noktayı bile koru. “12 kr.” diye aktardığında sonraki okur iki harfi kendisi inceleyebilir. İlk kopyanda doğrudan “12 kuruş” yazarsan hangi harflerin belgede bulunduğunu anlaması güçleşir."
    },
    {
      "heading": "Açılım",
      "body": "Bir açılım önerisi, başkasının da izleyebileceği bir gerekçe gerektirir. Örneğin notuna “Bu sütunda Elif’in tutarı 8 kuruş olarak verilmiş. Hasan’ın satırındaki kr. işaretini de kuruş diye okuyorum.” yazabilirsin."
    },
    {
      "heading": "Paralel kullanım",
      "body": "Aynı işaretin başka bir yerde belirmesi yetmeyebilir. Bir tutarın yanında duran sözcükle kişi adının önündeki unvan farklı görevler üstlenir. Önce iki satırın aynı bilgiyi aynı sırayla verip vermediğine bak."
    }
  ],
  "lab": {
    "intro": "İlk kaydı olduğu gibi yaz. Sonra başlık ile açık birim adını ayrı ayrı dayanak olarak kullanıp hangisini kaybettiğinde ne kaldığını sına.",
    "experiments": [
      {
        "title": "Noktayı koru",
        "predict": "Hasan’ın satırından tek başına kaç harfi aynen kopyalayabilirsin?",
        "do": "“Belirsiz kayıt” görünümünde tutarın sağındaki işareti noktasıyla birlikte aktar. Önerdiğin açılımı ayrı bir satıra yaz.",
        "observe": "12’den sonra “kr.” yazıyor. Sözcüğün kalan harfleri bu satırda görünmüyor.",
        "explain": "Sayı bir miktar veriyor. Aklına gelen birim adını sınamak için başlığa veya aynı sütundaki başka bir kayda ihtiyacın var.",
        "id": "deney-belirsiz-kayit-ilk-okuma"
      },
      {
        "title": "Komşu satırın katkısı",
        "predict": "Başlığı kapatsan Elif’in tutarı hangi açılımı destekler?",
        "do": "“Sütun başlığıyla” görünümünde önce başlığı kapatarak Elif’in satırını oku. Sonra başlığı da aç.",
        "observe": "Elif’in tutarı “8 kuruş” olarak verilmiş. Başlıkta aynı sözcük “Ödenen kuruş” içinde geçiyor.",
        "explain": "Başlık bütün sütuna bir ad veriyor. Elif’in kaydı bu birimin tutardan sonra nasıl yazıldığını da gösteriyor.",
        "id": "deney-sutun-basligiyla-karsilastirma"
      },
      {
        "title": "Başlık yeterli mi?",
        "predict": "Elif’in satırındaki son sözü kapatınca hangi dayanağın kalır?",
        "do": "İkinci kayıtta son sözcüğü kapat ve yalnız sütun başlığıyla Hasan’ın satırını karşılaştır.",
        "observe": "Başlıktaki “kuruş” hâlâ okunabiliyor. Bir tutarın yanında açık birim adı görme olanağı kayboluyor.",
        "explain": "Başlık açılımı desteklemeyi sürdürür. Birim adının aynı görevde açıkça kullanıldığını göstermek için başka bir satır ararsın.",
        "id": "deney-paralel-kullanim-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir noktayı korumak",
      "body": "“Kr” ile “kr.” yazımlarını aynı biçime çevirdiğinde belgedeki büyük harf ve nokta ayrımını da silersin. İlk aktarımda bu ayrıntıları kaydet."
    },
    {
      "title": "Satırın yeri",
      "body": "Sayfanın kenarına sonradan düşülmüş bir notta “kuruş” geçebilir. Aynı sözcüğün tutar sütununda görünmesi, Hasan’ın hesabıyla bağını kurmayı kolaylaştırır."
    },
    {
      "title": "On iki kuruşla ne alınırdı?",
      "body": "Birim adını çözsen bile satın alma gücünü hesaplamak için aynı yer ve tarihten ürün fiyatlarına ihtiyaç duyarsın."
    }
  ],
  "worked": {
    "title": "Depodaki işaret",
    "prompt": "Bir ambarda “sabun 3 ad.”, “kova 2 adet” yazıyor. Sütunun adı da “Adet”. İlk satırı nasıl açıklarsın?",
    "steps": [
      "Önce kaynakta görünen “3 ad.” biçimini aktar. Sondaki noktayı koru.",
      "Kovaların yanında “adet” tam yazılmış. Başlık da aynı birime işaret ediyor."
    ],
    "result": "Bu defterde “ad.” için “adet” açılımını öneririm. Başka bir defterdeki benzer işaret için o defterin bağlamına bakarım."
  },
  "misconceptions": [
    {
      "myth": "Üç kısaltma, üç ayrı açılım kanıtı sağlar.",
      "truth": "Tekrar, yazıcının tutarlılığını gösterebilir. Harfleri bir sözcüğe tamamlamak için tam yazım veya açıklayıcı bir başlık ara."
    },
    {
      "myth": "Aynı kısaltmayı her defterde aynı biçimde açabilirim.",
      "truth": "Yazıcı, kayıt türü veya sütunun görevi değişirse yeni bağlamı ayrıca incele."
    }
  ],
  "glossary": [
    {
      "term": "Kısaltma",
      "definition": "Yazımda bir sözcüğün belli harf veya işaretlerle kısa gösterimi."
    },
    {
      "term": "Açılım",
      "definition": "Kısaltılmış biçimde temsil edilen tam sözcük veya sözcükler."
    },
    {
      "term": "Paralel kullanım",
      "definition": "Aynı işaretin karşılaştırılabilecek başka bir bağlamda görülmesi."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Kısaltma",
      "Açılım",
      "Paralel kullanım"
    ],
    "body": [
      "Bir sayfadaki bütün tutarları, kısaltmaları ve açık birim adlarını ayrı sütunlara geçir. Sonra ilk okumanı zorlayan tek bir satır ara. Başlığı değişen bir bölüm mü buldun, yoksa aynı başlık altında farklı birimlerle mi karşılaştın?"
    ]
  },
  "quiz": [
    {
      "question": "Elif’in hangi kaydı Hasan’ın “12 kr.” satırını açmak için en güçlü dayanağı verir?",
      "options": [
        "Aynı sayfada “Elif 8 kr.”",
        "Aynı tutar sütununda “Elif 8 kuruş”",
        "Başka bir defterde “Elif 12”"
      ],
      "answer": 1,
      "explanation": "Aynı görevi üstlenen tam yazım, işareti belirli bir sözcükle eşleştirmeyi sağlar."
    },
    {
      "question": "Belgede gerçekten görülen biçimi hangi not korur?",
      "options": [
        "Hasan’a on iki kuruş ödendi.",
        "Hasan’ın hesabı kapandı.",
        "Hasan 12 kr."
      ],
      "answer": 2,
      "explanation": "İlk not bir açılım içerir. İkinci not hesabın kapandığını varsayar. Son not işareti olduğu gibi verir."
    },
    {
      "question": "Birim çözüldükten sonra da hangi soru için başka kaynağa ihtiyaç var?",
      "options": [
        "Bu parayla kaç ekmek alınabilirdi?",
        "Hasan’ın tutarı kaçtır?",
        "Elif’in satırında hangi birim açıkça yazılıdır?"
      ],
      "answer": 0,
      "explanation": "Tutar ve birim aynı kayıttan okunabilir. Ekmek fiyatını ise bu kayıttan öğrenemiyoruz."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Kısaltılmış biçim",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltılmış biçim."
    },
    {
      "title": "TEI P5 · Kısaltmanın açılımı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-expan.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltmanın açılımı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "“12 kr.” satırında yazmayan harfleri nereden buluruz?",
    "intro": "Bir hesap defterinde Hasan’ın yanında “12 kr.” yazıyor. İki harfi okumak kolay. Peki kelimenin tamamını yazman istense bu defterin neresine bakarsın?",
    "lens": "Okuma çerçevesi Elif’in satırına indiğinde tutarın yanına bak. Orada birimin açık adı mı var, aynı kısaltma mı? Başlığı da denetle.",
    "takeaway": "Tekrar eden bir işaret sana nerede kullanıldığını gösterir. Açılımını savunurken aynı görevde açık yazılmış bir sözcük bulmaya çalış.",
    "practice": "Hasan ile Elif’in satırlarını karşılaştır"
  },
  "moments": {
    "Birim açık yazılmış": {
      "at": 910,
      "question": "Aynı açık adı kaç yerde buluyorsun?",
      "description": "Elif’in satırıyla sütun başlığındaki sözcüğü eşleştir."
    },
    "Yalnız kısaltma": {
      "at": 910,
      "question": "İki satırda aynı işareti bulmak neyi çözemedi?",
      "description": "Tutarların sonunda ve başlıkta açık birim adı ara."
    }
  }
};
