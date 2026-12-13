window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["havza-su-butcesi"] = {
  "slug": "havza-su-butcesi",
  "predict": "Akış ve buharlaşma hesaba katılınca havzada depolanan su kaç milimetre değişir?",
  "transfer": {
    "prompt": "Bir ayda havzaya 40 mm yağış düşüyor. Buharlaşma ve terlemeyle 30 mm, dereyle 25 mm su çıkıyor. Başka giriş ya da çıkış yoksa fazladan 15 mm nereden gelmiş olabilir?",
    "answer": "Toplam çıkış 55 mm olduğundan depolama 15 mm azalır. Önceki aylardan kalan toprak nemi veya yer altı suyu bu farkı karşılayabilir. Bütçe, suyun hangi depodan çıktığını tek başına söylemez."
  },
  "title": "Havzada Su Bütçesi Kapanışı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir havzada ölçülen yağış ve çıkış akışı birbirini tutmadığında depolama değişimi nasıl bulunur? Sınırdan geçen girdiler ile çıktılar arasındaki fark, aynı zaman aralığındaki depolama değişimidir.",
  "hook": "Ayın başında havzada 20 mm su depolanmış olsun. Ay boyunca 70 mm yağış düşüyor. Akarsu 25 mm, buharlaşma ve terleme de 55 mm su götürürse yağıştan fazla su nasıl çıkabilir?",
  "bigIdea": "Depolamadaki değişimi bulmak için giren sudan çıkan suyu çıkar. Sonuç eksi çıkarsa havza, önceden depoladığı suyun bir bölümünü kullanmıştır. <strong>Son su miktarını</strong> bulurken bu değişimi başlangıçtaki miktara eklemeyi unutma.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Havzada Su Bütçesi Kapanışı grafiğine dön</a>. Yatay eksen aylık yağış (mm), düşey eksen mm. Kesikli çizgi ET 55 mm durumunu gösterir.",
    "experiments": [
      {
        "title": "Yağışsız bütçe",
        "predict": "Yağışsız bir ayda dere akmaya devam ederse su nereden gelir?",
        "do": "“Aylık yağış” sürgüsünde 0 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 0 mm değerinde ET 35 mm için -60 mm, ET 55 mm için -80 mm okunur.",
        "explain": "Çıkış ve buharlaşma sürüyorsa gerekli su önceden birikmiş depodan karşılanır."
      },
      {
        "title": "Sıfır değişim koşulu",
        "predict": "60 mm yağışta iki bütçeden yalnız biri neden kapanır?",
        "do": "“Aylık yağış” sürgüsünde 60 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 60 mm değerinde ET 35 mm için 0 mm, ET 55 mm için -20 mm okunur.",
        "explain": "Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar."
      },
      {
        "title": "Paralel bütçeler",
        "predict": "Yağış 120 mm olunca iki hesapta depolama değişimleri arasındaki fark değişir mi?",
        "do": "“Aylık yağış” sürgüsünde 120 mm değerini seç. ET 35 mm ile ET 55 mm satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Aylık yağış 120 mm değerinde ET 35 mm için 60 mm, ET 55 mm için 40 mm okunur.",
        "explain": "Yağışı değiştirmek iki hesabı aynı miktarda kaydırır, ET belirsizliği ayrı kalır."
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
    "title": "Sıfır değişim koşulu",
    "prompt": "Bir aylık kayıtta dere çıkışından geçen hacim havzanın alanına bölündüğünde 25 mm elde ediliyor. Yağış değişirken ilk hesapta buharlaşma-terleme 35 mm, ikinci hesapta 55 mm kabul ediliyor. Havza sınırından yeraltı suyu geçmediği varsayılıyor. Aylık yağış 60 mm için ET 35 mm ve ET 55 mm değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Aylık yağış 60 mm için iki durumu aynı birimle yaz. ΔS = P − Q − ET. Bütün terimler aynı havza alanı ve ay için mm olarak yazılır.",
      "60 mm yağışta birinci hesap 60 − 25 − 35 = 0 mm, ikincisi 60 − 25 − 55 = −20 mm verir. İkinci hesapta ay sonuna doğru depodaki su azalmıştır.",
      "Çizelgenin 60 mm satırında hesabı denetle. ET 35 mm için 0 mm, ET 55 mm için -20 mm okunur."
    ],
    "result": "ET 35 mm için 0 mm, ET 55 mm için -20 mm okunur. Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar."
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
      "question": "İki hesabın arasındaki düşey uzaklığı hangi terim belirler?",
      "options": [
        "Buharlaşma-terleme varsayımları arasındaki 20 mm fark",
        "Takvimdeki ayın adı",
        "Dere çıkışının deniz seviyesinden yüksekliği"
      ],
      "answer": 0,
      "explanation": "Sınırdan geçen girdiler ile çıktılar arasındaki fark, aynı zaman aralığındaki depolama değişimidir. Negatif değer suyun eksik ölçüldüğünü tek başına göstermez. Giriş toplam çıkışa eşit olduğunda depolama değişmez. Daha yüksek ET aynı yağışta açığa yol açar."
    },
    {
      "question": "Havzada Su Bütçesi Kapanışı örneğinde Aylık yağış 0 mm iken “ET 55 mm” için hangi değer elde edilir?",
      "options": [
        "-80 mm",
        "-40 mm",
        "40 mm"
      ],
      "answer": 0,
      "explanation": "ΔS = P − Q − ET. Bütün terimler aynı havza alanı ve ay için mm olarak yazılır. ET 35 mm için -60 mm, ET 55 mm için -80 mm okunur."
    },
    {
      "question": "Havzada Su Bütçesi Kapanışı örneğinde Aylık yağış 120 mm iken “ET 35 mm” için hangi değer elde edilir?",
      "options": [
        "60 mm",
        "90 mm",
        "150 mm"
      ],
      "answer": 0,
      "explanation": "ΔS = P − Q − ET. Bütün terimler aynı havza alanı ve ay için mm olarak yazılır. ET 35 mm için 60 mm, ET 55 mm için 40 mm okunur."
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
  "revision": "Aralık 2026"
};
