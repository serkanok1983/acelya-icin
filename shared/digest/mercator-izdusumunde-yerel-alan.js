window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mercator-izdusumunde-yerel-alan"] = {
  "predict": "Küçük dairenin haritadaki alanı ekvatordaki görünümünün kaç katına çıkacak?",
  "transfer": {
    "prompt": "Bir Mercator haritasında küçük bir parkın bulunduğu yerde uzunluklar ekvator ölçeğine göre 1,5 kat büyük görünüyor. Haritadan aynı ölçekle 9 hektar okuduysan parkın gerçek alanı yaklaşık kaç hektardır?",
    "answer": "Büyütme iki doğrultuda da etkili olduğundan alan çarpanı 1,5 × 1,5 = 2,25 olur. Haritada okuduğun 9 hektarı bu çarpana bölünce 4 hektar elde edersin. Hesap, park boyunca ölçeğin yaklaşık sabit olduğunu varsayar."
  },
  "slug": "mercator-izdusumunde-yerel-alan",
  "title": "Mercator İzdüşümünde Yerel Alan",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ekvator ve 60° enlemindeki iki küçük gölet aynı gerçek alandaysa Mercator haritasında nasıl görünür?",
  "hook": "Ekvator ve 60° enlemindeki iki küçük gölet aynı gerçek alandaysa Mercator haritasında nasıl görünür?",
  "bigIdea": "Küresel Mercator haritasında yerel uzunluk çarpanının karesi alan çarpanıdır; yerel açıların korunması alanları korumaz.",
  "story": [
    "Küre biçiminde bir Dünya ve ekvatorda doğru ölçekli bir Mercator çizimi kullanıyoruz. Farklı enlemlerde çok küçük bir gölet düşle. Harita, doğu-batı ve kuzey-güney yönlerini o noktada aynı yerel katsayıyla büyütüyor. Sürgü göletin merkez enlemini seçiyor.",
    "Katsayılar o noktanın yakınındaki çok küçük şekiller içindir. Geniş bir ülkenin farklı kesimleri farklı enlemlerdedir. Tek enlem çarpanı bütün ülkeye uygulanamaz. Elipsoit ve standart paralel seçimiyle formülün ayrıntısı değişebilir."
  ],
  "core": [
    {
      "heading": "Yerel ölçek",
      "body": "Doğrusal ölçek 1/cos φ olur. Küçük bir dikdörtgenin her iki kenarı bu katsayıyla büyüdüğü için alan çarpanı 1/cos² φ olur. Çizimde uzunlukla alanın aynı enlemde neden farklı hızlarda büyüdüğünü izle."
    },
    {
      "heading": "Konform izdüşüm",
      "body": "60° enleminde cos 60° = 0,5 olduğundan doğrusal çarpan 2 çıkar. Yer üstünde bir birimlik küçük karenin iki yönü de ikişer birim görünür. Ekvator ölçeğine göre görünür alan 2 × 2 = 4 katına çıkar. Sıfır derece enlemde kosinüs birdir; doğrusal ölçek ve karesi yine birdir."
    },
    {
      "heading": "Alan büyütmesi",
      "body": "Yerel alan iki uzunluğun çarpımıdır ve her uzunluğun kendi katsayısı vardır. Kosinüs enlemin işareti değiştiğinde aynı kalır; alan katsayısı iki yarımkürede simetriktir. Katsayılar o noktanın yakınındaki çok küçük şekiller içindir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Ekvator ve 60° enlemindeki iki küçük gölet aynı gerçek alandaysa Mercator haritasında nasıl görünür?",
    "experiments": [
      {
        "title": "Ekvator ölçeği",
        "predict": "“Enlem” için 0 ° seçildiğinde yerel alan büyütmesi için hangi değeri beklersin?",
        "do": "“Enlem” sürgüsünü ilk konuma (0 °) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Karşılaştırılan ölçü sırasıyla okunduğunda ölçek çarpanı (kat) için tabloda şu değerler görülür: Doğrusal ölçek → 1 kat, Alan ölçeği → 1 kat. Hesabın sonucu 1 kat.",
        "explain": "Sıfır derece enlemde kosinüs birdir; doğrusal ölçek ve karesi yine birdir. 60° enleminde cos 60° = 0,5 olduğundan doğrusal çarpan 2 çıkar. Yer üstünde bir birimlik küçük karenin iki yönü de ikişer birim görünür. Ekvator ölçeğine göre görünür alan 2 × 2 = 4 katına çıkar."
      },
      {
        "title": "Yönler birlikte büyür",
        "predict": "Enlem 0 ° yerine 45 ° olduğunda yerel alan büyütmesi nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 °) oku. Ardından 45 ° seçerek aynı göstergeyi karşılaştır.",
        "observe": "Yerel alan büyütmesi ilk ayarda 1 kat, 45 ° seçildiğinde 2 kat. İki durumda da hesap kuralı aynı.",
        "explain": "Doğrusal ölçek 1/cos φ olur. Küçük bir dikdörtgenin her iki kenarı bu katsayıyla büyüdüğü için alan çarpanı 1/cos² φ olur. Çizimde uzunlukla alanın aynı enlemde neden farklı hızlarda büyüdüğünü izle."
      },
      {
        "title": "Yüksek enlem",
        "predict": "“Enlem” için 75 ° seçildiğinde elde edeceğin yerel alan büyütmesi hangi varsayıma bağlı kalır?",
        "do": "“Enlem” sürgüsünde 75 ° seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "75 ° ayarında yerel alan büyütmesi 14,9282 kat olarak okunur. Başlangıç ayarındaki gösterge 2 kat idi.",
        "explain": "Katsayılar o noktanın yakınındaki çok küçük şekiller içindir. Geniş bir ülkenin farklı kesimleri farklı enlemlerdedir. Tek enlem çarpanı bütün ülkeye uygulanamaz. Elipsoit ve standart paralel seçimiyle formülün ayrıntısı değişebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Yerel ölçek ve başlangıç değeri",
      "body": "“Enlem” için 0 ° seçildiğinde yerel alan büyütmesi 1 kat. Sıfır derece enlemde kosinüs birdir; doğrusal ölçek ve karesi yine birdir."
    },
    {
      "title": "Konform izdüşüm ve karşılaştırma",
      "body": "60° enleminde cos 60° = 0,5 olduğundan doğrusal çarpan 2 çıkar. Yer üstünde bir birimlik küçük karenin iki yönü de ikişer birim görünür. Ekvator ölçeğine göre görünür alan 2 × 2 = 4 katına çıkar."
    },
    {
      "title": "Alan büyütmesi ve yorum sınırı",
      "body": "Katsayılar o noktanın yakınındaki çok küçük şekiller içindir. Geniş bir ülkenin farklı kesimleri farklı enlemlerdedir. Tek enlem çarpanı bütün ülkeye uygulanamaz. Elipsoit ve standart paralel seçimiyle formülün ayrıntısı değişebilir."
    }
  ],
  "worked": {
    "title": "Mercator İzdüşümünde Yerel Alan · hesabı kur",
    "prompt": "Yönler birlikte büyür. Ekvator ve 60° enlemindeki iki küçük gölet aynı gerçek alandaysa Mercator haritasında nasıl görünür?",
    "steps": [
      "60° enleminde cos 60° = 0,5 olduğundan doğrusal çarpan 2 çıkar.",
      "Yer üstünde bir birimlik küçük karenin iki yönü de ikişer birim görünür.",
      "Ekvator ölçeğine göre görünür alan 2 × 2 = 4 katına çıkar."
    ],
    "result": "Küresel Mercator haritasında yerel uzunluk çarpanının karesi alan çarpanıdır; yerel açıların korunması alanları korumaz."
  },
  "misconceptions": [
    {
      "myth": "Yerel açıların korunması alanların da korunmasını sağlar.",
      "truth": "Sıfır derece enlemde kosinüs birdir; doğrusal ölçek ve karesi yine birdir. Yerel alan iki uzunluğun çarpımıdır ve her uzunluğun kendi katsayısı vardır."
    },
    {
      "myth": "Bütün ülkenin alan bozulması ortasındaki tek bir çarpanla kesin bulunur.",
      "truth": "Katsayılar o noktanın yakınındaki çok küçük şekiller içindir. Geniş bir ülkenin farklı kesimleri farklı enlemlerdedir. Tek enlem çarpanı bütün ülkeye uygulanamaz. Elipsoit ve standart paralel seçimiyle formülün ayrıntısı değişebilir."
    }
  ],
  "glossary": [
    {
      "term": "Yerel ölçek",
      "definition": "Bir noktanın çok yakınında harita uzunluğunun referans uzunluğa oranı."
    },
    {
      "term": "Konform izdüşüm",
      "definition": "Yeterince küçük şekillerin yerel açılarının korunduğu harita izdüşümü."
    },
    {
      "term": "Alan büyütmesi",
      "definition": "Bir küçük yüzey parçasının haritadaki alanının referans ölçeğe göre çarpanı."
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
      "Mercator ile eş alanlı bir izdüşümde aynı küçük daireyi farklı enlemlere taşı. Birincide çok küçük dairenin yerel şekli, ikincide alanı korunur. Hangi haritayı kullanacağını bir rota açısını mı yoksa bir bölgenin alanını mı okuyacağın belirler."
    ],
    "topics": [
      "Yerel ölçek",
      "Konform izdüşüm",
      "Alan büyütmesi"
    ]
  },
  "quiz": [
    {
      "question": "Küresel modelde ekvatorda alan büyütmesi kaçtır?",
      "options": [
        "2 kat",
        "1 kat",
        "0 kat"
      ],
      "answer": 1,
      "explanation": "Sıfır derece enlemde kosinüs birdir; doğrusal ölçek ve karesi yine birdir."
    },
    {
      "question": "60° enleminde doğrusal çarpan 2 ise alan çarpanı neden 4'tür?",
      "options": [
        "Kutuplara uzaklık dörde bölünür",
        "Açıların tümü iki katına çıkar",
        "İki bağımsız kenar yönü de ikiyle çarpılır"
      ],
      "answer": 2,
      "explanation": "Yerel alan iki uzunluğun çarpımıdır ve her uzunluğun kendi katsayısı vardır."
    },
    {
      "question": "Kuzey ve güney 45° enlemlerinin alan çarpanları için ne beklersin?",
      "options": [
        "Eşit olmalarını",
        "Güneyin negatif olmasını",
        "Kuzeyin iki kat olmasını"
      ],
      "answer": 0,
      "explanation": "Kosinüs enlemin işareti değiştiğinde aynı kalır; alan katsayısı iki yarımkürede simetriktir."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Yerel ölçek ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler",
      "why": "Konform izdüşüm yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://proj.org/en/stable/operations/projections/merc.html",
      "title": "PROJ · Mercator",
      "note": "Küresel ve elipsoidal Mercator dönüşümlerinin özelliklerini açıklar."
    },
    {
      "url": "https://pubs.usgs.gov/publication/pp1395",
      "title": "USGS · Map Projections: A Working Manual",
      "note": "Küresel yüzeyden düzleme dönüşümlerin ölçek ve açı özelliklerini açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
