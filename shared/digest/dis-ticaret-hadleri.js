window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dis-ticaret-hadleri"] = {
  "slug": "dis-ticaret-hadleri",
  "title": "Dış Ticaret Haddi ve Satın Alma Gücü",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İhracat fiyatları artarken ithalat karşısındaki satın alma gücü yine de düşebilir mi?",
  "hook": "İhracat fiyatları artarken ithalat karşısındaki satın alma gücü yine de düşebilir mi?",
  "predict": "Aynı ihracat geliriyle baz döneme göre ne kadar ithalat yapılabilecek?",
  "transfer": {
    "prompt": "Bir ülkenin ihracat fiyat endeksi 100’den 110’a, ithalat fiyat endeksi 100’den 125’e çıkıyor. İhraç ürünleri pahalandığı hâlde ticaret haddi neden düşebilir?",
    "answer": "İthal edilen ürünler daha hızlı pahalanmıştır. Yeni ticaret haddi 100 × 110/125 = 88 olur. Başlangıca göre aynı miktardaki ihracatın satın alabildiği ithalat miktarı, sabit sepet varsayımıyla yüzde 12 azalır."
  },
  "bigIdea": "Net değişim ticaret haddi ihracat fiyat endeksinin ithalat fiyat endeksine oranının yüz katıdır. Miktarlar ve döviz kurları hakkında ek varsayımlar yapmadan yalnız fiyatların göreli hareketi yorumlanır.",
  "story": [
    "İki mal sepeti için baz dönemde fiyat endeksleri 100 olsun. Yeni dönemde ithalat sepeti 120’ye çıkmış durumda. İhracat sepetinin fiyat endeksini değiştirip aynı ihracat miktarının baz döneme göre ne kadar ithalat satın alabildiğini izle.",
    "Bu ölçüde ihracat hacmi yoktur. Bir malın fiyatı yükselse bile çok daha az satıldığında toplam ihracat geliri düşebilir. Model ikili fiyat oranını açıklarken ticaret dengesi, gelir dağılımı ve refah konusunda hüküm vermez."
  ],
  "core": [
    {
      "heading": "İhracat fiyatı",
      "body": "Satılan mal sepetinin birim fiyatını izleyen büyüklük. Net değişim ticaret haddi ihracat fiyat endeksinin ithalat fiyat endeksine oranının yüz katıdır. Miktarlar ve döviz kurları hakkında ek varsayımlar yapmadan yalnız fiyatların göreli hareketi yorumlanır."
    },
    {
      "heading": "İthalat fiyatı",
      "body": "Satın alınan dış mal sepetinin karşılaştırmalı fiyatı. İhracat ve ithalat fiyatlarını aynı baz yıl üzerinde karşılaştır. 150 / 120 = 1,25 oranını baz yüz ölçeğine getir."
    },
    {
      "heading": "Ticaret haddi",
      "body": "İhracat fiyatının ithalat fiyatına göre değişimini gösteren endeks. Satılan ve alınan miktarlar bilinmeden ticaret bilançosu hesaplanamaz. Bu ölçüde ihracat hacmi yoktur. Bir malın fiyatı yükselse bile çok daha az satıldığında toplam ihracat geliri düşebilir. Model ikili fiyat oranını açıklarken ticaret dengesi, gelir dağılımı ve refah konusunda hüküm vermez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. İhracat fiyat endeksi ayarını değiştirince “Baz dönem = 100” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "İhracat fiyat endeksi · 90 endeks",
        "predict": "İhracat endeksi 90’a indiğinde aynı ihracat miktarının alım gücü baz döneme göre neden düşer?",
        "do": "“İhracat fiyat endeksi” ayarını 90 endeks olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İhracat fiyat endeksi = 90 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 75. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 0,75 katı.",
        "explain": "Payda 120 iken payın daha küçük kalması oranı aşağı çeker."
      },
      {
        "title": "İhracat fiyat endeksi · 120 endeks",
        "predict": "İki endeks 120 olduğunda baz dönemin hangi özelliği geri gelir?",
        "do": "“İhracat fiyat endeksi” ayarını 120 endeks olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İhracat fiyat endeksi = 120 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 100. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1 katı.",
        "explain": "İki nominal fiyat artmış olsa da iki sepetin fiyatları arasındaki oran baz dönemdeki değerine döner."
      },
      {
        "title": "İhracat fiyat endeksi · 150 endeks",
        "predict": "İhracat endeksi 150 olunca dış ticaret fazlası çıkarmak mümkün mü?",
        "do": "“İhracat fiyat endeksi” ayarını 150 endeks olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İhracat fiyat endeksi = 150 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 125. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1,25 katı.",
        "explain": "Satılan ve alınan miktarlar bilinmeden ticaret bilançosu hesaplanamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Ticaret haddi",
      "body": "İhracat endeksi 90’a indiğinde aynı ihracat miktarının alım gücü baz döneme göre neden düşer? Payda 120 iken payın daha küçük kalması oranı aşağı çeker. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 0,75 katı."
    },
    {
      "title": "Hacim",
      "body": "İki endeks 120 olduğunda baz dönemin hangi özelliği geri gelir? İki nominal fiyat artmış olsa da iki sepetin fiyatları arasındaki oran baz dönemdeki değerine döner. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1 katı."
    },
    {
      "title": "Baz sepet",
      "body": "İhracat endeksi 150 olunca dış ticaret fazlası çıkarmak mümkün mü? Satılan ve alınan miktarlar bilinmeden ticaret bilançosu hesaplanamaz. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1,25 katı."
    }
  ],
  "worked": {
    "prompt": "İthalat endeksi 120 ve ihracat endeksi 150 iken ticaret haddini bul.",
    "steps": [
      "İhracat ve ithalat fiyatlarını aynı baz yıl üzerinde karşılaştır.",
      "150 / 120 = 1,25 oranını baz yüz ölçeğine getir."
    ],
    "result": "Ticaret haddi 125’tir. Sabit ihracat miktarıyla alınabilen ithalat miktarı baz döneme göre yüzde 25 artar."
  },
  "misconceptions": [
    {
      "myth": "İhracat fiyatı yükselince ticaret haddi mutlaka iyileşir.",
      "truth": "İthalat fiyatı daha hızlı yükselirse fiyatların oranı düşer."
    },
    {
      "myth": "Ticaret haddi tek başına dış ticaret fazlasıdır.",
      "truth": "Fazla veya açık için fiyatlarla birlikte işlem hacimleri de gerekir."
    }
  ],
  "glossary": [
    {
      "term": "İhracat fiyatı",
      "definition": "Satılan mal sepetinin birim fiyatını izleyen büyüklük."
    },
    {
      "term": "İthalat fiyatı",
      "definition": "Satın alınan dış mal sepetinin karşılaştırmalı fiyatı."
    },
    {
      "term": "Ticaret haddi",
      "definition": "İhracat fiyatının ithalat fiyatına göre değişimini gösteren endeks."
    },
    {
      "term": "Hacim",
      "definition": "Fiyat etkisinden ayrılan fiziksel ticaret miktarı."
    },
    {
      "term": "Baz sepet",
      "definition": "Endeksin başlangıç karşılaştırmasına ait ürün bileşimi."
    }
  ],
  "bridge": {
    "body": "Petrol ithal eden ve başka ürün ihraç eden iki temsili ekonomi için fiyat haberlerini karşılaştır. Birinin ihracat fiyatına ilişkin manşet, ithalat sepeti bilinmeden yeterli değildir.",
    "topics": [
      "İhracat fiyatı",
      "İthalat fiyatı",
      "Ticaret haddi"
    ]
  },
  "quiz": [
    {
      "question": "İhracat fiyat endeksi → 90 endeks. “Dış ticaret haddi” satırında hangi değeri bulursun?",
      "options": [
        "100 endeks puanı",
        "125 endeks puanı",
        "75 endeks puanı"
      ],
      "answer": 2,
      "explanation": "Payda 120 iken payın daha küçük kalması oranı aşağı çeker. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 0,75 katı."
    },
    {
      "question": "Dış Ticaret Haddi ve Satın Alma Gücü örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İhracat fiyatı yükselince ticaret haddi mutlaka iyileşir.",
        "Ticaret haddi tek başına dış ticaret fazlasıdır.",
        "İthalat fiyatı daha hızlı yükselirse fiyatların oranı düşer."
      ],
      "answer": 2,
      "explanation": "İthalat fiyatı daha hızlı yükselirse fiyatların oranı düşer. Bu ölçüde ihracat hacmi yoktur. Bir malın fiyatı yükselse bile çok daha az satıldığında toplam ihracat geliri düşebilir. Model ikili fiyat oranını açıklarken ticaret dengesi, gelir dağılımı ve refah konusunda hüküm vermez."
    },
    {
      "question": "İhracat fiyat endeksi → 150 endeks. “Dış ticaret haddi” satırında hangi değeri bulursun?",
      "options": [
        "125 endeks puanı",
        "75 endeks puanı",
        "100 endeks puanı"
      ],
      "answer": 0,
      "explanation": "Satılan ve alınan miktarlar bilinmeden ticaret bilançosu hesaplanamaz. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1,25 katı."
    }
  ],
  "next": [
    {
      "href": "laspeyres-ve-paasche.html",
      "title": "Fiyat Endekslerinde İki Sepet",
      "why": "Aynı iki fiyat artışını izleyen iki endeks neden ayrı değerler verir?"
    },
    {
      "href": "buyumeye-katki.html",
      "title": "Toplam Büyümede Alt Grupların Katkısı",
      "why": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?"
    }
  ],
  "sources": [
    {
      "title": "OECD · Dış ticaret haddi",
      "url": "https://www.oecd.org/en/data/indicators/terms-of-trade.html",
      "note": "İhracat ve ithalat fiyat endekslerinin oranını tanımlar."
    },
    {
      "title": "Dünya Bankası · İhracat ve ithalat fiyat endekslerinin oranı",
      "url": "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/TT.PRI.MRCH.XD.WD",
      "note": "Mal ticaretinde baz dönem ve fiyat oranı seçiminin göstergeye nasıl yansıdığını belgeler."
    }
  ],
  "revision": "Aralık 2026"
};
