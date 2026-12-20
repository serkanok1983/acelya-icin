window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ramsey-ucgenleri"] = {
  "slug": "ramsey-ucgenleri",
  "title": "Altı Noktada Tek Renkli Üçgenler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Altıncı sandalyeyi getirdiğinde hangi üçlü kaçınılmaz olur? Düzenleri sırayla tara. Beşgenin renklerini ters çevirip en az bir kalın üçgen aramayı sürdür.",
  "hook": "Altıncı sandalyeyi getirdiğinde hangi üçlü kaçınılmaz olur? Bir masada birlikte sahneye çıkmış iki kişiyi altın, hiç çıkmamış olanları mavi çizgiyle bağlıyoruz. Her çifti işaretlediğimizde birbirleriyle ikişer ikişer aynı geçmişi paylaşan üç kişi arıyoruz.",
  "predict": "B ile C arasındaki bağ hangi tek renkli üçgeni tamamlayacak?",
  "transfer": {
    "prompt": "Merkezden beş bağın en az üçünün aynı renkte olduğunu nasıl biliyorsun?",
    "answer": "Her renkten en çok iki bağ olsaydı en fazla dört bağ çizebilirdim. Beşinci bağ renklerden birini en az üçe çıkarır."
  },
  "bigIdea": "Altı noktanın her ikilisini iki renkten biriyle bağladığında en az bir tek renkli üçgen oluşur. Beş köşeli karşı örnek, altının gereken en küçük sayı olduğunu gösterir.",
  "story": [
    "Altı noktayı 0'dan 5'e numaralandırıp bir çember üzerinde işaretle. Komşu noktalar arasındaki altı kenar kırmızı, öteki bağlar mavi başlıyor. Sürgü sırasıyla 0–2, 1–3, 2–4 ve 3–5 bağlarını kırmızıya çeviriyor. Her farklı nokta üçlüsünü yalnız bir kez say.",
    "Sürgü beş özel boyamayı gösterir. Hepsinde bir üçgen görmek her iki renkli boyama için kanıt olmaz. Genel gerekçe için bir köşeden çıkan beş kenarın en az üçünün aynı renkte olması ve bu üç komşu arasındaki bağların olasılıkları kullanılır.",
    "Beş sandalye bir çemberdeydi. Yan yana oturanları mavi, karşıya uzanan bağları altın renkle çizince içeride bir yıldız belirdi. İki renkten birini izlediğimde hep beş adımda başa dönüyordum. Altıncı sandalyeyi getiren arkadaş, yeni beş çizginin hangisini önce boyadığının sonucu değiştirip değiştirmeyeceğini sordu."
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
    },
    {
      "heading": "Deneyin sınırı ve kanıt",
      "body": "Çizimde dıştaki beşgenin kenarları bir renk, köşegenleri öteki renk. İki renk de beşli çevrim kurar. Kaydırıcı yalnız merkezden gelen bağların 2⁵ boyamasını tarar. Her dış düzeni kapsayan gerekçe için merkezde aynı renkli üç bağı seç.",
      "more": "Bir örnek daha çöz",
      "further": [
        "Başlangıçta 0–2 bağını tek başına kırmızıya çevirdiğinde hangi tek renkli üçlüler kalır?",
        "Başlangıçtaki mavi üçlüler 0,2,4 ile 1,3,5'tir. 0–2 kırmızıya dönünce ilk mavi üçlü bozulur.",
        "Kırmızı 0–1 ve 1–2 kenarları artık kırmızı 0–2 ile kapanır. Yeni kırmızı üçlü 0,1,2'dir.",
        "Bir kırmızı ve bir mavi üçgen kalır. Tek renkli üçlü sayısı iki olarak korunurken renklerin dağılımı değişir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#altinci-sandalye\">Beşgeni altı kişiye tamamla</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Beşgeni altı kişiye tamamla",
        "id": "deney-altinci-sandalye",
        "predict": "Beş kişide tek renkli üçgenden kaçınabiliyorsan altıncı kişiyi de aynı biçimde ekleyebilir misin?",
        "do": "Düzenleri sırayla tara. Beşgenin renklerini ters çevirip en az bir kalın üçgen aramayı sürdür.",
        "observe": "Her adımda merkezle iki köşeyi birleştiren tek renkli bir üçgen bulursun.",
        "explain": "0 ile 31 arasındaki her sayı beş bağ için ayrı bir renk seçimini kodlar. Kalın çizgi bulunan üçgenlerden birini gösterir."
      },
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 0",
        "predict": "Hiç kiriş kırmızıya dönmemişken hangi iki üçlü mavidir?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 0 olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Kırmızı üçgen = 0 / Mavi üçgen = 2. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2.",
        "explain": "Çevrede birer nokta atlayarak 0,2,4 ve 1,3,5 üçlülerine ulaşılır. Bu üçlülerin her bağı çevre kenarları dışında kalır.",
        "id": "deney-kirmiziya-cevrilen-kiris-sayisi-0"
      },
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 2",
        "predict": "İkinci kiriş de kırmızı olunca mavi üçgen kalır mı?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 2 olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Kırmızı üçgen = 2 / Mavi üçgen = 0. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 2.",
        "explain": "1–3 bağının değişmesi ikinci mavi üçlüyü de bozar. O sırada kırmızı üçlüler 0,1,2 ve 1,2,3'tür.",
        "id": "deney-kirmiziya-cevrilen-kiris-sayisi-2"
      },
      {
        "title": "Kırmızıya çevrilen kiriş sayısı · 4",
        "predict": "Dört kiriş çevrilince kaç farklı kırmızı üçlü görünür?",
        "do": "“Kırmızıya çevrilen kiriş sayısı” ayarını 4 olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Kırmızı üçgen = 4 / Mavi üçgen = 0. 20 farklı üçlü tarandı. Tek renkli üçgen sayısı 4.",
        "explain": "Sırasıyla 0,1,2; 1,2,3; 2,3,4 ve 3,4,5 üçlüleri oluşur. Farklı ilk köşeleri sayesinde dördü ayrı sayılır.",
        "id": "deney-kirmiziya-cevrilen-kiris-sayisi-4"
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
    "title": "Üç komşunun ikilemi",
    "prompt": "Merkezden B, C ve D’ye altın bağ çizdin. Tek renkli üçgenden kaçabilir misin?",
    "steps": [
      "B, C ve D arasındaki üç bağı ayrı incele.",
      "İçlerinden biri altınsa iki ucunu merkezle birleştir. Altın üçgen oluşur.",
      "Hiçbiri altın değilse üçü de mavidir."
    ],
    "result": "İkinci durumda B, C ve D zaten mavi bir üçgen oluşturur. Merkezden üç mavi bağ çıksaydı renklerin rolünü değiştirirdik."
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
      "question": "Dıştaki beş nokta tek başına neden karşı örnektir?",
      "options": [
        "Beş noktada yalnız dört bağ vardır.",
        "Merkezdeki bütün bağlar aynı renktir.",
        "Her renk üçgen içermeyen beşli bir çevrim kurar."
      ],
      "answer": 2,
      "explanation": "Beşgenin çevresi de köşegenlerin oluşturduğu yıldız da beş adımda kapanır. Kesişmeler yeni köşe sayılmaz."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Altıncı sandalyeyi getirdiğinde hangi üçlü kaçınılmaz olur?",
    "intro": "Bir masada birlikte sahneye çıkmış iki kişiyi altın, hiç çıkmamış olanları mavi çizgiyle bağlıyoruz. Her çifti işaretlediğimizde birbirleriyle ikişer ikişer aynı geçmişi paylaşan üç kişi arıyoruz.",
    "lens": "A’dan çıkan beş çizginin üçü aynı renkte. B ile C arasındaki son çizgi eklenince altın üçgenin mi yoksa mavi üçgenin mi kapandığını izle.",
    "practice": "Altıncı kişiyi bağla",
    "takeaway": "Altı noktanın her ikilisini iki renkten biriyle bağladığında en az bir tek renkli üçgen oluşur. Beş köşeli karşı örnek, altının gereken en küçük sayı olduğunu gösterir."
  },
  "moments": {
    "Mavi": {
      "at": 940,
      "question": "B, C ve D arasındaki hangi çizgi son boşluğu kapattı?",
      "description": "B ile C arasındaki mavi bağ, B ile D ve C ile D arasındaki mavi bağlarla üçgeni tamamladı."
    },
    "Altın": {
      "at": 940,
      "question": "Renk değişince A neden üçgenin içine girdi?",
      "description": "B ile C arasındaki altın bağ, A’dan bu iki noktaya giden altın bağlarla birleşti."
    }
  }
};
