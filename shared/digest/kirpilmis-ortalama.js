window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kirpilmis-ortalama"] = {
  "predict": "İki uç taşı kaldırdığında ortalama nereye kayacak ve ne kadar değişecek?",
  "transfer": {
    "prompt": "Beş jüri üyesi 4, 7, 8, 9 ve 10 puan verdi. En düşük ve en yüksek puan eleniyor. İlk jüri üyesi puanını 4’ten 8’e çıkarırsa kırpılmış ortalama değişir mi?",
    "answer": "İlk hesapta 7, 8 ve 9 kalır, ortalama 8 olur. Değişiklikten sonra en düşük puan 7’dir. Kalan 8, 8 ve 9’un ortalaması yaklaşık 8,33’e yükselir."
  },
  "slug": "kirpilmis-ortalama",
  "title": "Kırpılmış Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir hizmet gişesindeki tek uzun duraklama, günlük ortalamayı kaç dakika sürükler? En kısa ve en uzun gözlemi çıkaran başka bir özetle karşılaştır.",
  "hook": "Bir hizmet gişesindeki tek uzun duraklama, günlük ortalamayı kaç dakika sürükler? En kısa ve en uzun gözlemi çıkaran başka bir özetle karşılaştır.",
  "bigIdea": "Kırpılmış ortalama, kaç gözlemin hangi uçlardan çıkarıldığını belirten bir hesap kuralına bağlıdır.",
  "story": [
    "On hizmetin süreleri 4’ten 12’ye kadar ardışık dokuz sayı ve daha uzun bir son gözlemdir. Müdür olağan akışı anlatmak, kasadaki toplam iş yükünü de doğru hesaplamak istiyor. Bu iki soruya aynı ortalamayla karşılık vermek zorunda değilsin.",
    "Kırpma gözleme uygulanmış bir özetleme kararıdır. Uçları özellikle kesmek en uzun bekleyen kişinin yaşadığını anlatmayı zorlaştırır. Bir raporda her uçtan çıkarılan oranı belirt ve toplam iş yükü soruluyorsa kırpılmamış toplamı ayrıca ver."
  ],
  "core": [
    {
      "heading": "Kırpma oranı",
      "body": "Kayıtları sırala. Her uçtan birer değer çıkınca ortada kalan sekiz süre 5 ve 12 dakika arasındadır. Bunların toplamını sekize böl. Bütün günün kişi başına yükü içinse en uzun işlemi ve 4 dakikalık kısa işlemi geri koyup paydayı ona çıkar."
    },
    {
      "heading": "Kırpılmış ortalama",
      "body": "Son süre 30 dakikada bütün kayıtların toplamı 102 dakikadır. Genel ortalama 10,2 dakika, içte kalan sekiz sürenin ortalaması 8,5 dakikadır. Fark 1,7 dakika eder. On gözlemin onda biri bir gözlem eder. İki uçta toplam iki gözlem atılır."
    },
    {
      "heading": "İş yükü",
      "body": "Son değer sürekli en büyük olduğundan çıkarılan değerler arasında kalır. Uçların süreleri de iş gününden zaman almıştır. Toplam yükü bulmak için onları dahil etmek gerekir. Kırpma gözleme uygulanmış bir özetleme kararıdır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir hizmet gişesindeki tek uzun duraklama, günlük ortalamayı kaç dakika sürükler? En kısa ve en uzun gözlemi çıkaran başka bir özetle karşılaştır.",
    "experiments": [
      {
        "title": "Kısa son işlem",
        "predict": "“Son hizmet süresi” için 13 dk seçildiğinde iki ortalamanın farkı için hangi değeri beklersin?",
        "do": "“Son hizmet süresi” sürgüsünü ilk konuma (13 dk) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Hesap kuralı sırasıyla okunduğunda ortalama süre (dk) için tabloda şu değerler görülür: Tüm değerler → 8,5 dk, İki uç çıkarılmış → 8,5 dk. Hesabın sonucu 0 dk.",
        "explain": "On gözlemin onda biri bir gözlem eder. İki uçta toplam iki gözlem atılır. Son süre 30 dakikada bütün kayıtların toplamı 102 dakikadır. Genel ortalama 10,2 dakika, içte kalan sekiz sürenin ortalaması 8,5 dakikadır. Fark 1,7 dakika eder."
      },
      {
        "title": "Uçları ayır",
        "predict": "Son hizmet süresi 13 dk yerine 30 dk olduğunda iki ortalamanın farkı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (13 dk) oku. Ardından 30 dk seçerek aynı göstergeyi karşılaştır.",
        "observe": "İki ortalamanın farkı ilk ayarda 0 dk, 30 dk seçildiğinde 1,7 dk. İki durumda da hesap kuralı aynı.",
        "explain": "Kayıtları sırala. Her uçtan birer değer çıkınca ortada kalan sekiz süre 5 ve 12 dakika arasındadır. Bunların toplamını sekize böl. Bütün günün kişi başına yükü içinse en uzun işlemi ve 4 dakikalık kısa işlemi geri koyup paydayı ona çıkar."
      },
      {
        "title": "Günlük yük ile olağan hizmet",
        "predict": "“Son hizmet süresi” için 80 dk seçildiğinde elde edeceğin iki ortalamanın farkı hangi varsayıma bağlı kalır?",
        "do": "“Son hizmet süresi” sürgüsünde 80 dk seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "80 dk ayarında iki ortalamanın farkı 6,7 dk olarak okunur. Başlangıç ayarındaki gösterge 1,7 dk idi.",
        "explain": "Kırpma gözleme uygulanmış bir özetleme kararıdır. Uçları özellikle kesmek en uzun bekleyen kişinin yaşadığını anlatmayı zorlaştırır. Bir raporda her uçtan çıkarılan oranı belirt ve toplam iş yükü soruluyorsa kırpılmamış toplamı ayrıca ver."
      }
    ]
  },
  "wow": [
    {
      "title": "Kırpma oranı ve başlangıç değeri",
      "body": "“Son hizmet süresi” için 13 dk seçildiğinde iki ortalamanın farkı 0 dk. On gözlemin onda biri bir gözlem eder. İki uçta toplam iki gözlem atılır."
    },
    {
      "title": "Kırpılmış ortalama ve karşılaştırma",
      "body": "Son süre 30 dakikada bütün kayıtların toplamı 102 dakikadır. Genel ortalama 10,2 dakika, içte kalan sekiz sürenin ortalaması 8,5 dakikadır. Fark 1,7 dakika eder."
    },
    {
      "title": "İş yükü ve yorum sınırı",
      "body": "Kırpma gözleme uygulanmış bir özetleme kararıdır. Uçları özellikle kesmek en uzun bekleyen kişinin yaşadığını anlatmayı zorlaştırır. Bir raporda her uçtan çıkarılan oranı belirt ve toplam iş yükü soruluyorsa kırpılmamış toplamı ayrıca ver."
    }
  ],
  "worked": {
    "title": "Kırpılmış Ortalama · hesabı kur",
    "prompt": "Uçları ayır. Bir hizmet gişesindeki tek uzun duraklama, günlük ortalamayı kaç dakika sürükler? En kısa ve en uzun gözlemi çıkaran başka bir özetle karşılaştır.",
    "steps": [
      "Son süre 30 dakikada bütün kayıtların toplamı 102 dakikadır.",
      "Genel ortalama 10,2 dakika, içte kalan sekiz sürenin ortalaması 8,5 dakikadır.",
      "Fark 1,7 dakika eder."
    ],
    "result": "Kırpılmış ortalama, kaç gözlemin hangi uçlardan çıkarıldığını belirten bir hesap kuralına bağlıdır."
  },
  "misconceptions": [
    {
      "myth": "Kırpılmış ortalamayı onla çarpmak gerçek günlük süre toplamını verir.",
      "truth": "On gözlemin onda biri bir gözlem eder. İki uçta toplam iki gözlem atılır. Son değer sürekli en büyük olduğundan çıkarılan değerler arasında kalır."
    },
    {
      "myth": "En kısa kaydı tutup yalnız en uzunu çıkarmak iki uçtan eşit kırpmadır.",
      "truth": "Kırpma gözleme uygulanmış bir özetleme kararıdır. Uçları özellikle kesmek en uzun bekleyen kişinin yaşadığını anlatmayı zorlaştırır. Bir raporda her uçtan çıkarılan oranı belirt ve toplam iş yükü soruluyorsa kırpılmamış toplamı ayrıca ver."
    }
  ],
  "glossary": [
    {
      "term": "Kırpma oranı",
      "definition": "Her uçtan çıkarılacak gözlem sayısının toplam sayıya oranı."
    },
    {
      "term": "Kırpılmış ortalama",
      "definition": "Belirlenen uçlar çıkarıldıktan sonra kalanların ortalaması."
    },
    {
      "term": "İş yükü",
      "definition": "İşlemlere harcanan sürelerin toplamı."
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
      "Kırpma oranını önceden bildiren iki gişeyi karşılaştır. Birinin on, diğerinin on iki kaydı varsa aynı oranla çıkarılacak gözlem sayısı tam sayı olmayabilir. Bir yazılımın oranı nasıl tam sayıya çevirdiği küçük örneklerde önem kazanır."
    ],
    "topics": [
      "Kırpma oranı",
      "Kırpılmış ortalama",
      "İş yükü"
    ]
  },
  "quiz": [
    {
      "question": "Her uçtan yüzde on kırpılınca kaç kayıt kalır?",
      "options": [
        "Sekiz",
        "Dokuz",
        "Altı"
      ],
      "answer": 0,
      "explanation": "On gözlemin onda biri bir gözlem eder. İki uçta toplam iki gözlem atılır."
    },
    {
      "question": "En uzun süre artınca hangi ortalama aynı kalır?",
      "options": [
        "Uçların ortalaması",
        "Kırpılmış ortalama",
        "Bütün günün ortalaması"
      ],
      "answer": 1,
      "explanation": "Son değer sürekli en büyük olduğundan çıkarılan değerler arasında kalır."
    },
    {
      "question": "Toplam iş süresini hangi hesap korur?",
      "options": [
        "Sekiz sürenin ortalaması",
        "En kısa sürenin on katı",
        "On sürenin toplamı"
      ],
      "answer": 2,
      "explanation": "Uçların süreleri de iş gününden zaman almıştır. Toplam yükü bulmak için onları dahil etmek gerekir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Kırpma oranı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Kırpılmış ortalama yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html",
      "title": "R · Arithmetic Mean",
      "note": "Her iki uçtan kırpma oranı ile aritmetik ortalamanın ilişkisini belgeler."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      "title": "NIST · Measures of Location",
      "note": "Bir veri kümesinin merkezini özetleyen farklı ölçüleri açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
