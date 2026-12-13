window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["rasyonalist-felsefe"] = {
  "slug": "rasyonalist-felsefe",
  "title": "Rasyonalistler: Descartes, Spinoza ve Leibniz",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Şüpheye dayanıklı bir başlangıç, tek töz ve yeter neden nasıl savunulur? Üç rasyonalistin aynı kesinlik beklentisini nasıl ayırdığını incele.",
  "hook": "“Kitap masada” ve “İki artı iki dört eder” cümlelerinin ikisi de başlangıçta doğru. Kitabı kaldırınca hangisi yanlış olabilir? Bir önermeyi çelişkiye düşmeden reddedip edemeyeceğini düşün.",
  "predict": "Son karede kitabın hâlâ masada olduğunu söylemek doğru olacak mı?",
  "transfer": {
    "prompt": "Bir satranç oyununda beyazın üç geçerli hamlesi var. Oyuncu kalesini ilerletiyor. Leibniz’in yeter neden ilkesine göre “Kurallar buna izin veriyor” açıklaması neden eksik kalır?",
    "answer": "Kurallar üç hamlenin de mümkün olduğunu açıklar. Oysa burada sorulan, oyuncunun bu hamleyi diğer ikisine neden tercih ettiğidir. Oyuncunun birkaç hamle sonra mat tehdidi kurmayı amaçladığını göstermek bu seçimi açıklamaya yardımcı olabilir."
  },
  "bigIdea": "Rasyonalizm tek bir sistem değildir. Descartes bilginin başlangıcını, Spinoza tözün birliğini, Leibniz ise olguların yeter nedenini farklı biçimde kurar.",
  "story": [
    "Descartes Yöntem Üzerine Konuşma’da (1637) alışılmış kabulleri yöntemli olarak incelemeyi önerir. Meditasyonlar’da (1641) düşünme veya şüphe etmenin gerçekleştiği anda öznenin varlığı güvence kazanır. Sonraki adımlar zihin, beden ve açık seçik kavrayışın güvenilirliği üzerine daha kapsamlı tartışmalar getirir.",
    "Spinoza’nın ölümünden sonra yayımlanan Ethica’sı (1677), tek töz ve sonlu kipler kavramlarını geometrik bir sunumla ilişkilendirir. Leibniz Monadoloji’de (1714’te yazıldı) algı ve eğilim sahibi yalın tözleri ele alır. Leibniz’in yeter neden ilkesi olguların neden başka türlü değil de öyle olduğunu sorgular."
  ],
  "core": [
    {
      "heading": "Descartes ve cogito",
      "body": "Düşündüğüm anda var olduğumu tutarlı biçimde inkâr edemem. Yanıldığımı varsaysam da yanılıyor veya aldanıyor olmam o anda bir düşünme etkinliği gerektirir."
    },
    {
      "heading": "Spinoza ve bir töz",
      "body": "Sonlu şeyler, kendi kendine yeter ayrı tözler yerine tek bir tözün kipleri olarak anlaşılır. Töz kendinde olan ve kendisiyle kavranandır. Sonlu varlıklar başka şeylere ve niteliklere bağlı olarak açıklanır."
    },
    {
      "heading": "Leibniz ve yeter neden",
      "body": "Bir olgunun neden öyle olduğunu ve niçin başka türlü olmadığını sormak, salt tutarlılık denetimini aşar. Zorunlu doğrular için karşıtın çelişkili olması, olumsal doğrular içinse onların gerçekleşmesini açıklayan yeter bir neden aranır."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Descartes ve cogito",
        "predict": "Şüphe eden kişi kendi etkinliğini de yok sayabilir mi?",
        "do": "Argüman haritasında “Descartes ve cogito” seç. Şüphe edilen içerik ile şüphe etme olayını ayır.",
        "observe": "Düşüncenin konusu yanlış olabilir. Düşünme gerçekleşmektedir.",
        "explain": "Sav düşünmenin içeriğinden önce onun gerçekleşmesine dayanır."
      },
      {
        "title": "Spinoza ve bir töz",
        "predict": "Bir özelliğin bağlı olması, her şeyin aynı töze ait olduğunu doğrudan gösterir mi?",
        "do": "Argüman haritasında “Spinoza ve bir töz” seç. İtirazı aç ve ‘bir’ sözcüğünün hangi adımda ortaya çıktığını belirle.",
        "observe": "Bağımlılık tek başına birliği kurmaz. Ek ilkeler gerekir.",
        "explain": "Yöntem, sonuca taşıyan öncülleri görünür kılar."
      },
      {
        "title": "Leibniz ve yeter neden",
        "predict": "Bir masa üstünde kitabın bulunması mantıksal çelişki olmadan değişebilir mi?",
        "do": "Argüman haritasında “Leibniz ve yeter neden” seç. Kitap örneğinde gerçekleşen durum ile onun yeter nedenini ayrı yaz.",
        "observe": "Kitabın orada olmaması çelişki değildir. Orada bulunması yine açıklanabilir.",
        "explain": "Yeter neden ilkesi, olumsal bir olgunun niçin gerçekleştiğini sorar."
      }
    ]
  },
  "wow": [
    {
      "title": "Şüphe bir yöntemdir",
      "body": "Descartes şüpheyi geçici olarak kullanır. Aranan şey hangi kabullerin şüpheye dayanabildiğidir."
    },
    {
      "title": "Geometrik sunum",
      "body": "Spinoza’nın Ethica’sı tanımlar, aksiyomlar ve önermeler kullanır. Tartışma öncüllerin gücünü incelemeye devam eder."
    },
    {
      "title": "Olumsal fakat açıklanır",
      "body": "Leibniz’de bir olayın başka türlü olabilmesi, onun bu biçimde gerçekleşmesinin nedensiz olduğu anlamına gelmez."
    }
  ],
  "worked": {
    "title": "Yeter nedeni ara",
    "prompt": "Kitap masada. Bir açıklama bu olgunun mantıksal olarak zorunlu olduğunu ileri sürüyor. Ne sorarsın?",
    "steps": [
      "Kitabın başka bir yerde olmasının çelişki çıkarıp çıkarmadığını düşün.",
      "Kitabın masaya bırakılma nedenini ayrıca saptamaya çalış."
    ],
    "result": "“Kitabı biraz önce buraya bıraktım” sözü kitabın masada oluşunu açıklayabilir. Aynı kitabı rafa koymuş olmayı düşünmek ise bir çelişki doğurmaz. Bu ayrım, bir olgunun gerekçesini bulmakla karşıtının mantıksal olarak imkânsız olduğunu göstermek arasındadır."
  },
  "misconceptions": [
    {
      "myth": "Rasyonalistler duyu deneyiminden asla yararlanmaz.",
      "truth": "Sınıflama, duyu verilerinden daha bağımsız bir gerekçenin hangi bilgi türlerinde gerektiğini konu alır."
    },
    {
      "myth": "Cogito bedenin varlığını doğrudan kanıtlar.",
      "truth": "İlk adım düşünmenin gerçekleştiği anda düşünene ilişkin güvence verir. Beden için ek argüman gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Cogito",
      "definition": "Düşünmenin gerçekleştiği anda var oluşa ilişkin Descartesçı çıkarım."
    },
    {
      "term": "Töz",
      "definition": "Kendinde var olanı belirtmek için farklı sistemlerde kullanılan kavram."
    },
    {
      "term": "Kip",
      "definition": "Spinoza’da tözün bağımlı bir belirlenimi."
    },
    {
      "term": "Monad",
      "definition": "Leibniz’de birliği ve algısı bulunan yalın töz."
    },
    {
      "term": "Yeter neden",
      "definition": "Bir olgunun niçin öyle olduğunu açıklayan dayanak."
    }
  ],
  "bridge": {
    "body": [
      "Üç sistem, aklın verdiği açıklamayı farklı yerlere kadar taşır. Empiristlerde fikirlerin kaynağına, Kant’ta ise deneyimin mümkün olmasını sağlayan koşullara geç."
    ],
    "topics": [
      "Akıl",
      "Töz",
      "Olumsallık"
    ]
  },
  "quiz": [
    {
      "question": "Şüphe anında hangi iddia ilk olarak güvence kazanır?",
      "options": [
        "Bütün maddi nesneler vardır",
        "Şüphe eden var",
        "Bütün anılar doğru"
      ],
      "answer": 1,
      "explanation": "Şüphe gerçekleşiyorsa bu etkinliği sürdüren öznenin o andaki varlığı söz konusudur."
    },
    {
      "question": "Bir olgunun karşıtı çelişkili değilse ne olabilir?",
      "options": [
        "Olumsal",
        "Bir mantık ilkesi",
        "Tanım gereği doğru"
      ],
      "answer": 0,
      "explanation": "Karşıtının düşünülmesi çelişki yaratmıyorsa söz konusu olguda olumsallık mümkündür."
    },
    {
      "question": "Geometrik sunumda bir itirazı yerleştirmek için ilk adım nedir?",
      "options": [
        "Yalnız sonuçları saymak",
        "Tarihe bakmak",
        "Tanım, aksiyom ve çıkarımı ayırmak"
      ],
      "answer": 2,
      "explanation": "Hangi öncülün sonuca ne katkı yaptığını görmek itirazın yerini belirler."
    }
  ],
  "next": [
    {
      "href": "empirist-felsefe.html",
      "title": "Empiristler: Locke, Berkeley ve Hume",
      "why": "Fikirlerin kökeni ve tümevarım üzerinden başka bir başlangıç kur"
    },
    {
      "href": "kant-felsefesi.html",
      "title": "Kant: Deneyimin Koşulları ve Ödev",
      "why": "Akıl ve deney ilişkisini Kant’ın eleştirel sorusuyla incele"
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy, René Descartes",
      "url": "https://plato.stanford.edu/entries/descartes/",
      "note": "Yöntemli şüphe, cogito ve eser tarihleri."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Baruch Spinoza",
      "url": "https://plato.stanford.edu/entries/spinoza/",
      "note": "Ethica, töz birliği ve kipler."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Gottfried Wilhelm Leibniz",
      "url": "https://plato.stanford.edu/entries/leibniz/",
      "note": "Monadlar ve yeter neden ilkesi."
    },
    {
      "title": "Descartes, Yöntem Üzerine Konuşma",
      "url": "https://www.gutenberg.org/ebooks/59",
      "note": "Kamu malı İngilizce çeviri. IV. bölüm."
    }
  ],
  "revision": "Aralık 2026"
};
