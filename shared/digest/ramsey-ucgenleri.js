window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ramsey-ucgenleri"] = {
  "slug": "ramsey-ucgenleri",
  "title": "Altı Noktada Tek Renkli Üçgenler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Altı noktanın arasındaki her bağı kırmızı ya da mavi yaparsan tek renkli bir üçgenden kaçınabilir misin?",
  "hook": "Altı arkadaşın içinden öyle üç kişi seç ki ya her ikili daha önce birlikte şarkı söylemiş olsun ya da hiçbir ikili birlikte söylememiş olsun. Yirmi üçlüyü tek tek denemeden böyle bir grup bulabilir misin?",
  "predict": "B ile C arasındaki bağ hangi tek renkli üçgeni tamamlayacak?",
  "transfer": {
    "prompt": "Beş arkadaşın her ikilisi ya birlikte bir şarkı söylemiş ya da hiç söylememiş. Herkes yalnızca çemberdeki iki komşusuyla söylemişse içindeki üç çiftin de aynı durumda olduğu bir üçlü bulabilir misin?",
    "answer": "Şarkı söylemiş çiftleri birleştirdiğinde bir beşgen oluşur. Diğer çiftleri birleştirdiğinde de köşegenler boyunca beş adımlık bir çevrim elde edersin. İki çevrim de üçgen içermez, dolayısıyla beş kişiyle böyle bir üçlü garanti edilemez."
  },
  "bigIdea": "Bir kişiden çıkan beş bağdan en az üçü aynı renktedir. O renkteki üç komşusunu seç. Komşular arasında aynı renkten tek bağ varsa ilk kişiyle bir üçgen tamamlanır. Yoksa komşular öteki renkte bir üçgen kurar. Atölyede altın yerine kırmızı kullanarak kaç üçgen oluştuğunu sayabilirsin.",
  "story": [
    "Altı noktayı 0'dan 5'e numaralandırıp bir çember üzerinde işaretle. Komşu noktalar arasındaki altı kenar kırmızı, öteki bağlar mavi başlıyor. Sürgü sırasıyla 0–2, 1–3, 2–4 ve 3–5 bağlarını kırmızıya çeviriyor. Her farklı nokta üçlüsünü yalnız bir kez say.",
    "Sürgü beş özel boyamayı gösterir. Hepsinde bir üçgen görmek her iki renkli boyama için kanıt olmaz. Genel gerekçe için bir köşeden çıkan beş kenarın en az üçünün aynı renkte olması ve bu üç komşu arasındaki bağların olasılıkları kullanılır."
  ],
  "core": [
    {
      "heading": "Tam çizge",
      "body": "Her farklı köşe çiftini bir kenarın bağladığı çizge. Altı noktadan üçünü seçmenin yirmi yolu vardır. Bir üçlünün üç kenarına bak: üçü kırmızıysa kırmızı sayımına, üçü maviyse mavi sayımına ekle. Karışık renkli üçgenler hiçbir sayacı artırmaz. Aynı üç köşenin farklı sırası yeni üçgen oluşturmaz."
    },
    {
      "heading": "Kenar boyaması",
      "body": "Çizgedeki her kenara izin verilen renklerden birinin atanması. Başlangıçtaki mavi üçlüler 0,2,4 ile 1,3,5'tir. 0–2 kırmızıya dönünce ilk mavi üçlü bozulur. Kırmızı 0–1 ve 1–2 kenarları artık kırmızı 0–2 ile kapanır. Yeni kırmızı üçlü 0,1,2'dir."
    },
    {
      "heading": "Tek renkli üçgen",
      "body": "Üç köşesi arasındaki üç bağın da aynı renkte olduğu üçlü. Sırasıyla 0,1,2; 1,2,3; 2,3,4 ve 3,4,5 üçlüleri oluşur. Farklı ilk köşeleri sayesinde dördü ayrı sayılır. Sürgü beş özel boyamayı gösterir. Hepsinde bir üçgen görmek her iki renkli boyama için kanıt olmaz. Genel gerekçe için bir köşeden çıkan beş kenarın en az üçünün aynı renkte olması ve bu üç komşu arasındaki bağların olasılıkları kullanılır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Kırmızıya çevrilen kiriş sayısı ayarını değiştirince “Farklı üçgen sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 0",
        "predict": "Hiç kiriş kırmızıya dönmemişken hangi iki üçlü mavidir?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Kırmızı üçgen = 0 / Mavi üçgen = 2. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2.",
        "explain": "Çevrede birer nokta atlayarak 0,2,4 ve 1,3,5 üçlülerine ulaşılır. Bu üçlülerin her bağı çevre kenarları dışında kalır."
      },
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 2",
        "predict": "İkinci kiriş de kırmızı olunca mavi üçgen kalır mı?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 2 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Kırmızı üçgen = 2 / Mavi üçgen = 0. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2.",
        "explain": "1–3 bağının değişmesi ikinci mavi üçlüyü de bozar. O sırada kırmızı üçlüler 0,1,2 ve 1,2,3'tür."
      },
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 4",
        "predict": "Dört kiriş çevrilince kaç farklı kırmızı üçlü görünür?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 4 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Kırmızı üçgen = 4 / Mavi üçgen = 0. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 4.",
        "explain": "Sırasıyla 0,1,2; 1,2,3; 2,3,4 ve 3,4,5 üçlüleri oluşur. Farklı ilk köşeleri sayesinde dördü ayrı sayılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek renkli üçgen",
      "body": "Hiç kiriş kırmızıya dönmemişken hangi iki üçlü mavidir? Çevrede birer nokta atlayarak 0,2,4 ve 1,3,5 üçlülerine ulaşılır. Bu üçlülerin her bağı çevre kenarları dışında kalır. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2."
    },
    {
      "title": "Kiriş",
      "body": "İkinci kiriş de kırmızı olunca mavi üçgen kalır mı? 1–3 bağının değişmesi ikinci mavi üçlüyü de bozar. O sırada kırmızı üçlüler 0,1,2 ve 1,2,3'tür. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2."
    },
    {
      "title": "Güvercin yuvası ilkesi",
      "body": "Dört kiriş çevrilince kaç farklı kırmızı üçlü görünür? Sırasıyla 0,1,2; 1,2,3; 2,3,4 ve 3,4,5 üçlüleri oluşur. Farklı ilk köşeleri sayesinde dördü ayrı sayılır. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 4."
    }
  ],
  "worked": {
    "prompt": "Başlangıçta 0–2 bağını tek başına kırmızıya çevirdiğinde hangi tek renkli üçlüler kalır?",
    "steps": [
      "Başlangıçtaki mavi üçlüler 0,2,4 ile 1,3,5'tir. 0–2 kırmızıya dönünce ilk mavi üçlü bozulur.",
      "Kırmızı 0–1 ve 1–2 kenarları artık kırmızı 0–2 ile kapanır. Yeni kırmızı üçlü 0,1,2'dir."
    ],
    "result": "Bir kırmızı ve bir mavi üçgen kalır. Tek renkli üçlü sayısı iki olarak korunurken renklerin dağılımı değişir."
  },
  "misconceptions": [
    {
      "myth": "Bir kenarın rengini değiştirmek tek renkli üçgen sayısını mutlaka artırır.",
      "truth": "Yeni bir kırmızı üçgen oluşurken eski mavi üçgen bozulabilir. İlk kirişte toplam iki olarak kalır."
    },
    {
      "myth": "Sürgüdeki bütün örnekleri denemek genel sonucu kanıtlar.",
      "truth": "Bu model yalnız beş boyamayı ziyaret eder. Bütün olası boyamaları kapsayan sonuç için ayrı bir genel gerekçe gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Tam çizge",
      "definition": "Her farklı köşe çiftini bir kenarın bağladığı çizge."
    },
    {
      "term": "Kenar boyaması",
      "definition": "Çizgedeki her kenara izin verilen renklerden birinin atanması."
    },
    {
      "term": "Tek renkli üçgen",
      "definition": "Üç köşesi arasındaki üç bağın da aynı renkte olduğu üçlü."
    },
    {
      "term": "Kiriş",
      "definition": "Çemberde komşu olmayan iki işaretli noktayı birleştiren doğru parçası."
    },
    {
      "term": "Güvercin yuvası ilkesi",
      "definition": "Nesneler daha az sayıda kutuya dağıtıldığında en az bir kutunun birden çok nesne alması."
    }
  ],
  "bridge": {
    "body": "Bir köşe seç ve ondan çıkan en az üç aynı renkli kenarın uçlarını A, B, C diye adlandır. Bu üçlü içinde aynı renkten bir kenar varsa seçtiğin köşeyle üçgen tamamlanır. Böyle bir kenar yoksa AB, BC ve CA'nın üçü de öbür renktedir.",
    "topics": [
      "Tam çizge",
      "Kenar boyaması",
      "Tek renkli üçgen"
    ]
  },
  "quiz": [
    {
      "question": "Kırmızıya çevrilen kiriş sayısı → 0. “Kırmızı üçgen” satırında hangi değeri bulursun?",
      "options": [
        "2 üçgen",
        "4 üçgen",
        "0 üçgen"
      ],
      "answer": 2,
      "explanation": "Çevrede birer nokta atlayarak 0,2,4 ve 1,3,5 üçlülerine ulaşılır. Bu üçlülerin her bağı çevre kenarları dışında kalır. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2."
    },
    {
      "question": "Altı Noktada Tek Renkli Üçgenler örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Bir kenarın rengini değiştirmek tek renkli üçgen sayısını mutlaka artırır.",
        "Sürgüdeki bütün örnekleri denemek genel sonucu kanıtlar.",
        "Yeni bir kırmızı üçgen oluşurken eski mavi üçgen bozulabilir. İlk kirişte toplam iki olarak kalır."
      ],
      "answer": 2,
      "explanation": "Yeni bir kırmızı üçgen oluşurken eski mavi üçgen bozulabilir. İlk kirişte toplam iki olarak kalır. Sürgü beş özel boyamayı gösterir. Hepsinde bir üçgen görmek her iki renkli boyama için kanıt olmaz. Genel gerekçe için bir köşeden çıkan beş kenarın en az üçünün aynı renkte olması ve bu üç komşu arasındaki bağların olasılıkları kullanılır."
    },
    {
      "question": "Kırmızıya çevrilen kiriş sayısı → 4. “Kırmızı üçgen” satırında hangi değeri bulursun?",
      "options": [
        "4 üçgen",
        "0 üçgen",
        "2 üçgen"
      ],
      "answer": 0,
      "explanation": "Sırasıyla 0,1,2; 1,2,3; 2,3,4 ve 3,4,5 üçlüleri oluşur. Farklı ilk köşeleri sayesinde dördü ayrı sayılır. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 4."
    }
  ],
  "next": [
    {
      "href": "donen-kolyelerde-sayma.html",
      "title": "Dönen İki Renkli Kolyeleri Saymak",
      "why": "Boncukların ilkini işaretlemediğin iki renkli bir kolyede kaç farklı diziliş kalır?"
    },
    {
      "href": "de-bruijn-dongusu.html",
      "title": "Sekiz İşarette Bütün İkili Üçlüler",
      "why": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Ramsey sayıları",
      "url": "https://mathworld.wolfram.com/RamseyNumber.html",
      "note": "Tam çizgede iki kenar renginin aynı renkli bir alt çizgeyi hangi büyüklükte zorladığını açıklar."
    },
    {
      "title": "MathWorld · İki renkli Ramsey teoremi",
      "url": "https://mathworld.wolfram.com/RamseysTheorem.html",
      "note": "Tek renkli üçgen sorusunu Ramsey teoreminin genel biçimine bağlar."
    }
  ],
  "revision": "Aralık 2026"
};
