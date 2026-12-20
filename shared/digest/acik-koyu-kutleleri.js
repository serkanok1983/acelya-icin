window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["acik-koyu-kutleleri"] = {
  "slug": "acik-koyu-kutleleri",
  "title": "Açık ve koyu kütleleri saymak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı dört koyu karo neden bir desende daha hareketli görünüyor? Deseni değiştirmeden sınırları say. Sonra işaretleri açarak dört düzeni karşılaştır.",
  "hook": "Aynı dört koyu karo neden bir desende daha hareketli görünüyor? Bir mozaik ustası dört koyu, dört açık taş getirdi. Önce taşları dama tahtası gibi dizdi. Sonra bütün koyuları solda topladı. Gözüne çarpan değişikliği sayıyla anlatmayı dene.",
  "predict": "Koyu karolar solda toplanınca kaç birim kenar farklı tonları ayıracak?",
  "transfer": {
    "prompt": "İki tonun yerini tümüyle değiştirirsen açık ve koyu arasındaki sınır nasıl değişir?",
    "answer": "Önceden farklı olan komşular yine farklı, aynı olanlar yine aynı kalır. Bu nedenle her ortak sınırın yeri ve uzunluğu korunur."
  },
  "bigIdea": "Koyu alanın yüzdesi ne kadar yer kaplandığını söyler. Farklı tonların paylaştığı sınırın uzunluğunu bulmak için taşların nasıl komşu olduğuna bakmalısın.",
  "story": [
    "Bir kitap kapağı için sekiz eş karodan asimetrik bir işaret tasarlanıyor. Tasarımcıya verilen koyu mürekkep miktarı sabit. Bu yüzden karoların dördü koyu kalacak. İki yerleşimde yalnız içte, açık bir karoyu koyu komşusundan ayıran tam kenarları say.",
    "“İki sıra, dört sütun. Üst sıra koyu-açık-koyu-açık, alt sıra bunun tersi.” “İki sıra, dört sütun. Her sırada soldaki iki kare koyu, sağdaki iki kare açık.” Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür. Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
  ],
  "core": [
    {
      "heading": "Kütle",
      "body": "Bitişik ve benzer ton alanlarının görsel olarak birleşen bütünü. Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur. Her iç sınırda ton değiştiği için on birim kenar açık ve koyu kütleler arasında kalır."
    },
    {
      "heading": "Komşuluk",
      "body": "Burada iki karonun tam bir kenarı paylaşma ilişkisi. Gruplanmış yerleşimde yalnız orta sütun sınırındaki iki birim kenar zıt tonları ayırır. Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür."
    },
    {
      "heading": "Alan oranı",
      "body": "Bir tona ayrılan toplam alanın bütün yüzey içindeki payı. Yeni sırada koyu-koyu-koyu-açık-açık dizisini soldan sağa tara. Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
    },
    {
      "heading": "Ortak kenarı iki kez sayma",
      "body": "Her karonun yalnız solundaki ve üstündeki komşuyu kontrol et. Böylece iki karonun ortak kenarına yalnızca bir kez uğrarsın. Köşede değen iki karonun ortak kenar uzunluğu sıfırdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni bir örnekte kütle</strong>",
        "Bir sıra boyunca beş karo koyu-açık-koyu-açık-koyu diziliyor. Üç koyu karoyu sola toplarsan kaç zıt iç kenar kalır?",
        "İlk sırada dört komşu çiftin her biri farklı tondadır.",
        "Yeni sırada koyu-koyu-koyu-açık-açık dizisini soldan sağa tara.",
        "Koyu alan üç karoda kalır. Zıt tonlar yalnız üçüncü ve dördüncü karolar arasında buluşur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ton-sinirlari\">Kaç kenar renk değiştiriyor?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kaç kenar renk değiştiriyor?",
        "id": "deney-ton-sinirlari",
        "predict": "Aynı miktarda siyahla iki farklı sınır uzunluğu elde edebilir misin?",
        "do": "Deseni değiştirmeden sınırları say. Sonra işaretleri açarak dört düzeni karşılaştır.",
        "observe": "Damalı düzende on, yatay şeritlerde dört ve iki blokta iki sınır var.",
        "explain": "Bütün taşlar eşit büyüklükte. Farklı boylarda taşlar kullanırsan kenar sayısı yerine ortak kenarların uzunluklarını toplaman gerekir."
      },
      {
        "title": "Damalı yerleşim",
        "predict": "Dört açık ve dört koyu kareyi yeniden dizerken alan oranını koruyup açık-koyu sınırını ne kadar değiştirebilirsin?",
        "do": "“Damalı yerleşim” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur.",
        "explain": "Her iç sınırda ton değiştiği için on birim kenar açık ve koyu kütleler arasında kalır.",
        "id": "deney-damali-yerlesim-ilk-okuma"
      },
      {
        "title": "İki bitişik kütle",
        "predict": "“İki bitişik kütle” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur.",
        "do": "“İki bitişik kütle” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Gruplanmış yerleşimde yalnız orta sütun sınırındaki iki birim kenar zıt tonları ayırır.",
        "explain": "Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür.",
        "id": "deney-iki-bitisik-kutle-karsilastirma"
      },
      {
        "title": "Alan oranı",
        "predict": "Aynı tonlu iki kare arasındaki sınırı da sayarsan iki yerleşimdeki komşuluk sayısı değişir mi?",
        "do": "İki sıranın üçer yatay komşuluğunu ve sütunların dört dikey komşuluğunu tonları görmezden gelerek say.",
        "observe": "Her iki düzende toplam on komşu çift vardır. Yerleşim değişince bu on çiftten kaçının ton bakımından karşıt olduğu değişir.",
        "explain": "Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık.",
        "id": "deney-alan-orani-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Damalı yerleşim",
      "body": "Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur. Her iç sınırda ton değiştiği için on birim kenar açık ve koyu kütleler arasında kalır."
    },
    {
      "title": "İki bitişik kütle",
      "body": "Gruplanmış yerleşimde yalnız orta sütun sınırındaki iki birim kenar zıt tonları ayırır. Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
    }
  ],
  "worked": {
    "title": "İki sıra, on karşılaşma",
    "prompt": "İki sıra ve dört sütunluk bir damada kaç tam kenarda ton değişir?",
    "steps": [
      "Bir sırada dört taş arasında üç geçiş var.",
      "İki sıradaki yatay geçişler toplam altı eder.",
      "İki sıra arasındaki dört kenarı da ekle."
    ],
    "result": "Toplam on sınır var. Soldaki iki sütunu koyu yaparsan geriye iki sınır kalır."
  },
  "misconceptions": [
    {
      "myth": "Sınır uzunluğu azalırsa koyu mürekkep alanı da aynı oranda azalır.",
      "truth": "Her iç sınırda ton değiştiği için on birim kenar açık ve koyu kütleler arasında kalır. Koyu alan üç karoda kalır. Zıt tonlar yalnız üçüncü ve dördüncü karolar arasında buluşur."
    },
    {
      "myth": "Köşeden temas eden her kare çifti bir tam kenar oluşturur.",
      "truth": "Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür. Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
    }
  ],
  "glossary": [
    {
      "term": "Kütle",
      "definition": "Bitişik ve benzer ton alanlarının görsel olarak birleşen bütünü."
    },
    {
      "term": "Komşuluk",
      "definition": "Burada iki karonun tam bir kenarı paylaşma ilişkisi."
    },
    {
      "term": "Alan oranı",
      "definition": "Bir tona ayrılan toplam alanın bütün yüzey içindeki payı."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Kütle",
      "Komşuluk",
      "Alan oranı"
    ],
    "body": [
      "“Açık ve koyu kütleleri saymak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir sıra boyunca beş karo koyu-açık-koyu-açık-koyu diziliyor. Üç koyu karoyu sola toplarsan kaç zıt iç kenar kalır? Yeni sırada koyu-koyu-koyu-açık-açık dizisini soldan sağa tara. Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
    ]
  },
  "quiz": [
    {
      "question": "İki koyu karo yalnız köşede değiyorsa kaç tam kenar paylaşır?",
      "options": [
        "Bir",
        "Sıfır",
        "İki"
      ],
      "answer": 1,
      "explanation": "Nokta teması bir kenar boyunca süren komşuluk oluşturmaz."
    },
    {
      "question": "Bitişik ve benzer ton alanlarının görsel olarak birleşen bütünü. Bu tanım hangi terime ait?",
      "options": [
        "Komşuluk",
        "Alan oranı",
        "Kütle"
      ],
      "answer": 2,
      "explanation": "Kütle bu örnekte şöyle izlenebilir: Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur."
    },
    {
      "question": "Bir sıra boyunca beş karo koyu-açık-koyu-açık-koyu diziliyor. Üç koyu karoyu sola toplarsan kaç zıt iç kenar kalır?",
      "options": [
        "Koyu alan üç karoda kalır. Zıt tonlar yalnız üçüncü ve dördüncü karolar arasında buluşur.",
        "Köşeden temas eden her kare çifti bir tam kenar oluşturur.",
        "Sınır uzunluğu azalırsa koyu mürekkep alanı da aynı oranda azalır."
      ],
      "answer": 0,
      "explanation": "İlk sırada dört komşu çiftin her biri farklı tondadır. Yeni sırada koyu-koyu-koyu-açık-açık dizisini soldan sağa tara."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "National Gallery of Art · Renk",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı dört koyu karo neden bir desende daha hareketli görünüyor?",
    "intro": "Bir mozaik ustası dört koyu, dört açık taş getirdi. Önce taşları dama tahtası gibi dizdi. Sonra bütün koyuları solda topladı. Gözüne çarpan değişikliği sayıyla anlatmayı dene.",
    "lens": "Önce koyu karoları say. Hareket durunca açıkla koyunun buluştuğu tam kenarları izle.",
    "practice": "Karoları topla",
    "takeaway": "Koyu alanın yüzdesi ne kadar yer kaplandığını söyler. Farklı tonların paylaştığı sınırın uzunluğunu bulmak için taşların nasıl komşu olduğuna bakmalısın."
  },
  "moments": {
    "Yalnız çizim": {
      "at": 490,
      "question": "İlk sıra yer değiştirdiğinde koyu karo sayısı azaldı mı?",
      "description": "Koyuların ikisi üstte, ikisi altta. Araya boşluk girmesi kapladıkları toplam alanı değiştirmiyor."
    },
    "Kılavuzları göster": {
      "at": 490,
      "question": "Üstte hangi numaralar artık yan yana duruyor?",
      "description": "1 ve 3 numaralı koyu karolar solda buluştu. Alt sıradaki 6 ve 8 henüz birleşmedi."
    }
  }
};
