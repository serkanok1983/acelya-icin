window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karin-su-esdegeri"] = {
  "slug": "karin-su-esdegeri",
  "predict": "Karlar eridiğinde sağdaki su tabakası soldakinin kaç katı olur?",
  "transfer": {
    "prompt": "Gece boyunca kar örtüsü 30 santimetreden 20 santimetreye iniyor. Hiç kar eklenmediğini ve örtüden su ya da kar kaybolmadığını biliyorsun. Eridiğinde elde edeceğin su da azalır mı?",
    "answer": "Aynı alan üzerindeki karın toplam kütlesi korunur. Kar sıkışınca ortalama yoğunluğu bir buçuk katına çıkar. Daha ince örtünün su eşdeğeri yine aynıdır."
  },
  "title": "Kar Örtüsünün Su Eşdeğeri",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Karda ölçülen yirmi santimetre kalınlık, eridiğinde kaç milimetre suya dönüşür? Aynı kalınlıktaki sıkı kar daha fazla kütle taşır.",
  "hook": "Karda ölçülen yirmi santimetre kalınlık, eridiğinde kaç milimetre suya dönüşür? Düz, bir metrekarelik iki ölçüm alanında kar kalınlığını bir cetvelle okuyorsun.",
  "bigIdea": "Aynı kalınlıktaki sıkı kar daha fazla kütle taşır. Su eşdeğeri, karın kütlesini aynı alana yayılmış sıvı su tabakasının kalınlığıyla ifade eder.",
  "story": [
    "Düz, bir metrekarelik iki ölçüm alanında kar kalınlığını bir cetvelle okuyorsun. Bir alanda karın ortalama yoğunluğu 100 kg/m³, diğerinde 300 kg/m³. Kar bütünüyle eritiliyor ve suyun hiçbir yere kaçmadığı kabul ediliyor. Örtü kalınlığı yokken yoğunluk tahmini sonucu etkileyebilir mi?",
    "Bir dağ yamacında birkaç kar örneğinin yoğunluğunu ölçerek eş kalınlık çizgileriyle eş su eşdeğeri çizgilerinin nasıl ayrıldığını inceleyebilirsin. Rüzgârın taşıdığı kar bu iki haritayı farklı etkileyebilir. Örtü içinde buz katmanları ve farklı yoğunluktaki tabakalar olabilir. Tek yoğunluk ancak hacim ağırlıklı ortalamayı temsil ediyorsa tüm kar sütununa uygulanabilir. 40 cm kalınlıktaki iki örtünün su eşdeğerleri oranı kaçtır?"
  ],
  "core": [
    {
      "heading": "Su eşdeğeri",
      "body": "Kar eridiğinde aynı yatay alanda oluşacak sıvı su kalınlığı. Aynı kalınlıktaki sıkı kar daha fazla kütle taşır. Su eşdeğeri, karın kütlesini aynı alana yayılmış sıvı su tabakasının kalınlığıyla ifade eder.",
      "formula": "Su eşdeğeri (mm) = kar kalınlığı (cm) × 10 × kar yoğunluğu / 1.000."
    },
    {
      "heading": "Eş kalınlıkta iki örtü",
      "body": "Üç kat yoğunluk aynı hacimde üç kat kütleye karşılık gelir. 20 cm örtü 200 mm kar sütunudur. Yoğunluk oranları 0,1 ve 0,3 olduğundan erime sonunda 20 ve 60 mm su bulunur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Örtü içinde buz katmanları ve farklı yoğunluktaki tabakalar olabilir. Tek yoğunluk ancak hacim ağırlıklı ortalamayı temsil ediyorsa tüm kar sütununa uygulanabilir. Nokta ölçümlerinin temsil ettiği farklı yüzeyler hesaba katılarak elde edilen değer."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Kar Örtüsünün Su Eşdeğeri grafiğine dön</a>. Yatay eksen kar örtüsü kalınlığı (cm), düşey eksen mm. Kesikli çizgi Yoğunluk 300 kg/m³ durumunu gösterir.",
    "experiments": [
      {
        "title": "Örtüsüz zemin",
        "predict": "Örtü kalınlığı yokken yoğunluk tahmini sonucu etkileyebilir mi?",
        "do": "“Kar örtüsü kalınlığı” sürgüsünde 0 cm değerini seç. Yoğunluk 100 kg/m³ ile Yoğunluk 300 kg/m³ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kar örtüsü kalınlığı 0 cm değerinde Yoğunluk 100 kg/m³ için 0 mm, Yoğunluk 300 kg/m³ için 0 mm okunur.",
        "explain": "Sıfır kalınlıkla çarpılan iki yoğunluk da aynı su miktarını verir."
      },
      {
        "title": "Eş kalınlıkta iki örtü",
        "predict": "Aynı 20 cm yüksekliğin ne kadarlık su taşıdığını neden tek cetvelle söyleyemeyiz?",
        "do": "“Kar örtüsü kalınlığı” sürgüsünde 20 cm değerini seç. Yoğunluk 100 kg/m³ ile Yoğunluk 300 kg/m³ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kar örtüsü kalınlığı 20 cm değerinde Yoğunluk 100 kg/m³ için 20 mm, Yoğunluk 300 kg/m³ için 60 mm okunur.",
        "explain": "Üç kat yoğunluk aynı hacimde üç kat kütleye karşılık gelir."
      },
      {
        "title": "Yoğunluğun izi",
        "predict": "40 cm kalınlıktaki iki örtünün su eşdeğerleri oranı kaçtır?",
        "do": "“Kar örtüsü kalınlığı” sürgüsünde 40 cm değerini seç. Yoğunluk 100 kg/m³ ile Yoğunluk 300 kg/m³ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kar örtüsü kalınlığı 40 cm değerinde Yoğunluk 100 kg/m³ için 40 mm, Yoğunluk 300 kg/m³ için 120 mm okunur.",
        "explain": "İki eğrinin aralığı büyürken oranı sabittir. Hesap erime hızını değil stoklanan suyu gösterir."
      }
    ]
  },
  "wow": [
    {
      "title": "Örtüsüz zemin",
      "body": "Sıfır kalınlıkla çarpılan iki yoğunluk da aynı su miktarını verir. Yoğunluk 100 kg/m³ için 0 mm, Yoğunluk 300 kg/m³ için 0 mm okunur."
    },
    {
      "title": "Eş kalınlıkta iki örtü",
      "body": "Üç kat yoğunluk aynı hacimde üç kat kütleye karşılık gelir. Yoğunluk 100 kg/m³ için 20 mm, Yoğunluk 300 kg/m³ için 60 mm okunur."
    },
    {
      "title": "Yoğunluğun izi",
      "body": "İki eğrinin aralığı büyürken oranı sabittir. Hesap erime hızını değil stoklanan suyu gösterir. Yoğunluk 100 kg/m³ için 40 mm, Yoğunluk 300 kg/m³ için 120 mm okunur."
    }
  ],
  "worked": {
    "title": "Eş kalınlıkta iki örtü",
    "prompt": "Düz, bir metrekarelik iki ölçüm alanında kar kalınlığını bir cetvelle okuyorsun. Bir alanda karın ortalama yoğunluğu 100 kg/m³, diğerinde 300 kg/m³. Kar bütünüyle eritiliyor ve suyun hiçbir yere kaçmadığı kabul ediliyor. Kar örtüsü kalınlığı 20 cm için Yoğunluk 100 kg/m³ ve Yoğunluk 300 kg/m³ değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Kar örtüsü kalınlığı 20 cm için iki durumu aynı birimle yaz. Su eşdeğeri (mm) = kar kalınlığı (cm) × 10 × kar yoğunluğu / 1.000.",
      "20 cm örtü 200 mm kar sütunudur. Yoğunluk oranları 0,1 ve 0,3 olduğundan erime sonunda 20 ve 60 mm su bulunur.",
      "Çizelgenin 20 cm satırında hesabı denetle. Yoğunluk 100 kg/m³ için 20 mm, Yoğunluk 300 kg/m³ için 60 mm okunur."
    ],
    "result": "Yoğunluk 100 kg/m³ için 20 mm, Yoğunluk 300 kg/m³ için 60 mm okunur. Üç kat yoğunluk aynı hacimde üç kat kütleye karşılık gelir."
  },
  "misconceptions": [
    {
      "myth": "Bir santimetre kar her zaman bir milimetre su getirir.",
      "truth": "Bu dönüşüm ancak karın ortalama yoğunluğu su yoğunluğunun onda biri olduğunda geçerlidir."
    },
    {
      "myth": "Kar oturunca su eşdeğeri de kesinlikle düşer.",
      "truth": "Kütle kaybı olmadan sıkışan bir kar sütunu incelirken su eşdeğerini koruyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Su eşdeğeri",
      "definition": "Kar eridiğinde aynı yatay alanda oluşacak sıvı su kalınlığı."
    },
    {
      "term": "Kar yoğunluğu",
      "definition": "Örtünün içerdiği hava boşlukları dahil hacim başına kar kütlesi."
    },
    {
      "term": "Kar sütunu",
      "definition": "Yüzeyden zemine kadar düşey doğrultuda örneklenen örtü."
    },
    {
      "term": "Sıkışma",
      "definition": "Örtünün aynı kütleyi daha küçük hacimde barındıracak biçimde yoğunlaşması."
    },
    {
      "term": "Alan ortalaması",
      "definition": "Nokta ölçümlerinin temsil ettiği farklı yüzeyler hesaba katılarak elde edilen değer."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir dağ yamacında birkaç kar örneğinin yoğunluğunu ölçerek eş kalınlık çizgileriyle eş su eşdeğeri çizgilerinin nasıl ayrıldığını inceleyebilirsin. Rüzgârın taşıdığı kar bu iki haritayı farklı etkileyebilir. Örtü içinde buz katmanları ve farklı yoğunluktaki tabakalar olabilir. Tek yoğunluk ancak hacim ağırlıklı ortalamayı temsil ediyorsa tüm kar sütununa uygulanabilir."
    ],
    "topics": [
      "Su eşdeğeri",
      "Kar sütunu",
      "Alan ortalaması"
    ]
  },
  "quiz": [
    {
      "question": "Kalınlık azalırken su eşdeğeri sabit kalabiliyorsa ne olmuş olabilir?",
      "options": [
        "Su kaybı olmadan sıkışma",
        "Sabit yoğunlukta kütle kaybı",
        "Yoğunluk ve kalınlığın birlikte yarıya inmesi"
      ],
      "answer": 0,
      "explanation": "Aynı kalınlıktaki sıkı kar daha fazla kütle taşır. Su eşdeğeri, karın kütlesini aynı alana yayılmış sıvı su tabakasının kalınlığıyla ifade eder. Üç kat yoğunluk aynı hacimde üç kat kütleye karşılık gelir."
    },
    {
      "question": "Kar Örtüsünün Su Eşdeğeri örneğinde Kar örtüsü kalınlığı 0 cm iken “Yoğunluk 300 kg/m³” için hangi değer elde edilir?",
      "options": [
        "0 mm",
        "1 mm",
        "2 mm"
      ],
      "answer": 0,
      "explanation": "Su eşdeğeri (mm) = kar kalınlığı (cm) × 10 × kar yoğunluğu / 1.000. Yoğunluk 100 kg/m³ için 0 mm, Yoğunluk 300 kg/m³ için 0 mm okunur."
    },
    {
      "question": "Kar Örtüsünün Su Eşdeğeri örneğinde Kar örtüsü kalınlığı 40 cm iken “Yoğunluk 100 kg/m³” için hangi değer elde edilir?",
      "options": [
        "40 mm",
        "60 mm",
        "100 mm"
      ],
      "answer": 0,
      "explanation": "Su eşdeğeri (mm) = kar kalınlığı (cm) × 10 × kar yoğunluğu / 1.000. Yoğunluk 100 kg/m³ için 40 mm, Yoğunluk 300 kg/m³ için 120 mm okunur."
    }
  ],
  "next": [
    {
      "href": "faz-diyagramlari-ve-hal-degisimleri.html",
      "title": "Faz Diyagramları",
      "why": "Faz Diyagramları dersindeki örneği bu çalışmada kullandığın su eşdeğeri kavramıyla ilişkilendir."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Atmosfer ve Hava dersindeki örneği bu çalışmada kullandığın su eşdeğeri kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "USGS · Kar erimesi ve akış",
      "url": "https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle",
      "note": "Kar örtüsündeki suyun havza akışına nasıl katıldığını anlatır."
    },
    {
      "title": "USGS · Buz, kar ve buzullar",
      "url": "https://www.usgs.gov/water-science-school/science/ice-snow-and-glaciers-and-water-cycle",
      "note": "Katı haldeki su depolarının su döngüsündeki yerini gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
