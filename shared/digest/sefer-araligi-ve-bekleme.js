window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sefer-araligi-ve-bekleme"] = {
  "slug": "sefer-araligi-ve-bekleme",
  "title": "Sefer Aralığı ve Durakta Bekleme",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir otobüs hattında ortalama bekleme artarken beş dakikayı aşanların payı aynı kalabilir mi? Alttaki ilk aralığı 5 yap. Bekleme sınırını 5’ten 10’a çıkar.",
  "hook": "Bir otobüs hattında ortalama bekleme artarken beş dakikayı aşanların payı aynı kalabilir mi? Durakta herkese iki soru sordun. Kaç dakika bekledin? Beş dakikadan fazla bekledin mi? İlk sorudaki her sayı ikinci soruda iki yanıttan birine dönüşüyor. Bu sadeleştirme sana ne kaybettirir?",
  "predict": "Günün rastgele bir anında durağa gelen yolcu hangi hatta ortalama ne kadar bekler?",
  "transfer": {
    "prompt": "İki sefer aralığı 8 ve 12 dakikaysa 9 dakikadan fazla bekleyenlerin payı kaçtır?",
    "answer": "Yalnız uzun aralık katkı verir. On iki dakikadan dokuzunu çıkarınca üç dakika kalır. Toplam 20 dakikanın %15’idir."
  },
  "bigIdea": "Bir sınırı aşanların payını bulmak için o kadar uzun beklemeye yol açan geliş aralıklarını toplayıp toplam süreye bölersin. Bu pay tek başına ortalamayı belirlemez.",
  "story": [
    "İki hatta uzun bir gün boyunca saatte aynı sayıda sefer yapılıyor. Birinde otobüsler eşit aralıklarla, öbüründe ise kısa ve uzun aralıklarla geliyor. Yolcu tarifeye bakmadan durağa geliyor ve ilk otobüse binebiliyor. Araçlar sık geldiğinde bile iki düzen arasındaki fark sürer mi?",
    "Akşam saatlerinde iş çıkışları belli dakikalarda yığılıyorsa rastgele varış varsayımını hangi durak gözlemleriyle sorgularsın? İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır. Aralık büyürken iki hat arasındaki dakika farkı nasıl değişir?"
  ],
  "core": [
    {
      "heading": "Sefer aralığı",
      "body": "Aynı noktadan art arda geçen iki aracın zaman farkı. Uzun aralığa denk gelme olasılığı aralığın uzunluğuyla artar. Yolcunun ortalama beklemesi, sefer aralıklarının basit ortalamasının yarısını aşabilir.",
      "formula": "Bekleme = aralık karelerinin toplamı / (2 × aralıkların toplamı). Eşit aralıklı hatta h/2, değişken aralıklı hatta 5h/8 elde edilir."
    },
    {
      "heading": "Uzun aralığın ağırlığı",
      "body": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir. Ortalama aralık 10 dakika olduğunda kısa aralık 5, uzun aralık 15 dakikadır. (25 + 225) / 40 = 6,25 dakika, eşit aralıklı hattın beklemesi ise 5 dakikadır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır. Yolcunun durağa gelişiyle araca binişi arasında geçen süre."
    },
    {
      "heading": "Boşluğun sonunu çıkar",
      "body": "İki araç arasında 15 dakika varsa son 5 dakikada gelenler en fazla 5 dakika bekler. Geriye kalan ilk 10 dakika boyunca gelenler bu sınırı aşar. Hesap yolcuların tarifeden bağımsız olarak zamana eşit dağıldığını ve ilk araca binebildiğini varsayıyor.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Durağa rastgele gelmek</strong>",
        "Araçların sırayla 5 ve 15 dakika aralıklarla geçtiği durağa rastgele gelsen ortalama kaç dakika beklersin?",
        "Gelişlerin dörtte biri kısa, dörtte üçü uzun aralığa düşer. Her aralıktaki ortalama bekleyiş o aralığın yarısıdır.",
        "0,25 × 2,5 + 0,75 × 7,5 = 6,25 dakika. Araçlar onar dakika arayla gelseydi beş dakika beklerdin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#bekleme-payi\">Kimin bekleyişi uzuyor?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kimin bekleyişi uzuyor?",
        "id": "deney-bekleme-payi",
        "predict": "Ortalama bekleme süresi farklı iki hatta beş dakikadan uzun bekleyenlerin payı aynı kalabilir mi?",
        "do": "Alttaki ilk aralığı 5 yap. Bekleme sınırını 5’ten 10’a çıkar.",
        "observe": "Sınır yükselince üst şeritte sarı bölüm kalmaz. Altta beş dakikalık bir bölüm hâlâ sarıdır.",
        "explain": "İşaretler araçların uğradığı dakikalardır. Sarı parçalar yolcuların durağa geldiği anları gösterir."
      },
      {
        "title": "Sık seferli iki hat",
        "predict": "Araçlar sık geldiğinde bile iki düzen arasındaki fark sürer mi?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 6 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 6 dk değerinde Eşit aralıklı hat için 3 dk, Kısa ve uzun aralıklı hat için 3,75 dk okunur.",
        "explain": "İki çizginin başlangıçta ayrılması, düzenliliğin sık seferde de etkili olduğunu gösterir.",
        "id": "deney-sik-seferli-iki-hat"
      },
      {
        "title": "Uzun aralığın ağırlığı",
        "predict": "On dakikalık hatta rastgele gelen yolcu daha çok hangi aralığa düşer?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 10 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 10 dk değerinde Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur.",
        "explain": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir.",
        "id": "deney-uzun-araligin-agirligi"
      },
      {
        "title": "Seyrekleşen hizmet",
        "predict": "Aralık büyürken iki hat arasındaki dakika farkı nasıl değişir?",
        "do": "“Ortalama sefer aralığı” sürgüsünde 14 dk değerini seç. Eşit aralıklı hat ile Kısa ve uzun aralıklı hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Ortalama sefer aralığı 14 dk değerinde Eşit aralıklı hat için 7 dk, Kısa ve uzun aralıklı hat için 8,75 dk okunur.",
        "explain": "Dakika cinsinden fark h/8 kadar artar. Göreli oran aynı kalır.",
        "id": "deney-seyreklesen-hizmet"
      }
    ]
  },
  "wow": [
    {
      "title": "Sık seferli iki hat",
      "body": "İki çizginin başlangıçta ayrılması, düzenliliğin sık seferde de etkili olduğunu gösterir. Eşit aralıklı hat için 3 dk, Kısa ve uzun aralıklı hat için 3,75 dk okunur."
    },
    {
      "title": "Uzun aralığın ağırlığı",
      "body": "On beş dakikalık boşluk toplam zamanın dörtte üçünü kaplar. Yolcuların çoğu bu boşlukta gelir. Eşit aralıklı hat için 5 dk, Kısa ve uzun aralıklı hat için 6,25 dk okunur."
    },
    {
      "title": "Seyrekleşen hizmet",
      "body": "Dakika cinsinden fark h/8 kadar artar. Göreli oran aynı kalır. Eşit aralıklı hat için 7 dk, Kısa ve uzun aralıklı hat için 8,75 dk okunur."
    }
  ],
  "worked": {
    "title": "İki farklı on dakika",
    "prompt": "Araçların 10 ve 10 dakika arayla geldiği hatla 5 ve 15 dakika arayla geldiği hatta beş dakikayı aşan paylar nedir?",
    "steps": [
      "İlk hatta iki aralık da 5’er dakikalık uzun bekleme penceresi verir.",
      "İkinci hattın kısa aralığında beş dakikayı aşamazsın.",
      "Uzun aralıkta 15 − 5 = 10 dakika kalır. İki hatta da 10’u 20’ye böl."
    ],
    "result": "Her iki pay %50. Oysa düzensiz hatta 10 dakikayı da aşanlar var."
  },
  "misconceptions": [
    {
      "myth": "Her aralık eşit sayıda yolcu içerir.",
      "truth": "Sabit geliş yoğunluğunda on beş dakikada beş dakikanın üç katı yolcu gelir."
    },
    {
      "myth": "Aynı sıklık aynı beklemeyi verir.",
      "truth": "Sıklık ortalamayı anlatır, bekleme aralıkların dağılımına da bağlıdır."
    }
  ],
  "glossary": [
    {
      "term": "Sefer aralığı",
      "definition": "Aynı noktadan art arda geçen iki aracın zaman farkı."
    },
    {
      "term": "Hizmet sıklığı",
      "definition": "Birim sürede o noktaya gelen ortalama araç sayısı."
    },
    {
      "term": "Rastgele varış",
      "definition": "Yolcu varışının tarifedeki dakika ile bağlantısız oluşu."
    },
    {
      "term": "Zaman ağırlığı",
      "definition": "Bir aralığa düşen yolcu payının aralığın süresine bağlı olması."
    },
    {
      "term": "Bekleme",
      "definition": "Yolcunun durağa gelişiyle araca binişi arasında geçen süre."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Akşam saatlerinde iş çıkışları belli dakikalarda yığılıyorsa rastgele varış varsayımını hangi durak gözlemleriyle sorgularsın? İniş biniş süreleri, kapasite ve yolcunun tarifeye göre evden çıkması hesaba katılmadı. Kısa aralık h/2, uzun aralık 3h/2 alınmıştır."
    ],
    "topics": [
      "Sefer aralığı",
      "Rastgele varış",
      "Bekleme"
    ]
  },
  "quiz": [
    {
      "question": "Uzun aralığın başında gelmek hangi durumda daha çok bekletir?",
      "options": [
        "Önceki araç yeni kalkmışsa",
        "Sonraki araç yaklaşmışsa",
        "İki araç da duraktaysa"
      ],
      "answer": 0,
      "explanation": "Bir sonraki araca kadar aralığın neredeyse tamamı kalmıştır."
    },
    {
      "question": "Sefer aralıkları sırayla 3 ve 9 dakika. Durağa rastgele gelenler ortalama ne kadar bekler?",
      "options": [
        "3,75 dk",
        "5,625 dk",
        "9,375 dk"
      ],
      "answer": 0,
      "explanation": "(3 × 1,5 + 9 × 4,5) / 12 = 3,75 dakika. Uzun aralığa düşme olasılığı daha yüksek."
    },
    {
      "question": "Araçlar 14 dakikada bir geliyor. Rastgele gelen yolcuların ortalama bekleyişi kaç dakika?",
      "options": [
        "7 dk",
        "10,5 dk",
        "17,5 dk"
      ],
      "answer": 0,
      "explanation": "Sıfırla 14 dakika arasındaki her bekleme süresi eşit olasılıklı. Ortalama 14 / 2 = 7 dakikadır."
    }
  ],
  "next": [
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Kuyruk Hangi Hızda Büyür? dersindeki örneği bu çalışmada kullandığın sefer aralığı kavramıyla ilişkilendir."
    },
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın sefer aralığı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    },
    {
      "title": "Transportation Research Board · Yolcu açısından hizmet kalitesi",
      "url": "https://www.nationalacademies.org/read/24766/chapter/5",
      "note": "Hizmet sıklığı, erişim, güvenilirlik ve seyahat süresini yolcu açısından inceler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir otobüs hattında ortalama bekleme artarken beş dakikayı aşanların payı aynı kalabilir mi?",
    "intro": "Durakta herkese iki soru sordun. Kaç dakika bekledin? Beş dakikadan fazla bekledin mi? İlk sorudaki her sayı ikinci soruda iki yanıttan birine dönüşüyor. Bu sadeleştirme sana ne kaybettirir?",
    "lens": "Yolcu alt hattaki ilk otobüsü kaçırdığı anda bekleme süresindeki sıçramayı izle. Sağdaki ortalama aynı anda değişiyor mu?",
    "practice": "Uzun bekleyişin payını bul",
    "takeaway": "Bir sınırı aşanların payını bulmak için o kadar uzun beklemeye yol açan geliş aralıklarını toplayıp toplam süreye bölersin. Bu pay tek başına ortalamayı belirlemez."
  },
  "moments": {
    "5 ve 15 dk": {
      "at": 300,
      "question": "Alt hatta altıncı dakikada gelen yolcu neden 14 dakika bekler?",
      "description": "Beşinci dakikadaki aracı kaçırdı. Sıradaki araç yirminci dakikada gelecek."
    },
    "8 ve 12 dk": {
      "at": 300,
      "question": "Altıncı dakikada gelen yolcu bu kez hangi hatta önce biner?",
      "description": "Alttaki araç iki dakika sonra, üstteki dört dakika sonra gelir. Günün ortalaması tek yolcunun sırasını belirlemez."
    }
  }
};
