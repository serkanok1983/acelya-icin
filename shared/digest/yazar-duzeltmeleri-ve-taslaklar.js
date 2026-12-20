window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yazar-duzeltmeleri-ve-taslaklar"] = {
  "predict": "Sağdaki yaprak tek başına elinde kalsaydı ilk fiili hangi işaretten bulabilirdin?",
  "transfer": {
    "prompt": "Bir şarkının yayımlanmış sözünde “yine”, el yazısında üstü çizili “artık” var. Bunların birbirinin yerini aldığını nasıl araştırırsın?",
    "answer": "Aynı dizeyi ve çevresindeki sözcükleri karşılaştırırım. Taslakta ekleme oku, yeni sözcük veya tarihli bir ara kopya ararım. Son baskı tek başına değişikliğin sırasını göstermeyebilir."
  },
  "slug": "yazar-duzeltmeleri-ve-taslaklar",
  "title": "Yazarın Taslağında Düzeltme Katmanları",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki farklı fiilin cümlenin sesine etkisini dinler gibi okuyup taslağı temiz kopyasıyla karşılaştırıyor.",
  "hook": "Bir çizgi bekleyişi nasıl tereddüde dönüştürür? Kapının önündeki kişi “bekledim” diye yazmış. Sözcüğün üstünde bir çizgi, biraz yukarıda yeni bir fiil duruyor. İlk cümleyi geri getirsen sahnenin ritmi değişir mi?",
  "bigIdea": "Taslağı okurken üstü çizili sözcüğü ve onun yerine eklenen sözcüğü konumlarıyla birlikte kaydet. İki cümlenin anlamını karşılaştırabilirsin. Yazarın bunu hangi niyetle yaptığını anlamak için ayrı bir dayanak ara.",
  "story": [
    "Bir yazarın temize çekilmemiş taslağında aynı cümle iki eylem taşır. Basılı cümle bunlardan birini seçer. Silinmiş söz yeniden okunduğunda metnin daha önceki bir kararı görünür olur. Yazım sırasını kâğıttaki izlerden, niyeti ise ancak ek kanıtlardan araştırabilirsin.",
    "“Kapının önünde bekledim.” “Kapının önünde duraksadım. / “bekledim” çizili, “duraksadım” satır üstünde.” Çizilmiş fiille ek fiilin konumu iki yazı katmanı önerir. İki fiili art arda olmuş iki olay gibi birleştirmek taslağı değiştirir. Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez."
  ],
  "core": [
    {
      "heading": "Üst üste binen izler",
      "body": "Bir çizgi harflerin üzerinden geçiyorsa o harflerin çizgiden önce orada olduğunu anlarsın. Üstteki yeni sözcükle alttaki silinti arasında bir ekleme işareti de bulunabilir. Bu yerel sıra, bütün taslağın aynı gün yazıldığını söylemeye yetmez."
    },
    {
      "heading": "Silinti",
      "body": "Kaynakta yazar veya başka bir el tarafından iptal edilen yazı parçası. “Bekledim” bir süre boyunca aynı yerde kalmayı öne çıkarır. Alttaki fiil seçili kaldığında anlatıcının kapıya dokunduğu veya kapıyı açtığı söylenemez."
    },
    {
      "heading": "Taslakta ek",
      "body": "Satır arasına, kenara veya başka bir konuma sonradan yazılmış parça. Yeni fiil gecikmeden çok kısa bir tereddüt okumasına yol açar. Çizilmiş fiille ek fiilin konumu iki yazı katmanı önerir. İki fiili art arda olmuş iki olay gibi birleştirmek taslağı değiştirir."
    },
    {
      "heading": "Yazım katmanı",
      "body": "Bir belgedeki oluşum veya düzeltme evrelerinden biri. Üstteki fiil alttakiyle birlikte art arda okunacak yeni bir eylem değildir. Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez."
    }
  ],
  "lab": {
    "intro": "Kapının önünde geçen sahneyi iki kez oku. İkinci okuyuşta zihninde beliren ayrıntının hangisi fiilden geliyor, hangisi senin yorumun?",
    "experiments": [
      {
        "title": "İlk cümlenin süresi",
        "predict": "“Bekledim” sözü kaç dakika geçtiğini de söyler mi?",
        "do": "İlk katmandaki fiili seslendir. Süre bildiren bir sayı ara.",
        "observe": "“Bekledim” bir süre boyunca aynı yerde kalmayı öne çıkarır.",
        "explain": "Alttaki fiil seçili kaldığında anlatıcının kapıya dokunduğu veya kapıyı açtığı söylenemez.",
        "id": "deney-ilk-katman-ilk-okuma"
      },
      {
        "title": "Yeni fiilin vurgusu",
        "predict": "“Duraksadım” sana uzun bir bekleyiş mi, kısa bir kararsızlık mı düşündürüyor?",
        "do": "Düzeltilmiş katmanı aç. Yer ve kişiyi koruyup yalnızca fiili değiştirerek oku.",
        "observe": "Yeni fiil gecikmeden çok kısa bir tereddüt okumasına yol açar.",
        "explain": "Çizilmiş fiille ek fiilin konumu iki yazı katmanı önerir. İki fiili art arda olmuş iki olay gibi birleştirmek taslağı değiştirir.",
        "id": "deney-duzeltilmis-katman-karsilastirma"
      },
      {
        "title": "Temiz kopyanın sınırı",
        "predict": "Son fiil tek başına silinen sözcüğün ne olduğunu bildirebilir mi?",
        "do": "Düzeltilmiş fiili tek başına oku, ardından çizili fiili yanına yazıp iki sürümün taşıdığı zamanı karşılaştır.",
        "observe": "Son cümle duraksamayı korur. İlk fiilin bekleme süresine yaptığı vurguyu ancak düzeltme izini kaydeden aktarım gösterir.",
        "explain": "Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez.",
        "id": "deney-yazim-katmani-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "İlk katman",
      "body": "“Bekledim” bir süre boyunca aynı yerde kalmayı öne çıkarır. Alttaki fiil seçili kaldığında anlatıcının kapıya dokunduğu veya kapıyı açtığı söylenemez."
    },
    {
      "title": "Düzeltilmiş katman",
      "body": "Yeni fiil gecikmeden çok kısa bir tereddüt okumasına yol açar. Çizilmiş fiille ek fiilin konumu iki yazı katmanı önerir. İki fiili art arda olmuş iki olay gibi birleştirmek taslağı değiştirir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez."
    }
  ],
  "worked": {
    "title": "Cümleden çekilen ses",
    "prompt": "Taslakta “Birden bağırdı” sözündeki “bağırdı” çizilmiş, yerine “fısıldadı” yazılmış. Sahneyi nasıl anlatırsın?",
    "steps": [
      "Ortak sözcük “Birden”. İki biçimde de sesin ansızın geldiği izlenimi var.",
      "“Bağırdı” yüksek sesi, “fısıldadı” çok düşük sesi çağrıştırıyor."
    ],
    "result": "Ses düzeyi değişiyor, ani başlangıç korunuyor. Kişinin neden sesini kıstığını veya yazarın niyetini bu düzeltmeden bilemiyoruz."
  },
  "misconceptions": [
    {
      "myth": "İki fiili ayrı olaylar olarak peş peşe yazmak.",
      "truth": "Alttaki fiil seçili kaldığında anlatıcının kapıya dokunduğu veya kapıyı açtığı söylenemez. Son metni “örttü” ile aktar, “kapadı”yı silinen okuma olarak kaydet."
    },
    {
      "myth": "Düzeltmenin tarihini fiilin anlamından çıkarmak.",
      "truth": "Çizilmiş fiille ek fiilin konumu iki yazı katmanı önerir. İki fiili art arda olmuş iki olay gibi birleştirmek taslağı değiştirir. Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez."
    }
  ],
  "glossary": [
    {
      "term": "Silinti",
      "definition": "Kaynakta yazar veya başka bir el tarafından iptal edilen yazı parçası."
    },
    {
      "term": "Ek",
      "definition": "Satır arasına, kenara veya başka bir konuma sonradan yazılmış parça."
    },
    {
      "term": "Yazım katmanı",
      "definition": "Bir belgedeki oluşum veya düzeltme evrelerinden biri."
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
      "Silinti",
      "Ek",
      "Yazım katmanı"
    ],
    "body": [
      "“Yazarın Taslağında Düzeltme Katmanları” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: “Pencereyi kapadı” taslağında kapadı çizilmiş, üstüne “örttü” eklenmiş. Son biçimi ve önceki okumayı nasıl verirsin? Üstteki fiil alttakiyle birlikte art arda okunacak yeni bir eylem değildir. Tereddüt sözcüğün taşıdığı bir okumadır. Yazarın bu değişikliği hangi kaygıyla yaptığı, taslağın yüzeyinden tek başına bilinemez."
    ]
  },
  "quiz": [
    {
      "question": "Bir kopyada yalnız “duraksadım” görülüyor. Hangi çıkarım için başka tanık gerekir?",
      "answer": 1,
      "options": [
        "Fiilin birinci kişi olduğu",
        "Önce “bekledim” yazıldığı",
        "Bu kopyadaki son fiilin biçimi"
      ],
      "explanation": "Silinen fiili belirlemek için düzeltme izi taşıyan bir yaprak ya da ilgili bir kayıt aranır."
    },
    {
      "question": "Hangi aktarım gözlem ile yorumu ayırıyor?",
      "answer": 2,
      "options": [
        "Yazar kesinlikle korkmuş.",
        "Anlatıcı tam beş dakika beklemiş.",
        "“Bekledim” çizilmiş. Yeni fiil bana tereddüt düşündürüyor."
      ],
      "explanation": "İlk cümle sayfadaki izi, ikinci cümle okurun çıkardığı anlamı bildiriyor."
    },
    {
      "question": "“Pencereyi kapadı” taslağında kapadı çizilmiş, üstüne “örttü” eklenmiş. Son biçimi ve önceki okumayı nasıl verirsin?",
      "options": [
        "Son metni “örttü” ile aktar, “kapadı”yı silinen okuma olarak kaydet.",
        "Düzeltmenin tarihini fiilin anlamından çıkarmak.",
        "İki fiili ayrı olaylar olarak peş peşe yazmak."
      ],
      "answer": 0,
      "explanation": "İki fiil pencereye ilişkin aynı cümle yerini doldurur. Üstteki fiil alttakiyle birlikte art arda okunacak yeni bir eylem değildir."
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
      "title": "TEI P5 · Değiştirme işlemi",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-subst.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Değiştirme işlemi."
    },
    {
      "title": "TEI P5 · Silinmiş yazı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-del.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Silinmiş yazı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir çizgi bekleyişi nasıl tereddüde dönüştürür?",
    "intro": "Kapının önündeki kişi “bekledim” diye yazmış. Sözcüğün üstünde bir çizgi, biraz yukarıda yeni bir fiil duruyor. İlk cümleyi geri getirsen sahnenin ritmi değişir mi?",
    "lens": "Önce son cümleyi oku. Sonra sağdaki yaprakta eski fiili tek başına bulmaya çalış. Onu hangi izden tanıdın?",
    "takeaway": "Temize çekilmiş cümle bir son biçim sunar. Düzeltme taşıyan yaprak ise başka hangi sözcüğün denenip geri çekildiğini görmene yardım eder.",
    "practice": "İki fiili ayrı ayrı seslendir"
  },
  "moments": {
    "Düzeltme yaprağı": {
      "at": 900,
      "question": "Eski fiili geri okumayı ne sağladı?",
      "description": "Yeni fiilin altında çizgiyle örtülen harflere bak."
    },
    "Temize çekilmiş nüsha": {
      "at": 900,
      "question": "İlk sözcüğü bu yapraktan çıkarabilir misin?",
      "description": "Temiz kopyada hangi fiilin tek başına kaldığına bak."
    }
  }
};
