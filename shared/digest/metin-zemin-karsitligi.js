window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["metin-zemin-karsitligi"] = {
  "predict": "Gri 118 ve gri 119’dan hangileri seçtiğin metin için eşiği geçecek?",
  "transfer": {
    "prompt": "Bir afişte yazının bağıl ışıklılığı 0,15, zeminin 0,75. İki rengi yer değiştirirsen karşıtlık oranı 4,5 eşiğini aşar mı?",
    "answer": "Açık rengin düzeltilmiş değeri 0,80, koyu renginki 0,20 olur. Bunların oranı her iki yerleşimde de 4’tür. Renkleri değiştirmeden yalnızca yazıyla zeminin yerini değiştirmek eşiği karşılamaya yetmez."
  },
  "slug": "metin-zemin-karsitligi",
  "title": "Beyaz Zeminde Gri Metnin Karşıtlığı",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Birbirine çok yakın iki gri metinden hangisinin erişilebilirlik eşiğini geçtiğini yuvarlamadan belirleyebilir misin?",
  "hook": "Birbirine çok yakın iki gri metinden hangisinin erişilebilirlik eşiğini geçtiğini yuvarlamadan belirleyebilir misin?",
  "bigIdea": "Önce sRGB kodu doğrusal bağıl ışıklılığa çevrilir. Açık rengin ışıklılığına 0,05 eklenerek koyu rengin aynı biçimde düzeltilmiş değerine bölünür. Normal metin için WCAG AA alt sınırı 4,5’e 1’dir.",
  "story": [
    "Bir afişte beyaz zemin üzerine yazılacak normal boydaki gri metnin tonunu seçiyorsun. Üç renk kanalı aynı değerde. Metin kodunu açtıkça metin zemine yaklaşır ve ölçülebilen karşıtlık düşer. Siyah yazı ile beyaz zemin için en yüksek oran nedir?",
    "Bu hesap tek renkli opak yazı ve düz beyaz zemin içindir. Yazı biçimi, gerçek punto ve dokulu bir arka plan ayrı inceleme gerektirir. Eşiğe uygunluk kararı oran yuvarlanmadan verilir. Bir tasarım sisteminde gövde ve büyük başlık renklerini değerlendirirken metnin hangi büyüklük ve kalınlık sınıfına girdiğini kaydet. Yalnız ekran görüntüsünün izlenimine dayanmak yerine bağıl ışıklılıkları hesapla."
  ],
  "core": [
    {
      "heading": "Bağıl ışıklılık",
      "body": "Bir rengin referans beyaza göre doğrusal ışık değeri. Önce sRGB kodu doğrusal bağıl ışıklılığa çevrilir. Açık rengin ışıklılığına 0,05 eklenerek koyu rengin aynı biçimde düzeltilmiş değerine bölünür. Normal metin için WCAG AA alt sınırı 4,5’e 1’dir."
    },
    {
      "heading": "Karşıtlık oranı",
      "body": "İki rengin düzeltilmiş ışıklılıkları arasındaki oran. Beyazın bağıl ışıklılığı 1’dir. Gri 119’un doğrusal ışıklılığı yaklaşık 0,1845 olur. 1,05 sayısını yaklaşık 0,2345’e böl. Sonuç yaklaşık 4,478’dir."
    },
    {
      "heading": "Gri kodu",
      "body": "Üç sRGB kanalına aynı sayının yazıldığı değer. Büyük metin için eşik 3’e 1, normal metin için 4,5’e 1 olarak alınır. Bu hesap tek renkli opak yazı ve düz beyaz zemin içindir. Yazı biçimi, gerçek punto ve dokulu bir arka plan ayrı inceleme gerektirir. Eşiğe uygunluk kararı oran yuvarlanmadan verilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Metnin gri kodu ayarını değiştirince “Karşıtlık oranı (bire göre)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Metnin gri kodu · 0 gri kodu",
        "predict": "Siyah yazı ile beyaz zemin için en yüksek oran nedir?",
        "do": "“Metnin gri kodu” ayarını 0 gri kodu olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Ölçülen oran = 21 / Normal metin AA eşiği = 4,5 / Büyük metin AA eşiği = 3. Beyaz zemin ve gri 0 için oran 21:1. Normal metin eşiği sağlanır.",
        "explain": "Formülde pay 1,05 ve payda 0,05 olduğu için sonuç 21’e 1’dir."
      },
      {
        "title": "Metnin gri kodu · 118 gri kodu",
        "predict": "118 gri kodunda normal metin eşiği hangi tarafta kalır?",
        "do": "“Metnin gri kodu” ayarını 118 gri kodu olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Ölçülen oran = 4,542225 / Normal metin AA eşiği = 4,5 / Büyük metin AA eşiği = 3. Beyaz zemin ve gri 118 için oran 4,542:1. Normal metin eşiği sağlanır.",
        "explain": "Bu tonun oranı yaklaşık 4,54’tür ve alt sınırı aşar."
      },
      {
        "title": "Metnin gri kodu · 119 gri kodu",
        "predict": "119 için büyük metin ölçütü geçilirken normal metin ölçütü neden geçilmez?",
        "do": "“Metnin gri kodu” ayarını 119 gri kodu olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Ölçülen oran = 4,478089 / Normal metin AA eşiği = 4,5 / Büyük metin AA eşiği = 3. Beyaz zemin ve gri 119 için oran 4,478:1. Normal metin eşiği sağlanmaz.",
        "explain": "Büyük metin için eşik 3’e 1, normal metin için 4,5’e 1 olarak alınır."
      }
    ]
  },
  "wow": [
    {
      "title": "Gri kodu",
      "body": "Siyah yazı ile beyaz zemin için en yüksek oran nedir? Formülde pay 1,05 ve payda 0,05 olduğu için sonuç 21’e 1’dir. Beyaz zemin ve gri 0 için oran 21:1. Normal metin eşiği sağlanır."
    },
    {
      "title": "AA eşiği",
      "body": "118 gri kodunda normal metin eşiği hangi tarafta kalır? Bu tonun oranı yaklaşık 4,54’tür ve alt sınırı aşar. Beyaz zemin ve gri 118 için oran 4,542:1. Normal metin eşiği sağlanır."
    },
    {
      "title": "Opaklık",
      "body": "119 için büyük metin ölçütü geçilirken normal metin ölçütü neden geçilmez? Büyük metin için eşik 3’e 1, normal metin için 4,5’e 1 olarak alınır. Beyaz zemin ve gri 119 için oran 4,478:1. Normal metin eşiği sağlanmaz."
    }
  ],
  "worked": {
    "prompt": "119 gri koduyla normal metin AA eşiği karşılanır mı?",
    "steps": [
      "Beyazın bağıl ışıklılığı 1’dir. Gri 119’un doğrusal ışıklılığı yaklaşık 0,1845 olur.",
      "1,05 sayısını yaklaşık 0,2345’e böl. Sonuç yaklaşık 4,478’dir."
    ],
    "result": "4,478 değeri 4,5’ten küçüktür. Bir ondalığa yuvarlamak uygunluk kararını değiştirmez."
  },
  "misconceptions": [
    {
      "myth": "4,478’i 4,5’e yuvarlamak yeterlidir.",
      "truth": "Erişilebilirlik eşiği yuvarlanmamış değerle karşılaştırılır ve bu gri sınırın altında kalır."
    },
    {
      "myth": "Eşik her metin boyunda aynıdır.",
      "truth": "Bu ölçütte normal metin ile büyük metnin alt sınırları ayrı tanımlanır."
    }
  ],
  "glossary": [
    {
      "term": "Bağıl ışıklılık",
      "definition": "Bir rengin referans beyaza göre doğrusal ışık değeri."
    },
    {
      "term": "Karşıtlık oranı",
      "definition": "İki rengin düzeltilmiş ışıklılıkları arasındaki oran."
    },
    {
      "term": "Gri kodu",
      "definition": "Üç sRGB kanalına aynı sayının yazıldığı değer."
    },
    {
      "term": "AA eşiği",
      "definition": "Bu karşılaştırmada kullanılan WCAG uygunluk düzeyinin alt sınırı."
    },
    {
      "term": "Opaklık",
      "definition": "Bir nesnenin arkasındakini örtme derecesi."
    }
  ],
  "bridge": {
    "body": "Bir tasarım sisteminde gövde ve büyük başlık renklerini değerlendirirken metnin hangi büyüklük ve kalınlık sınıfına girdiğini kaydet. Yalnız ekran görüntüsünün izlenimine dayanmak yerine bağıl ışıklılıkları hesapla.",
    "topics": [
      "Bağıl ışıklılık",
      "Karşıtlık oranı",
      "Gri kodu"
    ]
  },
  "quiz": [
    {
      "question": "Metnin gri kodu → 0 gri kodu. “Ölçülen oran” satırında hangi değeri bulursun?",
      "options": [
        "21:1",
        "4,542225:1",
        "4,478089:1"
      ],
      "answer": 0,
      "explanation": "Formülde pay 1,05 ve payda 0,05 olduğu için sonuç 21’e 1’dir. Beyaz zemin ve gri 0 için oran 21:1. Normal metin eşiği sağlanır."
    },
    {
      "question": "Beyaz Zeminde Gri Metnin Karşıtlığı örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Erişilebilirlik eşiği yuvarlanmamış değerle karşılaştırılır ve bu gri sınırın altında kalır.",
        "4,478’i 4,5’e yuvarlamak yeterlidir.",
        "Eşik her metin boyunda aynıdır."
      ],
      "answer": 0,
      "explanation": "Erişilebilirlik eşiği yuvarlanmamış değerle karşılaştırılır ve bu gri sınırın altında kalır. Bu hesap tek renkli opak yazı ve düz beyaz zemin içindir. Yazı biçimi, gerçek punto ve dokulu bir arka plan ayrı inceleme gerektirir. Eşiğe uygunluk kararı oran yuvarlanmadan verilir."
    },
    {
      "question": "Metnin gri kodu → 119 gri kodu. “Ölçülen oran” satırında hangi değeri bulursun?",
      "options": [
        "21:1",
        "4,478089:1",
        "4,542225:1"
      ],
      "answer": 1,
      "explanation": "Büyük metin için eşik 3’e 1, normal metin için 4,5’e 1 olarak alınır. Beyaz zemin ve gri 119 için oran 4,478:1. Normal metin eşiği sağlanmaz."
    }
  ],
  "next": [
    {
      "href": "dogrusal-isik-karisimi.html",
      "title": "Griyi Işıkta ve sRGB Kodunda Karıştırmak",
      "why": "Siyahla beyazın tam ortasını isteyen iki tasarımcı neden 128 ve 188 gibi farklı gri kodları bulur?"
    },
    {
      "href": "goruntu-satir-hizasi.html",
      "title": "Bir Piksel Satırında Hizalama ve Dolgu",
      "why": "Her pikseli üç bayt olan bir resimde bir sonraki satırın adresi neden her zaman üç çarpı genişlik kadar ilerlemez?"
    }
  ],
  "sources": [
    {
      "title": "W3C · Asgari karşıtlık ölçütünün yorumu",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      "note": "Normal ve büyük metnin farklı AA eşiklerini örnekler ve kararın yuvarlanmadan verileceğini açıklar."
    },
    {
      "title": "W3C · Bağıl ışıklılığın tanımı",
      "url": "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance",
      "note": "sRGB kanallarından doğrusal bağıl ışıklılığa geçişteki formülü verir."
    }
  ],
  "revision": "Aralık 2026"
};
