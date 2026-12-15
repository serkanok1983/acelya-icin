window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dusunurler-dizini"] = {
  "slug": "dusunurler-dizini",
  "title": "Düşünürler Dizini",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 20,
  "tagline": "İki topun hareketini kare kare izle. Olayların sırası bir neden öne sürmek ya da bir açıklamayı elemek için ne kadar yeterli?",
  "moments": {
    "Temastan sonra": {
      "at": 500,
      "question": "Bu kare çarpışma yorumuyla uyumlu. Nedenini kesinleştirmek için hangi ek gözlemi isterdin?",
      "description": "Açık renkli top kesikli çizgide turuncu topa değiyor. Turuncu top hâlâ ilk çemberinde."
    },
    "Temastan önce": {
      "at": 500,
      "question": "Başlangıç çemberiyle turuncu top arasındaki uzaklık hangi açıklamayı eliyor?",
      "description": "Açık renkli top çizgiye geldiğinde turuncu top çoktan sağa ilerlemiş. Arada boşluk var."
    }
  },
  "hook": "Bir top ötekine değiyor. Turuncu top hareket ediyor. Bu iki cümleyi “İlk top ikincisini harekete geçirdi” diye birleştirirken görüntüye ne ekledin? Sorunu bir arama sözcüğüne çevir. Dizin seni hangi düşünürlere götürüyor?",
  "predict": "Açık renkli top kesikli çizgiye ulaştığında turuncu top hâlâ başlangıç yerinde mi olacak? Hareketin başlangıcını hangi izden anlayacaksın?",
  "transfer": {
    "prompt": "Bir arkadaşın “Locke’u aradım, iki ders buldum. Rıza sözcüğünü ekleyince bir ders kayboldu. Demek ki Locke fikrini değiştirmiş” diyor. Bu yorumu nasıl sınarsın?",
    "answer": "Önce “rıza” sözcüğünü silip hangi ders bağlantısının geri geldiğine bak. Arama, bağlantılara verilen kavramları ayırıyor. Görüş değişikliği için aynı soruya farklı zamanlarda verilmiş yanıtları ve gerekçelerini karşılaştırman gerekir."
  },
  "bigIdea": "Dizinle çalışırken gözlemden soruya, sorudan kavrama, kavramdan da bir düşünürün savına gidebilirsin. Aynı sözcüğe ulaşan iki yolun seni farklı sorulara götürmesi mümkün.",
  "story": [
    "İki okur aynı olayı araştırıyor. Biri önceden duymuş olduğu Hume adını yazıyor. Öteki “nedensellik” sözcüğünü arıyor ve Gazâlî’ye de rastlıyor. Aynı konuya nasıl farklı sorularla yaklaşılabileceğini ikinci okurun arama yolu gösteriyor. Adla arayan ise bir düşünürün farklı derslerde hangi yönleriyle ele alındığını görebiliyor.",
    "Dönem filtresi ders bağlantısının tarihsel bağlamıyla çalışır. Örneğin İbn Haldun ve Toynbee aynı tarih felsefesi dersinde incelenir ve farklı dönemler altında bulunabilir. Kronoloji metinlerin sırasını verir. Etkiyi açıklamak için metni, aracılık eden kaynakları ve tarihsel koşulları birlikte incelemek gerekir."
  ],
  "core": [
    {
      "heading": "İlk hareketi bul",
      "body": "Bir çekimde turuncu topun altına küçük bir çizgi koy. Top hangi karede çizgiden ayrılıyor? O karede öteki top henüz uzaktaysa, ileride gerçekleşecek bir çarpışma ilk hareketi açıklayamaz. Turuncu top temasın ardından ayrılıyorsa çarpışma açıklamasıyla uyumlu bir kayıt elde edersin."
    },
    {
      "heading": "Gördüğünü bir soruya çevir",
      "body": "Bir olayın ötekini izlediğini görmek, ikincisinin mutlaka gerçekleşeceğini gösterir mi? Dizindeki “nedensellik” araması seni hem Gazâlî’ye hem David Hume’a ulaştırır. Önce Orta Çağ, sonra Erken Modern Felsefe dönemini seç. Birinde pamuk örneğiyle, diğerinde geçmiş deneyimden geleceğe geçiş sorusuyla karşılaşırsın.",
      "more": "Farklı adlarla aynı kişiyi aramak",
      "further": "Dizinde Avicenna ile İbn Sînâ aynı kişiye ait karta götürür. Birden çok sözcük yazdığında bunların aynı ders bağlantısıyla eşleşmesi gerekir. Örneğin önce “Locke”, sonra “Locke rıza” yazarsan kişi aynı kaldığı hâlde ders sayısı değişebilir."
    },
    {
      "heading": "Hume’un sorusunda zaman değişiyor",
      "body": "“Şimdiye kadar her çekimde böyle oldu” cümlesi gördüklerinin özetidir. “Bir sonraki çekimde de böyle olacak” ise izlememiş olduğun bir olay hakkında beklentidir. Gözlediğin örneklerden henüz gözlemediğin bir duruma uzanan bu akıl yürütmeye tümevarım denir. Hume bu geçişi neye dayanarak yaptığımızı sorar."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "İki adın izi",
        "predict": "Avicenna ile İbn Sînâ aramaları aynı karta mı gider?",
        "do": "Düşünür veya kavram alanına sırayla «avicenna» ve «ibn sina» yaz.",
        "observe": "İki yazım İbn Sînâ kartını ve Orta Çağ ve İslam Felsefesi bağlantısını gösterir.",
        "explain": "Alternatif adlar aynı düşünürün sayfada nasıl bulunacağını açık eder."
      },
      {
        "title": "Dönem aralığı",
        "predict": "“Nedensellik” aramasında dönemi değiştirirsen hem düşünür hem de tartışılan örnek değişir mi?",
        "do": "Düşünür veya kavram alanına “nedensellik” yaz. Önce Orta Çağ, ardından Erken Modern Felsefe dönemini seç. İki bağlantının açtığı savları ayrı ayrı oku.",
        "observe": "Orta Çağ filtresiyle Gazâlî’nin pamuğa ilişkin örneğine, Erken Modern Felsefe filtresiyle Hume’un tümevarım tartışmasına ulaşırsın.",
        "explain": "Ortak sözcük iki metni yan yana getirir. Yazarların aynı iddiayı savunup savunmadığını araştırmak için her birinin örnekten nasıl sonuç çıkardığını kendi sözlerinle anlat."
      },
      {
        "title": "Savı bul",
        "predict": "Bir çarpışmanın görüntüsü, bir sonraki çarpışmaya ilişkin beklentinin hangi bölümünü açık bırakır?",
        "do": "Hume kartından Empiristler dersine geç. Savı okurken bir kâğıda “Şimdiye kadar…” ve “Bir dahaki sefere…” diye başlayan iki cümle yaz.",
        "observe": "Geçmiş kaydına bakıp birinci cümleyi denetleyebilirsin. İkincisindeki olayı henüz izlemedin.",
        "explain": "Düzenin süreceğini geçmişte sürmüş olmasıyla savunursan tartışılan geçişi gerekçenin içinde yeniden kullanmış olursun. Bu güçlük, tümevarımın pratikte işe yarayıp yaramadığı sorusundan ayrılır."
      },
      {
        "title": "Bir kişi, iki ders",
        "predict": "Locke’un yönetim ve deneyim soruları aynı bağlantıyı mı açar?",
        "do": "Önce Locke’u, ardından «locke rıza» sözcüklerini ara. Karttaki bağlantıları karşılaştır.",
        "observe": "Ad tek başına iki dersi gösterir. Rıza eklendiğinde Toplum Sözleşmesi ve Siyaset Felsefesi kalır.",
        "explain": "Dizin aynı kişiyi tek kartta gösterir ve hangi kavramın hangi derste işlendiğini ayırır."
      }
    ]
  },
  "wow": [
    {
      "title": "Yönü tersine çevir",
      "body": "“Nedensellik” sözcüğünden Hume’a ulaştın. Şimdi Hume kartını, “tümevarım” yazarak yeniden bul. Tek kart iki soruyu birbirine bağlayabilir. Olayların sırasını gözlemekle ileride ne olacağını söylemek arasında nasıl bir ilişki var?"
    },
    {
      "title": "Geriye doğru okuma",
      "body": "Bir dersin kaynak notundan metni bulup sonra haritaya dönmek, bir savın nasıl özetlendiğini denetlemeye yardım eder."
    },
    {
      "title": "Bir adın tarihçesi",
      "body": "İbn Sînâ ve Avicenna, Arapça ve Latince eser geleneğinde görülen iki farklı adlandırmadır."
    }
  ],
  "worked": {
    "title": "Bir kaydı üç cümleyle oku",
    "prompt": "Dördüncü karede iki top birbirinden ayrı. Beşinci karede birbirine değiyorlar. Altıncı karede turuncu top ilerlemiş. “Hep böyle olacak” diyebilir misin?",
    "steps": [
      "Gözlemi yaz. Turuncu topu altıncı karede ilk konumundan uzakta gördüm.",
      "Bir açıklama öner. Beşinci karedeki temas bu hareketi başlatmış olabilir. Bunu sınamak için daha erken karelerde de turuncu topun yerini kontrol et.",
      "Bir öngörü kur. Aynı koşullarda bir çekim daha yaparsam aynı sırayı görmeyi beklerim. Bir sonraki çekimin de bu düzene uyacağını varsaydığını fark et."
    ],
    "result": "İlk cümleyi tek kareye bakarak denetleyebilirsin. İkinci cümle için kaydı geriye sarman gerekir. Üçüncü cümle ise kaydın dışına taşar. Dizinde “Hume tümevarım” yazarak bu son adımın gerekçesini araştır."
  },
  "misconceptions": [
    {
      "myth": "Döneme göre arama bir düşünürün bütün etkisini gösterir.",
      "truth": "Filtre, kişinin sitedeki bir derste nasıl yer aldığını gösterir. Tarihsel alımlanışı daha geniş olabilir."
    },
    {
      "myth": "Aynı kavramı kullanan iki düşünür aynı sonuca ulaşır.",
      "truth": "Kavrama hangi soruyla yaklaştıklarını, hangi öncülleri kullandıklarını ve hangi sonuca ulaştıklarını ayrıca oku."
    }
  ],
  "glossary": [
    {
      "term": "Dizin",
      "definition": "Ad veya konu üzerinden ilgili kayıtların bulunabildiği liste."
    },
    {
      "term": "Takma ad",
      "definition": "Bir yazarın belirli bir metinde kullandığı farklı ad."
    },
    {
      "term": "Dönem",
      "definition": "Karşılaştırmayı kolaylaştırmak için kullanılan tarihsel aralık."
    },
    {
      "term": "Sav",
      "definition": "Bir tartışmada gerekçelendirilmek üzere ileri sürülen iddia."
    },
    {
      "term": "Aktarım",
      "definition": "Bir metnin veya kavramın başka bir dil veya bağlamda okunma süreci."
    }
  ],
  "bridge": {
    "body": [
      "Bir düşünürün ana metnini seçtiğinde kavramın hangi soruya karşılık çıktığını araştır. Benzer sözcüklerle yapılan iki savın karşılaştırılabilmesi için öncül ve gerekçeleri ayrı ayrı yaz."
    ],
    "topics": [
      "Kronoloji",
      "Arama",
      "Argüman"
    ]
  },
  "quiz": [
    {
      "question": "Turuncu top çizgiden ayrıldığı sırada öteki top hâlâ uzakta. Hangi açıklama elenir?",
      "options": [
        "Sonraki temas ilk hareketi başlattı.",
        "Top daha önce hareket etmiş olabilir.",
        "Sonraki temas topun hızını değiştirmiş olabilir."
      ],
      "answer": 0,
      "explanation": "Daha sonra gerçekleşecek temas daha önce başlamış hareketin başlangıcını açıklayamaz. Sonraki hız değişimi ayrı bir olaydır."
    },
    {
      "question": "“Nedensellik” aramasında yalnız Gazâlî görünüyor. Hume’u da aynı listede görmek için ne yaparsın?",
      "options": [
        "Aramaya “pamuk” eklerim.",
        "Dersin dönemi alanında “Tümü” seçerim.",
        "Dönemi Erken Modern Felsefe yaparım."
      ],
      "answer": 1,
      "explanation": "İki kart farklı dönemlerle eşleşiyor. Dönemi serbest bırakınca aynı kavramı iki ayrı derste izleyebilirsin."
    },
    {
      "question": "Hangi cümlede tümevarımla henüz görmediğin bir olaya geçiyorsun?",
      "options": [
        "Üç kayıtta da temas var.",
        "Son çekimde top ileri gitti.",
        "Benzer bir sonraki çekimde de top ilerleyecek."
      ],
      "answer": 2,
      "explanation": "Son cümle önceki çekimlerde gördüğün düzenin henüz izlemediğin çekimde de süreceğini varsayar."
    }
  ],
  "next": [
    {
      "href": "sokrates-oncesi-felsefe.html",
      "title": "Sokrates Öncesi Felsefe",
      "why": "Bir kaynak fragmanı ve sonraki yorum arasındaki farkla başla"
    },
    {
      "href": "toplum-sozlesmesi-ve-siyaset-felsefesi.html",
      "title": "Toplum Sözleşmesi ve Siyaset Felsefesi",
      "why": "Locke’un rıza ve yetki sorununu başka sözleşme kuramlarıyla karşılaştır"
    },
    {
      "href": "analitik-felsefe.html",
      "title": "Analitik Felsefe: Dil, Mantık ve Kanıt",
      "why": "Bir düşünürün savını mantıksal biçim ve kanıt üzerinden incele"
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy, Presocratic Philosophy",
      "url": "https://plato.stanford.edu/entries/presocratics/",
      "note": "Erken Yunan metin tanıklıkları ve dönem sınıflaması."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Ibn Sina’s Metaphysics",
      "url": "https://plato.stanford.edu/entries/ibn-sina-metaphysics/",
      "note": "İbn Sînâ’nın farklı adlandırmaları ve kavramları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İkinci topu birinci top mu hareket ettirdi?",
    "intro": "Bir çekimde açık renkli top yaklaşırken turuncu top yerinden ayrılıyor. “İkisi de hareket etti” diyebilirsin. “Biri ötekini hareket ettirdi” dediğinde olaylar arasında bir neden ilişkisi kuruyorsun. Bu ilişkiyi dizinde “nedensellik” sözcüğüyle arayabilirsin.",
    "lens": "Kesik çizgiye bak. Açık renkli top oraya ulaştığında turuncu top hâlâ başlangıç çemberinde mi?",
    "takeaway": "Başlamış bir hareketi daha sonraki bir temasla açıklayamazsın. Temasın önce geldiğini görürsen çarpışma açıklaması mümkün hâle gelir. Bu sıranın her defasında tekrarlanacağına neden inandığımızı ise Hume’un dizin kaydından araştırabilirsin.",
    "practice": "Önce kaydı değiştir, sonra gerekçenin izini sür"
  }
};
