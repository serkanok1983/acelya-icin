window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["minimaks-pismanlik"] = {
  "predict": "Her düzenin en büyük kaybına bakarsan hangisini seçeceksin?",
  "transfer": {
    "prompt": "İki planın da sakin gün gelirine 15 eklenirse karar değişir mi?",
    "answer": "Sakin günün en iyi geliri de 15 artar. Her iki planda fark aynı kaldığından karar değişmez."
  },
  "slug": "minimaks-pismanlik",
  "title": "Belirsizlikte En Küçük Azami Pişmanlık",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hava durumunu bilmeden bir konser alanı nasıl düzenlenir? B’yi 70’te tut. A’yı önce 50’ye, sonra 80’e getir. İki renkli aralığı karşılaştır.",
  "hook": "Hava durumunu bilmeden bir konser alanı nasıl düzenlenir? Sahnenin önünü ayakta seyirciye açarsan kalabalıkta çok bilet satabilirsin. Az kişi gelirse masalı düzen daha iyi gelir getiriyor. Yarın hangi kararı vermiş olmayı isteyeceğini bugün bilemezsin. Peki kaçırabileceğin en büyük fırsatı sınırlayabilir misin?",
  "bigIdea": "Önce her koşulun en iyi gelirini bul. Bir planın o gelirden ne kadar geride kaldığını ölç. En kötü farkı en küçük olan plan minimaks pişmanlık ölçütünü karşılar.",
  "story": [
    "Bir açık hava etkinliği iki düzen arasından seçim yapıyor. Kalabalık günde A düzeni 40, B düzeni 70 birim getiriyor. Sakin günde B’nin getirisi 30 iken A’nın değerini sen belirliyorsun. Hava durumuna olasılık atanmamıştır.",
    "Pişmanlık sonradan öğrenilen koşula göre vazgeçilen getiridir. Bu karar kuralı günlerin görülme sıklığını kullanmadığı için beklenen getiriyi ençoklama ile aynı kararı vermek zorunda değildir. Getiri yerine maliyet verilirse iyi yön de tersine döner.",
    "Bir kent şenliği için iki yerleşim planı çizdik. Sabah yağmur bastırınca açık alanı seçenler kararı hemen kötü buldu. Oysa masadaki bilgi bir gün önce farklıydı. İki çizimi de hem yağışlı hem güneşli günde kullanabilseydik hangi fırsatı kaçıracağımızı ancak o zaman karşılaştırabilirdik."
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
    },
    {
      "heading": "Kararı değiştiren eşik",
      "body": "A planı yalnız kalabalık günde geride kalıyor. Onun kaybını 30 birimde tutup sakin günde B’nin ne kadar geride kaldığına bak. B’nin kaybı 30’u geçtiği anda iki planın sıralaması değişir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "Sakin günde A 50 getirirse hangi düzen en büyük kaybı daha düşük tutar?",
        "Kalabalık günün en iyi getirisi 70’tir. A bu günde 30, B sıfır fırsat kaybeder.",
        "Sakin günde en iyi 50’dir. A sıfır, B 20 kaybeder. Satırdaki en büyük değerleri al.",
        "A için 30 ve B için 20 bulunur. Bu ölçüte göre B seçilir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-olasilik\">İki planın en büyük kaybını bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki planın en büyük kaybını bul",
        "id": "deney-iki-olasilik",
        "predict": "Kalabalık günde A 40, B 70 getiriyor. Sakin günde B 30 getirirse A kaçta B ile aynı en büyük kaybı verir?",
        "do": "B’yi 70’te tut. A’yı önce 50’ye, sonra 80’e getir. İki renkli aralığı karşılaştır.",
        "observe": "Sakin gün aralığı 20’den 50’ye uzar. Karar B’den A’ya döner.",
        "explain": "Sakin ve kalabalık günlerin olasılığını kullanmadık. Bu yüzden seçim beklenen geliri en yüksek tutmayı garanti etmez."
      },
      {
        "title": "A’nın sakin günde getirisi · 20 birim",
        "predict": "A sakin günde 20 getirirken B her durumda en iyi olabilir mi?",
        "do": "“A’nın sakin günde getirisi” ayarını 20 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 0. B daha düşük en yüksek pişmanlığa sahip.",
        "explain": "B her iki durumun en yüksek değerini aldığında azami pişmanlığı sıfırdır.",
        "id": "deney-a-nin-sakin-gunde-getirisi-20-birim"
      },
      {
        "title": "A’nın sakin günde getirisi · 50 birim",
        "predict": "A 50’ye çıkınca kalabalık gündeki fırsat kaybı değişir mi?",
        "do": "“A’nın sakin günde getirisi” ayarını 50 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 20. B daha düşük en yüksek pişmanlığa sahip.",
        "explain": "Günler ayrı sütunlarda değerlendirilir, kalabalık sütunundaki iki getiri sabit kalır.",
        "id": "deney-a-nin-sakin-gunde-getirisi-50-birim"
      },
      {
        "title": "A’nın sakin günde getirisi · 80 birim",
        "predict": "A 80 getirince güvence hangi düzenin lehine döner?",
        "do": "“A’nın sakin günde getirisi” ayarını 80 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A’nın en yüksek pişmanlığı = 30 / B’nin en yüksek pişmanlığı = 50. A daha düşük en yüksek pişmanlığa sahip.",
        "explain": "B’nin sakin gündeki kaybı 50’ye çıkar ve A’nın 30 birimlik azami kaybını aşar.",
        "id": "deney-a-nin-sakin-gunde-getirisi-80-birim"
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
    "title": "Başa baş gelir",
    "prompt": "Kalabalık günde A 40, B 70 birim getiriyor. Sakin günde B 30 birim getirirse hangi A geliri iki planı eşitler?",
    "steps": [
      "Kalabalık günde A’nın kaybı 70 − 40 = 30 birim.",
      "Sakin günde B’nin aynı kaybı vermesi için en iyi gelirden 30 birim az kazanması gerekir.",
      "B’nin 30 birimlik gelirine kaybı ekle."
    ],
    "result": "A’nın sakin gün geliri 60 olursa iki plan için de en büyük kayıp 30 olur."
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
      "question": "Her koşulda en iyi seçeneği önceden bilmenin değeri hangi farkla ölçülür?",
      "options": [
        "İki günün ortalama geliriyle",
        "O koşuldaki en iyi gelirle seçilen planın geliri arasındaki farkla",
        "Aynı planın iki gündeki gelir farkıyla"
      ],
      "answer": 1,
      "explanation": "Aynı gün içinde iki seçeneği karşılaştırırsan kararın fırsat kaybını bulursun."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Hava durumunu bilmeden bir konser alanı nasıl düzenlenir?",
    "intro": "Sahnenin önünü ayakta seyirciye açarsan kalabalıkta çok bilet satabilirsin. Az kişi gelirse masalı düzen daha iyi gelir getiriyor. Yarın hangi kararı vermiş olmayı isteyeceğini bugün bilemezsin. Peki kaçırabileceğin en büyük fırsatı sınırlayabilir misin?",
    "lens": "Önce her sütunun yüksek gelirini bul. Rakamlar farka dönüştüğünde sağdaki çubukları hangi iki hücrenin uzattığını izle.",
    "practice": "İki günün kayıplarını karşılaştır",
    "takeaway": "Önce her koşulun en iyi gelirini bul. Bir planın o gelirden ne kadar geride kaldığını ölç. En kötü farkı en küçük olan plan minimaks pişmanlık ölçütünü karşılar."
  },
  "moments": {
    "80 birim": {
      "at": 920,
      "question": "B’nin uzun çubuğu hangi sütundan geldi?",
      "description": "Sakin günde 80 yerine 30 kazanmak 50 birim kayıp demek. A’nın en büyük kaybı 30."
    },
    "50 birim": {
      "at": 920,
      "question": "A’nın kaybı değişmeden B nasıl öne geçti?",
      "description": "A için üst sınır yine 30. Sakin gündeki fark 50 − 30 = 20 olunca B daha küçük bir üst sınır veriyor."
    }
  }
};
