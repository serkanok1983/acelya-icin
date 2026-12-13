window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sayisal-gostergenin-kuantalama-araligi"] = {
  "slug": "sayisal-gostergenin-kuantalama-araligi",
  "title": "Sayısal Göstergenin Son Basamağı",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kumpas iki parçaya aynı sayıyı yazdığında kalınlıkları gerçekten eşit midir?",
  "hook": "Bir kumpas iki parçaya aynı sayıyı yazdığında kalınlıkları gerçekten eşit midir?",
  "predict": "Gösterge aynı değerde kalırken gerçek konum ne genişlikte bir aralıkta değişebilir?",
  "transfer": {
    "prompt": "En yakın 5 grama yuvarlayan bir terazi iki paketi ayrı ayrı 100’er gram gösteriyor. İkisini birlikte tartınca ekranda 205 gram yazması mümkün mü?",
    "answer": "Her paketin gerçek kütlesi 102 gram olabilir. Ayrı tartımlarda bu değer 100 grama yuvarlanırken toplam 204 gram, 205 grama yuvarlanır. Önce toplamakla önce yuvarlamak farklı sonuçlar verebilir."
  },
  "bigIdea": "En yakın göstergeye yuvarlamada yarım adım bir hata sınırıdır; düzgün modelden elde edilen standart belirsizlik daha küçüktür.",
  "story": [
    "Atölyede dört mastar var. Eğitim modelinde kalınlıklarını 10,12, 10,24, 10,37 ve 10,48 mm olarak biliyoruz. Sayısal gösterge, her birini seçtiğin adımın en yakın katına yuvarlıyor. Aynı mastarları farklı bir ekranda okuyor gibi adımı değiştir.",
    "Adımın yarısı ile standart belirsizlik farklı niceliklerdir. Düzgün dağılım bir model varsayımıdır. Sıfır hatası, sıcaklığın parçayı uzatması ve ölçüm basıncı bu hesaba girmez. En yakın göstergeye yuvarlamada yarım adım bir hata sınırıdır; düzgün modelden elde edilen standart belirsizlik daha küçüktür."
  ],
  "core": [
    {
      "heading": "Kuantalama",
      "body": "Bir okuma çevresindeki yuvarlama aralığının genişliği q, yarı genişliği q/2 olur. Gerçek değerin bu aralık içindeki konumunu eş olasılıklı sayarsak standart belirsizlik q/√12 çıkar. Tabloda aynı değere düşen mastarları ara."
    },
    {
      "heading": "Çözünürlük",
      "body": "Adımı 0,1 mm seç. 10,12 en yakındaki 10,1'e, 10,48 ise 10,5'e gider. İdeal yuvarlama hatasının büyüklüğü en çok 0,05 mm olabilir. Bu aralığın standart sapması 0,1/√12 ≈ 0,0289 mm'dir. En yakın kat seçildiğinde iki komşu gösterim arasındaki orta nokta 0,1 mm uzaktadır."
    },
    {
      "heading": "Düzgün dağılım",
      "body": "Düzgün modelde standart belirsizlik adımla doğru orantılıdır. Bir gösterim, tek bir gerçek değerin yanında çevresindeki bir aralığı da temsil eder. Adımın yarısı ile standart belirsizlik farklı niceliklerdir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir kumpas iki parçaya aynı sayıyı yazdığında kalınlıkları gerçekten eşit midir?",
    "experiments": [
      {
        "title": "İnce adım",
        "predict": "“Gösterge adımı” için 0,01 mm seçildiğinde kuantalamanın standart belirsizliği için hangi değeri beklersin?",
        "do": "“Gösterge adımı” sürgüsünü ilk konuma (0,01 mm) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Parça sırasıyla okunduğunda gösterilen kalınlık (mm) için tabloda şu değerler görülür: 1 → 10,12 mm, 2 → 10,24 mm, 3 → 10,37 mm, 4 → 10,48 mm. Hesabın sonucu 0,0029 mm.",
        "explain": "En yakın kat seçildiğinde iki komşu gösterim arasındaki orta nokta 0,1 mm uzaktadır. Adımı 0,1 mm seç. 10,12 en yakındaki 10,1'e, 10,48 ise 10,5'e gider. İdeal yuvarlama hatasının büyüklüğü en çok 0,05 mm olabilir. Bu aralığın standart sapması 0,1/√12 ≈ 0,0289 mm'dir."
      },
      {
        "title": "Aynı göstergeye düşen mastarlar",
        "predict": "Gösterge adımı 0,01 mm yerine 0,2 mm olduğunda kuantalamanın standart belirsizliği nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,01 mm) oku. Ardından 0,2 mm seçerek aynı göstergeyi karşılaştır.",
        "observe": "Kuantalamanın standart belirsizliği ilk ayarda 0,0029 mm, 0,2 mm seçildiğinde 0,0577 mm. İki durumda da hesap kuralı aynı.",
        "explain": "Bir okuma çevresindeki yuvarlama aralığının genişliği q, yarı genişliği q/2 olur. Gerçek değerin bu aralık içindeki konumunu eş olasılıklı sayarsak standart belirsizlik q/√12 çıkar. Tabloda aynı değere düşen mastarları ara."
      },
      {
        "title": "Kaba adım ve bilgi kaybı",
        "predict": "“Gösterge adımı” için 1 mm seçildiğinde elde edeceğin kuantalamanın standart belirsizliği hangi varsayıma bağlı kalır?",
        "do": "“Gösterge adımı” sürgüsünde 1 mm seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1 mm ayarında kuantalamanın standart belirsizliği 0,2887 mm olarak okunur. Başlangıç ayarındaki gösterge 0,0577 mm idi.",
        "explain": "Adımın yarısı ile standart belirsizlik farklı niceliklerdir. Düzgün dağılım bir model varsayımıdır. Sıfır hatası, sıcaklığın parçayı uzatması ve ölçüm basıncı bu hesaba girmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Kuantalama ve başlangıç değeri",
      "body": "“Gösterge adımı” için 0,01 mm seçildiğinde kuantalamanın standart belirsizliği 0,0029 mm. En yakın kat seçildiğinde iki komşu gösterim arasındaki orta nokta 0,1 mm uzaktadır."
    },
    {
      "title": "Çözünürlük ve karşılaştırma",
      "body": "Adımı 0,1 mm seç. 10,12 en yakındaki 10,1'e, 10,48 ise 10,5'e gider. İdeal yuvarlama hatasının büyüklüğü en çok 0,05 mm olabilir. Bu aralığın standart sapması 0,1/√12 ≈ 0,0289 mm'dir."
    },
    {
      "title": "Düzgün dağılım ve yorum sınırı",
      "body": "Adımın yarısı ile standart belirsizlik farklı niceliklerdir. Düzgün dağılım bir model varsayımıdır. Sıfır hatası, sıcaklığın parçayı uzatması ve ölçüm basıncı bu hesaba girmez."
    }
  ],
  "worked": {
    "title": "Sayısal Göstergenin Son Basamağı · hesabı kur",
    "prompt": "Aynı göstergeye düşen mastarlar. Bir kumpas iki parçaya aynı sayıyı yazdığında kalınlıkları gerçekten eşit midir?",
    "steps": [
      "Adımı 0,1 mm seç. 10,12 en yakındaki 10,1'e, 10,48 ise 10,5'e gider.",
      "İdeal yuvarlama hatasının büyüklüğü en çok 0,05 mm olabilir.",
      "Bu aralığın standart sapması 0,1/√12 ≈ 0,0289 mm'dir."
    ],
    "result": "En yakın göstergeye yuvarlamada yarım adım bir hata sınırıdır; düzgün modelden elde edilen standart belirsizlik daha küçüktür."
  },
  "misconceptions": [
    {
      "myth": "Gösterge basamağı kadar mutlak hata mutlaka gerçekleşir.",
      "truth": "En yakın kat seçildiğinde iki komşu gösterim arasındaki orta nokta 0,1 mm uzaktadır. Düzgün modelde standart belirsizlik adımla doğru orantılıdır."
    },
    {
      "myth": "Daha çok rakam yazılması tek başına çözünürlüğü artırır.",
      "truth": "Adımın yarısı ile standart belirsizlik farklı niceliklerdir. Düzgün dağılım bir model varsayımıdır. Sıfır hatası, sıcaklığın parçayı uzatması ve ölçüm basıncı bu hesaba girmez."
    }
  ],
  "glossary": [
    {
      "term": "Kuantalama",
      "definition": "Sürekli bir değerin sonlu aralıklarla ayrılmış gösterge değerlerinden birine atanması."
    },
    {
      "term": "Çözünürlük",
      "definition": "Bir göstergede algılanabilen en küçük değer değişimi."
    },
    {
      "term": "Düzgün dağılım",
      "definition": "Eşit genişlikteki alt aralıkların eşit olasılığa sahip olduğu dağılım."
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
      "Aynı mastarı hareketsiz tutup tekrar tekrar oku. Gösterge çizgiler arasında hiç geçiş yapmıyorsa okumaların ortalaması tek başına aralık içindeki gerçek konumu bulamaz. Tekrarlanabilirlikle çözünebilir en küçük değişimin ayrı değerlendirilmesi bu durumda önemlidir."
    ],
    "topics": [
      "Kuantalama",
      "Çözünürlük",
      "Düzgün dağılım"
    ]
  },
  "quiz": [
    {
      "question": "Adım 0,2 mm ise ideal yuvarlamanın en büyük mutlak hatası ne kadardır?",
      "options": [
        "0,4 mm",
        "0,1 mm",
        "0,2 mm"
      ],
      "answer": 1,
      "explanation": "En yakın kat seçildiğinde iki komşu gösterim arasındaki orta nokta 0,1 mm uzaktadır."
    },
    {
      "question": "Kuantalama bileşenini yarıya indirmek için ne yapılabilir?",
      "options": [
        "Aynı sabit ekranı iki kez okumak",
        "Bütün gösterimlere bir basamak sıfır eklemek",
        "Adımı yarıya indirmek"
      ],
      "answer": 2,
      "explanation": "Düzgün modelde standart belirsizlik adımla doğru orantılıdır."
    },
    {
      "question": "İki mastarın göstergede aynı çıkması neyi destekler?",
      "options": [
        "Aynı kuantalama aralığına düşmüş olabilirler",
        "Kalınlıkları atom ölçeğinde eşittir",
        "Gösterge mutlaka arızalıdır"
      ],
      "answer": 0,
      "explanation": "Bir gösterim, tek bir gerçek değerin yanında çevresindeki bir aralığı da temsil eder."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Kuantalama ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Çözünürlük yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    },
    {
      "href": "genlik-nicemleme.html",
      "title": "Genlik Nicemlemesi ve Hata",
      "why": "Bilinen bir genlikten sayısal koda ilerleyerek burada geriye doğru okuduğun gösterge aralığını öbür yönden incele."
    }
  ],
  "sources": [
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026"
};
