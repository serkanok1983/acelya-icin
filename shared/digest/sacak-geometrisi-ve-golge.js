window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sacak-geometrisi-ve-golge"] = {
  "slug": "sacak-geometrisi-ve-golge",
  "title": "Saçağın Cepheye Düşürdüğü Gölge",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Gölge uzarken pencere hâlâ aydınlık kalabilir mi? Güneşi 45°’ye getir. Üst duvar payını değiştirip camın mavi bölümünü izle.",
  "hook": "Gölge uzarken pencere hâlâ aydınlık kalabilir mi? Saçak ile cam arasında bir sıra tuğla var. Sabah ilk gölge bu tuğlaların üzerinde. Penceredeki ışık değişmeden duvardaki gölge uzayabilir.",
  "predict": "Güneş 45°’ye yükseldiğinde dört eşit pencere bölmesinin kaçı gölgede kalır? Seçtiğin saçağın hangi ölçüsünü kullandın?",
  "transfer": {
    "prompt": "Gölge duvarda 2,6 metre. İki metrelik cam yerden bağımsız olarak saçaktan 40 cm aşağıda başlıyorsa kaç metre cam gölgede?",
    "answer": "2,6 − 0,4 = 2,2 metre bulurum. Bunun yalnız 2 metresi camdır. Kalan 20 cm alt duvarın üstüne düşer."
  },
  "bigIdea": "Duvardaki gölgenin cama düşen kısmını bulmak için önce pencerenin üstündeki payı çıkar. Bulduğun uzunluk sıfırla camın yüksekliği arasında kalmalı.",
  "story": [
    "Önce pencereye yandan bak. Soldaki çizimde camı ince bir dikey çizgi olarak görüyorsun. Saçağın ucu ile duvar arasına yatay bir doğru çiz. Saçağın ucuna değen ışın duvara varıncaya kadar ne kadar aşağı inerse camın üstünden o kadarlık bir bölüm gölgede kalır.",
    "Şimdi aynı pencerenin karşısına geç. Sağdaki görüntüde camı dört eşit bölmeye ayırdık. Her bölmenin yüksekliği yarım metre. Işıkla gölgenin birleştiği çizgiyi soldaki üçgenden sağdaki cama taşı. Güneş 45°’deyken gölgenin bittiği bölmeyi parmağınla göster.",
    "İki gölgeyi karşılaştırmanın püf noktası hangi uzunluğun sabit kaldığını bulmak. Ayakta durduğunda boyun sabit, yatay zemindeki gölgen değişiyor. Saçakta yatay uzunluk sabit, bu kez gölgenin düştüğü yüzey dik. Aynı güneş iki ayrı üçgen kuruyor."
  ],
  "core": [
    {
      "heading": "Yüksekliği ufuktan ölç",
      "body": "Güneş yüksekliği bir açıdır. Ufukla aynı yönde 0°, tam tepede 90° olur. Işık cepheye tam karşıdan geldiğinde saçağın yatay kenarıyla sınır ışını arasında gördüğün açı da güneş yüksekliğine eşittir.",
      "formula": "Gölgenin duvardaki boyu = saçak derinliği × tan α"
    },
    {
      "heading": "Tanjant bu üçgende neyi bölüyor?",
      "body": "Işının duvara varıncaya kadar indiği düşey uzaklığı, aldığı yatay yola böl. Bu oran açının tanjantıdır. 45°’de oran 1 olur. Yarım metre ileri uzanan bir saçak bu açıda pencerenin tam yarım metresini örter."
    },
    {
      "heading": "Camın bittiği yerde ölçüm durur",
      "body": "Gölge duvarda iki metreden daha aşağıya uzanabilir. Fakat bu pencerede gölge altında kalan camın yüksekliği en fazla iki metre. Saçakla pencerenin üst kenarı arasında bir duvar payı varsa önce bu payı gölge boyundan çıkar."
    },
    {
      "heading": "İki sınır, üç durum",
      "body": "Gölge üst pervaza ulaşıncaya kadar camın tamamı doğrudan ışık alır. İki pervaz arasındayken gölge boyundaki her artış cama yansır. Alt pervaz geçildikten sonra duvardaki ek gölge camın payını değiştirmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Pencere saçaktan aşağıda başlarsa</strong>",
        "Saçak 1 m dışarı uzanıyor. Pencere üst kenarı saçaktan 0,25 m aşağıda. Güneş yüksekliği 45° olduğunda iki metrelik camın ne kadarı gölgede kalır?",
        "45°’de tanjant 1. Gölge duvarda saçaktan başlayarak 1 m aşağıya iner.",
        "İlk 0,25 m duvarın üstünde. Cama ulaşan bölüm 1 − 0,25 = 0,75 m.",
        "0,75 m’yi 2 m’ye bölerek 0,375 oranını elde et.",
        "Camın %37,5’i gölgede. Aynı saçak camın hemen üstünde olsaydı bu oran %50 olurdu."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#golge-camda\">Gölge gerçekten cama ulaştı mı?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Gölge gerçekten cama ulaştı mı?",
        "id": "deney-golge-camda",
        "predict": "Duvardaki gölge bir metre olduğunda iki metrelik camın yarısı mutlaka gölgede midir?",
        "do": "Güneşi 45°’ye getir. Üst duvar payını değiştirip camın mavi bölümünü izle.",
        "observe": "Üst pay bir metre olduğunda gölge cama ancak değiyor. Pay sıfırken camın yarısı örtülüyor.",
        "explain": "Kesit cepheye tam karşıdan düşen ışığı gösterir. Camın mavi kısmı doğrudan güneş almıyor ama gökten ışık alabilir."
      },
      {
        "title": "Sabahın ilk gölgesi",
        "predict": "15°’de uzun saçak bir bölmenin tamamını gölgeler mi?",
        "do": "Güneş yüksekliğini 15° seç. Sağ camdaki mavi şeridi ilk yatay kayıtla karşılaştır.",
        "observe": "Bir metrelik saçak yaklaşık 0,268 m gölge yapar. İlk bölmenin yüksekliği 0,5 m.",
        "explain": "Güneş alçaktayken sınır ışını duvara varana kadar az miktarda aşağı iner.",
        "id": "deney-alcak-gunesin-kisa-golgesi"
      },
      {
        "title": "İkiz kenarları bul",
        "predict": "Hangi açıda gölgenin boyunu ölçmek için yalnız saçak derinliğini bilmek yeter?",
        "do": "45°’yi seç. İki camın gölgede kalan bölmelerini ayrı ayrı say.",
        "observe": "Yarım metrelik saçakta bir, bir metrelik saçakta iki bölme gölgede.",
        "explain": "45°’lik dik üçgende iki dik kenar eşit. Camın dışında kalan yatay uzunluğu camda düşey olarak okuyabilirsin.",
        "id": "deney-pencere-ustundeki-dik-ucgen"
      },
      {
        "title": "Gölge alt kenarı aşarsa",
        "predict": "75°’de saçağı iki katına çıkarınca camdaki gölge de iki katına çıkar mı?",
        "do": "75°’yi seç. Sağ pencerenin altına bak ve iki camdaki mavi alanların yüksekliğini oku.",
        "observe": "Solda yaklaşık 1,866 m, sağda tam 2 m cam gölgede. Sağdaki camın tamamı mavi.",
        "explain": "Uzun saçak duvarda yaklaşık 3,732 m gölge oluşturuyor. Son 1,732 metresi pencerenin aşağısına düşüyor.",
        "id": "deney-alt-kenara-ulasan-golge"
      }
    ]
  },
  "wow": [
    {
      "title": "Öğle güneşi ve dik duvar",
      "body": "Yere saplı bir çubuğun gölgesi kısalırken bir sundurmanın duvara düşürdüğü gölge uzayabilir. Bir çizimde yatay, diğerinde düşey kenarı arıyorsun."
    },
    {
      "title": "Tam kapanma nerede?",
      "body": "Bir metrelik saçakta tanjant 2 olduğunda gölge alt kenara ulaşır. Bu da yaklaşık 63,4° eder. Sürgüdeki 60° ile 75° arasında saklanan eşiği buldun."
    },
    {
      "title": "Gölgede de ışık var",
      "body": "Camın tamamı mavi olduğunda doğrudan ışın pencereye ulaşamaz. Oda yine de karşıdaki açık renkli bir duvardan ya da gökyüzünden ışık alabilir."
    }
  ],
  "worked": {
    "title": "Bir sıra tuğlanın etkisi",
    "prompt": "Bir metrelik saçak altında cam yarım metre aşağıda başlıyor. Güneş 45° yüksekteyken iki metrelik pencerenin ne kadarı gölgede?",
    "steps": [
      "45° için yatay ve düşey kenarlar eşit. Gölge bir metre.",
      "Yarım metre tuğlayı çıkarınca cama yarım metre kalır.",
      "0,5 metreyi 2 metreye böl. Sonuç 0,25."
    ],
    "result": "Camın dörtte biri gölgede kalır. Tuğla sırasını kaldırınca pay iki katına çıkar."
  },
  "misconceptions": [
    {
      "myth": "Güneş yükseldikçe cephedeki saçak gölgesi kısalır.",
      "truth": "Bu kesitte sabit yatay saçaktan düşen düşey gölge açı yükseldikçe uzar."
    },
    {
      "myth": "Pencere gölgelenince oda tümüyle karanlıktır.",
      "truth": "Gökyüzünden ve çevreden dolaylı ışık gelmeyi sürdürebilir."
    }
  ],
  "glossary": [
    {
      "term": "Güneş yüksekliği",
      "definition": "Güneş doğrultusuyla yatay düzlem arasındaki açı."
    },
    {
      "term": "Saçak derinliği",
      "definition": "Saçağın cephe düzleminden dışarı yatay uzanımı."
    },
    {
      "term": "Kesit",
      "definition": "Modeli güneş doğrultusunu içeren düşey düzlemde gösteren çizim."
    },
    {
      "term": "Tanjant",
      "definition": "Dik üçgende karşı dik kenarın komşu dik kenara oranı."
    },
    {
      "term": "Doğrudan gölge",
      "definition": "Güneş ışınlarının bir engelle kesildiği bölge."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir binanın aynı uzunluktaki kuzey ve batı saçaklarını karşılaştırmak istiyorsun. Güneşin yüksekliği dışında hangi yön bilgisini istersin? Işınların cepheye yandan gelmesi durumunda cepheye dik çizdiğin kesitteki açının neden değişebileceğini bir plan üzerinde göster."
    ],
    "topics": [
      "Güneş yüksekliği",
      "Kesit",
      "Doğrudan gölge"
    ]
  },
  "quiz": [
    {
      "question": "Gölge boyu 30 cm, üst pay 40 cm. Gölgeli cam kaç cm?",
      "options": [
        "10 cm",
        "0 cm",
        "30 cm"
      ],
      "answer": 1,
      "explanation": "Sınır camın üst kenarına henüz ulaşmadı. Arada on santimetre duvar kaldı."
    },
    {
      "question": "Saçak derinliği 1 m. Duvarda 3 m gölge var. İki metrelik camın ne kadarı gölgede?",
      "options": [
        "1 m",
        "2 m",
        "3 m"
      ],
      "answer": 1,
      "explanation": "Gölge alt kenarın ötesine geçse bile ölçtüğün camın yüksekliği iki metre."
    },
    {
      "question": "Güneşin hangi özelliği bu kesitin kullanılabilirliğini etkiler?",
      "options": [
        "Cepheye göre yönü",
        "Pencerenin rengi",
        "Camın kalınlığı"
      ],
      "answer": 0,
      "explanation": "Bu hesapta gelen ışının yatay izdüşümünü cepheye dik kabul ediyoruz."
    }
  ],
  "next": [
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın güneş yüksekliği kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın güneş yüksekliği kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pasif güneş tasarımı",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf",
      "note": "Güneşin geliş açısı, gölgeleme ve yapıdaki ısıl depolamanın birlikte düşünülmesini sağlar."
    },
    {
      "title": "ABD Enerji Bakanlığı · Günışığı kullanımı",
      "url": "https://www.energy.gov/articles/energy-101-daylighting",
      "note": "Yapının yerleşimi, pencere açıklıkları ve aydınlatma arasındaki ilişkiyi gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "0,5 metre": {
      "at": 500,
      "question": "30°’de gölgenin sınırı ilk bölmenin alt kenarına ulaştı mı?",
      "description": "Yarım metrelik saçak yaklaşık 0,29 m gölge veriyor. İlk yarım metrelik bölmenin bir kısmı hâlâ aydınlık."
    },
    "1 metre": {
      "at": 500,
      "question": "30°’de birinci bölme mi, ikinci bölme mi kısmen aydınlık kalıyor?",
      "description": "Gölge yaklaşık 0,58 m aşağı inmiş. İlk bölmenin tümü ve ikinci bölmenin küçük bir parçası gölgede."
    }
  },
  "reading": {
    "question": "Gölge uzarken pencere hâlâ aydınlık kalabilir mi?",
    "intro": "Saçak ile cam arasında bir sıra tuğla var. Sabah ilk gölge bu tuğlaların üzerinde. Penceredeki ışık değişmeden duvardaki gölge uzayabilir.",
    "lens": "Işının saçak ucundan başlayıp duvarda bittiği yeri bul. Her bölmenin yarım metre olduğuna dikkat et.",
    "practice": "Camdaki payı bul",
    "takeaway": "Duvardaki gölgenin cama düşen kısmını bulmak için önce pencerenin üstündeki payı çıkar. Bulduğun uzunluk sıfırla camın yüksekliği arasında kalmalı."
  }
};
