window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["genlik-nicemleme"] = {
  "slug": "genlik-nicemleme",
  "predict": "0,13 V değerini önce çeyrek voltluk, sonra sekizde bir voltluk adımlarla kaydedersen hatanın işareti değişir mi?",
  "transfer": {
    "prompt": "Giriş 0,26 V olsaydı aynı iki ayarda hata değişir miydi?",
    "answer": "İki listede de 0,25 V en yakın düzey. Her ikisinde de hata −0,01 V kalır. Yarım adım sınırı küçülse bile yakın komşu değişmedi."
  },
  "title": "Genlik Nicemlemesi ve Hata",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir gerilimi kayıt basamaklarının arasında gezdir. Hata yönünün nasıl değiştiğini ve bir bitin hangi sınırı küçülttüğünü bul.",
  "hook": "Kayıt cihazına bir bit daha eklemek her ölçümün hatasını yarıya indirir mi? Bir mikrofonun çıkışındaki gerilimi kaydediyorsun. Cihazın listesinde ölçtüğün değerin tam karşılığı yok. En yakın değeri seçmek zorundasın. Listeye yeni düzeyler eklediğinde eski seçimin hep değişir mi?",
  "bigIdea": "Sürekli bir değeri izin verilen kayıt düzeylerinden birine taşıma işlemine <strong>nicemleme</strong> denir. En yakına yuvarlarken aralık içindeki mutlak hata en çok yarım adımdır.",
  "story": [
    "Bir ses örnekleyicisinden gelen 0,13, 0,38, 0,63 ve 0,88 voltluk dört okumayı kayda geçireceksin. Ölçüm zamanları sabit. Yalnızca her okumanın hangi sayısal düzeye yazıldığı değişiyor. İki kesir bitinde 0,13 volt sıfıra mı 0,25’e mi gider?",
    "Model sıfır ve bir volt uçlarını kapsayan bir kesir ızgarası kullanır. Buradaki bit sayısı kesir kısmına ayrılmıştır. Zaman örnekleme hızı ve taşma bu deneyin dışında tutulur. Bir algılayıcının gürültü düzeyi ile ızgara aralığını karşılaştır. Ek kesir bitinin ölçümde hangi aralıkta işe yarayacağını tartışmak için aynı sabit gerilimden çok sayıda okuma iste."
  ],
  "core": [
    {
      "heading": "İki komşuyu bul",
      "body": "Bir gerilimi kaydetmek için altındaki ve üstündeki kayıt düzeylerini bul. Ölçümün bu düzeylere uzaklıklarını ayrı ayrı hesapla. En yakın düzeyi seç. Tam ortadaki bir ölçümde iki uzaklık eşit olduğundan ayrıca karar kuralı gerekir.",
      "more": "Nicemleme",
      "further": [
        "<strong>Nicemleme</strong> Sürekli genliğin ayrık değerlerden birine atanması. Her ek kesir biti ızgara aralığını yarıya indirir. Okuma en yakın ızgara noktasına yuvarlanır. Mutlak hata, ilk genlikle kaydedilen genlik arasındaki farkın büyüklüğüdür."
      ]
    },
    {
      "heading": "Hatanın yönünü oku",
      "body": "Kaydedilen sayıdan gerçek girişi çıkar. Artı işareti kaydın ölçümden büyük, eksi işareti küçük olduğunu söyler. Yalnızca hatanın büyüklüğünü merak ediyorsan işareti kaldırıp mutlak değeri alırsın.",
      "more": "Izgara aralığı",
      "further": [
        "<strong>Izgara aralığı</strong> İki komşu temsil düzeyi arasındaki uzaklık. Aralık 1/8 yani 0,125 volttur. Komşu düzeyler 0,375 ve 0,5 volttur. İlk düzeye uzaklık 0,005 volt, ikincisine uzaklık 0,12 volttur."
      ]
    },
    {
      "heading": "Bir bitin karşılığı",
      "body": "Bir voltluk aralığı iki kesir bitiyle dört eşit parçaya, üç kesir bitiyle sekiz eşit parçaya bölersin. Her eski aralığın tam ortasına yeni bir düzey eklenir. Eski düzeyler de yerinde kalır.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Kesir biti</strong> İkili gösterimde birden küçük ağırlık taşıyan basamak. İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur. Model sıfır ve bir volt uçlarını kapsayan bir kesir ızgarası kullanır. Buradaki bit sayısı kesir kısmına ayrılmıştır. Zaman örnekleme hızı ve taşma bu deneyin dışında tutulur.",
        "Üç kesir bitinde 0,38 volt hangi düzeye yazılır?",
        "Aralık 1/8 yani 0,125 volttur. Komşu düzeyler 0,375 ve 0,5 volttur.",
        "İlk düzeye uzaklık 0,005 volt, ikincisine uzaklık 0,12 volttur.",
        "En yakın değer 0,375 volttur. Kaydedilen genlik girişin biraz altında kalır."
      ]
    }
  ],
  "lab": {
    "intro": "Dört sabit girişi sırayla aynı ızgaradan geçir. Her defasında en büyük hatayı yarım adımla karşılaştır.",
    "experiments": [
      {
        "title": "Çeyrek volt",
        "predict": "Dört girişin de üst komşusu daha yakın olabilir mi?",
        "do": "“Kesir biti sayısı” ayarını 2 bit olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Giriş 0,13 = 0,25 / Giriş 0,38 = 0,5 / Giriş 0,63 = 0,75 / Giriş 0,88 = 1. Izgara aralığı 0,25 V. Dört örneğin en büyük mutlak hatası 0,12 V.",
        "explain": "0,25 düzeyine uzaklığı 0,12 volt olduğundan yukarı yuvarlanır.",
        "id": "deney-kesir-biti-sayisi-2-bit"
      },
      {
        "title": "Sekizde bir volt",
        "predict": "Yeni düzeyler kayıt hatasını hangi yöne taşır?",
        "do": "“Kesir biti sayısı” ayarını 3 bit olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Giriş 0,13 = 0,125 / Giriş 0,38 = 0,375 / Giriş 0,63 = 0,625 / Giriş 0,88 = 0,875. Izgara aralığı 0,125 V. Dört örneğin en büyük mutlak hatası 0,005 V.",
        "explain": "0,625 ile giriş arasında yalnızca 0,005 volt bulunur.",
        "id": "deney-kesir-biti-sayisi-3-bit"
      },
      {
        "title": "Daha sık bir ızgara",
        "predict": "Altı bite çıkınca dört örnekte de önceki kayıttan farklı bir sayı mı bulursun?",
        "do": "“Kesir biti sayısı” ayarını 6 bit olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Giriş 0,13 = 0,125 / Giriş 0,38 = 0,375 / Giriş 0,63 = 0,625 / Giriş 0,88 = 0,875. Izgara aralığı 0,0156 V. Dört örneğin en büyük mutlak hatası 0,005 V.",
        "explain": "İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur.",
        "id": "deney-kesir-biti-sayisi-6-bit"
      }
    ]
  },
  "wow": [
    {
      "title": "Kesir biti",
      "body": "İki kesir bitinde 0,13 volt sıfıra mı 0,25’e mi gider? 0,25 düzeyine uzaklığı 0,12 volt olduğundan yukarı yuvarlanır. Izgara aralığı 0,25 V. Dört örneğin en büyük mutlak hatası 0,12 V."
    },
    {
      "title": "Mutlak hata",
      "body": "Üç bitte 0,63 volt için hangi yakın komşuyu bulursun? 0,625 ile giriş arasında yalnızca 0,005 volt bulunur. Izgara aralığı 0,125 V. Dört örneğin en büyük mutlak hatası 0,005 V."
    },
    {
      "title": "Örnek",
      "body": "Altı bitte en büyük hata yarım aralığı aşabilir mi? İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur. Izgara aralığı 0,0156 V. Dört örneğin en büyük mutlak hatası 0,005 V."
    }
  ],
  "worked": {
    "title": "Ortadaki yeni komşu",
    "prompt": "Giriş 0,36 V. Adım 0,25 V iken ve 0,125 V’a indiğinde hata ne olur?",
    "result": "Hatanın büyüklüğü 0,11 V’tan 0,015 V’a indi. İşaret değişti, azalma yarıdan da büyük oldu.",
    "steps": [
      "Önce 0,25 ve 0,50 V arasındasın. 0,25 V daha yakın. Hata −0,11 V.",
      "Araya 0,375 V düzeyi ekleniyor. Bu kez 0,375 − 0,36 = +0,015 V."
    ]
  },
  "misconceptions": [
    {
      "myth": "Kesir biti artınca ses daha sık ölçülür.",
      "truth": "Burada aynı dört zamandaki örnekler korunur ve yalnızca genlik ızgarası incelir."
    },
    {
      "myth": "Yuvarlama hatası her zaman yukarı yönlüdür.",
      "truth": "Girişin yakın olduğu komşuya göre temsil bazen aşağı, bazen yukarı gider."
    }
  ],
  "glossary": [
    {
      "term": "Nicemleme",
      "definition": "Sürekli genliğin ayrık değerlerden birine atanması."
    },
    {
      "term": "Izgara aralığı",
      "definition": "İki komşu temsil düzeyi arasındaki uzaklık."
    },
    {
      "term": "Kesir biti",
      "definition": "İkili gösterimde birden küçük ağırlık taşıyan basamak."
    },
    {
      "term": "Mutlak hata",
      "definition": "Temsil edilen ve ölçülen değer farkının büyüklüğü."
    },
    {
      "term": "Örnek",
      "definition": "Belirli bir andaki tek genlik ölçümü."
    }
  ],
  "bridge": {
    "body": "Bir algılayıcının gürültü düzeyi ile ızgara aralığını karşılaştır. Ek kesir bitinin ölçümde hangi aralıkta işe yarayacağını tartışmak için aynı sabit gerilimden çok sayıda okuma iste.",
    "topics": [
      "Nicemleme",
      "Izgara aralığı",
      "Kesir biti"
    ]
  },
  "quiz": [
    {
      "question": "0,25 V adımla en yakına yuvarlanan bir ölçüm için en büyük mutlak hata nedir?",
      "answer": 1,
      "options": [
        "0,25 V",
        "0,125 V",
        "0,5 V",
        "1 V"
      ],
      "explanation": "İki düzeyin tam ortasında bile uzaklık yalnız yarım adım kadardır."
    },
    {
      "question": "Genlik Nicemlemesi ve Hata örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Kesir biti artınca ses daha sık ölçülür.",
        "Burada aynı dört zamandaki örnekler korunur ve yalnızca genlik ızgarası incelir.",
        "Yuvarlama hatası her zaman yukarı yönlüdür."
      ],
      "answer": 1,
      "explanation": "Burada aynı dört zamandaki örnekler korunur ve yalnızca genlik ızgarası incelir. Model sıfır ve bir volt uçlarını kapsayan bir kesir ızgarası kullanır. Buradaki bit sayısı kesir kısmına ayrılmıştır. Zaman örnekleme hızı ve taşma bu deneyin dışında tutulur."
    },
    {
      "question": "Kesir biti sayısı → 6 bit. “Giriş 0,13” satırında hangi değeri bulursun?",
      "options": [
        "0,25 V",
        "0,132813 V",
        "0,125 V"
      ],
      "answer": 2,
      "explanation": "İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur. Izgara aralığı 0,0156 V. Dört örneğin en büyük mutlak hatası 0,005 V."
    }
  ],
  "next": [
    {
      "href": "ikili-sabit-nokta.html",
      "title": "İkili Sabit Noktada Onda Üç",
      "why": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?"
    },
    {
      "href": "sayisal-gostergenin-kuantalama-araligi.html",
      "title": "Sayısal göstergenin okuma aralığı",
      "why": "Burada bilinen genliği en yakın düzeye yazdın. Bir ölçü aletinin gösterdiği sayıdan geriye doğru gidip hangi gerçek değerlerin aynı okumayı verebileceğini bul."
    }
  ],
  "sources": [
    {
      "title": "MIT Media Lab · Sesin sayısal gösterimi",
      "url": "https://alumni.media.mit.edu/~ayush/USFAudio/tutorial/1-pcm.html",
      "note": "Örnekleme anları ile ölçülen genliğin sayısallaştırılması arasındaki ayrımı açıklar."
    },
    {
      "title": "Analog Devices · Nicemleme ve yarım basamak hatası",
      "url": "https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf",
      "note": "İdeal bir dönüştürücüde en yakın düzeye yuvarlamanın hata sınırını gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kayıt cihazına bir bit daha eklemek her ölçümün hatasını yarıya indirir mi?",
    "intro": "Bir mikrofonun çıkışındaki gerilimi kaydediyorsun. Cihazın listesinde ölçtüğün değerin tam karşılığı yok. En yakın değeri seçmek zorundasın. Listeye yeni düzeyler eklediğinde eski seçimin hep değişir mi?",
    "lens": "Sarı halkalar ölçümü, turkuaz noktalar kaydı gösteriyor. Sağdaki fark çizgisi ilk örnekte hangi yöne uzanıyor?",
    "practice": "Basamaklar arasında gezin",
    "takeaway": "Bir kesir biti eklemek hata sınırını yarıya indirir. Ölçüm zaten eski bir düzeye çok yakınsa yeni bir düzey eklemek o ölçümün hatasını hiç değiştirmeyebilir."
  },
  "moments": {
    "1/4 V": {
      "at": 500,
      "question": "İlk kayıtta hata cetvelinin sağına neden bir çizgi uzandı?",
      "description": "0,13 V ölçümü 0,25 V’a gitti. Kayıt gerçek değerin 0,12 V üzerinde kaldı."
    },
    "1/8 V": {
      "at": 500,
      "question": "Aynı ölçüm bu kez hangi düzeye gitti?",
      "description": "En yakın kayıt 0,125 V. Fark −0,005 V ve işaret sola doğru."
    }
  }
};
