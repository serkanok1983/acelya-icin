window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pompajli-depolamada-enerji"] = {
  "predict": "Suyu alt hazneye bıraktığında depolanmış enerjinin kaç kilovatsaatini elektrik olarak alırsın?",
  "transfer": {
    "prompt": "Üstteki gölete iki kat su sığdırıp iki gölet arasındaki yükseklik farkını yarıya indirsen depolanan enerjiyi artırır mısın?",
    "answer": "Suyun yoğunluğu aynı kaldığında kütle iki katına çıkar. Yerçekimsel enerji kütleyle yükseklik farkının çarpımına bağlı olduğundan iki değişiklik birbirini dengeler. Aynı verimle elektrik üretirsen elde edeceğin enerji de aynı kalır."
  },
  "slug": "pompajli-depolamada-enerji",
  "title": "İki Hazne Arasında Depolanan Enerji",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Üst hazneye kaldırılmış suyun enerjisi ile geri alınan elektrik neden farklıdır? Su kütlesi sabitse depolanan enerji yükseklik farkıyla doğrusal artar.",
  "hook": "Üst hazneye kaldırılmış suyun enerjisi ile geri alınan elektrik neden farklıdır? Üst haznede 1.000 m³ su var.",
  "bigIdea": "Su kütlesi sabitse depolanan enerji yükseklik farkıyla doğrusal artar. Boşaltma verimi, bu enerjinin elektrik olarak dönen bölümünü belirler.",
  "story": [
    "Üst haznede 1.000 m³ su var. Ortalama düşü yüksekliğini değiştir. Birinci seri yerçekimsel enerji farkını, ikincisi aşağı akıştaki türbin ve üreteç birlikte %80 verimli kabul edilince geri alınan elektriği gösteriyor. Hazneler aynı kotta olduğunda su kütlesi tek başına enerji farkı yaratır mı?",
    "Bir depolama sisteminin gidiş-dönüş verimini ölçmek için üst ve alt hazne bilgilerinin yanında hangi iki elektrik sayacını karşılaştırırsın? Su yoğunluğu 1.000 kg/m³ ve yerçekimi ivmesi 9,81 m/s² sabittir. Pompalama tüketimi bu grafikte bulunmaz. %80 değeri tüm çevrim verimi olarak kullanılamaz. Düşü iki katına çıkınca verim farkının kilovatsaat değeri ne olur?"
  ],
  "core": [
    {
      "heading": "Düşü",
      "body": "Enerji dönüşümünde etkili üst ve alt su düzeyleri farkı. Su kütlesi sabitse depolanan enerji yükseklik farkıyla doğrusal artar. Boşaltma verimi, bu enerjinin elektrik olarak dönen bölümünü belirler.",
      "formula": "Yerçekimsel enerji (kWh) = 1.000.000 kg × 9,81 × yükseklik / 3.600.000. Alınan elektrik = bu değerin %80'i."
    },
    {
      "heading": "Üst haznenin enerji karşılığı",
      "body": "Verim, depolanan enerjiyi boyutsuz bir oranla çarpar. İki okumadan biri enerji deposunu, diğeri elektrik çıkışını anlatır. Yüz metrede 981 milyon joule, yani 272,5 kWh depolanır. Aşağı akıştan 272,5 × 0,8 = 218 kWh elektrik alınır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Su yoğunluğu 1.000 kg/m³ ve yerçekimi ivmesi 9,81 m/s² sabittir. Pompalama tüketimi bu grafikte bulunmaz. %80 değeri tüm çevrim verimi olarak kullanılamaz. Belirli kütle ve yükseklikle saklanabilen enerji miktarı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İki Hazne Arasında Depolanan Enerji grafiğine dön</a>. Yatay eksen ortalama yükseklik farkı (m), düşey eksen kWh. Kesikli çizgi Geri alınan elektrik durumunu gösterir.",
    "experiments": [
      {
        "title": "Aynı kota gelmek",
        "predict": "Hazneler aynı kotta olduğunda su kütlesi tek başına enerji farkı yaratır mı?",
        "do": "“Ortalama yükseklik farkı” sürgüsünde 0 m değerini seç. Depolanan yerçekimsel enerji ile Geri alınan elektrik satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama yükseklik farkı 0 m değerinde Depolanan yerçekimsel enerji için 0 kWh, Geri alınan elektrik için 0 kWh okunur.",
        "explain": "Yükseklik farkı yoksa alt kotu referans alan potansiyel enerji farkı da sıfır olur."
      },
      {
        "title": "Üst haznenin enerji karşılığı",
        "predict": "Yüz metre düşüde depodan çıkan enerjinin ne kadarı elektrik olur?",
        "do": "“Ortalama yükseklik farkı” sürgüsünde 100 m değerini seç. Depolanan yerçekimsel enerji ile Geri alınan elektrik satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama yükseklik farkı 100 m değerinde Depolanan yerçekimsel enerji için 272,5 kWh, Geri alınan elektrik için 218 kWh okunur.",
        "explain": "Verim, depolanan enerjiyi boyutsuz bir oranla çarpar. İki okumadan biri enerji deposunu, diğeri elektrik çıkışını anlatır."
      },
      {
        "title": "Düşü büyürken geri kazanım",
        "predict": "Düşü iki katına çıkınca verim farkının kilovatsaat değeri ne olur?",
        "do": "“Ortalama yükseklik farkı” sürgüsünde 200 m değerini seç. Depolanan yerçekimsel enerji ile Geri alınan elektrik satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama yükseklik farkı 200 m değerinde Depolanan yerçekimsel enerji için 545 kWh, Geri alınan elektrik için 436 kWh okunur.",
        "explain": "Aynı verim korunduğunda dönmeyen pay hep yüzde yirmidir. Enerji büyüdüğünde bu payın kWh karşılığı büyür."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı kota gelmek",
      "body": "Yükseklik farkı yoksa alt kotu referans alan potansiyel enerji farkı da sıfır olur. Depolanan yerçekimsel enerji için 0 kWh, Geri alınan elektrik için 0 kWh okunur."
    },
    {
      "title": "Üst haznenin enerji karşılığı",
      "body": "Verim, depolanan enerjiyi boyutsuz bir oranla çarpar. İki okumadan biri enerji deposunu, diğeri elektrik çıkışını anlatır. Depolanan yerçekimsel enerji için 272,5 kWh, Geri alınan elektrik için 218 kWh okunur."
    },
    {
      "title": "Düşü büyürken geri kazanım",
      "body": "Aynı verim korunduğunda dönmeyen pay hep yüzde yirmidir. Enerji büyüdüğünde bu payın kWh karşılığı büyür. Depolanan yerçekimsel enerji için 545 kWh, Geri alınan elektrik için 436 kWh okunur."
    }
  ],
  "worked": {
    "title": "Üst haznenin enerji karşılığı",
    "prompt": "Üst haznede 1.000 m³ su var. Ortalama düşü yüksekliğini değiştir. Birinci seri yerçekimsel enerji farkını, ikincisi aşağı akıştaki türbin ve üreteç birlikte %80 verimli kabul edilince geri alınan elektriği gösteriyor. Ortalama yükseklik farkı 100 m için Depolanan yerçekimsel enerji ve Geri alınan elektrik değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Ortalama yükseklik farkı 100 m için iki durumu aynı birimle yaz. Yerçekimsel enerji (kWh) = 1.000.000 kg × 9,81 × yükseklik / 3.600.000. Alınan elektrik = bu değerin %80'i.",
      "Yüz metrede 981 milyon joule, yani 272,5 kWh depolanır. Aşağı akıştan 272,5 × 0,8 = 218 kWh elektrik alınır.",
      "Çizelgenin 100 m satırında hesabı denetle. Depolanan yerçekimsel enerji için 272,5 kWh, Geri alınan elektrik için 218 kWh okunur."
    ],
    "result": "Depolanan yerçekimsel enerji için 272,5 kWh, Geri alınan elektrik için 218 kWh okunur. Verim, depolanan enerjiyi boyutsuz bir oranla çarpar. İki okumadan biri enerji deposunu, diğeri elektrik çıkışını anlatır."
  },
  "misconceptions": [
    {
      "myth": "Depolanmış enerji tamamen elektriğe döner.",
      "truth": "Örnek sistemde geri alınan elektrik yerçekimsel enerjinin yalnız yüzde seksenidir."
    },
    {
      "myth": "Su hacmi bir güç değeridir.",
      "truth": "Hacim ve düşü enerji miktarını, akışın hızı ise alınabilecek gücü etkiler."
    }
  ],
  "glossary": [
    {
      "term": "Düşü",
      "definition": "Enerji dönüşümünde etkili üst ve alt su düzeyleri farkı."
    },
    {
      "term": "Yerçekimsel enerji",
      "definition": "Kütlenin daha yüksek konumda bulunmasıyla taşıdığı enerji."
    },
    {
      "term": "Boşaltma verimi",
      "definition": "Depodan çıkan enerjinin elektriğe dönen payı."
    },
    {
      "term": "Gidiş-dönüş verimi",
      "definition": "Geri alınan elektriğin depolamaya verilen elektriğe oranı."
    },
    {
      "term": "Depolama kapasitesi",
      "definition": "Belirli kütle ve yükseklikle saklanabilen enerji miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir depolama sisteminin gidiş-dönüş verimini ölçmek için üst ve alt hazne bilgilerinin yanında hangi iki elektrik sayacını karşılaştırırsın? Su yoğunluğu 1.000 kg/m³ ve yerçekimi ivmesi 9,81 m/s² sabittir. Pompalama tüketimi bu grafikte bulunmaz. %80 değeri tüm çevrim verimi olarak kullanılamaz."
    ],
    "topics": [
      "Düşü",
      "Boşaltma verimi",
      "Depolama kapasitesi"
    ]
  },
  "quiz": [
    {
      "question": "Gidiş-dönüş verimi için bu örnekte hangi sayı eksiktir?",
      "options": [
        "Suyu yukarı taşımak için çekilen elektrik",
        "Su yoğunluğu",
        "Boşaltma verimi"
      ],
      "answer": 0,
      "explanation": "Su kütlesi sabitse depolanan enerji yükseklik farkıyla doğrusal artar. Boşaltma verimi, bu enerjinin elektrik olarak dönen bölümünü belirler. Verim, depolanan enerjiyi boyutsuz bir oranla çarpar. İki okumadan biri enerji deposunu, diğeri elektrik çıkışını anlatır."
    },
    {
      "question": "İki Hazne Arasında Depolanan Enerji örneğinde Ortalama yükseklik farkı 0 m iken “Geri alınan elektrik” için hangi değer elde edilir?",
      "options": [
        "0 kWh",
        "1 kWh",
        "2 kWh"
      ],
      "answer": 0,
      "explanation": "Yerçekimsel enerji (kWh) = 1.000.000 kg × 9,81 × yükseklik / 3.600.000. Alınan elektrik = bu değerin %80'i. Depolanan yerçekimsel enerji için 0 kWh, Geri alınan elektrik için 0 kWh okunur."
    },
    {
      "question": "İki Hazne Arasında Depolanan Enerji örneğinde Ortalama yükseklik farkı 200 m iken “Depolanan yerçekimsel enerji” için hangi değer elde edilir?",
      "options": [
        "545 kWh",
        "817,5 kWh",
        "1362,5 kWh"
      ],
      "answer": 0,
      "explanation": "Yerçekimsel enerji (kWh) = 1.000.000 kg × 9,81 × yükseklik / 3.600.000. Alınan elektrik = bu değerin %80'i. Depolanan yerçekimsel enerji için 545 kWh, Geri alınan elektrik için 436 kWh okunur."
    }
  ],
  "next": [
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "İş, Enerji ve Güç dersindeki örneği bu çalışmada kullandığın düşü kavramıyla ilişkilendir."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın düşü kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pompaj depolaması",
      "url": "https://www.energy.gov/cmei/water/how-pumped-storage-hydropower-works",
      "note": "İki kot arasındaki su hareketiyle elektrik depolamasını açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
