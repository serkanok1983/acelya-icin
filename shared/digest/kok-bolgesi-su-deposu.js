window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kok-bolgesi-su-deposu"] = {
  "predict": "Yağış durduğunda her parselde kaç milimetre su kalır, ne kadarı derine sızar?",
  "transfer": {
    "prompt": "En çok 40 mm su tutan kök bölgesinde 30 mm su var. Bitkiler gün içinde 8 mm kullanıyor. 15 mm yağış sabah düşerse mi, akşam düşerse mi gün sonunda daha çok su kalır?",
    "answer": "Sabah yağarsa 5 mm aşağı sızar ve kullanımın ardından 32 mm kalır. Akşam yağarsa önce 22 mm’ye düşen depoda yağmurun tamamına yer vardır. Son miktar 37 mm olur."
  },
  "slug": "kok-bolgesi-su-deposu",
  "title": "Kök Bölgesinin Su Deposu",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı yağmur kuru ve nemli iki tarlada köklerin eriştiği suyu eşit miktarda mı artırır? Başlangıç suyu ile yağışın toplamı depo kapasitesine eriştiğinde kök bölgesinde tutulabilen miktar sınıra ulaşır.",
  "hook": "Aynı yağmur kuru ve nemli iki tarlada köklerin eriştiği suyu eşit miktarda mı artırır? Bir tarla parçasının kök bölgesinde kullanılabilir su kapasitesi 60 mm olsun.",
  "bigIdea": "Başlangıç suyu ile yağışın toplamı depo kapasitesine eriştiğinde kök bölgesinde tutulabilen miktar sınıra ulaşır. Fazla su aşağıdaki katmana geçer.",
  "story": [
    "Bir tarla parçasının kök bölgesinde kullanılabilir su kapasitesi 60 mm olsun. Yağıştan önce bir parselde 15 mm, diğerinde 45 mm su var. Kısa bir yağmur sırasında yüzey akışını ve buharlaşmayı ihmal et. Hiç yağmur düşmeden iki su kaydı niçin farklıdır?",
    "Bir tarlada sulu toprak kalınlığını ve birkaç derinlikteki nemi ölçtüğünde, aynı toplamın köklere yakın ya da köklerin altında bulunabileceğini sorgulayabilirsin. Tek bölmeli model derine sızmanın anında gerçekleştiğini varsayar. Toprağın gözenek dağılımı, kökün gelişme evresi ve yağış şiddeti aynı toplam yağmurda bile gerçek su profilini değiştirebilir. 60 mm yağış sonunda eşit depolama eşit sızma anlamına gelir mi?"
  ],
  "core": [
    {
      "heading": "Kök bölgesi",
      "body": "Bitki köklerinin su alabildiği toprak derinliği. Başlangıç suyu ile yağışın toplamı depo kapasitesine eriştiğinde kök bölgesinde tutulabilen miktar sınıra ulaşır. Fazla su aşağıdaki katmana geçer.",
      "formula": "Son depolama = küçük olan değer: 60 mm veya başlangıç depolaması + yağış."
    },
    {
      "heading": "Depoda kalan ve taşan",
      "body": "Depoya girmeyen kısım su bütçesinden silinmez. Alt katmana geçen akı olarak sayılır. 30 mm yağışta kuru parsel 15 + 30 = 45 mm tutar. Nemli parsel 45 + 30 = 75 mm olamaz. Kapasitesi 60 mm olduğu için 15 mm aşağıya geçer."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Tek bölmeli model derine sızmanın anında gerçekleştiğini varsayar. Toprağın gözenek dağılımı, kökün gelişme evresi ve yağış şiddeti aynı toplam yağmurda bile gerçek su profilini değiştirebilir. Su hacminin yatay arazi alanına bölünmesiyle bulunan eşdeğer kalınlık."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Kök Bölgesinin Su Deposu grafiğine dön</a>. Yatay eksen yağış yüksekliği (mm), düşey eksen mm. Kesikli çizgi Başlangıçta nemli parsel durumunu gösterir.",
    "experiments": [
      {
        "title": "Yağıştan önce",
        "predict": "Hiç yağmur düşmeden iki su kaydı niçin farklıdır?",
        "do": "“Yağış yüksekliği” sürgüsünde 0 mm değerini seç. Başlangıçta kuru parsel ile Başlangıçta nemli parsel satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış yüksekliği 0 mm değerinde Başlangıçta kuru parsel için 15 mm, Başlangıçta nemli parsel için 45 mm okunur.",
        "explain": "Başlangıçtaki 30 mm fark, yağış miktarından bağımsız bir durum bilgisidir."
      },
      {
        "title": "Depoda kalan ve taşan",
        "predict": "30 mm yağış hangi parselin alt sınırından su çıkmasına yol açar?",
        "do": "“Yağış yüksekliği” sürgüsünde 30 mm değerini seç. Başlangıçta kuru parsel ile Başlangıçta nemli parsel satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış yüksekliği 30 mm değerinde Başlangıçta kuru parsel için 45 mm, Başlangıçta nemli parsel için 60 mm okunur.",
        "explain": "Depoya girmeyen kısım su bütçesinden silinmez. Alt katmana geçen akı olarak sayılır."
      },
      {
        "title": "İki dolu depo",
        "predict": "60 mm yağış sonunda eşit depolama eşit sızma anlamına gelir mi?",
        "do": "“Yağış yüksekliği” sürgüsünde 60 mm değerini seç. Başlangıçta kuru parsel ile Başlangıçta nemli parsel satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Yağış yüksekliği 60 mm değerinde Başlangıçta kuru parsel için 60 mm, Başlangıçta nemli parsel için 60 mm okunur.",
        "explain": "Son durumda iki depo doludur. Başlangıçta daha az boşluk bulunan parselin fazla suyu daha büyüktür."
      }
    ]
  },
  "wow": [
    {
      "title": "Yağıştan önce",
      "body": "Başlangıçtaki 30 mm fark, yağış miktarından bağımsız bir durum bilgisidir. Başlangıçta kuru parsel için 15 mm, Başlangıçta nemli parsel için 45 mm okunur."
    },
    {
      "title": "Depoda kalan ve taşan",
      "body": "Depoya girmeyen kısım su bütçesinden silinmez. Alt katmana geçen akı olarak sayılır. Başlangıçta kuru parsel için 45 mm, Başlangıçta nemli parsel için 60 mm okunur."
    },
    {
      "title": "İki dolu depo",
      "body": "Son durumda iki depo doludur. Başlangıçta daha az boşluk bulunan parselin fazla suyu daha büyüktür. Başlangıçta kuru parsel için 60 mm, Başlangıçta nemli parsel için 60 mm okunur."
    }
  ],
  "worked": {
    "title": "Depoda kalan ve taşan",
    "prompt": "Bir tarla parçasının kök bölgesinde kullanılabilir su kapasitesi 60 mm olsun. Yağıştan önce bir parselde 15 mm, diğerinde 45 mm su var. Kısa bir yağmur sırasında yüzey akışını ve buharlaşmayı ihmal et. Yağış yüksekliği 30 mm için Başlangıçta kuru parsel ve Başlangıçta nemli parsel değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Yağış yüksekliği 30 mm için iki durumu aynı birimle yaz. Son depolama = küçük olan değer: 60 mm veya başlangıç depolaması + yağış.",
      "30 mm yağışta kuru parsel 15 + 30 = 45 mm tutar. Nemli parsel 45 + 30 = 75 mm olamaz. Kapasitesi 60 mm olduğu için 15 mm aşağıya geçer.",
      "Çizelgenin 30 mm satırında hesabı denetle. Başlangıçta kuru parsel için 45 mm, Başlangıçta nemli parsel için 60 mm okunur."
    ],
    "result": "Başlangıçta kuru parsel için 45 mm, Başlangıçta nemli parsel için 60 mm okunur. Depoya girmeyen kısım su bütçesinden silinmez. Alt katmana geçen akı olarak sayılır."
  },
  "misconceptions": [
    {
      "myth": "Toprak su deposu yağmurla sınırsız büyür.",
      "truth": "Modelde belirli kök derinliğinin tutabildiği kullanılabilir suyun bir üst sınırı vardır."
    },
    {
      "myth": "Aynı son nem aynı su geçmişini gösterir.",
      "truth": "Başlangıçta nemli olan parsel daha erken doyabilir ve alttaki katmana daha çok su bırakabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kök bölgesi",
      "definition": "Bitki köklerinin su alabildiği toprak derinliği."
    },
    {
      "term": "Kullanılabilir su",
      "definition": "Belirtilen alt ve üst nem sınırları arasında depolanan su."
    },
    {
      "term": "Derine sızma",
      "definition": "Kök bölgesinin alt sınırını aşarak aşağı geçen su."
    },
    {
      "term": "Tarla kapasitesi",
      "definition": "Fazla su süzüldükten sonra toprakta kalan nem düzeyi."
    },
    {
      "term": "Su yüksekliği",
      "definition": "Su hacminin yatay arazi alanına bölünmesiyle bulunan eşdeğer kalınlık."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir tarlada sulu toprak kalınlığını ve birkaç derinlikteki nemi ölçtüğünde, aynı toplamın köklere yakın ya da köklerin altında bulunabileceğini sorgulayabilirsin. Tek bölmeli model derine sızmanın anında gerçekleştiğini varsayar. Toprağın gözenek dağılımı, kökün gelişme evresi ve yağış şiddeti aynı toplam yağmurda bile gerçek su profilini değiştirebilir."
    ],
    "topics": [
      "Kök bölgesi",
      "Derine sızma",
      "Su yüksekliği"
    ]
  },
  "quiz": [
    {
      "question": "Nemli parselde eğrinin önce yataya dönmesinin nedeni nedir?",
      "options": [
        "Başlangıçta boş depo hacminin daha küçük olması",
        "Yağmur damlalarının daha ağır olması",
        "Kök bölgesinin yağışla birlikte yok olması"
      ],
      "answer": 0,
      "explanation": "Başlangıç suyu ile yağışın toplamı depo kapasitesine eriştiğinde kök bölgesinde tutulabilen miktar sınıra ulaşır. Fazla su aşağıdaki katmana geçer. Depoya girmeyen kısım su bütçesinden silinmez. Alt katmana geçen akı olarak sayılır."
    },
    {
      "question": "Kök Bölgesinin Su Deposu örneğinde Yağış yüksekliği 0 mm iken “Başlangıçta nemli parsel” için hangi değer elde edilir?",
      "options": [
        "45 mm",
        "67,5 mm",
        "112,5 mm"
      ],
      "answer": 0,
      "explanation": "Son depolama = küçük olan değer: 60 mm veya başlangıç depolaması + yağış. Başlangıçta kuru parsel için 15 mm, Başlangıçta nemli parsel için 45 mm okunur."
    },
    {
      "question": "Kök Bölgesinin Su Deposu örneğinde Yağış yüksekliği 60 mm iken “Başlangıçta kuru parsel” için hangi değer elde edilir?",
      "options": [
        "60 mm",
        "90 mm",
        "150 mm"
      ],
      "answer": 0,
      "explanation": "Son depolama = küçük olan değer: 60 mm veya başlangıç depolaması + yağış. Başlangıçta kuru parsel için 60 mm, Başlangıçta nemli parsel için 60 mm okunur."
    }
  ],
  "next": [
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum",
      "why": "Fotosentez ve Solunum dersindeki örneği bu çalışmada kullandığın kök bölgesi kavramıyla ilişkilendir."
    },
    {
      "href": "iklim-ve-sera-etkisi.html",
      "title": "İklim ve Sera Etkisi",
      "why": "İklim ve Sera Etkisi dersindeki örneği bu çalışmada kullandığın kök bölgesi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "FAO 56 · Kök bölgesinde su dengesi",
      "url": "https://www.fao.org/4/X0490E/x0490e0e.htm",
      "note": "Toprak suyu, kök derinliği ve su stresi varsayımlarını açıklar."
    },
    {
      "title": "FAO 56 · Bitki katsayısı yöntemi",
      "url": "https://www.fao.org/4/x0490e/x0490e0a.htm",
      "note": "Referans buharlaşma-terleme ile bitkiye özgü katsayı arasındaki ilişkiyi kurar."
    }
  ],
  "revision": "Aralık 2026"
};
