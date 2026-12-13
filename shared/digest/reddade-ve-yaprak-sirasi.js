window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["reddade-ve-yaprak-sirasi"] = {
  "slug": "reddade-ve-yaprak-sirasi",
  "title": "Reddade ile Yaprak Sırasını Kurmak",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir yazmanın gevşeyen yapraklarını sıralayan görevlinin elinde iki aday var. Sayfa altındaki tek sözcük, karışmış iki yaprağın hangi sıraya girebileceğini nasıl gösterir?",
  "hook": "Sayfa altındaki tek sözcük, karışmış iki yaprağın hangi sıraya girebileceğini nasıl gösterir?",
  "predict": "Seçtiğin yaprağın ilk sözcüğü sayfa altındaki işareti nasıl destekler ya da zayıflatır?",
  "transfer": {
    "prompt": "Bir yazmanın sayfa dibinde “İşte” yazıyor. Sonraki yaprak “İşte o gün...” diye başlıyor. Bir okur neden metni “İşte işte o gün” diye aktarmamalı?",
    "answer": "Dipteki sözcük bir reddade olabilir. Kopyacı, yaprak sırasını göstermek için sonraki sayfanın ilk sözcüğünü metin alanının dışında bir kez daha yazmış olabilir. Öteki sayfaların diplerini karşılaştırarak bu düzenin sürüp sürmediğini sınayabilirsin."
  },
  "bigIdea": "Eski yazmalarda sayfanın altına bazen bir sonraki sayfanın ilk sözcüğü yazılır. Bu işarete <strong>reddade</strong> denir. Aday yaprağın ilk sözcüğüyle reddadenin eşleşmesi, yaprak sırasını destekleyen bir ipucudur. Son cümlenin nasıl devam ettiğini de kontrol ederek bu ipucunu sınayabilirsin.",
  "story": [
    "Bir yazmanın gevşeyen yapraklarını sıralayan görevlinin elinde iki aday var. Alt köşede ana cümleye katılmayan tek sözcük görünüyor. Reddade, izleyen sayfanın başlangıcını önceden bildirebilir. Örtüşmenin gücü aynı sözcüğün komşu adaylarda da bulunup bulunmadığına bağlıdır.",
    "“Son satır “Çarşı boşaldı.” / Alt köşe “Sonra”” “Yaprak K “Derken kapı açıldı.” / Yaprak M “Sonra yağmur başladı.”” Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir. İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
  ],
  "core": [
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
      "body": "Bir kitabın dikim için bir araya getirilen katlanmış yaprak grubu. Bu karşılaştırma adayları aynı ölçüde destekler. İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "İlk yaprak · ilk okuma",
        "predict": "Sayfa altındaki tek sözcük, karışmış iki yaprağın hangi sıraya girebileceğini nasıl gösterir?",
        "do": "“İlk yaprak” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "“Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur.",
        "explain": "Sözcüğü son cümleye eklemek yerine olası devamın ilk sözcüğüyle karşılaştırmak yaprak düzenini sınar."
      },
      {
        "title": "İki aday · karşılaştırma",
        "predict": "“İki aday” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? “Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur.",
        "do": "“İki aday” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Yalnız M yaprağı bildirilen sözcükle başlar. Bu ölçüte göre M daha güçlü bir devam adayıdır.",
        "explain": "Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir."
      },
      {
        "title": "Forma · sınır",
        "predict": "Bir sonraki yaprağı seçerken çarşının boşalması mı, alt köşe sözcüğü mü daha ayırt edici?",
        "do": "Adayların ilk sözcüklerini ana satırdaki son sözcük ve alt köşedeki sözcükle sırayla eşleştir.",
        "observe": "“Boşaldı” iki adayın başlangıcıyla da örtüşmez. Alt köşedeki “Sonra” yalnız M adayının başıyla eşleşir.",
        "explain": "İki aday da aynı sözcükle başlıyorsa bu tek reddade aralarında seçim yapamaz. Genellikle yinelenen bağlaçlar özel adlardan daha az ayırt edicidir."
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
    "title": "Yeni bir örnekte reddade",
    "prompt": "Sayfa altı “Deniz”, iki adayın başlangıçları “Deniz kabardı” ve “Deniz çekildi”. Birini kesin olarak öne alabilir misin?",
    "steps": [
      "Her iki başlangıç da alt köşedeki bildirilen sözcüğü karşılar.",
      "Bu karşılaştırma adayları aynı ölçüde destekler."
    ],
    "result": "Devamı seçmek için sayfa numarası, formanın yapısı veya metnin akışını ayrıca kontrol et."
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
      "question": "“İlk yaprak” ile “İki aday” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Reddadeyi her durumda son cümlenin devamı saymak",
        "Yalnız M yaprağı bildirilen sözcükle başlar. Bu ölçüte göre M daha güçlü bir devam adayıdır.",
        "Benzer ilk sözcüklerden kesin tarih çıkarmak"
      ],
      "answer": 1,
      "explanation": "Reddade bir sıralama kanıtıdır. Sayfa numarası, yaprak yapısı ve cümle akışı gibi başka ipuçlarıyla birlikte değerlendirilir."
    },
    {
      "question": "İzleyen sayfa veya yaprağın başlangıcını haber veren kılavuz sözcük Bu tanım hangi terime ait?",
      "options": [
        "Yaprak",
        "Forma",
        "Reddade"
      ],
      "answer": 2,
      "explanation": "Reddade bu örnekte şöyle izlenebilir: “Sonra” satırın dışında ayrı durur. Bir sonraki yaprağın başlangıcı için okunacak aday budur."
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
  "revision": "Aralık 2026"
};
