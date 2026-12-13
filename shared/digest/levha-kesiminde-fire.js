window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["levha-kesiminde-fire"] = {
  "predict": "Hangi yönde daha çok tam parça çıkar, kenarda nasıl bir şerit kalır?",
  "transfer": {
    "prompt": "Bir kartondan 5 × 3 cm boyutunda etiketler keseceksin. Kenarları kartona paralel tutarsan 10 × 6 cm ve 12 × 5 cm kartonların ikisinden de dört etiket çıkar mı?",
    "answer": "İlkinde uzun kenarları yatay tutarak iki sıra, iki sütun yerleştirebilirsin. İkincisinde her etiketi çevirip 3 cm’lik kenarları yan yana dizersen tek sırada dört tane sığar. Kesim payı yoksa ikisinde de artık kalmaz."
  },
  "slug": "levha-kesiminde-fire",
  "title": "Levha Yerleşiminde Kesim Firesi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı dikdörtgen parçayı doksan derece çevirmek levhadan alınan parça sayısını ne zaman değiştirir? Kenar ölçüleri tam parça sayısına aşağı yuvarlanır.",
  "hook": "Aynı dikdörtgen parçayı doksan derece çevirmek levhadan alınan parça sayısını ne zaman değiştirir? Yüksekliği 60 cm olan bir levhadan 24 × 18 cm dikdörtgenler kesilecek.",
  "bigIdea": "Kenar ölçüleri tam parça sayısına aşağı yuvarlanır. İki yön için satır ve sütun sayılarını ayrı çarpmak, yalnız alan bölmesinin sakladığı kenar artıklarını açığa çıkarır.",
  "story": [
    "Yüksekliği 60 cm olan bir levhadan 24 × 18 cm dikdörtgenler kesilecek. Levhanın enini seç. Bir düzende bütün parçaların uzun kenarı yatay, öbüründe düşey. Her düzen kendi içinde paralel satırlardan oluşuyor. Dar levhada bir parçayı çevirmek iki satır düzenini nasıl etkiler?",
    "Ahşap damar yönü parçayı döndürmeyi engelliyorsa bir tasarımcı hangi ölçüyü değiştirerek kesim firesini azaltmayı deneyebilir? Testere izi ve kusurlar sıfır kabul edilir. Yalnız iki tek yönlü dizilim denenir. Karışık yönlü bir yerleşimin veya farklı kesim planının daha iyi olması mümkündür. En doksan altıya ulaştığında hangi yerleşim daha çok parça verir?"
  ],
  "core": [
    {
      "heading": "Fire",
      "body": "İstenen parçaya dönüşmeyen malzeme alanı. Kenar ölçüleri tam parça sayısına aşağı yuvarlanır. İki yön için satır ve sütun sayılarını ayrı çarpmak, yalnız alan bölmesinin sakladığı kenar artıklarını açığa çıkarır.",
      "formula": "Uzun kenar yatayken sayı = ⌊en/24⌋ × ⌊60/18⌋. Düşeyken sayı = ⌊en/18⌋ × ⌊60/24⌋."
    },
    {
      "heading": "Aynı alanda farklı yerleşim",
      "body": "Bir yönün ek sütun kazancı diğer yöndeki satır kaybını kapatmaya yetmeyebilir. Tam sayı koşulu sonucu değiştirir. En 72 cm ise yatay düzende 3 sütun × 3 satır = 9 parça, düşey düzende 4 sütun × 2 satır = 8 parça çıkar. Levha alanları iki durumda aynıdır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Testere izi ve kusurlar sıfır kabul edilir. Yalnız iki tek yönlü dizilim denenir. Karışık yönlü bir yerleşimin veya farklı kesim planının daha iyi olması mümkündür. Damar, desen veya kullanım gereği parçanın dönüşünü sınırlayan koşul."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Levha Yerleşiminde Kesim Firesi grafiğine dön</a>. Yatay eksen levha eni (cm), düşey eksen parça. Kesikli çizgi Uzun kenar düşey durumunu gösterir.",
    "experiments": [
      {
        "title": "Dar levhada iki yön",
        "predict": "Dar levhada bir parçayı çevirmek iki satır düzenini nasıl etkiler?",
        "do": "“Levha eni” sürgüsünde 48 cm değerini seç. Uzun kenar yatay ile Uzun kenar düşey satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Levha eni 48 cm değerinde Uzun kenar yatay için 6 parça, Uzun kenar düşey için 4 parça okunur.",
        "explain": "Kısa kenarı düşey çevirmek daha çok satır verir, fakat sütun sayısı da eni ayrı böldüğü için ayrıca kontrol edilir."
      },
      {
        "title": "Aynı alanda farklı yerleşim",
        "predict": "Yetmiş iki santimde alan aynıyken sonuç neden bir parça ayrılır?",
        "do": "“Levha eni” sürgüsünde 72 cm değerini seç. Uzun kenar yatay ile Uzun kenar düşey satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Levha eni 72 cm değerinde Uzun kenar yatay için 9 parça, Uzun kenar düşey için 8 parça okunur.",
        "explain": "Bir yönün ek sütun kazancı diğer yöndeki satır kaybını kapatmaya yetmeyebilir. Tam sayı koşulu sonucu değiştirir."
      },
      {
        "title": "Geniş levhanın son satırı",
        "predict": "En doksan altıya ulaştığında hangi yerleşim daha çok parça verir?",
        "do": "“Levha eni” sürgüsünde 96 cm değerini seç. Uzun kenar yatay ile Uzun kenar düşey satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Levha eni 96 cm değerinde Uzun kenar yatay için 12 parça, Uzun kenar düşey için 10 parça okunur.",
        "explain": "Doksan altı santimde yatay dört sütun ve üç satırla on iki parça alınır. Düşey iki satırda on parça verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Dar levhada iki yön",
      "body": "Kısa kenarı düşey çevirmek daha çok satır verir, fakat sütun sayısı da eni ayrı böldüğü için ayrıca kontrol edilir. Uzun kenar yatay için 6 parça, Uzun kenar düşey için 4 parça okunur."
    },
    {
      "title": "Aynı alanda farklı yerleşim",
      "body": "Bir yönün ek sütun kazancı diğer yöndeki satır kaybını kapatmaya yetmeyebilir. Tam sayı koşulu sonucu değiştirir. Uzun kenar yatay için 9 parça, Uzun kenar düşey için 8 parça okunur."
    },
    {
      "title": "Geniş levhanın son satırı",
      "body": "Doksan altı santimde yatay dört sütun ve üç satırla on iki parça alınır. Düşey iki satırda on parça verir. Uzun kenar yatay için 12 parça, Uzun kenar düşey için 10 parça okunur."
    }
  ],
  "worked": {
    "title": "Aynı alanda farklı yerleşim",
    "prompt": "Yüksekliği 60 cm olan bir levhadan 24 × 18 cm dikdörtgenler kesilecek. Levhanın enini seç. Bir düzende bütün parçaların uzun kenarı yatay, öbüründe düşey. Her düzen kendi içinde paralel satırlardan oluşuyor. Levha eni 72 cm için Uzun kenar yatay ve Uzun kenar düşey değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Levha eni 72 cm için iki durumu aynı birimle yaz. Uzun kenar yatayken sayı = ⌊en/24⌋ × ⌊60/18⌋. Düşeyken sayı = ⌊en/18⌋ × ⌊60/24⌋.",
      "En 72 cm ise yatay düzende 3 sütun × 3 satır = 9 parça, düşey düzende 4 sütun × 2 satır = 8 parça çıkar. Levha alanları iki durumda aynıdır.",
      "Çizelgenin 72 cm satırında hesabı denetle. Uzun kenar yatay için 9 parça, Uzun kenar düşey için 8 parça okunur."
    ],
    "result": "Uzun kenar yatay için 9 parça, Uzun kenar düşey için 8 parça okunur. Bir yönün ek sütun kazancı diğer yöndeki satır kaybını kapatmaya yetmeyebilir. Tam sayı koşulu sonucu değiştirir."
  },
  "misconceptions": [
    {
      "myth": "Alanları bölmek her zaman tam kesim sayısını verir.",
      "truth": "Parçaların en ve boy olarak sığması ayrı koşullardır, kenarlarda kullanılamayan şerit kalabilir."
    },
    {
      "myth": "İki yönü denemek en iyi kesim planını kanıtlar.",
      "truth": "Burada karışık yönlü yerleşimler ve başka kesim düzenleri taranmadı."
    }
  ],
  "glossary": [
    {
      "term": "Fire",
      "definition": "İstenen parçaya dönüşmeyen malzeme alanı."
    },
    {
      "term": "Yerleşim",
      "definition": "Kesilecek parçaların hammadde üzerindeki konum düzeni."
    },
    {
      "term": "Tam parça",
      "definition": "Kenar ölçülerinin ikisini de sağlayan tek ürün."
    },
    {
      "term": "Kesim izi",
      "definition": "Kesici takımın işlem sırasında kaldırdığı dar malzeme şeridi."
    },
    {
      "term": "Yön kısıtı",
      "definition": "Damar, desen veya kullanım gereği parçanın dönüşünü sınırlayan koşul."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Ahşap damar yönü parçayı döndürmeyi engelliyorsa bir tasarımcı hangi ölçüyü değiştirerek kesim firesini azaltmayı deneyebilir? Testere izi ve kusurlar sıfır kabul edilir. Yalnız iki tek yönlü dizilim denenir. Karışık yönlü bir yerleşimin veya farklı kesim planının daha iyi olması mümkündür."
    ],
    "topics": [
      "Fire",
      "Tam parça",
      "Yön kısıtı"
    ]
  },
  "quiz": [
    {
      "question": "Hangi hesap tek yönlü yerleşimde geçerli parça sayısını verir?",
      "options": [
        "Tam sütun sayısı × tam satır sayısı",
        "İki kenar oranının toplamı",
        "Levha alanına en yakın tam sayı"
      ],
      "answer": 0,
      "explanation": "Kenar ölçüleri tam parça sayısına aşağı yuvarlanır. İki yön için satır ve sütun sayılarını ayrı çarpmak, yalnız alan bölmesinin sakladığı kenar artıklarını açığa çıkarır. Bir yönün ek sütun kazancı diğer yöndeki satır kaybını kapatmaya yetmeyebilir. Tam sayı koşulu sonucu değiştirir."
    },
    {
      "question": "Levha Yerleşiminde Kesim Firesi örneğinde Levha eni 48 cm iken “Uzun kenar düşey” için hangi değer elde edilir?",
      "options": [
        "4 parça",
        "6 parça",
        "10 parça"
      ],
      "answer": 0,
      "explanation": "Uzun kenar yatayken sayı = ⌊en/24⌋ × ⌊60/18⌋. Düşeyken sayı = ⌊en/18⌋ × ⌊60/24⌋. Uzun kenar yatay için 6 parça, Uzun kenar düşey için 4 parça okunur."
    },
    {
      "question": "Levha Yerleşiminde Kesim Firesi örneğinde Levha eni 96 cm iken “Uzun kenar yatay” için hangi değer elde edilir?",
      "options": [
        "12 parça",
        "18 parça",
        "30 parça"
      ],
      "answer": 0,
      "explanation": "Uzun kenar yatayken sayı = ⌊en/24⌋ × ⌊60/18⌋. Düşeyken sayı = ⌊en/18⌋ × ⌊60/24⌋. Uzun kenar yatay için 12 parça, Uzun kenar düşey için 10 parça okunur."
    }
  ],
  "next": [
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın fire kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın fire kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yapı malzemesinin yeniden kullanımı",
      "url": "https://www.epa.gov/smm/best-practices-reducing-reusing-and-recycling-construction-and-demolition-materials",
      "note": "Yapı parçasının sökülmesi, yeniden kullanılması ve malzeme kaybının azaltılmasını anlatır."
    },
    {
      "title": "EPA · Malzeme yönetimi sıralaması",
      "url": "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
      "note": "Kaynağında azaltma, tekrar kullanım ve geri dönüşüm arasındaki işlev farklarını açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
