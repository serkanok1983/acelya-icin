window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["genlik-nicemleme"] = {
  "slug": "genlik-nicemleme",
  "predict": "Son ölçüm en yakın ızgara çizgisine taşındığında hangi gerilimi gösterecek?",
  "transfer": {
    "prompt": "Bir kaydedici 0,25 V aralıklı düzeylere yuvarlıyor. 0,26 V ile 0,35 V aynı sayı olarak kaydedilebilir mi? Aralığı yarıya indirince ne olur?",
    "answer": "İki okuma da önce 0,25 V’a yuvarlanır. Aralık 0,125 V olduğunda ilk okuma 0,25 V’ta kalır, ikincisi 0,375 V’a çıkar. Daha sık düzeyler bu iki genliği ayırmaya yeter."
  },
  "title": "Genlik Nicemlemesi ve Hata",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı dört gerilimi daha ince bir ızgaraya yuvarlarsan hangi ayrıntıyı geri kazanabilirsin?",
  "hook": "Bir ses kaydında ilk ölçüm 0,13 volt. Kayıt cihazı bu değeri tam olarak saklayamıyorsa hangi düzeye yuvarlar? Aralığı yarıya indirdiğinde hatanın büyüklüğü kadar yönünün de değişip değişmediğini dört ayrı ölçümde izle.",
  "bigIdea": "En yakın düzeye yuvarlama hatası, kaydedilen değer ile ölçüm arasındaki farktır. İşaret hatanın yönünü, mutlak değer büyüklüğünü gösterir. Değer kayıt aralığı içindeyse mutlak hata en fazla adımın yarısı kadardır.",
  "story": [
    "Bir ses örnekleyicisinden gelen 0,13, 0,38, 0,63 ve 0,88 voltluk dört okumayı kayda geçireceksin. Ölçüm zamanları sabit. Yalnızca her okumanın hangi sayısal düzeye yazıldığı değişiyor. İki kesir bitinde 0,13 volt sıfıra mı 0,25’e mi gider?",
    "Model sıfır ve bir volt uçlarını kapsayan bir kesir ızgarası kullanır. Buradaki bit sayısı kesir kısmına ayrılmıştır. Zaman örnekleme hızı ve taşma bu deneyin dışında tutulur. Bir algılayıcının gürültü düzeyi ile ızgara aralığını karşılaştır. Ek kesir bitinin ölçümde hangi aralıkta işe yarayacağını tartışmak için aynı sabit gerilimden çok sayıda okuma iste."
  ],
  "core": [
    {
      "heading": "Nicemleme",
      "body": "Sürekli genliğin ayrık değerlerden birine atanması. Her ek kesir biti ızgara aralığını yarıya indirir. Okuma en yakın ızgara noktasına yuvarlanır. Mutlak hata, ilk genlikle kaydedilen genlik arasındaki farkın büyüklüğüdür."
    },
    {
      "heading": "Izgara aralığı",
      "body": "İki komşu temsil düzeyi arasındaki uzaklık. Aralık 1/8 yani 0,125 volttur. Komşu düzeyler 0,375 ve 0,5 volttur. İlk düzeye uzaklık 0,005 volt, ikincisine uzaklık 0,12 volttur."
    },
    {
      "heading": "Kesir biti",
      "body": "İkili gösterimde birden küçük ağırlık taşıyan basamak. İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur. Model sıfır ve bir volt uçlarını kapsayan bir kesir ızgarası kullanır. Buradaki bit sayısı kesir kısmına ayrılmıştır. Zaman örnekleme hızı ve taşma bu deneyin dışında tutulur."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Kesir biti sayısı ayarını değiştirince “Nicemlenmiş genlik (volt)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Kesir biti sayısı · 2 bit",
        "predict": "İki kesir bitinde 0,13 volt sıfıra mı 0,25’e mi gider?",
        "do": "“Kesir biti sayısı” ayarını 2 bit olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Giriş 0,13 = 0,25 / Giriş 0,38 = 0,5 / Giriş 0,63 = 0,75 / Giriş 0,88 = 1. Izgara aralığı 0,25 V. Dört örneğin en büyük mutlak hatası 0,12 V.",
        "explain": "0,25 düzeyine uzaklığı 0,12 volt olduğundan yukarı yuvarlanır."
      },
      {
        "title": "Kesir biti sayısı · 3 bit",
        "predict": "Üç bitte 0,63 volt için hangi yakın komşuyu bulursun?",
        "do": "“Kesir biti sayısı” ayarını 3 bit olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Giriş 0,13 = 0,125 / Giriş 0,38 = 0,375 / Giriş 0,63 = 0,625 / Giriş 0,88 = 0,875. Izgara aralığı 0,125 V. Dört örneğin en büyük mutlak hatası 0,005 V.",
        "explain": "0,625 ile giriş arasında yalnızca 0,005 volt bulunur."
      },
      {
        "title": "Kesir biti sayısı · 6 bit",
        "predict": "Altı bitte en büyük hata yarım aralığı aşabilir mi?",
        "do": "“Kesir biti sayısı” ayarını 6 bit olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Giriş 0,13 = 0,125 / Giriş 0,38 = 0,375 / Giriş 0,63 = 0,625 / Giriş 0,88 = 0,875. Izgara aralığı 0,0156 V. Dört örneğin en büyük mutlak hatası 0,005 V.",
        "explain": "İki komşunun ortası en uzak durumdur. En yakın noktaya yuvarlama bu sınırı korur."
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
    "prompt": "Üç kesir bitinde 0,38 volt hangi düzeye yazılır?",
    "steps": [
      "Aralık 1/8 yani 0,125 volttur. Komşu düzeyler 0,375 ve 0,5 volttur.",
      "İlk düzeye uzaklık 0,005 volt, ikincisine uzaklık 0,12 volttur."
    ],
    "result": "En yakın değer 0,375 volttur. Kaydedilen genlik girişin biraz altında kalır."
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
      "question": "Kesir biti sayısı → 2 bit. “Giriş 0,13” satırında hangi değeri bulursun?",
      "options": [
        "0,125 V",
        "0,25 V",
        "0,132813 V"
      ],
      "answer": 1,
      "explanation": "0,25 düzeyine uzaklığı 0,12 volt olduğundan yukarı yuvarlanır. Izgara aralığı 0,25 V. Dört örneğin en büyük mutlak hatası 0,12 V."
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
  "revision": "Aralık 2026"
};
