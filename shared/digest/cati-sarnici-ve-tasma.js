window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cati-sarnici-ve-tasma"] = {
  "slug": "cati-sarnici-ve-tasma",
  "title": "Çatı Sarnıcında Taşma",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı büyüklükte iki sarnıç, yağmur başladığında niçin farklı miktarda su tutar? Yağıştan yakalanan yeni suyu sarnıcın toplam kapasitesi ile o andaki boş hacmin küçük olanı sınırlar.",
  "hook": "Aynı büyüklükte iki sarnıç, yağmur başladığında niçin farklı miktarda su tutar? Yüz metrekarelik bir çatının topladığı su iki örnek sarnıçtan birine gidiyor.",
  "predict": "Çatılardan su gelişi durduğunda sağdaki sarnıçtan kaç litre su taşmış olur?",
  "transfer": {
    "prompt": "Bir sarnıçta 70 litre boş yer var. Yağmur 20 m² çatıya eşit biçimde 5 mm düşüyor. Bütün su sarnıca yönlendirilirse ne kadarı taşar?",
    "answer": "Çatının her metrekaresinden beş litre, toplamda 100 litre su gelir. Sarnıcın boş bölümüne 70 litre sığar. Yağış sırasında su kullanılmadığını varsayarsak 30 litre taşar."
  },
  "bigIdea": "Sarnıçta biriken yeni su miktarını, çatıdan gelen su ile sarnıçta kalan boş hacimden hangisi daha küçükse o belirler. Bir milimetre yağış bir metrekarede bir litreye karşılık gelir.",
  "story": [
    "Yüz metrekarelik bir çatının topladığı su iki örnek sarnıçtan birine gidiyor. İkisinin kapasitesi de 2.000 litre. İlki boş, ikincisinde 1.200 litre var. Çatıya düşen yağışın onda sekizi oluğa ulaşıyor. Yağış yokken yarıdan fazla dolu sarnıcın yeni su kazancı nedir?",
    "Bahçe sulamasını yağmurdan önce ya da sonra yapmak depoda farklı boşluk bırakır. Sarnıcın yıllık katkısını öngörmek için tek sağanak yerine günlük yağış ve çekiş dizisi gerekir. Oluktaki ilk kayıp sabit bir oranla temsil ediliyor. Yağış boyunca su çekilmediği ve depoya başka akış gelmediği varsayılıyor. Kullanım amacı için su niteliği ayrıca incelenir. 30 mm yağışta boş başlayan sarnıcın taşması ne kadardır?"
  ],
  "core": [
    {
      "heading": "Sarnıç",
      "body": "Çatıdan veya başka bir toplama yüzeyinden gelen suyu biriktiren depo. Sarnıçta biriken yeni su miktarını, çatıdan gelen su ile sarnıçta kalan boş hacimden hangisi daha küçükse o belirler. Bir milimetre yağış bir metrekarede bir litreye karşılık gelir.",
      "formula": "Yeni tutulan su = min(80 × yağışın mm değeri, başlangıçta boş litre)."
    },
    {
      "heading": "Sarnıca sığan pay",
      "body": "Oluğun toplama verimi iki deneyde aynı kalır. Fark, depodaki kullanılabilir yerdir. 15 mm yağışta olukta 1.200 litre toplanır. Boş sarnıç tamamını alır. Başlangıçta 1.200 litre su bulunan sarnıcın yalnız 800 litre boşluğu olduğundan 400 litre taşar."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Oluktaki ilk kayıp sabit bir oranla temsil ediliyor. Yağış boyunca su çekilmediği ve depoya başka akış gelmediği varsayılıyor. Suyun istenen kullanıma uygunluğu ayrıca incelenir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Çatı Sarnıcında Taşma grafiğine dön</a>. Yatay eksen çatıya düşen yağış (mm), düşey eksen L. Kesikli çizgi 1.200 L ile başlayan sarnıç durumunu gösterir.",
    "experiments": [
      {
        "title": "Yeni suyun başlangıcı",
        "predict": "Yağış yokken yarıdan fazla dolu sarnıcın yeni su kazancı nedir?",
        "do": "“Çatıya düşen yağış” sürgüsünde 0 mm değerini seç. Boş başlayan sarnıç ile 1.200 L ile başlayan sarnıç satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çatıya düşen yağış 0 mm değerinde Boş başlayan sarnıç için 0 L, 1.200 L ile başlayan sarnıç için 0 L okunur.",
        "explain": "Önceden depoda bulunan 1.200 litre bu olayın kazancı olarak yazılmaz."
      },
      {
        "title": "Sarnıca sığan pay",
        "predict": "15 mm yağışta aynı oluğa bağlanan iki sarnıç arasındaki kayıp nerede oluşur?",
        "do": "“Çatıya düşen yağış” sürgüsünde 15 mm değerini seç. Boş başlayan sarnıç ile 1.200 L ile başlayan sarnıç satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çatıya düşen yağış 15 mm değerinde Boş başlayan sarnıç için 1200 L, 1.200 L ile başlayan sarnıç için 800 L okunur.",
        "explain": "Oluğun toplama verimi iki deneyde aynı kalır. Fark, depodaki kullanılabilir yerdir."
      },
      {
        "title": "Taşma eşiğinin ötesi",
        "predict": "30 mm yağışta boş başlayan sarnıcın taşması ne kadardır?",
        "do": "“Çatıya düşen yağış” sürgüsünde 30 mm değerini seç. Boş başlayan sarnıç ile 1.200 L ile başlayan sarnıç satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çatıya düşen yağış 30 mm değerinde Boş başlayan sarnıç için 2000 L, 1.200 L ile başlayan sarnıç için 800 L okunur.",
        "explain": "Çatıdan 2.400 litre gelir. Başlangıçta boş olan 2.000 litrelik sarnıcın da 400 litresi taşar."
      }
    ]
  },
  "wow": [
    {
      "title": "Yeni suyun başlangıcı",
      "body": "Önceden depoda bulunan 1.200 litre bu olayın kazancı olarak yazılmaz. Boş başlayan sarnıç için 0 L, 1.200 L ile başlayan sarnıç için 0 L okunur."
    },
    {
      "title": "Sarnıca sığan pay",
      "body": "Oluğun toplama verimi iki deneyde aynı kalır. Fark, depodaki kullanılabilir yerdir. Boş başlayan sarnıç için 1200 L, 1.200 L ile başlayan sarnıç için 800 L okunur."
    },
    {
      "title": "Taşma eşiğinin ötesi",
      "body": "Çatıdan 2.400 litre gelir. Başlangıçta boş olan 2.000 litrelik sarnıcın da 400 litresi taşar. Boş başlayan sarnıç için 2000 L, 1.200 L ile başlayan sarnıç için 800 L okunur."
    }
  ],
  "worked": {
    "title": "Sarnıca sığan pay",
    "prompt": "Yüz metrekarelik bir çatının topladığı su iki örnek sarnıçtan birine gidiyor. İkisinin kapasitesi de 2.000 litre. İlki boş, ikincisinde 1.200 litre var. Çatıya düşen yağışın onda sekizi oluğa ulaşıyor. Çatıya düşen yağış 15 mm için Boş başlayan sarnıç ve 1.200 L ile başlayan sarnıç değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Çatıya düşen yağış 15 mm için iki durumu aynı birimle yaz. Yeni tutulan su = min(80 × yağışın mm değeri, başlangıçta boş litre).",
      "15 mm yağışta olukta 1.200 litre toplanır. Boş sarnıç tamamını alır. Başlangıçta 1.200 litre su bulunan sarnıcın yalnız 800 litre boşluğu olduğundan 400 litre taşar.",
      "Çizelgenin 15 mm satırında hesabı denetle. Boş başlayan sarnıç için 1200 L, 1.200 L ile başlayan sarnıç için 800 L okunur."
    ],
    "result": "Boş başlayan sarnıç için 1200 L, 1.200 L ile başlayan sarnıç için 800 L okunur. Oluğun toplama verimi iki deneyde aynı kalır. Fark, depodaki kullanılabilir yerdir."
  },
  "misconceptions": [
    {
      "myth": "Büyük depo her olayda kapasitesi kadar yeni su kazanır.",
      "truth": "Gelen yağış azsa depoya yalnız gelen miktar eklenebilir, önceden doluysa boşluk daha da küçüktür."
    },
    {
      "myth": "Grafik depodaki toplam suyu gösterir.",
      "truth": "Düşey eksen yalnız o yağışta yeni yakalanan suyu ölçer, başlangıçtaki suyu eklemez."
    }
  ],
  "glossary": [
    {
      "term": "Sarnıç",
      "definition": "Çatıdan veya başka bir toplama yüzeyinden gelen suyu biriktiren depo."
    },
    {
      "term": "Boş hacim",
      "definition": "Depo kapasitesinin henüz suyla dolmamış bölümü."
    },
    {
      "term": "Çatı verimi",
      "definition": "Düşen yağışın oluğa ulaşabilen hacim kesri."
    },
    {
      "term": "Taşma",
      "definition": "Boş hacim kalmayınca çıkıştan uzaklaşan su."
    },
    {
      "term": "Tutulan hacim",
      "definition": "Olay sırasında girişten depoya gerçekten eklenen su miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bahçe sulamasını yağmurdan önce ya da sonra yapmak depoda farklı boşluk bırakır. Sarnıcın yıllık katkısını öngörmek için tek sağanak yerine günlük yağış ve çekiş dizisi gerekir. Oluktaki ilk kayıp sabit bir oranla temsil ediliyor. Yağış boyunca su çekilmediği ve depoya başka akış gelmediği varsayılıyor. Kullanım amacı için su niteliği ayrıca incelenir."
    ],
    "topics": [
      "Sarnıç",
      "Çatı verimi",
      "Tutulan hacim"
    ]
  },
  "quiz": [
    {
      "question": "Yağmurdan önce depodan su çekilirse değişen ilk büyüklük hangisidir?",
      "options": [
        "Yeni suyun girebileceği boş hacim",
        "Çatının yatay izdüşüm alanı",
        "Bir milimetrenin litre karşılığı"
      ],
      "answer": 0,
      "explanation": "Sarnıçta biriken yeni su miktarını, çatıdan gelen su ile sarnıçta kalan boş hacimden hangisi daha küçükse o belirler. Bir milimetre yağış bir metrekarede bir litreye karşılık gelir. Oluğun toplama verimi iki deneyde aynı kalır. Fark, depodaki kullanılabilir yerdir."
    },
    {
      "question": "Çatı Sarnıcında Taşma örneğinde Çatıya düşen yağış 0 mm iken “1.200 L ile başlayan sarnıç” için hangi değer elde edilir?",
      "options": [
        "0 L",
        "1 L",
        "2 L"
      ],
      "answer": 0,
      "explanation": "Yeni tutulan su = min(80 × yağışın mm değeri, başlangıçta boş litre). Boş başlayan sarnıç için 0 L, 1.200 L ile başlayan sarnıç için 0 L okunur."
    },
    {
      "question": "Çatı Sarnıcında Taşma örneğinde Çatıya düşen yağış 30 mm iken “Boş başlayan sarnıç” için hangi değer elde edilir?",
      "options": [
        "2000 L",
        "3000 L",
        "5000 L"
      ],
      "answer": 0,
      "explanation": "Yeni tutulan su = min(80 × yağışın mm değeri, başlangıçta boş litre). Boş başlayan sarnıç için 2000 L, 1.200 L ile başlayan sarnıç için 800 L okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın sarnıç kavramıyla ilişkilendir."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın sarnıç kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yeşil altyapı türleri",
      "url": "https://www.epa.gov/green-infrastructure/types-green-infrastructure",
      "note": "Geçirimli yüzey, yağmur deposu ve bitkili alanın işlevlerini karşılaştırır."
    },
    {
      "title": "USGS · Yüzey akışı",
      "url": "https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle",
      "note": "Yüzeyde ilerleyen suyu sızma ve depolamadan ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
