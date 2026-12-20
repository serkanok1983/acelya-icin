window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ezgisel-cevrim"] = {
  "slug": "ezgisel-cevrim",
  "predict": "Üçüncü tuşa varana kadar re’den hangi yönde kaç yarım ses uzaklaşırsın?",
  "transfer": {
    "prompt": "Bir öğrenci ekseni bir yarım ses yukarı taşıyor. İlk ezgiyi değiştirmediğine göre aynadaki sesler ne kadar kayar?",
    "answer": "Sesin yeni eksene uzaklığı bir, eksenin eski konumuna uzaklığı da bir yarım ses değişir. Yansıyan bütün sesler iki yarım ses yukarı taşınır."
  },
  "title": "Eksen çevresinde ezgisel çevrim",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ayna çizgisini değiştirerek aynı seslerin hangi yönde ve kaç yarım ses kaydığını dinliyor.",
  "hook": "Bir ezginin aynası hangi sesi yerinde bırakır? Bir merdivende önce iki, ardından üç basamak yukarı çıktın. İlk basamağı değiştirmeden aynı uzaklıkları aşağı gidersen nereye varırsın?",
  "bigIdea": "Eksenin üstünde kalan bir ses, çevrimde aynı uzaklıkla eksenin altına geçer. Her hareketin yarım ses sayısı korunur, yönü tersine döner. Bu işlem notaları sondan başa okumaktan farklıdır.",
  "story": [
    "Bir besteci re notasını başlangıç ve ayna noktası seçiyor. Üç seslik ilk motifte re, mi ve sol duyuluyor. Önce komşu sesler arasındaki adımı say. Ardından re’den başlayarak aynı adımları bu kez karşı yönde atan ikinci motifi dinle.",
    "“Re–mi–sol. Komşu adımlar yukarı 2, ardından yukarı 3 yarım ses.” “Re–do–la. Komşu adımlar aşağı 2, ardından aşağı 3 yarım ses.” Başlangıç eksenine göre ses konumlarını yansıtınca komşu aralıkların işareti tersine döner ve mutlak yarım ses sayıları korunur. Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir."
  ],
  "core": [
    {
      "heading": "İki ayrı uzaklık",
      "body": "İkinci sesin eksene uzaklığını saymakla ikinci sesten üçüncüye atılan adımı saymak farklıdır. Re’yi sıfır alırsan mi artı iki, sol artı beş konumundadır. Son adımın boyu bu ikisinin farkı, yani üç yarım sestir."
    },
    {
      "heading": "Ezgisel çevrim",
      "body": "Bir motifte aralık yönlerini belirli bir eksene göre tersine çevirme işlemi. Re ile mi arasında iki, mi ile sol arasında üç yarım seslik çıkış bulunur. Adım büyüklüklerini ve yönlerini ayrı kaydetmek ezginin çevrimini sınamak için ölçüt verir."
    },
    {
      "heading": "Eksen sesi",
      "body": "Ses konumları yansıtılırken sabit kabul edilen perde. İkinci motif ilk re’yi korur. Sonraki adımlar aynı büyüklüklerde aşağıya yönelir. Başlangıç eksenine göre ses konumlarını yansıtınca komşu aralıkların işareti tersine döner ve mutlak yarım ses sayıları korunur."
    },
    {
      "heading": "Kromatik aralık",
      "body": "İki perde arasındaki uzaklığın yarım ses sayısı cinsinden ifadesi. Eksen sabitken iki hareketin yönünü kendi sırasında tersine çevir. Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir."
    }
  ],
  "lab": {
    "intro": "Kendi çevrimini dinledikten sonra iki hazır örneği karşılaştır. Her adımın yönünü ve büyüklüğünü ayrı oku.",
    "experiments": [
      {
        "title": "Yukarıda iki adım",
        "predict": "Re’den mi’ye ve mi’den sol’e atılan adımlar eşit mi?",
        "do": "Yukarı yürüyüşte komşu iki sesin arasını yarım seslerle ölç.",
        "observe": "Re ile mi arasında iki, mi ile sol arasında üç yarım seslik çıkış bulunur.",
        "explain": "Adım büyüklüklerini ve yönlerini ayrı kaydetmek ezginin çevrimini sınamak için ölçüt verir.",
        "id": "deney-yukari-yuruyus-ilk-okuma"
      },
      {
        "title": "Aşağıya çevir",
        "predict": "İlk sesi koruyup yönü değiştirince ikinci tuş hangisi olur?",
        "do": "Aşağı çevrimde önce ilk iki tuşu, ardından son ikisini karşılaştır.",
        "observe": "İkinci motif ilk re’yi korur. Sonraki adımlar aynı büyüklüklerde aşağıya yönelir.",
        "explain": "Başlangıç eksenine göre ses konumlarını yansıtınca komşu aralıkların işareti tersine döner ve mutlak yarım ses sayıları korunur.",
        "id": "deney-asagi-cevrim-karsilastirma"
      },
      {
        "title": "İki uç arasındaki mesafe",
        "predict": "İki son ses re’ye eşit uzaklıkta mı durur?",
        "do": "İlk sesten son sese aralıkları işaretleriyle topla. İki son sesin eksene uzaklığını karşılaştır.",
        "observe": "İlk motif re’nin beş yarım ses üstünde, çevrilmiş motif beş yarım ses altında biter.",
        "explain": "Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir.",
        "id": "deney-kromatik-aralik-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Yukarı yürüyüş",
      "body": "Re ile mi arasında iki, mi ile sol arasında üç yarım seslik çıkış bulunur. Adım büyüklüklerini ve yönlerini ayrı kaydetmek ezginin çevrimini sınamak için ölçüt verir."
    },
    {
      "title": "Aşağı çevrim",
      "body": "İkinci motif ilk re’yi korur. Sonraki adımlar aynı büyüklüklerde aşağıya yönelir. Başlangıç eksenine göre ses konumlarını yansıtınca komşu aralıkların işareti tersine döner ve mutlak yarım ses sayıları korunur."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir."
    }
  ],
  "worked": {
    "title": "Re’ye göre çevrim",
    "prompt": "Eksen re. İlk motif re, fa, mi. Çevrilmiş motifin ikinci ve üçüncü sesleri hangileri?",
    "steps": [
      "Fa, re’nin üç yarım ses üstünde. Aynadaki karşılığı üç yarım ses aşağıdaki si.",
      "Mi iki yarım ses yukarıda. İki yarım ses inince do’ya gelirsin."
    ],
    "result": "Re, si, do dizisinde önce üç yarım ses iner, ardından bir yarım ses çıkarsın."
  },
  "misconceptions": [
    {
      "myth": "Çevrim için notaları sondan başa okumak yeterlidir.",
      "truth": "Adım büyüklüklerini ve yönlerini ayrı kaydetmek ezginin çevrimini sınamak için ölçüt verir. Çevrim önce 4 yarım ses yukarı, ardından 1 yarım ses aşağı gider."
    },
    {
      "myth": "Çevrimde ilk adımı ters çevirmek sonraki adımı da kendiliğinden doğrular.",
      "truth": "Başlangıç eksenine göre ses konumlarını yansıtınca komşu aralıkların işareti tersine döner ve mutlak yarım ses sayıları korunur. Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir."
    }
  ],
  "glossary": [
    {
      "term": "Ezgisel çevrim",
      "definition": "Bir motifte aralık yönlerini belirli bir eksene göre tersine çevirme işlemi."
    },
    {
      "term": "Eksen sesi",
      "definition": "Ses konumları yansıtılırken sabit kabul edilen perde."
    },
    {
      "term": "Kromatik aralık",
      "definition": "İki perde arasındaki uzaklığın yarım ses sayısı cinsinden ifadesi."
    },
    {
      "term": "İcra",
      "definition": "Bir ezginin belirli bir zamanda ses, vurgu ve süre seçimleriyle gerçekleştirilmesi."
    },
    {
      "term": "Karşılaştırmalı dinleme",
      "definition": "Bir değişkeni izlemek için iki ses örneğini aynı ölçüte göre yeniden dinleme."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Ezgisel çevrim",
      "Eksen sesi",
      "Kromatik aralık"
    ],
    "body": [
      "“Eksen çevresinde ezgisel çevrim” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir motif aynı perdeden başlayıp önce 4 yarım ses aşağı, sonra 1 yarım ses yukarı gidiyor. Tam çevriminin iki adımı nedir? Eksen sabitken iki hareketin yönünü kendi sırasında tersine çevir. Bu karşılaştırmada kromatik yarım sesler esas alındı. Bir dizinin içinde derece sayarak yapılan çevrimde adım adları korunurken yarım ses uzaklıkları farklı çıkabilir."
    ]
  },
  "quiz": [
    {
      "question": "Eksen re. Mi’nin karşılığı nedir?",
      "answer": 1,
      "options": [
        "La",
        "Do",
        "Fa"
      ],
      "explanation": "Mi iki yarım ses yukarıda, do iki yarım ses aşağıda kalır."
    },
    {
      "question": "Aynı eksende iki kez çevrim uygularsan ne olur?",
      "answer": 2,
      "options": [
        "Sıra ters döner",
        "Bir oktav yükselir",
        "İlk motif geri gelir"
      ],
      "explanation": "Her uzaklığın yönü iki kez değiştiğinde ilk işaretine döner."
    },
    {
      "question": "Bir motif aynı perdeden başlayıp önce 4 yarım ses aşağı, sonra 1 yarım ses yukarı gidiyor. Tam çevriminin iki adımı nedir?",
      "options": [
        "Çevrim önce 4 yarım ses yukarı, ardından 1 yarım ses aşağı gider.",
        "Çevrimde ilk adımı ters çevirmek sonraki adımı da kendiliğinden doğrular.",
        "Çevrim için notaları sondan başa okumak yeterlidir."
      ],
      "answer": 0,
      "explanation": "Her adımın yarım ses sayısını hareket yönünden ayrı yaz. Eksen sabitken iki hareketin yönünü kendi sırasında tersine çevir."
    }
  ],
  "next": [
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort",
      "why": "Sesler arasındaki uzaklığın akort sistemleriyle ilişkisini araştır."
    },
    {
      "href": "ritim-olcu-ve-poliritmi.html",
      "title": "Ritim, Ölçü ve Poliritmi",
      "why": "İcradaki başlangıçları ölçü çizgisi ve vuruşla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Puget Sound Üniversitesi · Ezgisel dönüşümler",
      "url": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "note": "Robert Hutchinson’ın açık ders kitabında ezgisel dönüşümler bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Ses yüksekliği",
      "url": "https://musictheory.pugetsound.edu/mt21c/Pitch.html",
      "note": "Robert Hutchinson’ın açık ders kitabında ses yüksekliği bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir ezginin aynası hangi sesi yerinde bırakır?",
    "intro": "Bir merdivende önce iki, ardından üç basamak yukarı çıktın. İlk basamağı değiştirmeden aynı uzaklıkları aşağı gidersen nereye varırsın?",
    "lens": "İlk re’yi aklında tut. İkinci tuşa geçerken aradaki siyah tuşları da say. Üçüncü tuşun ilkine uzaklığını bul.",
    "takeaway": "Ezgisel çevrimde sırayı koru, işaretli uzaklıkları tersine çevir. Başlangıç ancak seçtiğin eksenle aynı perdedeyse yerinde kalır.",
    "practice": "Ezginin ayna çizgisini taşı"
  },
  "moments": {
    "Yukarı yürüyüş": {
      "at": 500,
      "question": "İkinci tuş ilk re’nin kaç yarım ses üstünde?",
      "description": "İkinci tuş mi. Re’den mi’ye iki yarım ses çıkılır."
    },
    "Aşağı çevrim": {
      "at": 500,
      "question": "İkinci tuşa inmek için kaç yarım ses geçtin?",
      "description": "İkinci tuş do. Re’den do’ya iki yarım ses inilir."
    }
  }
};
