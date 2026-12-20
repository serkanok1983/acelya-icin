window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hacimde-yankilanma-suresi"] = {
  "slug": "hacimde-yankilanma-suresi",
  "predict": "İki salonda da soğurma alanını iki katına çıkarmak büyük salonla küçük salon arasındaki süre oranını değiştirir mi?",
  "transfer": {
    "prompt": "Aynı 300 m³ salonda süreyi başlangıç değerinin yarısına indirmek için başlangıç alanına ne kadar eklenmeli?",
    "answer": "Eşdeğer alanı iki katına çıkarmalısın. İlk 30 m²’ye 30 m² daha eklenirse süre 48,3/60 = 0,805 saniyeye iner."
  },
  "title": "Bir Odanın Yankılanma Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı salona soğurucu malzeme ekle. Bir alkışın düzeyi 60 desibel düşene kadar geçen süreyi ölç ve iki salonu karşılaştır.",
  "hook": "Aynı alkış boş salonda neden daha uzun sürer? Sahnedeki kişi bir kez alkışlıyor. Elleri ayrıldıktan sonra da ses duyuyorsun. Biraz sonra izleyiciler salona giriyor. Koltuklar dolduğunda aynı alkışın geride bıraktığı ses nasıl değişir?",
  "bigIdea": "Kaynak sustuktan sonra ses düzeyinin 60 desibel düşmesi için geçen süreye <strong>yankılanma süresi</strong> denir. Sabine modelinde bu süre hacimle artar, eşdeğer soğurma alanıyla azalır.",
  "story": [
    "Bir salonun hacmi 150 m³, diğerininki 300 m³. Başlangıçta ikisinin toplam eşdeğer soğurma alanı 30 m². Aynı frekans bandında iki salona da aynı miktarda ek eşdeğer soğurma kazandır ve sönme sürelerini karşılaştır. Hiç ek soğurucu yokken hangi salonda ses daha uzun sürer?",
    "Aynı salonda konuşma ile bas notalarının farklı sönmesini araştırmak için soğurma bilgisini hangi frekans bantlarında ayrı tutarsın? Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir. Aynı ek soğurma en yüksekken iki sürenin oranı değişir mi?"
  ],
  "core": [
    {
      "heading": "Alkıştan sonra",
      "body": "Sesin bir bölümü kulağına doğrudan gelir. Diğer dalgalar tavandan, duvarlardan ve zeminden yansır. Çok sayıda yansıma birbirine karışınca tek tek tekrarlar duymak yerine giderek sönen bir ses duyarsın.",
      "more": "Yankılanma süresi",
      "further": [
        "<strong>Yankılanma süresi</strong> Kaynak kesilince ses düzeyinin altmış desibel düşmesi için geçen süre. Sabine yaklaşımında yankılanma süresi hacimle doğru, toplam eşdeğer soğurma alanıyla ters orantılıdır. Hacim büyürken soğurma aynı kalırsa sönme uzar.",
        "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir."
      ]
    },
    {
      "heading": "Bir yüzeyin payı",
      "body": "Bir yüzeyin alanını o frekanstaki soğurma katsayısıyla çarp. Örneğin 10 m² yüzey gelen enerjinin yarısını soğuruyorsa eşdeğer katkısı 5 m² olur. Salondaki farklı yüzeylerin bu katkılarını toplarız.",
      "more": "Soğurmayı ikiye katlamak",
      "further": [
        "<strong>Soğurmayı ikiye katlamak</strong> Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner. Ek 30 m² ile toplam soğurma 60 m² olur. Küçük salonda 0,161 × 150 / 60 = 0,4025 s, büyük salonda 0,805 s bulunur."
      ]
    },
    {
      "heading": "Modelin sınırı",
      "body": "Ses enerjisinin salon içinde yeterince dağılması ve ortalama soğurmanın düşük olması Sabine yaklaşımını destekler. Tek bir çok soğurucu yüzeyin olduğu bir yerde aynı toplam alan her dinleyici için aynı sonucu vermeyebilir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Modelin geçerli olduğu koşullar</strong> Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir. Sönümün ve soğurmanın ayrı incelendiği ses frekansı aralığı.",
        "<strong>Soğurmayı ikiye katlamak</strong>",
        "Bir salonun hacmi 150 m³, diğerininki 300 m³. Başlangıçta ikisinin toplam eşdeğer soğurma alanı 30 m². Aynı frekans bandında iki salona da aynı miktarda ek eşdeğer soğurma kazandır ve sönme sürelerini karşılaştır. Ek eşdeğer soğurma alanı 30 m² için 150 m³ salon ve 300 m³ salon değerlerini hesaplayıp aradaki farkı açıkla.",
        "Ek eşdeğer soğurma alanı 30 m² için iki durumu aynı birimle yaz. T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir.",
        "Ek 30 m² ile toplam soğurma 60 m² olur. Küçük salonda 0,161 × 150 / 60 = 0,4025 s, büyük salonda 0,805 s bulunur.",
        "Çizelgenin 30 m² satırında hesabı denetle. 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur.",
        "150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur. Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner."
      ]
    }
  ],
  "lab": {
    "intro": "İki salona da aynı katkıyı ekle. Süre farkıyla süre oranını birbirinden ayır.",
    "experiments": [
      {
        "title": "İki hacim",
        "predict": "Ek katkı yokken hangi salonun sesi önce 60 desibel azalır?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 0 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 0 m² değerinde 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur.",
        "explain": "İki salon aynı eşdeğer soğurmaya sahip olduğunda büyük hacim, Sabine hesabında daha uzun sönme verir.",
        "id": "deney-baslangictaki-iki-salon"
      },
      {
        "title": "İki kat soğurma",
        "predict": "30 m² daha eklediğinde küçük salonun süresi hangi değere iner?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 30 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 30 m² değerinde 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur.",
        "explain": "Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner.",
        "id": "deney-sogurmayi-ikiye-katlamak"
      },
      {
        "title": "Oranı koru",
        "predict": "Ek katkı 60 m²’ye çıktığında iki salonun süre oranı değişir mi?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 60 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 60 m² değerinde 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur.",
        "explain": "Ek soğurma iki oda için aynı olduğundan sürelerin oranını yalnız hacim oranı belirler.",
        "id": "deney-hacim-oraninin-izi"
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıçtaki iki salon",
      "body": "İki salon aynı eşdeğer soğurmaya sahip olduğunda büyük hacim, Sabine hesabında daha uzun sönme verir. 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur."
    },
    {
      "title": "Soğurmayı ikiye katlamak",
      "body": "Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner. 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur."
    },
    {
      "title": "Hacim oranının izi",
      "body": "Ek soğurma iki oda için aynı olduğundan sürelerin oranını yalnız hacim oranı belirler. 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur."
    }
  ],
  "worked": {
    "title": "Bir perdenin katkısı",
    "prompt": "Hacmi 300 m³ olan bir salonun toplam eşdeğer soğurma alanı 30 m². Perde bu toplama 15 m² ekliyor. Yeni süre yaklaşık kaç saniye?",
    "result": "Süre yaklaşık 1,07 saniye olur. Başlangıçtaki 1,61 saniyenin üçte ikisi kaldı.",
    "steps": [
      "Yeni eşdeğer alan 30 + 15 = 45 m².",
      "Sabine hesabında 0,161 × 300 = 48,3 değerini 45’e böl."
    ]
  },
  "misconceptions": [
    {
      "myth": "Yankılanma tek bir gecikmiş sestir.",
      "truth": "Bu süre çok sayıdaki yansımanın birleşik enerjisinin sönümünü tanımlar."
    },
    {
      "myth": "Bir metrekare kaplama bir metrekare soğurmadır.",
      "truth": "Eşdeğer alan geometrik alanın frekansa bağlı soğurma katsayısıyla çarpımıdır."
    }
  ],
  "glossary": [
    {
      "term": "Yankılanma süresi",
      "definition": "Kaynak kesilince ses düzeyinin altmış desibel düşmesi için geçen süre."
    },
    {
      "term": "Eşdeğer soğurma alanı",
      "definition": "Yüzey alanlarıyla soğurma katsayılarının çarpımları toplamı."
    },
    {
      "term": "Hacim",
      "definition": "Salon içindeki havanın kapladığı üç boyutlu bölge."
    },
    {
      "term": "Dağınık alan",
      "definition": "Ses enerjisinin yönler ve konumlar arasında yaklaşık dengeli dağıldığı kabul."
    },
    {
      "term": "Frekans bandı",
      "definition": "Sönümün ve soğurmanın ayrı incelendiği ses frekansı aralığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı salonda konuşma ile bas notalarının farklı sönmesini araştırmak için soğurma bilgisini hangi frekans bantlarında ayrı tutarsın? Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir."
    ],
    "topics": [
      "Yankılanma süresi",
      "Hacim",
      "Frekans bandı"
    ]
  },
  "quiz": [
    {
      "question": "Sabit hacimde eşdeğer soğurma alanı üç katına çıktı. Sabine süresi ne olur?",
      "answer": 0,
      "options": [
        "Üçte bire iner.",
        "Üç katına çıkar.",
        "Değişmez.",
        "Dokuz katına çıkar."
      ],
      "explanation": "Hacim sabitse süre ile eşdeğer soğurma alanı ters orantılıdır."
    },
    {
      "question": "Bir Odanın Yankılanma Süresi örneğinde Ek eşdeğer soğurma alanı 0 m² iken “300 m³ salon” için hangi değer elde edilir?",
      "options": [
        "1,61 s",
        "2,61 s",
        "4,025 s"
      ],
      "answer": 0,
      "explanation": "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir. 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur."
    },
    {
      "question": "Bir Odanın Yankılanma Süresi örneğinde Ek eşdeğer soğurma alanı 60 m² iken “150 m³ salon” için hangi değer elde edilir?",
      "options": [
        "0,268 s",
        "1,268 s",
        "2,268 s"
      ],
      "answer": 0,
      "explanation": "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir. 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur."
    }
  ],
  "next": [
    {
      "href": "duran-dalgalar.html",
      "title": "Duran Dalgalar",
      "why": "Duran Dalgalar dersindeki örneği bu çalışmada kullandığın yankılanma süresi kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın yankılanma süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · Oda akustiği",
      "url": "https://ocw.mit.edu/courses/21m-380-music-and-technology-recording-techniques-and-audio-production-fall-2016/resources/mit21m_380f16_ses18_note/",
      "note": "Hacim, soğurma ve sesin sönümü arasındaki bağı oda akustiği açısından açıklar."
    },
    {
      "title": "Duke Üniversitesi · Oda akustiğinde sönüm",
      "url": "https://webhome.phy.duke.edu/~dtl/136126/36hi_eqn.html",
      "note": "Sabine modelinde oda hacmini yüzeylerin toplam eşdeğer soğurmasıyla ilişkilendirir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı alkış boş salonda neden daha uzun sürer?",
    "intro": "Sahnedeki kişi bir kez alkışlıyor. Elleri ayrıldıktan sonra da ses duyuyorsun. Biraz sonra izleyiciler salona giriyor. Koltuklar dolduğunda aynı alkışın geride bıraktığı ses nasıl değişir?",
    "lens": "İki zaman çizgisinde beyaz noktanın sarı işareti geçtiği anları karşılaştır. Ses izlerinin uzunluğu yerine geçen süreyi ölç.",
    "practice": "Alkışın sönmesini izle",
    "takeaway": "Aynı akustik koşulu farklı hacimlerde korumak için oranları karşılaştır. Hacmi iki katına çıkarırken eşdeğer soğurma alanını da iki katına çıkarırsan model aynı süreyi verir."
  },
  "moments": {
    "30 m²": {
      "at": 500,
      "question": "0,85 saniyede sarı işareti hangi salonun göstergesi geçti?",
      "description": "150 m³ salonda gereken süre 0,805 saniye. Büyük salonun 1,61 saniyelik süresi henüz dolmadı."
    },
    "60 m²": {
      "at": 500,
      "question": "Aynı anda hangi salonlarda hedef süre doldu?",
      "description": "Küçük salonda yaklaşık 0,40, büyük salonda 0,805 saniye geçtiğinde hedefe ulaşıldı. İki gösterge de sarı sınırı geçmiş durumda."
    }
  }
};
