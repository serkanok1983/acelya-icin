window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gecirimsiz-yuzey-ve-akis"] = {
  "slug": "gecirimsiz-yuzey-ve-akis",
  "predict": "Açık zeminden ve kaplamadan gelen su kolektörde toplam kaç metreküp olur?",
  "transfer": {
    "prompt": "Akış payı %90’dan %40’a iniyorsa 5 m³ daha az su toplamak için kaç metrekare açmalısın?",
    "answer": "Her metrekarede 0,02 × 0,50 = 0,01 m³ azalma beklenir. Beşi 0,01’e bölünce 500 m² çıkar."
  },
  "title": "Geçirimsiz Yüzeyin Akış Payı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki yüz metrekare taşı kaldırınca kaç metreküp suyun yolu değişir? Açılan alanı 200 m²’ye getir. Açık zeminin akış payını %40’tan %20’ye indir.",
  "hook": "İki yüz metrekare taşı kaldırınca kaç metreküp suyun yolu değişir? Meydandaki her taşın altından aynı toprak çıkmıyor. Bir bölümde zemin sıkışmış, diğerinde bitkiler var. Çıkıştaki azalmayı yalnız kaldırdığın taşların sayısından çıkarabilir misin?",
  "bigIdea": "Kaplamanın yerine geçen yüzey de akış üretir. Değişimin miktarı o alana düşen yağışla eski ve yeni akış payları arasındaki farkın çarpımıdır.",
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
    },
    {
      "heading": "Yalnız değişen alanı incele",
      "body": "Meydanın taş kalan bölümünde iki planın akış miktarları aynıdır. İki toplamı çıkarınca bu bölümün katkıları birbirini götürür. Bu yüzden doğrudan açılan alana bakabilirsin. Burada her yere eşit 20 mm yağış düştüğünü kabul ediyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yarım meydan</strong>",
        "Meydana 20 m³ yağmur düşüyor. Yarısı kaplı. Öbür yarıyı bitkilendirmek akışa ne yapar?",
        "Kaplamaya düşen 10 m³ suyun 9 m³’ü akar. Geri kalan alandan sıkışmış toprakta 4 m³, bitkili toprakta 2 m³ gelir.",
        "Toplam akış 13 m³’ten 11 m³’e iner. İki durumdaki fark yalnızca açık kesimden kaynaklanır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#meydan-suyu\">Meydandaki taşları kaldır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Meydandaki taşları kaldır",
        "id": "deney-meydan-suyu",
        "predict": "Meydanın beşte birini açmak kolektöre giden suyu hangi durumda daha çok azaltır?",
        "do": "Açılan alanı 200 m²’ye getir. Açık zeminin akış payını %40’tan %20’ye indir.",
        "observe": "Aynı sayıda kare açıkken su miktarındaki azalma 2 m³’ten 2,8 m³’e çıkar.",
        "explain": "Sarı kesik çizgi başlangıçta tümü taş olan meydanın 18 m³’lük akışını gösterir. Bu hesap bir yağışın toplamını verir."
      },
      {
        "title": "Tam açık yüzey",
        "predict": "Kaplı yüzey yokken sıkışmış toprakta su akışı olur mu?",
        "do": "“Kaplı alan oranı” sürgüsünde 0 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 0 % değerinde Açık kesim sıkışmış için 8 m³, Açık kesim bitkili için 4 m³ okunur.",
        "explain": "Gelen 20 m³ suyun tamamının sızması gerekmez. Toprakta kullanılan katsayı çıkıştaki payı belirler.",
        "id": "deney-tam-acik-yuzey"
      },
      {
        "title": "İki yarım alan",
        "predict": "Yarı kaplı bir meydanda açık yüzeyin niteliği akışı kaç metreküp değiştirir?",
        "do": "“Kaplı alan oranı” sürgüsünde 50 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 50 % değerinde Açık kesim sıkışmış için 13 m³, Açık kesim bitkili için 11 m³ okunur.",
        "explain": "Aynı kaplı alan her iki durumda da 9 m³ üretir. 2 m³ fark açık kesimin davranışından gelir.",
        "id": "deney-iki-yarim-alan"
      },
      {
        "title": "Tam kaplı yüzey",
        "predict": "Tüm meydan kaplandığında iki eğri neden buluşur?",
        "do": "“Kaplı alan oranı” sürgüsünde 100 % değerini seç. Açık kesim sıkışmış ile Açık kesim bitkili satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Kaplı alan oranı 100 % değerinde Açık kesim sıkışmış için 18 m³, Açık kesim bitkili için 18 m³ okunur.",
        "explain": "Kaplı kesim bütün meydanı kaplayınca açık zeminin katsayısı sıfır alanla çarpılır.",
        "id": "deney-tam-kapli-yuzey"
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
    "title": "Dört metreküplük yağmur",
    "prompt": "200 m² taşın yerine yağışın %40’ını çıkışa gönderen bir zemin gelirse %90 akış veren kaplamaya göre azalma kaçtır?",
    "steps": [
      "Yağış 20 mm, yani 0,02 metredir. 200 m² üzerine 4 m³ düşer.",
      "Taşlar bu suyun 4 × 0,9 = 3,6 m³ kadarını iletirdi.",
      "Yeni zemin 4 × 0,4 = 1,6 m³ su iletir."
    ],
    "result": "Çıkıştaki azalma 2 m³ olur. Diğer 800 m² aynı kaldığı için farkı etkilemedi."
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
      "question": "Toplanan su aynı oranda azalırsa tepe debisi de aynı oranda düşer mi?",
      "options": [
        "Varış saatlerini bilmeden söyleyemeyiz",
        "Her zaman aynı oranda düşer",
        "Her zaman yükselir"
      ],
      "answer": 0,
      "explanation": "Toplam hacim suyun hangi hızla geldiğini göstermez. Bir saatte gelen su ile beş saate yayılan su farklı tepeler oluşturabilir."
    },
    {
      "question": "Tamamı bitkili alanda suyun beşte biri akıyor. Düşen 20 m³ yağmurun ne kadarı çıkışa ulaşır?",
      "options": [
        "4 m³",
        "6 m³",
        "10 m³"
      ],
      "answer": 0,
      "explanation": "20 / 5 = 4 m³ su çıkışa ulaşır."
    },
    {
      "question": "Meydanın tamamı suyun %90’ını akıtan kaplamayla örtülse 20 m³ yağmurdan ne kadarı akar?",
      "options": [
        "18 m³",
        "27 m³",
        "45 m³"
      ],
      "answer": 0,
      "explanation": "20 × 0,9 = 18 m³ akar. Açık toprak kalmadığından toprak türü sonucu değiştirmez."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki yüz metrekare taşı kaldırınca kaç metreküp suyun yolu değişir?",
    "intro": "Meydandaki her taşın altından aynı toprak çıkmıyor. Bir bölümde zemin sıkışmış, diğerinde bitkiler var. Çıkıştaki azalmayı yalnız kaldırdığın taşların sayısından çıkarabilir misin?",
    "lens": "Kaplanan alan dörtte bire vardığında iki renkli su düzeyini oku. Açık zemini değiştirdiğinde hangi bölüm sabit kaldı?",
    "practice": "Taşları kaldırıp çıkışı ölç",
    "takeaway": "Kaplamanın yerine geçen yüzey de akış üretir. Değişimin miktarı o alana düşen yağışla eski ve yeni akış payları arasındaki farkın çarpımıdır."
  },
  "moments": {
    "Sıkışmış toprak": {
      "at": 500,
      "question": "Taşların payı %25’e geldiğinde açık zemine düşen 15 m³ suyun ne kadarı çıkışa varıyor?",
      "description": "Sıkışmış toprak %40’ını, yani 6 m³ suyu iletir. Taşların 4,5 m³ katkısıyla toplam 10,5 m³ olur."
    },
    "Bitkili zemin": {
      "at": 500,
      "question": "Kaplama dörtte birdeyken bitkili bölümün katkısı neden daha küçük?",
      "description": "Bitkili 750 m²’ye düşen 15 m³ suyun %20’si akışa geçer. Bu 3 m³, taşların 4,5 m³ katkısından azdır."
    }
  }
};
