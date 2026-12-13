window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["darcy-yuku-ve-egim"] = {
  "slug": "darcy-yuku-ve-egim",
  "title": "Darcy Akışında Hidrolik Eğim",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kuyudaki su yüzeylerinin farkı değişince aradaki zeminden geçen su nasıl değişir? Darcy hesabında debinin büyüklüğü iletkenlik, kesit alanı ve hidrolik eğimle orantılıdır.",
  "hook": "Aralarında 100 metre bulunan iki gözlem borusunun su düzeyleri aynı. Aradaki katmanın suyu daha kolay iletmesi tek başına akış yaratır mı? Soldaki düzeyi yükseltip bir kez daha düşün.",
  "predict": "Düzey farkı on metreye vardığında su hangi yöne, hangi debiyle akar?",
  "transfer": {
    "prompt": "Bir kum tabakasında aynı iki uç arasındaki hidrolik yük farkını iki katına çıkarıyorsun. Aynı zamanda akışa açık kesit alanını yarıya indiriyorsun. Debi değişir mi?",
    "answer": "Yol uzunluğu değişmediğinden hidrolik eğim iki katına çıkar. Darcy yasasında eğimle kesit alanı çarpıldığı için iki değişim birbirini dengeler. İletkenlik sabit kaldığı sürece aynı sürede aynı hacimde su geçer."
  },
  "bigIdea": "Suyun akış yönü hidrolik yükün yüksek olduğu yerden düşük olduğu yere doğrudur. Yük farkını iki ölçüm noktası arasındaki uzaklığa böldüğünde <strong>hidrolik eğimin</strong> büyüklüğünü bulursun. Aynı eğim ve kesitte iletkenliği iki katına çıkarmak debiyi de iki katına çıkarır.",
  "story": [
    "Yüz metre aralıklı iki gözlem noktasındaki hidrolik yük farkını değiştir. Akışa dik kesit 10 m², iki zemin için hidrolik iletkenlik sırasıyla 1 ve 4 m/gün. Kesit boyunca tamamen suya doygun bir katman düşün. İletkenliği yüksek bir tabakada yük farkı sıfırken akış olur mu?",
    "Bir akifer kesitinde kuyuların zemin kotuyla borudaki su yüzeyi kotunu ayırarak başlayabilirsin. Aynı referansa göre ölçülmeyen yükler çıkarıldığında görünürde bir eğim üretmek kolaydır. Homojen ve doygun tek tabakada kararlı akış kabul ediliyor. Kuyu yakınındaki üç boyutlu akım veya çatlaklı kaya için bu tek kesitli örnek arazi debisini doğrudan vermez. Yük farkı 10 m olunca ikinci zemindeki debi ilkine göre kaç kat büyüktür?"
  ],
  "core": [
    {
      "heading": "Hidrolik yük",
      "body": "Suyun bir referansa göre kot ve basınç katkılarını birleştiren yükseklik. Darcy hesabında debinin büyüklüğü iletkenlik, kesit alanı ve hidrolik eğimle orantılıdır. Aynı yük farkı daha uzun bir yolda daha küçük eğim oluşturur.",
      "formula": "Q = K × A × Δh/L. Bu grafikte yüksek yükten alçak yüke giden debinin büyüklüğü verilir."
    },
    {
      "heading": "Aynı eğimde iki tabaka",
      "body": "Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer. 5 m yük farkında eğim 5/100 = 0,05 olur. Birinci kesitte Q = 1 × 10 × 0,05 = 0,5 m³/gün. İkincide aynı çarpım 2 m³/gün verir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Homojen ve doygun tek tabakada kararlı akış kabul ediliyor. Kuyu yakınındaki üç boyutlu akım veya çatlaklı kaya için bu tek kesitli örnek arazi debisini doğrudan vermez. Gözeneklerinin suyla dolu kabul edildiği zemin katmanı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Darcy Akışında Hidrolik Eğim grafiğine dön</a>. Yatay eksen hidrolik yük farkı (m), düşey eksen m³/gün. Kesikli çizgi K = 4 m/gün durumunu gösterir.",
    "experiments": [
      {
        "title": "Durgun sınır",
        "predict": "İletkenliği yüksek bir tabakada yük farkı sıfırken akış olur mu?",
        "do": "“Hidrolik yük farkı” sürgüsünde 0 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 0 m değerinde K = 1 m/gün için 0 m³/gün, K = 4 m/gün için 0 m³/gün okunur.",
        "explain": "Sıfır eğim iki malzemenin iletkenliği farklı olsa da akış için itici fark bırakmaz."
      },
      {
        "title": "Aynı eğimde iki tabaka",
        "predict": "5 m farkta iki zeminin debi oranını hangi parametre belirler?",
        "do": "“Hidrolik yük farkı” sürgüsünde 5 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 5 m değerinde K = 1 m/gün için 0,5 m³/gün, K = 4 m/gün için 2 m³/gün okunur.",
        "explain": "Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer."
      },
      {
        "title": "Eğim arttığında",
        "predict": "Yük farkı 10 m olunca ikinci zemindeki debi ilkine göre kaç kat büyüktür?",
        "do": "“Hidrolik yük farkı” sürgüsünde 10 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 10 m değerinde K = 1 m/gün için 1 m³/gün, K = 4 m/gün için 4 m³/gün okunur.",
        "explain": "Akışın yönünü yükün hangi uçta yüksek olduğu, grafikteki büyüklüğü ise mutlak fark belirler."
      }
    ]
  },
  "wow": [
    {
      "title": "Durgun sınır",
      "body": "Sıfır eğim iki malzemenin iletkenliği farklı olsa da akış için itici fark bırakmaz. K = 1 m/gün için 0 m³/gün, K = 4 m/gün için 0 m³/gün okunur."
    },
    {
      "title": "Aynı eğimde iki tabaka",
      "body": "Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer. K = 1 m/gün için 0,5 m³/gün, K = 4 m/gün için 2 m³/gün okunur."
    },
    {
      "title": "Eğim arttığında",
      "body": "Akışın yönünü yükün hangi uçta yüksek olduğu, grafikteki büyüklüğü ise mutlak fark belirler. K = 1 m/gün için 1 m³/gün, K = 4 m/gün için 4 m³/gün okunur."
    }
  ],
  "worked": {
    "title": "Aynı eğimde iki tabaka",
    "prompt": "Yüz metre aralıklı iki gözlem noktasındaki hidrolik yük farkını değiştir. Akışa dik kesit 10 m², iki zemin için hidrolik iletkenlik sırasıyla 1 ve 4 m/gün. Kesit boyunca tamamen suya doygun bir katman düşün. Hidrolik yük farkı 5 m için K = 1 m/gün ve K = 4 m/gün değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Hidrolik yük farkı 5 m için iki durumu aynı birimle yaz. Q = K × A × Δh/L. Bu grafikte yüksek yükten alçak yüke giden debinin büyüklüğü verilir.",
      "5 m yük farkında eğim 5/100 = 0,05 olur. Birinci kesitte Q = 1 × 10 × 0,05 = 0,5 m³/gün. İkincide aynı çarpım 2 m³/gün verir.",
      "Çizelgenin 5 m satırında hesabı denetle. K = 1 m/gün için 0,5 m³/gün, K = 4 m/gün için 2 m³/gün okunur."
    ],
    "result": "K = 1 m/gün için 0,5 m³/gün, K = 4 m/gün için 2 m³/gün okunur. Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer."
  },
  "misconceptions": [
    {
      "myth": "Çok geçirgen zemin durgun suda kendi başına akış yaratır.",
      "truth": "İletkenlik büyük olsa bile yük eğimi sıfırken Darcy modeli net debi vermez."
    },
    {
      "myth": "Darcy debisi doğrudan bir su damlasının hızıdır.",
      "truth": "Debiyi kesite böldüğünde özgül debi bulunur, gözenek içi ortalama hız için suyun kullandığı boşluk payı gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Hidrolik yük",
      "definition": "Suyun bir referansa göre kot ve basınç katkılarını birleştiren yükseklik."
    },
    {
      "term": "Hidrolik eğim",
      "definition": "İki noktadaki yük farkının aralarındaki akış yolu uzunluğuna oranı."
    },
    {
      "term": "İletkenlik",
      "definition": "Doygun malzemenin birim eğimde akış iletme özelliği."
    },
    {
      "term": "Debi",
      "definition": "Kesitten birim zamanda geçen su hacmi."
    },
    {
      "term": "Doygun tabaka",
      "definition": "Gözeneklerinin suyla dolu kabul edildiği zemin katmanı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir akifer kesitinde kuyuların zemin kotuyla borudaki su yüzeyi kotunu ayırarak başlayabilirsin. Aynı referansa göre ölçülmeyen yükler çıkarıldığında görünürde bir eğim üretmek kolaydır. Homojen ve doygun tek tabakada kararlı akış kabul ediliyor. Kuyu yakınındaki üç boyutlu akım veya çatlaklı kaya için bu tek kesitli örnek arazi debisini doğrudan vermez."
    ],
    "topics": [
      "Hidrolik yük",
      "İletkenlik",
      "Doygun tabaka"
    ]
  },
  "quiz": [
    {
      "question": "Aynı yük farkı korunup iki gözlem noktası arasındaki yol uzarsa ne azalır?",
      "options": [
        "Hidrolik eğim",
        "Referans düzleminin yüksekliği",
        "Suyun birimi olarak metreküp"
      ],
      "answer": 0,
      "explanation": "Darcy hesabında debinin büyüklüğü iletkenlik, kesit alanı ve hidrolik eğimle orantılıdır. Aynı yük farkı daha uzun bir yolda daha küçük eğim oluşturur. Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer."
    },
    {
      "question": "Darcy Akışında Hidrolik Eğim örneğinde Hidrolik yük farkı 0 m iken “K = 4 m/gün” için hangi değer elde edilir?",
      "options": [
        "0 m³/gün",
        "1 m³/gün",
        "2 m³/gün"
      ],
      "answer": 0,
      "explanation": "Q = K × A × Δh/L. Bu grafikte yüksek yükten alçak yüke giden debinin büyüklüğü verilir. K = 1 m/gün için 0 m³/gün, K = 4 m/gün için 0 m³/gün okunur."
    },
    {
      "question": "Darcy Akışında Hidrolik Eğim örneğinde Hidrolik yük farkı 10 m iken “K = 1 m/gün” için hangi değer elde edilir?",
      "options": [
        "1 m³/gün",
        "2 m³/gün",
        "3 m³/gün"
      ],
      "answer": 0,
      "explanation": "Q = K × A × Δh/L. Bu grafikte yüksek yükten alçak yüke giden debinin büyüklüğü verilir. K = 1 m/gün için 1 m³/gün, K = 4 m/gün için 4 m³/gün okunur."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın hidrolik yük kavramıyla ilişkilendir."
    },
    {
      "href": "basinc.html",
      "title": "Basınç",
      "why": "Basınç dersindeki örneği bu çalışmada kullandığın hidrolik yük kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "The Groundwater Project · Darcy yasası",
      "url": "https://books.gw-project.org/conceptual-and-visual-understanding-of-hydraulic-head-and-groundwater-flow/chapter/darcys-law/",
      "note": "Hidrolik yük farkı, iletkenlik ve kesitten geçen debi ilişkisini verir."
    },
    {
      "title": "USGS · Yeraltı suyu akışı",
      "url": "https://www.usgs.gov/water-science-school/science/groundwater-flow-and-water-cycle",
      "note": "Yeraltındaki akış, sızma ve yüzey suyuyla bağlantıyı açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
