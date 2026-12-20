window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["havza-su-butcesi"] = {
  "slug": "havza-su-butcesi",
  "predict": "Akış ve buharlaşma hesaba katılınca havzada depolanan su kaç milimetre değişir?",
  "transfer": {
    "prompt": "İki ayın sonunda depoda 65 mm kalmışsa toplam yağış ne kadardı?",
    "answer": "Başta 80 mm vardı, son ölçüm 15 mm eksik. İki ayda 120 mm çıkış olduğundan giriş 120 − 15 = 105 mm olmalı."
  },
  "title": "Havzada Su Bütçesi Kapanışı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Havzanın aralık sonunda yine aynı miktarda suyu varsa kasımda da böyle miydi? Önce yağışları 50 ve 70 mm seç. Sonra iki değerin yerini değiştir.",
  "hook": "Havzanın aralık sonunda yine aynı miktarda suyu varsa kasımda da böyle miydi? Kasım başında toprakta ve yer altında bir miktar su var. Havzanın tamamına yaysak 80 milimetre derinliğinde olurdu. Ayda toplam 60 milimetre çıkış varsa, kurak bir kasımın izini aralık sonundaki ölçümden okuyabilir misin?",
  "bigIdea": "Her ayın kapanış miktarı sonraki ayın başlangıcıdır. Aylık değişimleri topladığında aradaki kapanışlar birbirini götürür. Kalan fark son miktarla ilk miktar arasındadır.",
  "story": [
    "Bir aylık kayıtta dere çıkışından geçen hacim havzanın alanına bölündüğünde 25 mm elde ediliyor. Yağış değişirken ilk hesapta buharlaşma-terleme 35 mm, ikinci hesapta 55 mm kabul ediliyor. Havza sınırından yeraltı suyu geçmediği varsayılıyor. Yağışsız bir ayda dere akmaya devam ederse su nereden gelir?",
    "Aynı ayın sonunda toprağın nemiyle göl düzeyindeki değişimi bağımsız ölçersen, bütçenin hangi depolara işaret ettiğini araştırabilirsin. Bu karşılaştırmada ay başı ve ay sonu zamanlarını eşleştir. Hesapta yağışın ve buharlaşmanın alan ortalamaları gerekir. Ölçüm hataları da farkta biriktiğinden bütçeden çıkarılan depolama değişimi, tek başına kesin bir yeraltı suyu ölçümü sayılamaz. Yağış 120 mm olunca iki hesapta depolama değişimleri arasındaki fark değişir mi?"
  ],
  "core": [
    {
      "heading": "Su bütçesi",
      "body": "Belirlenmiş bir alan ve süre için su girişleri, çıkışları ve stok değişiminin hesabı. Sınırdan geçen girdiler ile çıktılar arasındaki fark, aynı zaman aralığındaki depolama değişimidir. Negatif değer suyun eksik ölçüldüğünü tek başına göstermez.",
      "formula": "ΔS = P − Q − ET. Bütün terimler aynı havza alanı ve ay için mm olarak yazılır."
    },
    {
      "heading": "Sıfır değişim koşulu",
      "body": "Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar. 60 mm yağışta birinci hesap 60 − 25 − 35 = 0 mm, ikincisi 60 − 25 − 55 = −20 mm verir. İkinci hesapta ay sonuna doğru depodaki su azalmıştır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Hesapta yağışın ve buharlaşmanın alan ortalamaları gerekir. Ölçüm hataları da farkta biriktiğinden bütçeden çıkarılan depolama değişimi, tek başına kesin bir yeraltı suyu ölçümü sayılamaz. Hangi akıların giriş veya çıkış sayılacağını belirleyen çizgi veya yüzey."
    },
    {
      "heading": "Aynı birime çevir",
      "body": "Her ay dereden 25 mm, buharlaşma ve bitkilerin terlemesiyle 35 mm ayrılıyor. Bütün miktarları aynı havza alanına bölerek su yüksekliği cinsinden yazıyoruz. İki aydaki toplam çıkış 120 mm. Havza sınırını geçen başka su olmadığını varsay.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dengeden açığa</strong>",
        "Ayda 60 mm yağış ve 25 mm akış ölçülüyor. Buharlaşma ve terleme toplamı 35 mm’den 55 mm’ye çıkarsa ne değişir?",
        "İlk durumda 60 − 25 − 35 = 0 mm. İkincisinde 60 − 25 − 55 = −20 mm.",
        "Ek kayıp depodan karşılanırsa ay sonunda depoda 20 mm daha az su bulunur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#aydan-aya\">İkinci aya ne devrettin?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İkinci aya ne devrettin?",
        "id": "deney-aydan-aya",
        "predict": "Dönem sonunda aynı suyu bırakan iki yağış takvimi ilk ayın sonunda da aynı sonucu verir mi?",
        "do": "Önce yağışları 50 ve 70 mm seç. Sonra iki değerin yerini değiştir.",
        "observe": "Orta depoda önce 70, sonra 90 mm görürsün. Sağdaki depo iki durumda da başlangıç çizgisinde biter.",
        "explain": "Kapasite aşımı veya su azlığına bağlı çıkış değişimi hesaba katılmadı. Altın çizgi ilk gündeki su miktarıdır."
      },
      {
        "title": "Yağışsız bütçe",
        "predict": "Yağışsız bir ayda dere akmaya devam ederse su nereden gelir?",
        "do": "“Aylık yağış” sürgüsünde 0 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 0 mm değerinde ET 35 mm için -60 mm, ET 55 mm için -80 mm okunur.",
        "explain": "Çıkış ve buharlaşma sürüyorsa gerekli su önceden birikmiş depodan karşılanır.",
        "id": "deney-yagissiz-butce"
      },
      {
        "title": "Sıfır değişim koşulu",
        "predict": "60 mm yağışta iki bütçeden yalnız biri neden kapanır?",
        "do": "“Aylık yağış” sürgüsünde 60 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 60 mm değerinde ET 35 mm için 0 mm, ET 55 mm için -20 mm okunur.",
        "explain": "Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar.",
        "id": "deney-sifir-degisim-kosulu"
      },
      {
        "title": "Paralel bütçeler",
        "predict": "Yağış 120 mm olunca iki hesapta depolama değişimleri arasındaki fark değişir mi?",
        "do": "“Aylık yağış” sürgüsünde 120 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 120 mm değerinde ET 35 mm için 60 mm, ET 55 mm için 40 mm okunur.",
        "explain": "Yağışı değiştirmek iki hesabı aynı miktarda kaydırır, ET belirsizliği ayrı kalır.",
        "id": "deney-paralel-butceler"
      }
    ]
  },
  "wow": [
    {
      "title": "Yağışsız bütçe",
      "body": "Çıkış ve buharlaşma sürüyorsa gerekli su önceden birikmiş depodan karşılanır. ET 35 mm için -60 mm, ET 55 mm için -80 mm okunur."
    },
    {
      "title": "Sıfır değişim koşulu",
      "body": "Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar. ET 35 mm için 0 mm, ET 55 mm için -20 mm okunur."
    },
    {
      "title": "Paralel bütçeler",
      "body": "Yağışı değiştirmek iki hesabı aynı miktarda kaydırır, ET belirsizliği ayrı kalır. ET 35 mm için 60 mm, ET 55 mm için 40 mm okunur."
    }
  ],
  "worked": {
    "title": "Aralık açığı kapatıyor",
    "prompt": "İlk depoda 80 mm varken kasımda 50 mm, aralıkta 70 mm yağış düşerse ay sonlarında ne olur?",
    "steps": [
      "Kasımın değişimi 50 − 60 = −10 mm olur.",
      "Aralık ayına 80 − 10 = 70 mm ile başlarsın.",
      "Aralık değişimi 70 − 60 = 10 mm. Son depoya bu miktarı ekle."
    ],
    "result": "İki ay sonunda yine 80 mm su var. Kasımda on milimetrelik rezerv kullanıp aralıkta yerine koydun."
  },
  "misconceptions": [
    {
      "myth": "Bütçedeki eksi işareti fiziksel olarak imkânsızdır.",
      "truth": "Toprağın veya gölün önceki aylardan kalan suyu kullanılınca depolama azalabilir."
    },
    {
      "myth": "Bir aylık fark bütün havzanın toplam su miktarıdır.",
      "truth": "Fark yalnız seçilen dönem içindeki stok değişimini verir; başlangıç stoku bilinmeden toplam bulunamaz."
    }
  ],
  "glossary": [
    {
      "term": "Su bütçesi",
      "definition": "Belirlenmiş bir alan ve süre için su girişleri, çıkışları ve stok değişiminin hesabı."
    },
    {
      "term": "Depolama değişimi",
      "definition": "Dönem sonu ve başında sınır içinde bulunan su miktarları arasındaki fark."
    },
    {
      "term": "Buharlaşma-terleme",
      "definition": "Sudan, topraktan ve bitkilerden atmosfere geçen birleşik akı."
    },
    {
      "term": "Akış yüksekliği",
      "definition": "Havzadan çıkan hacmin havza alanına bölünmesiyle bulunan su kalınlığı."
    },
    {
      "term": "Sistem sınırı",
      "definition": "Hangi akıların giriş veya çıkış sayılacağını belirleyen çizgi veya yüzey."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı ayın sonunda toprağın nemiyle göl düzeyindeki değişimi bağımsız ölçersen, bütçenin hangi depolara işaret ettiğini araştırabilirsin. Bu karşılaştırmada ay başı ve ay sonu zamanlarını eşleştir. Hesapta yağışın ve buharlaşmanın alan ortalamaları gerekir. Ölçüm hataları da farkta biriktiğinden bütçeden çıkarılan depolama değişimi, tek başına kesin bir yeraltı suyu ölçümü sayılamaz."
    ],
    "topics": [
      "Su bütçesi",
      "Buharlaşma-terleme",
      "Sistem sınırı"
    ]
  },
  "quiz": [
    {
      "question": "Bir ayın depolama değişimi −10 mm ise ne bilirsin?",
      "options": [
        "Çıkış girişten 10 mm fazla",
        "Depoda 10 mm kaldı",
        "Yağış düşmedi"
      ],
      "answer": 0,
      "explanation": "Değişim giriş eksi çıkıştır. Kalan suyu hesaplamak için başlangıç miktarını da bilmelisin."
    },
    {
      "question": "Yağışsız bir ayda 25 mm akış ve 55 mm buharlaşma ile terleme kaybı ölçüldü. Depolama değişimi ne kadar?",
      "options": [
        "-80 mm",
        "-40 mm",
        "40 mm"
      ],
      "answer": 0,
      "explanation": "Toplam çıkış 80 mm, giriş sıfır. Değişim −80 mm olur."
    },
    {
      "question": "120 mm yağış, 25 mm akış ve toplam 35 mm buharlaşma ile terleme kaybı olan ayda depolama değişimi nedir?",
      "options": [
        "60 mm",
        "90 mm",
        "150 mm"
      ],
      "answer": 0,
      "explanation": "Girişten iki çıkışı da çıkar. 120 − 25 − 35 = 60 mm su depoya eklenir."
    }
  ],
  "next": [
    {
      "href": "iklim-ve-sera-etkisi.html",
      "title": "İklim ve Sera Etkisi",
      "why": "İklim ve Sera Etkisi dersindeki örneği bu çalışmada kullandığın su bütçesi kavramıyla ilişkilendir."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Atmosfer ve Hava dersindeki örneği bu çalışmada kullandığın su bütçesi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "USGS · Akarsu debisi ve su döngüsü",
      "url": "https://www.usgs.gov/water-science-school/science/streamflow-and-water-cycle",
      "note": "Akarsu akışının yağış, zaman ve havza yüzeyiyle ilişkisini açıklar."
    },
    {
      "title": "FAO 56 · Kök bölgesinde su dengesi",
      "url": "https://www.fao.org/4/X0490E/x0490e0e.htm",
      "note": "Toprak suyu, kök derinliği ve su stresi varsayımlarını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Havzanın aralık sonunda yine aynı miktarda suyu varsa kasımda da böyle miydi?",
    "intro": "Kasım başında toprakta ve yer altında bir miktar su var. Havzanın tamamına yaysak 80 milimetre derinliğinde olurdu. Ayda toplam 60 milimetre çıkış varsa, kurak bir kasımın izini aralık sonundaki ölçümden okuyabilir misin?",
    "lens": "Başlangıç düzeyini gösteren kesikli çizgiyi izle. Kaydedilen değişim eksiye düştüğünde depodaki su gerçekten bitmiş mi?",
    "practice": "İki ayı art arda bağla",
    "takeaway": "Her ayın kapanış miktarı sonraki ayın başlangıcıdır. Aylık değişimleri topladığında aradaki kapanışlar birbirini götürür. Kalan fark son miktarla ilk miktar arasındadır."
  },
  "moments": {
    "35 mm": {
      "at": 760,
      "question": "ET göstergesi 17,5 mm’deyken depoda 20 mm’den ne kadar fazla su var?",
      "description": "70 mm yağıştan 25 mm dere akışını ve 17,5 mm buharlaşma ile terlemeyi çıkar. Fark +27,5 mm. Toplam 47,5 mm su var."
    },
    "55 mm": {
      "at": 760,
      "question": "Şimdilik başlangıç çizgisinin üstünde kalan su bütün ayı böyle bitirir mi?",
      "description": "Bu anda 27,5 mm buharlaşma ve terleme oldu. Depo 37,5 mm’de. Kalan 27,5 mm de çıktığında 10 mm su kalacak."
    }
  }
};
