window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["esdeger-hane-geliri"] = {
  "slug": "esdeger-hane-geliri",
  "predict": "Yeni gelenler toplam tüketim birimini ne kadar artıracak?",
  "transfer": {
    "prompt": "Tek yetişkinli bir hanenin aylık geliri 2.000 birim. Aynı geliri paylaşan bir yetişkin ve bir küçük çocuğun eşdeğer geliri bunun yarısı mı olur?",
    "answer": "Bu ölçekte küçük çocuk haneye 0,3 tüketim birimi ekler. 2.000’i 1,3’e böldüğünde yaklaşık 1.538 birim bulursun. Ölçek, konut gibi kimi giderlerin birlikte karşılanabildiği varsayımını hesaba katar."
  },
  "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?",
  "hook": "İki yetişkinin yaşadığı eve iki kişi daha taşınıyor. Aynı buzdolabını kullanıyor, aynı mutfağı ısıtıyorlar. Gelir değişmezse kişi başına düşen tutar yarıya iner. Peki ortak giderleri de hesaba kattığında yaşam düzeyini nasıl karşılaştırırsın?",
  "bigIdea": "Değiştirilmiş OECD ölçeğinde ilk yetişkinin ağırlığı 1’dir. Diğer üyelerin her biri için 14 yaşını doldurmuşsa 0,5, daha küçükse 0,3 eklenir. Kullanılabilir hane gelirini bu ağırlıkların toplamına bölünce eşdeğer gelir bulunur.",
  "story": [
    "İki yetişkinin toplam kullanılabilir geliri 4.200 birim. Haneye çocuklar katıldıkça geliri önce kişi sayısına, sonra değiştirilmiş OECD ölçeğinin tüketim birimlerine böl. Bu işlemler aynı geliri iki farklı varsayımla paylaştırır.",
    "Eşdeğer gelir her kişinin cebine giren tutarı ölçmez. Paylaşımın ve ölçek ekonomisinin ortak bir varsayımla karşılaştırılmasına yarar. Çocukların gerçek ihtiyaçları ile konut ve bakım koşulları haneler arasında değişebilir."
  ],
  "core": [
    {
      "heading": "Kullanılabilir gelir",
      "body": "Vergi ve transferlerden sonra hanenin kullanabildiği gelir. Ölçekte ilk yetişkin 1, ikinci yetişkin 0,5, 14 yaşından küçük her çocuk 0,3 birimdir. Eşdeğer gelir hanenin kullanılabilir gelirinin bu ağırlıklar toplamına bölümüdür."
    },
    {
      "heading": "Tüketim birimi",
      "body": "Hane üyelerini seçilen eşdeğerlik ölçeğiyle ağırlıklandıran payda. Kişi sayısı üçtür. 4.200 / 3 = 1.400 gelir birimini kişi başına atar. Tüketim birimleri 1 + 0,5 + 0,3 = 1,8’dir. 4.200’ü bu toplama böl."
    },
    {
      "heading": "Eşdeğer gelir",
      "body": "Kullanılabilir gelirin tüketim birimlerine bölümü. Gelir sabitken hane bileşiminin iki farklı yolla ağırlıklandırılması farkı doğurur. Eşdeğer gelir her kişinin cebine giren tutarı ölçmez. Paylaşımın ve ölçek ekonomisinin ortak bir varsayımla karşılaştırılmasına yarar. Çocukların gerçek ihtiyaçları ile konut ve bakım koşulları haneler arasında değişebilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. 14 yaşından küçük çocuk sayısı ayarını değiştirince “Dönemlik gelir birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "14 yaşından küçük çocuk sayısı · 0 çocuk",
        "predict": "Çocuk yokken ikinci yetişkin paydada bir tam birim mi sayılır?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 0 çocuk olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Kişi başına gelir = 2.100 / Eşdeğer kullanılabilir gelir = 2.800. Tüketim birimi 1,5. Hane geliri 4.200 birim.",
        "explain": "Değiştirilmiş ölçek ikinci yetişkine yarım tüketim birimi verir."
      },
      {
        "title": "14 yaşından küçük çocuk sayısı · 1 çocuk",
        "predict": "Bir çocuk haneye katılınca hangi iki payda değişir?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 1 çocuk olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Kişi başına gelir = 1.400 / Eşdeğer kullanılabilir gelir = 2.333,333333. Tüketim birimi 1,8. Hane geliri 4.200 birim.",
        "explain": "Kişi sayısı bir artar, tüketim birimi yalnız 0,3 yükselir."
      },
      {
        "title": "14 yaşından küçük çocuk sayısı · 3 çocuk",
        "predict": "Üç çocuk olduğunda kişi başı ve eşdeğer gelir arasındaki fark neye dayanır?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 3 çocuk olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Kişi başına gelir = 840 / Eşdeğer kullanılabilir gelir = 1.750. Tüketim birimi 2,4. Hane geliri 4.200 birim.",
        "explain": "Gelir sabitken hane bileşiminin iki farklı yolla ağırlıklandırılması farkı doğurur."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşdeğer gelir",
      "body": "Çocuk yokken ikinci yetişkin paydada bir tam birim mi sayılır? Değiştirilmiş ölçek ikinci yetişkine yarım tüketim birimi verir. Tüketim birimi 1,5. Hane geliri 4.200 birim."
    },
    {
      "title": "Ölçek ekonomisi",
      "body": "Bir çocuk haneye katılınca hangi iki payda değişir? Kişi sayısı bir artar, tüketim birimi yalnız 0,3 yükselir. Tüketim birimi 1,8. Hane geliri 4.200 birim."
    },
    {
      "title": "Hane bileşimi",
      "body": "Üç çocuk olduğunda kişi başı ve eşdeğer gelir arasındaki fark neye dayanır? Gelir sabitken hane bileşiminin iki farklı yolla ağırlıklandırılması farkı doğurur. Tüketim birimi 2,4. Hane geliri 4.200 birim."
    }
  ],
  "worked": {
    "prompt": "İki yetişkin ve bir çocuk için iki bölüm işlemi neden 1.400 ve yaklaşık 2.333 verir?",
    "steps": [
      "Kişi sayısı üçtür. 4.200 / 3 = 1.400 gelir birimini kişi başına atar.",
      "Tüketim birimleri 1 + 0,5 + 0,3 = 1,8’dir. 4.200’ü bu toplama böl."
    ],
    "result": "Eşdeğer gelir yaklaşık 2.333,33 birimdir. Payda fiziksel kişi sayısından daha küçüktür."
  },
  "misconceptions": [
    {
      "myth": "Her çocuk her koşulda yetişkinin üçte biri kadar harcar.",
      "truth": "0,3 bir karşılaştırma ağırlığıdır. Tek tek kişilerin fiilî harcamasını ölçen kayıt olarak okunamaz."
    },
    {
      "myth": "Eşdeğer gelir toplam gelire eklenir.",
      "truth": "Eşdeğer gelir aynı tutarın farklı bir paydayla ifade edilmesidir."
    }
  ],
  "glossary": [
    {
      "term": "Kullanılabilir gelir",
      "definition": "Vergi ve transferlerden sonra hanenin kullanabildiği gelir."
    },
    {
      "term": "Tüketim birimi",
      "definition": "Hane üyelerini seçilen eşdeğerlik ölçeğiyle ağırlıklandıran payda."
    },
    {
      "term": "Eşdeğer gelir",
      "definition": "Kullanılabilir gelirin tüketim birimlerine bölümü."
    },
    {
      "term": "Ölçek ekonomisi",
      "definition": "Birlikte yaşamda bazı giderlerin paylaşılarak kişi başı maliyeti düşürmesi."
    },
    {
      "term": "Hane bileşimi",
      "definition": "Birlikte değerlendirilen kişilerin sayı ve yaş yapısı."
    }
  ],
  "bridge": {
    "body": "Aynı toplam gelire sahip iki hanenin yoksulluk sıralamasını yorumlarken kullanılan ölçeği kaydet. Ölçek değişince sıralamanın korunup korunmadığını ayrıca sına.",
    "topics": [
      "Kullanılabilir gelir",
      "Tüketim birimi",
      "Eşdeğer gelir"
    ]
  },
  "quiz": [
    {
      "question": "14 yaşından küçük çocuk sayısı → 0 çocuk. “Eşdeğer kullanılabilir gelir” satırında hangi değeri bulursun?",
      "options": [
        "2.333,333333 birim",
        "1.750 birim",
        "2.800 birim"
      ],
      "answer": 2,
      "explanation": "Değiştirilmiş ölçek ikinci yetişkine yarım tüketim birimi verir. Tüketim birimi 1,5. Hane geliri 4.200 birim."
    },
    {
      "question": "Hane Büyüklüğü ve Eşdeğer Gelir örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Her çocuk her koşulda yetişkinin üçte biri kadar harcar.",
        "Eşdeğer gelir toplam gelire eklenir.",
        "0,3 bir karşılaştırma ağırlığıdır. Tek tek kişilerin fiilî harcamasını ölçen kayıt olarak okunamaz."
      ],
      "answer": 2,
      "explanation": "0,3 bir karşılaştırma ağırlığıdır. Tek tek kişilerin fiilî harcamasını ölçen kayıt olarak okunamaz. Eşdeğer gelir her kişinin cebine giren tutarı ölçmez. Paylaşımın ve ölçek ekonomisinin ortak bir varsayımla karşılaştırılmasına yarar. Çocukların gerçek ihtiyaçları ile konut ve bakım koşulları haneler arasında değişebilir."
    },
    {
      "question": "14 yaşından küçük çocuk sayısı → 3 çocuk. “Eşdeğer kullanılabilir gelir” satırında hangi değeri bulursun?",
      "options": [
        "1.750 birim",
        "2.800 birim",
        "2.333,333333 birim"
      ],
      "answer": 0,
      "explanation": "Gelir sabitken hane bileşiminin iki farklı yolla ağırlıklandırılması farkı doğurur. Tüketim birimi 2,4. Hane geliri 4.200 birim."
    }
  ],
  "next": [
    {
      "href": "yoksulluk-acigi.html",
      "title": "Yoksulluk Sınırı ve Açık Endeksi",
      "why": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?"
    },
    {
      "href": "isgucune-katilim.html",
      "title": "İşgücüne Katılım, İstihdam ve İşsizlik",
      "why": "Bir kasabada kimse işini kaybetmeden ölçülen işsizlik oranı nasıl artabilir?"
    }
  ],
  "sources": [
    {
      "title": "Eurostat · Eşdeğer kullanılabilir gelir",
      "url": "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AEquivalised_disposable_income",
      "note": "Gelirin hane büyüklüğü ve bileşimine göre nasıl düzeltildiğini açıklar."
    },
    {
      "title": "OECD · Hanelerin karşılaştırılması",
      "url": "https://www.oecd.org/en/publications/oecd-handbook-on-the-compilation-of-household-distributional-results-on-income-consumption-and-saving-in-line-with-national-accounts-totals_5a3b9119-en/full-report/component-11.html",
      "note": "İlk yetişkin, diğer yetişkin ve çocuklar için kullanılan eşdeğerlik ölçeğini tartışır."
    }
  ],
  "revision": "Aralık 2026"
};
