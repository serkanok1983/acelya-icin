window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuzde-egim-ve-egim-acisi"] = {
  predict: "Yatayda 100 metre ilerleyen rampanın açısı kaç derece olacak?",
  transfer: {
    prompt: "Bir bisikletçi rampada 50 metre ilerleyip 14 metre yükseliyor. Rampanın eğimini %28 hesaplayan arkadaşına hangi uzunluğu ölçmesini önerirsin?",
    answer: "Arkadaşın yükselmeyi eğik yol boyunca gidilen mesafeye bölmüş. Düz bir rampada yatay uzaklık Pisagor bağıntısıyla √(50² − 14²) = 48 metre çıkar. Eğimi bulmak için 14’ü 48’e bölüp 100 ile çarparız. Sonuç yaklaşık %29,2 olur.",
  },
  "slug": "yuzde-egim-ve-egim-acisi",
  "title": "Yüzde Eğim ile Eğim Açısı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir rampanın tabelasındaki yüzde ile çizimdeki açı aynı sayıyı mı anlatır?",
  "hook": "Bir rampanın tabelasındaki yüzde ile çizimdeki açı aynı sayıyı mı anlatır?",
  "bigIdea": "Yüzde eğim yükselme/yatay uzaklık oranından, açı ise bu oranın arktanjantından gelir; yüzde ve derece farklı ölçeklerdir.",
  "story": [
    "Batı ve doğu noktalarının haritadaki yatay uzaklığı 100 m. Batı ucu 150 m kotunda sabit dururken doğu ucunu yükseltip alçaltabilirsin. Doğuya yürüyen birinin çıkacağı veya ineceği yüksekliği tablodan, açıyı göstergeden oku.",
    "Sonuç iki uç arasındaki ortalama eğimi özetler. Aradaki yerel diklikler bu iki sayıyla bilinmez. Yönü ters çevirince aynı yamacın işareti değişir; açının büyüklüğü aynı kalır. Yüzde eğim yükselme/yatay uzaklık oranından, açı ise bu oranın arktanjantından gelir; yüzde ve derece farklı ölçeklerdir."
  ],
  "core": [
    {
      "heading": "Yüzde eğim",
      "body": "İki uca ait kotları çıkararak işaretli yükselmeyi bul. Yüzde eğim 100 × yükselme/yatay uzaklıktır. Eğimin açısı ise bu yükselme/uzaklık oranının arktanjantıdır. Yatay uzaklıkla rampanın üzerindeki yol uzunluğunu ayır."
    },
    {
      "heading": "Eğim açısı",
      "body": "Doğu ucu 200 m olduğunda yükselme 200 − 150 = 50 m'dir. 100 m yatay gidişte yüzde eğim %50 olur. Açı hesabı arctan(0,5) ≈ 26,57° verir. Eğimli yüzey üzerinde yürünecek uzunluk 100 m'den fazladır. Yükselme yatay uzaklığa eşitse oran birdir; tanjantı bir olan açı 45 derecedir."
    },
    {
      "heading": "Kot farkı",
      "body": "Bitiş ve başlangıç yer değiştirince kot çıkarma işleminin sırası da değişir. Ara noktalar iki uçla görünmeyen kısa eğim değişimlerini incelemeye yarar. Sonuç iki uç arasındaki ortalama eğimi özetler."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir rampanın tabelasındaki yüzde ile çizimdeki açı aynı sayıyı mı anlatır?",
    "experiments": [
      {
        "title": "İniş yönü",
        "predict": "“Doğu ucunun kot farkı” için -50 m seçildiğinde batıdan doğuya eğim açısı için hangi değeri beklersin?",
        "do": "“Doğu ucunun kot farkı” sürgüsünü ilk konuma (-50 m) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Hat ucu sırasıyla okunduğunda kot (m) için tabloda şu değerler görülür: Batı ucu → 150 m, Doğu ucu → 100 m. Hesabın sonucu -26,5651 °.",
        "explain": "Yükselme yatay uzaklığa eşitse oran birdir; tanjantı bir olan açı 45 derecedir. Doğu ucu 200 m olduğunda yükselme 200 − 150 = 50 m'dir. 100 m yatay gidişte yüzde eğim %50 olur. Açı hesabı arctan(0,5) ≈ 26,57° verir. Eğimli yüzey üzerinde yürünecek uzunluk 100 m'den fazladır."
      },
      {
        "title": "Yataydan çıkışa",
        "predict": "Doğu ucunun kot farkı -50 m yerine 10 m olduğunda batıdan doğuya eğim açısı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-50 m) oku. Ardından 10 m seçerek aynı göstergeyi karşılaştır.",
        "observe": "Batıdan doğuya eğim açısı ilk ayarda -26,5651 °, 10 m seçildiğinde 5,7106 °. İki durumda da hesap kuralı aynı.",
        "explain": "İki uca ait kotları çıkararak işaretli yükselmeyi bul. Yüzde eğim 100 × yükselme/yatay uzaklıktır. Eğimin açısı ise bu yükselme/uzaklık oranının arktanjantıdır. Yatay uzaklıkla rampanın üzerindeki yol uzunluğunu ayır."
      },
      {
        "title": "Yüzde yüz eğim",
        "predict": "“Doğu ucunun kot farkı” için 100 m seçildiğinde elde edeceğin batıdan doğuya eğim açısı hangi varsayıma bağlı kalır?",
        "do": "“Doğu ucunun kot farkı” sürgüsünde 100 m seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 m ayarında batıdan doğuya eğim açısı 45 ° olarak okunur. Başlangıç ayarındaki gösterge 5,7106 ° idi.",
        "explain": "Sonuç iki uç arasındaki ortalama eğimi özetler. Aradaki yerel diklikler bu iki sayıyla bilinmez. Yönü ters çevirince aynı yamacın işareti değişir; açının büyüklüğü aynı kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Yüzde eğim ve başlangıç değeri",
      "body": "“Doğu ucunun kot farkı” için -50 m seçildiğinde batıdan doğuya eğim açısı -26,5651 °. Yükselme yatay uzaklığa eşitse oran birdir; tanjantı bir olan açı 45 derecedir."
    },
    {
      "title": "Eğim açısı ve karşılaştırma",
      "body": "Doğu ucu 200 m olduğunda yükselme 200 − 150 = 50 m'dir. 100 m yatay gidişte yüzde eğim %50 olur. Açı hesabı arctan(0,5) ≈ 26,57° verir. Eğimli yüzey üzerinde yürünecek uzunluk 100 m'den fazladır."
    },
    {
      "title": "Kot farkı ve yorum sınırı",
      "body": "Sonuç iki uç arasındaki ortalama eğimi özetler. Aradaki yerel diklikler bu iki sayıyla bilinmez. Yönü ters çevirince aynı yamacın işareti değişir; açının büyüklüğü aynı kalır."
    }
  ],
  "worked": {
    "title": "Yüzde Eğim ile Eğim Açısı · hesabı kur",
    "prompt": "Yataydan çıkışa. Bir rampanın tabelasındaki yüzde ile çizimdeki açı aynı sayıyı mı anlatır?",
    "steps": [
      "Doğu ucu 200 m olduğunda yükselme 200 − 150 = 50 m'dir.",
      "100 m yatay gidişte yüzde eğim %50 olur.",
      "Açı hesabı arctan(0,5) ≈ 26,57° verir.",
      "Eğimli yüzey üzerinde yürünecek uzunluk 100 m'den fazladır."
    ],
    "result": "Yüzde eğim yükselme/yatay uzaklık oranından, açı ise bu oranın arktanjantından gelir; yüzde ve derece farklı ölçeklerdir."
  },
  "misconceptions": [
    {
      "myth": "Yüzde elli eğim elli derecelik açıdır.",
      "truth": "Yükselme yatay uzaklığa eşitse oran birdir; tanjantı bir olan açı 45 derecedir. Bitiş ve başlangıç yer değiştirince kot çıkarma işleminin sırası da değişir."
    },
    {
      "myth": "Yüzde eğim hesabında eğimli yolun kendisi paydadır.",
      "truth": "Sonuç iki uç arasındaki ortalama eğimi özetler. Aradaki yerel diklikler bu iki sayıyla bilinmez. Yönü ters çevirince aynı yamacın işareti değişir; açının büyüklüğü aynı kalır."
    }
  ],
  "glossary": [
    {
      "term": "Yüzde eğim",
      "definition": "Yükselmenin yatay uzaklığa oranının yüzle çarpılmış değeri."
    },
    {
      "term": "Eğim açısı",
      "definition": "Arazi hattı ile yatay doğrultu arasındaki işaretli açı."
    },
    {
      "term": "Kot farkı",
      "definition": "İkinci noktanın yüksekliğinden birincininkinin çıkarılmasıyla bulunan düşey değişim."
    },
    {
      "term": "Ölçek",
      "definition": "Haritadaki bir uzunluğun karşılık geldiği yer uzunluğuyla ilişkisi."
    },
    {
      "term": "Referans sistemi",
      "definition": "Konumların hangi başlangıç, eksen ve birimle yazıldığını belirleyen düzen."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Dijital yükseklik modelinde komşu hücrelerden yerel yükselme oranı hesaplanabilir. Aynı hattın iki uç kotuyla bulunan ortalamayla en dik kısa parçayı karşılaştırmak için ölçüm aralığını da bildirmek gerekir. Küçük hücreler her zaman daha güvenilir yükseklik taşımaz."
    ],
    "topics": [
      "Yüzde eğim",
      "Eğim açısı",
      "Kot farkı"
    ]
  },
  "quiz": [
    {
      "question": "Yüzde yüz eğim hangi açıya karşılık gelir?",
      "options": [
        "45°",
        "90°",
        "100°"
      ],
      "answer": 0,
      "explanation": "Yükselme yatay uzaklığa eşitse oran birdir; tanjantı bir olan açı 45 derecedir."
    },
    {
      "question": "Kuzeye veya doğuya gidiş yerine aynı hat ters yönde izlenirse ne değişir?",
      "options": [
        "Kotların deniz düzeyine göre değeri silinir",
        "İşaretli yükselme yön değiştirir",
        "İki nokta arasındaki yatay mesafe iki kat olur"
      ],
      "answer": 1,
      "explanation": "Bitiş ve başlangıç yer değiştirince kot çıkarma işleminin sırası da değişir."
    },
    {
      "question": "Bir yamacın yerel olarak daha dik bir bölümü olduğunu nasıl sınarsın?",
      "options": [
        "Son kotu yeniden adlandırarak",
        "Yalnızca uçların ortalamasını alarak",
        "Hat üzerinde ara kotlar alıp kısa kesitleri karşılaştırarak"
      ],
      "answer": 2,
      "explanation": "Ara noktalar iki uçla görünmeyen kısa eğim değişimlerini incelemeye yarar."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Yüzde eğim ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Eğim açısı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide",
      "title": "USGS · US Topo Map Symbol Guide",
      "note": "Haritadaki eş yükselti aralıklarının ve yamaç dikliğinin nasıl okunduğunu açıklar."
    },
    {
      "url": "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/spatial_analysis_interpolation.html",
      "title": "QGIS · Spatial Analysis: Interpolation",
      "note": "Ölçülmüş konumlar arasına değer atamanın varsayımlarını ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
