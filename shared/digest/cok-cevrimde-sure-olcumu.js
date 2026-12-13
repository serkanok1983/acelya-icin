window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cok-cevrimde-sure-olcumu"] = {
  "slug": "cok-cevrimde-sure-olcumu",
  "title": "Bir Çevrimi Çok Çevrim Üzerinden Ölçmek",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kronometreyle tek bir turu zamanlamak yerine on tur beklersen hangi hata küçülür?",
  "hook": "Kronometreyle tek bir turu zamanlamak yerine on tur beklersen hangi hata küçülür?",
  "predict": "Toplam 0,2 saniyelik hata sınırından bir çevrime kaç saniye düşecek?",
  "transfer": {
    "prompt": "Dönen bir dekorun 30 tam turu 90 saniye sürüyor. Toplam süre ölçümündeki hata en çok 0,6 saniyeyse ortalama tur süresine ne kadar hata yansır?",
    "answer": "Ortalama tur süresini 90/30 = 3 saniye bulursun. Toplam süredeki hata sınırı da 30’a bölünür ve tur başına 0,02 saniye olur. Bu hesap, her turun tam üç saniye sürdüğünü göstermez."
  },
  "bigIdea": "Toplam zaman aralığına ait sabit hata sınırı, n tam çevrime bölündüğünde çevrim başına 1/n oranında küçülür.",
  "story": [
    "Bir döner disk üzerindeki nokta her turda aynı çizgiden geçiyor. Kronometreyi ilk geçişte başlatıp n tam tur sonra durduruyorsun. Başlatma ve durdurmanın birlikte toplam süreye getirdiği hata sınırını bu örnekte 0,2 saniye kabul ediyoruz.",
    "Buradaki 0,2 s bütün zaman aralığının hata sınırıdır. İki düğme basışı için ayrı ayrı verilen sınırlar doğrudan bunun yerine konamaz. Tur sayısını yanlış saymak veya diskin yavaşlaması başka bir sorundur."
  ],
  "core": [
    {
      "heading": "Çevrim",
      "body": "Toplam süreyi tur sayısına böldüğünde ortalama tur süresini bulursun. Toplam süre hatasının mutlak değeri en fazla 0,2 s ise bu ortalamadaki payı en fazla 0,2/n s olur. Göstergede bu sınırın tur sayısıyla değişimini oku."
    },
    {
      "heading": "Periyot",
      "body": "On tur için toplam okuma 18,4 s olsun. Tur başına ortalama 18,4/10 = 1,84 s'dir. Toplam sürenin ±0,2 s sınırı ortalamaya ±0,02 s olarak geçer. Disk hız değiştiriyorsa bu değer bütün aralığın ortalamasıdır. Dört tura bölünen 0,2 saniyelik sınır tur başına 0,05 saniye verir."
    },
    {
      "heading": "Hata sınırı",
      "body": "Toplam süre tekil turların sürelerinin toplamıdır ve bölümü aritmetik ortalamadır. Sabit bir toplam süre sınırının çevrim başına düşen payı çevrim sayısına ters orantılıdır. Buradaki 0,2 s bütün zaman aralığının hata sınırıdır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Kronometreyle tek bir turu zamanlamak yerine on tur beklersen hangi hata küçülür?",
    "experiments": [
      {
        "title": "Tek geçiş",
        "predict": "“Sayılan tam çevrim” için 1 seçildiğinde çevrim başına süre hata sınırı için hangi değeri beklersin?",
        "do": "“Sayılan tam çevrim” sürgüsünü ilk konuma (1) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Süre değerlendirmesi sırasıyla okunduğunda hata sınırı (s) için tabloda şu değerler görülür: Tek çevrim → 0,2 s, Çevrim başına → 0,2 s. Hesabın sonucu 0,2 s.",
        "explain": "Dört tura bölünen 0,2 saniyelik sınır tur başına 0,05 saniye verir. On tur için toplam okuma 18,4 s olsun. Tur başına ortalama 18,4/10 = 1,84 s'dir. Toplam sürenin ±0,2 s sınırı ortalamaya ±0,02 s olarak geçer. Disk hız değiştiriyorsa bu değer bütün aralığın ortalamasıdır."
      },
      {
        "title": "Çevrimleri birleştir",
        "predict": "Sayılan tam çevrim 1 yerine 8 olduğunda çevrim başına süre hata sınırı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1) oku. Ardından 8 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Çevrim başına süre hata sınırı ilk ayarda 0,2 s, 8 seçildiğinde 0,025 s. İki durumda da hesap kuralı aynı.",
        "explain": "Toplam süreyi tur sayısına böldüğünde ortalama tur süresini bulursun. Toplam süre hatasının mutlak değeri en fazla 0,2 s ise bu ortalamadaki payı en fazla 0,2/n s olur. Göstergede bu sınırın tur sayısıyla değişimini oku."
      },
      {
        "title": "Uzun dizide zamanlama",
        "predict": "“Sayılan tam çevrim” için 20 seçildiğinde elde edeceğin çevrim başına süre hata sınırı hangi varsayıma bağlı kalır?",
        "do": "“Sayılan tam çevrim” sürgüsünde 20 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "20 ayarında çevrim başına süre hata sınırı 0,01 s olarak okunur. Başlangıç ayarındaki gösterge 0,025 s idi.",
        "explain": "Buradaki 0,2 s bütün zaman aralığının hata sınırıdır. İki düğme basışı için ayrı ayrı verilen sınırlar doğrudan bunun yerine konamaz. Tur sayısını yanlış saymak veya diskin yavaşlaması başka bir sorundur."
      }
    ]
  },
  "wow": [
    {
      "title": "Çevrim ve başlangıç değeri",
      "body": "“Sayılan tam çevrim” için 1 seçildiğinde çevrim başına süre hata sınırı 0,2 s. Dört tura bölünen 0,2 saniyelik sınır tur başına 0,05 saniye verir."
    },
    {
      "title": "Periyot ve karşılaştırma",
      "body": "On tur için toplam okuma 18,4 s olsun. Tur başına ortalama 18,4/10 = 1,84 s'dir. Toplam sürenin ±0,2 s sınırı ortalamaya ±0,02 s olarak geçer. Disk hız değiştiriyorsa bu değer bütün aralığın ortalamasıdır."
    },
    {
      "title": "Hata sınırı ve yorum sınırı",
      "body": "Buradaki 0,2 s bütün zaman aralığının hata sınırıdır. İki düğme basışı için ayrı ayrı verilen sınırlar doğrudan bunun yerine konamaz. Tur sayısını yanlış saymak veya diskin yavaşlaması başka bir sorundur."
    }
  ],
  "worked": {
    "title": "Bir Çevrimi Çok Çevrim Üzerinden Ölçmek · hesabı kur",
    "prompt": "Çevrimleri birleştir. Kronometreyle tek bir turu zamanlamak yerine on tur beklersen hangi hata küçülür?",
    "steps": [
      "On tur için toplam okuma 18,4 s olsun.",
      "Tur başına ortalama 18,4/10 = 1,84 s'dir.",
      "Toplam sürenin ±0,2 s sınırı ortalamaya ±0,02 s olarak geçer.",
      "Disk hız değiştiriyorsa bu değer bütün aralığın ortalamasıdır."
    ],
    "result": "Toplam zaman aralığına ait sabit hata sınırı, n tam çevrime bölündüğünde çevrim başına 1/n oranında küçülür."
  },
  "misconceptions": [
    {
      "myth": "On tur saymak her türlü ölçüm hatasını onda bire indirir.",
      "truth": "Dört tura bölünen 0,2 saniyelik sınır tur başına 0,05 saniye verir. Toplam süre tekil turların sürelerinin toplamıdır ve bölümü aritmetik ortalamadır."
    },
    {
      "myth": "Toplamı bölmek her turun hızını ayrı ayrı verir.",
      "truth": "Buradaki 0,2 s bütün zaman aralığının hata sınırıdır. İki düğme basışı için ayrı ayrı verilen sınırlar doğrudan bunun yerine konamaz. Tur sayısını yanlış saymak veya diskin yavaşlaması başka bir sorundur."
    }
  ],
  "glossary": [
    {
      "term": "Çevrim",
      "definition": "Hareketin aynı seçili evreye dönmesine kadar geçen tam tekrar."
    },
    {
      "term": "Periyot",
      "definition": "Düzenli yinelenen bir hareketin bir tam çevrimi için geçen süre."
    },
    {
      "term": "Hata sınırı",
      "definition": "Belirtilen koşullarda hatanın mutlak büyüklüğüne konulan üst değer."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çevrimleri birer birer ve tek bir uzun dizi halinde zamanlamanın sınırlarını karşılaştır. İlk yöntemde her çevrim bir başlatma ve durdurma içerir, ikincide yalnız bütün dizinin uçları işaretlenir. Ölçüm düzeninin hata modelini nasıl değiştirdiği bu ayrımda görünür."
    ],
    "topics": [
      "Çevrim",
      "Periyot",
      "Hata sınırı"
    ]
  },
  "quiz": [
    {
      "question": "Sabit toplam sınırla dört turda çevrim başına sınır nedir?",
      "options": [
        "0,8 s",
        "0,2 s",
        "0,05 s"
      ],
      "answer": 2,
      "explanation": "Dört tura bölünen 0,2 saniyelik sınır tur başına 0,05 saniye verir."
    },
    {
      "question": "Düzensiz hızla dönen disk için toplam süreyi doğru tur sayısına bölmek ne verir?",
      "options": [
        "O aralıktaki ortalama tur süresini",
        "Her tek turun tam süresini",
        "En hızlı turun süresini"
      ],
      "answer": 0,
      "explanation": "Toplam süre tekil turların sürelerinin toplamıdır ve bölümü aritmetik ortalamadır."
    },
    {
      "question": "Aynı zamanlama kuralıyla tur sayısı iki katına çıkarsa sınır ne olur?",
      "options": [
        "İki katına çıkar",
        "Yarıya iner",
        "Karekök ikiyle çarpılır"
      ],
      "answer": 1,
      "explanation": "Sabit bir toplam süre sınırının çevrim başına düşen payı çevrim sayısına ters orantılıdır."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Çevrim ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Periyot yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.nist.gov/publications/stopwatch-and-timer-calibrations-2009-edition",
      "title": "NIST · Stopwatch and Timer Calibrations",
      "note": "Süre ölçümünde toplam aralık ile insan tepkisinin belirsizlik bütçesindeki ilişkisini örnekler."
    },
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    }
  ],
  "revision": "Aralık 2026"
};
