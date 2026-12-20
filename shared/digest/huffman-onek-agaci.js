window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["huffman-onek-agaci"] = {
  "slug": "huffman-onek-agaci",
  "predict": "Harfler eşit sıklıkta kullanılsaydı hangi yaprak köke daha yakın olurdu?",
  "transfer": {
    "prompt": "Aynı ağaçta yalnız üç D daha gönderirsen kazanç ne olur?",
    "answer": "Her D sabit koda göre bir ek bit gerektirir. Üç D kazancın tamamını götürür. İki gösterim de 30 bit tutar."
  },
  "title": "Huffman Ağacında Sıklık ve Kod Uzunluğu",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir harfi daha uzun yazmak bütün iletiyi kısaltabilir mi? Her harfte kökten başlayan yolu izle ve bitleri topla.",
  "hook": "Bir harfi daha uzun yazmak bütün iletiyi kısaltabilir mi? On iki harflik bir iletiyi gönderiyorsun. Harflerin yarısı A. Her A için bir bit kazansan arada bir kullandığın harflere fazladan kaç bit ayırabilirsin?",
  "bigIdea": "Ağaçta her çatala geldiğinde bir bit okursun. Kısa bir yolu sık geçen bir harfe ayırdığında aynı kazancı defalarca elde edersin. Huffman ağacı en hafif iki dalı birleştirerek bu yolları kurar.",
  "story": [
    "A harfi altı kez geçiyorsa kodunu bir bit kısaltmak altı bit kazandırır. İki C ve bir D için birer bit fazla harcarsan kazancın üç bite iner. Önemli bir soru daha var. Alıcı, aralarında boşluk olmayan kodların sınırlarını nasıl bilecek?",
    "Ağacın kökünden başlayıp her 0’da sola, her 1’de sağa ilerle. Bir yaprağa gelince harfi yaz ve köke dön. Bunu yapabilmek için iki tarafın aynı ağacı bilmesi gerekir. Ağaç da iletiyle birlikte gönderilecekse toplam maliyete onu da eklemelisin."
  ],
  "core": [
    {
      "heading": "Bir yaprakta dur",
      "body": "0 gördüğünde A’ya ulaşıyorsun. 1 gördüğünde ise bir seçim daha yapman gerekiyor. Çünkü harfleri yalnız yapraklara yazdık. Hiçbir harfin kodu başka bir kodun başı olamaz. Ayraç kullanmadan her yaprakta yeni harfe geçebilirsin.",
      "more": "Nerede duracağını bilmek",
      "further": [
        "<strong>Nerede duracağını bilmek</strong> A için 0, B için 10, C için 110 ve D için 111 kullan. 010110 dizisini soldan okumaya başla. 0 tek başına bir harfi tamamlıyor. Sonraki 1 henüz bir harf vermiyor. 10 ve ardından 110 ile iki harfi daha çözünce ABC elde edersin."
      ]
    },
    {
      "heading": "Dalları tart",
      "body": "C iki, D bir kez geçsin. Bu ikisini ortak bir dala bağladığında her C ve D için birer ek seçim gerekir. İletiye üç bit eklersin. Bir sonraki adımda bu dalı ağırlığı üç olan tek bir parça gibi kullan.",
      "more": "Neden yalnız yapraklar?",
      "further": [
        "<strong>Neden yalnız yapraklar?</strong> Hiçbir harf kodu başka bir harfin kodunun başlangıcı olmasın istiyoruz. Bu özelliğe önek koşulu denir. 11’i de bir harfe verirsen 110’un ilk iki bitinde durup duramayacağını bilemezsin. Harfleri yalnız uç düğümlere, yani yapraklara koymak bu belirsizliği önler."
      ]
    },
    {
      "heading": "Sırayı ve sıklığı ayır",
      "body": "AAA ile CCD üçer harf taşır. A için tek bit, C ve D için üçer bit kullanırsan ilk parça üç, ikincisi dokuz bit tutar. Parçaların yerini değiştirince ilk okuduğun bölümün maliyeti değişir. Bütünün toplamı aynı kalır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Her birleşmenin bedeli</strong> C ile D’yi birleştirince iki C ve bir D için birer bit eklenir. Bu üç bitlik katkıyı, yeni dalı B ile birleştirdiğinde altı bit daha izler. Son birleşme on iki harfin tamamına birer bit ekler. Böylece yaprak derinliklerini tek tek saymadan 3 + 6 + 12 = 21 bit bulursun.",
        "<strong>undefined</strong>",
        "A, B, C ve D sırasıyla 6, 3, 2 ve 1 kez kullanılıyor. İletinin uzunluğunu iki farklı yoldan bulabilir misin?",
        "En küçük iki ağırlığı birleştir. 1 + 2 = 3, sonra 3 + 3 = 6 ve son olarak 6 + 6 = 12. Üç birleşmenin ağırlıklarını toplayınca 3 + 6 + 12 = 21 çıkar.",
        "Ağaçta A için bir, B için iki, C ve D için üçer ayrım say. Her harfin kullanım sayısını bu uzunlukla çarp. 6 × 1 + 3 × 2 + 2 × 3 + 1 × 3 = 21.",
        "Her iki hesap da 21 bit verir. İkişer bitlik sabit kod 24 bit gerektirirdi. Kodlama tablosu iki tarafta da varsa kazanç üç bittir."
      ]
    }
  ],
  "lab": {
    "intro": "A’nın sayısını değiştir. Önce hangi harfin köke en yakın olduğuna, ardından toplam bite bak.",
    "experiments": [
      {
        "id": "deney-a-simgesinin-sikligi-1-kez",
        "title": "Seyrek bir A",
        "predict": "A yalnız bir kez görünürse en kısa yolu hangi harf kullanır?",
        "do": "A’nın sıklığını 1 yap. En kısa kodu ve ona karşılık gelen sıklığı bul.",
        "observe": "B bir, C iki, A ile D üçer bitle yazılır. Yedi harf 14 yerine 13 bit tutar.",
        "explain": "A ve D ilk birleşmede kardeş olur. B üç kez geçtiği için onun yolunu kısa tutmak daha çok bit kazandırır."
      },
      {
        "id": "deney-a-simgesinin-sikligi-6-kez",
        "title": "Altı A",
        "predict": "A altı kez kullanıldığında hangi iki harf en uzun yolu paylaşır?",
        "do": "Sıklığı 6’ya getir. A ve B’nin köke olan uzaklığını ilk denemenle karşılaştır.",
        "observe": "A bir, B iki, C ile D üçer bit kullanır. On iki harf için toplam 21 bit gerekir.",
        "explain": "D ile C birleştiğinde elde edilen ağırlık 3’tür. Artık bu dal B ile aynı ağırlıktadır. İkisini birlikte bir kez daha birleştirirsin."
      },
      {
        "id": "deney-a-simgesinin-sikligi-12-kez",
        "title": "On iki A",
        "predict": "A sayısını iki katına çıkarınca yeni A’lar toplam kaç bit kazandırır?",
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
    "title": "Altı kez kazan, üç kez harca",
    "prompt": "A altı, B üç, C iki, D bir kez geçiyor. Kaç bit kazanırsın?",
    "steps": [
      "Sabit kodla 12 × 2 = 24 bit gerekir.",
      "A için altı bit kazanırsın. B aynı uzunlukta kalır.",
      "C ve D toplam üç kez geçer. Üç ek bit gerekir."
    ],
    "result": "Net kazanç 6 − 3 = 3 bit. İleti 21 bit tutar."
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
      "question": "Bir harfin kodu 10, diğerininki 101 olabilir mi? Her kodun bir yaprakta bitmesi gerekiyor.",
      "options": [
        "Evet, uzunlukları farklıdır.",
        "Evet, son bitleri farklıdır.",
        "Hayır, 10 bir dalın üzerinde kalır."
      ],
      "answer": 2,
      "explanation": "101’e ulaşmak için 10’dan sonra bir seçim daha yapmak gerekir. Bu durumda 10 bir yaprak olamaz."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir harfi daha uzun yazmak bütün iletiyi kısaltabilir mi?",
    "intro": "On iki harflik bir iletiyi gönderiyorsun. Harflerin yarısı A. Her A için bir bit kazansan arada bir kullandığın harflere fazladan kaç bit ayırabilirsin?",
    "lens": "Her birleşmede bağlı yapraklara bak. Yolu uzayan harflerin kullanım sayılarını topla.",
    "practice": "Ağaçtan iletiye geç",
    "takeaway": "Bir kodun katkısını bulmak için yol uzunluğunu harfin kullanım sayısıyla çarp. Karşılaştırmaya her harfin payını kat."
  },
  "moments": {
    "6, 3, 2, 1": {
      "at": 430,
      "question": "C ile D birleşti. Bu dalın ağırlığı hangi harfle aynı oldu?",
      "description": "C ve D toplam üç kez kullanılıyor. B de üç kez geçiyor."
    },
    "Her harften üç": {
      "at": 430,
      "question": "A ve B’yi birleştiren dal kaç kullanımı temsil ediyor?",
      "description": "Üç A ve üç B ortak dala altı birim ağırlık veriyor."
    }
  }
};
