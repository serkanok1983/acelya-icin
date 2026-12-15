window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ilanlarda-fiyat-ve-olcu"] = {
  "slug": "ilanlarda-fiyat-ve-olcu",
  "predict": "Hanın paketindeki her bir metreye kaç kuruş düşer ve hangi dükkân metre başına daha az ister?",
  "transfer": {
    "prompt": "Bir gazetede altı defter 42 kuruşa, başka bir ilanda dokuz defter 54 kuruşa sunuluyor. İkinci satıcının daha çok defter sattığı sonucuna varabilir misin?",
    "answer": "İlk ilanda defter başına 7, ikincisinde 6 kuruş isteniyor. Teklifleri böyle karşılaştırabilirsin. Hangi satıcının daha çok defter sattığını öğrenmek için satış kayıtlarına da bakman gerekir."
  },
  "title": "Eski İlanda Fiyatın Birimi",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kumaş ilanında 14 ve 18 kuruş yazıyor. Bezleri cetvelde aç, aynı uzunluğun bedelini bul ve ucuz görünen paketin hangi durumda pahalıya geldiğini gör.",
  "hook": "Gazetede 14 kuruşluk bez, 18 kuruşluk bezden ucuz görünüyor. Kumaşları birer metrelik parçalara ayırınca aynı dükkân mı öne çıkar?",
  "bigIdea": "Paketin toplam fiyatını uzunluğuna böldüğünde bir metreye düşen bedeli bulursun. Bu hesap iki teklifi aynı ölçüde karşılaştırır. Satışın gerçekleşip gerçekleşmediğini öğrenmek için ayrıca işlem kaydı gerekir.",
  "story": [
    "Bir terzinin eski gazete kupürlerini düzenliyorsun. Köşedeki dükkân üç metre pamuklu bez için 18 kuruş, hanın içindeki dükkân iki metre için 14 kuruş istiyor. Hanın fiyatı kırmızı kalemle çevrilmiş. Yanında tek kelime var. “Ucuz!”",
    "Masaya iki şerit ser. Köşedeki dükkân için üç eşit parça çizip 18 kuruşu bunlara paylaştır. Hanın iki parçasına da 14 kuruşu bölüştür. Her iki şeridin yalnız ilk metresini açık bırak. Bu küçük kesitte fiyatların sırası tersine dönüyor.",
    "Şimdi ilanın ikinci baskısı geldiğini düşün. Hanın fiyatı hâlâ 14 kuruş ama bu kez aynı tutara dört metre bez veriyor. Terzinin “Ucuz!” derken paket için mi, aynı uzunluk için mi konuştuğunu anlayabilmek için ona ne sorardın?"
  ],
  "core": [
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
    "intro": "İki dükkân için paket fiyatıyla metre fiyatını ayrı ayrı yaz. Önce hangi tutarları böleceğini söyle, sonra kartlardaki hesabı aç.",
    "experiments": [
      {
        "title": "Köşe dükkânı · ilk okuma",
        "predict": "Köşedeki dükkânın fiyatını üç eşit paya bölünce bir metrelik pay kaç kuruş eder?",
        "do": "“Köşe dükkânı”nı aç. Üç kutu çiz. Toplam 18 kuruşu kutulara eşit dağıt.",
        "observe": "Kutuların her birine 6 kuruş düşüyor. Üç kutu yine 18 kuruş ediyor.",
        "explain": "Bu hesap bir metrenin paketteki payını gösterir. Satıcı tek metre kesip vermeyi kabul etmeyebilir."
      },
      {
        "title": "Han içi dükkân · karşılaştırma",
        "predict": "Paketine daha az ödediğin dükkânda metre fiyatı da daha düşük mü?",
        "do": "“Han içi dükkân”ı aç. 14 kuruşu iki metreye böl. Sonra yan yana görünümde iki metre fiyatını karşılaştır.",
        "observe": "Hanın paketi 4 kuruş daha ucuz. Metresi ise 7 kuruşa geliyor ve köşeden 1 kuruş daha pahalı.",
        "explain": "İlk fark paketler, ikinci fark eşit uzunluklar arasındadır. Rakamın yanına hangi miktara ait olduğunu yaz."
      },
      {
        "title": "İşlem fiyatı · sınır",
        "predict": "Hanın paketi dört metreye çıkarsa etiket değişmeden fiyat sırası döner mi?",
        "do": "Animasyonda “4 metre”yi seç. Dört paydan birine düşen tutarı hesapla ve 6 kuruşla karşılaştır.",
        "observe": "14 ÷ 4 = 3,5 kuruş. Hanın metre fiyatı köşenin 2,5 kuruş altına iniyor.",
        "explain": "Toplam bedel sabitken miktar iki katına çıktı. Bir metreye düşen bedel yarıya indi."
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
    "title": "İki metreye ihtiyacın varsa",
    "prompt": "İlk ilanlarda paketler bozulmadan satılıyor. Yalnız iki metre bez gerekiyor. Bugün kasadan en az para hangi dükkânda çıkar?",
    "steps": [
      "Köşede bir paket üç metre ve 18 kuruş. İhtiyacını karşılıyor, bir metre artıyor.",
      "Handa bir paket iki metre ve 14 kuruş. İhtiyacın tam karşılanıyor.",
      "Kumaşın kalanını sonradan kullanıp kullanamayacağını düşün. Şimdiki soru yalnız bugünkü ödemeyle ilgili."
    ],
    "result": "Bugün handa 4 kuruş daha az öderim. Köşede ise aldığım her metreye düşen bedel daha düşük. İki kararın dayandığı ölçü farklı."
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
  }
};
