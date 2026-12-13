window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuk-sure-egrisi"] = {
  predict: "Yoğun altı saatin enerji payı kaç kilovatsaat olur, sıralama bu payı nasıl etkiler?",
  transfer: {
    prompt: "İki fırın da günde dört saat 9 kW, kalan sürede 1 kW güç çekiyor. Yük-süre eğrileri aynı. İki fırın birlikte en çok kaç kilovat çeker?",
    answer: "Yüksek güçte çalıştıkları saatler çakışırsa 18 kW, hiç çakışmazsa 10 kW. Eğriler her fırının kaç saat yüksek güç çektiğini gösterir. Ortak tepeyi bulmak için saatleri de bilmek gerekir.",
  },
  "slug": "yuk-sure-egrisi",
  "title": "Yük-Süre Eğrisini Okumak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir günün güç ölçümlerini büyükten küçüğe sıralayınca hangi bilgi korunur? Güçler süreleriyle birlikte sıralandığında yük-süre eğrisinin alanı toplam enerjiyi korur.",
  "hook": "Bir günün güç ölçümlerini büyükten küçüğe sıralayınca hangi bilgi korunur? Bir atölyede motorlar 6 saat 12 kW, 8 saat 6 kW ve 10 saat 2 kW çekiyor.",
  "bigIdea": "Güçler süreleriyle birlikte sıralandığında yük-süre eğrisinin alanı toplam enerjiyi korur. Sıralama, hangi saatin sabah ya da akşam olduğunu artık söylemez.",
  "story": [
    "Bir atölyede motorlar 6 saat 12 kW, 8 saat 6 kW ve 10 saat 2 kW çekiyor. İkinci atölyede bütün gün 7 kW çekiliyor. En yüksek tüketimli saatleri başa al ve seçtiğin ilk saatlerin birikimli enerjisini karşılaştır. Sıfır saat seçildiğinde 12 kW tepe güç niçin enerji üretmez?",
    "Fabrikanın gece vardiyasını incelemek istiyorsan sıralanmış eğrinin yanında hangi saat damgalı kayda ihtiyaç duyarsın? Her güç basamağı kendi süresi boyunca sabittir. Hesap, seçilen en yüksek yük saatlerinin toplamıdır. Bunların gün içinde arka arkaya yaşanması gerekmez. Tam gün sonunda yüksek tepeli atölyenin enerjisi de yüksek midir?"
  ],
  "core": [
    {
      "heading": "Yük-süre eğrisi",
      "body": "Güç değerlerinin gerçekleşme süreleriyle büyükten küçüğe sıralanışı. Güçler süreleriyle birlikte sıralandığında yük-süre eğrisinin alanı toplam enerjiyi korur. Sıralama, hangi saatin sabah ya da akşam olduğunu artık söylemez.",
      "formula": "Birikimli enerji = seçilen her güç basamağı × o basamakta kapsanan saat, ardından basamakların toplamı."
    },
    {
      "heading": "En ağır on iki saat",
      "body": "Basamaklı yük en ağır saatlerde sabit hattı aşar. Düşük güç saatleri bu ara toplamda henüz yer almaz. En yüksek on iki saatin altısı 12 kW, kalan altısı 6 kW düzeyindedir. İlk atölye 72 + 36 = 108 kWh, ikinci atölye 12 × 7 = 84 kWh tüketir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Her güç basamağı kendi süresi boyunca sabittir. Hesap, seçilen en yüksek yük saatlerinin toplamıdır. Bunların gün içinde arka arkaya yaşanması gerekmez. Ölçümleri gerçekleşme sırasıyla saklayan kayıt."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Yük-Süre Eğrisini Okumak grafiğine dön</a>. Yatay eksen en yüksek yükten sayılan süre (saat), düşey eksen kWh. Kesikli çizgi Sabit yük durumunu gösterir.",
    "experiments": [
      {
        "title": "Süresiz güç",
        "predict": "Sıfır saat seçildiğinde 12 kW tepe güç niçin enerji üretmez?",
        "do": "“En yüksek yükten sayılan süre” sürgüsünde 0 saat değerini seç. Basamaklı yük ile Sabit yük satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "En yüksek yükten sayılan süre 0 saat değerinde Basamaklı yük için 0 kWh, Sabit yük için 0 kWh okunur.",
        "explain": "Anlık güç yüksek olsa bile kapsanan süre sıfırken birikimli enerji sıfırdır."
      },
      {
        "title": "En ağır on iki saat",
        "predict": "En yüksek on iki saat seçilince hangi iki basamak hesaba girer?",
        "do": "“En yüksek yükten sayılan süre” sürgüsünde 12 saat değerini seç. Basamaklı yük ile Sabit yük satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "En yüksek yükten sayılan süre 12 saat değerinde Basamaklı yük için 108 kWh, Sabit yük için 84 kWh okunur.",
        "explain": "Basamaklı yük en ağır saatlerde sabit hattı aşar. Düşük güç saatleri bu ara toplamda henüz yer almaz."
      },
      {
        "title": "Tam günlük toplam",
        "predict": "Tam gün sonunda yüksek tepeli atölyenin enerjisi de yüksek midir?",
        "do": "“En yüksek yükten sayılan süre” sürgüsünde 24 saat değerini seç. Basamaklı yük ile Sabit yük satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "En yüksek yükten sayılan süre 24 saat değerinde Basamaklı yük için 140 kWh, Sabit yük için 168 kWh okunur.",
        "explain": "Günün sonunda ilk toplam 140 kWh, ikinci toplam 168 kWh olur. En yüksek güç sıralaması günlük enerji sıralamasından farklıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Süresiz güç",
      "body": "Anlık güç yüksek olsa bile kapsanan süre sıfırken birikimli enerji sıfırdır. Basamaklı yük için 0 kWh, Sabit yük için 0 kWh okunur."
    },
    {
      "title": "En ağır on iki saat",
      "body": "Basamaklı yük en ağır saatlerde sabit hattı aşar. Düşük güç saatleri bu ara toplamda henüz yer almaz. Basamaklı yük için 108 kWh, Sabit yük için 84 kWh okunur."
    },
    {
      "title": "Tam günlük toplam",
      "body": "Günün sonunda ilk toplam 140 kWh, ikinci toplam 168 kWh olur. En yüksek güç sıralaması günlük enerji sıralamasından farklıdır. Basamaklı yük için 140 kWh, Sabit yük için 168 kWh okunur."
    }
  ],
  "worked": {
    "title": "En ağır on iki saat",
    "prompt": "Bir atölyede motorlar 6 saat 12 kW, 8 saat 6 kW ve 10 saat 2 kW çekiyor. İkinci atölyede bütün gün 7 kW çekiliyor. En yüksek tüketimli saatleri başa al ve seçtiğin ilk saatlerin birikimli enerjisini karşılaştır. En yüksek yükten sayılan süre 12 saat için Basamaklı yük ve Sabit yük değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "En yüksek yükten sayılan süre 12 saat için iki durumu aynı birimle yaz. Birikimli enerji = seçilen her güç basamağı × o basamakta kapsanan saat, ardından basamakların toplamı.",
      "En yüksek on iki saatin altısı 12 kW, kalan altısı 6 kW düzeyindedir. İlk atölye 72 + 36 = 108 kWh, ikinci atölye 12 × 7 = 84 kWh tüketir.",
      "Çizelgenin 12 saat satırında hesabı denetle. Basamaklı yük için 108 kWh, Sabit yük için 84 kWh okunur."
    ],
    "result": "Basamaklı yük için 108 kWh, Sabit yük için 84 kWh okunur. Basamaklı yük en ağır saatlerde sabit hattı aşar. Düşük güç saatleri bu ara toplamda henüz yer almaz."
  },
  "misconceptions": [
    {
      "myth": "Sıralanmış eğri gece yükünü gösterir.",
      "truth": "Saat etiketleri kaldırıldığında gece ile gündüz ayrımı kaybolur."
    },
    {
      "myth": "En yüksek tepe en fazla günlük enerjidir.",
      "truth": "Enerjiyi gücün yanı sıra o güçte kalınan süre belirler."
    }
  ],
  "glossary": [
    {
      "term": "Yük-süre eğrisi",
      "definition": "Güç değerlerinin gerçekleşme süreleriyle büyükten küçüğe sıralanışı."
    },
    {
      "term": "Güç",
      "definition": "Enerjinin aktarılma veya kullanılma hızı."
    },
    {
      "term": "Birikimli enerji",
      "definition": "Seçilen zaman dilimlerinin enerji miktarları toplamı."
    },
    {
      "term": "Tepe yük",
      "definition": "İncelenen dönemin en yüksek güç gereksinimi."
    },
    {
      "term": "Zaman dizisi",
      "definition": "Ölçümleri gerçekleşme sırasıyla saklayan kayıt."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Fabrikanın gece vardiyasını incelemek istiyorsan sıralanmış eğrinin yanında hangi saat damgalı kayda ihtiyaç duyarsın? Her güç basamağı kendi süresi boyunca sabittir. Hesap, seçilen en yüksek yük saatlerinin toplamıdır. Bunların gün içinde arka arkaya yaşanması gerekmez."
    ],
    "topics": [
      "Yük-süre eğrisi",
      "Birikimli enerji",
      "Zaman dizisi"
    ]
  },
  "quiz": [
    {
      "question": "Sıralama sırasında enerji toplamını korumak için neyi saklamalısın?",
      "options": [
        "Her güç değerinin sürdüğü zamanı",
        "Sadece en yüksek gücü",
        "Yalnız ilk ölçümün saatini"
      ],
      "answer": 0,
      "explanation": "Güçler süreleriyle birlikte sıralandığında yük-süre eğrisinin alanı toplam enerjiyi korur. Sıralama, hangi saatin sabah ya da akşam olduğunu artık söylemez. Basamaklı yük en ağır saatlerde sabit hattı aşar. Düşük güç saatleri bu ara toplamda henüz yer almaz."
    },
    {
      "question": "Yük-Süre Eğrisini Okumak örneğinde En yüksek yükten sayılan süre 0 saat iken “Sabit yük” için hangi değer elde edilir?",
      "options": [
        "0 kWh",
        "1 kWh",
        "2 kWh"
      ],
      "answer": 0,
      "explanation": "Birikimli enerji = seçilen her güç basamağı × o basamakta kapsanan saat, ardından basamakların toplamı. Basamaklı yük için 0 kWh, Sabit yük için 0 kWh okunur."
    },
    {
      "question": "Yük-Süre Eğrisini Okumak örneğinde En yüksek yükten sayılan süre 24 saat iken “Basamaklı yük” için hangi değer elde edilir?",
      "options": [
        "140 kWh",
        "210 kWh",
        "350 kWh"
      ],
      "answer": 0,
      "explanation": "Birikimli enerji = seçilen her güç basamağı × o basamakta kapsanan saat, ardından basamakların toplamı. Basamaklı yük için 140 kWh, Sabit yük için 168 kWh okunur."
    }
  ],
  "next": [
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Elektrik Mühendisliği dersindeki örneği bu çalışmada kullandığın yük-süre eğrisi kavramıyla ilişkilendir."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "İş, Enerji ve Güç dersindeki örneği bu çalışmada kullandığın yük-süre eğrisi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bilgi İdaresi · Yük faktörü",
      "url": "https://www.eia.gov/tools/glossary/index.php?id=Load_factor",
      "note": "Ortalama yük ve tepe yük gibi kavramların tanımlarını verir."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026"
};
