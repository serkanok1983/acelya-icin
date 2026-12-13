window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["lorenz-egrisi-ve-gini"] = {
  "predict": "Aktarımdan sonra en düşük gelirli iki kişinin toplam payı yüzde kaç olacak?",
  "transfer": {
    "prompt": "Bir kasabada herkesin geliri tam iki katına çıktı. En düşük ve en yüksek gelir arasındaki para farkı büyüdü. Lorenz eğrisi ve Gini katsayısı da değişir mi?",
    "answer": "Her grubun toplam geliri ile kasabanın toplam geliri aynı oranda artar. Dolayısıyla grupların gelir payları korunur. Lorenz eğrisi yerinde kalır ve ondan hesaplanan Gini katsayısı da aynı çıkar."
  },
  "slug": "lorenz-egrisi-ve-gini",
  "title": "Lorenz Eğrisi ve Gini Katsayısı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?",
  "hook": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?",
  "bigIdea": "Lorenz eğrisinde yatay eksen en düşük gelirden başlayarak kapsanan nüfus yüzdesini, düşey eksen o insanların toplu gelir payını gösterir. Köşegen tam eşitliği temsil eder.",
  "story": [
    "Bir kooperatifin dört üyesi bir dönemde 10, 25, 25 ve 40 pay alıyor. Muhasebeci toplamı değiştirmeden en yüksek paydan en düşüğe aktarım yapıyor. Yalnız ortalamayı gösteren bir raporda her iki düzenlemede de kişi başına 25 pay görünür.",
    "Eğrinin iki ucu her aktarımda yerinde kalır. Başlangıçta kimse, sonda herkes hesaba katılmıştır. İki ayrı toplumun eğrileri kesişirse tek bir Gini değeri, hangi gelir diliminde fark doğduğunu açıklamaya yetmez."
  ],
  "core": [
    {
      "heading": "Lorenz eğrisi",
      "body": "Birikimli nüfus payına karşı birikimli gelir payının izi. Lorenz eğrisinde yatay eksen en düşük gelirden başlayarak kapsanan nüfus yüzdesini, düşey eksen o insanların toplu gelir payını gösterir. Köşegen tam eşitliği temsil eder."
    },
    {
      "heading": "Gini katsayısı",
      "body": "Eşitlik doğrusu ile Lorenz eğrisi arasındaki alanın eşitlik doğrusu altındaki alana oranı. Yeni paylar 15, 25, 25 ve 35’tir. Nüfusun yarısı en düşük gelirli iki kişiden oluşur. İlk ikisinin geliri 40, en yüksek gelir 35 birimdir. Toplam 100 olduğu için bunlar doğrudan yüzdedir."
    },
    {
      "heading": "Birikimli pay",
      "body": "Sıralı grupların bir noktaya kadar toplanan payı. Dört gelir eşitlendiğinde her nüfus dilimi kendi büyüklüğünde gelir payı alır. Eğrinin iki ucu her aktarımda yerinde kalır. Başlangıçta kimse, sonda herkes hesaba katılmıştır. İki ayrı toplumun eğrileri kesişirse tek bir Gini değeri, hangi gelir diliminde fark doğduğunu açıklamaya yetmez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. En yüksek gelirden en düşüğe aktarım ayarını değiştirince “Birikimli gelir payı (%)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 0 birim",
        "predict": "Aktarım yokken en düşük gelirli üye toplamın hangi bölümünü alır?",
        "do": "“En yüksek gelirden en düşüğe aktarım” ayarını 0 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Nüfusun %25’i = 10 / Nüfusun %50’si = 35 / Nüfusun %75’i = 60 / Nüfusun tamamı = 100. Gini katsayısı 0,225. Toplam gelir 100 birim.",
        "explain": "İlk nokta gelir sıralamasındaki tek kişiyi kapsar."
      },
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 5 birim",
        "predict": "Beş birim aktarınca eğrinin son noktası hareket eder mi?",
        "do": "“En yüksek gelirden en düşüğe aktarım” ayarını 5 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Nüfusun %25’i = 15 / Nüfusun %50’si = 40 / Nüfusun %75’i = 65 / Nüfusun tamamı = 100. Gini katsayısı 0,15. Toplam gelir 100 birim.",
        "explain": "En üst gelirden çıkan tutar en düşük gelire eklendiği için toplam değişmez."
      },
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 15 birim",
        "predict": "On beş birim aktarınca köşegenle eğri arasında ne kadar açıklık kalır?",
        "do": "“En yüksek gelirden en düşüğe aktarım” ayarını 15 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Nüfusun %25’i = 25 / Nüfusun %50’si = 50 / Nüfusun %75’i = 75 / Nüfusun tamamı = 100. Gini katsayısı 0. Toplam gelir 100 birim.",
        "explain": "Dört gelir eşitlendiğinde her nüfus dilimi kendi büyüklüğünde gelir payı alır."
      }
    ]
  },
  "wow": [
    {
      "title": "Birikimli pay",
      "body": "Aktarım yokken en düşük gelirli üye toplamın hangi bölümünü alır? İlk nokta gelir sıralamasındaki tek kişiyi kapsar. Gini katsayısı 0,225. Toplam gelir 100 birim."
    },
    {
      "title": "Aktarım",
      "body": "Beş birim aktarınca eğrinin son noktası hareket eder mi? En üst gelirden çıkan tutar en düşük gelire eklendiği için toplam değişmez. Gini katsayısı 0,15. Toplam gelir 100 birim."
    },
    {
      "title": "Tam eşitlik",
      "body": "On beş birim aktarınca köşegenle eğri arasında ne kadar açıklık kalır? Dört gelir eşitlendiğinde her nüfus dilimi kendi büyüklüğünde gelir payı alır. Gini katsayısı 0. Toplam gelir 100 birim."
    }
  ],
  "worked": {
    "prompt": "Beş birim aktarıldığında en alttaki iki kişinin ve en üsttekinin gelir payları ne olur?",
    "steps": [
      "Yeni paylar 15, 25, 25 ve 35’tir. Nüfusun yarısı en düşük gelirli iki kişiden oluşur.",
      "İlk ikisinin geliri 40, en yüksek gelir 35 birimdir. Toplam 100 olduğu için bunlar doğrudan yüzdedir."
    ],
    "result": "Nüfusun yarısı gelirin %40’ını alır. Başlangıçta aynı nokta %35’ti."
  },
  "misconceptions": [
    {
      "myth": "Aynı ortalama aynı dağılım demektir.",
      "truth": "Dört üyenin toplamı sabitken paylar değişebilir. Düşük gelirli iki üyeyi birlikte izlemek bu farkı görünür kılar."
    },
    {
      "myth": "Gini katsayısı zenginlik miktarını verir.",
      "truth": "Tüm gelirleri aynı pozitif sayı ile çarpmak gelir paylarını ve katsayıyı korur."
    }
  ],
  "glossary": [
    {
      "term": "Lorenz eğrisi",
      "definition": "Birikimli nüfus payına karşı birikimli gelir payının izi."
    },
    {
      "term": "Gini katsayısı",
      "definition": "Eşitlik doğrusu ile Lorenz eğrisi arasındaki alanın eşitlik doğrusu altındaki alana oranı."
    },
    {
      "term": "Birikimli pay",
      "definition": "Sıralı grupların bir noktaya kadar toplanan payı."
    },
    {
      "term": "Aktarım",
      "definition": "Bir kişinin gelirinden başka bir kişiye geçen tutar."
    },
    {
      "term": "Tam eşitlik",
      "definition": "Eşit ağırlıkta her kişinin aynı gelire sahip olması."
    }
  ],
  "bridge": {
    "body": "İki mahallenin gelirlerini birleştirmeden önce kişi ağırlıklarını ve gelir tanımını eşleştir. Ortalamaları aynı olan iki grubun alt yarısına düşen payı ayrıca raporla.",
    "topics": [
      "Lorenz eğrisi",
      "Gini katsayısı",
      "Birikimli pay"
    ]
  },
  "quiz": [
    {
      "question": "En yüksek gelirden en düşüğe aktarım → 0 birim. “Nüfusun %50’si” satırında hangi değeri bulursun?",
      "options": [
        "%35",
        "%40",
        "%50"
      ],
      "answer": 0,
      "explanation": "İlk nokta gelir sıralamasındaki tek kişiyi kapsar. Gini katsayısı 0,225. Toplam gelir 100 birim."
    },
    {
      "question": "Lorenz Eğrisi ve Gini Katsayısı örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Dört üyenin toplamı sabitken paylar değişebilir. Düşük gelirli iki üyeyi birlikte izlemek bu farkı görünür kılar.",
        "Aynı ortalama aynı dağılım demektir.",
        "Gini katsayısı zenginlik miktarını verir."
      ],
      "answer": 0,
      "explanation": "Dört üyenin toplamı sabitken paylar değişebilir. Düşük gelirli iki üyeyi birlikte izlemek bu farkı görünür kılar. Eğrinin iki ucu her aktarımda yerinde kalır. Başlangıçta kimse, sonda herkes hesaba katılmıştır. İki ayrı toplumun eğrileri kesişirse tek bir Gini değeri, hangi gelir diliminde fark doğduğunu açıklamaya yetmez."
    },
    {
      "question": "En yüksek gelirden en düşüğe aktarım → 15 birim. “Nüfusun %50’si” satırında hangi değeri bulursun?",
      "options": [
        "%35",
        "%50",
        "%40"
      ],
      "answer": 1,
      "explanation": "Dört gelir eşitlendiğinde her nüfus dilimi kendi büyüklüğünde gelir payı alır. Gini katsayısı 0. Toplam gelir 100 birim."
    }
  ],
  "next": [
    {
      "href": "yoksulluk-acigi.html",
      "title": "Yoksulluk Sınırı ve Açık Endeksi",
      "why": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?"
    },
    {
      "href": "esdeger-hane-geliri.html",
      "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
      "why": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?"
    }
  ],
  "sources": [
    {
      "title": "Dünya Bankası · Gini tanımı",
      "url": "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.GINI",
      "note": "Lorenz eğrisindeki birikimli paylar ile Gini katsayısı arasındaki ilişkiyi tanımlar."
    },
    {
      "title": "Dünya Bankası · Yoksulluk ve eşitsizlik göstergeleri",
      "url": "https://datatopics.worldbank.org/world-development-indicators/themes/poverty-and-inequality.html",
      "note": "Aynı gelir ortalamasını taşıyan dağılımları karşılaştırırken hangi göstergelerin birlikte okunacağını gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
