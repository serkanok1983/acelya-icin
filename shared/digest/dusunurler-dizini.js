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
    "prompt": "Bir dizinde “özgürlük” iki farklı düşünürün kartında görünüyor. Biri “Bir kişi ne zaman özgürdür?”, diğeri “Özgürlüğü hangi kurumlar korur?” diye soruyor. Bu iki kartı bir tartışmanın karşıt tarafları sayabilir misin?",
    "answer": "İlk soru bir ölçüt arıyor, ikincisi o ölçütü sağlayabilecek düzenlemeleri araştırıyor olabilir. Her metinde önce özgürlüğün ne anlama geldiğini bulur, sonra aynı durum hakkında iki yazarın ne söylediğini karşılaştırırım. Ancak o zaman bir görüş ayrılığından söz edebilirim."
  },
  "bigIdea": "Bir düşünürün adını bilmeden de yola çıkabilirsin. Topların hareketi hakkında sorduğun “Neden?” sorusu seni <strong>nedensellik</strong> başlığına, oradan Hume’un tümevarım tartışmasına götürür. Dizin sana yolu gösterir. Bir iddiaya nasıl varıldığını anlamak için gerekçeyi metinde bulman gerekir.",
  "story": [
    "İki okur aynı olayı araştırıyor. Biri önceden duymuş olduğu Hume adını yazıyor. Öteki “nedensellik” sözcüğünü arıyor ve Gazâlî’ye de rastlıyor. Aynı konuya nasıl farklı sorularla yaklaşılabileceğini ikinci okurun arama yolu gösteriyor. Adla arayan ise bir düşünürün farklı derslerde hangi yönleriyle ele alındığını görebiliyor.",
    "Dönem filtresi ders bağlantısının tarihsel bağlamıyla çalışır. Örneğin İbn Haldun ve Toynbee aynı tarih felsefesi dersinde incelenir ve farklı dönemler altında bulunabilir. Kronoloji metinlerin sırasını verir. Etkiyi açıklamak için metni, aracılık eden kaynakları ve tarihsel koşulları birlikte incelemek gerekir."
  ],
  "core": [
    {
      "heading": "Adla başla",
      "body": "Aramada bir kişinin soyadı, bilinen farklı yazımı veya kavramını kullanabilirsin. Örneğin Avicenna ve İbn Sînâ aynı kişiye ait kartı getirir. Dizin aramasında birden çok sözcük yazarsan hepsi aynı ders bağlantısıyla ilişkili olmalıdır."
    },
    {
      "heading": "Dönemi daralt",
      "body": "Bir kavram farklı dönemlerde yer bulabilir. ‘Nedensellik’ aramasını dönem filtresiyle birlikte kullanarak hangi derslerin kalacağını görebilirsin. Filtreyi temizlediğinde arama alanı da sıfırlanır ve dizin yeniden tam listeyi gösterir."
    },
    {
      "heading": "Metne ve gerekçeye git",
      "body": "Dizinde Hume’un kartındaki Empiristler bağlantısını aç. “Hume ve tümevarım” seçili gelir. <strong>Gözlem</strong> cümleni geçmiş zamanda yaz. Örneğin gördüğün üç çarpışmada da duran top hareket etti. Ardından cümleni gelecek zamana çevir. Dördüncü çarpışmada da aynı hareketi bekliyorsun. Bu iki cümle arasında bir varsayım var. İlgili koşullar aynı kaldığında geçmişte gözlediğin düzenin süreceğini kabul ediyorsun. Hume’un sorduğu, bu geçişi neye dayandırdığımız."
    },
    {
      "heading": "Bir tek kare neyi dışlar?",
      "body": "Turuncu top daha temas olmadan hareket ediyorsa bu hareketin başlangıcını sonraki bir çarpışmaya bağlayamazsın. Ters sırada ise çarpışma açıklaması kayda uyar. Bu iki akıl yürütmenin gücü farklıdır. Birincisinde belirli bir açıklamayı eledin. İkincisinde ise açıklamanla uyuşan bir örnek buldun. Şimdi dizine dönüp başka bir düşünürün aynı konuya hangi örnekle yaklaştığını araştırabilirsin."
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
    "title": "Bir kayıttan gelecek zamana",
    "prompt": "Üç çekimde de duran top temastan hemen sonra harekete geçti. Bir arkadaşın “Dördüncü çekimin sonunu görmeme gerek yok” diyor. Dizin yardımıyla bu güvenin gerekçesini nasıl araştırırsın?",
    "steps": [
      "“Nedensellik” sözcüğünü ara. Dönemi Erken Modern Felsefe seçip Hume’un kartındaki bağlantıya git.",
      "İlk üç kayıtta gördüğün şeyleri say. Dördüncü kaydın sonucu bu sayımın içinde mi?",
      "Dördüncü olayın önceki üçüyle ilgili yönlerden benzer olacağını varsaydığını yaz. Şimdi bu varsayımı hangi gerekçeyle savunduğunu sor."
    ],
    "result": "Üç kaydın düzeni dördüncüye ilişkin bir beklenti doğuruyor. Dördüncü kayda ilişkin kesinlik iddiası ise aynı düzenin süreceği varsayımına dayanıyor. Dizin bizi bu geçişin tartışıldığı sava ulaştırdı."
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
      "question": "Avicenna araması hangi kişinin kartını açar?",
      "options": [
        "İbn Sînâ",
        "İbn Rüşd",
        "Fârâbî"
      ],
      "answer": 0,
      "explanation": "Dizin yaygın farklı adları aynı düşünürün kaydında toplar."
    },
    {
      "question": "Bir kart dönem filtresinde görünmüyorsa ilk kontrolün ne olur?",
      "options": [
        "Yazarın adını değiştiririm",
        "Tümü’ne dönüp sorguyu korurum",
        "Bağlantıyı silerim"
      ],
      "answer": 1,
      "explanation": "Dönem filtresi ile arama birlikte çalışır. Filtreyi genişletmek nedenin dönem olup olmadığını gösterir."
    },
    {
      "question": "Bir ders bağlantısını açtığında savın hangi yönünü ayrıca inceleyebilirsin?",
      "options": [
        "Sayfanın dosya boyutunu",
        "Bağlantının rengini",
        "Savın itirazlara nasıl yanıt verdiğini"
      ],
      "answer": 2,
      "explanation": "Argüman haritasında itiraz ve olası yanıt ayrı bir bölümde açılır."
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
  "revision": "Aralık 2026"
};
