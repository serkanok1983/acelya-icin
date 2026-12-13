window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["arsiv-fonu-ve-koken"] = {
  "slug": "arsiv-fonu-ve-koken",
  "title": "Arşiv Fonunda Belgenin Kökeni",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kasabada derenin taşmasına ilişkin dosya hazırlıyorsun. Aynı dereyle ilgili iki mektubu aynı klasöre koymak, hangi kurumun ne bildiğini görmeni zorlaştırır mı?",
  "hook": "Belediyenin dosyasında “Gelen 18”, değirmencinin defterinde “Giden 5” yazıyor. İki numara iki ayrı su baskınına mı, yoksa aynı mektubun iki kurumda gördüğü işlemlere mi işaret ediyor?",
  "predict": "İki dosyadaki sıra numaraları kaç ayrı kurumun kayıt işlemini gösterir?",
  "transfer": {
    "prompt": "Bir tiyatronun turne planını hem tiyatronun yazışmalarında hem bir okulun gelen evrakında buldun. Metinler birebir aynıysa iki nüshayı niçin ayrı tutarsın?",
    "answer": "Tiyatrodaki nüsha planın hazırlanışını, okuldaki kayıt ise planın o kuruma ulaştığını belgeleyebilir. Dosya içindeki komşu belgeler ve kayıt tarihleri, aynı metnin iki kurumda hangi işlemlere yol açtığını ayrı ayrı izlemeyi sağlar."
  },
  "bigIdea": "<strong>Köken</strong> belgenin hangi kişi veya kurumun işi sırasında oluştuğunu anlatır. Belediyenin gelen evrakıyla değirmencinin sakladığı suret aynı mektuba dayanabilir. İki farklı kayıt numarasından iki ayrı ihbar sonucu çıkmaz. Bir fihrist aynı gelen numarasını gösteriyorsa elde yalnızca o kayda yeni bir erişim yolu vardır.",
  "story": [
    "Bir kasabada derenin taşmasına ilişkin dosya hazırlıyorsun. Evrakların hepsi aynı konuya değiniyor ama her evrakın üreticisi, muhatabı ve saklanma yolu farklı. Konu bakımından kullanışlı bir seçki yapmak ile üretici kurumun dosya düzenini yeniden kurmak birbirinden farklı araştırma kararlarıdır.",
    "“14 Mart / Değirmenci belediyeye yazdı: “Su taşları örttü.” / Gelen 18” “14 Mart / Belediye başkanına gönderilen mektubun sureti / Giden 5” Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
  ],
  "core": [
    {
      "heading": "Arşiv fonu",
      "body": "Bir kurum veya kişinin etkinliği sırasında oluşan ve biriken belgelerin bütünü. Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir. Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır."
    },
    {
      "heading": "Provenans",
      "body": "Belgenin hangi üreticinin faaliyetlerinden kaynaklandığına ilişkin bağ. Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez. Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
    },
    {
      "heading": "Suret",
      "body": "Bir belgenin içeriğini yeniden aktaran kopya. Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Belediyenin gelen evrakı · ilk okuma",
        "predict": "Aynı dereyle ilgili iki mektubu aynı klasöre koymak, hangi kurumun ne bildiğini görmeni zorlaştırır mı?",
        "do": "“Belediyenin gelen evrakı” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir.",
        "explain": "Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır."
      },
      {
        "title": "Değirmenin giden evrakı · karşılaştırma",
        "predict": "“Değirmenin giden evrakı” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir.",
        "do": "“Değirmenin giden evrakı” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez.",
        "explain": "Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
      },
      {
        "title": "Suret · sınır",
        "predict": "Gelen 18 ile Giden 5 numaralarının farklı olması iki ayrı ihbar mı gösterir?",
        "do": "Numaraları veren iki kurumun işlemlerini yaz. Metindeki tarih ve muhatabı bu numaralardan ayrı karşılaştır.",
        "observe": "Gelen ve giden sıraları ayrı dizilerdir. Bir mektubun karşılıklı kayıtları farklı sıra numaraları alabilir.",
        "explain": "Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
      }
    ]
  },
  "wow": [
    {
      "title": "Belediyenin gelen evrakı",
      "body": "Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir. Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır."
    },
    {
      "title": "Değirmenin giden evrakı",
      "body": "Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez. Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte fon",
    "prompt": "İki kurumdan gelen birer kopya aynı fatura numarasını ve bedeli taşıyor. Bunları gelir toplamında nasıl sayarsın?",
    "steps": [
      "Numara, bedel ve tarafları birlikte karşılaştırarak iki parçanın aynı işleme ait olup olmadığını denetle.",
      "Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder."
    ],
    "result": "Belge sayısını iki, doğrulanmış ödeme olayını bir olarak kaydet."
  },
  "misconceptions": [
    {
      "myth": "Saklayan kurumun bütün belgeleri yazdığını varsaymak.",
      "truth": "Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır. Belge sayısını iki, doğrulanmış ödeme olayını bir olarak kaydet."
    },
    {
      "myth": "İki dosyada geçen her olayın iki kez gerçekleştiğini söylemek.",
      "truth": "Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "glossary": [
    {
      "term": "Fon",
      "definition": "Bir kurum veya kişinin etkinliği sırasında oluşan ve biriken belgelerin bütünü."
    },
    {
      "term": "Provenans",
      "definition": "Belgenin hangi üreticinin faaliyetlerinden kaynaklandığına ilişkin bağ."
    },
    {
      "term": "Suret",
      "definition": "Bir belgenin içeriğini yeniden aktaran kopya."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Fon",
      "Provenans",
      "Suret"
    ],
    "body": [
      "“Arşiv Fonunda Belgenin Kökeni” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: İki kurumdan gelen birer kopya aynı fatura numarasını ve bedeli taşıyor. Bunları gelir toplamında nasıl sayarsın? Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    ]
  },
  "quiz": [
    {
      "question": "“Belediyenin gelen evrakı” ile “Değirmenin giden evrakı” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Saklayan kurumun bütün belgeleri yazdığını varsaymak",
        "Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez.",
        "İki dosyada geçen her olayın iki kez gerçekleştiğini söylemek"
      ],
      "answer": 1,
      "explanation": "Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
    },
    {
      "question": "Bir kurum veya kişinin etkinliği sırasında oluşan ve biriken belgelerin bütünü Bu tanım hangi terime ait?",
      "options": [
        "Provenans",
        "Suret",
        "Fon"
      ],
      "answer": 2,
      "explanation": "Fon bu örnekte şöyle izlenebilir: Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir."
    },
    {
      "question": "İki kurumdan gelen birer kopya aynı fatura numarasını ve bedeli taşıyor. Bunları gelir toplamında nasıl sayarsın?",
      "options": [
        "Belge sayısını iki, doğrulanmış ödeme olayını bir olarak kaydet.",
        "İki dosyada geçen her olayın iki kez gerçekleştiğini söylemek.",
        "Saklayan kurumun bütün belgeleri yazdığını varsaymak."
      ],
      "answer": 0,
      "explanation": "Numara, bedel ve tarafları birlikte karşılaştırarak iki parçanın aynı işleme ait olup olmadığını denetle. Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Society of American Archivists · Provenance",
      "url": "https://dictionary.archivists.org/entry/provenance.html",
      "note": "Üretici ve aidiyet bağını arşivcilik terimleri üzerinden incele."
    },
    {
      "title": "Society of American Archivists · Original order",
      "url": "https://dictionary.archivists.org/entry/original-order.html",
      "note": "Belgelerin üretim sürecindeki sırasının neyi koruduğunu araştır."
    }
  ],
  "revision": "Aralık 2026"
};
