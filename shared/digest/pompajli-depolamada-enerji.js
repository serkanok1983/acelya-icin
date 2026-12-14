window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pompajli-depolamada-enerji"] = {
  "predict": "Üstten alta 1.000 m³ su aktığında sayaç kaç kilovatsaat elektrik gösterecek? Depolanan enerjinin ne kadarı elektriğe dönüşmeyecek?",
  "transfer": {
    "prompt": "Suyu 100 m yukarı pompalamak için şebekeden 340 kWh çekildi. Aşağı inerken 218 kWh geri alındı. Sistemin gidiş-dönüş verimi %80 olabilir mi?",
    "answer": "Tüm çevrimde elektrik çıkışını elektrik girişine böl. 218 / 340 ≈ 0,641, yani yaklaşık %64,1. Boşaltmadaki %80 ise 218 kWh’yi yukarıda depolanan 272,5 kWh’ye böldüğünde çıkar. Pompalama sırasında 340 kWh elektriğin 272,5 kWh’si suya aktarılmış. Geriye kalan 67,5 kWh, ilk aşamanın kaybı."
  },
  "slug": "pompajli-depolamada-enerji",
  "title": "İki Hazne Arasında Depolanan Enerji",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki hazneyi ayıran yüksekliği değiştir. Su aşağıya inerken açığa çıkan enerjinin ne kadarının elektriğe dönüştüğünü izle.",
  "hook": "Üst hazneden aynı miktarda su bırakıyorsun. Bir gün 109 kWh, ertesi gün 218 kWh elektrik alıyorsun. Türbini değiştirmeden bunu nasıl yaparsın? İki su yüzeyini gösteren kesikli çizgilerin arasını ölç.",
  "bigIdea": "Suyu yukarı kaldırınca yerçekimine karşı iş yaparsın. Suyun kütlesi ile iki yüzey arasındaki <strong>yükseklik farkı</strong> ne kadar enerji depolandığını belirler. Suyu geri bıraktığında elektriğe dönüşen payı bulmak için boşaltma verimini de bilmelisin.",
  "story": [
    "İki göl düşün. Birinin yüzeyi denizden 600, ötekininki 500 metre yüksekte. Yukarıdaki suyu aşağıya indirdiğinde hangi yükseklik işe yarar? Bir damla 600 metrelik yolu inmiyor. Yolculuğu deniz düzeyine varmadan bitiyor. Aradığın fark 100 metre.",
    "Şimdi iki gölü de denizden 200 metre daha yukarı taşıdığını hayal et. İkisinin de haritadaki yükseklikleri değişti. Yine de aynı miktarda su, türbine ulaşana kadar eskisiyle aynı yükseklik farkını aşar. Hesapta kullandığın bu düşey farka düşü denir."
  ],
  "core": [
    {
      "heading": "Su sayacından kütleye",
      "body": "Hacim sayacından 1.000 m³ geçtiğini gördün. Her metreküp suyun kütlesini 1.000 kg alırsak aktarılan su bir milyon kilogram eder. Yüksekliğin etkisini ölçerken bu kütleyi sabit tutuyoruz.",
      "formula": "m = 1.000 m³ × 1.000 kg/m³ = 1.000.000 kg"
    },
    {
      "heading": "Yüksekteki suya enerji birimi ver",
      "body": "Bir milyon kilogramı 100 metre kaldırmak için yerçekimine karşı 981 milyon joule iş yapmak gerekir. Elektrik sayacında kullandığımız birime geçmek için 3,6 milyona böl. Böylece 272,5 kWh elde edersin.",
      "formula": "E = mgh = 1.000.000 × 9,81 × 100 J",
      "formulaNote": "Yerçekimi ivmesi g = 9,81 m/s². Bir kilovatsaat, 1.000 wattlık gücün 3.600 saniyede taşıdığı enerjidir."
    },
    {
      "heading": "İki farklı verim",
      "body": "Suyun 272,5 kWh enerjisinin %80’i elektrik olursa çıkış 218 kWh olur. Suyu yukarı pompalarken şebekeden ne kadar elektrik çektiğini bilmeden bütün çevrimin verimini bulamazsın.",
      "formula": "Boşaltma verimi = elektrik çıkışı / suyun verdiği enerji<br>Gidiş-dönüş verimi = elektrik çıkışı / pompalamada kullanılan elektrik"
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Üst haznenin yüksekliğini değiştir</a>. Önce kesikli çizgiler arasındaki mesafeyi, ardından iki şeridin boyunu karşılaştır.",
    "experiments": [
      {
        "title": "Aynı kota gelmek",
        "predict": "Su yüzeyleri aynı yükseklikte olunca büyük bir su hacmi tek başına ne kadar enerji sağlar?",
        "do": "Yükseklik farkını 0 metreye getir. Su yüzeylerini ve iki şeridi karşılaştır.",
        "observe": "1.000 m³ su hâlâ hesaba giriyor. Hem depolanan enerji hem elektrik sıfır.",
        "explain": "Kütle var ama iki yüzey arasında yükseklik farkı yok. Yerçekimine bağlı enerji farkı bu yüzden sıfır."
      },
      {
        "title": "Üst haznenin enerji karşılığı",
        "predict": "100 metrede depolanan enerjinin hangi bölümü elektrik sayacında görünmez?",
        "do": "100 m’yi seç. İki şeridin gösterdiği miktarları çıkar ve farkı ilk değere böl.",
        "observe": "272,5 kWh enerjiden 218 kWh elektrik alınıyor. Fark 54,5 kWh, yani %20.",
        "explain": "Bu pay elektrik çıkışına ulaşmıyor. Sürtünme gibi süreçler enerjinin başka biçimlere dönüşmesine yol açıyor."
      },
      {
        "title": "Düşü büyürken geri kazanım",
        "predict": "Düşüyü iki katına çıkarınca enerji kaybının miktarı mı, oranı mı değişecek?",
        "do": "100 m ile 200 m’yi karşılaştır. Her ayarda iki şerit arasındaki farkı bul.",
        "observe": "200 m’de enerji 545 kWh, elektrik 436 kWh. Aradaki fark 109 kWh’ye çıktı.",
        "explain": "Enerjinin kendisi iki katına çıktığı için %20’lik kayıp da kilovatsaat cinsinden iki katına çıktı."
      }
    ]
  },
  "wow": [
    {
      "title": "İki hazneyi birlikte yükselt",
      "body": "Alt ve üst su düzeyleri 50’şer metre yükselirse aralarındaki fark aynı kalır. Aynı kütleye ait depolama hesabı değişmez."
    },
    {
      "title": "Yarım su, iki kat yükseklik",
      "body": "500 m³ suyu 100 m’den indirmekle 1.000 m³ suyu 50 m’den indirmek aynı enerjiyi sağlar. İkisinde de hacimle yüksekliğin çarpımı eşittir."
    },
    {
      "title": "Süreyi de ölç",
      "body": "218 kWh elektriği iki saatte üretirsen ortalama güç 109 kW’tır. Aynı enerjiyi bir saatte alabiliyorsan ortalama güç 218 kW olur."
    }
  ],
  "worked": {
    "title": "Elektrik sayacından yüksekliğe",
    "prompt": "Alt hazneye 1.000 m³ su geldi. Üretecin sayacına 327 kWh eklendi. Boşaltma verimi %80 ise iki yüzey arasındaki ortalama yükseklik farkı neydi?",
    "steps": [
      "327 kWh, suyun verdiği enerjinin %80’i. Tamamını bulmak için 327 / 0,8 = 408,75 kWh hesapla.",
      "Her metre için bir milyon kilogram su 1.000.000 × 9,81 / 3.600.000 = 2,725 kWh enerji verir.",
      "Toplamı metre başına enerjiye böl. 408,75 / 2,725 = 150."
    ],
    "result": "Ortalama yükseklik farkı 150 m. Sürgüde bu değeri seçip iki sonucu denetleyebilirsin."
  },
  "misconceptions": [
    {
      "myth": "Yalnız üst haznenin denizden yüksekliğini bilmek yeter.",
      "truth": "Alt su yüzeyi ne kadar yüksekse aynı üst düzeyden elde edilebilen enerji o kadar azdır."
    },
    {
      "myth": "Çıkışta %80 verim tüm çevrimde %80 verim demektir.",
      "truth": "Pompalama aşamasında da kayıp olabilir. İki aşamanın verimleri çarpılarak tüm çevrimin verimi bulunur."
    }
  ],
  "glossary": [
    {
      "term": "Düşü",
      "definition": "Hesapta kullanılan iki su yüzeyi arasındaki ortalama düşey uzaklık."
    },
    {
      "term": "Yerçekimsel enerji",
      "definition": "Suyun yüksekliği nedeniyle alt düzeye göre sahip olduğu potansiyel enerji."
    },
    {
      "term": "Boşaltma verimi",
      "definition": "Elektrik çıkışının, suyun aşağı inerken verdiği enerjiye oranı."
    },
    {
      "term": "Gidiş-dönüş verimi",
      "definition": "Geri alınan elektriğin suyu pompalamak için kullanılan elektriğe oranı."
    },
    {
      "term": "Depolama kapasitesi",
      "definition": "Kullanılabilir su hacmi ve yükseklik farkıyla belirlenen enerji miktarı."
    }
  ],
  "bridge": {
    "heading": "Su indikçe fark ne olur?",
    "body": [
      "Üst haznenin düzeyi azalırken alttakinin düzeyi yükseliyor. Aktarılan ilk ve son metreküpün sağlayacağı enerji aynı mı? Hesabı iyileştirmek için su yüzeylerinin hangi ölçümlerini toplardın?"
    ],
    "topics": [
      "Düşü",
      "Boşaltma verimi",
      "Depolama kapasitesi"
    ]
  },
  "quiz": [
    {
      "question": "İki haznenin düzeyleri 780 ve 630 m ise düşü kaç metredir?",
      "options": [
        "150 m",
        "630 m",
        "780 m"
      ],
      "answer": 0,
      "explanation": "İki düzeyin farkı 780 − 630 = 150 metredir."
    },
    {
      "question": "Düşü sabitken aktarılan suyu yarıya indirirsen depolanan enerji ne olur?",
      "options": [
        "Aynı kalır",
        "Yarıya iner",
        "İki katına çıkar"
      ],
      "answer": 1,
      "explanation": "Hacim yarıya inince su kütlesi de yarıya iner."
    },
    {
      "question": "Gidiş-dönüş veriminde elektrik çıkışını hangi değere bölersin?",
      "options": [
        "Elektrik çıkışına",
        "Depolanan enerjiye",
        "Pompanın tükettiği elektriğe"
      ],
      "answer": 2,
      "explanation": "Çevrimin sınırları elektrik girişinden elektrik çıkışına uzanır."
    }
  ],
  "next": [
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "Yerçekimine karşı yaptığın işin potansiyel enerjide nasıl saklandığını incele."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Aynı suyun daha kısa sürede geçmesi için gereken debiyi bul."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pompaj depolaması",
      "url": "https://www.energy.gov/cmei/water/how-pumped-storage-hydropower-works",
      "note": "İki kot arasındaki su hareketiyle elektrik depolamasını açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "100 m": {
      "at": 500,
      "question": "109 ile 27,25’i topladığında başlangıçtaki enerjinin yarısını buluyorsun. Diğer yarısını çizimde nerede ararsın?",
      "description": "500 m³ su alt hazneye geçti. Elektrik 109 kWh, kayıp 27,25 kWh. Başlangıçta depolanan enerji 272,5 kWh."
    },
    "50 m": {
      "at": 500,
      "question": "Yarım hazne suyun sağladığı enerjiyi hangi iki sayıdan buldun? İkinci yarım da geçerse elektrik sayacında ne bekliyorsun?",
      "description": "Üstten 500 m³ su geçti. 54,5 kWh elektrik elde edildi, 13,625 kWh elektriğe dönüşmedi."
    }
  }
};
