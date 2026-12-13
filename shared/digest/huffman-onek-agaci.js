window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["huffman-onek-agaci"] = {
  "slug": "huffman-onek-agaci",
  "predict": "En kısa kod kaç bit olacak ve kaç harf bu uzunluğu paylaşacak?",
  "transfer": {
    "prompt": "Bir mesajda zil 8, düdük 4, alkış ve gong ikişer kez geçiyor. Huffman ağacında hangi sesi tek bitle kodlayabilirsin?",
    "answer": "Önce alkışla gongu birleştirerek 4 ağırlığında bir dal kurarsın. Düdükle bu dal birleşince ağırlık 8 olur. Kökün iki dalından biri doğrudan zile ulaştığı için zili tek bitle kodlayabilirsin."
  },
  "title": "Huffman Ağacında Sıklık ve Kod Uzunluğu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Dört simgeyi ikişer bitle yazmak mümkünken bir simgeye üç bit ayırmak toplam iletiyi nasıl kısaltır?",
  "hook": "Dört simgeyi ikişer bitle yazmak mümkünken bir simgeye üç bit ayırmak toplam iletiyi nasıl kısaltır?",
  "bigIdea": "Ağaç her adımda en küçük iki ağırlığı kardeş yapıp toplamlarını geri koyar. Bir yaprağın köke uzaklığı o simgenin bit sayısıdır. Toplam ileti uzunluğu, her sıklığın kendi derinliğiyle çarpımlarının toplamıdır.",
  "story": [
    "Küçük bir işaret alfabesinde B üç, C iki, D bir kez kullanılıyor. A’nın sıklığını sen belirliyorsun. Bütün simgeler için aynı uzunluğu ayıran bir kodla Huffman ağacının ürettiği kod uzunluklarını karşılaştır.",
    "Burada ağacın alıcıya zaten verildiği kabul edilir. Kısa bir dosyada ağacı iletme maliyeti kazancı azaltabilir. Eşit ağırlıklarda farklı bağ kırma seçimleri aynı asgari toplam maliyeti verebilir. Büyük bir metinden çıkarılan kod ağacını başka bir türdeki metne uygula. Sıklıklar değişirken kod uzunluklarını sabit tutup belge türü ile sıkıştırma başarısı arasındaki ilişkiyi araştır."
  ],
  "core": [
    {
      "heading": "Önek kodu",
      "body": "Hiçbir kod sözcüğünün başka birinin başlangıcı olmadığı kod. Ağaç her adımda en küçük iki ağırlığı kardeş yapıp toplamlarını geri koyar. Bir yaprağın köke uzaklığı o simgenin bit sayısıdır. Toplam ileti uzunluğu, her sıklığın kendi derinliğiyle çarpımlarının toplamıdır."
    },
    {
      "heading": "Yaprak",
      "body": "Bir simgeye karşılık gelen uç düğüm. Bir ve iki ağırlıklarını birleştirerek üç elde et. Bunu diğer üçle birleştirerek altı elde et. Son iki altı kökte birleşir. Derinlikler A için bir, B için iki, C ve D için üçer bittir."
    },
    {
      "heading": "Derinlik",
      "body": "Kökten bir yaprağa kadar geçilen kenar sayısı. En sık simgeye bir bit ayırmanın getirisi her tekrarında yeniden elde edilir. Burada ağacın alıcıya zaten verildiği kabul edilir. Kısa bir dosyada ağacı iletme maliyeti kazancı azaltabilir. Eşit ağırlıklarda farklı bağ kırma seçimleri aynı asgari toplam maliyeti verebilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. A simgesinin sıklığı ayarını değiştirince “Kod uzunluğu (bit)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "A simgesinin sıklığı · 1 kez",
        "predict": "A bir kez geldiğinde en kısa kodu yalnız A’ya vermek iyi bir fikir mi?",
        "do": "“A simgesinin sıklığı” ayarını 1 kez olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A · 1 kez = 3 / B · 3 kez = 1 / C · 2 kez = 2 / D · 1 kez = 3. Kodlu ileti 13 bit. İki bitlik sabit kod 14 bit.",
        "explain": "Düşük sıklıklı bir yaprağı öne almak daha sık kullanılan simgelere ek maliyet yükleyebilir."
      },
      {
        "title": "A simgesinin sıklığı · 6 kez",
        "predict": "A altı olduğunda en derin yaprakların sıklıkları nedir?",
        "do": "“A simgesinin sıklığı” ayarını 6 kez olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A · 6 kez = 1 / B · 3 kez = 2 / C · 2 kez = 3 / D · 1 kez = 3. Kodlu ileti 21 bit. İki bitlik sabit kod 24 bit.",
        "explain": "Bir ve iki sıklıklı D ile C ilk birleşen küçük ağırlıklardır."
      },
      {
        "title": "A simgesinin sıklığı · 12 kez",
        "predict": "A on iki kez görününce sabit kodla fark niçin büyür?",
        "do": "“A simgesinin sıklığı” ayarını 12 kez olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A · 12 kez = 1 / B · 3 kez = 2 / C · 2 kez = 3 / D · 1 kez = 3. Kodlu ileti 27 bit. İki bitlik sabit kod 36 bit.",
        "explain": "En sık simgeye bir bit ayırmanın getirisi her tekrarında yeniden elde edilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Derinlik",
      "body": "A bir kez geldiğinde en kısa kodu yalnız A’ya vermek iyi bir fikir mi? Düşük sıklıklı bir yaprağı öne almak daha sık kullanılan simgelere ek maliyet yükleyebilir. Kodlu ileti 13 bit. İki bitlik sabit kod 14 bit."
    },
    {
      "title": "Sıklık",
      "body": "A altı olduğunda en derin yaprakların sıklıkları nedir? Bir ve iki sıklıklı D ile C ilk birleşen küçük ağırlıklardır. Kodlu ileti 21 bit. İki bitlik sabit kod 24 bit."
    },
    {
      "title": "Ağırlıklı uzunluk",
      "body": "A on iki kez görününce sabit kodla fark niçin büyür? En sık simgeye bir bit ayırmanın getirisi her tekrarında yeniden elde edilir. Kodlu ileti 27 bit. İki bitlik sabit kod 36 bit."
    }
  ],
  "worked": {
    "prompt": "A altı kez kullanılırken kodlu ileti neden yirmi bir bit tutar?",
    "steps": [
      "Bir ve iki ağırlıklarını birleştirerek üç elde et. Bunu diğer üçle birleştirerek altı elde et.",
      "Son iki altı kökte birleşir. Derinlikler A için bir, B için iki, C ve D için üçer bittir."
    ],
    "result": "6 × 1 + 3 × 2 + 2 × 3 + 1 × 3 = 21 bit. Sabit kod on iki simgeye 24 bit ayırır."
  },
  "misconceptions": [
    {
      "myth": "Her simgenin kodu kısalmak zorundadır.",
      "truth": "Bazı seyrek simgeler uzarken sık simgelerdeki kazanç toplam maliyeti düşürebilir."
    },
    {
      "myth": "Aynı minimum maliyet tek bir bit dizisi gerektirir.",
      "truth": "Sol ve sağ dallar değiştirildiğinde farklı bit sözcükleri aynı uzunlukları koruyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Önek kodu",
      "definition": "Hiçbir kod sözcüğünün başka birinin başlangıcı olmadığı kod."
    },
    {
      "term": "Yaprak",
      "definition": "Bir simgeye karşılık gelen uç düğüm."
    },
    {
      "term": "Derinlik",
      "definition": "Kökten bir yaprağa kadar geçilen kenar sayısı."
    },
    {
      "term": "Sıklık",
      "definition": "Bir simgenin iletide kaç kez göründüğü."
    },
    {
      "term": "Ağırlıklı uzunluk",
      "definition": "Kod uzunluklarının simge sıklıklarıyla ağırlıklı toplamı."
    }
  ],
  "bridge": {
    "body": "Büyük bir metinden çıkarılan kod ağacını başka bir türdeki metne uygula. Sıklıklar değişirken kod uzunluklarını sabit tutup belge türü ile sıkıştırma başarısı arasındaki ilişkiyi araştır.",
    "topics": [
      "Önek kodu",
      "Yaprak",
      "Derinlik"
    ]
  },
  "quiz": [
    {
      "question": "A simgesinin sıklığı → 1 kez. “B · 3 kez” satırında hangi değeri bulursun?",
      "options": [
        "2 bit",
        "3 bit",
        "1 bit"
      ],
      "answer": 2,
      "explanation": "Düşük sıklıklı bir yaprağı öne almak daha sık kullanılan simgelere ek maliyet yükleyebilir. Kodlu ileti 13 bit. İki bitlik sabit kod 14 bit."
    },
    {
      "question": "Huffman Ağacında Sıklık ve Kod Uzunluğu örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Her simgenin kodu kısalmak zorundadır.",
        "Aynı minimum maliyet tek bir bit dizisi gerektirir.",
        "Bazı seyrek simgeler uzarken sık simgelerdeki kazanç toplam maliyeti düşürebilir."
      ],
      "answer": 2,
      "explanation": "Bazı seyrek simgeler uzarken sık simgelerdeki kazanç toplam maliyeti düşürebilir. Burada ağacın alıcıya zaten verildiği kabul edilir. Kısa bir dosyada ağacı iletme maliyeti kazancı azaltabilir. Eşit ağırlıklarda farklı bağ kırma seçimleri aynı asgari toplam maliyeti verebilir."
    },
    {
      "question": "A simgesinin sıklığı → 12 kez. “C · 2 kez” satırında hangi değeri bulursun?",
      "options": [
        "3 bit",
        "2 bit",
        "1 bit"
      ],
      "answer": 0,
      "explanation": "En sık simgeye bir bit ayırmanın getirisi her tekrarında yeniden elde edilir. Kodlu ileti 27 bit. İki bitlik sabit kod 36 bit."
    }
  ],
  "next": [
    {
      "href": "kosu-uzunlugu-kodlamasi.html",
      "title": "Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak",
      "why": "Aynı uzunluktaki iki desenin biri neden altı kat küçülürken öteki iki kat büyür?"
    },
    {
      "href": "base64-bloklari.html",
      "title": "Base64 Blokları ve Dolgu",
      "why": "Bir dosyaya bir bayt daha eklemek, metindeki gösterimini her zaman bir karakter mi büyütür?"
    }
  ],
  "sources": [
    {
      "title": "NIST · Huffman kodlama",
      "url": "https://xlinux.nist.gov/dads/HTML/huffmanCoding.html",
      "note": "Huffman kodunu en düşük ağırlıkları sırayla birleştiren önek kodu olarak tanımlar."
    },
    {
      "title": "Canterbury Üniversitesi · Huffman ağacını kurmak",
      "url": "https://www.csfieldguide.org.nz/en/chapters/coding-compression/huffman-coding/",
      "note": "Sıklıklardan ağaç kurmayı ve bir iletinin bit maliyetini adım adım gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
