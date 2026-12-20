window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dis-ticaret-hadleri"] = {
  "slug": "dis-ticaret-hadleri",
  "title": "Dış Ticaret Haddi ve Satın Alma Gücü",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Daha pahalıya sattığın ürün sana neden daha az mal getirebilir? İhracatı 120’de tut. İthalat fiyat endeksini 120’den 150’ye çıkar.",
  "hook": "Daha pahalıya sattığın ürün sana neden daha az mal getirebilir? Üç sandık ürün götürüp başka bir üründen üç sandık alabiliyordun. Şimdi senin sattığın pahalandı. Fakat dönüşte yükleyeceğin sandıkların da fiyatı değişti. İki fiyatı tek ölçüde nasıl birleştirirsin?",
  "predict": "Aynı ihracat geliriyle baz döneme göre ne kadar ithalat yapılabilecek?",
  "transfer": {
    "prompt": "Baz dönemde üç sandık satıp altı sandık alabiliyorsan ticaret haddi 125 olduğunda ne alabilirsin?",
    "answer": "İlk altı sandıklık ithalatı 1,25 ile çarparım. Aynı ihracat miktarıyla 7,5 sandıklık ürün alabilirim."
  },
  "bigIdea": "Dış ticaret haddi aynı baz dönemdeki ihracat ve ithalat fiyat endekslerinin oranının yüz katıdır. Satılan miktarı sabit tutarsan alınabilen ithalat miktarındaki göreli değişimi gösterir.",
  "story": [
    "İki mal sepeti için baz dönemde fiyat endeksleri 100 olsun. Yeni dönemde ithalat sepeti 120’ye çıkmış durumda. İhracat sepetinin fiyat endeksini değiştirip aynı ihracat miktarının baz döneme göre ne kadar ithalat satın alabildiğini izle.",
    "Bu ölçüde ihracat hacmi yoktur. Bir malın fiyatı yükselse bile çok daha az satıldığında toplam ihracat geliri düşebilir. Model ikili fiyat oranını açıklarken ticaret dengesi, gelir dağılımı ve refah konusunda hüküm vermez.",
    "Limandaki iki sütunda satılan ve alınan sandıkların fiyatları yazıyor. Tüccar geçen yıl bir sandık verip karşılığında iki sandık alabiliyormuş. Şimdi yine iki sandık alabilecek mi? Bir yılda geminin kaç kez sefere çıktığını bilmeden de bu sorunun yanıtı bulunabilir."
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
    },
    {
      "heading": "Yüzün anlamı",
      "body": "Her iki fiyat endeksini başlangıçta 100 alıyoruz. Örnekte ayrıca üç sandık karşılığında üç sandık alınabildiğini varsaydık. Endekslerin eşit olması iki malın para cinsinden fiyatlarının aynı olduğunu tek başına göstermez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Baz yıla göre satın alma gücü</strong>",
        "İthalat endeksi 120 ve ihracat endeksi 150 iken ticaret haddini bul.",
        "İhracat ve ithalat fiyatlarını aynı baz yıl üzerinde karşılaştır.",
        "150 / 120 = 1,25 oranını baz yüz ölçeğine getir.",
        "Ticaret haddi 125’tir. Sabit ihracat miktarıyla alınabilen ithalat miktarı baz döneme göre yüzde 25 artar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#sandik-degisi\">Üç sandığın karşılığını bul</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Üç sandığın karşılığını bul",
        "id": "deney-sandik-degisi",
        "predict": "Satış fiyatın yükselse bile aynı miktar ürünle daha az sandık alabilir misin?",
        "do": "İhracatı 120’de tut. İthalat fiyat endeksini 120’den 150’ye çıkar.",
        "observe": "Üstteki üç sandık sabitken alttaki üçüncü sandığın bir bölümü boşalır.",
        "explain": "Kesirli sandık mal miktarını anlatıyor. Taşıma giderlerini ve miktar değişimlerini hesaba katmadık."
      },
      {
        "title": "İhracat fiyat endeksi · 90 endeks",
        "predict": "İhracat endeksi 90’a indiğinde aynı ihracat miktarının alım gücü baz döneme göre neden düşer?",
        "do": "“İhracat fiyat endeksi” ayarını 90 endeks olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İhracat fiyat endeksi = 90 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 75. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 0,75 katı.",
        "explain": "Payda 120 iken payın daha küçük kalması oranı aşağı çeker.",
        "id": "deney-ihracat-fiyat-endeksi-90-endeks"
      },
      {
        "title": "İhracat fiyat endeksi · 120 endeks",
        "predict": "İki endeks 120 olduğunda baz dönemin hangi özelliği geri gelir?",
        "do": "“İhracat fiyat endeksi” ayarını 120 endeks olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İhracat fiyat endeksi = 120 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 100. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1 katı.",
        "explain": "İki nominal fiyat artmış olsa da iki sepetin fiyatları arasındaki oran baz dönemdeki değerine döner.",
        "id": "deney-ihracat-fiyat-endeksi-120-endeks"
      },
      {
        "title": "İhracat fiyat endeksi · 150 endeks",
        "predict": "İhracat endeksi 150 olunca dış ticaret fazlası çıkarmak mümkün mü?",
        "do": "“İhracat fiyat endeksi” ayarını 150 endeks olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İhracat fiyat endeksi = 150 / İthalat fiyat endeksi = 120 / Dış ticaret haddi = 125. Sabit ihracat miktarının ithalat satın alma gücü baz dönemdekinin 1,25 katı.",
        "explain": "Satılan ve alınan miktarlar bilinmeden ticaret bilançosu hesaplanamaz.",
        "id": "deney-ihracat-fiyat-endeksi-150-endeks"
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
    "title": "Limanda yeni etiketler",
    "prompt": "İhracat fiyatı %20, ithalat fiyatı %50 arttı. Üç sandıkla ne kadar alabilirsin?",
    "steps": [
      "Baz dönemi 100 al. Endeksler 120 ve 150 olur.",
      "120/150 = 0,8 olduğundan ticaret haddi 80’dir.",
      "Başlangıçtaki üç sandığı 0,8 ile çarp."
    ],
    "result": "2,4 sandıklık mal alınabilir. İhracat fiyatı yükseldiği hâlde alım gücü %20 düştü."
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
      "question": "Ticaret haddi 100’de kaldıysa fiyatlar hakkında ne söylenebilir?",
      "options": [
        "Her iki fiyat da sabit kalmıştır",
        "İhracat miktarı iki katına çıkmıştır",
        "İki fiyat endeksinin değişim oranı aynı"
      ],
      "answer": 2,
      "explanation": "İki fiyat birlikte aynı oranda artsa da azalsa da oranları korunur."
    },
    {
      "question": "İki fiyat endeksi birlikte yükselirken dış ticaret haddi ne zaman düşebilir?",
      "options": [
        "İhracat fiyatı yükselince ticaret haddi mutlaka iyileşir.",
        "Ticaret haddi tek başına dış ticaret fazlasıdır.",
        "İthalat fiyatı daha hızlı yükselirse fiyatların oranı düşer."
      ],
      "answer": 2,
      "explanation": "İhracat fiyatını ithalat fiyatına bölüyorsun. Örneğin ikisi de 100 iken ihracat 110’a, ithalat 125’e çıkarsa ticaret haddi 100’den 88’e iner."
    },
    {
      "question": "İhracat fiyat endeksi 150, ithalat fiyat endeksi 120. Baz değeri 100 olan ticaret haddi nedir?",
      "options": [
        "125 endeks puanı",
        "75 endeks puanı",
        "100 endeks puanı"
      ],
      "answer": 0,
      "explanation": "150 / 120 = 1,25. Baz değeri 100 olan endeks 125’e yükselir. Aynı miktar ihracatla baz döneme göre %25 daha çok ithal ürün alınabilir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Daha pahalıya sattığın ürün sana neden daha az mal getirebilir?",
    "intro": "Üç sandık ürün götürüp başka bir üründen üç sandık alabiliyordun. Şimdi senin sattığın pahalandı. Fakat dönüşte yükleyeceğin sandıkların da fiyatı değişti. İki fiyatı tek ölçüde nasıl birleştirirsin?",
    "lens": "İhracat fiyatı yükselirken ikinci sandığın dolan kısmını izle. Baz dönem çizgisini geçmek için hangi fiyatın daha büyük olması gerekiyor?",
    "practice": "İki fiyatı birlikte izle",
    "takeaway": "Dış ticaret haddi aynı baz dönemdeki ihracat ve ithalat fiyat endekslerinin oranının yüz katıdır. Satılan miktarı sabit tutarsan alınabilen ithalat miktarındaki göreli değişimi gösterir."
  },
  "moments": {
    "120": {
      "at": 510,
      "question": "İhracat endeksi 120’ye geldiğinde sandık hangi işarete ulaşıyor?",
      "description": "İthalat da 120 olduğundan oran bir. Alım gücü baz dönemdeki düzeye döndü."
    },
    "150": {
      "at": 510,
      "question": "Bu kez 120’lik ihracat fiyatı sandığın ne kadarını karşılar?",
      "description": "İthalat endeksi 150. Bölüm 120/150 = 0,8 olduğundan sandığın beşte dördü dolar."
    }
  }
};
