window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hacimde-yankilanma-suresi"] = {
  "slug": "hacimde-yankilanma-suresi",
  "predict": "Duvarlardan dönen izler hangi salonda daha geç söner, sürelerin oranı ne olur?",
  "transfer": {
    "prompt": "Bir prova salonu, bütün boyutları iki katına çıkarılarak yeniden yapılacak. Aynı yüzey malzemeleri kullanılırsa yankılanma süresi de aynı kalır mı?",
    "answer": "Hacim sekiz katına, kaplanan yüzey alanı dört katına çıkar. Her yüzeyin soğurma katsayısı korunursa toplam eşdeğer soğurma alanı da dört katına çıkar. Sabine modelinde yankılanma süresi böylece iki katına ulaşır."
  },
  "title": "Bir Odanın Yankılanma Süresi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı miktarda soğurucu yüzey eklemek küçük ve büyük salonda aynı yankılanma süresini sağlar mı? Sabine yaklaşımında yankılanma süresi hacimle doğru, toplam eşdeğer soğurma alanıyla ters orantılıdır.",
  "hook": "Aynı alkışı biri küçük, diğeri iki kat büyük iki salonda duyduğunu düşün. Duvarlar ve tavan aynı toplam soğurmayı sağlıyorsa ses hangi salonda daha uzun süre duyulur?",
  "bigIdea": "<strong>Yankılanma süresi</strong>, ses kaynağı sustuktan sonra ses düzeyinin 60 desibel azalması için geçen süredir. Sabine yaklaşımında hacmi ikiye katlarsan süre de iki katına çıkar. Aynı salonun eşdeğer soğurma alanını iki katına çıkarırsan süre yarıya iner.",
  "story": [
    "Bir salonun hacmi 150 m³, diğerininki 300 m³. Başlangıçta ikisinin toplam eşdeğer soğurma alanı 30 m². Aynı frekans bandında iki salona da aynı miktarda ek eşdeğer soğurma kazandır ve sönme sürelerini karşılaştır. Hiç ek soğurucu yokken hangi salonda ses daha uzun sürer?",
    "Aynı salonda konuşma ile bas notalarının farklı sönmesini araştırmak için soğurma bilgisini hangi frekans bantlarında ayrı tutarsın? Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir. Aynı ek soğurma en yüksekken iki sürenin oranı değişir mi?"
  ],
  "core": [
    {
      "heading": "Yankılanma süresi",
      "body": "Kaynak kesilince ses düzeyinin altmış desibel düşmesi için geçen süre. Sabine yaklaşımında yankılanma süresi hacimle doğru, toplam eşdeğer soğurma alanıyla ters orantılıdır. Hacim büyürken soğurma aynı kalırsa sönme uzar.",
      "formula": "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir."
    },
    {
      "heading": "Soğurmayı ikiye katlamak",
      "body": "Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner. Ek 30 m² ile toplam soğurma 60 m² olur. Küçük salonda 0,161 × 150 / 60 = 0,4025 s, büyük salonda 0,805 s bulunur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir. Sönümün ve soğurmanın ayrı incelendiği ses frekansı aralığı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Bir Odanın Yankılanma Süresi grafiğine dön</a>. Yatay eksen ek eşdeğer soğurma alanı (m²), düşey eksen s. Kesikli çizgi 300 m³ salon durumunu gösterir.",
    "experiments": [
      {
        "title": "Başlangıçtaki iki salon",
        "predict": "Hiç ek soğurucu yokken hangi salonda ses daha uzun sürer?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 0 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 0 m² değerinde 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur.",
        "explain": "İki salon aynı eşdeğer soğurmaya sahip olduğunda büyük hacim, Sabine hesabında daha uzun sönme verir."
      },
      {
        "title": "Soğurmayı ikiye katlamak",
        "predict": "Toplam soğurma iki katına çıktığında sönme süresi nasıl değişir?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 30 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 30 m² değerinde 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur.",
        "explain": "Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner."
      },
      {
        "title": "Hacim oranının izi",
        "predict": "Aynı ek soğurma en yüksekken iki sürenin oranı değişir mi?",
        "do": "“Ek eşdeğer soğurma alanı” sürgüsünde 60 m² değerini seç. 150 m³ salon ile 300 m³ salon satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ek eşdeğer soğurma alanı 60 m² değerinde 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur.",
        "explain": "Ek soğurma iki oda için aynı olduğundan sürelerin oranını yalnız hacim oranı belirler."
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıçtaki iki salon",
      "body": "İki salon aynı eşdeğer soğurmaya sahip olduğunda büyük hacim, Sabine hesabında daha uzun sönme verir. 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur."
    },
    {
      "title": "Soğurmayı ikiye katlamak",
      "body": "Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner. 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur."
    },
    {
      "title": "Hacim oranının izi",
      "body": "Ek soğurma iki oda için aynı olduğundan sürelerin oranını yalnız hacim oranı belirler. 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur."
    }
  ],
  "worked": {
    "title": "Soğurmayı ikiye katlamak",
    "prompt": "Bir salonun hacmi 150 m³, diğerininki 300 m³. Başlangıçta ikisinin toplam eşdeğer soğurma alanı 30 m². Aynı frekans bandında iki salona da aynı miktarda ek eşdeğer soğurma kazandır ve sönme sürelerini karşılaştır. Ek eşdeğer soğurma alanı 30 m² için 150 m³ salon ve 300 m³ salon değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Ek eşdeğer soğurma alanı 30 m² için iki durumu aynı birimle yaz. T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir.",
      "Ek 30 m² ile toplam soğurma 60 m² olur. Küçük salonda 0,161 × 150 / 60 = 0,4025 s, büyük salonda 0,805 s bulunur.",
      "Çizelgenin 30 m² satırında hesabı denetle. 150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur."
    ],
    "result": "150 m³ salon için 0,403 s, 300 m³ salon için 0,805 s okunur. Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner."
  },
  "misconceptions": [
    {
      "myth": "Yankılanma tek bir gecikmiş sestir.",
      "truth": "Bu süre çok sayıdaki yansımanın birleşik enerjisinin sönümünü tanımlar."
    },
    {
      "myth": "Bir metrekare kaplama bir metrekare soğurmadır.",
      "truth": "Eşdeğer alan geometrik alanın frekansa bağlı soğurma katsayısıyla çarpımıdır."
    }
  ],
  "glossary": [
    {
      "term": "Yankılanma süresi",
      "definition": "Kaynak kesilince ses düzeyinin altmış desibel düşmesi için geçen süre."
    },
    {
      "term": "Eşdeğer soğurma alanı",
      "definition": "Yüzey alanlarıyla soğurma katsayılarının çarpımları toplamı."
    },
    {
      "term": "Hacim",
      "definition": "Salon içindeki havanın kapladığı üç boyutlu bölge."
    },
    {
      "term": "Dağınık alan",
      "definition": "Ses enerjisinin yönler ve konumlar arasında yaklaşık dengeli dağıldığı kabul."
    },
    {
      "term": "Frekans bandı",
      "definition": "Sönümün ve soğurmanın ayrı incelendiği ses frekansı aralığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı salonda konuşma ile bas notalarının farklı sönmesini araştırmak için soğurma bilgisini hangi frekans bantlarında ayrı tutarsın? Bu yaklaşık bağıntı dağınık ses alanı ve görece düşük ortalama soğurma varsayar. Eşdeğer soğurma alanı, kaplanan geometrik yüzey alanından farklı olabilir."
    ],
    "topics": [
      "Yankılanma süresi",
      "Hacim",
      "Frekans bandı"
    ]
  },
  "quiz": [
    {
      "question": "Soğurma sabitken hacim iki katına çıkarsa Sabine süresi nasıl değişir?",
      "options": [
        "İki katına çıkar",
        "Yarıya iner",
        "Sıfırlanır"
      ],
      "answer": 0,
      "explanation": "Sabine yaklaşımında yankılanma süresi hacimle doğru, toplam eşdeğer soğurma alanıyla ters orantılıdır. Hacim büyürken soğurma aynı kalırsa sönme uzar. Başlangıç soğurmasına aynı miktar eklenince payda ikiye katlanır. Her salonun süresi kendi başlangıcının yarısına iner."
    },
    {
      "question": "Bir Odanın Yankılanma Süresi örneğinde Ek eşdeğer soğurma alanı 0 m² iken “300 m³ salon” için hangi değer elde edilir?",
      "options": [
        "1,61 s",
        "2,61 s",
        "4,025 s"
      ],
      "answer": 0,
      "explanation": "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir. 150 m³ salon için 0,805 s, 300 m³ salon için 1,61 s okunur."
    },
    {
      "question": "Bir Odanın Yankılanma Süresi örneğinde Ek eşdeğer soğurma alanı 60 m² iken “150 m³ salon” için hangi değer elde edilir?",
      "options": [
        "0,268 s",
        "1,268 s",
        "2,268 s"
      ],
      "answer": 0,
      "explanation": "T₆₀ ≈ 0,161 × V / (30 + ek soğurma). V metreküp, toplam eşdeğer soğurma metrekare girilince sonuç saniyedir. 150 m³ salon için 0,268 s, 300 m³ salon için 0,537 s okunur."
    }
  ],
  "next": [
    {
      "href": "duran-dalgalar.html",
      "title": "Duran Dalgalar",
      "why": "Duran Dalgalar dersindeki örneği bu çalışmada kullandığın yankılanma süresi kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın yankılanma süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · Oda akustiği",
      "url": "https://ocw.mit.edu/courses/21m-380-music-and-technology-recording-techniques-and-audio-production-fall-2016/resources/mit21m_380f16_ses18_note/",
      "note": "Hacim, soğurma ve sesin sönümü arasındaki bağı oda akustiği açısından açıklar."
    },
    {
      "title": "Duke Üniversitesi · Oda akustiğinde sönüm",
      "url": "https://webhome.phy.duke.edu/~dtl/136126/36hi_eqn.html",
      "note": "Sabine modelinde oda hacmini yüzeylerin toplam eşdeğer soğurmasıyla ilişkilendirir."
    }
  ],
  "revision": "Aralık 2026"
};
