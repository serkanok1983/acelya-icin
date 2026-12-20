window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["esdeger-hane-geliri"] = {
  "slug": "esdeger-hane-geliri",
  "predict": "Yeni gelenler toplam tüketim birimini ne kadar artıracak?",
  "transfer": {
    "prompt": "Ağırlık toplamı 3 olan hanenin eşdeğer geliri 2.000 olsun istiyorsan bütçe ne olmalı?",
    "answer": "2.000’i üç tüketim birimiyle çarparım. Hane geliri 6.000 birim olursa bölüm 2.000 çıkar."
  },
  "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir doğum günü hane gelirini değiştirmeden karşılaştırmayı değiştirebilir mi? Geliri 4.800’de tut. Mavi simgeleri sırayla yeşile çevirip iki bölme sonucunu karşılaştır.",
  "hook": "Bir doğum günü hane gelirini değiştirmeden karşılaştırmayı değiştirebilir mi? İki yetişkin ve üç çocuk aynı evde yaşıyor. Bir çocuk on dört yaşını doldurdu. Ev aynı ev, buzdolabı aynı, bütçe aynı. Değişen, haneleri karşılaştırmak için seçtiğimiz ölçekteki ağırlık.",
  "bigIdea": "Değiştirilmiş OECD ölçeği ilk yetişkine 1, diğer 14 yaş ve üzeri üyelere 0,5, daha küçüklere 0,3 ağırlık verir. Hane gelirini bu ağırlıkların toplamına bölerek eşdeğer geliri buluruz.",
  "story": [
    "İki yetişkinin toplam kullanılabilir geliri 4.200 birim. Haneye çocuklar katıldıkça geliri önce kişi sayısına, sonra değiştirilmiş OECD ölçeğinin tüketim birimlerine böl. Bu işlemler aynı geliri iki farklı varsayımla paylaştırır.",
    "Eşdeğer gelir her kişinin cebine giren tutarı ölçmez. Paylaşımın ve ölçek ekonomisinin ortak bir varsayımla karşılaştırılmasına yarar. Çocukların gerçek ihtiyaçları ile konut ve bakım koşulları haneler arasında değişebilir.",
    "Aynı binada yaşayan iki ailenin su faturalarını yan yana koyduk. Tek kişilik dairede de dört kişilik dairede de birer çamaşır makinesi çalışıyordu. Büyük dairedeki tüketim daha fazlaydı ama dört katına çıkmamıştı. Bu farkı bütün haneler için tek bir katsayıyla ifade ederken hangi ayrıntıları kaybederiz?"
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
    },
    {
      "heading": "Ölçek bir varsayım taşır",
      "body": "Aynı konutu paylaşmak kimi harcamaları ortaklaştırır. Yeni bir üye eklendiğinde ihtiyaçların bir kişi kadar artmadığını kabul eden bir ölçek kullanıyoruz. Seçtiğimiz katsayılar bu ailenin gerçek harcamalarından hesaplanmadı.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir çocuğun payı</strong>",
        "İki yetişkin ve bir çocuk için iki bölüm işlemi neden 1.400 ve yaklaşık 2.333 verir?",
        "Kişi sayısı üçtür. 4.200 / 3 = 1.400 gelir birimini kişi başına atar.",
        "Tüketim birimleri 1 + 0,5 + 0,3 = 1,8’dir. 4.200’ü bu toplama böl.",
        "Eşdeğer gelir yaklaşık 2.333,33 birimdir. Payda fiziksel kişi sayısından daha küçüktür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#sofra-olcegi\">Sofradaki yaşları değiştir</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Sofradaki yaşları değiştir",
        "id": "deney-sofra-olcegi",
        "predict": "Haneye yeni biri katılmadan eşdeğer gelir neden azalabilir?",
        "do": "Geliri 4.800’de tut. Mavi simgeleri sırayla yeşile çevirip iki bölme sonucunu karşılaştır.",
        "observe": "Her geçiş paydaya 0,2 ekler. Kişi sayısı değişmez.",
        "explain": "Çubuk yüksekliği hesap ağırlığını gösterir. Gelirin çocuklara bu oranla dağıtıldığını varsaymıyoruz."
      },
      {
        "title": "14 yaşından küçük çocuk sayısı · 0 çocuk",
        "predict": "Çocuk yokken ikinci yetişkin paydada bir tam birim mi sayılır?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 0 çocuk olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Kişi başına gelir = 2.100 / Eşdeğer kullanılabilir gelir = 2.800. Tüketim birimi 1,5. Hane geliri 4.200 birim.",
        "explain": "Değiştirilmiş ölçek ikinci yetişkine yarım tüketim birimi verir.",
        "id": "deney-14-yasindan-kucuk-cocuk-sayisi-0-cocuk"
      },
      {
        "title": "14 yaşından küçük çocuk sayısı · 1 çocuk",
        "predict": "Bir çocuk haneye katılınca hangi iki payda değişir?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 1 çocuk olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Kişi başına gelir = 1.400 / Eşdeğer kullanılabilir gelir = 2.333,333333. Tüketim birimi 1,8. Hane geliri 4.200 birim.",
        "explain": "Kişi sayısı bir artar, tüketim birimi yalnız 0,3 yükselir.",
        "id": "deney-14-yasindan-kucuk-cocuk-sayisi-1-cocuk"
      },
      {
        "title": "14 yaşından küçük çocuk sayısı · 3 çocuk",
        "predict": "Üç çocuk olduğunda kişi başı ve eşdeğer gelir arasındaki fark neye dayanır?",
        "do": "“14 yaşından küçük çocuk sayısı” ayarını 3 çocuk olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Kişi başına gelir = 840 / Eşdeğer kullanılabilir gelir = 1.750. Tüketim birimi 2,4. Hane geliri 4.200 birim.",
        "explain": "Gelir sabitken hane bileşiminin iki farklı yolla ağırlıklandırılması farkı doğurur.",
        "id": "deney-14-yasindan-kucuk-cocuk-sayisi-3-cocuk"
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
    "title": "Üç doğum günü",
    "prompt": "4.800 birim gelirli hanede üç çocuğun da 14 yaşını doldurmasıyla iki gelir ölçüsü ne olur?",
    "steps": [
      "Önce toplam ağırlık 1 + 0,5 + 3 × 0,3 = 2,4 olur.",
      "Sonra aynı beş kişinin ağırlığı 1 + 4 × 0,5 = 3 olur.",
      "Geliri sırasıyla 2,4’e ve 3’e böl."
    ],
    "result": "Eşdeğer gelir 2.000’den 1.600’e iner. Kişi başına gelir iki durumda da 960’tır."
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
      "question": "14 yaşından küçük bir çocuğun ağırlığı 0,3’ten 0,5’e çıktığında paydaya ne eklenir?",
      "options": [
        "0,5 birim",
        "Bir kişi",
        "0,2 birim"
      ],
      "answer": 2,
      "explanation": "Önceden hesaba giren 0,3 birimi ikinci kez saymayız. İki ağırlığın farkını alırız."
    },
    {
      "question": "Çocuk için kullandığımız 0,3 sayısını nasıl yorumlarsın?",
      "options": [
        "Her çocuk her koşulda yetişkinin üçte biri kadar harcar.",
        "Eşdeğer gelir toplam gelire eklenir.",
        "0,3 bir karşılaştırma ağırlığıdır. Tek tek kişilerin fiilî harcamasını ölçen kayıt olarak okunamaz."
      ],
      "answer": 2,
      "explanation": "Çocuğun ağırlığı 0,3 olduğunda hane toplamına 0,3 tüketim birimi ekleriz. Gerçekte ne kadar harcadığını öğrenmek için ayrıca ölçüm gerekir."
    },
    {
      "question": "İki yetişkinle 14 yaşından küçük üç çocuğun yaşadığı hanenin geliri 4.200 birim. Eşdeğer gelir nedir?",
      "options": [
        "1.750 birim",
        "2.800 birim",
        "2.333,333333 birim"
      ],
      "answer": 0,
      "explanation": "İlk yetişkin 1, ikinci yetişkin 0,5 ve üç çocuk toplam 0,9 ağırlık getirir. Geliri 2,4’e bölersen 4.200 / 2,4 = 1.750 birim bulursun."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir doğum günü hane gelirini değiştirmeden karşılaştırmayı değiştirebilir mi?",
    "intro": "İki yetişkin ve üç çocuk aynı evde yaşıyor. Bir çocuk on dört yaşını doldurdu. Ev aynı ev, buzdolabı aynı, bütçe aynı. Değişen, haneleri karşılaştırmak için seçtiğimiz ölçekteki ağırlık.",
    "lens": "İki yeni kişi masaya geldiğinde üst ve alt şeritlerin uzamasını karşılaştır. Hangi şerit yaşa göre farklı miktarda uzuyor?",
    "practice": "Beş kişiyi iki ölçekte say",
    "takeaway": "Değiştirilmiş OECD ölçeği ilk yetişkine 1, diğer 14 yaş ve üzeri üyelere 0,5, daha küçüklere 0,3 ağırlık verir. Hane gelirini bu ağırlıkların toplamına bölerek eşdeğer geliri buluruz."
  },
  "moments": {
    "14 yaşından küçük": {
      "at": 960,
      "question": "İki küçük çocuk eklendiğinde alt şerit kaç tüketim birimine ulaşıyor?",
      "description": "İki yetişkin 1,5 birim. İki çocuk toplam 0,6 ekliyor ve payda 2,1 oluyor."
    },
    "14 yaş ve üzeri": {
      "at": 960,
      "question": "Kişi sayısı yine dört. Bu kez alt şerit neden daha uzun?",
      "description": "Her yeni üye 0,5 ağırlık eklediği için alt şerit 2,5 birime uzuyor. Eşdeğer gelir 1.680 birim oluyor."
    }
  }
};
