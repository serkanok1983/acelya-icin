window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gecirimsiz-yuzey-ve-akis"] = {
  "slug": "gecirimsiz-yuzey-ve-akis",
  "predict": "Açık zeminden ve kaplamadan gelen su kolektörde toplam kaç metreküp olur?",
  "transfer": {
    "prompt": "Bir okul 100 m² asfaltı çimle değiştiriyor. 10 mm yağışta akış katsayısı 0,9’dan 0,3’e inerse çıkışa ulaşan su ne kadar azalır?",
    "answer": "Bu alana yağan su 100 × 0,01 = 1 m³ eder. Önce 0,9 m³, sonra 0,3 m³ su çıkışa ulaşır. Basit alan modeline göre fark 0,6 m³, yani 600 litredir."
  },
  "title": "Geçirimsiz Yüzeyin Akış Payı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir meydanın yalnız yarısı kaplanırsa yağıştan doğan akış neden tam yarıya karşılık gelmez? Alan ağırlıklı akış katsayısı her yüzeyin yağıştan akışa geçen payını alan oranıyla çarpar.",
  "hook": "Yağmur bir meydanın üstüne toplam 20 m³ su bırakıyor. Yarısı taş döşeli bir meydanda kolektöre ulaşan suyu hesaplarken yalnız taşların üzerine düşen yağmuru saymak yeterli mi?",
  "bigIdea": "Yağışın ne kadarının aktığını bulmak için meydanı ikiye ayır. Her kesime düşen yağış hacmini o yüzeyin <strong>akış katsayısıyla</strong> çarp. Toplam akışa kaplama kadar sıkışmış toprak veya bitkili alan da katkıda bulunabilir.",
  "story": [
    "Bin metrekarelik bir meydanda 20 mm yağış, toplam 20 m³ su demektir. Kaplı kesimde yağışın 0,9’u çıkışa ulaşıyor. Açık kesimin sıkışmış olduğu ilk durumda katsayı 0,4, bitkili olduğu ikinci durumda 0,2 alınsın. Kaplı yüzey yokken sıkışmış toprakta su akışı olur mu?",
    "Bir mahallede iki aynı büyüklükte otoparkın çıkışını karşılaştırırken, geçirimsiz alanın nereye boşaldığını haritaya işle. Yeşil şeride akan suyla doğrudan oluğa giden su farklı bir çıkış eğrisi üretebilir. Katsayılar örnek olay için seçilmiştir. Eğim, toprak nemi ve kaplı kesimlerin su yoluna bağlanma biçimi başka bir olayda değişir. Hesap yalnız hacmi verir, doruk debisini vermez. Tüm meydan kaplandığında iki eğri neden buluşur?"
  ],
  "core": [
    {
      "heading": "Geçirimsiz alan",
      "body": "Suyun alttaki zemine sızmasını büyük ölçüde engelleyen yüzey. Alan ağırlıklı akış katsayısı her yüzeyin yağıştan akışa geçen payını alan oranıyla çarpar. Açık toprağın da akışa katkısı olabilir.",
      "formula": "V = 20 m³ × [0,9 f + Cₐ(1−f)]. f kaplı alanın toplam alandaki kesridir."
    },
    {
      "heading": "İki yarım alan",
      "body": "Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir. Meydanın yarısı kaplıyken sıkışmış zeminde 20 × (0,45 + 0,20) = 13 m³, bitkili zeminde 20 × (0,45 + 0,10) = 11 m³ su çıkışa ulaşır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Katsayılar örnek olay için seçilmiştir. Eğim, toprak nemi ve kaplı kesimlerin su yoluna bağlanma biçimi başka bir olayda değişir. Hesap yalnız hacmi verir, doruk debisini vermez. Tek bir yağış döneminde çıkıştan geçen toplam su miktarı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Geçirimsiz Yüzeyin Akış Payı grafiğine dön</a>. Yatay eksen kaplı alan oranı (%), düşey eksen m³. Kesikli çizgi Açık kesim bitkili durumunu gösterir.",
    "experiments": [
      {
        "title": "Tam açık yüzey",
        "predict": "Kaplı yüzey yokken sıkışmış toprakta su akışı olur mu?",
        "do": "“Kaplı alan oranı” sürgüsünde 0 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 0 % değerinde Açık kesim sıkışmış için 8 m³, Açık kesim bitkili için 4 m³ okunur.",
        "explain": "Gelen 20 m³ suyun tamamının sızması gerekmez. Toprakta kullanılan katsayı çıkıştaki payı belirler."
      },
      {
        "title": "İki yarım alan",
        "predict": "Yarı kaplı bir meydanda açık yüzeyin niteliği akışı kaç metreküp değiştirir?",
        "do": "“Kaplı alan oranı” sürgüsünde 50 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 50 % değerinde Açık kesim sıkışmış için 13 m³, Açık kesim bitkili için 11 m³ okunur.",
        "explain": "Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir."
      },
      {
        "title": "Tam kaplı yüzey",
        "predict": "Tüm meydan kaplandığında iki eğri neden buluşur?",
        "do": "“Kaplı alan oranı” sürgüsünde 100 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 100 % değerinde Açık kesim sıkışmış için 18 m³, Açık kesim bitkili için 18 m³ okunur.",
        "explain": "Kaplı kesim bütün meydanı kaplayınca açık zeminin katsayısı sıfır alanla çarpılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tam açık yüzey",
      "body": "Gelen 20 m³ suyun tamamının sızması gerekmez. Toprakta kullanılan katsayı çıkıştaki payı belirler. Açık kesim sıkışmış için 8 m³, Açık kesim bitkili için 4 m³ okunur."
    },
    {
      "title": "İki yarım alan",
      "body": "Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir. Açık kesim sıkışmış için 13 m³, Açık kesim bitkili için 11 m³ okunur."
    },
    {
      "title": "Tam kaplı yüzey",
      "body": "Kaplı kesim bütün meydanı kaplayınca açık zeminin katsayısı sıfır alanla çarpılır. Açık kesim sıkışmış için 18 m³, Açık kesim bitkili için 18 m³ okunur."
    }
  ],
  "worked": {
    "title": "İki yarım alan",
    "prompt": "Bin metrekarelik bir meydanda 20 mm yağış, toplam 20 m³ su demektir. Kaplı kesimde yağışın 0,9’u çıkışa ulaşıyor. Açık kesimin sıkışmış olduğu ilk durumda katsayı 0,4, bitkili olduğu ikinci durumda 0,2 alınsın. Kaplı alan oranı 50 % için Açık kesim sıkışmış ve Açık kesim bitkili değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Kaplı alan oranı 50 % için iki durumu aynı birimle yaz. V = 20 m³ × [0,9 f + Cₐ(1−f)]. f kaplı alanın toplam alandaki kesridir.",
      "Meydanın yarısı kaplıyken sıkışmış zeminde 20 × (0,45 + 0,20) = 13 m³, bitkili zeminde 20 × (0,45 + 0,10) = 11 m³ su çıkışa ulaşır.",
      "Çizelgenin 50 % satırında hesabı denetle. Açık kesim sıkışmış için 13 m³, Açık kesim bitkili için 11 m³ okunur."
    ],
    "result": "Açık kesim sıkışmış için 13 m³, Açık kesim bitkili için 11 m³ okunur. Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir."
  },
  "misconceptions": [
    {
      "myth": "Sadece beton yüzeyler akış üretir.",
      "truth": "Eğimin ve su alma hızının etkisiyle açık zeminde de yağışın bir bölümü yüzeyden akabilir."
    },
    {
      "myth": "Hacimden tepe debisi doğrudan okunur.",
      "truth": "Çıkışa geliş süresi bilinmiyorsa olayın en yüksek anlık debisi hacimden belirlenemez."
    }
  ],
  "glossary": [
    {
      "term": "Geçirimsiz alan",
      "definition": "Suyun alttaki zemine sızmasını büyük ölçüde engelleyen yüzey."
    },
    {
      "term": "Akış katsayısı",
      "definition": "Yağış hacminin çıkışta akış olarak görülen kesri."
    },
    {
      "term": "Alan ağırlığı",
      "definition": "Bir yüzey türünün bütün alan içindeki payı."
    },
    {
      "term": "Hidrolik bağlantı",
      "definition": "Yüzeyde toplanan suyun yağmur ağına veya dereye ulaşma yolu."
    },
    {
      "term": "Olay hacmi",
      "definition": "Tek bir yağış döneminde çıkıştan geçen toplam su miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir mahallede iki aynı büyüklükte otoparkın çıkışını karşılaştırırken, geçirimsiz alanın nereye boşaldığını haritaya işle. Yeşil şeride akan suyla doğrudan oluğa giden su farklı bir çıkış eğrisi üretebilir. Katsayılar örnek olay için seçilmiştir. Eğim, toprak nemi ve kaplı kesimlerin su yoluna bağlanma biçimi başka bir olayda değişir. Hesap yalnız hacmi verir, doruk debisini vermez."
    ],
    "topics": [
      "Geçirimsiz alan",
      "Alan ağırlığı",
      "Olay hacmi"
    ]
  },
  "quiz": [
    {
      "question": "Açık zemin iyileştirildiğinde fark hangi durumda kaybolur?",
      "options": [
        "Açık alanın payı sıfıra indiğinde",
        "Yağış yüksekliği santimetreyle yazıldığında",
        "Kaplı alanın katsayısı aynı kaldığı her durumda"
      ],
      "answer": 0,
      "explanation": "Alan ağırlıklı akış katsayısı her yüzeyin yağıştan akışa geçen payını alan oranıyla çarpar. Açık toprağın da akışa katkısı olabilir. Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir."
    },
    {
      "question": "Geçirimsiz Yüzeyin Akış Payı örneğinde Kaplı alan oranı 0 % iken “Açık kesim bitkili” için hangi değer elde edilir?",
      "options": [
        "4 m³",
        "6 m³",
        "10 m³"
      ],
      "answer": 0,
      "explanation": "V = 20 m³ × [0,9 f + Cₐ(1−f)]. f kaplı alanın toplam alandaki kesridir. Açık kesim sıkışmış için 8 m³, Açık kesim bitkili için 4 m³ okunur."
    },
    {
      "question": "Geçirimsiz Yüzeyin Akış Payı örneğinde Kaplı alan oranı 100 % iken “Açık kesim sıkışmış” için hangi değer elde edilir?",
      "options": [
        "18 m³",
        "27 m³",
        "45 m³"
      ],
      "answer": 0,
      "explanation": "V = 20 m³ × [0,9 f + Cₐ(1−f)]. f kaplı alanın toplam alandaki kesridir. Açık kesim sıkışmış için 18 m³, Açık kesim bitkili için 18 m³ okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın geçirimsiz alan kavramıyla ilişkilendir."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Atmosfer ve Hava dersindeki örneği bu çalışmada kullandığın geçirimsiz alan kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "EPA · Kentleşme ve yağış akışı",
      "url": "https://www.epa.gov/sourcewaterprotection/urbanization-and-stormwater-runoff",
      "note": "Yüzey örtüsünün ve geçirimsiz alanların yağış sonrasındaki etkisini tartışır."
    },
    {
      "title": "USGS · Yüzey akışı",
      "url": "https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle",
      "note": "Yüzeyde ilerleyen suyu sızma ve depolamadan ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
