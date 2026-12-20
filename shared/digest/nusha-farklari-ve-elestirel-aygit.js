window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["nusha-farklari-ve-elestirel-aygit"] = {
  "predict": "İki nüshayı yan yana koyduğunda duyu bildiren fiiller farklı mı olacak? Zamirin kime ait olduğunu çözebilecek misin?",
  "transfer": {
    "prompt": "Bir şiirin iki baskısında aynı satır “gece” ve “gölge” ile bitiyor. İlk kelimeyi seçersen diğerini nasıl korursun?",
    "answer": "İki baskıya ayırt edici işaretler veririm. İlgili dizeyi belirtip “gece A / gölge B” notunu eklerim. Seçme gerekçemi ayrıca açıklarım."
  },
  "slug": "nusha-farklari-ve-elestirel-aygit",
  "title": "Nüsha Farkları ve Eleştirel Aygıt",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Üç kopyadaki farklı fiilleri nüsha işaretleriyle eşleyip kısa bir okuma notu oluşturuyor.",
  "hook": "“Gördüm” yerine “duydum” yazınca ne değişir? Bir öykünün iki kopyası aynı çeşmeden ve aynı akşamdan söz ediyor. Son sözcüğe gelince anlatıcının o kişiyi nasıl fark ettiği değişiyor. İki okumayı da okura nasıl ulaştırırsın?",
  "bigIdea": "Bir metnin nüshalarını aynı sözcük konumunda karşılaştırırız. Eleştirel aygıt, seçilen metnin yanında hangi nüshanın hangi farklı okumayı taşıdığını kısa bir notla gösterir.",
  "story": [
    "Kasabanın çeşmesi hakkında iki kısa anlatıyı yayıma hazırlıyorsun. Cümlenin çatısı iki nüshada da aynı kalıyor. Yüklemin değiştiği yerde anlatıcıyla olay arasındaki mesafe değişiyor. Okura hem seçtiğin metni hem öbür nüshada gördüğün sözcüğü ulaştırman gerekiyor.",
    "“Akşam çeşmenin başında onu gördüm.” “Akşam çeşmenin başında onu duydum.” Eleştirel aygıtta aynı yere ait iki okuma nüsha adlarıyla verilir. Böylece okur editörün seçimini denetleyebilir. İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir."
  ],
  "core": [
    {
      "heading": "Not nasıl okunur?",
      "body": "Bu derste K, Kıyı’yı, T, Tepe’yi gösteriyor. “gördüm K / duydum T” diye yazarsan sözcükleri nüshalarına bağlarsın. Daha uzun bir metinde notun başına satır numarasını da eklersin. Bu anahtarı açıklamak, notu ilk kez gören okurun kontrol edebilmesini sağlar."
    },
    {
      "heading": "Nüsha",
      "body": "Bir eserin belirli bir el yazması veya basılı örneği. “Gördüm” anlatıcının kendisini tanık olarak sunduğunu gösterir. Birinci kişi eki iki nüshada da vardır. Kararı belirleyen, görme eyleminin yerini hangi eylemin aldığıdır."
    },
    {
      "heading": "Varyant",
      "body": "Aynı metin yerinde tanıklar arasında görülen farklı okuma. “Duydum” sesle karşılaşmayı anlatır. Konuşanın yüzünün görüldüğü çıkarılamaz. Eleştirel aygıtta aynı yere ait iki okuma nüsha adlarıyla verilir. Böylece okur editörün seçimini denetleyebilir."
    },
    {
      "heading": "Eleştirel aygıt",
      "body": "Metne seçilen okumayı ve belgelenmiş alternatiflerini ilişkilendiren kayıt. Ana metinde ilk nüshanın fiilini seçtiğini belirt. İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir."
    }
  ],
  "lab": {
    "intro": "Çeşme başındaki iki cümlede önce ortak sözcükleri bul. Ardından son fiili, ait olduğu nüshanın adıyla birlikte kopyala.",
    "experiments": [
      {
        "title": "Gören anlatıcı",
        "predict": "Kıyı nüshasında anlatıcı karşısındaki kişiyi nasıl fark ettiğini söylüyor?",
        "do": "Kıyı nüshasının son fiilini ve önündeki zamiri birlikte oku.",
        "observe": "“Gördüm” anlatıcının kendisini tanık olarak sunduğunu gösterir.",
        "explain": "Birinci kişi eki iki nüshada da vardır. Kararı belirleyen, görme eyleminin yerini hangi eylemin aldığıdır.",
        "id": "deney-kiyi-nushasi-ilk-okuma"
      },
      {
        "title": "Duyan anlatıcı",
        "predict": "Tepe nüshasında kişinin yüzünün görüldüğünü söyleyebilir misin?",
        "do": "Tepe nüshasını aç. İki son fiili nüshaların adlarıyla birlikte ayrı satırlara yaz.",
        "observe": "“Duydum” sesle karşılaşmayı anlatır. Konuşanın yüzünün görüldüğü çıkarılamaz.",
        "explain": "Eleştirel aygıtta aynı yere ait iki okuma nüsha adlarıyla verilir. Böylece okur editörün seçimini denetleyebilir.",
        "id": "deney-tepe-nushasi-karsilastirma"
      },
      {
        "title": "Kimin izi?",
        "predict": "Fiilin değişmesi “onu” sözcüğünün kime gönderdiğini de belirliyor mu?",
        "do": "İki cümlede duyunun değiştiği sözcüğü ve değişmeden kalan zamiri ayrı göster.",
        "observe": "Tanıklar algının türünü ayırır. İki cümle de algılanan kişinin adını açık bırakır.",
        "explain": "İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir.",
        "id": "deney-elestirel-aygit-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Kıyı nüshası",
      "body": "“Gördüm” anlatıcının kendisini tanık olarak sunduğunu gösterir. Birinci kişi eki iki nüshada da vardır. Kararı belirleyen, görme eyleminin yerini hangi eylemin aldığıdır."
    },
    {
      "title": "Tepe nüshası",
      "body": "“Duydum” sesle karşılaşmayı anlatır. Konuşanın yüzünün görüldüğü çıkarılamaz. Eleştirel aygıtta aynı yere ait iki okuma nüsha adlarıyla verilir. Böylece okur editörün seçimini denetleyebilir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir."
    }
  ],
  "worked": {
    "title": "Bir dere kenarında",
    "prompt": "A ve B nüshalarında “dereyi geçtim”, C’de “dereyi gördüm” yazıyor. Ana metin için ilk okumayı seçtin. Notun nasıl olur?",
    "steps": [
      "Üçünde de geçen “dereyi” sözcüğünü ortak zemin olarak belirle.",
      "Aynı yerdeki iki fiili tanıklarıyla birlikte kaydet. “geçtim A B / gördüm C”."
    ],
    "result": "Not, geçiş eyleminin hangi nüshalarda okunduğunu gösteriyor. A ve B birbirinden kopyalanmış olabilir. İki örnek ilk biçimi tek başına kanıtlamaz."
  },
  "misconceptions": [
    {
      "myth": "İki okumayı sessizce birleştirip tek cümle vermek.",
      "truth": "Birinci kişi eki iki nüshada da vardır. Kararı belirleyen, görme eyleminin yerini hangi eylemin aldığıdır. Alt kayıtta “andım” ile onu taşıyan ikinci nüshayı birlikte göster."
    },
    {
      "myth": "Nüshaları ayırmadan yalnız sözcük sayısını yazmak.",
      "truth": "Eleştirel aygıtta aynı yere ait iki okuma nüsha adlarıyla verilir. Böylece okur editörün seçimini denetleyebilir. İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir."
    }
  ],
  "glossary": [
    {
      "term": "Nüsha",
      "definition": "Bir eserin belirli bir el yazması veya basılı örneği."
    },
    {
      "term": "Varyant",
      "definition": "Aynı metin yerinde tanıklar arasında görülen farklı okuma."
    },
    {
      "term": "Eleştirel aygıt",
      "definition": "Metne seçilen okumayı ve belgelenmiş alternatiflerini ilişkilendiren kayıt."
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
      "Nüsha",
      "Varyant",
      "Eleştirel aygıt"
    ],
    "body": [
      "“Nüsha Farkları ve Eleştirel Aygıt” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir mektup kopyasında “seni aradım”, ötekinde “seni andım” yazıyor. “Aradım”ı ana metne aldığında başka neyi bastırmalısın? Ana metinde ilk nüshanın fiilini seçtiğini belirt. İki tanık arasındaki fark, hangi sözcüğü yazarın yazdığını tek başına belirlemez. Bağımsız bir kopya veya yazarın taslağı seçime başka bir dayanak verebilir."
    ]
  },
  "quiz": [
    {
      "question": "“geldim A / gittim B” notunda hangi nüsha ayrılmayı anlatıyor?",
      "answer": 1,
      "options": [
        "A nüshası",
        "B nüshası",
        "İkisi de"
      ],
      "explanation": "Her işaret önündeki sözcüğün tanığını bildirir. Burada B, gittim okumasının kaynağıdır."
    },
    {
      "question": "İki kopyada da aynı yerde “geldim” yazıyor. Bu sözcük için ne söylersin?",
      "answer": 2,
      "options": [
        "İki nüsha bütünüyle aynıdır",
        "Bu kelime birinde kayıptır",
        "Bu iki tanık arasında fark yok"
      ],
      "explanation": "Tek konumda uyuşma bütün metnin aynı olduğunu göstermez. Başka satırlarda farklılık olabilir."
    },
    {
      "question": "Bir mektup kopyasında “seni aradım”, ötekinde “seni andım” yazıyor. “Aradım”ı ana metne aldığında başka neyi bastırmalısın?",
      "options": [
        "Alt kayıtta “andım” ile onu taşıyan ikinci nüshayı birlikte göster.",
        "Nüshaları ayırmadan yalnız sözcük sayısını yazmak.",
        "İki okumayı sessizce birleştirip tek cümle vermek."
      ],
      "answer": 0,
      "explanation": "İşaretlenecek yer ortak “seni” sözcüğünden sonraki fiildir. Ana metinde ilk nüshanın fiilini seçtiğini belirt."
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
      "title": "TEI P5 · Eleştirel aygıt ve metin tanıkları",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/TC.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Eleştirel aygıt ve metin tanıkları."
    },
    {
      "title": "TEI P5 · Varyant okumanın kaydı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-rdg.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Varyant okumanın kaydı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "“Gördüm” yerine “duydum” yazınca ne değişir?",
    "intro": "Bir öykünün iki kopyası aynı çeşmeden ve aynı akşamdan söz ediyor. Son sözcüğe gelince anlatıcının o kişiyi nasıl fark ettiği değişiyor. İki okumayı da okura nasıl ulaştırırsın?",
    "lens": "Kıyı ve Tepe nüshalarında son fiili karşılaştır. Sözcükler aynıysa bu noktada okura bildireceğin bir fark kaldı mı?",
    "takeaway": "Ana metinde bir okuma seçebilir, ötekini kaynağıyla birlikte not edebilirsin. Böylece okur seçimini denetleyebilir.",
    "practice": "İki fiilin tanığını bul"
  },
  "moments": {
    "duydum": {
      "at": 880,
      "question": "Hangi okuma hangi nüshaya ait?",
      "description": "İki ayrı fiilin önündeki ortak zamiri de oku."
    },
    "gördüm": {
      "at": 880,
      "question": "İki fiil arasında bildirilecek bir fark var mı?",
      "description": "Tepe’deki son sözcüğü Kıyı’dakiyle eşleştir."
    }
  }
};
