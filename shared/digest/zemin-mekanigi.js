window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["zemin-mekanigi"] = {
  moments: {
    "Yalnız üst yüz": {
      at: 250,
      question: "60. günde tabana yakın mavi alan neden yüzeydekinden daha geniş?",
      description: "Alttaki taralı sınır su geçirmiyor. En uzun yol 4 m. Ek basınç tabanda daha yüksek kaldı. Tabakanın oturması yaklaşık 24,7 mm.",
    },
    "İki yüz": {
      at: 250,
      question: "Ek basınç neden ortada en yüksek? 60. gündeki oturmayı tek çıkışla hangi gün görebilirsin?",
      description: "Ortadan iki yüze de 2 m var. 60. gündeki 49,1 mm oturmaya tek çıkışlı örnek dört kat sürede, 240. günde ulaşıyor.",
    },
  },
  predict: "Dört metrelik kilde en yakın çıkışa en uzak nokta nerede? Seçtiğin düzende oradan hangi yüze kaç metre yol var?",
  transfer: {
    prompt: "İki kil örneğinde de toplam gerilme 90 kPa. Gözenek suyu basıncı ilkinde 35 kPa, ikincisinde 15 kPa. Hangi örnekte taneler birbirine daha fazla yük aktarır?",
    answer: "Toplam gerilmeden su basıncını çıkarınca ilk örnekte 55 kPa, ikincide 75 kPa kalır. İkinci örneğin tane iskeleti 20 kPa daha fazla gerilme taşır. Yalnızca dış yükü ölçseydik bu farkı göremezdik.",
  },
  "slug": "zemin-mekanigi",
  "title": "Suyun ve Tanelerin Taşıdığı Yük",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 28,
  "tagline": "Dört metrelik bir kil tabakasında suyun taşıdığı ek yükü izle. İkinci bir çıkış açınca 240 günlük oturmanın kaç günde gerçekleştiğini bul.",
  "hook": "Yan yana iki kil örneğine aynı yükü koydun. Biri 60 günde, diğeri 240 günde aynı miktarda oturdu. Kil aynı, kalınlık aynı. Yalnızca birinin altındaki tabakayı değiştirerek bu farkı nasıl açıklarsın?",
  "bigIdea": "Doygun kile bir anda yük eklediğinde, ilk anda suyun üstlendiği ek yük zamanla tane iskeletine geçer. Çıkışa giden en uzun yolu kısaltınca bu aktarım hızlanır. Aynı kil ve aynı yük için modelin öngördüğü son oturma korunur.",
  "story": [
    "Bir süngeri suda sıkıp bıraktığında gözeneklerden çıkan suyu görürsün. Kilde gözenekler çok daha küçük, suyun aralarından geçişi çok daha yavaştır. Üste yeni bir yük geldiğinde suyun hepsi bir anda kaçamaz. Gözeneklerdeki basınç yükselir. Zamanla bu ek basınç azaldıkça taneler daha çok yük taşır ve birbirine yaklaşır.",
    "Bir yapının iki köşesine birer işaret koyup aynı sabit noktadan yüksekliklerini ölçtüğünü düşün. İki işaret de 8 mm alçaldıysa aralarındaki yükseklik farkı değişmez. Biri 2 mm, öteki 14 mm alçaldığında ortalama yine 8 mm. Bu kez aralarına 12 mm fark girdi. Oturmanın ortalaması, yapının nasıl eğildiğini tek başına söyleyemez."
  ],
  "core": [
    {
      "heading": "Etkin gerilme",
      "body": "Tabakaların birim hacim ağırlıklarını derinlikle çarpıp toplayınca düşey toplam gerilme bulunur. Su tablası altında hidrostatik basınç derinlikle artar. Etkin gerilme toplamdan boşluk suyu basıncı çıkarılarak hesaplanır.",
      "formula": "σ′ = σ − u"
    },
    {
      "heading": "İkinci çıkış neden süreyi dörtte bire indiriyor?",
      "body": "En yakın çıkışa en uzak nokta, tek yüz açıkken tabanda, iki yüz açıkken ortada kalır. Drenaj yolu böylece 4 m’den 2 m’ye iner. İki durumda aynı oranda oturma için boyutsuz sürenin aynı olması gerekir. Tabaka ve yük aynıysa karşılaştırman gereken sayılar 240/4² ile 60/2² olur. İkisi de 15. Aynı kil için bu sayıları aynı konsolidasyon katsayısıyla çarptığında aynı boyutsuz süreyi bulursun.",
      "formula": "T<sub>v</sub> = c<sub>v</sub>t/H<sub>d</sub>²"
    },
    {
      "heading": "İdeal taşıma gücü",
      "body": "Yüzeydeki şerit temel için kısa süreli doygun kil davranışını sabit drenajsız kayma dayanımıyla idealize ediyoruz. Uygulanan basınç birim boydaki yükün genişliğe bölümüdür. Göçme hesabı farklı oturma koşullarını kapsamaz.",
      "formula": "q<sub>göçme</sub> = (π + 2)s<sub>u</sub>"
    }
  ],
  "lab": {
    "intro": "<a href='#kil-drenaji-atolyesi'>Kil tabakasının altından da su çıkarsa ne değişir?</a> 60. gün ve uzun vade için iki tahminini kaydet. Tek ve çift yüzlü drenaj eğrilerini aynı grafikte karşılaştır.",
    "experiments": [
      {
        "title": "İnceleme noktası suyun altında",
        "predict": "Su seviyesi yüzeye çıkarsa 6 m'deki etkin gerilme artar mı?",
        "do": "İnceleme noktasını 6 m derinlikte tut. Su tablasını 2 m derinlikten yüzeye getir. İki durumda da önce gözenek suyu basıncını oku, sonra toplam gerilmeden çıkararak etkin gerilmeyi kontrol et.",
        "observe": "Etkin gerilme 76,76 kPa'dan 61,14 kPa'ya düşer. Toplam gerilme 116'dan 120 kPa'ya çıkar.",
        "explain": "Doygun ağırlıktaki küçük artıştan daha büyük bir boşluk suyu basıncı artışı var."
      },
      {
        "title": "Drenaj süresi",
        "predict": "Aynı yükte drenajın açık olduğu yüz sayısı son oturmayı değiştirir mi?",
        "do": "Oturma bölümünde yükü 40 kPa’da tut. Her iki düzeni de önce 60. günde karşılaştır. Ardından yalnız üst yüzü açık tutup 240. güne geç.",
        "observe": "60. günde tek çıkışta yaklaşık 24,7 mm, iki çıkışta 49,1 mm oturma var. Tek çıkışta da 240. günde 49,1 mm görürsün. Her iki eğri 80 mm’ye yaklaşır.",
        "explain": "Drenaj yolu kısalınca aynı sürede yükün oluşturduğu boşluk suyu basıncının daha büyük bir bölümü sönümlenir."
      },
      {
        "title": "Temelin alanı",
        "predict": "Yük sabitken temel genişliği ikiye katlanırsa hangi değer yarıya iner?",
        "do": "Metre başına yükü 150 kN/m’de tut. Temel genişliğini önce 1,5 m, sonra 3 m seç.",
        "observe": "Uygulanan net basınç 100'den 50 kPa'ya iner. İdeal göçme basıncı değişmez.",
        "explain": "Daha geniş alanda aynı kuvvet taşınır. Seçilen φᵤ = 0 modelinde göçme basıncı yalnız dayanımla belirlenir."
      }
    ]
  },
  "wow": [
    {
      "title": "İki ayrı tarihte aynı oturma",
      "body": "Atölyede çift yüzlü drenajı ve 60. günü seç. Oturma yaklaşık 49,1 mm. Tek yüzlü drenaja geçip gün sayısını iki katına çıkar. Yalnız 35 mm’ye ulaşırsın. Bir kez daha iki katına çıkardığında 49,1 mm geri gelir. Drenaj yolu iki katına çıkınca aynı oturmaya ulaşmak neden iki kez süreyi ikiye katlamayı gerektirdi?"
    },
    {
      "title": "Toplam artarken etkin azalabilir",
      "body": "Daha sığ su tablası doygun toplam ağırlığı artırabilir. Boşluk basıncı daha çok artarsa etkin gerilme azalır."
    },
    {
      "title": "Göçmeden de oturabilir",
      "body": "Bir temel kayma göçmesi yaşamadan zamanla gözle görülür oturma gösterebilir. İki davranış ayrı denetlenir."
    }
  ],
  "worked": {
    "title": "6 metrede gerilme bölüşümü",
    "prompt": "Altı metre derinlikte taneler ne kadar yük taşıyor? Su tablası yüzeyden 2 m aşağıda. Üst tabakanın birim hacim ağırlığı 18 kN/m³, alttaki doygun tabakanınki 20 kN/m³. Önce bir metrekarelik tabana düşen toplam yükü, ardından suyun payını bul.",
    "steps": [
      "İlk 2 m su tablasının üstünde. Bir metrekarelik taban üzerinde 2 m³ zemin var. Ağırlığı 2 × 18 = 36 kN. Bu, tabanda 36 kPa gerilme oluşturur.",
      "Alttaki 4 m doygun. Bu bölümün katkısı 4 × 20 = 80 kPa. Toplam 116 kPa. Doygun ağırlığa gözeneklerdeki su zaten dâhil.",
      "Suyun basıncını hesaplarken yalnız su tablasının altındaki 4 m’yi kullan. u = 4 × 9,81 = 39,24 kPa. Tanelerin payını bulmak için bu değeri 116 kPa’dan çıkar."
    ],
    "result": "6 m derinlikte toplam düşey gerilme 116 kPa’dır. İncelenen nokta su tablasının 4 m altında olduğundan gözenek suyu basıncı 39,24 kPa çıkar. Tanelerin iskeletine aktarılan etkin gerilme 76,76 kPa’dır. Bu iki katkıyı topladığında yeniden toplam gerilmeyi bulmalısın."
  },
  "misconceptions": [
    {
      "myth": "Boşluk suyunun basıncı her derinlikte aynıdır.",
      "truth": "Durağan su tablası altında basınç su sütununun yüksekliğiyle artar."
    },
    {
      "myth": "Göçme basıncı yüksekse oturma hesaba katılmaz.",
      "truth": "Oturma ve göçme ayrı sınır durumlarıdır. Birine bakmak ötekinin hesabını karşılamaz."
    }
  ],
  "glossary": [
    {
      "term": "Su tablası",
      "definition": "Hidrostatik durumda su basıncının atmosfere eşit olduğu seviye."
    },
    {
      "term": "Etkin gerilme",
      "definition": "Toplam gerilmeden boşluk suyu basıncının çıkarılmasıyla bulunan gerilme."
    },
    {
      "term": "Konsolidasyon",
      "definition": "Yük sonrası su drenajıyla ince taneli zeminin zamana bağlı sıkışması."
    },
    {
      "term": "Kayma dayanımı",
      "definition": "Zeminin kayma gerilmesine karşı gösterebildiği direnç."
    },
    {
      "term": "Şerit temel",
      "definition": "Boyu genişliğine göre çok büyük olan temel idealleştirmesi."
    }
  ],
  "bridge": {
    "body": [
      "Geoteknik dersinde yanal gerilmeler, laboratuvar sıkışma ve kesme deneyleri, saha araştırması ve temel tasarımını birlikte okumak gerekir."
    ],
    "topics": [
      "Geoteknik",
      "Ödometre deneyi",
      "Taşıma gücü"
    ]
  },
  "quiz": [
    {
      "question": "Su tablasının üzerinde bu modelde boşluk suyu basıncı nedir?",
      "options": [
        "0 kPa",
        "20 kPa",
        "Derinlik × 9,81"
      ],
      "answer": 0,
      "explanation": "Üst bölgedeki kapiler emme öğretim modelinin dışında."
    },
    {
      "question": "Aynı konsolidasyon derecesi için drenaj yolu ikilenirse süre ne olur?",
      "options": [
        "Yarıya iner",
        "Dört katına çıkar",
        "Sabit kalır"
      ],
      "answer": 1,
      "explanation": "Süre drenaj yolu uzunluğunun karesiyle orantılı."
    },
    {
      "question": "150 kN/m yük 3 m genişliğe yayılırsa net basınç nedir?",
      "options": [
        "450 kPa",
        "150 kPa",
        "50 kPa"
      ],
      "answer": 2,
      "explanation": "Metre başına yükü genişliğe böl. Bir kN/m², bir kPa eder."
    }
  ],
  "next": [
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Gerilme ve şekil değiştirmeyi elde ettiğiniz kuvvetlerle ilişkilendirin."
    },
    {
      "href": "depremler-ve-sismik-dalgalar.html",
      "title": "Depremler ve Sismik Dalgalar: P ve S, Merkez Üssü, Büyüklük ve Gutenberg–Richter",
      "why": "Dalgaların yayılımını ve yer etkilerini başka bir modelle inceleyin."
    }
  ],
  "sources": [
    {
      "title": "FHWA · Shallow Foundations",
      "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/010943.pdf",
      "note": "Taşıma gücü ve oturma, bölüm 5."
    },
    {
      "title": "FHWA · Geotechnical Site Characterization",
      "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/nhi16072.pdf",
      "note": "Yerinde toplam ve etkin gerilmeler, bölüm 11."
    }
  ],
  "revision": "Aralık 2026"
};
