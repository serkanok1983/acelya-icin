window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pompajli-depolamada-enerji"] = {
  "predict": "Üstten alta 1.000 m³ su aktığında sayaç kaç kilovatsaat elektrik gösterecek? Depolanan enerjinin ne kadarı elektriğe dönüşmeyecek?",
  "transfer": {
    "prompt": "Pompa verimi %75 ve çevrim verimi %60 ise üretim aşamasının verimi kaçtır?",
    "answer": "Yüz birim girişte 75 birim depolayıp 60 birim geri alıyorum. Üretim verimi 60 / 75 = 0,80 yani %80 olur."
  },
  "slug": "pompajli-depolamada-enerji",
  "title": "İki Hazne Arasında Depolanan Enerji",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yüz kilovatsaatle suyu yukarı kaldırınca ne kadar elektrik geri gelir? İki verimi de %80’e getir. Sonra yalnız pompa verimini %90’a çıkar.",
  "hook": "Yüz kilovatsaatle suyu yukarı kaldırınca ne kadar elektrik geri gelir? Gece pompayı çalıştırdın. Sabah üst haznedeki suyu türbinden geçirdin. İki aşamada da enerjinin beşte biri kayıp görünüyorsa sayaçtan iki kez yirmişer kilovatsaat çıkarmak doğru mu?",
  "bigIdea": "Suyun konum enerjisi iki hazne arasındaki yükseklik farkıyla belirlenir. Çevrimde elektrikten konum enerjisine, oradan elektriğe geçerken iki verim çarpılır.",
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
    },
    {
      "heading": "İkinci kaybın tabanı",
      "body": "Depoya giden her yüz birim elektriğin tamamı yukarıdaki suyun enerjisine dönüşmez. Üretim aşamasına pompadan kalan pay girer. Bu nedenle ikinci kaybın yüzdesi ilk yüz birime değil, depolanabilen enerjiye uygulanır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Elektrik sayacından yüksekliğe</strong>",
        "Alt hazneye 1.000 m³ su geldi. Üretecin sayacına 327 kWh eklendi. Boşaltma verimi %80 ise iki yüzey arasındaki ortalama yükseklik farkı neydi?",
        "327 kWh, suyun verdiği enerjinin %80’i. Tamamını bulmak için 327 / 0,8 = 408,75 kWh hesapla.",
        "Her metre için bir milyon kilogram su 1.000.000 × 9,81 / 3.600.000 = 2,725 kWh enerji verir.",
        "Toplamı metre başına enerjiye böl. 408,75 / 2,725 = 150.",
        "Ortalama yükseklik farkı 150 m. Sürgüde bu değeri seçip iki sonucu denetleyebilirsin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#enerji-donusu\">Elektriğin dönüş yolunu izle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Elektriğin dönüş yolunu izle",
        "id": "deney-enerji-donusu",
        "predict": "Pompa ile üretim düzeneği ayrı ayrı %80 verimliyse verdiğin elektriğin yüzde kaçı geri döner?",
        "do": "İki verimi de %80’e getir. Sonra yalnız pompa verimini %90’a çıkar.",
        "observe": "Üretim kaybı 16’dan 18 kWh’ye çıkar, buna rağmen geri alınan elektrik 64’ten 72 kWh’ye yükselir.",
        "explain": "Yüz kilovatsaatlik sabit girişle çalışıyoruz. Pompa verimi artınca yukarı taşınan su miktarı da artabilir. Kayıp enerji çevrede ısı gibi başka biçimlere geçer."
      },
      {
        "title": "Aynı kota gelmek",
        "predict": "Su yüzeyleri aynı yükseklikte olunca büyük bir su hacmi tek başına ne kadar enerji sağlar?",
        "do": "Yükseklik farkını 0 metreye getir. Su yüzeylerini ve iki şeridi karşılaştır.",
        "observe": "1.000 m³ su hâlâ hesaba giriyor. Hem depolanan enerji hem elektrik sıfır.",
        "explain": "Kütle var ama iki yüzey arasında yükseklik farkı yok. Yerçekimine bağlı enerji farkı bu yüzden sıfır.",
        "id": "deney-ayni-kota-gelmek"
      },
      {
        "title": "Üst haznenin enerji karşılığı",
        "predict": "100 metrede depolanan enerjinin hangi bölümü elektrik sayacında görünmez?",
        "do": "100 m’yi seç. İki şeridin gösterdiği miktarları çıkar ve farkı ilk değere böl.",
        "observe": "272,5 kWh enerjiden 218 kWh elektrik alınıyor. Fark 54,5 kWh, yani %20.",
        "explain": "Bu pay elektrik çıkışına ulaşmıyor. Sürtünme gibi süreçler enerjinin başka biçimlere dönüşmesine yol açıyor.",
        "id": "deney-ust-haznenin-enerji-karsiligi"
      },
      {
        "title": "Düşü büyürken geri kazanım",
        "predict": "Düşüyü iki katına çıkarınca enerji kaybının miktarı mı, oranı mı değişecek?",
        "do": "100 m ile 200 m’yi karşılaştır. Her ayarda iki şerit arasındaki farkı bul.",
        "observe": "200 m’de enerji 545 kWh, elektrik 436 kWh. Aradaki fark 109 kWh’ye çıktı.",
        "explain": "Enerjinin kendisi iki katına çıktığı için %20’lik kayıp da kilovatsaat cinsinden iki katına çıktı.",
        "id": "deney-dusu-buyurken-geri-kazanim"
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
    "title": "İki kez beşte bir",
    "prompt": "Şebekeden 100 kWh çekiliyor. İki verim de %80 iken hangi aşamada daha fazla kayıp var?",
    "steps": [
      "Pompa 100 × 0,8 = 80 kWh depolar. İlk kayıp 20 kWh.",
      "Üretimde 80 × 0,8 = 64 kWh elektrik alırsın.",
      "İkinci kayıp 80 − 64 = 16 kWh olur."
    ],
    "result": "Geri alınamayan toplam 36 kWh. İlk aşamadaki kayıp ikinci aşamadakinden 4 kWh fazla."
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
      "question": "Üretim kaybı hangi enerji miktarı üzerinden hesaplanır?",
      "options": [
        "Üst haznede depolanan enerji",
        "Şebekeden ilk çekilen enerjinin tamamı",
        "Yalnız pompanın kayıp enerjisi"
      ],
      "answer": 0,
      "explanation": "Türbin ve üretece pompada harcanan pay çıkarıldıktan sonra kalan enerji ulaşır."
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
  },
  "reading": {
    "question": "Yüz kilovatsaatle suyu yukarı kaldırınca ne kadar elektrik geri gelir?",
    "intro": "Gece pompayı çalıştırdın. Sabah üst haznedeki suyu türbinden geçirdin. İki aşamada da enerjinin beşte biri kayıp görünüyorsa sayaçtan iki kez yirmişer kilovatsaat çıkarmak doğru mu?",
    "lens": "Suyun yarısı aşağıya aktığında alt hazneyi ve elektrik sayacını birlikte oku. Üstteki suyun enerjisi hangi iki paya ayrılıyor?",
    "practice": "İki verimi birleştir",
    "takeaway": "Suyun konum enerjisi iki hazne arasındaki yükseklik farkıyla belirlenir. Çevrimde elektrikten konum enerjisine, oradan elektriğe geçerken iki verim çarpılır."
  }
};
