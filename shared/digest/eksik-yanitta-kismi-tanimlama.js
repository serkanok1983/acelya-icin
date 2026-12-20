window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["eksik-yanitta-kismi-tanimlama"] = {
  "slug": "eksik-yanitta-kismi-tanimlama",
  "title": "Eksik Yanıtta Kısmi Tanımlama",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Bütün zarfları açmadan sonucu öğrenebilir misin? Yeni yanıtları önce hayır say. On beş zarf aç. Ardından ek yanıtları evet sayıp altı zarfı dene.",
  "hook": "Bütün zarfları açmadan sonucu öğrenebilir misin? Kırk kişilik kulüpte yeni bir gezi önerisi oylanıyor. Açılan yirmi zarfta on beş evet, beş hayır var. Karar için üyelerin yarısından fazlası evet demeli. Geriye kalan zarflarda ne ararsın?",
  "predict": "Kapalı zarfların hepsinde evet yazıyorsa toplam evet oranı en fazla kaça çıkar?",
  "transfer": {
    "prompt": "Yirmi zarfı daha açmadan en olası evet sayısını bulabilir misin?",
    "answer": "Sınırlar olasılık dağılımı vermez. Kapalı zarflardaki tercihlerin nasıl oluştuğu hakkında ek bilgi olmadan en olası değeri seçemem."
  },
  "bigIdea": "Bilinen evetler alt sınırı, bunlara bilinmeyenlerin tamamı eklenince çıkan sayı üst sınırı verir. Olası sonuçların hepsi aynı karara götürüyorsa o karar kesindir.",
  "story": [
    "Yüz davetlinin 36’sının evet dediği doğrulanmış. Geriye kalanların bir bölümü hayır demiş, bir bölümünün cevabı eksik. Eksik kayıtları değiştirdiğinde bilinen hayır sayısı buna göre ayarlanıyor. Sorunun iki cevabı var ve her kişi tek cevap verebiliyor.",
    "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur.",
    "Yaz okulunda iki otobüs ayırıp ayırmamak için son başvuruları bekliyorduk. Açılmayan zarfların hepsi katılım bildirirse bir otobüsün koltukları yine yetiyordu. Yolcu sayısını kesin bilmiyorduk ama kaç otobüs ayıracağımızı artık biliyorduk."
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
    },
    {
      "heading": "Yanıtlayanların payı",
      "body": "Açtığın ilk yirmi zarfın on beşi evet. Buradan %75 bulursun. Kulübün kırk üyesi içindeki kesin evet payı ise 15/40 = %37,5. Kalanların tercihleriyle ilgili ek bilgi gelmeden ilk oranı bütün üyelere taşıyamazsın.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Eksik Yanıtta Kısmi Tanımlama · hesabı kur</strong>",
        "İki uç senaryo. Yüz anket formunun 36’sında evet cevabı görüyorsun. Eksiklerin neden cevap vermediğini bilmeden toplam evet oranını hangi aralığa sıkıştırabilirsin?",
        "Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür.",
        "En düşük evet oranı %36 ve en yükseği %56.",
        "Genişlik 20 yüzde puanı eder.",
        "Yalnız 80 yanıtlayanın oranı ise %45'tir.",
        "Eksiklerin bütün olası ikili cevapları, hiçbir yanıt davranışı varsaymadan toplam orana bir alt ve üst sınır koyar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kapali-pusula\">Çoğunluğun sınırını ara</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Çoğunluğun sınırını ara",
        "id": "deney-kapali-pusula",
        "predict": "Kırk kişinin on beşi evet demişse kaç ek evet oyuyla çoğunluk kesinleşir?",
        "do": "Yeni yanıtları önce hayır say. On beş zarf aç. Ardından ek yanıtları evet sayıp altı zarfı dene.",
        "observe": "İlkinde üst sınır 20’ye düşer. İkincide alt sınır 21’e ulaşır.",
        "explain": "Sarı karelerin içeriğini bilmiyoruz. Yatay çizgi bu belirsizlikle bağdaşan en küçük ve en büyük evet sayılarını birleştirir."
      },
      {
        "title": "Eksiksiz yanıt",
        "predict": "“Yanıtı eksik kişi” için 0 kişi seçildiğinde olası oranların genişliği için hangi değeri beklersin?",
        "do": "“Yanıtı eksik kişi” sürgüsünü ilk konuma (0 kişi) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Olası sonuç sırasıyla okunduğunda evet oranı (%) için tabloda şu değerler görülür: Alt sınır → 36 %, Üst sınır → 36 %. Hesabın sonucu 0 yüzde puanı.",
        "explain": "Eksikler evet sayısını hiç artırmazsa payda yine yüz, pay 36 olur. Eksik yanıt 20 iken doğrulanmış hayır sayısı 44'tür. En düşük evet oranı %36 ve en yükseği %56. Genişlik 20 yüzde puanı eder. Yalnız 80 yanıtlayanın oranı ise %45'tir.",
        "id": "deney-eksiksiz-yanit"
      },
      {
        "title": "İki uç senaryo",
        "predict": "Yanıtı eksik kişi 0 kişi yerine 15 kişi olduğunda olası oranların genişliği nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 kişi) oku. Ardından 15 kişi seçerek aynı göstergeyi karşılaştır.",
        "observe": "Olası oranların genişliği ilk ayarda 0 yüzde puanı, 15 kişi seçildiğinde 15 yüzde puanı. İki durumda da hesap kuralı aynı.",
        "explain": "Bütün eksiklerin hayır dediği uç senaryoda pay 36/100 olur. Hepsinin evet dediği senaryoda eksik sayısını 36’ya ekle ve aynı yüz kişiye böl. Bu sınırlar arasında hangi oranın gerçekleştiğini ek varsayım olmadan ayıramazsın.",
        "id": "deney-iki-uc-senaryo"
      },
      {
        "title": "En geniş bilinmeyen pay",
        "predict": "“Yanıtı eksik kişi” için 40 kişi seçildiğinde elde edeceğin olası oranların genişliği hangi varsayıma bağlı kalır?",
        "do": "“Yanıtı eksik kişi” sürgüsünde 40 kişi seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "40 kişi ayarında olası oranların genişliği 40 yüzde puanı olarak okunur. Başlangıç ayarındaki gösterge 15 yüzde puanı idi.",
        "explain": "Buradaki aralık, bütün hedef grubun sayıldığı bir kayıt tablosundaki bilinmeyen yanıtların mantıksal sınırıdır. Örnekleme güven aralığı değildir. Yanıtlayanlarla yanıtlamayanların oranlarının eşit olduğunu kabul edersen sonuç daralır ama yeni bir varsayım eklenmiş olur.",
        "id": "deney-en-genis-bilinmeyen-pay"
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
    "title": "Tek oyla değişen karar",
    "prompt": "Yirmi kapalı zarftan art arda hayır çıkarsa çoğunluk kaçıncı hayırla imkânsız olur?",
    "steps": [
      "Başlangıçta en çok 15 + 20 = 35 evet olabilir.",
      "Her yeni hayır bu üst sınırı bir düşürür.",
      "On dört hayırdan sonra üst sınır 21’dir."
    ],
    "result": "On beşinci hayırla üst sınır 20 olur. Yarıyı aşmak artık imkânsızdır."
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
      "question": "Bir kapalı zarf açılıp hayır çıktığında ne değişir?",
      "options": [
        "Yalnız üst sınır bir azalır",
        "Yalnız alt sınır bir artar",
        "İki sınır da bir azalır"
      ],
      "answer": 0,
      "explanation": "Kesin evet sayısı aynı kalır. Bir bilinmeyen daha elendiği için olası en yüksek sayı azalır."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bütün zarfları açmadan sonucu öğrenebilir misin?",
    "intro": "Kırk kişilik kulüpte yeni bir gezi önerisi oylanıyor. Açılan yirmi zarfta on beş evet, beş hayır var. Karar için üyelerin yarısından fazlası evet demeli. Geriye kalan zarflarda ne ararsın?",
    "lens": "İki durumda da kesin evet sayısını bul. On kapalı zarfın yerini on hayır aldığında aralığın hangi ucu değişiyor?",
    "practice": "Eksik oyların iki ucunu bul",
    "takeaway": "Bilinen evetler alt sınırı, bunlara bilinmeyenlerin tamamı eklenince çıkan sayı üst sınırı verir. Olası sonuçların hepsi aynı karara götürüyorsa o karar kesindir."
  },
  "moments": {
    "20 zarf": {
      "at": 980,
      "question": "En yüksek sayı 56 ise kesinleşmiş evet sayısı kaçtır?",
      "description": "İlk 36 evet kesin. Diğer 20’sini üst sınırı bulmak için evet saydın."
    },
    "10 zarf": {
      "at": 980,
      "question": "Kapalı zarf sayısı on olduğunda elli evet mümkün mü?",
      "description": "36 kesin evete on oy daha eklesen bile 46’da kalırsın. Elli bu aralığın dışında."
    }
  }
};
