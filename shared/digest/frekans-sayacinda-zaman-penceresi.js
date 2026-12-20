window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["frekans-sayacinda-zaman-penceresi"] = {
  "slug": "frekans-sayacinda-zaman-penceresi",
  "predict": "Bir darbe daha saysaydın gösterge kaç hertz artardı? Bu farkı hangi iki sayıdan bulabilirsin?",
  "transfer": {
    "prompt": "Bir çarkın kenarında eşit aralıklı altı işaret var. Dört saniyede 72 darbe sayıyorsun. Çark saniyede kaç tur dönüyor?",
    "answer": "Saniyede 72/4 = 18 işaret geçiyor. Bir tam turda altı işaret geçtiği için saniyede 18/6 = 3 tur bulunur."
  },
  "title": "Frekans Sayacında Zaman Penceresi",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sabit aralıklı darbelerin üstünde ölçüm penceresini kaydırarak tek bir darbenin etkisini hesaplıyor.",
  "hook": "Aynı çark iki ayrı hız gösterebilir mi? Çark hiç yavaşlamıyor. İki saniye boyunca 25, beş saniye boyunca 62 işaret saydın. Birinci sonuç 12,5 Hz, ikincisi 12,4 Hz. Farkı yalnız süreye bakarak açıklayabilir misin?",
  "bigIdea": "Sabit hızda bile sayımın başladığı an önemlidir. Bir darbe pencerenin hemen içinde ya da dışında kalabilir. Daha uzun bir pencerede tek darbenin göstergeye etkisi küçülür.",
  "story": [
    "Bir şeride eşit aralıklarla noktalar bas. Sonra kâğıttan küçük bir pencere kesip şeridin üzerinde gezdir. Pencerenin boyu sabit kalsa bile sağdan yeni bir nokta içeri girdiğinde soldaki nokta henüz dışarı çıkmamış olabilir. O anda bir nokta fazla sayarsın.",
    "Şeritteki uzaklıkları zamana, noktaları çarktaki işaretlerin okuyucudan geçişlerine dönüştür. Bir saniyeye 12,4 darbe aralığı sığıyor. Sayaç ise 12 ya da 13 tam darbe görebilir. Pencereyi açtığın anda ilk darbenin ne kadar yakında olduğu bu iki sonuçtan hangisini okuyacağını belirler.",
    "Animasyonda okuyucu iki işaretin tam ortasında saymaya başlıyor. On iki işaret bir tam tura karşılık geliyor. Bu yüzden alttaki her on ikinci çizgi sarı. İki saniyede iki tam tur saydıktan sonra bir işaret daha görüyorsun."
  ],
  "core": [
    {
      "heading": "Sınırdaki darbe",
      "body": "Yan yana iki zaman aralığı düşün. Tam birleşim anındaki darbeyi ikisinde de sayarsan toplam bir fazla çıkar. Soldaki ucu içeri alıp sağdakini dışarıda bırakmak, her darbeyi tek bir pencereye yazmanın yollarından biridir."
    },
    {
      "heading": "Süreye bölmeden karşılaştırma",
      "body": "İki saniyelik pencereye düşen 25 darbeyi beş saniyede sayılan 62 darbeyle doğrudan karşılaştırmak yanıltır. Önce her birini kendi süresine böl. Elde ettiğin değer saniye başına düşen darbe sayısıdır. Birimi hertz, kısaca Hz.",
      "formula": "f = N / T",
      "formulaNote": "N sayılan darbe, T saniye cinsinden pencere süresi. Çarkın her turunda on iki darbe ürettiğini unutma."
    },
    {
      "heading": "İki komşu gösterge değeri",
      "body": "Süreyi sabit tutup sayımı bir artır. Yeni değerden eskisini çıkardığında N sadeleşir. Bir basamağın büyüklüğü yalnız süreye bağlıdır. Pencereyi on kat uzatırsan basamak onda birine iner.",
      "formula": "(N + 1) / T − N / T = 1 / T",
      "formulaNote": "İki saniyede 0,5 Hz, beş saniyede 0,2 Hz. Bu bir sayım adımı. Her ölçümde o kadar hata olacağını söylemez."
    },
    {
      "heading": "Başlangıç anını kaydır",
      "body": "Kaynağın düzenli ve sabit olduğunu varsay. Pencereye 24,8 darbe aralığı sığıyorsa açılış anına bağlı olarak 24 veya 25 nokta sayarsın. Tam 31 aralık sığarsa açılışın yeri değişse de sayı 31 kalır. Sınırda bir işaret varsa başlangıcı sayıp bitişi dışarıda tutarak aynı işareti iki kez saymayı önle."
    }
  ],
  "lab": {
    "intro": "Yavaşlatılmış sayım cetvelinde sınır kararını incele. Ardından 12,4 Hz kaynağında farklı sürelerdeki bir sayımın karşılığını ölç.",
    "experiments": [
      {
        "id": "deney-kisa-kapi",
        "title": "İlk çeyrek saniye",
        "predict": "Üç ve dört darbe arasında göstergede neden 4 Hz fark oluşur?",
        "do": "Süreyi 0,25 s yap. Üst ve alt sıradaki çizgileri ayrı sayıp her sayıyı dörde katla.",
        "observe": "Bir sırada 3, öbüründe 4 darbe var. Gösterge 12 veya 16 Hz okuyor. Aradaki fark 4 Hz.",
        "explain": "Dörtte bir saniyede tek bir darbe, saniye başına dört darbe eder. Kaynak aynı hızla çalışırken pencerenin kenarına yakın bir darbe sonucu değiştirebilir."
      },
      {
        "id": "deney-tam-cevrim-kontrolu",
        "title": "Eşleşen satırlar",
        "predict": "İki başlangıç anı 2,5 saniyede aynı darbe sayısını verebilir mi?",
        "do": "Süreyi 2 s seç, iki satırı oku. Ardından 2,5 s seçip darbe sayılarını ve tek darbenin etkisini karşılaştır.",
        "observe": "2 saniyede 24 veya 25 darbe görürsün. 2,5 saniyede iki sıra da 31 darbe ve 12,4 Hz verir. Bir sayımın karşılığı yine 0,4 Hz.",
        "explain": "İkinci pencerede tam 31 darbe aralığı var. Başlangıcı değiştirmek sayıyı değiştirmiyor. Buna rağmen 32 darbe yazarsan okumayı 1/2,5 = 0,4 Hz artırmış olursun."
      },
      {
        "id": "deney-uzun-kapi",
        "title": "Süreyi iki katına çıkar",
        "predict": "Beş saniye yerine on saniye sayınca göstergenin basamağı nasıl değişir?",
        "do": "5 s ve 10 s ayarlarında üst satırdaki darbe sayısını ve alttaki bir darbenin frekans karşılığını not et.",
        "observe": "62 darbe yerine 124 darbe sayılıyor. Bir sayımın karşılığı 0,2 Hz’den 0,1 Hz’ye iniyor. Frekans iki durumda da 12,4 Hz.",
        "explain": "Süre iki katına çıkınca aynı düzenli kaynaktan iki kat darbe alırsın. Bir ek darbenin payı ise daha uzun bir zaman aralığına bölünür."
      }
    ]
  },
  "wow": [
    {
      "title": "12,4’lük hızla 16 okumak",
      "body": "Çeyrek saniyede 4 darbe yakalarsan ekranda 16 Hz görürsün. Çarkın hızlanmasına gerek yok. Okuyucunun önüne ilk işaretin ne zaman geldiği sonucu açıklayabilir."
    },
    {
      "title": "Yüz ölçüm aynı çıksa",
      "body": "Her ölçümde pencereye tam sayıda darbe aralığı sığarsa sonuç değişmeyebilir. Bu, sayacın sürekli bir ölçek kullandığını göstermez. Bir ek sayım hâlâ sonlu bir basamaktır."
    },
    {
      "title": "Bir tur kaç saniye?",
      "body": "Bu çark bir turda on iki darbe üretir. Saniyede 12,4 darbe alıyorsan bir tur 12/12,4 ≈ 0,968 saniye sürer. Darbe sayısını tur sayısı sanmak burada on iki kat fark yaratır."
    }
  ],
  "worked": {
    "title": "Komşu okumalar",
    "prompt": "0,4 saniyelik bir ölçümde dört darbe sayıyorsun. Sınırdaki beşinci darbe de içeri girerse gösterge ne kadar değişir?",
    "steps": [
      "Dört darbe 4/0,4 = 10 Hz, beş darbe 5/0,4 = 12,5 Hz eder.",
      "Fark 2,5 Hz. Tek adımın değerini 1/0,4 işlemi de verir."
    ],
    "result": "Sayımdaki bir birim, göstergede bir hertz olmak zorunda kalmaz."
  },
  "misconceptions": [
    {
      "myth": "İki başlangıç aynı sonucu verdiyse sayım adımı sıfırdır.",
      "truth": "İki sayımın eşitliğiyle bir fazla darbenin etkisi farklı sorulardır. İkinci soruyu her zaman 1/T ile yanıtlayabilirsin."
    },
    {
      "myth": "Çok uzun bir pencere her değişimi daha iyi gösterir.",
      "truth": "Uzun süre saymak adımı küçültür ama ani hız değişimlerini tüm pencereye yayarak ortalamada gizleyebilir."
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
      "Gerçek bir ölçümde süreyi belirleyen saat de kusurlu olabilir. Örneğin bir saniye ayarladığın kapı gerçekte biraz daha uzun süre açık kalırsa sayı artabilir. Sayılan darbeleri yanlış süreye bölmenin etkisini, bir darbeyi atlamanın etkisinden ayrı incele."
    ],
    "topics": [
      "Sayım penceresi",
      "Başlangıç evresi",
      "Frekans adımı"
    ]
  },
  "quiz": [
    {
      "question": "İki saniyede 24 darbe yerine 25 sayarsan gösterge kaç Hz artar?",
      "options": [
        "2 Hz",
        "0,5 Hz",
        "0,2 Hz"
      ],
      "answer": 1,
      "explanation": "İki okumayı çıkar. 25/2 − 24/2 = 0,5 Hz."
    },
    {
      "question": "12,4 Hz’lik sabit kaynaktan 2,5 saniyede kaç darbe alırsın?",
      "options": [
        "30 darbe",
        "32 darbe",
        "31 darbe"
      ],
      "answer": 2,
      "explanation": "12,4 × 2,5 = 31 tam aralık. İdeal sayım başlangıçtan bağımsız olarak 31 verir."
    },
    {
      "question": "Sayım penceresini iki katına çıkardığında bir darbenin karşılığı ne olur?",
      "options": [
        "Yarıya iner",
        "İki katına çıkar",
        "Değişmez"
      ],
      "answer": 0,
      "explanation": "Bir darbeyi iki kat süreye bölersen frekansa etkisi yarıya iner."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Ölçüm süresinin ikinci bir belirsizlik kaynağı olduğu düzenekleri incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Bir değişkeni küçük adımlarla temsil etmenin sonucunu araştır."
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
  "revision": "Aralık 2026",
  "moments": {
    "5 saniye": {
      "at": 500,
      "question": "2,5 saniye geçti. İki sarı çizgiden sonra kaç darbe daha sayıldı?",
      "description": "İki sarı çizgi iki tam turu, yani 24 darbeyi gösteriyor. Ardından 7 darbe daha var. 31/2,5 = 12,4 Hz."
    },
    "2 saniye": {
      "at": 500,
      "question": "Bir saniye geçti. İlk sarı çizgi kaçıncı darbeyi gösteriyor? Şimdiki okumayı kaynakla karşılaştırabilir misin?",
      "description": "Bir tam turda 12 darbe saydın. Bir saniyelik okuma 12 Hz. Kaynak 12,4 Hz olsa da sayaç bir darbenin kesrini yazamaz."
    }
  },
  "reading": {
    "question": "Aynı çark iki ayrı hız gösterebilir mi?",
    "intro": "Çark hiç yavaşlamıyor. İki saniye boyunca 25, beş saniye boyunca 62 işaret saydın. Birinci sonuç 12,5 Hz, ikincisi 12,4 Hz. Farkı yalnız süreye bakarak açıklayabilir misin?",
    "lens": "Sayım kapısının kenarına yaklaşan son işareti izle. Kapı biraz daha açık kalsaydı bir darbe daha görecek miydin?",
    "takeaway": "Frekansı bulmak için darbe sayısını pencere süresine böl. Bir darbenin göstergeyi ne kadar değiştirdiğini bulmak için aynı süreye bu kez 1’i böl.",
    "practice": "Pencereyi bir darbenin üzerinden kaydır"
  }
};
