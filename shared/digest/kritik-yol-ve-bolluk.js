window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kritik-yol-ve-bolluk"] = {
  "predict": "Kurulumdan önce hangi ekip kaç gün beklemek zorunda kalacak?",
  "transfer": {
    "prompt": "Bir sergi için afiş baskısı dört, salon hazırlığı altı gün sürüyor. İkisi aynı anda başlıyor. Her iki iş bittikten sonra kurulum bir gün alıyor. Baskıyı bir güne indirmek açılışı öne çeker mi?",
    "answer": "Salon altıncı günün sonunda hazır olacağı için kurulum yine yedinci gün biter. Baskı kolunun başlangıçta iki günlük boşluğu vardı. Baskıyı hızlandırmak yalnızca bu boşluğu büyütür."
  },
  "slug": "kritik-yol-ve-bolluk",
  "title": "Proje Ağında Kritik Yol ve Bolluk",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?",
  "hook": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?",
  "bigIdea": "Paralel işler toplam süreye sırayla eklenmez. Birleşme noktasında en geç gelen kol beklenir. Kısa kolun son kurulum tarihini bozmadan kullanabileceği gecikme, bu iki süre arasındaki farktır.",
  "story": [
    "Bir serginin açılışı için A işi üç gün sürüyor ve ardından B yapılıyor. Ayrı bir ekip C işini başlangıçtan itibaren sekiz günde bitiriyor. Ortak iki günlük son kurulum ancak her iki kol da bittiğinde başlayabiliyor.",
    "Modelde ekipler bağımsızdır ve işler bölünemez. Aynı görevli iki paralel işte çalışsaydı öncelik ilişkilerinin yanı sıra kaynak takvimi de gerekirdi. Ağ üzerindeki en uzun süre böyle bir çakışmayı kendiliğinden çözmez."
  ],
  "core": [
    {
      "heading": "Öncül iş",
      "body": "Diğer iş başlayabilsin diye önce tamamlanması gereken görev. Paralel işler toplam süreye sırayla eklenmez. Birleşme noktasında en geç gelen kol beklenir. Kısa kolun son kurulum tarihini bozmadan kullanabileceği gecikme, bu iki süre arasındaki farktır."
    },
    {
      "heading": "Kritik yol",
      "body": "Projenin en erken bitişini belirleyen en uzun süreli öncelik yolu. A ile B ardışık olduğundan 3 + 5 = 8 gün gerekir. C kolu da sekizinci gün biter. Ortak kurulum sekizinci günün sonunda başlayıp iki gün sürer."
    },
    {
      "heading": "Bolluk",
      "body": "Proje bitişini etkilemeden kullanılabilen gecikme payı. C’nin süresi dokuz güne çıksa bile on bir günlük diğer kol hâlâ beklenir. Modelde ekipler bağımsızdır ve işler bölünemez. Aynı görevli iki paralel işte çalışsaydı öncelik ilişkilerinin yanı sıra kaynak takvimi de gerekirdi. Ağ üzerindeki en uzun süre böyle bir çakışmayı kendiliğinden çözmez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. B işinin süresi ayarını değiştirince “Gün” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "B işinin süresi · 3 gün",
        "predict": "B üç gün sürdüğünde A–B kolunun bekleme payı nedir?",
        "do": "“B işinin süresi” ayarını 3 gün olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A–B kolu = 6 / C kolu = 8 / Ortak son iş dahil proje = 10. A–B kolunun bolluğu 2, C kolunun bolluğu 0 gün.",
        "explain": "Altı günlük kol, sekiz günlük C tamamlanıncaya kadar iki gün esneyebilir."
      },
      {
        "title": "B işinin süresi · 5 gün",
        "predict": "B beş gün olunca tek bir kritik yol mu vardır?",
        "do": "“B işinin süresi” ayarını 5 gün olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A–B kolu = 8 / C kolu = 8 / Ortak son iş dahil proje = 10. A–B kolunun bolluğu 0, C kolunun bolluğu 0 gün.",
        "explain": "İki kol eşit uzunluğa geldiğinde her ikisi de bitiş zamanını sınırlar."
      },
      {
        "title": "B işinin süresi · 8 gün",
        "predict": "B sekiz gün olunca C’deki tek günlük gecikme neyi değiştirir?",
        "do": "“B işinin süresi” ayarını 8 gün olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A–B kolu = 11 / C kolu = 8 / Ortak son iş dahil proje = 13. A–B kolunun bolluğu 0, C kolunun bolluğu 3 gün.",
        "explain": "C’nin süresi dokuz güne çıksa bile on bir günlük diğer kol hâlâ beklenir."
      }
    ]
  },
  "wow": [
    {
      "title": "Bolluk",
      "body": "B üç gün sürdüğünde A–B kolunun bekleme payı nedir? Altı günlük kol, sekiz günlük C tamamlanıncaya kadar iki gün esneyebilir. A–B kolunun bolluğu 2, C kolunun bolluğu 0 gün."
    },
    {
      "title": "Birleşme noktası",
      "body": "B beş gün olunca tek bir kritik yol mu vardır? İki kol eşit uzunluğa geldiğinde her ikisi de bitiş zamanını sınırlar. A–B kolunun bolluğu 0, C kolunun bolluğu 0 gün."
    },
    {
      "title": "Proje süresi",
      "body": "B sekiz gün olunca C’deki tek günlük gecikme neyi değiştirir? C’nin süresi dokuz güne çıksa bile on bir günlük diğer kol hâlâ beklenir. A–B kolunun bolluğu 0, C kolunun bolluğu 3 gün."
    }
  ],
  "worked": {
    "prompt": "B işi beş gün sürerse iki kol ve proje ne zaman biter?",
    "steps": [
      "A ile B ardışık olduğundan 3 + 5 = 8 gün gerekir. C kolu da sekizinci gün biter.",
      "Ortak kurulum sekizinci günün sonunda başlayıp iki gün sürer."
    ],
    "result": "Proje süresi 10 gündür. İki kolun da bolluğu sıfırdır, yalnız birini kısaltmak açılışı erkene çekmez."
  },
  "misconceptions": [
    {
      "myth": "Bütün görevlerin süresini toplamak proje süresini verir.",
      "truth": "Ayrı ekiplerin aynı gün çalışabildiği paralel kollar bu toplamı kısaltır."
    },
    {
      "myth": "Kritik yol her zaman tektir.",
      "truth": "İki paralel kol aynı anda tamamlandığında ikisi de sıfır bolluk taşıyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Öncül iş",
      "definition": "Diğer iş başlayabilsin diye önce tamamlanması gereken görev."
    },
    {
      "term": "Kritik yol",
      "definition": "Projenin en erken bitişini belirleyen en uzun süreli öncelik yolu."
    },
    {
      "term": "Bolluk",
      "definition": "Proje bitişini etkilemeden kullanılabilen gecikme payı."
    },
    {
      "term": "Birleşme noktası",
      "definition": "Birden çok kolun tamamlanmasını gerektiren başlangıç."
    },
    {
      "term": "Proje süresi",
      "definition": "Başlangıçtan son zorunlu işin bitimine kadar geçen zaman."
    }
  ],
  "bridge": {
    "body": "Bir okul sergisinin hazırlık listesinde önce öncülleri, sonra ortak kullanılan kişileri işaretle. Sadece önceliklerden çıkan takvimi kaynak çakışmalarıyla karşılaştır.",
    "topics": [
      "Öncül iş",
      "Kritik yol",
      "Bolluk"
    ]
  },
  "quiz": [
    {
      "question": "B işinin süresi → 3 gün. “Ortak son iş dahil proje” satırında hangi değeri bulursun?",
      "options": [
        "10 gün",
        "13 gün",
        "15 gün"
      ],
      "answer": 0,
      "explanation": "Altı günlük kol, sekiz günlük C tamamlanıncaya kadar iki gün esneyebilir. A–B kolunun bolluğu 2, C kolunun bolluğu 0 gün."
    },
    {
      "question": "Proje Ağında Kritik Yol ve Bolluk örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Ayrı ekiplerin aynı gün çalışabildiği paralel kollar bu toplamı kısaltır.",
        "Bütün görevlerin süresini toplamak proje süresini verir.",
        "Kritik yol her zaman tektir."
      ],
      "answer": 0,
      "explanation": "Ayrı ekiplerin aynı gün çalışabildiği paralel kollar bu toplamı kısaltır. Modelde ekipler bağımsızdır ve işler bölünemez. Aynı görevli iki paralel işte çalışsaydı öncelik ilişkilerinin yanı sıra kaynak takvimi de gerekirdi. Ağ üzerindeki en uzun süre böyle bir çakışmayı kendiliğinden çözmez."
    },
    {
      "question": "B işinin süresi → 8 gün. “Ortak son iş dahil proje” satırında hangi değeri bulursun?",
      "options": [
        "10 gün",
        "13 gün",
        "15 gün"
      ],
      "answer": 1,
      "explanation": "C’nin süresi dokuz güne çıksa bile on bir günlük diğer kol hâlâ beklenir. A–B kolunun bolluğu 0, C kolunun bolluğu 3 gün."
    }
  ],
  "next": [
    {
      "href": "en-erken-teslim-tarihi.html",
      "title": "Tek Makinede En Erken Teslim Tarihi",
      "why": "Geç kalan en kötü işi korumak için süreleri mi, teslim tarihlerini mi sıralamalısın?"
    },
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    }
  ],
  "sources": [
    {
      "title": "Sedgewick ve Wayne · Yönlü ağda kritik yol",
      "url": "https://algs4.cs.princeton.edu/44sp/",
      "note": "Öncelik kısıtlarıyla bağlı işlerin bitiş zamanını bir çizgedeki en uzun yol üzerinden hesaplar."
    },
    {
      "title": "Carnegie Mellon · Proje çizelgesinde kritik yollar ve bolluk",
      "url": "https://www.cmu.edu/cee/projects/PMbook/10_Fundamental_Scheduling_Procedures.html",
      "note": "Birbirine bağımlı işlerde gecikmenin hangi durumlarda proje bitişine taşındığını anlatır."
    }
  ],
  "revision": "Aralık 2026"
};
