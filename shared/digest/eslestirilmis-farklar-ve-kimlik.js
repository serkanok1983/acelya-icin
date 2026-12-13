window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["eslestirilmis-farklar-ve-kimlik"] = {
  "slug": "eslestirilmis-farklar-ve-kimlik",
  "predict": "Seçtiğin eşleştirmede D’nin ilk puanının karşısına kimin son puanı gelecek? Bu satırdaki fark kaç olacak?",
  "transfer": {
    "prompt": "İki sporcu ilk yarışta 12 ve 16 saniye, ikinci yarışta 11 ve 15 saniye koşmuş. Sonuçlar her seferinde hızlıdan yavaşa sıralanmış. İkisi de gelişti mi?",
    "answer": "İlk yarışın hızlı sporcusu ikincide 15 saniyede koşmuş olabilir. Bu durumda biri üç saniye yavaşlarken diğeri beş saniye hızlanmıştır. Ortalama sürenin bir saniye kısalması, bireysel gelişimi göstermek için yetmez."
  },
  "title": "Eşleştirilmiş Farklarda Kayıt Kimliği",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Bir öğrencinin puanı 13 düşmüş görünüyor. Sütunları kayıt harflerine göre eşleştir. Hata grup ortalamasında neden görünmüyor?",
  "hook": "Dört öğrencinin test sonuçlarını eşleştiriyorsun. Dosyayı sıraladıktan sonra bir öğrencinin 13 puan kaybettiğini görüyorsun. Sınıfın ortalama artışıysa hâlâ 2 puan. Bu öğrencinin gerçekten gerilediğini nasıl sınarsın?",
  "bigIdea": "İki listedeki her puanı tam bir kez kullanırsan farkların ortalaması sıralamaya göre değişmez. Tek bir öğrencinin değişimini bulmak içinse aynı öğrenciye ait iki puanı eşleştirmen gerekir.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">İki puan listesini karşılaştır</a>. Her konumda önce harfleri, sonra satır farklarını ve en son açıklığı oku.",
    "experiments": [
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
    "title": "Sütunu üç satır kaydır",
    "prompt": "A’nın karşısına D’nin son puanını getirirsen ortalama ve açıklık ne olur?",
    "steps": [
      "İkinci sütunda sıra D, A, B, C ve puanlar 27, 12, 17, 22 olur.",
      "İlk satırda 27 − 10 = 17 bulursun. Öbür üç satırın her birinde fark −3’tür.",
      "Farklar toplamı 17 − 3 − 3 − 3 = 8. En büyük farkla en küçük farkın arası 17 − (−3) = 20 puandır."
    ],
    "result": "Ortalama +2 puanda kalır, açıklık 20 puandır. Hiçbir satırda iki harf eşleşmez."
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
      "question": "Dairesel kaydırma hangi özeti korur?",
      "options": [
        "Farkların açıklığını",
        "Kişinin kimlik bağını",
        "Farkların ortalamasını"
      ],
      "answer": 2,
      "explanation": "Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir."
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
  "revision": "Aralık 2026"
};
