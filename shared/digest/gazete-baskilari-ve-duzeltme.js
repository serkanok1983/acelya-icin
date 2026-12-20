window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gazete-baskilari-ve-duzeltme"] = {
  "slug": "gazete-baskilari-ve-duzeltme",
  "predict": "Akşam baskısında hangi saati ve hangi düzeltme işaretini görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "Bir etkinlik sitesindeki ekran görüntüsünde 14.00, bugün açtığın sayfada 15.00 yazıyor. Hangisinin önce yayımlandığını nasıl sınarsın?",
    "answer": "Görüntünün kayıt zamanını ve adresini doğrular, sayfanın tarihli arşiv kopyalarını ya da yayımlanma geçmişini ararım. Etkinliğin başlangıcı için ayrı bir kayıt gerekir."
  },
  "title": "Gazete Baskıları ve Düzeltme Haberi",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı sayıdaki iki sergi ilanını baskı bilgisine göre ayırıp değişen sözcüğü buluyor.",
  "hook": "Aynı tarihli iki gazetede saat neden farklı? Bir arkadaşın toplantının saat dörtte duyurulduğunu söylüyor. Sen beş diye hatırlıyorsun. Gazetenin adında, gününde ve sayfa numarasında anlaştığınıza göre geriye ne kaldı?",
  "bigIdea": "Aynı gün birden çok baskı hazırlanabilir. İki baskı arasındaki fark, gazetenin okuruna hangi bilgiyi ne zaman verdiğini anlamamıza yardım eder. Metni bir düzeltme olarak tanıtan ibare ayrıca önem taşır.",
  "story": [
    "Tek bir gazete adı ile tarih bazen bir nüshayı ayırt etmeye yetmez. Bir haber baskıya hazırlanırken gazeteye yeni bilgi gelebilir. Farklı okurlar aynı gün farklı metinleri okumuş olabilir. Bu nedenle bir haberin dolaşımını kurarken baskı işareti, sayfa ve düzeltme notunu birlikte tut.",
    "“5 Nisan, sabah baskısı, s. 2 / “Toplantı saat dörtte.”” “5 Nisan, akşam baskısı, s. 2 / “Düzeltme: toplantı beşte.”” Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz. İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır."
  ],
  "core": [
    {
      "heading": "Düzeltmeyi işaretleyen söz",
      "body": "Bir başlığın son baskıda farklı olduğunu gördüğünde önce iki metni olduğu gibi yaz. Sonra gazete kendi müdahalesini nasıl anlatmış, onu ara. “Dünkü ilanı düzeltiriz” gibi bir cümle varsa değişikliği gazetenin kendisi de adlandırmış demektir."
    },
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
    "intro": "5 Nisan’ın iki baskısında aynı sayfaya git. Saatleri duyuruya bağla, ardından fiilî başlangıcı neyin doğrulayacağını düşün.",
    "experiments": [
      {
        "title": "Sabah verilen söz",
        "predict": "Sabah gazetesini alan bir okur hangi saati ajandasına yazardı?",
        "do": "Sabah baskısındaki saat bildiren sözü ve sayfa numarasını birlikte oku.",
        "observe": "Gazetenin sabah okurlarına bildirdiği saat dörttür. Bu, toplantının fiilen başladığı saat değildir.",
        "explain": "Basılmış bilgi o anda duyurulan beklentiyi araştırmaya yarar. Etkinliğin gerçek zamanını kayda geçiren başka bir belge gerekebilir.",
        "id": "deney-sabah-baskisi-ilk-okuma"
      },
      {
        "title": "Akşam gelen değişiklik",
        "predict": "Yalnız günü ve sayfası yazılmış bir alıntıyla iki saati birbirinden ayırabilir misin?",
        "do": "Akşam baskısındaki saati bul, aynı tarihteki sabah duyurusuyla eşleştir.",
        "observe": "Aynı tarih ve sayfada saat beş olarak değiştirilmiştir. Baskı bilgisi iki metni birbirinden ayırır.",
        "explain": "Düzeltme notu gazetenin önceki duyurusunu geri aldığını gösterir. Sabah nüshasının hiç dağıtılmadığı sonucu buradan çıkmaz.",
        "id": "deney-aksam-baskisi-karsilastirma"
      },
      {
        "title": "Salondaki gerçek saat",
        "predict": "Düzeltilen saatte toplantının başladığını da öğrenmiş olur musun?",
        "do": "Basılı duyuruları zaman sırasına koy. Fiilî başlangıcı kaydetmiş olabilecek başka bir belge türünü seç.",
        "observe": "Baskılar ilan edilmiş saatin dörtten beşe değiştiğini gösterir. Gerçek başlangıç için toplantı tutanağı gibi bir kayıt gerekir.",
        "explain": "İki baskıya ulaşmak dağıtım alanını ve okur sayısını saptamak için yeterli değildir. Belirli bir kişinin günün hangi duyurusunu gördüğünü başka kanıtla araştır.",
        "id": "deney-kunye-sinir"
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
    "title": "Bir duyuruya iki gönderme",
    "prompt": "12 Mart tarihli gazetenin 3. sayfasında sergi yeri sabah “salon”, akşam “avlu” diye geçiyor. “Düzeltme” ibaresi yok. Ne yazarsın?",
    "steps": [
      "Her yer adının yanına baskısını ekle. Aynı gün ve sayfa tek başına ikisini ayırmıyor.",
      "Değişikliğin adını gazete koymamış. Bir dizgi hatası da olabilir, sergi yeri değişmiş de olabilir."
    ],
    "result": "“12 Mart, s. 3, sabah baskısında salon, akşam baskısında avlu” diye aktarırım. Serginin nerede açıldığını ayrıca araştırırım."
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
      "question": "Aynı gün aynı sayfadaki iki farklı saati ayıran künye bilgisi hangisi?",
      "answer": 1,
      "options": [
        "Gazetenin adı",
        "Sabah veya akşam baskısı",
        "Ayın adı"
      ],
      "explanation": "Gün ve sayfa burada aynı kalır. Baskı bilgisi farklı satırların bulunmasını sağlar."
    },
    {
      "question": "Akşam metni “Düzeltme” başlığıyla yayımlandı. Hangi bilgi güçlendi?",
      "answer": 2,
      "options": [
        "Herkesin haberi okuduğu",
        "Toplantının zamanında başladığı",
        "Gazetenin önceki bilgisini düzelttiği"
      ],
      "explanation": "Metnin kendisi bir düzeltme bildiriyor. Salonda olanları anlatan bir kayıt sunmuyor."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı tarihli iki gazetede saat neden farklı?",
    "intro": "Bir arkadaşın toplantının saat dörtte duyurulduğunu söylüyor. Sen beş diye hatırlıyorsun. Gazetenin adında, gününde ve sayfa numarasında anlaştığınıza göre geriye ne kaldı?",
    "lens": "Sabah ve akşam sayfalarında saatleri karşılaştır. Saat değiştiyse bunu açıkça bir düzeltme olarak duyuran bir söz de var mı?",
    "takeaway": "Baskıyı belirttiğinde okurun alıntının izini sürebilir. Toplantının gerçekte kaçta başladığı içinse o gün tutulmuş ayrı bir kayda ihtiyacın var.",
    "practice": "Saat değişikliğinin izini sür"
  },
  "moments": {
    "Düzeltme yayımlandı": {
      "at": 880,
      "question": "İkinci ibre neyi değiştirdi?",
      "description": "Akşam baskısında değişen saatle düzeltme ibaresini birlikte bul."
    },
    "Saat tekrarlandı": {
      "at": 880,
      "question": "Aynı saat iki ayrı olayı mı gösteriyor?",
      "description": "Her iki ilandaki ibreleri aynı kadranda düşün."
    }
  }
};
