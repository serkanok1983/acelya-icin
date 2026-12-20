window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["reddade-ve-yaprak-sirasi"] = {
  "slug": "reddade-ve-yaprak-sirasi",
  "title": "Reddade ile Yaprak Sırasını Kurmak",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yaprağın altındaki kılavuz sözcüğü iki olası başlangıçla sınayıp elenmeyenleri sayıyor.",
  "hook": "Bir sözcük karışan yaprakları sıraya koyabilir mi? Yazmanın cildi gevşemiş. “Çarşı boşaldı” cümlesinden sonra iki yapraktan hangisi gelmeli? Gözünü son satırdan biraz aşağı indir. Köşede tek başına duran sözcüğün sana bir önerisi var.",
  "predict": "Sayfanın altındaki “Sonra”, hangi ilk sözcükle örtüşecek? Bu benzerliğin tek başına gücü ne kadar?",
  "transfer": {
    "prompt": "Altta “Böylece” yazıyor ama eldeki üç yapraktan hiçbiri bu sözcükle başlamıyor. Ne araştırırsın?",
    "answer": "Okumamı ve bu yazmada reddadenin nasıl kullanıldığını denetlerim. Ardından kayıp yaprak, farklı cilt sırası veya kopyalama hatası olasılıklarını başka nüshalarla sınarım."
  },
  "bigIdea": "Bir yazmanın sayfa altına bazen sonraki sayfanın ilk sözcüğü yazılır. Bu kılavuza reddade denir. Başlangıçları karşılaştırıp olası devamı bulabilir, sonra metnin akışı ve yaprakların fiziksel düzeniyle önerini sınayabilirsin.",
  "story": [
    "Bir yazmanın gevşeyen yapraklarını sıralayan görevlinin elinde iki aday var. Alt köşede ana cümleye katılmayan tek sözcük görünüyor. Reddade, izleyen sayfanın başlangıcını önceden bildirebilir. Örtüşmenin gücü aynı sözcüğün komşu adaylarda da bulunup bulunmadığına bağlıdır.",
    "“Son satır “Çarşı boşaldı.” / Alt köşe “Sonra”” “Yaprak K “Derken kapı açıldı.” / Yaprak M “Sonra yağmur başladı.”” Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir. İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
  ],
  "core": [
    {
      "heading": "İki kez yazılır, bir kez okunur",
      "body": "Sayfa dibinde “İşte” var. Karşı sayfa da “İşte o gün” diye başlıyor. İki sözcüğü de cümleye katarsan “İşte işte o gün” dersin. Komşu sayfaların altında da aynı işlevde sözcükler bulursan bunların metni sıralamaya yardımcı olduğunu anlayabilirsin."
    },
    {
      "heading": "Reddade",
      "body": "İzleyen sayfa veya yaprağın başlangıcını haber veren kılavuz sözcük. “Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur. Sözcüğü son cümleye eklemek yerine olası devamın ilk sözcüğüyle karşılaştırmak yaprak düzenini sınar."
    },
    {
      "heading": "Yaprak",
      "body": "Bir el yazması kitabın ön ve arka yüzü bulunan maddi parçası. Yalnız M yaprağı bildirilen sözcükle başlar. Bu ölçüte göre M daha güçlü bir devam adayıdır. Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir."
    },
    {
      "heading": "Forma",
      "body": "Bir forma, dikim için bir araya getirilen katlanmış yapraklardan oluşur. Birbiriyle bağlantılı iki yaprağın konumu, sıraya ilişkin önerini sınamaya yardım eder. Özellikle iki aday aynı sözcükle başlıyorsa bu fiziksel izi de araştır."
    }
  ],
  "lab": {
    "intro": "Ana satırın sonundaki “boşaldı” ile köşedeki “Sonra”yı ayır. K ve M adaylarını bu kez iki ayrı ölçütle sınayacaksın.",
    "experiments": [
      {
        "title": "Alt köşe",
        "predict": "Son cümlenin dışında duran hangi sözcük devamı öngörüyor?",
        "do": "İlk yaprakta son satır ile alt köşeyi ayrı ayrı oku.",
        "observe": "“Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur.",
        "explain": "Sözcüğü son cümleye eklemek yerine olası devamın ilk sözcüğüyle karşılaştırmak yaprak düzenini sınar.",
        "id": "deney-ilk-yaprak-ilk-okuma"
      },
      {
        "title": "K mı M mi?",
        "predict": "İki adaydan hangisi alt köşedeki sözcüğü ilk sırada taşıyor?",
        "do": "İki adayı aç. Her birinin ilk sözcüğünü reddadeyle karşılaştır.",
        "observe": "Yalnız M yaprağı bildirilen sözcükle başlar. Bu ölçüte göre M daha güçlü bir devam adayıdır.",
        "explain": "Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir.",
        "id": "deney-iki-aday-karsilastirma"
      },
      {
        "title": "Yanlış ölçütü dene",
        "predict": "“Sonra” yerine “boşaldı”yı kullansaydın adayları ayırabilir miydin?",
        "do": "Adayların ilk sözcüklerini ana satırdaki son sözcük ve alt köşedeki sözcükle sırayla eşleştir.",
        "observe": "“Boşaldı” iki adayın başlangıcıyla da örtüşmez. Alt köşedeki “Sonra” yalnız M adayının başıyla eşleşir.",
        "explain": "İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir.",
        "id": "deney-forma-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "İlk yaprak",
      "body": "“Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur. Sözcüğü son cümleye eklemek yerine olası devamın ilk sözcüğüyle karşılaştırmak yaprak düzenini sınar."
    },
    {
      "title": "İki aday",
      "body": "Yalnız M yaprağı bildirilen sözcükle başlar. Bu ölçüte göre M daha güçlü bir devam adayıdır. Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
    }
  ],
  "worked": {
    "title": "Ortak başlayan iki yaprak",
    "prompt": "Sayfanın altında “Deniz” var. Bir yaprak “Deniz sakindi”, öteki “Deniz kıyısında” diye başlıyor. Hangi yaprağı önce koyarsın?",
    "steps": [
      "İki adayın ilk sözcüğü de reddadeyi karşılıyor. İkisini de olası devamlar olarak işaretle.",
      "Önceki cümlenin nasıl tamamlandığına, varsa yaprak numaralarına ve forma düzenine bak."
    ],
    "result": "Bir adayı öne çıkaracak başka ipucu yoksa iki olasılığı da korurum. Sonraki sayfalara uzanan bağlantılar yeni bilgi verebilir."
  },
  "misconceptions": [
    {
      "myth": "Reddadeyi her durumda son cümlenin devamı saymak.",
      "truth": "Sözcüğü son cümleye eklemek yerine olası devamın ilk sözcüğüyle karşılaştırmak yaprak düzenini sınar. Devamı seçmek için sayfa numarası, formanın yapısı veya metnin akışını ayrıca kontrol et."
    },
    {
      "myth": "Benzer ilk sözcüklerden kesin tarih çıkarmak.",
      "truth": "Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir. İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
    }
  ],
  "glossary": [
    {
      "term": "Reddade",
      "definition": "İzleyen sayfa veya yaprağın başlangıcını haber veren kılavuz sözcük."
    },
    {
      "term": "Yaprak",
      "definition": "Bir el yazması kitabın ön ve arka yüzü bulunan maddi parçası."
    },
    {
      "term": "Forma",
      "definition": "Bir kitabın dikim için bir araya getirilen katlanmış yaprak grubu."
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
      "Reddade",
      "Yaprak",
      "Forma"
    ],
    "body": [
      "“Reddade ile Yaprak Sırasını Kurmak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Sayfa altı “Deniz”, iki adayın başlangıçları “Deniz kabardı” ve “Deniz çekildi”. Birini kesin olarak öne alabilir misin? Bu karşılaştırma adayları aynı ölçüde destekler. İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
    ]
  },
  "quiz": [
    {
      "question": "İlk satır “İşte o gün” diye açılıyor. Önceki sayfanın dibindeki “İşte” bir reddade. Nasıl okursun?",
      "answer": 1,
      "options": [
        "İşte işte o gün",
        "İşte o gün",
        "O gün"
      ],
      "explanation": "Dipteki sözcük gelecek sayfayı haber verir. Aynı sözcüğü art arda seslendirmek metne fazladan bir tekrar katar."
    },
    {
      "question": "İki aday da reddadeyle uyuşuyor. Hangisi ayırt etmene yardım edebilir?",
      "answer": 2,
      "options": [
        "Ortak sözcüğün hece sayısı",
        "Ortak sözcüğün anlamı",
        "Yaprakların forma içindeki yerleri"
      ],
      "explanation": "Dikiş ve kat düzeni gibi maddi ipuçları birbirini izleyen yaprakları araştırmaya yardım eder."
    },
    {
      "question": "Sayfa altı “Deniz”, iki adayın başlangıçları “Deniz kabardı” ve “Deniz çekildi”. Birini kesin olarak öne alabilir misin?",
      "options": [
        "Devamı seçmek için sayfa numarası, formanın yapısı veya metnin akışını ayrıca kontrol et.",
        "Benzer ilk sözcüklerden kesin tarih çıkarmak.",
        "Reddadeyi her durumda son cümlenin devamı saymak."
      ],
      "answer": 0,
      "explanation": "Her iki başlangıç da alt köşedeki bildirilen sözcüğü karşılar. Bu karşılaştırma adayları aynı ölçüde destekler."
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
      "title": "TEI P5 · Yaprak kılavuzları",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-catchwords.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Yaprak kılavuzları."
    },
    {
      "title": "TEI P5 · Yazma betimleme",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Yazma betimleme."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir sözcük karışan yaprakları sıraya koyabilir mi?",
    "intro": "Yazmanın cildi gevşemiş. “Çarşı boşaldı” cümlesinden sonra iki yapraktan hangisi gelmeli? Gözünü son satırdan biraz aşağı indir. Köşede tek başına duran sözcüğün sana bir önerisi var.",
    "lens": "Alt köşedeki sözcüğü seçtiğin yaprağın başlangıcıyla karşılaştır. İkisi uyuşuyorsa o sözcüğü metni seslendirirken kaç kez okuyacaksın?",
    "takeaway": "Reddade, ardından gelecek metnin başını haber verir. Aynı sözcükle başlayan iki yaprak varsa başka izlere dönmen gerekir.",
    "practice": "İki adayın ilk sözcüğünü sına"
  },
  "moments": {
    "“Sonra” ile başlıyor": {
      "at": 900,
      "question": "Adayın başlangıcı hangi işaretle örtüşüyor?",
      "description": "Ana cümlenin altındaki sözcüğü yeni yaprakta bul."
    },
    "“Önce” ile başlıyor": {
      "at": 900,
      "question": "Alttaki sözcükle hangi noktada ayrıldın?",
      "description": "Adayın ilk sözcüğünü alt köşeye taşıdığını düşün."
    }
  }
};
