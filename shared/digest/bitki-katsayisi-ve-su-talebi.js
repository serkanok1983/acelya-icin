window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bitki-katsayisi-ve-su-talebi"] = {
  "slug": "bitki-katsayisi-ve-su-talebi",
  "title": "Bitki Katsayısıyla Su Talebi",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hava her gün aynı olsa bitkinin su gereksinimi neden değişir? Referansı 5 mm/gün yap. Seyrek örtüyü dört günden beş güne çıkar.",
  "hook": "Hava her gün aynı olsa bitkinin su gereksinimi neden değişir? Aynı parseli on gün boyunca fotoğrafladın. İlk günlerde yaprakların arasında toprak görünüyordu. Sonra yapraklar zemini örttü. Tek bir günün hesabını onla çarpmak için hangi koşul gerekli?",
  "predict": "Sık bitki örtüsünde günlük su gereksinimi seyrek örtüdekini kaç milimetre aşar?",
  "transfer": {
    "prompt": "Referans her gün 4 mm, iki evre beşer gün sürüyor. İki katsayının ortalamasıyla hesap yapabilir misin?",
    "answer": "İki evre eşit sürdüğü için ortalama katsayı (0,5 + 1,1) / 2 = 0,8 olur. On günlük kayıp 10 × 4 × 0,8 = 32 mm çıkar."
  },
  "bigIdea": "Günlük referans kaybı o günkü bitki katsayısıyla çarparak örtüye özgü kaybı tahmin edersin. Evreler farklı uzunluktaysa her günün katkısını ayrı hesaba kat.",
  "story": [
    "İyi sulanan iki parsel aynı referans yüzeyin hava koşullarına açık. İlk büyüme evresi için örnek bitki katsayısı 0,5, sık örtü için 1,1 kullanılıyor. Meteorolojik referans değeri değiştirerek günlük talebi oku. Referans talep düşükken hangi parselde kayıp daha fazladır?",
    "Bir hava istasyonundaki referans ile parselde ölçülen toprak nemini aynı sürede izlemek, bitki katsayısıyla açıklanan farkı su stresi yüzünden ortaya çıkan farktan ayırmaya yardım eder. Ürün hastalığı, su stresi ve tuzluluk hesaba katılmıyor. Buradaki katsayılar iki hayalî durumdur. Gerçek sulama ihtiyacı için yağış, toprak suyu ve uygulama kayıpları da gerekir. Referans 7 mm/gün olduğunda iki talebin oranı farklılaşır mı?"
  ],
  "core": [
    {
      "heading": "Referans yüzey",
      "body": "Hava koşullarının buharlaştırma talebini tanımlamak için kullanılan standart örtü. Bitki katsayısı yöntemi referans buharlaşma-terlemeyi boyutsuz bir çarpanla ürüne ve evreye uyarlar. Sonuç alan başına günlük su kalınlığıdır.",
      "formula": "Standart koşullarda ETc = Kc × ETo. 1 mm günlük talep bir metrekarede 1 L/gün suya karşılık gelir."
    },
    {
      "heading": "Dört milimetrenin karşılığı",
      "body": "Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir. ETo 4 mm/gün iken 0,5 × 4 = 2 mm/gün ve 1,1 × 4 = 4,4 mm/gün hesaplanır. Örtüler arasındaki fark metrekare başına günde 2,4 litredir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Ürün hastalığı, su stresi ve tuzluluk hesaba katılmıyor. Buradaki katsayılar iki hayalî durumdur. Gerçek sulama ihtiyacı için yağış, toprak suyu ve uygulama kayıpları da gerekir. Köklerin sağlayabildiği suyun bitkinin potansiyel talebini sınırlaması."
    },
    {
      "heading": "On kare, on gün",
      "body": "Seyrek örtülü günlerin katsayısı 0,5, sık örtülü günlerinki 1,1 olsun. Referans kaybı sabitken sık örtülü bir günü seyrek örtülü bir günle değiştirmek, günlük referansın 1,1 − 0,5 = 0,6 katı kadar fark yaratır. Gerçekte örtü gelişimi aşamalıdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Aynı havada iki örtü</strong>",
        "Referans yüzey günde 4 mm su kaybediyor. Katsayısı 0,5 olan yeni ekimle 1,1 olan sık örtü arasında ne kadar fark var?",
        "Günlük su gereksinimi ilkinde 4 × 0,5 = 2 mm, ikincisinde 4 × 1,1 = 4,4 mm.",
        "Aradaki 2,4 mm fark her metrekare için günde 2,4 litreye karşılık gelir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-evre\">Örtü değişince toplamı izle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Örtü değişince toplamı izle",
        "id": "deney-iki-evre",
        "predict": "Hava koşulları aynıyken sık örtü dönemi bir gün geç başlarsa on günlük kayıp ne kadar değişir?",
        "do": "Referansı 5 mm/gün yap. Seyrek örtüyü dört günden beş güne çıkar.",
        "observe": "Yalnız beşinci sütun kısalır. On günlük kayıp üç milimetre düşer.",
        "explain": "Bunlar iyi sulanan bir parsel için örnek katsayılardır. Yağış ve topraktaki suyu bilmeden buharlaşma ve terleme toplamından sulama miktarına geçemeyiz."
      },
      {
        "title": "Serin bir gün",
        "predict": "Referans talep düşükken hangi parselde kayıp daha fazladır?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 1 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 1 mm/gün değerinde Başlangıç evresi için 0,5 mm/gün, Sık örtü için 1,1 mm/gün okunur.",
        "explain": "Aynı hava talebi iki katsayıyla çarpıldığı için ilk günde bile sonuçlar ayrılır.",
        "id": "deney-serin-bir-gun"
      },
      {
        "title": "Dört milimetrenin karşılığı",
        "predict": "Günde 4 mm referans talep her iki parselde de 4 litre kayıp demek midir?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 4 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 4 mm/gün değerinde Başlangıç evresi için 2 mm/gün, Sık örtü için 4,4 mm/gün okunur.",
        "explain": "Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir.",
        "id": "deney-dort-milimetrenin-karsiligi"
      },
      {
        "title": "Oranın sürekliliği",
        "predict": "Referans 7 mm/gün olduğunda iki talebin oranı farklılaşır mı?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 7 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 7 mm/gün değerinde Başlangıç evresi için 3,5 mm/gün, Sık örtü için 7,7 mm/gün okunur.",
        "explain": "Katsayılar sabitken hava talebi artarsa iki sonuç da aynı oranda büyür.",
        "id": "deney-oranin-surekliligi"
      }
    ]
  },
  "wow": [
    {
      "title": "Serin bir gün",
      "body": "Aynı hava talebi iki katsayıyla çarpıldığı için ilk günde bile sonuçlar ayrılır. Başlangıç evresi için 0,5 mm/gün, Sık örtü için 1,1 mm/gün okunur."
    },
    {
      "title": "Dört milimetrenin karşılığı",
      "body": "Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir. Başlangıç evresi için 2 mm/gün, Sık örtü için 4,4 mm/gün okunur."
    },
    {
      "title": "Oranın sürekliliği",
      "body": "Katsayılar sabitken hava talebi artarsa iki sonuç da aynı oranda büyür. Başlangıç evresi için 3,5 mm/gün, Sık örtü için 7,7 mm/gün okunur."
    }
  ],
  "worked": {
    "title": "Takvimde bir gün kayması",
    "prompt": "Referans 5 mm/gün. Örtü dört gün seyrek, altı gün sık kalırsa toplam kayıp nedir?",
    "steps": [
      "Seyrek örtüde günlük 5 × 0,5 = 2,5 mm, dört günde 10 mm kayıp var.",
      "Sık örtüde günlük 5 × 1,1 = 5,5 mm, altı günde 33 mm kayıp var.",
      "İki dönemin kaybını topla. 10 + 33 = 43 mm."
    ],
    "result": "Seyrek dönem beş gün sürse toplam 40 mm’ye inerdi. Aradaki 3 mm yalnız bir günün katsayı değişiminden geldi."
  },
  "misconceptions": [
    {
      "myth": "Bitki katsayısı bir sulama pompasının verimidir.",
      "truth": "Katsayı örtünün buharlaşma-terleme davranışını referans yüzeye bağlar; sulama ekipmanını tanımlamaz."
    },
    {
      "myth": "Bitki talebi kadar suyu her gün mutlaka vermek gerekir.",
      "truth": "Yağışla ve toprak deposuyla karşılanan pay çıkarılmadan bu modelden bir sulama miktarı okunamaz."
    }
  ],
  "glossary": [
    {
      "term": "Referans yüzey",
      "definition": "Hava koşullarının buharlaştırma talebini tanımlamak için kullanılan standart örtü."
    },
    {
      "term": "Bitki katsayısı",
      "definition": "Standart koşullarda bitki talebinin referans talebe oranı."
    },
    {
      "term": "Terleme",
      "definition": "Suyun bitki içinden geçip yapraklar yoluyla atmosfere ulaşması."
    },
    {
      "term": "Gelişme evresi",
      "definition": "Bitki örtüsünün ve yüzey özelliklerinin zaman içinde değiştiği dönem."
    },
    {
      "term": "Su stresi",
      "definition": "Köklerin sağlayabildiği suyun bitkinin potansiyel talebini sınırlaması."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir hava istasyonundaki referans ile parselde ölçülen toprak nemini aynı sürede izlemek, bitki katsayısıyla açıklanan farkı su stresi yüzünden ortaya çıkan farktan ayırmaya yardım eder. Ürün hastalığı, su stresi ve tuzluluk hesaba katılmıyor. Buradaki katsayılar iki hayalî durumdur. Gerçek sulama ihtiyacı için yağış, toprak suyu ve uygulama kayıpları da gerekir."
    ],
    "topics": [
      "Referans yüzey",
      "Terleme",
      "Su stresi"
    ]
  },
  "quiz": [
    {
      "question": "Takvimdeki tek sütunun boyu neye karşılık gelir?",
      "options": [
        "O günkü tahmini su kaybına",
        "Bitkinin boyuna",
        "Yaprakların toplam alanına"
      ],
      "answer": 0,
      "explanation": "Yükseklik günlük referans ile o günkü katsayının çarpımıdır. Günleri topladığında dönem kaybını bulursun."
    },
    {
      "question": "Referans değer günde 1 mm. Katsayısı 1,1 olan sık örtünün günlük su gereksinimi nedir?",
      "options": [
        "1,1 mm/gün",
        "2,1 mm/gün",
        "3,1 mm/gün"
      ],
      "answer": 0,
      "explanation": "Referans değeri 1,1 ile çarpınca günde 1,1 mm bulursun."
    },
    {
      "question": "Referans değer günde 7 mm. Başlangıç evresindeki bitkinin katsayısı 0,5 ise günlük su gereksinimi ne kadar?",
      "options": [
        "3,5 mm/gün",
        "5,25 mm/gün",
        "8,75 mm/gün"
      ],
      "answer": 0,
      "explanation": "Başlangıçta referansın yarısı alınır. 7 × 0,5 = 3,5 mm/gün."
    }
  ],
  "next": [
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum",
      "why": "Fotosentez ve Solunum dersindeki örneği bu çalışmada kullandığın referans yüzey kavramıyla ilişkilendir."
    },
    {
      "href": "iklim-ve-sera-etkisi.html",
      "title": "İklim ve Sera Etkisi",
      "why": "İklim ve Sera Etkisi dersindeki örneği bu çalışmada kullandığın referans yüzey kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "FAO 56 · Bitki katsayısı yöntemi",
      "url": "https://www.fao.org/4/x0490e/x0490e0a.htm",
      "note": "Referans buharlaşma-terleme ile bitkiye özgü katsayı arasındaki ilişkiyi kurar."
    },
    {
      "title": "FAO 56 · Kök bölgesinde su dengesi",
      "url": "https://www.fao.org/4/X0490E/x0490e0e.htm",
      "note": "Toprak suyu, kök derinliği ve su stresi varsayımlarını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Hava her gün aynı olsa bitkinin su gereksinimi neden değişir?",
    "intro": "Aynı parseli on gün boyunca fotoğrafladın. İlk günlerde yaprakların arasında toprak görünüyordu. Sonra yapraklar zemini örttü. Tek bir günün hesabını onla çarpmak için hangi koşul gerekli?",
    "lens": "İki parselin oklarını aynı referans değerde karşılaştır. Referans değiştiğinde okların farkıyla birbirine oranı aynı biçimde mi değişiyor?",
    "practice": "On günü iki evreye ayır",
    "takeaway": "Günlük referans kaybı o günkü bitki katsayısıyla çarparak örtüye özgü kaybı tahmin edersin. Evreler farklı uzunluktaysa her günün katkısını ayrı hesaba kat."
  },
  "moments": {
    "5 mm/gün": {
      "at": 500,
      "question": "Referans 2,5 mm/gün düzeyindeyken iki örtünün farkı kaçtır?",
      "description": "Katsayı farkı 0,6. Günlük referansla çarpınca fark 1,5 mm/gün eder."
    },
    "3 mm/gün": {
      "at": 500,
      "question": "Referans 1,5 mm/gün olduğunda fark nasıl değişti?",
      "description": "Katsayı farkı yine 0,6. Daha küçük referansla çarpınca günlük fark 0,9 milimetreye indi."
    }
  }
};
