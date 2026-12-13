window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["minimaks-pismanlik"] = {
  "predict": "Her düzenin en büyük kaybına bakarsan hangisini seçeceksin?",
  "transfer": {
    "prompt": "Bir şenlikte açık alan seçeneği güneşte 100, yağmurda 20 puan getiriyor. Salon iki durumda da 65 puan getiriyor. En büyük pişmanlığı en aza indiren seçim hangisi?",
    "answer": "Güneşli günde salonu seçmenin pişmanlığı 35 puandır. Yağmurlu günde açık alanı seçmenin pişmanlığı 45 puana çıkar. En kötü durumda kaçıracağın kazanç salonda daha düşük kaldığı için bu ölçüt salonu seçer."
  },
  "slug": "minimaks-pismanlik",
  "title": "Belirsizlikte En Küçük Azami Pişmanlık",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hangi günün geleceği bilinmiyorsa, sonradan en fazla ne kadar fırsat kaçırmış olabileceğini nasıl sınırlarsın?",
  "hook": "Açık hava etkinliği için bugün bir yerleşim düzeni seçmen gerekiyor. Yarın kaç kişinin geleceğini bilmeden karar vereceksin. Yanlış düzeni seçersen en fazla kaç birim kazançtan vazgeçmiş olursun?",
  "bigIdea": "Her durumda o sütunun en iyi getirisini bul. Bir düzenin pişmanlığı, en iyi değerle o düzenin getirisi arasındaki farktır. İki düzenin en kötü pişmanlıkları karşılaştırılır ve küçük olan seçilir.",
  "story": [
    "Bir açık hava etkinliği iki düzen arasından seçim yapıyor. Kalabalık günde A düzeni 40, B düzeni 70 birim getiriyor. Sakin günde B’nin getirisi 30 iken A’nın değerini sen belirliyorsun. Hava durumuna olasılık atanmamıştır.",
    "Pişmanlık sonradan öğrenilen koşula göre vazgeçilen getiridir. Bu karar kuralı günlerin görülme sıklığını kullanmadığı için beklenen getiriyi ençoklama ile aynı kararı vermek zorunda değildir. Getiri yerine maliyet verilirse iyi yön de tersine döner."
  ],
  "core": [
    {
      "heading": "Doğa durumu",
      "body": "Karar vericinin doğrudan seçemediği dış koşul. Her durumda o sütunun en iyi getirisini bul. Bir düzenin pişmanlığı, en iyi değerle o düzenin getirisi arasındaki farktır. İki düzenin en kötü pişmanlıkları karşılaştırılır ve küçük olan seçilir."
    },
    {
      "heading": "Getiri matrisi",
      "body": "Her karar ve durum çifti için sonucu veren tablo. Kalabalık günün en iyi getirisi 70’tir. A bu günde 30, B sıfır fırsat kaybeder. Sakin günde en iyi 50’dir. A sıfır, B 20 kaybeder. Satırdaki en büyük değerleri al."
    },
    {
      "heading": "Pişmanlık",
      "body": "Aynı durumdaki en iyi sonuçla seçimin sonucu arasındaki fark. B’nin sakin gündeki kaybı 50’ye çıkar ve A’nın 30 birimlik azami kaybını aşar. Pişmanlık sonradan öğrenilen koşula göre vazgeçilen getiridir. Bu karar kuralı günlerin görülme sıklığını kullanmadığı için beklenen getiriyi ençoklama ile aynı kararı vermek zorunda değildir. Getiri yerine maliyet verilirse iyi yön de tersine döner."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. A’nın sakin günde getirisi ayarını değiştirince “Vazgeçilen getiri birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "A’nın sakin günde getirisi · 20 birim",
        "predict": "A sakin günde 20 getirirken B her durumda en iyi olabilir mi?",
        "do": "“A’nın sakin günde getirisi” ayarını 20 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 0. B daha düşük en yüksek pişmanlığa sahip.",
        "explain": "B her iki durumun en yüksek değerini aldığında azami pişmanlığı sıfırdır."
      },
      {
        "title": "A’nın sakin günde getirisi · 50 birim",
        "predict": "A 50’ye çıkınca kalabalık gündeki fırsat kaybı değişir mi?",
        "do": "“A’nın sakin günde getirisi” ayarını 50 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 20. B daha düşük en yüksek pişmanlığa sahip.",
        "explain": "Günler ayrı sütunlarda değerlendirilir, kalabalık sütunundaki iki getiri sabit kalır."
      },
      {
        "title": "A’nın sakin günde getirisi · 80 birim",
        "predict": "A 80 getirince güvence hangi düzenin lehine döner?",
        "do": "“A’nın sakin günde getirisi” ayarını 80 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 50. A daha düşük en yüksek pişmanlığa sahip.",
        "explain": "B’nin sakin gündeki kaybı 50’ye çıkar ve A’nın 30 birimlik azami kaybını aşar."
      }
    ]
  },
  "wow": [
    {
      "title": "Pişmanlık",
      "body": "A sakin günde 20 getirirken B her durumda en iyi olabilir mi? B her iki durumun en yüksek değerini aldığında azami pişmanlığı sıfırdır. B daha düşük en yüksek pişmanlığa sahip."
    },
    {
      "title": "Azami kayıp",
      "body": "A 50’ye çıkınca kalabalık gündeki fırsat kaybı değişir mi? Günler ayrı sütunlarda değerlendirilir, kalabalık sütunundaki iki getiri sabit kalır. B daha düşük en yüksek pişmanlığa sahip."
    },
    {
      "title": "Karar ölçütü",
      "body": "A 80 getirince güvence hangi düzenin lehine döner? B’nin sakin gündeki kaybı 50’ye çıkar ve A’nın 30 birimlik azami kaybını aşar. A daha düşük en yüksek pişmanlığa sahip."
    }
  ],
  "worked": {
    "prompt": "Sakin günde A 50 getirirse hangi düzen en büyük kaybı daha düşük tutar?",
    "steps": [
      "Kalabalık günün en iyi getirisi 70’tir. A bu günde 30, B sıfır fırsat kaybeder.",
      "Sakin günde en iyi 50’dir. A sıfır, B 20 kaybeder. Satırdaki en büyük değerleri al."
    ],
    "result": "A için 30 ve B için 20 bulunur. Bu ölçüte göre B seçilir."
  },
  "misconceptions": [
    {
      "myth": "En yüksek olası getiriyi seçmek pişmanlığı da küçültür.",
      "truth": "Tek bir iyi sonuç diğer koşuldaki fırsat kaybını gizleyebilir."
    },
    {
      "myth": "Sıfır pişmanlık elde hiç gelir olmadığı anlamına gelir.",
      "truth": "Sıfır pişmanlık o koşulda daha iyi bir seçeneğin bulunmadığını gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Doğa durumu",
      "definition": "Karar vericinin doğrudan seçemediği dış koşul."
    },
    {
      "term": "Getiri matrisi",
      "definition": "Her karar ve durum çifti için sonucu veren tablo."
    },
    {
      "term": "Pişmanlık",
      "definition": "Aynı durumdaki en iyi sonuçla seçimin sonucu arasındaki fark."
    },
    {
      "term": "Azami kayıp",
      "definition": "Bir kararın durumlar içinde karşılaştığı en büyük fırsat kaybı."
    },
    {
      "term": "Karar ölçütü",
      "definition": "Sonuç tablosunu bir tercihe dönüştüren açık kural."
    }
  ],
  "bridge": {
    "body": "İki mekânın etkinlik planını karşılaştırırken yoğun günün olasılığı biliniyorsa beklenen getiriyi de hesapla. İki ölçütün neden ayrıldığını tabloyla açıkla.",
    "topics": [
      "Doğa durumu",
      "Getiri matrisi",
      "Pişmanlık"
    ]
  },
  "quiz": [
    {
      "question": "A’nın sakin günde getirisi → 20 birim. “B’nin en yüksek pişmanlığı” satırında hangi değeri bulursun?",
      "options": [
        "20 birim",
        "0 birim",
        "50 birim"
      ],
      "answer": 1,
      "explanation": "B her iki durumun en yüksek değerini aldığında azami pişmanlığı sıfırdır. B daha düşük en yüksek pişmanlığa sahip."
    },
    {
      "question": "Belirsizlikte En Küçük Azami Pişmanlık örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "En yüksek olası getiriyi seçmek pişmanlığı da küçültür.",
        "Tek bir iyi sonuç diğer koşuldaki fırsat kaybını gizleyebilir.",
        "Sıfır pişmanlık elde hiç gelir olmadığı anlamına gelir."
      ],
      "answer": 1,
      "explanation": "Tek bir iyi sonuç diğer koşuldaki fırsat kaybını gizleyebilir. Pişmanlık sonradan öğrenilen koşula göre vazgeçilen getiridir. Bu karar kuralı günlerin görülme sıklığını kullanmadığı için beklenen getiriyi ençoklama ile aynı kararı vermek zorunda değildir. Getiri yerine maliyet verilirse iyi yön de tersine döner."
    },
    {
      "question": "A’nın sakin günde getirisi → 80 birim. “B’nin en yüksek pişmanlığı” satırında hangi değeri bulursun?",
      "options": [
        "0 birim",
        "20 birim",
        "50 birim"
      ],
      "answer": 2,
      "explanation": "B’nin sakin gündeki kaybı 50’ye çıkar ve A’nın 30 birimlik azami kaybını aşar. A daha düşük en yüksek pişmanlığa sahip."
    }
  ],
  "next": [
    {
      "href": "pareto-siniri.html",
      "title": "İki Ölçütlü Tasarımda Pareto Sınırı",
      "why": "Hem ucuzluğu hem kısa süreyi isteyen bir tasarımcı hangi seçenekleri baştan eleyebilir?"
    },
    {
      "href": "en-erken-teslim-tarihi.html",
      "title": "Tek Makinede En Erken Teslim Tarihi",
      "why": "Geç kalan en kötü işi korumak için süreleri mi, teslim tarihlerini mi sıralamalısın?"
    }
  ],
  "sources": [
    {
      "title": "Jörg Stoye · Belirsizlik altında pişmanlık",
      "url": "https://stoye.economics.cornell.edu/docs/CeMMAP-Stoye.pdf",
      "note": "Olasılık dağılımı seçilmediğinde kararı en kötü fırsat kaybı üzerinden değerlendirmeyi inceler."
    },
    {
      "title": "Richland · Karar tabloları ve ölçütler",
      "url": "https://people.richland.edu/james/summer15/m160/decision.html",
      "note": "Getiri matrisinden fırsat kaybı tablosunun nasıl oluşturulduğunu gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
