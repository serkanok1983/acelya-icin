window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["neoklasik-iktisat-keynes-ve-karsitlari"] = {
  "predict": "Terzinin 20 biriminden fırına ve oradan kitapçıya kaç birim geçecek? Üç dükkânın ek gelirleri toplamı kaç olacak?",
  "transfer": {
    "prompt": "Bir kasaba dışarıdan 30 birimlik yeni bir iş alıyor. Herkes ek gelirinin yarısını harcıyor. Bu harcamaların beşte biri kasaba dışına gidip geri dönmüyor. İkinci yerel gelir ve tüm yerel gelir artışlarının toplamı kaç olur?",
    "answer": "İlk harcama 30 birim yerel gelir yaratır. Bunun 15’i yeniden harcanır. 3 birim dışarı gider ve 12 birim kasabada kalır. Her turda yerel gelire dönen oran 12/30 = %40. Toplam 30 ÷ (1 − 0,4) = 50 birimdir."
  },
  "slug": "neoklasik-iktisat-keynes-ve-karsitlari",
  "title": "Neoklasik İktisat, Keynes ve Karşıtları",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "Bir terziye verilen siparişi beş dükkânda izle. Fiyat, toplam talep, beklentiler ve alışveriş kuralları hakkında yedi iktisatçının sorularını karşılaştır.",
  "hook": "Terzinin 20 birimlik işi kasabaya nasıl 50 birim gelir getirebilir? Kasabanın dışından yeni bir sipariş geldi. Terzi kazancıyla ekmek alıyor. Fırıncı da kitap alıyor. Her alışverişte yeni bir ürün satılıyor ve bir başkası gelir elde ediyor.",
  "bigIdea": "Bir fişte o dükkânın yeni satışını görürsün. Fişleri topladığında ise siparişin kasabada başlattığı ek gelirleri sayarsın. Basit çarpan, tüm bu gelir artışlarının toplamının ilk harcamanın kaç katı olduğunu söyler.",
  "story": [
    "Terzinin kasasına giren 20 birimle birkaç saat sonra fırının kasasına giren 12 birim arasında bir bağ var. İlk sipariş olmasaydı terzi bu alışverişi yine yapacak mıydı? Model, yalnız sipariş sayesinde ortaya çıkan ek alışverişleri izliyor. Zaten alacağı ekmeğin bedelini yeniden saymıyoruz.",
    "Şimdi kasaba defterinin kapağına ilçe adını yaz. Komşu kasabadan alınan hizmet bu kez hesabın içine girebilir. Yerel gelirin sınırını değiştirdiğinde daha önce dışarı gittiğini varsaydığın harcamanın izini yeniden sürmen gerekir. Bu yüzden iki çarpanı karşılaştırırken hangi bölgenin gelirinin ölçüldüğünü de sor.",
    "Bir de satıcının durumunu araştır. Fırıncı daha önce boş duran bir fırını mı çalıştırdı, yoksa aynı ekmeği daha yüksek fiyata mı sattı? İki durumda da kasaya ek para girebilir. Üretim ve istihdamı anlamak için fişin yanına ekmek sayısını ve çalışma saatlerini de yaz."
  ],
  "core": [
    {
      "heading": "Kasabanın boş tezgâhları",
      "body": "Terzi siparişi geri çevirse fırıncıya da daha az iş düşebilir. Keynes’in toplam talep sorusu burada başlar. Atıl kapasite varken harcamadaki değişiklik üretimi ve çalışanlara duyulan ihtiyacı nasıl etkiler?",
      "more": "Çarpanın varsayımları",
      "further": "Bu alıştırmada her dükkân yeni siparişi karşılayabiliyor. Ek satışın tümünü yerel gelir sayıyoruz. Fiyatlar sabit, vergiyi, faizi ve dışarıdan alımları ilk hesapta dışarıda tutuyoruz. Terzi zaten tam kapasite çalışsaydı, yeni iş eski bir siparişin yerini alabilirdi."
    },
    {
      "heading": "Bir ekmek daha mı?",
      "body": "İlk ekmek akşam yemeğine yetti. İkinciyi alırken hangi ihtiyacını karşılayacağını düşünürsün. Menger’in ek birime verdiği önem burada görülür. Marshall’ın sorusuna geçince fırının ne kadar ekmek sunabileceğini de araştırırsın.",
      "more": "Unun fiyatı yükselince",
      "further": "Marshall’ın kısmi denge yaklaşımında diğer bazı koşulları sabit tutup bir piyasanın arzını, talebini ve uyum süresini incelersin. Hayek’in dağınık bilgi sorusu için fırıncıyı izle. Un pahalanınca hangi tarlada ne olduğunu öğrenmeden de tarifini değiştirebilir."
    },
    {
      "heading": "Aynı fiyatın yanında neler yazıyor?",
      "body": "İki terzinin etiketi aynı. Biri ücretsiz tadilat yapıyor, diğeri yapmıyor. Commons’ın işleyen kurallarını incelemek için satış şartlarını oku. Veblen’in sorusu içinse logonun görünür olmasının seçimi değiştirip değiştirmediğine bak.",
      "more": "Beklentiler değişirse",
      "further": "Bir fiyatın yükselmesiyle genel fiyat düzeyinin yükselmesini ayır. Friedman’ın para politikası tartışmasında insanlar enflasyon beklentilerini güncelleyince ücret pazarlığı ve istihdam tepkileri değişebilir. İlk ay gördüğün etkinin yıllarca süreceğini varsaymadan önce sözleşmelerin ne zaman yenilendiğini araştır."
    }
  ],
  "lab": {
    "intro": "<a href='#kasaba-siniri'>Kasaba hesabında</a> kaç fiş gördüğünü not et. Aşağıdaki sorularda bütün turları içeren modeli kullan.",
    "experiments": [
      {
        "id": "deney-birinci-ve-ikinci-tur",
        "title": "İkinci fişten sonra",
        "predict": "İlk iki fişin toplamı 32 birimse ve her yeni gelirin %60’ı harcanıyorsa geriye ne kadar gelir kaldı?",
        "do": "<a href='#harcama-carpani'>Basit harcama çarpanında</a> ilk değişimi 20, payı %60 seç. İlk iki tutarı toplam gelir değişiminden çıkar.",
        "observe": "İlk iki fiş 20 ve 12 birim. Bütün turların toplamı 50. Kalan 18 birim, üçüncü fişle başlayan dizinin toplamı.",
        "explain": "Üçüncü fiş 7,2 birimdir. Onu yeni bir başlangıç sayarsan aynı 2,5 çarpanıyla 7,2 × 2,5 = 18 bulursun."
      },
      {
        "id": "deney-yeniden-harcama-kalmazsa",
        "title": "Sipariş geri çekilirse",
        "predict": "20 birimlik artış yerine aynı tutarda azalış olursa ve kimse ek gelirinden harcama yapmazsa çarpan kaç olur?",
        "do": "<a href='#harcama-carpani'>Modelde</a> ilk değişimi −20, payı %0 yap. Sonra yalnızca payı %50’ye yükselt.",
        "observe": "İlkinde ikinci tur 0 ve çarpan 1 olur. İkincide ikinci tur −10’a, toplam değişim −40’a iner.",
        "explain": "Eksi işareti eski duruma göre azalışı gösterir. Pay sıfırken ilk kayıp sonraki turlara geçmez. Pay yarımken azalan gelir sonraki alışverişleri de azaltır."
      },
      {
        "id": "deney-fiyatin-tasidigi-bilgi",
        "title": "Unun fiyatı neyi anlatıyor?",
        "predict": "Un pahalandı. Fırıncı, buğdayın hangi ilçede azaldığını bilmeden siparişini değiştirebilir mi?",
        "do": "<a href='#argumanlar'>Hayek ve dağınık bilgi</a> bölümünde itirazı aç. Aynı fiyat artışına yol açabilecek iki ayrı olay düşün.",
        "observe": "Hasat düşmüş ya da nakliye pahalanmış olabilir. İki durumda da fırıncı un kullanımını azaltmanın yollarını arayabilir.",
        "explain": "Fiyat kararı etkilerken nedeni açık bırakabilir. İki açıklamayı ayırmak için hasat kayıtları ve nakliye ücretlerine de bakarsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Çarpan bir toplamdır",
      "body": "Yeniden harcama payı birden küçük olduğunda sonraki turlar küçülür. Toplam değişim ilk turun üzerinde kalabilir."
    },
    {
      "title": "Fiyat ve bilgi",
      "body": "Bir göreli fiyat değişimi, alıcının bilmediği başka bir yerdeki kıtlığa uyum vermesine yarayabilir."
    },
    {
      "title": "Aynı fiyat, ayrı işlem",
      "body": "İade hakkı ve teslim yükümlülüğü değiştiğinde aynı fiyat iki farklı ekonomik ilişkiyi ifade eder."
    }
  ],
  "worked": {
    "title": "Üçüncü fişten sonra ne kaldı?",
    "prompt": "İlk sipariş 20 birim. Herkes yeni gelirinin %60’ını kasabada harcıyor. İlk üç fişin toplamı kaç? Bu düzen sürerse bütün fişlerin toplamını tek tek yazmadan bulabilir misin?",
    "steps": [
      "Fırın 20 × 0,6 = 12 birim kazanır. Kitapçı 12 × 0,6 = 7,2 birim kazanır. İlk üç fiş 20 + 12 + 7,2 = 39,2 eder.",
      "Bütün fişlerin toplamına T de. İlk fişi kapat. Kalan dizi 12 ile başlıyor. Her terim, ilk dizide aynı sıradaki tutarın %60’ı. Demek ki kalan toplam 0,6 × T.",
      "İlk fişi geri koy. T = 20 + 0,6 × T. Toplamdan kendi %60’ını çıkarınca 20 kalır. O hâlde toplamın %40’ı 20 birimdir."
    ],
    "result": "T = 20 ÷ 0,4 = 50 birim. İlk üç turdan sonra 50 − 39,2 = 10,8 birimlik gelir daha var. Bütün turları kapsayan çarpan 50 ÷ 20 = 2,5. Her fiş kasabada üretilmiş ayrı bir ek ürün ya da hizmete ait."
  },
  "misconceptions": [
    {
      "myth": "Çarpan her ekonomide aynı sayıdır.",
      "truth": "Basit modelde bile yeniden harcama payıyla değişir. Gerçek ekonomide kurumlar ve tepki kanalları farklılaşır."
    },
    {
      "myth": "Bir piyasa fiyatı bütün toplumsal etkilerin kaydıdır.",
      "truth": "Fiyat kimi kıtlıkları aktarır. Piyasa dışında kalan etkiler için başka gözlemler gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Kısmi denge",
      "definition": "Bir piyasayı diğer koşulların bir bölümünü sabit varsayarak inceleme."
    },
    {
      "term": "Marjinal değer",
      "definition": "Bir ek birimle elde edilebilecek kullanımın ya da yararın önemi."
    },
    {
      "term": "Çarpan",
      "definition": "Modelde toplam gelir değişiminin ilk harcama değişimine oranı."
    },
    {
      "term": "Dağınık bilgi",
      "definition": "Farklı kişilerin yerel deneyim ve koşullarına bağlı olarak dağılan bilgi."
    },
    {
      "term": "İşleyen kural",
      "definition": "Commons’ta işlemlerde izin, hak ve yükümlülükleri belirleyen kurumsal düzenleme."
    }
  ],
  "bridge": {
    "body": [
      "Her turun öncekinin c katı olduğu bu modelde 0 ≤ c < 1 için ilk n gelirin toplamı, ilk gelir × (1 − cⁿ) ÷ (1 − c) olur. Turlar çoğaldıkça cⁿ sıfıra yaklaşır. Kasaba örneğinde c’yi bulurken hem harcanan payı hem de o harcamanın yerelde kalan payını kullan. Fiyatlar ve üretim sınırları değiştiğinde aynı hesabın hangi adımının bozulacağını makro iktisat dersinde araştır."
    ],
    "topics": [
      "Piyasa",
      "Toplam talep",
      "Kurum"
    ]
  },
  "quiz": [
    {
      "question": "Terzi 20 birim kazandı. Herkes yeni gelirinin %40’ını yerelde harcıyor. Üçüncü fişte ne yazar?",
      "options": [
        "8 birim",
        "31,2 birim",
        "3,2 birim"
      ],
      "answer": 2,
      "explanation": "İkinci fiş 20 × 0,4 = 8, üçüncü fiş 8 × 0,4 = 3,2 birimdir. Üç fişin toplamı ise 31,2’dir."
    },
    {
      "question": "Fiyat aynıyken terzilerden biri tadilatı ücretsiz yapma yükümlülüğünü kaldırdı. Hangi yaklaşım bunu doğrudan ele alır?",
      "options": [
        "Commons’ın işleyen kuralları",
        "Veblen’in gösterişçi tüketimi",
        "Friedman’ın enflasyon beklentileri"
      ],
      "answer": 0,
      "explanation": "Değişen şey müşterinin satın alma sırasında elde ettiği hak. Commons’ın yaklaşımı işlemi biçimlendiren bu kuralları inceler."
    },
    {
      "question": "Yeni sipariş gelince terzi başka bir işi reddetti. Basit çarpanın hangi varsayımı en çok sorgulanmalı?",
      "options": [
        "Herkesin aynı payı harcaması",
        "Ek üretim için boş kapasite bulunması",
        "Ek gelirin tümünün yerelde harcanması"
      ],
      "answer": 1,
      "explanation": "Yeni sipariş öncekinin yerini alırsa ilk satışın tamamını ek gelir sayamayız. Terzinin boş zamanı olup olmadığını araştırırız."
    }
  ],
  "next": [
    {
      "href": "makro-ekonomi-ve-para-politikalari.html",
      "title": "Makro Ekonomi: Çarpanlar, Para ve Büyüme Modelleri",
      "why": "Basit çarpan ile para ve büyüme modellerinin koşullarını incele"
    },
    {
      "href": "klasik-iktisat.html",
      "title": "Klasik İktisat: Üretim, Ticaret ve Bölüşüm",
      "why": "Klasik bölüşüm ve ticaret sorularını tarihsel olarak karşılaştır"
    }
  ],
  "sources": [
    {
      "title": "Alfred Marshall, İktisadın İlkeleri",
      "url": "https://www.econlib.org/library/Marshall/marP.html",
      "note": "Piyasa dengesi ve zaman aralığı."
    },
    {
      "title": "John Maynard Keynes, Genel Teori (1936)",
      "url": "https://bcub.ro/lib2life/The%20general%20theory_Keynes%20John_London_1936.pdf",
      "note": "Bükreş Merkez Üniversite Kütüphanesi. X. bölüm ve çarpan."
    },
    {
      "title": "F. A. Hayek, The Use of Knowledge in Society (1945)",
      "url": "https://www.aeaweb.org/aer/top20/35.4.519-530.pdf",
      "note": "Fiyat ve dağınık bilgi."
    },
    {
      "title": "Milton Friedman, The Role of Monetary Policy (1968)",
      "url": "https://www.aeaweb.org/aer/top20/58.1.1-17.pdf",
      "note": "Beklenti ve uzun dönem sınırları."
    },
    {
      "title": "John R. Commons, Institutional Economics (1931)",
      "url": "https://cooperative-individualism.org/commons-john_institutional-economics-1931.htm",
      "note": "İşlemler ve işleyen kurallar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Terzinin 20 birimlik işi kasabaya nasıl 50 birim gelir getirebilir?",
    "intro": "Kasabanın dışından yeni bir sipariş geldi. Terzi kazancıyla ekmek alıyor. Fırıncı da kitap alıyor. Her alışverişte yeni bir ürün satılıyor ve bir başkası gelir elde ediyor.",
    "lens": "İkinci dükkânın altındaki sayıyı oku. Kitapçıya bunun ne kadarı geçiyor? Yeni fişler küçülürken alttaki toplamın hangi yöne ilerlediğini izle.",
    "practice": "Alışverişin yerini değiştir",
    "takeaway": "Birinin harcaması başkasına gelir olur. İlk 20 birimin ardından her turda %60’ı kasabada yeniden harcanırsa yerel gelir artışlarının toplamı 50’ye yaklaşır. Harcamanın yarısı dışarı giderse yeni yerel gelir oranı %30’a iner. Çarpanı yorumlarken kimin gelirini saydığını belirt."
  },
  "moments": {
    "%60": {
      "at": 550,
      "question": "Kitapçıya 7,2 birim gelirken toplam neden 39,2 oldu? Hangi üç fişi ekledin?",
      "description": "Terzi 20, fırın 12 ve kitapçı 7,2 birim kazandı. Üç fişin toplamı 39,2 birim. 50 işaretine kadar boşluk kaldı."
    },
    "%40": {
      "at": 550,
      "question": "İlk fiş yine 20 birim. Üçüncü fişteki 3,2 sayısını bulmak için neden 20 yerine 8’den başladın?",
      "description": "Terziye 20, fırına 8, kitapçıya 3,2 birim geldi. Toplam 31,2 birim. Sağdaki işaret yaklaşık 33,33’te."
    }
  }
};
