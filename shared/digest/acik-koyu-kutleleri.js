window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["acik-koyu-kutleleri"] = {
  "slug": "acik-koyu-kutleleri",
  "title": "Açık ve koyu kütleleri saymak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kitap kapağı için sekiz eş karodan asimetrik bir işaret tasarlanıyor. Dört açık ve dört koyu kareyi yeniden dizerken alan oranını koruyup açık-koyu sınırını ne kadar değiştirebilirsin?",
  "hook": "Bir kitap kapağında sekiz karo var. Koyu mürekkebi artırmadan dört küçük lekeyi tek parça gibi gösterebilir misin? Gözün dağınık lekelerle tek bir yüzey arasında nasıl bir fark görüyor?",
  "predict": "Koyu karolar solda toplanınca kaç birim kenar farklı tonları ayıracak?",
  "transfer": {
    "prompt": "Dört karelik bir pencerenin iki camını koyu filmle kaplayacaksın. Camlar iki sıra ve iki sütun hâlinde. Hangi yerleşimde en uzun açık-koyu sınırını elde edersin?",
    "answer": "Koyu camları çapraz köşelere yerleştir. Böylece dört iç kenarın hepsi farklı tonları ayırır. İki koyu camı aynı sıraya alırsan içeride yalnız iki kenarda ton değişir."
  },
  "bigIdea": "Bir karo kenarını birim al. İki sırada yan yana duran karoların altı ortak kenarı, alt alta duranların dört ortak kenarı var. Yalnız iki farklı tonu ayıran kenarları sayarsan <strong>açıkla koyu arasındaki sınırı</strong> ölçersin. Karoların yerini değiştirince alan sabit kalsa da bu uzunluk değişebilir.",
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
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Damalı yerleşim · ilk okuma",
        "predict": "Dört açık ve dört koyu kareyi yeniden dizerken alan oranını koruyup açık-koyu sınırını ne kadar değiştirebilirsin?",
        "do": "“Damalı yerleşim” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur.",
        "explain": "Her iç sınırda ton değiştiği için on birim kenar açık ve koyu kütleler arasında kalır."
      },
      {
        "title": "İki bitişik kütle · karşılaştırma",
        "predict": "“İki bitişik kütle” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Damalı yerleşimde içteki altı yatay komşuluk ile dört dikey komşuluğun tamamı zıt tonları buluşturur.",
        "do": "“İki bitişik kütle” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Gruplanmış yerleşimde yalnız orta sütun sınırındaki iki birim kenar zıt tonları ayırır.",
        "explain": "Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür."
      },
      {
        "title": "Alan oranı · sınır",
        "predict": "Aynı tonlu iki kare arasındaki sınırı da sayarsan iki yerleşimdeki komşuluk sayısı değişir mi?",
        "do": "İki sıranın üçer yatay komşuluğunu ve sütunların dört dikey komşuluğunu tonları görmezden gelerek say.",
        "observe": "Her iki düzende toplam on komşu çift vardır. Yerleşim değişince bu on çiftten kaçının ton bakımından karşıt olduğu değişir.",
        "explain": "Bu sayı yalnız eş uzunluktaki yatay ve dikey iç kenarları kapsar. Köşeden değen karoları, dış çerçeveyi ve izleyicinin dikkatini nereye yönelttiğini aynı hesaba katmadık."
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
    "title": "Yeni bir örnekte kütle",
    "prompt": "Bir sıra boyunca beş karo koyu-açık-koyu-açık-koyu diziliyor. Üç koyu karoyu sola toplarsan kaç zıt iç kenar kalır?",
    "steps": [
      "İlk sırada dört komşu çiftin her biri farklı tondadır.",
      "Yeni sırada koyu-koyu-koyu-açık-açık dizisini soldan sağa tara."
    ],
    "result": "Koyu alan üç karoda kalır. Zıt tonlar yalnız üçüncü ve dördüncü karolar arasında buluşur."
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
      "question": "“Damalı yerleşim” ile “İki bitişik kütle” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Sınır uzunluğu azalırsa koyu mürekkep alanı da aynı oranda azalır",
        "Gruplanmış yerleşimde yalnız orta sütun sınırındaki iki birim kenar zıt tonları ayırır.",
        "Köşeden temas eden her kare çifti bir tam kenar oluşturur"
      ],
      "answer": 1,
      "explanation": "Dört koyu karo yan yana tek kütleye dönüşür. Koyu alan oranı iki yerleşimde de sekizde dörttür."
    },
    {
      "question": "Bitişik ve benzer ton alanlarının görsel olarak birleşen bütünü Bu tanım hangi terime ait?",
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
  "revision": "Aralık 2026"
};
