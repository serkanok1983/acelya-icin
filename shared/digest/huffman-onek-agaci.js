window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["huffman-onek-agaci"] = {
  "slug": "huffman-onek-agaci",
  "predict": "Ağacın hangi yaprakları kökten en uzakta kalacak ve ileti toplam kaç bit tutacak?",
  "transfer": {
    "prompt": "Bir mesajda zil 8, düdük 4, alkış ve gong ikişer kez geçiyor. Huffman ağacında hangi sesi tek bitle kodlayabilirsin?",
    "answer": "Önce alkışla gongu birleştirerek 4 ağırlığında bir dal kurarsın. Düdükle bu dal birleşince ağırlık 8 olur. Kökün iki dalından biri doğrudan zile ulaştığı için zili tek bitle kodlayabilirsin."
  },
  "title": "Huffman Ağacında Sıklık ve Kod Uzunluğu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir harfe üç bit ayırarak iletiyi kısaltabilir misin? Ağaçta her harfin izlediği yolu bul, kaç kez kullanıldığını hesaba kat.",
  "hook": "On iki harflik bir iletiyi ikişer bit kullanarak 24 bitle gönderebilirsin. C ve D için üçer bit harcasan yine de 24 bitin altına inebilir misin? Önce bu iki harfin kaç kez geçtiğine bak, sonra hangi harfin kodunu kısaltacağını seç.",
  "bigIdea": "Huffman ağacı her adımda en küçük iki ağırlığı birleştirir. Bu iki dalın altındaki her harfin yolu bir kenar uzar. Birleşen ağırlıkların toplamı da iletiye eklenen bit sayısını verir. Bütün birleşmeleri toplamakla her harfin kod uzunluğunu kullanım sayısıyla çarpıp toplamak aynı sonucu verir.",
  "story": [
    "A harfi altı kez geçiyorsa kodunu bir bit kısaltmak altı bit kazandırır. İki C ve bir D için birer bit fazla harcarsan kazancın üç bite iner. Önemli bir soru daha var. Alıcı, aralarında boşluk olmayan kodların sınırlarını nasıl bilecek?",
    "Ağacın kökünden başlayıp her 0’da sola, her 1’de sağa ilerle. Bir yaprağa gelince harfi yaz ve köke dön. Bunu yapabilmek için iki tarafın aynı ağacı bilmesi gerekir. Ağaç da iletiyle birlikte gönderilecekse toplam maliyete onu da eklemelisin."
  ],
  "core": [
    {
      "heading": "Nerede duracağını bilmek",
      "body": "A için 0, B için 10, C için 110 ve D için 111 kullan. 010110 dizisini soldan okumaya başla. 0 tek başına bir harfi tamamlıyor. Sonraki 1 henüz bir harf vermiyor. 10 ve ardından 110 ile iki harfi daha çözünce ABC elde edersin."
    },
    {
      "heading": "Neden yalnız yapraklar?",
      "body": "Hiçbir harf kodu başka bir harfin kodunun başlangıcı olmasın istiyoruz. Bu özelliğe önek koşulu denir. 11’i de bir harfe verirsen 110’un ilk iki bitinde durup duramayacağını bilemezsin. Harfleri yalnız uç düğümlere, yani yapraklara koymak bu belirsizliği önler."
    },
    {
      "heading": "Her birleşmenin bedeli",
      "body": "C ile D’yi birleştirince iki C ve bir D için birer bit eklenir. Bu üç bitlik katkıyı, yeni dalı B ile birleştirdiğinde altı bit daha izler. Son birleşme on iki harfin tamamına birer bit ekler. Böylece yaprak derinliklerini tek tek saymadan 3 + 6 + 12 = 21 bit bulursun."
    }
  ],
  "lab": {
    "intro": "B, C ve D’nin sıklıkları sırasıyla 3, 2 ve 1 olarak kalsın. Yalnız A’nın sıklığını değiştir. Ağacın ne zaman biçim değiştirdiğini ve kod uzunlukları aynı kalsa bile toplam kazancın nasıl değiştiğini araştır.",
    "experiments": [
      {
        "id": "deney-a-simgesinin-sikligi-1-kez",
        "title": "En seyrek iki yaprak",
        "predict": "A da D gibi bir kez geçtiğinde hangi harf tek bitlik kodu alır?",
        "do": "A’nın sıklığını 1 yap. En kısa kodu ve ona karşılık gelen sıklığı bul.",
        "observe": "B bir, C iki, A ile D üçer bitle yazılır. Yedi harf 14 yerine 13 bit tutar.",
        "explain": "A ve D ilk birleşmede kardeş olur. B üç kez geçtiği için onun yolunu kısa tutmak daha çok bit kazandırır."
      },
      {
        "id": "deney-a-simgesinin-sikligi-6-kez",
        "title": "A köke yaklaşıyor",
        "predict": "A altı kez geçtiğinde hangi iki harf en derinde kalır?",
        "do": "Sıklığı 6’ya getir. A ve B’nin köke olan uzaklığını ilk denemenle karşılaştır.",
        "observe": "A bir, B iki, C ile D üçer bit kullanır. On iki harf için toplam 21 bit gerekir.",
        "explain": "D ile C birleştiğinde elde edilen ağırlık 3’tür. Artık bu dal B ile aynı ağırlıktadır. İkisini birlikte bir kez daha birleştirirsin."
      },
      {
        "id": "deney-a-simgesinin-sikligi-12-kez",
        "title": "Aynı ağaç, başka kazanç",
        "predict": "A’nın sıklığını 6’dan 12’ye çıkarınca harf başına kod uzunlukları değişir mi?",
        "do": "Sıklığı 12 yap. Önce dört kod uzunluğunu, sonra sabit kodla aradaki farkı oku.",
        "observe": "Uzunluklar yine 1, 2, 3 ve 3 bittir. İleti sabit kodla 36 bit, Huffman koduyla 27 bit tutar.",
        "explain": "Yeni eklenen altı A’nın her birinden bir bit kazanırsın. Önceki üç bitlik tasarruf dokuz bite çıkar."
      }
    ]
  },
  "wow": [
    {
      "title": "Solu sağa çevir",
      "body": "Kökte 0 ve 1 dallarının yerini değiştir. Harflerin kodları değişir ama yaprakların derinliği aynı kalır. İletinin toplam uzunluğu da değişmez."
    },
    {
      "title": "Eşitlikte seçim",
      "body": "Her harf üç kez kullanılıyorsa A’yı B ile de C ile de eşleştirebilirsin. İlk birleşmeden sonra geriye iki tane 3 ve bir tane 6 kalır. Sonraki adımda iki 3 birleşir. Seçimin harflerin yerini değiştirir ama her harf iki bit alır."
    },
    {
      "title": "Ağacı göndermeye değer mi?",
      "body": "İletinin kendisinde üç bit kazanmış olabilirsin. Alıcıya ağacı tarif etmek dört bit bile gerektirse bu tek ileti için tasarruf kalmaz. Aynı ağacı çok sayıda iletiyle kullanmak maliyeti paylaşmanın bir yoludur."
    }
  ],
  "worked": {
    "prompt": "A, B, C ve D sırasıyla 6, 3, 2 ve 1 kez kullanılıyor. İletinin uzunluğunu iki farklı yoldan bulabilir misin?",
    "steps": [
      "En küçük iki ağırlığı birleştir. 1 + 2 = 3, sonra 3 + 3 = 6 ve son olarak 6 + 6 = 12. Üç birleşmenin ağırlıklarını toplayınca 3 + 6 + 12 = 21 çıkar.",
      "Ağaçta A için bir, B için iki, C ve D için üçer ayrım say. Her harfin kullanım sayısını bu uzunlukla çarp. 6 × 1 + 3 × 2 + 2 × 3 + 1 × 3 = 21."
    ],
    "result": "Her iki hesap da 21 bit verir. İkişer bitlik sabit kod 24 bit gerektirirdi. Kodlama tablosu iki tarafta da varsa kazanç üç bittir."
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
