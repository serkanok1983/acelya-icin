window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["girdi-cikti-gereksinimi"] = {
  "slug": "girdi-cikti-gereksinimi",
  "predict": "Teslim edilecek 80 parça için toplam üretim hangi değere yaklaşacak?",
  "transfer": {
    "prompt": "Bir adada üretilen elektriğin dörtte biri santralin kendi ihtiyacına ayrılıyor. Evlere 90 birim enerji vermek için 90’a yüzde 25 eklemek yeterli mi?",
    "answer": "Evlere ulaşan 90 birim, toplam üretimin dörtte üçüdür. Üretim bu yüzden 90 ÷ 0,75 = 120 birim olmalı. Bunun 30 birimi santralde kullanılır."
  },
  "title": "Girdi–Çıktı Modelinde Brüt Üretim",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Seksen birim nihai talebi karşılamak için neden seksenden fazla üretim gerekebilir?",
  "hook": "Bir atölye dışarıya 80 birim ürün teslim edecek. Ancak kendi ürettiği malzemenin bir bölümünü de üretimde kullanıyor. İçeride tüketilen miktarı tamamlamak için yeniden üretim gerekirse siparişin gerçek yükü ne olur?",
  "bigIdea": "Tek sektörlü açık modelde brüt üretim X, nihai talep F ve ara kullanım katsayısı a için X = aX + F yazılır. Sabit bir katsayı ve a’nın birden küçük olması çözümün sonlu ve pozitif kalmasını sağlar.",
  "story": [
    "Bir kâğıt atölyesinde üretilen ruloların bir bölümü, aynı dönemin üretiminde ara mal olarak kullanılıyor. Dışarıya teslim edilmesi gereken miktar 80 rulodur. Atölye hem müşterinin rulolarını hem üretimde yeniden kullanılan miktarı karşılamak zorunda.",
    "Bu bir muhasebe ve senaryo modelidir. Dönem içinde stok birikmediği, fire ve kapasite sınırı olmadığı varsayılır. Bir fabrikanın gerçek verimliliğini belirlemek için teslimat, ara girdi ve stokları ayrı ayrı ölçmek gerekir."
  ],
  "core": [
    {
      "heading": "Brüt üretim",
      "body": "Ara kullanımla nihai kullanımın birlikte oluşturduğu ürün miktarı. Tek sektörlü açık modelde brüt üretim X, nihai talep F ve ara kullanım katsayısı a için X = aX + F yazılır. Sabit bir katsayı ve a’nın birden küçük olması çözümün sonlu ve pozitif kalmasını sağlar."
    },
    {
      "heading": "Ara girdi",
      "body": "Başka bir üretim adımında tüketilen ürün veya hizmet. Üretilen her yüz rulonun sekseni nihai kullanıma kalır. 0,8X = 80 eşitliğinden X = 100 bulunur. Ara kullanım 0,2 × 100 = 20 rulodur."
    },
    {
      "heading": "Nihai talep",
      "body": "Üretim döngüsünün dışındaki kullanıma giden talep. Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister. Bu bir muhasebe ve senaryo modelidir. Dönem içinde stok birikmediği, fire ve kapasite sınırı olmadığı varsayılır. Bir fabrikanın gerçek verimliliğini belirlemek için teslimat, ara girdi ve stokları ayrı ayrı ölçmek gerekir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Üretimin ara girdiye giden payı ayarını değiştirince “Ürün birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Üretimin ara girdiye giden payı · 0 %",
        "predict": "Ara kullanım sıfırsa brüt üretim hangi miktara eşit olur?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 0 % olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Nihai talep = 80 / Ara kullanım = 0 / Brüt üretim = 80. Üretim çarpanı 1. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Dönemde ara mal çekilmediğinde üretilen her birim nihai talebe gider."
      },
      {
        "title": "Üretimin ara girdiye giden payı · 20 %",
        "predict": "Yüzde yirmiyi siparişin mi brüt üretimin mi üzerinden hesaplamalısın?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 20 % olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Nihai talep = 80 / Ara kullanım = 20 / Brüt üretim = 100. Üretim çarpanı 1,25. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Katsayı toplam üretimdeki paydır. Yalnız 80’in yüzde yirmisini eklemek eksik bırakır."
      },
      {
        "title": "Üretimin ara girdiye giden payı · 50 %",
        "predict": "Yüzde elli ara kullanımda çarpan neden iki olur?",
        "do": "“Üretimin ara girdiye giden payı” ayarını 50 % olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Nihai talep = 80 / Ara kullanım = 80 / Brüt üretim = 160. Üretim çarpanı 2. Ara girdi aynı ürünün iç kullanımına ayrılır.",
        "explain": "Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister."
      }
    ]
  },
  "wow": [
    {
      "title": "Nihai talep",
      "body": "Ara kullanım sıfırsa brüt üretim hangi miktara eşit olur? Dönemde ara mal çekilmediğinde üretilen her birim nihai talebe gider. Üretim çarpanı 1. Ara girdi aynı ürünün iç kullanımına ayrılır."
    },
    {
      "title": "Teknik katsayı",
      "body": "Yüzde yirmiyi siparişin mi brüt üretimin mi üzerinden hesaplamalısın? Katsayı toplam üretimdeki paydır. Yalnız 80’in yüzde yirmisini eklemek eksik bırakır. Üretim çarpanı 1,25. Ara girdi aynı ürünün iç kullanımına ayrılır."
    },
    {
      "title": "Gereksinim çarpanı",
      "body": "Yüzde elli ara kullanımda çarpan neden iki olur? Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister. Üretim çarpanı 2. Ara girdi aynı ürünün iç kullanımına ayrılır."
    }
  ],
  "worked": {
    "prompt": "Ara kullanım payı yüzde yirmiyken 80 ruloluk sipariş nasıl karşılanır?",
    "steps": [
      "Üretilen her yüz rulonun sekseni nihai kullanıma kalır.",
      "0,8X = 80 eşitliğinden X = 100 bulunur. Ara kullanım 0,2 × 100 = 20 rulodur."
    ],
    "result": "100 brüt üretimden 20 rulo ara kullanıma ve 80 rulo müşteriye gider."
  },
  "misconceptions": [
    {
      "myth": "Ara mal payını yalnız son siparişle çarpmak yeterlidir.",
      "truth": "Ara malların üretimi de ara mal istediğinden denklem brüt miktar üzerinden kurulmalıdır."
    },
    {
      "myth": "Çarpan üretimin kapasitesiz biçimde büyüyebileceğini kanıtlar.",
      "truth": "Denklem gereken miktarı hesaplar, tesisin onu üretebileceği ayrıca sınanır."
    }
  ],
  "glossary": [
    {
      "term": "Brüt üretim",
      "definition": "Ara kullanımla nihai kullanımın birlikte oluşturduğu ürün miktarı."
    },
    {
      "term": "Ara girdi",
      "definition": "Başka bir üretim adımında tüketilen ürün veya hizmet."
    },
    {
      "term": "Nihai talep",
      "definition": "Üretim döngüsünün dışındaki kullanıma giden talep."
    },
    {
      "term": "Teknik katsayı",
      "definition": "Bir birim brüt üretim için gerekli ara girdi miktarı."
    },
    {
      "term": "Gereksinim çarpanı",
      "definition": "Nihai talep başına gereken brüt üretim oranı."
    }
  ],
  "bridge": {
    "body": "İki sektörlü bir tabloda hangi girdinin hangi sektörün çıktısına bağlı olduğunu işaretle. Bir sektördeki talep değişiminin diğerine geçişi için çapraz katsayıları da bilmek gerekir.",
    "topics": [
      "Brüt üretim",
      "Ara girdi",
      "Nihai talep"
    ]
  },
  "quiz": [
    {
      "question": "Üretimin ara girdiye giden payı → 0 %. “Brüt üretim” satırında hangi değeri bulursun?",
      "options": [
        "100 birim",
        "80 birim",
        "160 birim"
      ],
      "answer": 1,
      "explanation": "Dönemde ara mal çekilmediğinde üretilen her birim nihai talebe gider. Üretim çarpanı 1. Ara girdi aynı ürünün iç kullanımına ayrılır."
    },
    {
      "question": "Girdi–Çıktı Modelinde Brüt Üretim örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Ara mal payını yalnız son siparişle çarpmak yeterlidir.",
        "Ara malların üretimi de ara mal istediğinden denklem brüt miktar üzerinden kurulmalıdır.",
        "Çarpan üretimin kapasitesiz biçimde büyüyebileceğini kanıtlar."
      ],
      "answer": 1,
      "explanation": "Ara malların üretimi de ara mal istediğinden denklem brüt miktar üzerinden kurulmalıdır. Bu bir muhasebe ve senaryo modelidir. Dönem içinde stok birikmediği, fire ve kapasite sınırı olmadığı varsayılır. Bir fabrikanın gerçek verimliliğini belirlemek için teslimat, ara girdi ve stokları ayrı ayrı ölçmek gerekir."
    },
    {
      "question": "Üretimin ara girdiye giden payı → 50 %. “Brüt üretim” satırında hangi değeri bulursun?",
      "options": [
        "80 birim",
        "100 birim",
        "160 birim"
      ],
      "answer": 2,
      "explanation": "Brüt ürünün yarısı dışarıya kaldığı için 80 birim sipariş iki katı üretim ister. Üretim çarpanı 2. Ara girdi aynı ürünün iç kullanımına ayrılır."
    }
  ],
  "next": [
    {
      "href": "buyumeye-katki.html",
      "title": "Toplam Büyümede Alt Grupların Katkısı",
      "why": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?"
    },
    {
      "href": "shapley-ile-maliyet-paylasimi.html",
      "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
      "why": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?"
    }
  ],
  "sources": [
    {
      "title": "BEA · Girdi–çıktı hesapları el kitabı",
      "url": "https://www.bea.gov/sites/default/files/methodologies/IOmanual_092906.pdf",
      "note": "Bir endüstrinin üretiminden kendi ara girdilerine ayrılan miktarı üretim tablosunda gösterir."
    },
    {
      "title": "BEA · Sektör tablolarını kullanma rehberi",
      "url": "https://www.bea.gov/resources/guide-interactive-industry-input-output-accounts-tables",
      "note": "Nihai kullanım ile brüt üretim arasındaki bağı tablolarda izlemeye yardımcı olur."
    }
  ],
  "revision": "Aralık 2026"
};
