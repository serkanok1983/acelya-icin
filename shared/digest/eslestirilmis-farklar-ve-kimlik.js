window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["eslestirilmis-farklar-ve-kimlik"] = {
  "slug": "eslestirilmis-farklar-ve-kimlik",
  "predict": "Seçtiğin eşleştirmede D’nin ilk puanının karşısına kimin son puanı gelecek? Bu satırdaki fark kaç olacak?",
  "transfer": {
    "prompt": "İkinci sınavda D yok, yeni öğrenci E var. Yine iki sınıf ortalamasını çıkarıp kişi başına gelişim diyebilir misin?",
    "answer": "İki sınıfın ortalamasını karşılaştırabilirim. Gelişimi ölçmek için iki sınava da giren öğrencileri eşleştirmeli, D ve E’yi nasıl ele aldığımı belirtmeliyim."
  },
  "title": "Eşleştirilmiş Farklarda Kayıt Kimliği",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Sınıfın ortalaması doğruyken herkesin karnesi yanlış olabilir mi? İkinci listeyi bir satır kaydır. Harfleri eşleştirip D’nin farkına bak.",
  "hook": "Sınıfın ortalaması doğruyken herkesin karnesi yanlış olabilir mi? İki sınavın sonuçları ayrı kâğıtlarda. Birinde ilk öğrenci A, diğerinde B. Kâğıtları yan yana koyup ilk satırdaki iki puanı çıkarırsan kimin gelişimini ölçersin?",
  "bigIdea": "İki listenin toplamları sıradan etkilenmez. Bireysel farkları ve farkların yayılımını yorumlamak için her kişinin iki kaydını aynı kimlikle birleştirmen gerekir.",
  "story": [
    "İlk dosyada A, B, C, D sırasına karşılık 10, 15, 20 ve 25 puan var. İkinci dosya 12, 17, 22 ve 27 puanla geliyor. Her iki dosya da aynı sıradaysa D’nin farkı 27 − 25 = 2 puan. Rakamların yanına harfleri de yaz. Her biri, öğrencinin iki sınavda da kullandığı değişmez kimlik olsun.",
    "Şimdi ikinci dosyanın en üst satırını en alta taşı. Son satır hâlâ D ile başlıyor, fakat karşısında A’nın 12 puanı var. D’nin düştüğünü sanmak kolay. Bunu ele veren ayrıntı puanın büyüklüğü değil, yanındaki A harfi."
  ],
  "core": [
    {
      "heading": "İki ölçümü birleştiren anahtar",
      "body": "İsimler aynı yazılabilir, satırlar sıralanabilir. Tekil bir öğrenci numarası iki dosyadaki doğru kayıtları bulmanı sağlar. İlk sınavla son sınavı ayırmak için ölçüm tarihini de denetle."
    },
    {
      "heading": "Ortalama neden susuyor?",
      "body": "İlk puanların toplamı 70, son puanlarınki 78. İkinci sütunu hangi sıraya koyarsan koy, her puanı tam bir kez kullandığında dört farkın toplamı 78 − 70 = 8 kalır. Öğrenci başına ortalama artış 2 puandır."
    },
    {
      "heading": "Dağılım değişince",
      "body": "Gerçek eşlerde dört fark da +2. Bir satır kayınca farklar +7, +7, +7 ve −13 olur. En büyük farktan en küçüğünü çıkar. Açıklık 0’dan 20 puana çıkıyor. Bu kadar büyük bir sıçrama dosyayı yeniden incelemek için bir nedendir."
    },
    {
      "heading": "Toplamın sakladığı yanlışlık",
      "body": "Birinci puanların hepsini birer kez çıkarıp ikinci puanların hepsini birer kez ekliyorsun. Sırayı değiştirsen de iki toplam arasındaki fark değişmez. Tek bir kartı iki defa kullandığında ise bu güvence ortadan kalkar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Sütunu üç satır kaydır</strong>",
        "A’nın karşısına D’nin son puanını getirirsen ortalama ve açıklık ne olur?",
        "İkinci sütunda sıra D, A, B, C ve puanlar 27, 12, 17, 22 olur.",
        "İlk satırda 27 − 10 = 17 bulursun. Öbür üç satırın her birinde fark −3’tür.",
        "Farklar toplamı 17 − 3 − 3 − 3 = 8. En büyük farkla en küçük farkın arası 17 − (−3) = 20 puandır.",
        "Ortalama +2 puanda kalır, açıklık 20 puandır. Hiçbir satırda iki harf eşleşmez."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#es-kartlari\">Kartları yeniden sırala</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kartları yeniden sırala",
        "id": "deney-es-kartlari",
        "predict": "Sınıfın ortalama kazancı doğru çıkıyorsa her öğrencinin iki puanı doğru eşleşmiş midir?",
        "do": "İkinci listeyi bir satır kaydır. Harfleri eşleştirip D’nin farkına bak.",
        "observe": "Kırmızı çizgi D’yi kendi kartına bağlayınca −10 yerine +2 çıkar.",
        "explain": "Fark sütunundaki her satır soldaki öğrenciye aittir. Harf eşleştirmesi açıkken sağdaki doğru karta çizgiyi izleyerek ulaş."
      },
      {
        "id": "deney-dogru-esler",
        "title": "Aynı harfi bul",
        "predict": "Her iki sütunda da harfleri A’dan D’ye sıralarsan farkların en büyüğü ile en küçüğü arasında kaç puan olur?",
        "do": "Kaydırmayı 0 satıra getir. İlk ve son puanların yanındaki harfleri karşılaştır.",
        "observe": "A, B, C ve D için son puan ilkinden 2 fazla. En büyük ve en küçük fark aynı, açıklık sıfır.",
        "explain": "Her öğrenci kendi puanıyla eşleşti. Dört öğrencinin eşit artış göstermesi bu örneğin özelliğidir."
      },
      {
        "id": "deney-kaymis-sutunun-farklari",
        "title": "A’nın kartı nereye gitti?",
        "predict": "Bir satır kaydırırsan 12 puan hangi ilk puanın karşısına gelir?",
        "do": "Kaydırmayı 1 satıra getir. A’nın son puanını ve aynı satırdaki ilk sınav harfini bul.",
        "observe": "D’nin 25 puanı A’nın 12 puanıyla yan yana. Üç satır +7, son satır −13 gösteriyor.",
        "explain": "Son satır iki kişiyi birleştirdiği için −13’ü bir öğrencinin kaybı sayamazsın. Harfler hatanın kaynağını gösteriyor."
      },
      {
        "id": "deney-ortalamada-sakli-hata",
        "title": "Aynı açıklık, farklı hata",
        "predict": "Bir ve iki satır kaydırdığında açıklık aynıysa satır farkları da aynı mı kalır?",
        "do": "Önce 1, ardından 2 satırı seç. Her iki durumda da en büyük ve en küçük sayıyı işaretle.",
        "observe": "İki satır kaydırınca +12, +12, −8 ve −8 elde edilir. Açıklık iki ayarda da 20, ortalama yine +2.",
        "explain": "Açıklık yalnızca iki uç arasındaki mesafeyi saklar. Ortalamanın ve açıklığın eşitliği hangi öğrencinin hangi puanı aldığını doğrulamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir kayıt eksilirse",
      "body": "A’nın 12 puanını kaybedersen son sütunda artık üç puan kalır. Toplamların farkını dörde bölmek aynı dört kişideki ortalama değişimi vermez. Önce hangi kayıtların eşlenebildiğini belirt."
    },
    {
      "title": "Aynı sıralama tuzağı",
      "body": "İki listeyi ayrı ayrı küçükten büyüğe dizersen ilk sırada her iki sınavın en düşük puanı bulunur. O iki puanı alanların aynı kişi olup olmadığını hâlâ bilemezsin."
    },
    {
      "title": "Hata iz bırakmayabilir",
      "body": "İki öğrencinin son puanları da 17 ise kartlarını değiştirmen farkları etkilemez. Sayısal denetimden geçen bir listede bile kimlik denetimi gerekir."
    }
  ],
  "worked": {
    "title": "D’nin kaybolan on puanı",
    "prompt": "D önce 20, sonra 22 aldı. Son listede onun hizasına A’nın 10 puanı geldi. Bu karışıklığı ortalamadan anlayabilir misin?",
    "steps": [
      "İlk toplam 8 + 12 + 16 + 20 = 56 puan.",
      "Son toplam 10 + 14 + 18 + 22 = 64 puan.",
      "Sınıfın ortalama kazancı (64 − 56)/4 = 2 puan."
    ],
    "result": "Satır hesabı D’ye 10 − 20 = −10 yazar. Doğru fark +2’dir. Ortalama iki durumda da +2 çıkar."
  },
  "misconceptions": [
    {
      "myth": "Ortalama artış doğruysa dosyalar doğru eşleştirilmiştir.",
      "truth": "Bütün son puanlar birer kez kullanıldığında ortalama korunur. Dört satırın dördü de yanlış eşleşmiş olabilir."
    },
    {
      "myth": "Büyük bir fark gördüğümde satırı silebilirim.",
      "truth": "Önce öğrencinin numarasını, tarihi ve asıl kayıtları doğrula. Gerçek bir değişim de sıra dışı olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Eşli gözlem",
      "definition": "Aynı birimde iki zamanda ya da iki koşulda yapılan ölçüm çifti."
    },
    {
      "term": "İç fark",
      "definition": "Bir kişinin iki ölçümünün yönlü farkı."
    },
    {
      "term": "Marjinal ortalama",
      "definition": "Eşlerin kimliğinden bağımsız olarak tek sütunun ortalaması."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Farkların varyansı, iki ölçümün varyansları toplamından kovaryanslarının iki katı çıkarılarak bulunur. Sıralama tek tek sütunların varyansını korur ama eşler arasındaki kovaryansı değiştirebilir. Bu yüzden eşleşme hatası ortalamayı değiştirmese de ortalama fark için hesaplanan standart hatayı değiştirebilir."
    ],
    "topics": [
      "Eşli gözlem",
      "İç fark",
      "Marjinal ortalama"
    ]
  },
  "quiz": [
    {
      "question": "Listeyi kaydırınca hangi sonucun aynı kalması gerekir?",
      "options": [
        "Her öğrencinin farkı",
        "Farkların en büyüğü",
        "Son puanların toplamı"
      ],
      "answer": 2,
      "explanation": "Her puan bir kez yer aldığı için sıralama toplamı değiştirmez."
    },
    {
      "question": "Sıfır kaydırmada farkların açıklığı kaçtır?",
      "options": [
        "Sıfır puan",
        "İki puan",
        "Sekiz puan"
      ],
      "answer": 0,
      "explanation": "Doğru sırada her fark iki puandır. En büyük ve küçük fark birbirine eşittir."
    },
    {
      "question": "Kimlikler belirsizken hangi sav desteklenmez?",
      "options": [
        "Birinci sütun toplamının 70 olduğu",
        "Her kişinin iki puan ilerlediği",
        "İkinci sütun toplamının 78 olduğu"
      ],
      "answer": 1,
      "explanation": "Marjinal toplamları bilmek tek bir kişinin önceki ve sonraki ölçümünü eşleştirmeye yetmez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Eşli gözlem ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "İç fark yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Paired observations",
      "note": "Eşleştirilmiş gözlemler arasındaki farkların nasıl incelendiğini açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
      "title": "NIST · Measures of Scale",
      "note": "Yayılım ölçülerinin aykırı değerlere duyarlılığını karşılaştırır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sınıfın ortalaması doğruyken herkesin karnesi yanlış olabilir mi?",
    "intro": "İki sınavın sonuçları ayrı kâğıtlarda. Birinde ilk öğrenci A, diğerinde B. Kâğıtları yan yana koyup ilk satırdaki iki puanı çıkarırsan kimin gelişimini ölçersin?",
    "lens": "A’nın kartını sondaki yerine kadar izle. D’nin ilk puanından başlayan çizginin hangi harfe ulaştığını denetle.",
    "practice": "Öğrencinin iki puanını bul",
    "takeaway": "İki listenin toplamları sıradan etkilenmez. Bireysel farkları ve farkların yayılımını yorumlamak için her kişinin iki kaydını aynı kimlikle birleştirmen gerekir."
  },
  "moments": {
    "Bir satır kaydır": {
      "at": 970,
      "question": "Son satırda görünen on üç puanlık düşüş kime ait?",
      "description": "Bu fark D’nin ilk puanıyla A’nın ikinci puanını karşılaştırıyor. Tek bir öğrenciye ait olamaz."
    },
    "Kimliğe göre eşleştir": {
      "at": 990,
      "question": "D’nin satırını düzeltince ortalama artış neden değişmedi?",
      "description": "Aynı dört puanı yine birer kez kullandın. Bu sefer her öğrencinin kendi artışını da okuyabiliyorsun."
    }
  }
};
