window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ruzgar-hizinin-dagilimi"] = {
  "slug": "ruzgar-hizinin-dagilimi",
  "title": "Aynı Ortalama Hızda İki Rüzgâr",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Altı saatlik rüzgâr on sekiz saatte taşınandan daha çok enerji getirebilir mi? Yavaş hızı 4 m/s’de tut. Hızlı esen süreyi 12 saatten 6 saate indir.",
  "hook": "Altı saatlik rüzgâr on sekiz saatte taşınandan daha çok enerji getirebilir mi? Hava istasyonunda iki rapor var. İkisinde de ortalama hız saniyede altı metre. İlkinde gün boyu düzenli esmiş. İkincisinde akşama kadar hafif rüzgâr, sonra altı saat boyunca güçlü rüzgâr kaydedilmiş. Gücün ortalamasını bulmak için hangi sayılara dönersin?",
  "predict": "Günün iki yarısındaki güçleri eşitlediğinde oluşan ortak yükseklik kesikli çizginin ne kadar üstünde ya da altında kalacak?",
  "transfer": {
    "prompt": "İki dönemde de hız 6 m/s ise süreleri yeniden bölmek ortalama gücü etkiler mi?",
    "answer": "Her saatte güç aynı kalır. Süreleri nasıl bölersem böleyim her iki dönemin de gücü 0,6 × 6³ = 129,6 W/m² olur."
  },
  "bigIdea": "Havanın taşıdığı güç hızın küpüyle değişir. Her dönemin gücünü kendi süresiyle çarpıp enerjileri toplar, günlük ortalama güç için toplamı 24 saate bölersin.",
  "story": [
    "Bir tepede iki günlük ölçüm yapıyorsun. İlk gün rüzgâr hep 6 m/s hızla esiyor. İkinci günün ilk yarısını 4 m/s, ikinci yarısını 8 m/s olarak kaydettin. Akşam raporunda iki günün karşısına da aynı ortalamayı yazdın. Ham kayıtları silersen ne kaybedersin?",
    "Rüzgârın önüne bir metrekarelik boş bir çerçeve tut. İçinden bir saniyede geçecek havayı bir sütun gibi düşün. Hız arttığında hem bu sütun uzuyor hem içindeki her hava parçası daha çok hareket enerjisi taşıyor. Atölyedeki küpler iki etkinin çarpımını görünür kılıyor."
  ],
  "core": [
    {
      "heading": "Bir saniyede geçen kütle",
      "body": "Akıma dik bir metrekarelik kesitten 4 m/s hızla bir saniyede 4 m³ hava geçer. Her metreküpü 1,2 kg kabul ettiğimizde saniyede 4,8 kg buluruz. Hız 8 m/s olduğunda bu kütle akışı da iki katına çıkar."
    },
    {
      "heading": "Küpün üçüncü kenarı",
      "body": "Bir kilogramın hareket enerjisi hızın karesinin yarısıdır. 4 m/s hızda her kilogram 8 J taşır. Saniyede 4,8 kg geçtiğine göre kesitten saniyede 38,4 J geçer. Hızın iki çarpanı enerjiden, üçüncüsü geçen kütleden gelir.",
      "formula": "Güç / alan = ½ ρv³ = 0,6v³",
      "formulaNote": "Hava yoğunluğu ρ = 1,2 kg/m³ ve hız m/s cinsinden. Sonuç W/m²."
    },
    {
      "heading": "Önce her yarıyı hesapla",
      "body": "Sabit 6 m/s için 129,6 W/m² bulursun. Hız 4 m/s’ye indiğinde 91,2 W/m² eksilir. Hız 8 m/s’ye çıktığında 177,6 W/m² eklenir. İkinci kazanç ilk kaybın üstüne çıkar. Süreler eşit olduğundan fazlanın yarısı günlük ortalamaya yansır.",
      "formula": "(177,6 − 91,2) / 2 = 43,2 W/m²"
    },
    {
      "heading": "Önce süreyi düşün",
      "body": "Bütün saatlerin hızlarını topladığında 24 × 6 = 144 elde etmelisin. İlk bölümde 18 saat boyunca 4 m/s ölçülmüşse bunun payı 72’dir. Kalan 72’yi altı saate bölünce ikinci hız 12 m/s çıkar. Hava yoğunluğu 1,2 kg/m³ ise metrekare başına güç 0,6 × v³ olur.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Hız kaydı silinen yarım gün</strong>",
        "Rüzgâr sabah 5 m/s hızla esmiş. İki eşit sürenin ortalama güç yoğunluğu 140,4 W/m² ise ikinci hız neydi?",
        "İlk yarının güç yoğunluğu 0,6 × 5³ = 75 W/m².",
        "İki değerin toplamı ortalamanın iki katıdır. İkinci değer 280,8 − 75 = 205,8 W/m².",
        "205,8’i 0,6’ya böl. 343 sayısının küpkökü 7’dir.",
        "İkinci yarıda hız 7 m/s. İki hızı ortalayınca yeniden 6 m/s elde ediyorsun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ruzgar-saati\">Rüzgâra kaç saat düştü?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Rüzgâra kaç saat düştü?",
        "id": "deney-ruzgar-saati",
        "predict": "Günün yalnız dörtte birinde daha hızlı esen rüzgâr günlük enerjinin yarısından çoğunu taşıyabilir mi?",
        "do": "Yavaş hızı 4 m/s’de tut. Hızlı esen süreyi 12 saatten 6 saate indir.",
        "observe": "Üstteki sarı süre kısalır ama alttaki sarı enerji payı büyür. Kısa dönemin hızı 8’den 12 m/s’ye çıkar.",
        "explain": "Üst şerit zamanı, alt şerit enerjiyi paylaştırır. Hesap havanın taşıdığı enerjiyi gösterir. Türbinin ürettiği elektriği bulmak için türbinin güç eğrisi de gerekir."
      },
      {
        "title": "Tek hızlı iki gün",
        "predict": "Sapma sıfırken üç küpün hacimleri arasında fark olur mu?",
        "do": "Sürgüyü 0 m/s’ye getir. Üç hızın altındaki güç yoğunluklarını karşılaştır.",
        "observe": "Üç küp eşit büyüklükte. Her birinde 129,6 W/m² okuyorsun.",
        "explain": "Sıfır olan, hızın ortalamadan sapması. Rüzgâr hâlâ 6 m/s hızla esiyor.",
        "id": "deney-tek-hizli-iki-gun"
      },
      {
        "title": "Küplerin ağırlığı",
        "predict": "Hız 4 m/s’den 8 m/s’ye çıktığında güç yoğunluğu kaç katına ulaşır?",
        "do": "2 m/s sapmayı seç. Sağdaki küpün kenarını ve hacmini ortadakiyle karşılaştır.",
        "observe": "Kenar iki katına uzuyor. Güç yoğunluğu 38,4 W/m²’den 307,2 W/m²’ye çıkıyor.",
        "explain": "Büyük küpün her doğrultusuna iki küçük küp sığar. Böylece hacim oranı 2 × 2 × 2 = 8 olur.",
        "id": "deney-kuplerin-agirligi"
      },
      {
        "title": "Büyüyen hız salınımı",
        "predict": "Yavaş esen yarıda rüzgâr 2 m/s’ye inerse hızlı yarıdaki artış bu kaybı karşılar mı?",
        "do": "Sapmayı 4 m/s’ye çıkar. İki değişken hız için önce ayrı ayrı güçleri, sonra ortalamayı oku.",
        "observe": "2 m/s için 4,8 W/m², 10 m/s için 600 W/m² var. Ortalama 302,4 W/m².",
        "explain": "Hızlı yarının katkısı yavaş yarıdan 125 kat büyük. Aynı ortalama hızda güç yoğunluğu çok farklı olabiliyor.",
        "id": "deney-buyuyen-hiz-salinimi"
      }
    ]
  },
  "wow": [
    {
      "title": "Hızları değiş tokuş et",
      "body": "İki yarının sırasını değiştir. Ortalama güç aynı kalır. Ancak elektrik talebinin yoğun olduğu saatle hangi hızın çakıştığı değişebilir."
    },
    {
      "title": "Sapma iki katına çıkınca",
      "body": "6 m/s çevresinde eşit süreli iki hız için sapmayı 1’den 2 m/s’ye yükselt. Sabit güne göre fazlalık 10,8’den 43,2 W/m²’ye çıkar."
    },
    {
      "title": "Bir günün enerjisi",
      "body": "172,8 W/m² ortalama güç, 24 saatte her metrekareden 4.147,2 Wh enerji geçmesi demek. Türbin bunun ancak bir bölümünü elektriğe çevirebilir."
    }
  ],
  "worked": {
    "title": "Kısa sürenin büyük payı",
    "prompt": "18 saat 4 m/s, 6 saat 12 m/s hızla esen rüzgârda altı saatin payı nedir?",
    "steps": [
      "Hız üç katına çıkınca güç 3³ = 27 katına çıkar.",
      "Hızlı dönem yavaş dönemin üçte biri kadar sürer.",
      "Enerji oranı 27 × 1/3 = 9 olur. Dokuz pay hızlı döneme, bir pay yavaş döneme düşer."
    ],
    "result": "Hızlı altı saat günün enerjisinin %90’ını taşır. Hızın günlük ortalaması 6 m/s olarak kalır."
  },
  "misconceptions": [
    {
      "myth": "Ortalama hız aynıysa taşınan enerji aynıdır.",
      "truth": "Eşit sürelerde bile hızın küplerini ayrı hesaplamak gerekir. İki farklı hız dizisi aynı ortalamayı verebilir."
    },
    {
      "myth": "Şeritte türbinin ürettiği elektriği okuyorum.",
      "truth": "Hesap havanın taşıdığı kinetik güç içindir. Elektrik çıkışını bulmak için türbinin güç eğrisini de bilmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Güç yoğunluğu",
      "definition": "Akıma dik birim yüzeyden saniyede geçen hareket enerjisi."
    },
    {
      "term": "Zaman ortalaması",
      "definition": "Her değeri geçerli olduğu süreyle ağırlıklandırarak bulunan ortalama."
    },
    {
      "term": "Hız sapması",
      "definition": "Bu deneyde iki hızın ortak ortalamaya olan uzaklığı."
    },
    {
      "term": "Hava yoğunluğu",
      "definition": "Bir metreküp havanın kilogram cinsinden kütlesi."
    },
    {
      "term": "Güç eğrisi",
      "definition": "Bir türbinin farklı rüzgâr hızlarında verdiği elektrik gücünü gösteren eğri."
    }
  ],
  "bridge": {
    "heading": "Ölçüm aralığı neyi gizler?",
    "body": [
      "Bir günlük hız kaydını önce saatlik, sonra günlük ortalamalara indir. Her iki kayıtla taşıdığı enerjiyi hesapladığında hangi rüzgâr değişimlerini gözden kaçırırsın?"
    ],
    "topics": [
      "Güç yoğunluğu",
      "Hız sapması",
      "Güç eğrisi"
    ]
  },
  "quiz": [
    {
      "question": "Farklı uzunluktaki iki dönemin ortalama gücünü nasıl birleştirirsin?",
      "options": [
        "İki gücü toplayıp her zaman ikiye bölerim",
        "Yalnız en büyük gücü alırım",
        "Sürelerine göre ağırlıklandırırım"
      ],
      "answer": 2,
      "explanation": "Gücün süreyle çarpımı enerji verir. Toplam enerjiyi toplam süreye böldüğünde ortalama gücü elde edersin."
    },
    {
      "question": "Eşit sürelerde 5 ve 7 m/s hızla esen rüzgârın ortalama gücü nasıl bulunur?",
      "options": [
        "İki gücü ortalayarak",
        "6 m/s hızın gücünü alarak",
        "İki gücü çarparak"
      ],
      "answer": 0,
      "explanation": "Önce 75 ve 205,8 W/m² bulunur. İki değerin ortalaması 140,4 W/m² olur."
    },
    {
      "question": "Elinde saatlik rüzgâr hızları var. Belirli bir türbinin elektrik gücünü tahmin etmek için hangisini kullanırsın?",
      "options": [
        "Yalnızca günün ortalama rüzgâr hızı",
        "Türbinin güç eğrisi",
        "Yalnızca kanat sayısı"
      ],
      "answer": 1,
      "explanation": "Güç eğrisi, farklı hızlarda türbinin verebildiği elektrik gücünü gösterir."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Havanın taşıdığı güçle bir türbinin verdiği elektrik gücünü karşılaştır."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Bir kesitten saniyede geçen kütlenin hızla nasıl değiştiğini incele."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Küçük rüzgâr sistemleri",
      "url": "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook",
      "note": "Rüzgâr gücünün hız ve süpürülen alanla ilişkisini ve gerçek güç eğrilerini açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "4 ve 8 m/s": {
      "at": 500,
      "question": "Hızlar altıdan eşit miktarda uzaklaşıyor. İki şeridin kesikli çizgiye uzaklıkları neden eşit çıkmadı?",
      "description": "Kesikli çizgi 129,6 W/m² düzeyinde. Soldaki değer 38,4 W/m², sağdaki 307,2 W/m²."
    },
    "5 ve 7 m/s": {
      "at": 500,
      "question": "Hangi şeridin ucu kesikli çizgiye daha uzak? İki uzaklığı kullanarak ortalamanın çizginin hangi yanında kalacağını nasıl anladın?",
      "description": "Solda 75 W/m², sağda 205,8 W/m² var. Kesikli çizgi 129,6 W/m² gösteriyor."
    }
  },
  "reading": {
    "question": "Altı saatlik rüzgâr on sekiz saatte taşınandan daha çok enerji getirebilir mi?",
    "intro": "Hava istasyonunda iki rapor var. İkisinde de ortalama hız saniyede altı metre. İlkinde gün boyu düzenli esmiş. İkincisinde akşama kadar hafif rüzgâr, sonra altı saat boyunca güçlü rüzgâr kaydedilmiş. Gücün ortalamasını bulmak için hangi sayılara dönersin?",
    "lens": "Yavaş ve hızlı yarıda güçlerin sabit hız çizgisinden ne kadar uzaklaştığını ölç. İki hızın farkları kadar güç farkları da eşit mi?",
    "practice": "Sürelerle hızları dengele",
    "takeaway": "Havanın taşıdığı güç hızın küpüyle değişir. Her dönemin gücünü kendi süresiyle çarpıp enerjileri toplar, günlük ortalama güç için toplamı 24 saate bölersin."
  }
};
