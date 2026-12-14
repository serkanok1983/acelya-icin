window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ceyreklikler-ve-tukey-citleri"] = {
  "slug": "ceyreklikler-ve-tukey-citleri",
  "title": "Çeyreklikler ve Tukey Çitleri",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sekizinci teslimatı yavaşlat. Kutunun sağındaki çizgi bir süre uzuyor, sonra aniden kısalıyor. Hangi dakikada ne değişti?",
  "hook": "Yedi paketin teslim süresini biliyorsun. Son paketin sayacı hâlâ çalışıyor. 23. dakikada grafikteki çizgi son pakete kadar uzanıyor. Bir dakika sonra çizgi birden 13’e dönüyor ve ileride tek bir nokta beliriyor. Daha uzun süren bir teslimat neden çizgiyi kısalttı?",
  "predict": "En uzun teslimat seçtiğin süreye ulaşınca sağ bıyığın ucu hangi dakikayı gösterecek? Son kaydı grafikte nerede göreceksin?",
  "transfer": {
    "prompt": "Bir müzik arşivinde alt çeyrek 2, üst çeyrek 4 dakika. Tukey’in 1,5 çeyrekler açıklığı kuralında tam 7 dakikalık bir kayıt çitin dışında mı kalır?",
    "answer": "Çeyrekler açıklığı iki dakika olduğu için üst çit 4 + 1,5 × 2 = 7 dakikadır. Tam yedi dakikalık kayıt sınırda kalır. Bu kuralda ancak yedi dakikayı aşan kayıtlar üst çitin ötesinde işaretlenir."
  },
  "bigIdea": "Çeyrekler açıklığı sıralı verinin orta bölümünün genişliğidir. Tukey çitleri bu genişliğe dayanır. Bıyık, çitin ötesine geçmeyen en uç gözleme kadar uzanır. Dışarıda kalan değerler de grafikte ayrı noktalar hâlinde görünür.",
  "story": [
    "Bir dağıtım merkezinde ilk yedi teslimat 3, 5, 6, 8, 10, 12 ve 13 dakika sürmüş. Sonuncusu en az 14 dakika sürecek. Sekiz süreyi sıralı sekiz kart gibi düşün. Ortadaki iki kartı okumak için son paketin ne zaman teslim edileceğini henüz bilmene gerek var mı?",
    "Dördüncü kartta 8, beşincide 10 yazıyor. Bu ikisinin ortalaması 9 dakika. Sırayı ikiye bölüp her yarının ortasındaki çifti bul. İlk yarıda 5 ve 6, ikinci yarıda 12 ve 13 yan yana. Son teslimat daha da uzasa bile bu kartlardan hiçbiri yer değiştirmeyecek. Çitleri beklemeden hesaplayabilirsin."
  ],
  "core": [
    {
      "heading": "Kutunun iki kenarı",
      "body": "Bu derste sekiz sıralı ölçümü dörderli iki gruba ayırıyoruz. İlk grubun ortancası alt çeyrek Q₁, ikincininki üst çeyrek Q₃. Birinci grupta (5 + 6)/2 = 5,5 dakika, ikincide (12 + 13)/2 = 12,5 dakika bulursun. Aralarındaki 7 dakikalık mesafeye çeyrekler açıklığı, kısaca IQR denir.",
      "formula": "IQR = Q₃ − Q₁ = 12,5 − 5,5 = 7 dk"
    },
    {
      "heading": "Kutu boyunu cetvel gibi kullan",
      "body": "Üst çeyrekten sağa doğru bir tam kutu, sonra yarım kutu daha ilerle. 12,5’e önce 7, ardından 3,5 ekleyince üst çit 23 dakikaya gelir. Alttaki çit için aynı uzaklığı alt çeyrekten çıkar. −5 dakika bulursun. Bu alt sınır hesabın bir sonucudur. Gerçekte negatif teslim süresi beklemiyoruz.",
      "formula": "Üst çit = Q₃ + 1,5 × IQR"
    },
    {
      "heading": "Bıyık bir gözlemde biter",
      "body": "Sağ bıyığın ucunu bulmak için sağdan sola doğru ilk uygun kaydı ara. 23’ten daha büyük sürelerin yanına birer işaret koyup ilerle. Son teslimat 23 ise kendisi uygun. 24 ise bir önceki kayıt olan 13’e dönersin. 24’ü ayrı bir noktayla gösterirsin.",
      "formula": "Üst çiti aşma koşulu   (x − Q₃) / IQR &gt; 1,5",
      "formulaNote": "Bu oranı IQR pozitif olduğunda kullan. Çitin tam üzerinde kalan kayıtta oran 1,5 olur."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. En büyük süreyi değiştirirken göstergeyi oku. Bu sayının birimi IQR. Üst çeyreğin kaç kutu genişliği ötesine geldiğini gösteriyor.",
    "experiments": [
      {
        "id": "deney-kutunun-kenarlari",
        "title": "Son değeri gizle",
        "predict": "En uzun süre 14 dakika olursa ortanca hangi iki süre arasına düşer?",
        "do": "Önce 14’ü seç. İlk yedi süreyi ve 14’ü sırala. Ortanca ile çeyrekleri hesaplayıp tablodan doğrula.",
        "observe": "Ortanca 9 dakika, alt çeyrek 5,5 ve üst çeyrek 12,5 dakika. En büyük süre üst çeyreğin yaklaşık 0,2143 kutu ötesinde.",
        "explain": "Son kart her ayarda sekizinci sırada kaldığından ortadaki iki kartın ortalamasını değiştirmiyor."
      },
      {
        "id": "deney-en-uzun-teslimati-buyut",
        "title": "Tam çizginin üzerinde",
        "predict": "En uzun süre 23 dakika olursa gösterge 1,5’in üstüne çıkar mı?",
        "do": "Sürgüden 23’ü seç. 23’ten üst çeyreği çıkarıp farkı çeyrekler açıklığına böl.",
        "observe": "23 − 12,5 = 10,5 dakika. Yediye bölünce tam 1,5 IQR buluyorsun.",
        "explain": "Sınırı aşmak için 1,5’ten büyük bir oran gerekiyor. Bu süre üst çitin üzerinde ve bıyığın ulaşabildiği son nokta."
      },
      {
        "id": "deney-citin-otesi",
        "title": "Bir dakika daha bekle",
        "predict": "23’ten 24 dakikaya geçince hangi özet ölçüler değişecek?",
        "do": "Önce 24, sonra 30’u seç. Tablodaki çeyreklerle en büyük değerin yerlerini ayrı ayrı izle.",
        "observe": "Üst çeyreğe uzaklık önce yaklaşık 1,6429 IQR, sonra 2,5 IQR. Kutunun iki kenarı da sabit kaldı.",
        "explain": "Her iki süre de işaretlenir. Bıyıkta aynı 13 dakikalık gözlem kalır. Kutu değişmeden uçtaki kayıt daha uzağa gidebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşik ile gözlem arasındaki boşluk",
      "body": "Teslimat 22 dakika sürerse bıyık 22’de biter. Çitin bulunduğu 23. dakikada bir teslimat yok. Bu bir dakikalık boşluk grafik çiziminde önem taşır."
    },
    {
      "title": "Tek dakikalık değişimin uzun gölgesi",
      "body": "Kaydı 23’ten 24’e getir. Bıyık 23’ten 13’e döndü. Aradaki on dakikada başka teslimat bulunmadığı için bir dakikalık oynama grafikte çok büyük görünebilir."
    },
    {
      "title": "Kutunun ölçü birimini değiştir",
      "body": "Dakikayı saniyeye çevirince hem üst çeyrekten uzaklık hem de kutunun genişliği 60 katına çıkar. Birbirlerine oranları aynı kalır. Dolayısıyla aynı teslimatlar çitin dışında kalır."
    }
  ],
  "worked": {
    "title": "Süreler saniye cinsinden gelirse",
    "prompt": "Bir kuryenin son teslimatı 1.440 saniye sürdü. Çiti geçip geçmediğini ve bıyığın nerede bittiğini bul.",
    "steps": [
      "1.440 saniyeyi 60’a böl. 24 dakika eder.",
      "Üst çeyreğe kutunun bir buçuk katını ekle. 12,5 + 10,5 = 23 dakika.",
      "24 dakikanın bir önceki kaydı 13 dakikadır. Bu değer 23’ün altında."
    ],
    "result": "24 dakika çiti bir dakika aşıyor. Bıyık 13’te biter. Ayrı noktayla gösterdiğin teslimatın fişini kontrol et ve varsa gecikmenin nedenini araştır."
  },
  "misconceptions": [
    {
      "myth": "En uzun süre kutunun sağ kenarıdır.",
      "truth": "Sağ kenar üst çeyrektir. Bizim sekizli listemizde altıncı ve yedinci değerin ortalamasıyla bulunur."
    },
    {
      "myth": "Çiti aşan bütün kayıtları silmeliyim.",
      "truth": "Gerçek bir gecikme ile yanlış girilen bir süre aynı işareti alabilir. Veriyi değiştirmeden önce kaynağına bak."
    }
  ],
  "glossary": [
    {
      "term": "Üst çeyrek",
      "definition": "Burada sıralı üst yarının ortancasından bulunan değer."
    },
    {
      "term": "Çeyrekler açıklığı",
      "definition": "Üst ve alt çeyrek arasındaki fark, IQR."
    },
    {
      "term": "İç çit",
      "definition": "Çeyrekten 1,5 IQR uzaklıkta belirlenen inceleme sınırı."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çeyrekler için birden fazla hesap yöntemi var. Az sayıda gözlemde ara değerleri farklı ağırlıklarla hesaplayan bir yazılım başka bir üst çeyrek verebilir. Sonuçları karşılaştırırken kullandığın yöntemi, gözlem sayısını ve çit çarpanını birlikte kaydet."
    ],
    "topics": [
      "Üst çeyrek",
      "Çeyrekler açıklığı",
      "İç çit"
    ]
  },
  "quiz": [
    {
      "question": "En büyük değer 30 olursa kutunun genişliği kaç dakika olur?",
      "options": [
        "27 dakika",
        "30 dakika",
        "7 dakika"
      ],
      "answer": 2,
      "explanation": "Değişen sekizinci süre. Çeyreklerde kullandığın kartlar aynı kaldığı için fark hâlâ 12,5 − 5,5 = 7 dakika."
    },
    {
      "question": "Teslimat tam 23 dakika sürerse üst çite göre konumu nedir?",
      "options": [
        "Çitin üzerinde",
        "Çitin ötesinde",
        "Kutunun ortasında"
      ],
      "answer": 0,
      "explanation": "Üst çit 12,5 + 1,5 × 7 = 23 dakikada. Bu değerde sınır aşılmıyor."
    },
    {
      "question": "Çiti geçen bir ölçüm için hangi işlem savunulabilir?",
      "options": [
        "Ortancayı sıfırlamak",
        "Kaydın koşullarını araştırmak",
        "Kaydı koşulsuz silmek"
      ],
      "answer": 1,
      "explanation": "İşaret sıra dışı bir gözlemi bulmana yarar. Kaydın gerçek bir gecikmeyi yansıtıp yansıtmadığını araştırman gerekir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Ölçüm biçiminin ve örneklem seçiminin bir uç kaydın yorumunu nasıl etkilediğini araştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Dağılım için bir model kurduğunda belirli bir eşiğin üstündeki payı hesapla."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html",
      "title": "R · Sample Quantiles",
      "note": "Sıra değerlerinden çeyreklik ve yüzdelik üretme yöntemlerini karşılaştırır."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/boxplot.stats.html",
      "title": "R · Box Plot Statistics",
      "note": "Çeyrekler açıklığına dayalı uç inceleme kuralını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "25 birim": {
      "at": 500,
      "question": "Son kartta 19,5 dakika görüyorsun. Çite kadar kaç kutu genişliği daha var?",
      "description": "Üst çeyrekten tam 7 dakika uzaktasın. Çite 3,5 dakika, yani yarım kutu daha var."
    },
    "22 birim": {
      "at": 500,
      "question": "Son karttaki süre 18 dakika. Sağ bıyık hâlâ bu kayda ulaşıyor mu?",
      "description": "18 dakika üst çitin 5 dakika içinde. Sağ bıyık 18’e kadar geliyor."
    }
  }
};
