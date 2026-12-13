window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karbon-geri-odeme-suresi"] = {
  "slug": "karbon-geri-odeme-suresi",
  "predict": "İki binanın birikimli salımları hangi yılın sonunda eşitlenir?",
  "transfer": {
    "prompt": "Bir aydınlatma sistemini yenilemek başlangıçta 90 kilogram ek karbon salımına yol açıyor. Yıllık tasarruf 15 kilogram. Salon beş yıl sonra kapanırsa bu sürede ne kadar fark kalır?",
    "answer": "Beş yılda 75 kilogram salımı önlersin. Başlangıçtaki ek salımın 15 kilogramı henüz karşılanmamıştır. Sistem aynı koşullarda bir yıl daha çalışırsa iki seçeneğin toplam salımı eşitlenir."
  },
  "title": "Bir İyileştirmenin Karbon Geri Ödeme Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İyileştirme başta ek salıma yol açıyorsa birikimli iklim etkisi ne zaman düşer? Geri ödeme anında başlangıçtaki ek salım, işletmede o güne kadar biriken tasarrufa eşit olur.",
  "hook": "İyileştirme başta ek salıma yol açıyorsa birikimli iklim etkisi ne zaman düşer? İki bina seçeneği aynı hizmeti veriyor.",
  "bigIdea": "Geri ödeme anında başlangıçtaki ek salım, işletmede o güne kadar biriken tasarrufa eşit olur. Eşitlikten sonraki yorum seçilen inceleme süresine bağlıdır.",
  "story": [
    "İki bina seçeneği aynı hizmeti veriyor. Mevcut düzende yıllık işletme salımı 100 kg CO₂e. Ek iyileştirme başlangıçta 120 kg CO₂e gerektiriyor ama işletme salımını yılda 70 kg CO₂e düzeyine indiriyor. İlk kullanım gününde hangi seçeneğin birikimli salımı daha büyüktür?",
    "Ömrü üç yıl kalan bir ekipmanı yenilemek ile ömrü on yıl olanı yenilemeyi karşılaştırırken hangi salımları aynı hizmet sınırında sayarsın? Bu örnekte yıllık salımlar sabit, ortak geçmiş salımlar dışarıda ve bakım etkileri eşittir. Gerçek şebeke bileşimi, malzeme ömrü ve değişen kullanım geri ödeme anını kaydırabilir. Sekizinci yılda başlangıçtaki salım grafikten silinmiş midir?"
  ],
  "core": [
    {
      "heading": "Gömülü salım",
      "body": "Malzeme ve iyileştirmenin üretimi gibi başlangıç işlemlerinden doğan emisyon. Geri ödeme anında başlangıçtaki ek salım, işletmede o güne kadar biriken tasarrufa eşit olur. Eşitlikten sonraki yorum seçilen inceleme süresine bağlıdır.",
      "formula": "Mevcut birikim = 100 × yıl. İyileştirme birikimi = 120 + 70 × yıl. Eşitlik yılı = 120 / (100 − 70)."
    },
    {
      "heading": "Kesişmedeki iki hesap",
      "body": "Yılda otuz kilogramlık fark dört yılda yüz yirmi kilograma ulaşır. İki seçeneğin birikimli toplamı burada eşitlenir. Dördüncü yılda mevcut seçenek 4 × 100 = 400 kg CO₂e, iyileştirme 120 + 4 × 70 = 400 kg CO₂e düzeyine gelir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Bu örnekte yıllık salımlar sabit, ortak geçmiş salımlar dışarıda ve bakım etkileri eşittir. Gerçek şebeke bileşimi, malzeme ömrü ve değişen kullanım geri ödeme anını kaydırabilir. Karşılaştırmanın başladığı ve bittiği tarih aralığı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Bir İyileştirmenin Karbon Geri Ödeme Süresi grafiğine dön</a>. Yatay eksen işletmede geçen süre (yıl), düşey eksen kg CO₂e. Kesikli çizgi Başlangıçta iyileştirme durumunu gösterir.",
    "experiments": [
      {
        "title": "İlk günün ek yükü",
        "predict": "İlk kullanım gününde hangi seçeneğin birikimli salımı daha büyüktür?",
        "do": "“İşletmede geçen süre” sürgüsünde 0 yıl değerini seç. Mevcut düzen ile Başlangıçta iyileştirme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İşletmede geçen süre 0 yıl değerinde Mevcut düzen için 0 kg CO₂e, Başlangıçta iyileştirme için 120 kg CO₂e okunur.",
        "explain": "Mevcut düzene ortak geçmiş salım yazılmadığı için başlangıç sıfırdır. İyileştirmenin ek malzeme etkisi ise ilk anda görünür."
      },
      {
        "title": "Kesişmedeki iki hesap",
        "predict": "Dördüncü yılda çizgilerin kesişmesi hangi iki etkiden doğar?",
        "do": "“İşletmede geçen süre” sürgüsünde 4 yıl değerini seç. Mevcut düzen ile Başlangıçta iyileştirme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İşletmede geçen süre 4 yıl değerinde Mevcut düzen için 400 kg CO₂e, Başlangıçta iyileştirme için 400 kg CO₂e okunur.",
        "explain": "Yılda otuz kilogramlık fark dört yılda yüz yirmi kilograma ulaşır. İki seçeneğin birikimli toplamı burada eşitlenir."
      },
      {
        "title": "Uzun dönemde birikim",
        "predict": "Sekizinci yılda başlangıçtaki salım grafikten silinmiş midir?",
        "do": "“İşletmede geçen süre” sürgüsünde 8 yıl değerini seç. Mevcut düzen ile Başlangıçta iyileştirme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İşletmede geçen süre 8 yıl değerinde Mevcut düzen için 800 kg CO₂e, Başlangıçta iyileştirme için 680 kg CO₂e okunur.",
        "explain": "Başlangıç yükü hâlâ iyileştirme denklemindedir. Daha düşük eğim uzun sürede bu yükün önüne geçer."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk günün ek yükü",
      "body": "Mevcut düzene ortak geçmiş salım yazılmadığı için başlangıç sıfırdır. İyileştirmenin ek malzeme etkisi ise ilk anda görünür. Mevcut düzen için 0 kg CO₂e, Başlangıçta iyileştirme için 120 kg CO₂e okunur."
    },
    {
      "title": "Kesişmedeki iki hesap",
      "body": "Yılda otuz kilogramlık fark dört yılda yüz yirmi kilograma ulaşır. İki seçeneğin birikimli toplamı burada eşitlenir. Mevcut düzen için 400 kg CO₂e, Başlangıçta iyileştirme için 400 kg CO₂e okunur."
    },
    {
      "title": "Uzun dönemde birikim",
      "body": "Başlangıç yükü hâlâ iyileştirme denklemindedir. Daha düşük eğim uzun sürede bu yükün önüne geçer. Mevcut düzen için 800 kg CO₂e, Başlangıçta iyileştirme için 680 kg CO₂e okunur."
    }
  ],
  "worked": {
    "title": "Kesişmedeki iki hesap",
    "prompt": "İki bina seçeneği aynı hizmeti veriyor. Mevcut düzende yıllık işletme salımı 100 kg CO₂e. Ek iyileştirme başlangıçta 120 kg CO₂e gerektiriyor ama işletme salımını yılda 70 kg CO₂e düzeyine indiriyor. İşletmede geçen süre 4 yıl için Mevcut düzen ve Başlangıçta iyileştirme değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "İşletmede geçen süre 4 yıl için iki durumu aynı birimle yaz. Mevcut birikim = 100 × yıl. İyileştirme birikimi = 120 + 70 × yıl. Eşitlik yılı = 120 / (100 − 70).",
      "Dördüncü yılda mevcut seçenek 4 × 100 = 400 kg CO₂e, iyileştirme 120 + 4 × 70 = 400 kg CO₂e düzeyine gelir.",
      "Çizelgenin 4 yıl satırında hesabı denetle. Mevcut düzen için 400 kg CO₂e, Başlangıçta iyileştirme için 400 kg CO₂e okunur."
    ],
    "result": "Mevcut düzen için 400 kg CO₂e, Başlangıçta iyileştirme için 400 kg CO₂e okunur. Yılda otuz kilogramlık fark dört yılda yüz yirmi kilograma ulaşır. İki seçeneğin birikimli toplamı burada eşitlenir."
  },
  "misconceptions": [
    {
      "myth": "Yıllık salımı düşük olan her dönemde daha iyidir.",
      "truth": "Başlangıçtaki ek yük kısa inceleme döneminde tasarrufu aşabilir."
    },
    {
      "myth": "Geri ödeme anında artık emisyon oluşmaz.",
      "truth": "O andan sonra da işletme salımları her iki seçenekte birikmeye devam eder."
    }
  ],
  "glossary": [
    {
      "term": "Gömülü salım",
      "definition": "Malzeme ve iyileştirmenin üretimi gibi başlangıç işlemlerinden doğan emisyon."
    },
    {
      "term": "İşletme salımı",
      "definition": "Hizmeti sürdürürken enerji kullanımı gibi süreçlerden doğan emisyon."
    },
    {
      "term": "Geri ödeme süresi",
      "definition": "Başlangıç ek etkisinin birikimli işletme tasarrufuyla dengelendiği süre."
    },
    {
      "term": "CO₂ eşdeğeri",
      "definition": "Sera gazlarının iklim etkilerini ortak birimde ifade etme yolu."
    },
    {
      "term": "İnceleme dönemi",
      "definition": "Karşılaştırmanın başladığı ve bittiği tarih aralığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Ömrü üç yıl kalan bir ekipmanı yenilemek ile ömrü on yıl olanı yenilemeyi karşılaştırırken hangi salımları aynı hizmet sınırında sayarsın? Bu örnekte yıllık salımlar sabit, ortak geçmiş salımlar dışarıda ve bakım etkileri eşittir. Gerçek şebeke bileşimi, malzeme ömrü ve değişen kullanım geri ödeme anını kaydırabilir."
    ],
    "topics": [
      "Gömülü salım",
      "Geri ödeme süresi",
      "İnceleme dönemi"
    ]
  },
  "quiz": [
    {
      "question": "Yıllık tasarruf yarıya iner ve başlangıç salımı değişmezse süre ne olur?",
      "options": [
        "İki katına çıkar",
        "Yarıya iner",
        "Aynı kalır"
      ],
      "answer": 0,
      "explanation": "Geri ödeme anında başlangıçtaki ek salım, işletmede o güne kadar biriken tasarrufa eşit olur. Eşitlikten sonraki yorum seçilen inceleme süresine bağlıdır. Yılda otuz kilogramlık fark dört yılda yüz yirmi kilograma ulaşır. İki seçeneğin birikimli toplamı burada eşitlenir."
    },
    {
      "question": "Bir İyileştirmenin Karbon Geri Ödeme Süresi örneğinde İşletmede geçen süre 0 yıl iken “Başlangıçta iyileştirme” için hangi değer elde edilir?",
      "options": [
        "120 kg CO₂e",
        "180 kg CO₂e",
        "300 kg CO₂e"
      ],
      "answer": 0,
      "explanation": "Mevcut birikim = 100 × yıl. İyileştirme birikimi = 120 + 70 × yıl. Eşitlik yılı = 120 / (100 − 70). Mevcut düzen için 0 kg CO₂e, Başlangıçta iyileştirme için 120 kg CO₂e okunur."
    },
    {
      "question": "Bir İyileştirmenin Karbon Geri Ödeme Süresi örneğinde İşletmede geçen süre 8 yıl iken “Mevcut düzen” için hangi değer elde edilir?",
      "options": [
        "800 kg CO₂e",
        "1200 kg CO₂e",
        "2000 kg CO₂e"
      ],
      "answer": 0,
      "explanation": "Mevcut birikim = 100 × yıl. İyileştirme birikimi = 120 + 70 × yıl. Eşitlik yılı = 120 / (100 − 70). Mevcut düzen için 800 kg CO₂e, Başlangıçta iyileştirme için 680 kg CO₂e okunur."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın gömülü salım kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın gömülü salım kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yapı malzemelerinde gömülü salımlar",
      "url": "https://www.epa.gov/greenerproducts/cmore",
      "note": "Malzeme üretimindeki iklim etkisinin yaşam döngüsü ve ürün beyanlarıyla değerlendirilmesini açıklar."
    },
    {
      "title": "Passive House Institute · Isı köprüleri",
      "url": "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridge_definition",
      "note": "Düz yüzey hesabından sapan yerel ısı akışını tanımlar."
    }
  ],
  "revision": "Aralık 2026"
};
