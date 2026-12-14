window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["frekans-sayacinda-zaman-penceresi"] = {
  "slug": "frekans-sayacinda-zaman-penceresi",
  "predict": "Sayaç fazladan bir darbe kaydetse iki ve beş saniyelik ölçümlerin hangisi daha çok değişir? Her birinde frekans kaç hertz artar?",
  "transfer": {
    "prompt": "Bir turda bir kez işaret veren çarkı dört saniye boyunca sayıyorsun. Gösterge 39 yerine 40 işaret yakalasa hesaplanan devir hızı dakikada kaç tur değişir?",
    "answer": "Bir işaretlik fark dört saniyede çeyrek tur/saniyeye karşılık gelir. Dakikaya çevirmek için 60 ile çarptığında 15 tur/dakika bulursun. Pencereyi iki katına çıkarırsan aynı sayım farkının etkisi yarıya iner."
  },
  "title": "Frekans Sayacında Zaman Penceresi",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "On iki işaretli bir çarkı sabit hızla döndür. Sayacı önce iki, sonra beş saniye açık tut. Tek bir darbe iki ölçümde neden farklı bir iz bırakıyor?",
  "hook": "Çarktaki her işaret okuyucunun önünden geçtiğinde sayaca bir darbe ulaşıyor. İlk iki saniyede 25 darbe saydın. Çarkın hızına hiç dokunmadan beş saniyelik bir ölçüm yaptın ve 62 buldun. Biri saniyede 12,5 darbe, diğeri 12,4 darbe demek. İki sayım da doğru olabilir mi?",
  "bigIdea": "Gösterge, bir süre boyunca sayılan tam darbe sayısını o süreye böler. Aynı pencere içinde bir fazla darbe göstergede 1/T hertz artış yaratır. Süreyi uzattığında bu basamak küçülür.",
  "story": [
    "Bir şeride eşit aralıklarla noktalar bas. Sonra kâğıttan küçük bir pencere kesip şeridin üzerinde gezdir. Pencerenin boyu sabit kalsa bile sağdan yeni bir nokta içeri girdiğinde soldaki nokta henüz dışarı çıkmamış olabilir. O anda bir nokta fazla sayarsın.",
    "Şeritteki uzaklıkları zamana, noktaları çarktaki işaretlerin okuyucudan geçişlerine dönüştür. Bir saniyeye 12,4 darbe aralığı sığıyor. Sayaç ise 12 ya da 13 tam darbe görebilir. Pencereyi açtığın anda ilk darbenin ne kadar yakında olduğu bu iki sonuçtan hangisini okuyacağını belirler.",
    "Animasyonda okuyucu iki işaretin tam ortasında saymaya başlıyor. On iki işaret bir tam tura karşılık geliyor. Bu yüzden alttaki her on ikinci çizgi sarı. İki saniyede iki tam tur saydıktan sonra bir işaret daha görüyorsun."
  ],
  "core": [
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
    "intro": "<a href=\"#inceleme\">Sayım penceresini değiştir.</a> İki satırda aynı kaynağın farklı başlangıç anlarını görüyorsun. Önce çizgileri say, sonra iki frekansın ne zaman eşit olduğunu sınamaya çalış.",
    "experiments": [
      {
        "id": "deney-kisa-kapi",
        "title": "Dörtte bir saniyeye sığanlar",
        "predict": "0,25 saniyede 3,1 darbe aralığı geçer. İki farklı başlangıçta kaç tam darbe saymayı beklersin?",
        "do": "Süreyi 0,25 s yap. Üst ve alt sıradaki çizgileri ayrı sayıp her sayıyı dörde katla.",
        "observe": "Bir sırada 3, öbüründe 4 darbe var. Gösterge 12 veya 16 Hz okuyor. Aradaki fark 4 Hz.",
        "explain": "Dörtte bir saniyede tek bir darbe, saniye başına dört darbe eder. Kaynak aynı hızla çalışırken pencerenin kenarına yakın bir darbe sonucu değiştirebilir."
      },
      {
        "id": "deney-tam-cevrim-kontrolu",
        "title": "İki satır birleşince",
        "predict": "2,5 saniyede iki başlangıcın da aynı sayımı vermesi, sayacın basamağını sıfıra indirir mi?",
        "do": "Süreyi 2 s seç, iki satırı oku. Ardından 2,5 s seçip darbe sayılarını ve tek darbenin etkisini karşılaştır.",
        "observe": "2 saniyede 24 veya 25 darbe görürsün. 2,5 saniyede iki sıra da 31 darbe ve 12,4 Hz verir. Bir sayımın karşılığı yine 0,4 Hz.",
        "explain": "İkinci pencerede tam 31 darbe aralığı var. Başlangıcı değiştirmek sayıyı değiştirmiyor. Buna rağmen 32 darbe yazarsan okumayı 1/2,5 = 0,4 Hz artırmış olursun."
      },
      {
        "id": "deney-uzun-kapi",
        "title": "Daha uzun süre saymak",
        "predict": "Pencereyi beş saniyeden on saniyeye çıkardığında sayım ve frekans adımı hangi yönlerde değişir?",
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
    "title": "Bir çizgiye sığan fark",
    "prompt": "İki saniye boyunca 12,4 Hz’lik kaynağı izle. Başlangıcı kaydırdığında hangi iki değeri okuyabilirsin?",
    "steps": [
      "12,4 × 2 = 24,8 darbe aralığı geçer.",
      "İlk işarete yakın başlarsan 25, daha uzakta başlarsan 24 darbe sayabilirsin.",
      "24/2 = 12 Hz ve 25/2 = 12,5 Hz. Fark 1/2 = 0,5 Hz."
    ],
    "result": "Aynı kaynaktan 12 veya 12,5 Hz okuyabilirsin. İki sonuç arasında tam bir sayım basamağı var."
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
  }
};
