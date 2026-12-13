window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gazete-baskilari-ve-duzeltme"] = {
  "slug": "gazete-baskilari-ve-duzeltme",
  "predict": "İki baskıyı sıraya koyduğunda toplantı duyurusunda hangi farkı bulmayı beklersin?",
  "transfer": {
    "prompt": "Gazetenin aynı gün çıkan iki baskısından biri konseri iptal edilmiş, öteki ertelenmiş gösteriyor. “O sabah mahalle ne duydu?” sorusunu hangi kayıt aydınlatır?",
    "answer": "Önce baskı saatlerini ve hangi nüshanın mahalleye dağıtıldığını araştırırım. Sonraki düzeltme, sabah okurlarının eline geçmiş olmayabilir. Konserin sonunda yapılıp yapılmadığını ise etkinlik kaydıyla ayrıca sınarım."
  },
  "title": "Gazete Baskıları ve Düzeltme Haberi",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Tek bir gazete adı ile tarih bazen bir nüshayı ayırt etmeye yetmez. Aynı gün yayımlanan iki gazete nüshasında toplantı saati değişiyorsa bunu hangi sırayla aktarırsın?",
  "hook": "Bir toplantı duyurusu aynı gazetenin iki baskısında karşına çıkıyor. Tarih ve sayfa numarası aynıysa hangi baskıyı okuduğunu belirtmek neden önemli?",
  "bigIdea": "Bir haberi aktarırken tarih ve sayfaya <strong>baskı bilgisini</strong> de ekle. Böylece okur varsa düzeltmenin hangi nüshada çıktığını denetleyebilir. İki duyuru aynı saati verse bile toplantının tam o anda başladığına karar vermek için başka bir kayda ihtiyaç vardır.",
  "story": [
    "Tek bir gazete adı ile tarih bazen bir nüshayı ayırt etmeye yetmez. Bir haber baskıya hazırlanırken gazeteye yeni bilgi gelebilir. Farklı okurlar aynı gün farklı metinleri okumuş olabilir. Bu nedenle bir haberin dolaşımını kurarken baskı işareti, sayfa ve düzeltme notunu birlikte tut.",
    "“5 Nisan, sabah baskısı, s. 2 / “Toplantı saat dörtte.”” “5 Nisan, akşam baskısı, s. 2 / “Düzeltme: toplantı beşte.”” Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz. İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
  ],
  "core": [
    {
      "heading": "Baskı",
      "body": "Bir yayının üretim ve dağıtım bakımından ayırt edilen belirli sürümü. Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir. Basılmış bilgi o anda duyurulan beklentiyi araştırmaya yarar. Etkinliğin gerçek zamanını kayda geçiren başka bir belge gerekebilir."
    },
    {
      "heading": "Düzeltme",
      "body": "Yayıncının daha önce verdiği bilgiyi değiştirdiğini belirten kayıt. Aynı tarih ve sayfada saat beş olarak değiştirilmiştir. Baskı bilgisi iki metni birbirinden ayırır. Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz."
    },
    {
      "heading": "Künye",
      "body": "Kullanılan yayını ve nüshayı yeniden bulduracak tanımlama bilgileri. Duyuru değişikliğinin izini sürmek açılışın gerçekten gerçekleştiğini kanıtlamaz. İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Sabah baskısı · ilk okuma",
        "predict": "Aynı gün yayımlanan iki gazete nüshasında toplantı saati değişiyorsa bunu hangi sırayla aktarırsın?",
        "do": "“Sabah baskısı” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir.",
        "explain": "Basılmış bilgi o anda duyurulan beklentiyi araştırmaya yarar. Etkinliğin gerçek zamanını kayda geçiren başka bir belge gerekebilir."
      },
      {
        "title": "Akşam baskısı · karşılaştırma",
        "predict": "“Akşam baskısı” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir.",
        "do": "“Akşam baskısı” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Aynı tarih ve sayfada saat beş olarak değiştirilmiştir. Baskı bilgisi iki metni birbirinden ayırır.",
        "explain": "Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz."
      },
      {
        "title": "Künye · sınır",
        "predict": "Akşam düzeltmesi, toplantının gerçekte beşte başladığını belgeliyor mu?",
        "do": "Basılı duyuruları zaman sırasına koy. Fiilî başlangıcı kaydetmiş olabilecek başka bir belge türünü seç.",
        "observe": "Baskılar ilan edilmiş saatin dörtten beşe değiştiğini gösterir. Gerçek başlangıç için toplantı tutanağı gibi bir kayıt gerekir.",
        "explain": "İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
      }
    ]
  },
  "wow": [
    {
      "title": "Sabah baskısı",
      "body": "Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir. Basılmış bilgi o anda duyurulan beklentiyi araştırmaya yarar. Etkinliğin gerçek zamanını kayda geçiren başka bir belge gerekebilir."
    },
    {
      "title": "Akşam baskısı",
      "body": "Aynı tarih ve sayfada saat beş olarak değiştirilmiştir. Baskı bilgisi iki metni birbirinden ayırır. Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz."
    },
    {
      "title": "Sonucun sınırı",
      "body": "İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte baskı",
    "prompt": "Sabah baskısında köprü “perşembe”, akşam baskısında “cuma” açılacak yazıyor. Bir gazete tarihçesi bu farkı nasıl vermeli?",
    "steps": [
      "Her iki baskının haber tarihini ve değişen günü ayrı kaydet.",
      "Duyuru değişikliğinin izini sürmek açılışın gerçekten gerçekleştiğini kanıtlamaz."
    ],
    "result": "Baskı adlarıyla birlikte iki duyuruyu aktar, fiilî açılış için ayrı kayıt ara."
  },
  "misconceptions": [
    {
      "myth": "Sabah haberini son baskı hiç çıkmamış gibi kullanmak.",
      "truth": "Basılmış bilgi o anda duyurulan beklentiyi araştırmaya yarar. Etkinliğin gerçek zamanını kayda geçiren başka bir belge gerekebilir. Baskı adlarıyla birlikte iki duyuruyu aktar, fiilî açılış için ayrı kayıt ara."
    },
    {
      "myth": "Son baskıyı gerçekleşmiş olayın bağımsız tutanağı saymak.",
      "truth": "Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz. İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
    }
  ],
  "glossary": [
    {
      "term": "Baskı",
      "definition": "Bir yayının üretim ve dağıtım bakımından ayırt edilen belirli sürümü."
    },
    {
      "term": "Düzeltme",
      "definition": "Yayıncının daha önce verdiği bilgiyi değiştirdiğini belirten kayıt."
    },
    {
      "term": "Künye",
      "definition": "Kullanılan yayını ve nüshayı yeniden bulduracak tanımlama bilgileri."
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
      "Baskı",
      "Düzeltme",
      "Künye"
    ],
    "body": [
      "“Gazete Baskıları ve Düzeltme Haberi” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Sabah baskısında köprü “perşembe”, akşam baskısında “cuma” açılacak yazıyor. Bir gazete tarihçesi bu farkı nasıl vermeli? Duyuru değişikliğinin izini sürmek açılışın gerçekten gerçekleştiğini kanıtlamaz. İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
    ]
  },
  "quiz": [
    {
      "question": "“Sabah baskısı” ile “Akşam baskısı” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Sabah haberini son baskı hiç çıkmamış gibi kullanmak",
        "Aynı tarih ve sayfada saat beş olarak değiştirilmiştir. Baskı bilgisi iki metni birbirinden ayırır.",
        "Son baskıyı gerçekleşmiş olayın bağımsız tutanağı saymak"
      ],
      "answer": 1,
      "explanation": "Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz."
    },
    {
      "question": "Bir yayının üretim ve dağıtım bakımından ayırt edilen belirli sürümü Bu tanım hangi terime ait?",
      "options": [
        "Düzeltme",
        "Künye",
        "Baskı"
      ],
      "answer": 2,
      "explanation": "Baskı bu örnekte şöyle izlenebilir: Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir."
    },
    {
      "question": "Sabah baskısında köprü “perşembe”, akşam baskısında “cuma” açılacak yazıyor. Bir gazete tarihçesi bu farkı nasıl vermeli?",
      "options": [
        "Baskı adlarıyla birlikte iki duyuruyu aktar, fiilî açılış için ayrı kayıt ara.",
        "Son baskıyı gerçekleşmiş olayın bağımsız tutanağı saymak.",
        "Sabah haberini son baskı hiç çıkmamış gibi kullanmak."
      ],
      "answer": 0,
      "explanation": "Her iki baskının haber tarihini ve değişen günü ayrı kaydet. Duyuru değişikliğinin izini sürmek açılışın gerçekten gerçekleştiğini kanıtlamaz."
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
      "title": "Library of Congress · Tarihsel gazete koleksiyonu",
      "url": "https://guides.loc.gov/chronicling-america/about-the-collection",
      "note": "Gazetelerin nüsha, tarih ve sayfa düzeyinde nasıl toplandığını, koleksiyonun hangi baskıları kapsadığını incele."
    },
    {
      "title": "National Archives · Yazılı belgeyi çözümlemek",
      "url": "https://www.archives.gov/education/lessons/worksheets/analyze-a-written-document-intermediate",
      "note": "Yazar, tarih ve amaç üzerine soruları belgenin içinden gösterebildiğin izlerle yanıtla."
    }
  ],
  "revision": "Aralık 2026"
};
