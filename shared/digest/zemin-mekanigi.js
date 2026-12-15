window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["zemin-mekanigi"] = {
  "moments": {
    "Yalnız üst yüz": {
      "at": 250,
      "question": "60. günde tabana yakın mavi alan neden yüzeydekinden daha geniş?",
      "description": "Alttaki taralı sınır su geçirmiyor. En uzun yol 4 m. Ek basınç tabanda daha yüksek kaldı. Tabakanın oturması yaklaşık 24,7 mm."
    },
    "İki yüz": {
      "at": 250,
      "question": "Ek basınç neden ortada en yüksek? 60. gündeki oturmayı tek çıkışla hangi gün görebilirsin?",
      "description": "Ortadan iki yüze de 2 m var. 60. gündeki 49,1 mm oturmaya tek çıkışlı örnek dört kat sürede, 240. günde ulaşıyor."
    }
  },
  "predict": "Dört metrelik kilde en yakın çıkışa en uzak nokta nerede? Seçtiğin düzende oradan hangi yüze kaç metre yol var?",
  "transfer": {
    "prompt": "Bir kil örneğine yük ekledikten sonra toplam gerilme 120 kPa’da sabit kaldı. Su basıncı önce 65 kPa, bir süre sonra 45 kPa ölçüldü. Yeni bir dış yük gelmediği hâlde oturmanın sürmesini iki ölçümle açıkla.",
    "answer": "İlk anda tanelerin taşıdığı gerilme 120 − 65 = 55 kPa. Daha sonra 120 − 45 = 75 kPa. Su basıncı 20 kPa azalırken tanelere aktarılan pay 20 kPa büyüdü. Bu değişim tanelerin birbirine yaklaşmasını ve tabakanın incelmesini açıklıyor."
  },
  "slug": "zemin-mekanigi",
  "title": "Suyun ve Tanelerin Taşıdığı Yük",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 28,
  "tagline": "Dört metrelik bir kil tabakasında suyun ve tanelerin taşıdığı yükü izle. İkinci bir çıkış açınca 240 gün süren oturmanın kaç günde gerçekleştiğini bul.",
  "hook": "Yan yana iki kil örneğine aynı yükü koydun. Biri 60 günde, diğeri 240 günde aynı miktarda oturdu. Kil aynı, kalınlık aynı. Yalnızca birinin altındaki tabakayı değiştirerek bu farkı nasıl açıklarsın?",
  "bigIdea": "Gözenekleri suyla dolu bir kilde su hemen dışarı çıkamaz. Yeni yükü başlangıçta büyük ölçüde su karşılar. Su yavaş yavaş dışarı aktıkça ek basınç azalır, taneler daha çok yük taşır ve tabaka incelir. Bu sürece <strong>konsolidasyon</strong> denir.",
  "story": [
    "Bir süngeri suda sıkıp bıraktığında gözeneklerden çıkan suyu görürsün. Kilde gözenekler çok daha küçük, suyun aralarından geçişi çok daha yavaştır. Üste yeni bir yük geldiğinde suyun hepsi bir anda kaçamaz. Gözeneklerdeki basınç yükselir. Zamanla bu ek basınç azaldıkça taneler daha çok yük taşır ve birbirine yaklaşır.",
    "Bir yapının iki köşesine birer işaret koyup aynı sabit noktadan yüksekliklerini ölçtüğünü düşün. İki işaret de 8 mm alçaldıysa aralarındaki yükseklik farkı değişmez. Biri 2 mm, öteki 14 mm alçaldığında ortalama yine 8 mm. Bu kez aralarına 12 mm fark girdi. Oturmanın ortalaması, yapının nasıl eğildiğini tek başına söyleyemez."
  ],
  "core": [
    {
      "heading": "Aynı yükün iki payı",
      "body": "Bir metrekareye düşen bir kilonewtonluk kuvvet 1 kilopaskal (kPa) gerilme oluşturur. Toplam gerilmeden gözeneklerdeki su basıncını çıkarırsan taneler arasında aktarılan payı, yani <strong>etkin gerilmeyi</strong> bulursun. Örneğin toplam 90 kPa ve su basıncı 35 kPa ise tanelerin payı 55 kPa’dır.",
      "more": "Derinlikten basınca",
      "further": "Durgun yeraltı suyunun üst sınırına su tablası denir. Su tablası yüzeyden 2 m aşağıda olsun. Yüzeyden 6 m derindeki bir noktaya bakalım. Üstteki zeminin birim hacim ağırlığı 18 kN/m³, alttakinin 20 kN/m³ ise toplam gerilme 2 × 18 + 4 × 20 = 116 kPa. Suyun payı yalnızca su tablasının altındaki 4 metreden gelir. 4 × 9,81 = 39,24 kPa. Tanelerin payı 76,76 kPa.",
      "formula": "σ′ = σ − u",
      "formulaNote": "σ′ etkin gerilme, σ toplam gerilme, u atmosfere göre su basıncıdır. Bu modelde su tablasının üstündeki emme etkisini ihmal ediyoruz.",
      "advancedFormula": true
    },
    {
      "heading": "En uzun yolu bul",
      "body": "Kilin her noktasından en yakın açık yüze bir yol çiz. Bu yolların en uzununa drenaj yolu diyoruz. Bir yüz açıksa en uzakta taban kalır. İki yüz açıksa en uzun yol ortadan başlar. Aynı oranda oturma için gereken süre, aynı kilde bu uzunluğun karesiyle değişir.",
      "more": "Aynı oturma oranını veren süreleri karşılaştır",
      "further": "Boyutsuz zaman katsayısı Tᵥ aynıysa modelde nihai oturmanın aynı oranına ulaşılır. Bu kilin konsolidasyon katsayısı cᵥ = 0,02 m²/gün. H<sub>d</sub> drenaj yolu, t yüklemeden beri geçen süredir. 4 m ve 240 gün için 0,02 × 240 / 16 = 0,30. İkinci çıkışla 2 m ve 60 gün için de 0,30 bulursun.",
      "formula": "T<sub>v</sub> = c<sub>v</sub> t / H<sub>d</sub>²",
      "advancedFormula": true
    },
    {
      "heading": "Oturma ile göçmeyi ayır",
      "body": "Bir temel, altındaki zemin kaymadan da zamanla alçalabilir. Bu alçalma oturmadır. Zeminin yükü taşıyamayıp kayması ise başka bir sorundur. Aynı kuvvet daha geniş bir alana yayılırsa birim alana düşen yük azalır.",
      "more": "Şerit temelin sınırları",
      "further": "Yüzeyde, çok uzun bir şerit temelin bir metresini düşün. Her metreye 150 kN kuvvet geliyorsa 1,5 m genişlikte ortalama basınç 150 / 1,5 = 100 kPa’dır. Doygun kilin kısa süreli ideal modelinde göçme basıncını drenajsız kayma dayanımı sᵤ belirler. Bu hesap arazi koşullarını veya oturmayı değerlendirmeye yetmez.",
      "formula": "q<sub>göçme</sub> = (π + 2) s<sub>u</sub>",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#kil-drenaji-atolyesi'>Kil tabakasının altından da su çıkarsa ne değişir?</a> 60. gün ve uzun vade için iki tahminini kaydet. Tek ve çift yüzlü drenaj eğrilerini aynı grafikte karşılaştır.",
    "experiments": [
      {
        "title": "İnceleme noktası suyun altında",
        "predict": "Su seviyesi yüzeye çıkarsa 6 m'deki etkin gerilme artar mı?",
        "do": "İnceleme noktasını 6 m derinlikte tut. Su tablasını 2 m derinlikten yüzeye getir. İki durumda da önce gözenek suyu basıncını oku, sonra toplam gerilmeden çıkararak etkin gerilmeyi kontrol et.",
        "observe": "Etkin gerilme 76,76 kPa’dan 61,14 kPa düzeyine iner. Toplam gerilme ise 116 kPa’dan 120 kPa düzeyine çıkar.",
        "explain": "Su basıncı 19,62 kPa artarken toplam gerilme yalnızca 4 kPa artıyor. Aradaki 15,62 kPa fark tanelerin taşıdığı paydan eksiliyor."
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
        "observe": "Uygulanan basınç önce 100 kPa, sonra 50 kPa. İdeal göçme basıncı ise aynı kalır.",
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
    "title": "Aynı miktarda oturmak kaç gün sürer?",
    "prompt": "4 m’lik bir kil örneğinde yalnız üst yüz açık. 40 kPa’lık ek yükün ardından 240. günde yaklaşık 49 mm oturma ölçtün. Aynı kilde, aynı yük altında iki yüz de başlangıçtan açık olsaydı bu miktarı ne zaman görürdün?",
    "steps": [
      "Yalnız üst yüz açıkken tabandaki suyun yolu 4 m. İki yüz açıksa en uzun yol tabakanın ortasından en yakın yüze 2 m.",
      "Yeni yolu eski yola böl. 2 / 4 = 1/2. Aynı oranda oturma için gereken sürenin çarpanı bu sayının karesidir. (1/2)² = 1/4.",
      "240 günü dörde bölünce 60 gün bulursun. Yük ve kil aynı olduğundan nihai oturma iki örnekte de 80 mm. Dolayısıyla aynı oran aynı milimetreye karşılık gelir."
    ],
    "result": "İki yüz açıkken 60. günde yaklaşık 49 mm oturma görürsün. Bu ölçüm henüz son oturma değildir. Su basıncının ne kadarı sönmüş, ek yükün ne kadarı tanelere geçmiş olabilir?"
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
      "question": "Doygun kilin üzerindeki toplam gerilme 5 kPa artıyor. Aynı noktada su basıncı 12 kPa artarsa tanelerin taşıdığı pay nasıl değişir?",
      "options": [
        "7 kPa azalır.",
        "17 kPa artar.",
        "5 kPa artar."
      ],
      "answer": 0,
      "explanation": "Değişimleri de birbirinden çıkarabilirsin. 5 − 12 = −7 kPa. Su basıncı toplam gerilmeden daha hızlı arttı."
    },
    {
      "question": "Aynı kilde en uzun drenaj yolu 3 m iken belirli bir oturma oranına 90 günde ulaşılıyor. Bu yol 1 m olursa aynı orana kaç günde ulaşılır?",
      "options": [
        "30 günde",
        "10 günde",
        "90 günde"
      ],
      "answer": 1,
      "explanation": "Yol üçte bire inince süre (1/3)² = 1/9 katına düşer. 90 / 9 = 10 gün."
    },
    {
      "question": "Bir şerit temelin her metresi 180 kN yük taşıyor. Genişliği 1,5 m’den 3 m’ye çıkardın. Bu bilgilerle hangi sonuca ulaşabilirsin?",
      "options": [
        "Oturma tamamen durur.",
        "Kilin kayma dayanımı ikiye katlanır.",
        "Ortalama basınç 120 kPa’dan 60 kPa düzeyine iner."
      ],
      "answer": 2,
      "explanation": "Bir metrelik bölümde alan 1,5 m²’den 3 m²’ye çıkar. 180 / 3 = 60 kPa olur. Sağlamlık ve oturma için ayrıca zeminin özelliklerini bilmelisin."
    }
  ],
  "next": [
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Gerilmeyi ve şekil değiştirmeyi bir kiriş üzerinde karşılaştır."
    },
    {
      "href": "depremler-ve-sismik-dalgalar.html",
      "title": "Depremler ve Sismik Dalgalar: P ve S, Merkez Üssü, Büyüklük ve Gutenberg–Richter",
      "why": "Dalgaların yayılma hızından yerin iç yapısına ilişkin ne öğrenebileceğini araştır."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı kil yük altında neden bazen daha çabuk oturur?",
    "intro": "İki örneğin kalınlığı da dört metre. İkisinin de gözenekleri suyla dolu. Üstlerine bir anda aynı yükü koydun. İlkinde su yalnız üstten çıkabiliyor, ikincisinde alttan da çıkabiliyor. Hangi örnek daha erken sıkışır?",
    "lens": "Mavi bölgeyi yukarıdan aşağıya izle. Yükleme yüzünden oluşan fazladan su basıncı en son nerede azalıyor? İkinci çıkışı açınca bu yer değişiyor mu?",
    "takeaway": "Alttan da su çıkınca en uzun yol yarıya indi. Bu yüzden tek yüzle 240 günde gördüğün oturmaya iki yüzle 60 günde ulaştın. Aynı kil ve aynı ek yük için iki düzenin sonunda yaklaşacağı oturma ise aynı.",
    "practice": "Kilde geçen zamanı değiştir, ek yükü paylaştır"
  }
};
