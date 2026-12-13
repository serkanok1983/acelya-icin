window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["frekans-sayacinda-zaman-penceresi"] = {
  "slug": "frekans-sayacinda-zaman-penceresi",
  "predict": "Pencereye bir darbe daha girerse ölçülen frekans kaç hertz artacak?",
  "transfer": {
    "prompt": "Bir turda bir kez işaret veren çarkı dört saniye boyunca sayıyorsun. Gösterge 39 yerine 40 işaret yakalasa hesaplanan devir hızı dakikada kaç tur değişir?",
    "answer": "Bir işaretlik fark dört saniyede çeyrek tur/saniyeye karşılık gelir. Dakikaya çevirmek için 60 ile çarptığında 15 tur/dakika bulursun. Pencereyi iki katına çıkarırsan aynı sayım farkının etkisi yarıya iner."
  },
  "title": "Frekans Sayacında Zaman Penceresi",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Düzenli titreşen bir kaynağı bir saniye sayınca iki farklı frekans okunabilir mi?",
  "hook": "Düzenli titreşen bir kaynağı bir saniye sayınca iki farklı frekans okunabilir mi?",
  "bigIdea": "Sayım penceresini uzatınca bir darbenin frekans karşılığı küçülür; tam çevrimli pencerede evre kaynaklı iki sınır birleşebilir.",
  "story": [
    "İdeal kaynak saniyede 12,4 darbe veriyor. Sayaç yalnızca kapısı açıkken gelen darbeleri tam sayı olarak kaydediyor. Kapının açıldığı anın kaynakla ilişkisini bilmiyoruz. Pencereyi seçip mümkün olan en küçük ve en büyük sayımın frekans karşılığını gör.",
    "Tam çevrim içeren pencerelerde iki olasılık çakışır. Yine de sayacın bir ek darbesi 1/T Hz'ye karşılık gelir. Gerçek kapı saatinin hatası, darbelerin atlanması ve kaynağın değişkenliği bu ideal hesabın dışındadır."
  ],
  "core": [
    {
      "heading": "Sayım penceresi",
      "body": "Pencere süresi T ise beklenen çevrim sayısı 12,4T'dir. Yarım açık bir zaman aralığında başlangıç evresine göre bunun alt veya üst tam sayısı görülebilir. Sayımı T'ye bölmek frekansı, 1/T ise bir sayımlık gösterge adımını verir."
    },
    {
      "heading": "Başlangıç evresi",
      "body": "İki saniyede 12,4 × 2 = 24,8 çevrim beklenir. Pencereye 24 ya da 25 darbe düşebilir. İkiye bölünce okumalar 12 ve 12,5 Hz çıkar. İki gösterim arası adım 0,5 Hz'dir. Bir darbe beş saniyeye bölündüğünde saniyede 0,2 darbeye karşılık gelir."
    },
    {
      "heading": "Frekans adımı",
      "body": "12,4 ile 2,5'in çarpımı tam 31'dir; bu ideal pencerede iki sınır buluşur. Sayaç bütün aralıktaki darbeleri toplayarak tek bir ortalama hız bildirir. Tam çevrim içeren pencerelerde iki olasılık çakışır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Düzenli titreşen bir kaynağı bir saniye sayınca iki farklı frekans okunabilir mi?",
    "experiments": [
      {
        "title": "Kısa kapı",
        "predict": "“Sayım penceresi” için 0,25 s seçildiğinde bir sayımın frekans karşılığı için hangi değeri beklersin?",
        "do": "“Sayım penceresi” sürgüsünü ilk konuma (0,25 s) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Başlangıç evresine göre sırasıyla okunduğunda gösterilen frekans (hz) için tabloda şu değerler görülür: Alt sayım → 12 Hz, Üst sayım → 16 Hz. Hesabın sonucu 4 Hz.",
        "explain": "Bir darbe beş saniyeye bölündüğünde saniyede 0,2 darbeye karşılık gelir. İki saniyede 12,4 × 2 = 24,8 çevrim beklenir. Pencereye 24 ya da 25 darbe düşebilir. İkiye bölünce okumalar 12 ve 12,5 Hz çıkar. İki gösterim arası adım 0,5 Hz'dir."
      },
      {
        "title": "Tam çevrim kontrolü",
        "predict": "Sayım penceresi 0,25 s yerine 2,5 s olduğunda bir sayımın frekans karşılığı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,25 s) oku. Ardından 2,5 s seçerek aynı göstergeyi karşılaştır.",
        "observe": "Bir sayımın frekans karşılığı ilk ayarda 4 Hz, 2,5 s seçildiğinde 0,4 Hz. İki durumda da hesap kuralı aynı.",
        "explain": "Pencere süresi T ise beklenen çevrim sayısı 12,4T'dir. Yarım açık bir zaman aralığında başlangıç evresine göre bunun alt veya üst tam sayısı görülebilir. Sayımı T'ye bölmek frekansı, 1/T ise bir sayımlık gösterge adımını verir."
      },
      {
        "title": "Uzun kapı",
        "predict": "“Sayım penceresi” için 10 s seçildiğinde elde edeceğin bir sayımın frekans karşılığı hangi varsayıma bağlı kalır?",
        "do": "“Sayım penceresi” sürgüsünde 10 s seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 s ayarında bir sayımın frekans karşılığı 0,1 Hz olarak okunur. Başlangıç ayarındaki gösterge 0,4 Hz idi.",
        "explain": "Tam çevrim içeren pencerelerde iki olasılık çakışır. Yine de sayacın bir ek darbesi 1/T Hz'ye karşılık gelir. Gerçek kapı saatinin hatası, darbelerin atlanması ve kaynağın değişkenliği bu ideal hesabın dışındadır."
      }
    ]
  },
  "wow": [
    {
      "title": "Sayım penceresi ve başlangıç değeri",
      "body": "“Sayım penceresi” için 0,25 s seçildiğinde bir sayımın frekans karşılığı 4 Hz. Bir darbe beş saniyeye bölündüğünde saniyede 0,2 darbeye karşılık gelir."
    },
    {
      "title": "Başlangıç evresi ve karşılaştırma",
      "body": "İki saniyede 12,4 × 2 = 24,8 çevrim beklenir. Pencereye 24 ya da 25 darbe düşebilir. İkiye bölünce okumalar 12 ve 12,5 Hz çıkar. İki gösterim arası adım 0,5 Hz'dir."
    },
    {
      "title": "Frekans adımı ve yorum sınırı",
      "body": "Tam çevrim içeren pencerelerde iki olasılık çakışır. Yine de sayacın bir ek darbesi 1/T Hz'ye karşılık gelir. Gerçek kapı saatinin hatası, darbelerin atlanması ve kaynağın değişkenliği bu ideal hesabın dışındadır."
    }
  ],
  "worked": {
    "title": "Frekans Sayacında Zaman Penceresi · hesabı kur",
    "prompt": "Tam çevrim kontrolü. Düzenli titreşen bir kaynağı bir saniye sayınca iki farklı frekans okunabilir mi?",
    "steps": [
      "İki saniyede 12,4 × 2 = 24,8 çevrim beklenir.",
      "Pencereye 24 ya da 25 darbe düşebilir.",
      "İkiye bölünce okumalar 12 ve 12,5 Hz çıkar.",
      "İki gösterim arası adım 0,5 Hz'dir."
    ],
    "result": "Sayım penceresini uzatınca bir darbenin frekans karşılığı küçülür; tam çevrimli pencerede evre kaynaklı iki sınır birleşebilir."
  },
  "misconceptions": [
    {
      "myth": "Her pencerede mutlaka iki ayrı sayı görülür.",
      "truth": "Bir darbe beş saniyeye bölündüğünde saniyede 0,2 darbeye karşılık gelir. 12,4 ile 2,5'in çarpımı tam 31'dir; bu ideal pencerede iki sınır buluşur."
    },
    {
      "myth": "Zaman penceresini uzatmak kaynağın her andaki değişimini daha iyi gösterir.",
      "truth": "Tam çevrim içeren pencerelerde iki olasılık çakışır. Yine de sayacın bir ek darbesi 1/T Hz'ye karşılık gelir. Gerçek kapı saatinin hatası, darbelerin atlanması ve kaynağın değişkenliği bu ideal hesabın dışındadır."
    }
  ],
  "glossary": [
    {
      "term": "Sayım penceresi",
      "definition": "Darbelerin sayaca kabul edildiği belirli zaman aralığı."
    },
    {
      "term": "Başlangıç evresi",
      "definition": "Sayım başladığında kaynağın çevriminin hangi noktasında bulunduğu."
    },
    {
      "term": "Frekans adımı",
      "definition": "Aynı zaman penceresinde bir sayım farkına karşılık gelen frekans değişimi."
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
      "Frekans izlenecek kadar yavaş değişmiyorsa kısa pencereler zaman ayrıntısı, uzun pencereler daha ince frekans adımı sağlar. Bir ölçüm raporunda sonuçla birlikte kapı süresini yazmak iki sayacın niçin farklı son basamaklar verdiğini anlamayı kolaylaştırır."
    ],
    "topics": [
      "Sayım penceresi",
      "Başlangıç evresi",
      "Frekans adımı"
    ]
  },
  "quiz": [
    {
      "question": "Pencere 5 saniye iken bir ek darbe göstergeyi kaç Hz değiştirir?",
      "options": [
        "5 Hz",
        "12,4 Hz",
        "0,2 Hz"
      ],
      "answer": 2,
      "explanation": "Bir darbe beş saniyeye bölündüğünde saniyede 0,2 darbeye karşılık gelir."
    },
    {
      "question": "2,5 saniyelik pencerede ideal darbe sayısı nedir?",
      "options": [
        "31",
        "30,5",
        "12,4"
      ],
      "answer": 0,
      "explanation": "12,4 ile 2,5'in çarpımı tam 31'dir; bu ideal pencerede iki sınır buluşur."
    },
    {
      "question": "Uzun pencere hangi durumda bir sakınca doğurur?",
      "options": [
        "Bir saniyenin süresi kısalır",
        "Hızlı frekans değişimleri aralık boyunca ortalanır",
        "Tam sayılar sayılabilir olmaktan çıkar"
      ],
      "answer": 1,
      "explanation": "Sayaç bütün aralıktaki darbeleri toplayarak tek bir ortalama hız bildirir."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Sayım penceresi ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Başlangıç evresi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-ti",
      "title": "NIST · Time Interval Counter",
      "note": "Zaman aralığı sayaçlarının referans saati ve kapı düzenini açıklar."
    },
    {
      "url": "https://www.nist.gov/publications/stopwatch-and-timer-calibrations-2009-edition",
      "title": "NIST · Stopwatch and Timer Calibrations",
      "note": "Süre ölçümünde toplam aralık ile insan tepkisinin belirsizlik bütçesindeki ilişkisini örnekler."
    }
  ],
  "revision": "Aralık 2026"
};
