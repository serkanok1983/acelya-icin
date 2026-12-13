window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yerinde-elektrik-kullanimi"] = {
  "predict": "Gündüz şebekeye kaç kilovatsaat verilir, gece şebekeden ne kadar alınır?",
  "transfer": {
    "prompt": "Bir atölyenin çatısı sabah 3, öğleden sonra 7 kWh üretiyor. Tüketim sırasıyla 6 ve 4 kWh. Depolama yoksa sabahki işlerden 2 kWh’lik kısmı öğleden sonraya almak ne kazandırır?",
    "answer": "Başta güneşten sabah 3, öğleden sonra 4 kWh kullanırsın. İşleri kaydırınca sabah yine 3, öğleden sonra 6 kWh kullanabilirsin. Bu iki zaman diliminde ihtiyaçla üretimin örtüştüğünü varsayarsan şebekeden aldığın enerji 3’ten 1 kWh’e iner."
  },
  "slug": "yerinde-elektrik-kullanimi",
  "title": "Güneş Elektriğini Yerinde Kullanmak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir binanın günlük üretimi tüketimine eşit olsa bile neden akşam dışarıdan enerji alır? Öz tüketim aynı zaman diliminde karşılaşan üretim ve talep kadardır.",
  "hook": "Bir binanın günlük üretimi tüketimine eşit olsa bile neden akşam dışarıdan enerji alır? Binanın gündüz güneş üretimi 12 kWh, gece üretimi sıfır.",
  "bigIdea": "Öz tüketim aynı zaman diliminde karşılaşan üretim ve talep kadardır. Günlük toplamların eşit olması tek başına güneş elektriğinin tamamının içeride kullanılmasını sağlamaz.",
  "story": [
    "Binanın gündüz güneş üretimi 12 kWh, gece üretimi sıfır. Toplam günlük tüketim de 12 kWh. Tüketimin ne kadarını güneşli saatlere taşıyacağını seç. Pil bulunmadığı için gündüz artan enerji şebekeye gider. Gündüz hiç yük yoksa üretilen on iki kilovatsaat nereye gider?",
    "Gerçek bir çatıda gündüz üretimi ile gündüz tüketimi eşit görünüyorsa hangi daha sık ölçümler anlık enerji alışverişini açığa çıkarır? Günün yalnız iki zaman dilimi vardır. Her dilimde üretim ve yükün eşzamanlı olduğu varsayılır. Saatlik dalgalanmalar, dönüşüm kaybı ve elektrik fiyatı hesaba girmez. Bütün talep gündüze geçince modele göre gece alımı neden kalmaz?"
  ],
  "core": [
    {
      "heading": "Öz tüketim",
      "body": "Yerel üretimin aynı tesiste eşzamanlı kullanılan bölümü. Öz tüketim aynı zaman diliminde karşılaşan üretim ve talep kadardır. Günlük toplamların eşit olması tek başına güneş elektriğinin tamamının içeride kullanılmasını sağlamaz.",
      "formula": "Yerinde kullanım = en küçük(12, gündüz talebi). Şebekeden alım = 12 − gündüz talebi, çünkü gece üretim yoktur."
    },
    {
      "heading": "Gündüz ile gece arasında paylaşım",
      "body": "Aynı gün hem alım hem veriş olur. İkisinin zaman dilimleri farklıdır. Altı kilovatsaatlik talep gündüze denk gelirse bu kısmı çatı karşılar. Kalan altı kilovatsaat gece şebekeden alınır. Gündüz ayrıca altı kilovatsaat dışarı verilir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Günün yalnız iki zaman dilimi vardır. Her dilimde üretim ve yükün eşzamanlı olduğu varsayılır. Saatlik dalgalanmalar, dönüşüm kaybı ve elektrik fiyatı hesaba girmez. Enerji akışlarının ne kadar kısa aralıklarda toplandığı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Güneş Elektriğini Yerinde Kullanmak grafiğine dön</a>. Yatay eksen gündüze alınan tüketim (kWh), düşey eksen kWh. Kesikli çizgi Şebekeden alınan enerji durumunu gösterir.",
    "experiments": [
      {
        "title": "Üretim varken boş bina",
        "predict": "Gündüz hiç yük yoksa üretilen on iki kilovatsaat nereye gider?",
        "do": "“Gündüze alınan tüketim” sürgüsünde 0 kWh değerini seç. Yerinde kullanılan üretim ile Şebekeden alınan enerji satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gündüze alınan tüketim 0 kWh değerinde Yerinde kullanılan üretim için 0 kWh, Şebekeden alınan enerji için 12 kWh okunur.",
        "explain": "Çatı üretse de o saatlerde bina kullanmadığı için tamamı dışarı verilir, gece talebi dışarıdan alınır."
      },
      {
        "title": "Gündüz ile gece arasında paylaşım",
        "predict": "Talebin yarısı gündüzken dışarıdan alım ve dışarıya veriş aynı anda mı olur?",
        "do": "“Gündüze alınan tüketim” sürgüsünde 6 kWh değerini seç. Yerinde kullanılan üretim ile Şebekeden alınan enerji satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gündüze alınan tüketim 6 kWh değerinde Yerinde kullanılan üretim için 6 kWh, Şebekeden alınan enerji için 6 kWh okunur.",
        "explain": "Aynı gün hem alım hem veriş olur. İkisinin zaman dilimleri farklıdır."
      },
      {
        "title": "Talep üretimle buluştuğunda",
        "predict": "Bütün talep gündüze geçince modele göre gece alımı neden kalmaz?",
        "do": "“Gündüze alınan tüketim” sürgüsünde 12 kWh değerini seç. Yerinde kullanılan üretim ile Şebekeden alınan enerji satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Gündüze alınan tüketim 12 kWh değerinde Yerinde kullanılan üretim için 12 kWh, Şebekeden alınan enerji için 0 kWh okunur.",
        "explain": "Basitleştirilmiş gündüz diliminde talep üretimle tümüyle örtüşür. Geceye talep taşınmaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Üretim varken boş bina",
      "body": "Çatı üretse de o saatlerde bina kullanmadığı için tamamı dışarı verilir, gece talebi dışarıdan alınır. Yerinde kullanılan üretim için 0 kWh, Şebekeden alınan enerji için 12 kWh okunur."
    },
    {
      "title": "Gündüz ile gece arasında paylaşım",
      "body": "Aynı gün hem alım hem veriş olur. İkisinin zaman dilimleri farklıdır. Yerinde kullanılan üretim için 6 kWh, Şebekeden alınan enerji için 6 kWh okunur."
    },
    {
      "title": "Talep üretimle buluştuğunda",
      "body": "Basitleştirilmiş gündüz diliminde talep üretimle tümüyle örtüşür. Geceye talep taşınmaz. Yerinde kullanılan üretim için 12 kWh, Şebekeden alınan enerji için 0 kWh okunur."
    }
  ],
  "worked": {
    "title": "Gündüz ile gece arasında paylaşım",
    "prompt": "Binanın gündüz güneş üretimi 12 kWh, gece üretimi sıfır. Toplam günlük tüketim de 12 kWh. Tüketimin ne kadarını güneşli saatlere taşıyacağını seç. Pil bulunmadığı için gündüz artan enerji şebekeye gider. Gündüze alınan tüketim 6 kWh için Yerinde kullanılan üretim ve Şebekeden alınan enerji değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Gündüze alınan tüketim 6 kWh için iki durumu aynı birimle yaz. Yerinde kullanım = en küçük(12, gündüz talebi). Şebekeden alım = 12 − gündüz talebi, çünkü gece üretim yoktur.",
      "Altı kilovatsaatlik talep gündüze denk gelirse bu kısmı çatı karşılar. Kalan altı kilovatsaat gece şebekeden alınır. Gündüz ayrıca altı kilovatsaat dışarı verilir.",
      "Çizelgenin 6 kWh satırında hesabı denetle. Yerinde kullanılan üretim için 6 kWh, Şebekeden alınan enerji için 6 kWh okunur."
    ],
    "result": "Yerinde kullanılan üretim için 6 kWh, Şebekeden alınan enerji için 6 kWh okunur. Aynı gün hem alım hem veriş olur. İkisinin zaman dilimleri farklıdır."
  },
  "misconceptions": [
    {
      "myth": "Günlük net sıfır tüketim şebekeden bağımsızlıktır.",
      "truth": "Günlük enerji dengesi kapanırken farklı saatlerde alış ve veriş gerçekleşebilir."
    },
    {
      "myth": "Yük kaydırmak mutlaka enerji tasarrufudur.",
      "truth": "Burada tüketim aynı kalır, değişen üretimle karşılaşma zamanıdır."
    }
  ],
  "glossary": [
    {
      "term": "Öz tüketim",
      "definition": "Yerel üretimin aynı tesiste eşzamanlı kullanılan bölümü."
    },
    {
      "term": "Şebekeye verme",
      "definition": "Talebi aşan anlık üretimin bina dışına aktarılması."
    },
    {
      "term": "Şebekeden alım",
      "definition": "Yerel üretimle karşılanamayan talebin dışarıdan beslenmesi."
    },
    {
      "term": "Yük kaydırma",
      "definition": "Bir tüketimi toplamını koruyarak başka saate taşıma."
    },
    {
      "term": "Zaman çözünürlüğü",
      "definition": "Enerji akışlarının ne kadar kısa aralıklarda toplandığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Gerçek bir çatıda gündüz üretimi ile gündüz tüketimi eşit görünüyorsa hangi daha sık ölçümler anlık enerji alışverişini açığa çıkarır? Günün yalnız iki zaman dilimi vardır. Her dilimde üretim ve yükün eşzamanlı olduğu varsayılır. Saatlik dalgalanmalar, dönüşüm kaybı ve elektrik fiyatı hesaba girmez."
    ],
    "topics": [
      "Öz tüketim",
      "Şebekeden alım",
      "Zaman çözünürlüğü"
    ]
  },
  "quiz": [
    {
      "question": "Bu modelde hangi işlem güneş üretimini artırmadan öz tüketimi artırır?",
      "options": [
        "Gece işinin bir bölümünü gündüze almak",
        "Geceye daha çok iş taşımak",
        "Günlük sayacı sıfırlamak"
      ],
      "answer": 0,
      "explanation": "Öz tüketim aynı zaman diliminde karşılaşan üretim ve talep kadardır. Günlük toplamların eşit olması tek başına güneş elektriğinin tamamının içeride kullanılmasını sağlamaz. Aynı gün hem alım hem veriş olur. İkisinin zaman dilimleri farklıdır."
    },
    {
      "question": "Güneş Elektriğini Yerinde Kullanmak örneğinde Gündüze alınan tüketim 0 kWh iken “Şebekeden alınan enerji” için hangi değer elde edilir?",
      "options": [
        "12 kWh",
        "18 kWh",
        "30 kWh"
      ],
      "answer": 0,
      "explanation": "Yerinde kullanım = en küçük(12, gündüz talebi). Şebekeden alım = 12 − gündüz talebi, çünkü gece üretim yoktur. Yerinde kullanılan üretim için 0 kWh, Şebekeden alınan enerji için 12 kWh okunur."
    },
    {
      "question": "Güneş Elektriğini Yerinde Kullanmak örneğinde Gündüze alınan tüketim 12 kWh iken “Yerinde kullanılan üretim” için hangi değer elde edilir?",
      "options": [
        "12 kWh",
        "18 kWh",
        "30 kWh"
      ],
      "answer": 0,
      "explanation": "Yerinde kullanım = en küçük(12, gündüz talebi). Şebekeden alım = 12 − gündüz talebi, çünkü gece üretim yoktur. Yerinde kullanılan üretim için 12 kWh, Şebekeden alınan enerji için 0 kWh okunur."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın öz tüketim kavramıyla ilişkilendir."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Elektrik Mühendisliği dersindeki örneği bu çalışmada kullandığın öz tüketim kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Sandia PVPMC · PVWatts güç modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
      "note": "Işınım, hücre sıcaklığı ve doğru akım gücü arasındaki basitleştirilmiş ilişkiyi açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
