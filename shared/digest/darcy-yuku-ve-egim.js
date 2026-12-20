window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["darcy-yuku-ve-egim"] = {
  "slug": "darcy-yuku-ve-egim",
  "title": "Darcy Akışında Hidrolik Eğim",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yer altındaki akışın yönünü kuyunun derinliği mi belirler? Soldaki yükü 95 metreden 105 metreye yükselt. Tam 100 metrede iletkenliği değiştir.",
  "hook": "Yer altındaki akışın yönünü kuyunun derinliği mi belirler? Aynı katmana açılan iki gözlem borusunda su var. Biri yamaçta, öbürü aşağıda. Her borunun ağzından suya kadar ip sarkıtıp yalnız ip boylarını karşılaştırırsan akışın yönünü bulabilir misin?",
  "predict": "Düzey farkı on metreye vardığında su hangi yöne, hangi debiyle akar?",
  "transfer": {
    "prompt": "İki borudaki yükleri aynı anda beşer metre yükseltirsen debi değişir mi?",
    "answer": "Yük farkı korunur. Mesafe, kesit alanı ve iletkenlik de değişmiyorsa aynı debi aynı yönde akar."
  },
  "bigIdea": "Hidrolik yükleri aynı başlangıç düzlemine göre ölçtüğünde su yüksek yükten düşük yüke akar. Pozitif iletkenlik debinin büyüklüğünü etkiler. Yönü değiştirmek için yük sırası tersine dönmelidir.",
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
    },
    {
      "heading": "Eksi işaretini oku",
      "body": "Sağ yönü artı kabul edelim. Soldaki yükten sağdakini çıkar, farkı iki nokta arasındaki uzaklığa böl. Bu oranı iletkenlik ve kesit alanıyla çarptığında sağa doğru işaretli debi elde edersin. Eksi sonuç aynı büyüklükte sola akış demektir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki ayrı zemin</strong>",
        "Yüz metrede beş metrelik yük farkı ve 10 m² kesit var. İletkenlik günde bir metreden dört metreye çıkarsa debi nasıl değişir?",
        "Eğim 5 / 100 = 0,05. İlk debi 1 × 10 × 0,05 = 0,5 m³/gün.",
        "İkinci debi 4 × 10 × 0,05 = 2 m³/gün olur. Eğim ve kesit sabitken debi iletkenlikle aynı oranda büyür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-yuk\">Akışın yönünü değiştir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Akışın yönünü değiştir",
        "id": "deney-iki-yuk",
        "predict": "İletkenliği artırarak akışı tersine çevirebilir misin?",
        "do": "Soldaki yükü 95 metreden 105 metreye yükselt. Tam 100 metrede iletkenliği değiştir.",
        "observe": "Yükler eşitlendiğinde ok bir noktaya iner. İletkenliği artırmak o anda suyu harekete geçirmez.",
        "explain": "Düşey uzaklıklar çizimde büyütülmüştür. Hesap, tek doğrultuda akış olan doygun ve homojen bir katman içindir."
      },
      {
        "title": "Durgun sınır",
        "predict": "İletkenliği yüksek bir tabakada yük farkı sıfırken akış olur mu?",
        "do": "“Hidrolik yük farkı” sürgüsünde 0 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 0 m değerinde K = 1 m/gün için 0 m³/gün, K = 4 m/gün için 0 m³/gün okunur.",
        "explain": "Sıfır eğim iki malzemenin iletkenliği farklı olsa da akış için itici fark bırakmaz.",
        "id": "deney-durgun-sinir"
      },
      {
        "title": "Aynı eğimde iki tabaka",
        "predict": "5 m farkta iki zeminin debi oranını hangi parametre belirler?",
        "do": "“Hidrolik yük farkı” sürgüsünde 5 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 5 m değerinde K = 1 m/gün için 0,5 m³/gün, K = 4 m/gün için 2 m³/gün okunur.",
        "explain": "Kesit ile eğim ortak olduğu için iletkenlik oranı doğrudan debi oranına geçer.",
        "id": "deney-ayni-egimde-iki-tabaka"
      },
      {
        "title": "Eğim arttığında",
        "predict": "Yük farkı 10 m olunca ikinci zemindeki debi ilkine göre kaç kat büyüktür?",
        "do": "“Hidrolik yük farkı” sürgüsünde 10 m değerini seç. K = 1 m/gün ile K = 4 m/gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Hidrolik yük farkı 10 m değerinde K = 1 m/gün için 1 m³/gün, K = 4 m/gün için 4 m³/gün okunur.",
        "explain": "Akışın yönünü yükün hangi uçta yüksek olduğu, grafikteki büyüklüğü ise mutlak fark belirler.",
        "id": "deney-egim-arttiginda"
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
    "title": "Sağdan sola bir metreküp",
    "prompt": "Sol yük 95 m, sağ yük 100 m. Araları 100 m, kesit 10 m², iletkenlik 2 m/gün. Debiyi nasıl yazarsın?",
    "steps": [
      "Yük farkını soldan sağa 95 − 100 = −5 m bul.",
      "İşaretli oran −5 / 100 = −0,05’tir.",
      "2 × 10 × (−0,05) = −1 m³/gün olur."
    ],
    "result": "Sağdan sola günde bir metreküp akar. İletkenlik iki katına çıktığında da yön aynı kalır."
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
      "question": "İşaretli debinin negatif çıkması neyi gösterir?",
      "options": [
        "Akış seçilen artı yönün tersine",
        "Suyun hacmi negatiftir",
        "İletkenlik sıfırdır"
      ],
      "answer": 0,
      "explanation": "Debinin mutlak değeri geçen hacmi, işareti ise belirlediğin yöne göre akış yönünü anlatır."
    },
    {
      "question": "İletkenlik günde dört metre olsa bile iki uçtaki yük eşitse debi ne olur?",
      "options": [
        "0 m³/gün",
        "1 m³/gün",
        "2 m³/gün"
      ],
      "answer": 0,
      "explanation": "Yük farkı sıfırsa eğim ve bu yöndeki Darcy akışı da sıfırdır."
    },
    {
      "question": "Yüz metrede on metre yük farkı var. Kesit 10 m², iletkenlik günde bir metre ise debi nedir?",
      "options": [
        "1 m³/gün",
        "2 m³/gün",
        "3 m³/gün"
      ],
      "answer": 0,
      "explanation": "Eğim 10 / 100 = 0,1 olur. Debi 1 × 10 × 0,1 = 1 m³/gün çıkar."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yer altındaki akışın yönünü kuyunun derinliği mi belirler?",
    "intro": "Aynı katmana açılan iki gözlem borusunda su var. Biri yamaçta, öbürü aşağıda. Her borunun ağzından suya kadar ip sarkıtıp yalnız ip boylarını karşılaştırırsan akışın yönünü bulabilir misin?",
    "lens": "Kesikli çizginin eğimini gördükten sonra iki iletkenliği karşılaştır. Okların yönü ve bir günde geçen suyun hacmi nasıl değişiyor?",
    "practice": "Yükleri eşitle ve tersine çevir",
    "takeaway": "Hidrolik yükleri aynı başlangıç düzlemine göre ölçtüğünde su yüksek yükten düşük yüke akar. Pozitif iletkenlik debinin büyüklüğünü etkiler. Yönü değiştirmek için yük sırası tersine dönmelidir."
  },
  "moments": {
    "1 m/gün": {
      "at": 500,
      "question": "Soldaki yük beş metre artınca eğim ve debi ne oldu?",
      "description": "Yüz metrede beş metre fark oranı 0,05 yapar. Birim iletkenlik ve 10 m² kesit ile sağa 0,5 m³/gün akar."
    },
    "4 m/gün": {
      "at": 500,
      "question": "Aynı beş metrelik farkta bu kez neden günde iki metreküp geçiyor?",
      "description": "Eğim 0,05 olarak kaldı. 4 m/gün iletkenliği 10 m² ve 0,05 ile çarpınca 2 m³/gün elde edersin."
    }
  }
};
