window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ilanlarda-fiyat-ve-olcu"] = {
  "slug": "ilanlarda-fiyat-ve-olcu",
  "predict": "14 kuruş ödediğin pakette kaç metre bez olursa her metreye düşen tutar 6 kuruşun altına iner?",
  "transfer": {
    "prompt": "İki kâğıt ilanından biri kilosunu, öbürü topunu fiyatlandırmış. Bunları ne zaman karşılaştırabilirsin?",
    "answer": "Aynı tür ve nitelikte kâğıt için bir topun kaç kilo geldiğini bulurum. İki fiyatı da aynı ağırlığa çeviririm. Satış fiyatı için ayrıca bir fatura ararım."
  },
  "title": "Eski İlanda Fiyatın Birimi",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Metre fiyatını hesaplayıp bölünmeyen paketlerle gereken uzunluğu en az kaç kuruşa alabileceğini sınıyor.",
  "hook": "En ucuz bez hangi dükkânda? Cebinde 15 kuruş var. Hanın 14 kuruşluk paketini alabiliyorsun. Köşedeki 18 kuruşluk paketi alamıyorsun. Peki bir metre için daha az ödeyeceğin dükkân hangisi?",
  "bigIdea": "Toplam bedeli uzunluğa böldüğünde bir metrenin ilan fiyatını elde edersin. Metresi ucuz olan paket bütçeni aşabilir. İlanın gerçekten o fiyattan satış yapıldığını gösterip göstermediği de ayrı bir sorudur.",
  "story": [
    "Bir terzinin eski gazete kupürlerini düzenliyorsun. Köşedeki dükkân üç metre pamuklu bez için 18 kuruş, hanın içindeki dükkân iki metre için 14 kuruş istiyor. Hanın fiyatı kırmızı kalemle çevrilmiş. Yanında tek kelime var. “Ucuz!”",
    "Masaya iki şerit ser. Köşedeki dükkân için üç eşit parça çizip 18 kuruşu bunlara paylaştır. Hanın iki parçasına da 14 kuruşu bölüştür. Her iki şeridin yalnız ilk metresini açık bırak. Bu küçük kesitte fiyatların sırası tersine dönüyor.",
    "Şimdi ilanın ikinci baskısı geldiğini düşün. Hanın fiyatı hâlâ 14 kuruş ama bu kez aynı tutara dört metre bez veriyor. Terzinin “Ucuz!” derken paket için mi, aynı uzunluk için mi konuştuğunu anlayabilmek için ona ne sorardın?"
  ],
  "core": [
    {
      "heading": "Önce ne alacağını söyle",
      "body": "İki metrelik perde dikeceğini ve satıcının paketi bölmediğini varsay. Üç metrelik paket metre başına ucuz olsa da artan kısmı kullanamayabilirsin. Alışveriş kararında hem gereken miktarı hem de kasadan çıkacak parayı hesaba kat."
    },
    {
      "heading": "Bölmenin birimi",
      "body": "18 kuruşu üç metreye eşit dağıttığında her metreye 6 kuruş düşer. Sonucun yanına “kuruş/metre” yaz. Tersine, üç metreyi 18 kuruşa bölersen bir kuruş başına düşen uzunluğu bulursun. İki bölüm farklı soruları yanıtlar."
    },
    {
      "heading": "Hangi kumaşlar karşılaştırılabilir?",
      "body": "İlanlarda bezin sınıfı ve peşin ödeme koşulu aynı. Bu örnekte enlerinin de eşit olduğunu varsayıyoruz. Enler farklıysa bir metre uzunluğundaki iki parça aynı yüzeyi örtmeyebilir. Bu durumda metrekare başına fiyatı da hesaplarsın."
    },
    {
      "heading": "Etiketten kasaya",
      "body": "İlan satıcının istediği tutarı gösterir. Müşteri pazarlık etmiş veya dükkândan eli boş çıkmış olabilir. Satış defterinde aynı ürünün tarihini, miktarını ve ödenen tutarı arayarak teklif ile işlem fiyatını karşılaştırabilirsin."
    }
  ],
  "lab": {
    "intro": "Köşede ve handa satılan bezi aynı uzunlukta parçalar olarak düşün. Her adımda paket bedelini ve metre fiyatını ayrı yaz.",
    "experiments": [
      {
        "title": "Üç metrelik paket",
        "predict": "Köşedeki etiketin üçte biri hangi uzunluğun fiyatını verir?",
        "do": "“Köşe dükkânı”nı aç. Üç kutu çiz. Toplam 18 kuruşu kutulara eşit dağıt.",
        "observe": "Kutuların her birine 6 kuruş düşüyor. Üç kutu yine 18 kuruş ediyor.",
        "explain": "Bu hesap bir metrenin paketteki payını gösterir. Satıcı tek metre kesip vermeyi kabul etmeyebilir.",
        "id": "deney-kose-dukkani-ilk-okuma"
      },
      {
        "title": "Hanın iki metresi",
        "predict": "Kasada dört kuruş az ödersen bir metrede de daha az mı ödersin?",
        "do": "“Han içi dükkân”ı aç. 14 kuruşu iki metreye böl. Sonra yan yana görünümde iki metre fiyatını karşılaştır.",
        "observe": "Hanın paketi 4 kuruş daha ucuz. Metresi ise 7 kuruşa geliyor ve köşeden 1 kuruş daha pahalı.",
        "explain": "İlk fark paketler, ikinci fark eşit uzunluklar arasındadır. Rakamın yanına hangi miktara ait olduğunu yaz.",
        "id": "deney-han-ici-dukkan-karsilastirma"
      },
      {
        "title": "Aynı bedel, uzun bez",
        "predict": "Hanın paketi dört metre olursa metresi köşedekinden ne kadar ucuz olur?",
        "do": "Animasyonda “4 metre”yi seç. Dört paydan birine düşen tutarı hesapla ve 6 kuruşla karşılaştır.",
        "observe": "14 ÷ 4 = 3,5 kuruş. Hanın metre fiyatı köşenin 2,5 kuruş altına iniyor.",
        "explain": "Toplam bedel sabitken miktar iki katına çıktı. Bir metreye düşen bedel yarıya indi.",
        "id": "deney-islem-fiyati-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Altı metreyi dene",
      "body": "İlk ilanlara göre altı metre için köşeden iki paket alırsın ve 36 kuruş ödersin. Handan üç paket gerekir. Toplam 42 kuruş eder."
    },
    {
      "title": "Eşitliğin yeri",
      "body": "Hanın iki metre bez için kaç kuruş istemesi hâlinde iki teklif başa baş gelir? Metre başına 6 kuruş için iki metrelik paketin 12 kuruş olması gerekir."
    },
    {
      "title": "Kesirli kuruş",
      "body": "Dört metrelik paketin metresi 3,5 kuruşa gelir. Müşterinin kasada kesirli bir para verdiğini söyleyemeyiz. Paket için istenen tutar tam 14 kuruştur."
    }
  ],
  "worked": {
    "title": "Metresi ucuz, paketi pahalı",
    "prompt": "A dükkânı 3 metreyi 12 kuruşa, B dükkânı 5 metreyi 15 kuruşa veriyor. Tam 3 metreye ihtiyacın var. Paketler bölünmüyor. Ne seçersin?",
    "steps": [
      "A’da metre fiyatı 12/3 = 4 kuruş. B’de 15/5 = 3 kuruş.",
      "İki paket de ihtiyacı karşılıyor. B’yi alırsan 2 metre artar ve kasada 3 kuruş fazla ödersin."
    ],
    "result": "Artanı kullanamayacaksan A paketiyle ihtiyacını daha az harcayarak karşılarsın. B’nin metre fiyatı yine daha düşük."
  },
  "misconceptions": [
    {
      "myth": "Ucuz paket her zaman daha ucuz kumaş demek.",
      "truth": "İki metrelik paketin toplamı daha düşük. Bir metreye düşen 7 kuruş ise köşenin 6 kuruşundan yüksek."
    },
    {
      "myth": "Metresi 6 kuruşsa 6 kuruşla bir metre alabilirim.",
      "truth": "Satıcı yalnız üç metrelik paketler sunuyor olabilir. Tek metre satılıp satılmadığını ayrıca kontrol et."
    }
  ],
  "glossary": [
    {
      "term": "Birim fiyat",
      "definition": "Ödenmesi istenen toplam bedelin miktar birimine düşen payı."
    },
    {
      "term": "İlan fiyatı",
      "definition": "Bir satıcının duyurduğu koşullar için istediği bedel."
    },
    {
      "term": "İşlem fiyatı",
      "definition": "Gerçekleşmiş alışverişte tarafların uyguladığı bedel."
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
      "Birim fiyat",
      "İlan fiyatı",
      "İşlem fiyatı"
    ],
    "body": [
      "Aynı gazetenin farklı sayılarından küçük bir fiyat dizisi kur. Her satıra tarih, kumaş sınıfı, en, uzunluk, ödeme biçimi ve istenen tutarı yaz. Metre fiyatı değiştiğinde bunun paket boyundan mı, toplam fiyattan mı kaynaklandığını ayrı ayrı sınayabilirsin. Satış defteri bulursan gerçekleşen fiyatlar için ayrı bir sütun aç."
    ]
  },
  "quiz": [
    {
      "question": "14 kuruşa iki metre bez sunuluyorsa metre fiyatı kaç kuruş olur?",
      "options": [
        "3,5 kuruş",
        "6 kuruş",
        "7 kuruş"
      ],
      "answer": 2,
      "explanation": "14 kuruşu iki eşit parçaya böldüğünde her metreye 7 kuruş düşer."
    },
    {
      "question": "İkinci paket aynı bedelle dört metreye çıkarsa ne değişir?",
      "options": [
        "Metre fiyatı yarıya iner.",
        "Metre fiyatı iki katına çıkar.",
        "Paket fiyatı iki katına çıkar."
      ],
      "answer": 0,
      "explanation": "14 kuruşu iki yerine dört paya bölünce bir payın bedeli 7 kuruştan 3,5 kuruşa iner."
    },
    {
      "question": "Dükkânın müşteriden gerçekten kaç kuruş aldığını hangisi daha iyi gösterir?",
      "options": [
        "İlanın başlığı",
        "Aynı satışa ait makbuz",
        "Kumaşın deseni"
      ],
      "answer": 1,
      "explanation": "İlan istenen tutarı verir. Müşteriden alınan ödeme makbuzda aranır."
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
      "note": "Gazete koleksiyonunda farklı tarih ve baskılardaki ilanların nasıl bulunabileceğini incele."
    },
    {
      "title": "National Archives · Belge inceleme kılavuzları",
      "url": "https://www.archives.gov/education/lessons/worksheets",
      "note": "Bir belgenin kim için ve ne amaçla düzenlendiğini araştırırken kullanılan sorulara göz at."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "2 metre": {
      "at": 537,
      "question": "Alt bezin sonu cetvelde nereye denk geliyor ve 14 kuruş kaç eşit paya ayrılacak?",
      "description": "Alt şerit 2 metreye uzanıyor. Ortadaki kesim çizgisi iki eşit payı ayırıyor. Üst şerit üç metre."
    },
    "4 metre": {
      "at": 511,
      "question": "Hanın toplam fiyatı aynı kalırken cetvelde kaç metreye yayıldı?",
      "description": "Alt şerit 4 metreye ulaşıyor. Üç iç çizgi dört adet bir metrelik pay oluşturuyor. Etikette 14 kuruş yazıyor."
    }
  },
  "reading": {
    "question": "En ucuz bez hangi dükkânda?",
    "intro": "Cebinde 15 kuruş var. Hanın 14 kuruşluk paketini alabiliyorsun. Köşedeki 18 kuruşluk paketi alamıyorsun. Peki bir metre için daha az ödeyeceğin dükkân hangisi?",
    "lens": "Toplam bedeli sabit tutan etikete bak. Bez daha çok parçaya ayrıldıkça bir metrelik parçaya düşen kuruşları karşılaştır.",
    "takeaway": "Bir paketi satın alıp alamayacağını toplam bedel söyler. Aynı nitelikte iki bezi uzunluk bakımından karşılaştırmak için ise metre fiyatını bulursun.",
    "practice": "Hangi fiyatın değiştiğini bul"
  }
};
