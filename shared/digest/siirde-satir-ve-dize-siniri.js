window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["siirde-satir-ve-dize-siniri"] = {
  "slug": "siirde-satir-ve-dize-siniri",
  "predict": "Sütun daraldığında ilk dizenin nerede bittiğini hangi ipucundan anlarsın?",
  "transfer": {
    "prompt": "Bir şiirin dar baskısında “sessizce” tek başına bir satırda. Bu sözcüğün ayrı bir dize olduğuna nasıl karar verirsin?",
    "answer": "Başka bir baskıda sözcüğün yerini ve varsa dize sonu işaretini ararım. Tek örnekle karar veremiyorsam baskı satırını kaydeder, dize sınırını açık bırakırım."
  },
  "title": "Şiirde Fiziksel Satır ve Dize Sınırı",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir şiir telefonda neden daha uzun görünüyor? Sütunu daraltıp genişlet. Dize sonu imlerini açarak son sözcüklerin değişip değişmediğini gör.",
  "hook": "Bir şiir telefonda neden daha uzun görünüyor? Bir arkadaşın sana iki dizelik bir şiir gönderiyor. Telefonu dik tuttuğunda dört satır görüyorsun. Şiiri yüksek sesle okurken hangi sözcüklerden sonra duracağını nasıl seçersin?",
  "bigIdea": "Satır, metnin sayfada kapladığı yere bağlıdır. Dize sınırını saptamak için farklı aktarımları karşılaştır. Açıkça konmuş bir son işareti, sütunun bittiği yerden daha güçlü bir ipucudur.",
  "story": [
    "Bir şiir geniş kâğıda iki dize halinde yazılıyor. Aynı şiir küçük bir ajandaya aktarılınca ilk dize kâğıdın sağına sığmıyor. Bir yayımcı sayfanın düzenini, bir başkası şiirin dize yapısını inceliyor. İki tür sınırın bağımsız tutulması her ikisinin de işine yarar.",
    "“Göl yavaşça uyandı / Kıyıda kamış sustu” “Göl yavaşça ⏎ uyandı / Kıyıda kamış sustu” Fiziksel satır üçe çıkarken dize sayısı ikide kalabilir. İki bilgi ayrı kaydedilirse sütun genişliği değiştiğinde şiirin dizeleri korunur. Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir."
  ],
  "core": [
    {
      "heading": "Dize",
      "body": "Şiirsel metinde kendine ait sınırı bulunan söz birimi. Buradaki eğik çizgi iki dize arasındaki sınırı gösterir. “Uyandı” ilk dizeyi bitirir. Dize, şiirsel kuruluşun birimidir. Bu örnekte özgün geniş aktarım onun nerede sona erdiğine dair kanıt sağlar."
    },
    {
      "heading": "Satır kırılması",
      "body": "Yazı alanı veya sayfa düzeni gereği metnin yeni satıra geçmesi. ⏎ işareti kâğıttaki satır geçişidir. İlk şiir dizesinin son sözcüğü bir alt satırda görünür. Fiziksel satır üçe çıkarken dize sayısı ikide kalabilir. İki bilgi ayrı kaydedilirse sütun genişliği değiştiğinde şiirin dizeleri korunur."
    },
    {
      "heading": "Sütun genişliği",
      "body": "Bir satırda kullanılabilen yatay yazı alanı. Şiir dosyasındaki işaretlenmiş dize sonu iki görünümde de aynı yerde durur. Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir."
    },
    {
      "heading": "Okuma kararını görünür kıl",
      "body": "İki farklı renkli kalem kullan. Bir renkle kâğıdın daraldığı yerde alta inen sözcüğü, ötekiyle dizenin sonunu işaretle. Sonra kitabı yatay çevir. İlk işaretin yeri değişirse dize sınırı için hangi gerekçenin kaldığını söyle.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni bir örnekte dize</strong>",
        "Bir dize dar ekranda üç görsel satıra sarılıyor. Pencere büyütülünce tek satıra dönüyor. Dize sayısını neye bağlarsın?",
        "Ekrandaki satır sayısı görünüm genişliğiyle değişmektedir.",
        "Şiir dosyasındaki işaretlenmiş dize sonu iki görünümde de aynı yerde durur.",
        "Metnin dize yapısını koru ve arama sonucunda görsel sarılmayı ayrı bir özellik say."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#dize-ayraci\">Dizeyi hangi sözcük bitiriyor?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Dizeyi hangi sözcük bitiriyor?",
        "id": "deney-dize-ayraci",
        "predict": "Üç satır gördüğünde üçüncü bir dize başladığını hangi kanıtla söyleyebilirsin?",
        "do": "Sütunu daraltıp genişlet. Dize sonu imlerini açarak son sözcüklerin değişip değişmediğini gör.",
        "observe": "18 karakterde ilk dize iki satıra sığar. İkinci dize tek satır kalır.",
        "explain": "Örnekte her harf ve boşluk bir hücre tutar. ¶ işaretlerini sütunun dışında gösterdik. Bu imler şiirin bu aktarımındaki dize sınırını korur."
      },
      {
        "title": "Geniş sütun",
        "predict": "Dar bir sütunda alta düşen sözcüğü ayrı dize sanırsan şiirin hangi örüntüsü değişir?",
        "do": "“Geniş sütun” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Buradaki eğik çizgi iki dize arasındaki sınırı gösterir. “Uyandı” ilk dizeyi bitirir.",
        "explain": "Dize, şiirsel kuruluşun birimidir. Bu örnekte özgün geniş aktarım onun nerede sona erdiğine dair kanıt sağlar.",
        "id": "deney-genis-sutun-ilk-okuma"
      },
      {
        "title": "Dar sütun",
        "predict": "“Dar sütun” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Buradaki eğik çizgi iki dize arasındaki sınırı gösterir. “Uyandı” ilk dizeyi bitirir.",
        "do": "“Dar sütun” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "⏎ işareti kâğıttaki satır geçişidir. İlk şiir dizesinin son sözcüğü bir alt satırda görünür.",
        "explain": "Fiziksel satır üçe çıkarken dize sayısı ikide kalabilir. İki bilgi ayrı kaydedilirse sütun genişliği değiştiğinde şiirin dizeleri korunur.",
        "id": "deney-dar-sutun-karsilastirma"
      },
      {
        "title": "Sütun genişliği",
        "predict": "“Uyandı” sözcüğünden önce fiziksel bir satır sonu koyunca söz dizimi de bitmiş olur mu?",
        "do": "Her iki tanıkta “Göl” öznesinin yüklemini bul ve sözcüğün yaprak üzerindeki yerini karşılaştır.",
        "observe": "Geniş tanıkta özne ile yüklem aynı satırdadır. Dar tanıkta “uyandı” alt satıra inse de aynı özneye bağlanır.",
        "explain": "Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir.",
        "id": "deney-sutun-genisligi-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Geniş sütun",
      "body": "Buradaki eğik çizgi iki dize arasındaki sınırı gösterir. “Uyandı” ilk dizeyi bitirir. Dize, şiirsel kuruluşun birimidir. Bu örnekte özgün geniş aktarım onun nerede sona erdiğine dair kanıt sağlar."
    },
    {
      "title": "Dar sütun",
      "body": "⏎ işareti kâğıttaki satır geçişidir. İlk şiir dizesinin son sözcüğü bir alt satırda görünür. Fiziksel satır üçe çıkarken dize sayısı ikide kalabilir. İki bilgi ayrı kaydedilirse sütun genişliği değiştiğinde şiirin dizeleri korunur."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir."
    }
  ],
  "worked": {
    "title": "Dört satırdan iki dizeye",
    "prompt": "“Kıyıda bir iz kaldı” ve “Deniz geri çekildi” dizelerini on karakterlik bir sütuna yerleştir. Kaç satır gerekir?",
    "steps": [
      "Boşlukları da sayınca “Kıyıda bir” on hücre doldurur.",
      "“iz kaldı” ikinci satırda kalır ve ilk dizeyi bitirir.",
      "“Deniz geri” on hücreye sığar. “çekildi” için yeni bir satır açılır."
    ],
    "result": "Dört baskı satırı var. İki dize sonunu “kaldı” ve “çekildi” sözcüklerinde bulursun."
  },
  "misconceptions": [
    {
      "myth": "Ekrandaki her sarılmayı şiirin yeni dizesi olarak kaydetmek.",
      "truth": "Dize, şiirsel kuruluşun birimidir. Bu örnekte özgün geniş aktarım onun nerede sona erdiğine dair kanıt sağlar. Metnin dize yapısını koru ve arama sonucunda görsel sarılmayı ayrı bir özellik say."
    },
    {
      "myth": "Kâğıt genişliği değişince şiirin sözcük sayısının değiştiğini söylemek.",
      "truth": "Fiziksel satır üçe çıkarken dize sayısı ikide kalabilir. İki bilgi ayrı kaydedilirse sütun genişliği değiştiğinde şiirin dizeleri korunur. Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir."
    }
  ],
  "glossary": [
    {
      "term": "Dize",
      "definition": "Şiirsel metinde kendine ait sınırı bulunan söz birimi."
    },
    {
      "term": "Satır kırılması",
      "definition": "Yazı alanı veya sayfa düzeni gereği metnin yeni satıra geçmesi."
    },
    {
      "term": "Sütun genişliği",
      "definition": "Bir satırda kullanılabilen yatay yazı alanı."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Dize",
      "Satır kırılması",
      "Sütun genişliği"
    ],
    "body": [
      "“Şiirde Fiziksel Satır ve Dize Sınırı” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir dize dar ekranda üç görsel satıra sarılıyor. Pencere büyütülünce tek satıra dönüyor. Dize sayısını neye bağlarsın? Şiir dosyasındaki işaretlenmiş dize sonu iki görünümde de aynı yerde durur. Her kısa satır taşma değildir. Burada geniş kopyayla karşılaştırma yapılabiliyor. Tek tanık varsa girinti, noktalama veya başka bölüm düzenleri de incelenir."
    ]
  },
  "quiz": [
    {
      "question": "Dar sütunda son iki sözcük alta geçti. Hangi bilgi tek başına yeni bir dizeye işaret eder?",
      "options": [
        "Satırın kısa kalması",
        "Dosyadaki açık dize sonu imi",
        "Yazının büyümesi"
      ],
      "answer": 1,
      "explanation": "Sütun daralınca otomatik satır geçişi oluşabilir. Dize sonu imi ise bu aktarımda açıkça kaydedilmiştir."
    },
    {
      "question": "Şiirsel metinde kendine ait sınırı bulunan söz birimi. Bu tanım hangi terime ait?",
      "options": [
        "Satır kırılması",
        "Sütun genişliği",
        "Dize"
      ],
      "answer": 2,
      "explanation": "Dize bu örnekte şöyle izlenebilir: Buradaki eğik çizgi iki dize arasındaki sınırı gösterir. “Uyandı” ilk dizeyi bitirir."
    },
    {
      "question": "Bir dize dar ekranda üç görsel satıra sarılıyor. Pencere büyütülünce tek satıra dönüyor. Dize sayısını neye bağlarsın?",
      "options": [
        "Metnin dize yapısını koru ve arama sonucunda görsel sarılmayı ayrı bir özellik say.",
        "Kâğıt genişliği değişince şiirin sözcük sayısının değiştiğini söylemek.",
        "Ekrandaki her sarılmayı şiirin yeni dizesi olarak kaydetmek."
      ],
      "answer": 0,
      "explanation": "Ekrandaki satır sayısı görünüm genişliğiyle değişmektedir. Şiir dosyasındaki işaretlenmiş dize sonu iki görünümde de aynı yerde durur."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Şiir dizesi",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-l.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Şiir dizesi."
    },
    {
      "title": "TEI P5 · Fiziksel satır başlangıcı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-lb.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Fiziksel satır başlangıcı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir şiir telefonda neden daha uzun görünüyor?",
    "intro": "Bir arkadaşın sana iki dizelik bir şiir gönderiyor. Telefonu dik tuttuğunda dört satır görüyorsun. Şiiri yüksek sesle okurken hangi sözcüklerden sonra duracağını nasıl seçersin?",
    "lens": "“Uyandı” sözcüğünü iki sütunda bul. Alt satıra geçince önündeki ve arkasındaki sözcüklerin sırasını karşılaştır.",
    "practice": "Şiirin kâğıda nasıl sığdığını izle",
    "takeaway": "Satır, metnin sayfada kapladığı yere bağlıdır. Dize sınırını saptamak için farklı aktarımları karşılaştır. Açıkça konmuş bir son işareti, sütunun bittiği yerden daha güçlü bir ipucudur."
  },
  "moments": {
    "Yalnız satır sonu": {
      "at": 800,
      "question": "“Uyandı” alta geçtiğinde ilk dizenin son sözcüğü değişti mi?",
      "description": "Alt satırda hâlâ “uyandı” var. Sütun genişliği değişince aynı sözcük farklı bir satıra düştü."
    },
    "Dize sonu imi de var": {
      "at": 900,
      "question": "Dar sütunda görünen iki son imi hangi sözcüklerden sonra geliyor?",
      "description": "“Uyandı” ve “sustu” sözcükleri iki dizeyi kapatıyor. Üç satır oluşsa da yalnız iki dize sonu işaretli."
    }
  }
};
