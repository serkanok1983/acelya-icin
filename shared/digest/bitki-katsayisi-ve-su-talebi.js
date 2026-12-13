window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bitki-katsayisi-ve-su-talebi"] = {
  "slug": "bitki-katsayisi-ve-su-talebi",
  "title": "Bitki Katsayısıyla Su Talebi",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı günün hava koşullarında bitki örtüsü değişince tarlanın su kaybı neden değişebilir? Bitki katsayısı yöntemi referans buharlaşma-terlemeyi boyutsuz bir çarpanla ürüne ve evreye uyarlar.",
  "hook": "Aynı gün, yan yana iki tarlanın biri seyrek, öteki sık bitki örtüsüyle kaplı. İkisinde de yeterince su var. Hava aynıyken bitkilerin ve toprağın havaya verdiği su miktarı ne kadar değişebilir?",
  "predict": "Sık bitki örtüsünde günlük su gereksinimi seyrek örtüdekini kaç milimetre aşar?",
  "transfer": {
    "prompt": "Bir bahçe için günlük referans buharlaşma-terleme 5 mm, bitki katsayısı 0,6. Bahçe 20 m² ise o gün toprak ve bitkilerden toplam kaç litre su kaybı beklersin?",
    "answer": "Model 5 × 0,6 = 3 mm günlük kayıp verir. Bir metrekarede bir milimetre su bir litre tuttuğu için toplam 60 litre eder. Yağış ve topraktaki suyu bilmeden sulama miktarını bundan çıkaramazsın."
  },
  "bigIdea": "Referans yüzeyden bir günde buharlaşma ve terlemeyle kaybedilen suyu her parselin <strong>bitki katsayısıyla</strong> çarparız. Bu örnekte katsayılar 0,5 ve 1,1. İki parsel arasındaki günlük fark, referans değerin 1,1 − 0,5 = 0,6 katıdır.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Bitki Katsayısıyla Su Talebi grafiğine dön</a>. Yatay eksen referans buharlaşma-terleme (mm/gün), düşey eksen mm/gün. Kesikli çizgi Sık örtü durumunu gösterir.",
    "experiments": [
      {
        "title": "Serin bir gün",
        "predict": "Referans talep düşükken hangi parselde kayıp daha fazladır?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 1 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 1 mm/gün değerinde Başlangıç evresi için 0,5 mm/gün, Sık örtü için 1,1 mm/gün okunur.",
        "explain": "Aynı hava talebi iki katsayıyla çarpıldığı için ilk günde bile sonuçlar ayrılır."
      },
      {
        "title": "Dört milimetrenin karşılığı",
        "predict": "Günde 4 mm referans talep her iki parselde de 4 litre kayıp demek midir?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 4 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 4 mm/gün değerinde Başlangıç evresi için 2 mm/gün, Sık örtü için 4,4 mm/gün okunur.",
        "explain": "Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir."
      },
      {
        "title": "Oranın sürekliliği",
        "predict": "Referans 7 mm/gün olduğunda iki talebin oranı farklılaşır mı?",
        "do": "“Referans buharlaşma-terleme” sürgüsünde 7 mm/gün değerini seç. Başlangıç evresi ile Sık örtü satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Referans buharlaşma-terleme 7 mm/gün değerinde Başlangıç evresi için 3,5 mm/gün, Sık örtü için 7,7 mm/gün okunur.",
        "explain": "Katsayılar sabitken hava talebi artarsa iki sonuç da aynı oranda büyür."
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
    "title": "Dört milimetrenin karşılığı",
    "prompt": "İyi sulanan iki parsel aynı referans yüzeyin hava koşullarına açık. İlk büyüme evresi için örnek bitki katsayısı 0,5, sık örtü için 1,1 kullanılıyor. Meteorolojik referans değeri değiştirerek günlük talebi oku. Referans buharlaşma-terleme 4 mm/gün için Başlangıç evresi ve Sık örtü değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Referans buharlaşma-terleme 4 mm/gün için iki durumu aynı birimle yaz. Standart koşullarda ETc = Kc × ETo. 1 mm günlük talep bir metrekarede 1 L/gün suya karşılık gelir.",
      "ETo 4 mm/gün iken 0,5 × 4 = 2 mm/gün ve 1,1 × 4 = 4,4 mm/gün hesaplanır. Örtüler arasındaki fark metrekare başına günde 2,4 litredir.",
      "Çizelgenin 4 mm/gün satırında hesabı denetle. Başlangıç evresi için 2 mm/gün, Sık örtü için 4,4 mm/gün okunur."
    ],
    "result": "Başlangıç evresi için 2 mm/gün, Sık örtü için 4,4 mm/gün okunur. Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir."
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
      "question": "Katsayılardan hangisi referans yüzeyden daha büyük günlük talep oluşturur?",
      "options": [
        "Birden büyük bitki katsayısı",
        "Sıfır bitki katsayısı",
        "Sadece negatif referans talep"
      ],
      "answer": 0,
      "explanation": "Bitki katsayısı yöntemi referans buharlaşma-terlemeyi boyutsuz bir çarpanla ürüne ve evreye uyarlar. Sonuç alan başına günlük su kalınlığıdır. Referans bir karşılaştırma yüzeyidir. Gerçek parsellerin tahmini kaybı katsayı üzerinden değişir."
    },
    {
      "question": "Bitki Katsayısıyla Su Talebi örneğinde Referans buharlaşma-terleme 1 mm/gün iken “Sık örtü” için hangi değer elde edilir?",
      "options": [
        "1,1 mm/gün",
        "2,1 mm/gün",
        "3,1 mm/gün"
      ],
      "answer": 0,
      "explanation": "Standart koşullarda ETc = Kc × ETo. 1 mm günlük talep bir metrekarede 1 L/gün suya karşılık gelir. Başlangıç evresi için 0,5 mm/gün, Sık örtü için 1,1 mm/gün okunur."
    },
    {
      "question": "Bitki Katsayısıyla Su Talebi örneğinde Referans buharlaşma-terleme 7 mm/gün iken “Başlangıç evresi” için hangi değer elde edilir?",
      "options": [
        "3,5 mm/gün",
        "5,25 mm/gün",
        "8,75 mm/gün"
      ],
      "answer": 0,
      "explanation": "Standart koşullarda ETc = Kc × ETo. 1 mm günlük talep bir metrekarede 1 L/gün suya karşılık gelir. Başlangıç evresi için 3,5 mm/gün, Sık örtü için 7,7 mm/gün okunur."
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
  "revision": "Aralık 2026"
};
