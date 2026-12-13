window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kisaltmalarin-acilimi"] = {
  "predict": "Kısaltmanın açılımını doğrulamak için komşu satırda hangi ayrıntıyı ararsın?",
  "transfer": {
    "prompt": "Bir kütüphane fişinde “c. 2, s. 14” yazıyor. Aynı dizideki bir başka fişte “cilt 3, sayfa 42” ifadesini buldun. İlk fişteki kısaltmaları açmak için ne kazandın?",
    "answer": "Aynı sıradaki sayıların önünde kullanılan açık sözcükler, “cilt” ve “sayfa” okumasını destekler. Bu kanıt o fiş dizisi için güçlüdür. Başka bir defterdeki “c.” için bağlamı yeniden incelemek gerekir."
  },
  "slug": "kisaltmalarin-acilimi",
  "title": "Yazmada Kısaltma Nasıl Açılır?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kısaltılmış bir metin hem kâğıttan hem emekten tasarruf sağlar. Bir teslim kaydındaki “kr.” işaretini hangi komşu kayıt para birimi olarak okumayı destekler?",
  "hook": "Bir teslim kaydındaki “kr.” işaretini hangi komşu kayıt para birimi olarak okumayı destekler?",
  "bigIdea": "Baş harfler tek başlarına güçlü kanıt sağlamaz. Sütun başlığı ya da aynı kalemin gün sonu toplamı aranabilir. Başlık ve komşu satırdaki tam biçim “kr.” işaretinin kuruş olarak açılmasını destekler.",
  "story": [
    "Kısaltılmış bir metin hem kâğıttan hem emekten tasarruf sağlar. Yüzyıllar sonra işaretin açılımını seçmek için cümlenin görevini, yanındaki sayıyı ve tam biçimin başka yerlerde kullanılışını birlikte incelemek gerekir. Bir yazıcı aynı kısaltmayı farklı defterlerde farklı amaçla kullanabilir.",
    "“Kayıt 7 / Hasan 12 kr.” “Ödenen kuruş / Hasan 12 kr. / Elif 8 kuruş” Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır. İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
  ],
  "core": [
    {
      "heading": "Kısaltma",
      "body": "Yazımda bir sözcüğün belli harf veya işaretlerle kısa gösterimi. Hasan’ın adından sonraki 12 miktarı gösterir. Tek satır, hangi birimin sayıldığını açıklamıyor. Baş harfler tek başlarına güçlü kanıt sağlamaz. Sütun başlığı ya da aynı kalemin gün sonu toplamı aranabilir."
    },
    {
      "heading": "Açılım",
      "body": "Kısaltılmış biçimde temsil edilen tam sözcük veya sözcükler. Başlık ve komşu satırdaki tam biçim “kr.” işaretinin kuruş olarak açılmasını destekler. Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır."
    },
    {
      "heading": "Paralel kullanım",
      "body": "Aynı işaretin karşılaştırılabilecek başka bir bağlamda görülmesi. Vida satırında sözcüğün tam biçimi aynı konumda kullanılır. İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Belirsiz kayıt · ilk okuma",
        "predict": "Bir teslim kaydındaki “kr.” işaretini hangi komşu kayıt para birimi olarak okumayı destekler?",
        "do": "“Belirsiz kayıt” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Hasan’ın adından sonraki 12 miktarı gösterir. Tek satır, hangi birimin sayıldığını açıklamıyor.",
        "explain": "Baş harfler tek başlarına güçlü kanıt sağlamaz. Sütun başlığı ya da aynı kalemin gün sonu toplamı aranabilir."
      },
      {
        "title": "Sütun başlığıyla · karşılaştırma",
        "predict": "“Sütun başlığıyla” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Hasan’ın adından sonraki 12 miktarı gösterir. Tek satır, hangi birimin sayıldığını açıklamıyor.",
        "do": "“Sütun başlığıyla” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Başlık ve komşu satırdaki tam biçim “kr.” işaretinin kuruş olarak açılmasını destekler.",
        "explain": "Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır."
      },
      {
        "title": "Paralel kullanım · sınır",
        "predict": "Kısaltmayı açmana hangi ayrıntı daha çok yardım eder, Hasan’ın adı mı başlık mı?",
        "do": "İkinci belgedeki kişi adlarını kapatarak başlıkla tam yazılmış para birimini yeniden oku.",
        "observe": "Açılım için sütun başlığı ve komşu kayıttaki “kuruş” biçimi, kişinin kimliğinden daha doğrudan dayanak sağlar.",
        "explain": "İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Belirsiz kayıt",
      "body": "Hasan’ın adından sonraki 12 miktarı gösterir. Tek satır, hangi birimin sayıldığını açıklamıyor. Baş harfler tek başlarına güçlü kanıt sağlamaz. Sütun başlığı ya da aynı kalemin gün sonu toplamı aranabilir."
    },
    {
      "title": "Sütun başlığıyla",
      "body": "Başlık ve komşu satırdaki tam biçim “kr.” işaretinin kuruş olarak açılmasını destekler. Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır."
    },
    {
      "title": "Sonucun sınırı",
      "body": "İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte kısaltma",
    "prompt": "“Gelen adet / tahta 6 ad. / vida 8 adet” sütununda ad. kısaltmasına nasıl bir açıklama eklersin?",
    "steps": [
      "Sütunun başlığı sayılan nesne miktarına işaret eder.",
      "Vida satırında sözcüğün tam biçimi aynı konumda kullanılır."
    ],
    "result": "Tahta satırına “adet” açılımını ekle, kısaltmanın özgün biçimini ayrıca göster."
  },
  "misconceptions": [
    {
      "myth": "Satırdaki kişi adını birim adı olarak almak.",
      "truth": "Baş harfler tek başlarına güçlü kanıt sağlamaz. Sütun başlığı ya da aynı kalemin gün sonu toplamı aranabilir. Tahta satırına “adet” açılımını ekle, kısaltmanın özgün biçimini ayrıca göster."
    },
    {
      "myth": "Benzer harfle başlayan her sözcüğü eşit derecede güçlü saymak.",
      "truth": "Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır. İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
    }
  ],
  "glossary": [
    {
      "term": "Kısaltma",
      "definition": "Yazımda bir sözcüğün belli harf veya işaretlerle kısa gösterimi."
    },
    {
      "term": "Açılım",
      "definition": "Kısaltılmış biçimde temsil edilen tam sözcük veya sözcükler."
    },
    {
      "term": "Paralel kullanım",
      "definition": "Aynı işaretin karşılaştırılabilecek başka bir bağlamda görülmesi."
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
      "Kısaltma",
      "Açılım",
      "Paralel kullanım"
    ],
    "body": [
      "“Yazmada Kısaltma Nasıl Açılır?” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: “Gelen adet / tahta 6 ad. / vida 8 adet” sütununda ad. kısaltmasına nasıl bir açıklama eklersin? Vida satırında sözcüğün tam biçimi aynı konumda kullanılır. İşaretin okunması ile adlandırdığı paranın günümüzdeki satın alma gücü farklı sorulardır. Açılımı çözmek ikinci sorunun cevabını vermez."
    ]
  },
  "quiz": [
    {
      "question": "“Belirsiz kayıt” ile “Sütun başlığıyla” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Satırdaki kişi adını birim adı olarak almak",
        "Başlık ve komşu satırdaki tam biçim “kr.” işaretinin kuruş olarak açılmasını destekler.",
        "Benzer harfle başlayan her sözcüğü eşit derecede güçlü saymak"
      ],
      "answer": 1,
      "explanation": "Bu bağlamda kısaltma korunarak açılım ayrıca gösterilebilir. Başka bir defterde aynı harfler için yeniden dayanak aranır."
    },
    {
      "question": "Yazımda bir sözcüğün belli harf veya işaretlerle kısa gösterimi Bu tanım hangi terime ait?",
      "options": [
        "Açılım",
        "Paralel kullanım",
        "Kısaltma"
      ],
      "answer": 2,
      "explanation": "Kısaltma bu örnekte şöyle izlenebilir: Hasan’ın adından sonraki 12 miktarı gösterir. Tek satır, hangi birimin sayıldığını açıklamıyor."
    },
    {
      "question": "“Gelen adet / tahta 6 ad. / vida 8 adet” sütununda ad. kısaltmasına nasıl bir açıklama eklersin?",
      "options": [
        "Tahta satırına “adet” açılımını ekle, kısaltmanın özgün biçimini ayrıca göster.",
        "Benzer harfle başlayan her sözcüğü eşit derecede güçlü saymak.",
        "Satırdaki kişi adını birim adı olarak almak."
      ],
      "answer": 0,
      "explanation": "Sütunun başlığı sayılan nesne miktarına işaret eder. Vida satırında sözcüğün tam biçimi aynı konumda kullanılır."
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
      "title": "TEI P5 · Kısaltılmış biçim",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltılmış biçim."
    },
    {
      "title": "TEI P5 · Kısaltmanın açılımı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-expan.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltmanın açılımı."
    }
  ],
  "revision": "Aralık 2026"
};
