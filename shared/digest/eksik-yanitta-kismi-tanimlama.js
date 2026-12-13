window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["eksik-yanitta-kismi-tanimlama"] = {
  "slug": "eksik-yanitta-kismi-tanimlama",
  "title": "Eksik Yanıtta Kısmi Tanımlama",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Yüz anket formunun 36’sında evet cevabı görüyorsun. Eksiklerin neden cevap vermediğini bilmeden toplam evet oranını hangi aralığa sıkıştırabilirsin?",
  "hook": "Yüz kişiye davet gönderdin. Şimdilik 36 kişi geleceğini bildirdi. Birkaç zarf hâlâ kapalı. İçlerini açmadan en az ve en çok kaç sandalye ayırman gerekebileceğini söyleyebilir misin?",
  "predict": "Kapalı zarfların hepsinde evet yazıyorsa toplam evet oranı en fazla kaça çıkar?",
  "transfer": {
    "prompt": "Bir koroda 40 kişiden 18’i cumartesi provasına “evet”, 15’i “hayır” dedi. Kalanlar yanıt vermedi. Karar için tüm koronun yarısından fazlası gerekiyorsa kaç ek “evet” sonucu kesinleştirir?",
    "answer": "Kabul için en az 21 oy gerekir. Şu anda “evet” sayısı 18 ile 25 arasında olabilir. Üç kişi daha kabul ederse kalan dört kişinin yanıtı ne olursa olsun çoğunluk sağlanır."
  },
  "bigIdea": "Kesinleşen evet sayısı alt sınırı verir. Bu sayıya yanıtsız kalanların tamamını eklersen üst sınırı bulursun. Her davetlinin tek oy hakkı olduğunda ve yanıtlar evet ya da hayırla sınırlı kaldığında, bu aralıktaki her tam sayı mümkündür.",
  "story": [
    "Yüz davetlinin 36’sının evet dediği doğrulanmış. Geriye kalanların bir bölümü hayır demiş, bir bölümünün cevabı eksik. Eksik kayıtları değiştirdiğinde bilinen hayır sayısı buna göre ayarlanıyor. Sorunun iki cevabı var ve her kişi tek cevap verebiliyor.",
    "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur."
  ],
  "core": [
    {
      "heading": "Kısmi tanımlama",
      "body": "Bütün eksiklerin hayır dediği uç senaryoda pay 36/100 olur. Hepsinin evet dediği senaryoda eksik sayısını 36’ya ekle ve aynı yüz kişiye böl. Bu sınırlar arasında hangi oranın gerçekleştiğini ek varsayım olmadan ayıramazsın."
    },
    {
      "heading": "Alt sınır",
      "body": "Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür. En düşük evet oranı %36 ve en yükseği %56. Genişlik 20 yüzde puanı eder. Yalnız 80 yanıtlayanın oranı ise %45'tir. Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur."
    },
    {
      "heading": "Üst sınır",
      "body": "Bilinmeyen yanıt kalmayınca iki uç senaryo aynı sonuca iner. Tek bir eksik kayıt öğrenilince olasılık aralığının genişliği bir yüzde puanı daralır. Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Yüz anket formunun 36’sında evet cevabı görüyorsun. Eksiklerin neden cevap vermediğini bilmeden toplam evet oranını hangi aralığa sıkıştırabilirsin?",
    "experiments": [
      {
        "title": "Eksiksiz yanıt",
        "predict": "“Yanıtı eksik kişi” için 0 kişi seçildiğinde olası oranların genişliği için hangi değeri beklersin?",
        "do": "“Yanıtı eksik kişi” sürgüsünü ilk konuma (0 kişi) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Olası sonuç sırasıyla okunduğunda evet oranı (%) için tabloda şu değerler görülür: Alt sınır → 36 %, Üst sınır → 36 %. Hesabın sonucu 0 yüzde puanı.",
        "explain": "Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur. Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür. En düşük evet oranı %36 ve en yükseği %56. Genişlik 20 yüzde puanı eder. Yalnız 80 yanıtlayanın oranı ise %45'tir."
      },
      {
        "title": "İki uç senaryo",
        "predict": "Yanıtı eksik kişi 0 kişi yerine 15 kişi olduğunda olası oranların genişliği nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 kişi) oku. Ardından 15 kişi seçerek aynı göstergeyi karşılaştır.",
        "observe": "Olası oranların genişliği ilk ayarda 0 yüzde puanı, 15 kişi seçildiğinde 15 yüzde puanı. İki durumda da hesap kuralı aynı.",
        "explain": "Bütün eksiklerin hayır dediği uç senaryoda pay 36/100 olur. Hepsinin evet dediği senaryoda eksik sayısını 36’ya ekle ve aynı yüz kişiye böl. Bu sınırlar arasında hangi oranın gerçekleştiğini ek varsayım olmadan ayıramazsın."
      },
      {
        "title": "En geniş bilinmeyen pay",
        "predict": "“Yanıtı eksik kişi” için 40 kişi seçildiğinde elde edeceğin olası oranların genişliği hangi varsayıma bağlı kalır?",
        "do": "“Yanıtı eksik kişi” sürgüsünde 40 kişi seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "40 kişi ayarında olası oranların genişliği 40 yüzde puanı olarak okunur. Başlangıç ayarındaki gösterge 15 yüzde puanı idi.",
        "explain": "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur."
      }
    ]
  },
  "wow": [
    {
      "title": "Kısmi tanımlama ve başlangıç değeri",
      "body": "“Yanıtı eksik kişi” için 0 kişi seçildiğinde olası oranların genişliği 0 yüzde puanı. Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur."
    },
    {
      "title": "Alt sınır ve karşılaştırma",
      "body": "Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür. En düşük evet oranı %36 ve en yükseği %56. Genişlik 20 yüzde puanı eder. Yalnız 80 yanıtlayanın oranı ise %45'tir."
    },
    {
      "title": "Üst sınır ve yorum sınırı",
      "body": "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur."
    }
  ],
  "worked": {
    "title": "Eksik Yanıtta Kısmi Tanımlama · hesabı kur",
    "prompt": "İki uç senaryo. Yüz anket formunun 36’sında evet cevabı görüyorsun. Eksiklerin neden cevap vermediğini bilmeden toplam evet oranını hangi aralığa sıkıştırabilirsin?",
    "steps": [
      "Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür.",
      "En düşük evet oranı %36 ve en yükseği %56.",
      "Genişlik 20 yüzde puanı eder.",
      "Yalnız 80 yanıtlayanın oranı ise %45'tir."
    ],
    "result": "Eksiklerin bütün olası ikili cevapları, hiçbir yanıt davranışı varsaymadan toplam orana bir alt ve üst sınır koyar."
  },
  "misconceptions": [
    {
      "myth": "Yanıtlayanların oranı, bütün davetlilerin bilinen oranıdır.",
      "truth": "Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur. Bilinmeyen yanıt kalmayınca iki uç senaryo aynı sonuca iner."
    },
    {
      "myth": "Kısmi tanımlama sınırları doğrudan yüzde 95 güven aralığı verir.",
      "truth": "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur."
    }
  ],
  "glossary": [
    {
      "term": "Kısmi tanımlama",
      "definition": "Veri ve varsayımların tek değer yerine olası değerler kümesini belirlemesi."
    },
    {
      "term": "Alt sınır",
      "definition": "Gözlenen kayıtlara uygun en küçük hedef değer."
    },
    {
      "term": "Üst sınır",
      "definition": "Gözlenen kayıtlara uygun en büyük hedef değer."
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
      "Eksik kişilerden rastgele seçilmiş bir grubun yanıtını sonradan öğrenmek aralığı daraltabilir. Buna karşılık yalnız ulaşması kolay kişilere yeniden sormak yine seçim sorusu doğurur. Hangi sonucun doğrudan doğrulandığını ve hangisinin varsayıma dayandığını ayrı kaydet."
    ],
    "topics": [
      "Kısmi tanımlama",
      "Alt sınır",
      "Üst sınır"
    ]
  },
  "quiz": [
    {
      "question": "Eksiklerin tamamı hayır derse oran nedir?",
      "options": [
        "Yüzde 36",
        "Yüzde sıfır",
        "Yüzde 100"
      ],
      "answer": 0,
      "explanation": "Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur."
    },
    {
      "question": "Eksik sayısı sıfıra inince sınırlar nasıl değişir?",
      "options": [
        "Aralık genişler",
        "İkisi de yüzde 36 olur",
        "İkisi de sıfır olur"
      ],
      "answer": 1,
      "explanation": "Bilinmeyen yanıt kalmayınca iki uç senaryo aynı sonuca iner."
    },
    {
      "question": "Bu aralığı daraltan gerçek yeni bilgi hangisidir?",
      "options": [
        "Raporu daha çok basamakla yazmak",
        "Grafiğin rengini değiştirmek",
        "Eksik bir kişinin yanıtını öğrenmek"
      ],
      "answer": 2,
      "explanation": "Tek bir eksik kayıt öğrenilince olasılık aralığının genişliği bir yüzde puanı daralır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Kısmi tanımlama ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Alt sınır yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson11",
      "title": "Penn State · Applied problems for survey sampling",
      "note": "Yanıtlamama ve geri dönüşlerin ikinci aşamada incelenmesini açıklar."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson01",
      "title": "Penn State · Estimating population mean and total",
      "note": "Sonlu bir evrenden seçim ve ortalamanın örnekleme varyansını ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
