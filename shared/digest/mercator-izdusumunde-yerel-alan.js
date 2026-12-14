window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mercator-izdusumunde-yerel-alan"] = {
  "predict": "Seçtiğin enlemde mührün haritadaki çapı ekvatordaki çapının kaç katı olur? Aynı çarpanı alan için de kullanabilir misin?",
  "transfer": {
    "prompt": "Bir Mercator haritasında küçük bir parkın bulunduğu yerde uzunluklar ekvator ölçeğine göre 1,5 kat büyük görünüyor. Haritadan aynı ölçekle 9 hektar okuduysan parkın gerçek alanı yaklaşık kaç hektardır?",
    "answer": "Büyütme iki doğrultuda da etkili olduğundan alan çarpanı 1,5 × 1,5 = 2,25 olur. Haritada okuduğun 9 hektarı bu çarpana bölünce 4 hektar elde edersin. Hesap, park boyunca ölçeğin yaklaşık sabit olduğunu varsayar."
  },
  "slug": "mercator-izdusumunde-yerel-alan",
  "title": "Mercator İzdüşümünde Yerel Alan",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kürede aynı büyüklükteki iki parkın Mercator haritasındaki izlerini karşılaştır. Çapı iki katına çıkan izin alanı kaç kat büyür?",
  "hook": "Ekvatorda ve 60° kuzeyde birer küçük, dairesel park var. İkisinin de çapı 100 metre. Aynı Mercator haritasında kuzeydeki parkın alanını ötekinin dört katı ölçtün. Park gerçekten daha mı büyük?",
  "bigIdea": "Küresel Mercator haritasında ölçek enlemle değişir. Bir noktanın yakınında bütün doğrultulardaki uzunluklar aynı katsayıyla büyür. Küçük bir alanın kaç katına çıktığını bulmak için bu katsayının karesini alırsın.",
  "story": [
    "Bir portakala iki meridyen çiz. Araları ekvatorda geniş. Aynı iki çizgiyi kuzeye doğru izlediğinde yaklaştıklarını görürsün. Şimdi bu meridyenleri bir kâğıtta birbirine paralel iki doğru olarak göster. Ekvatorda çizdiğin aralığı kuzeyde de korursan oradaki kısa mesafeleri gererek göstermen gerekir.",
    "Bu gerilme yalnız doğu ve batı yönünde olsaydı yuvarlak bir mühür kuzeyde yatay bir elipse dönüşürdü. Mercator çiziminde yakın çevrede kuzey ile güney doğrultusu da aynı oranda büyür. Bunu izlemek için mührün içine birbirine dik iki çap çiz ve her birinin büyümesini ayrı ayrı ölç."
  ],
  "core": [
    {
      "heading": "Meridyenlerin arasını ölç",
      "body": "Yarıçapı R olan bir kürede φ enlemindeki paralelin yarıçapı R cos φ olur. Aynı boylam farkı için paralel üzerindeki yol da ekvatordaki uzunluğun cos φ katıdır. Kâğıtta meridyen aralığını sabit tutmak üzere bu kısalmayı tersine çevirirsin.",
      "formula": "Yerel uzunluk çarpanı k = 1 / cos φ",
      "formulaNote": "Küre modelinde ekvatordaki ölçeği birim alıyoruz. φ, ekvatordan ölçülen enlemdir."
    },
    {
      "heading": "Küçük bir kareden daireye geç",
      "body": "Bir kenarı birim uzunlukta olan çok küçük bir kare düşün. Haritada kenarları k ile ölçeklenirse alanı k × k olur. Dairede de aynı hesabı yapabilirsin. Yarıçapı k ile çarpınca πr² ifadesindeki yarıçapın karesi k² ile çarpılır.",
      "formula": "Yerel alan çarpanı = k² = 1 / cos² φ"
    },
    {
      "heading": "Yerel sözcüğü neden önemli?",
      "body": "Yeterince küçük bir parkta kuzey ve güney uçları arasındaki ölçek farkı ihmal edilebilir. Bir ülkenin sınırlarıysa birçok enleme uzanabilir. Merkezdeki tek değeri ülkenin bütün alanına uygulamak yerine alanı küçük parçalara ayırmalı ya da alanı koruyan bir harita kullanmalısın."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. Ekvatordan başla. Enlemi değiştirip doğrusal ölçek ile alan ölçeğini yan yana oku. İkinci sayıyı birincinin karesinden yeniden hesapla. Son basamakta küçük bir fark görürsen ekrandaki yuvarlamayı hesaba kat.",
    "experiments": [
      {
        "title": "Ekvator ölçeği",
        "predict": "Karşılaştırmayı ekvatorda başlatırken her iki değer de neden sıfırdan büyük olmalı?",
        "do": "Enlemi 0° yap. Mührün izini ve iki katsayıyı karşılaştır.",
        "observe": "Ekvatorda uzunluk ve alan için okuduğun değer 1. Başlangıç iziyle yeni iz aynı boyda.",
        "explain": "Bir büyüklüğü kendisiyle karşılaştırınca oranı 1 çıkar. cos 0° = 1 olduğundan formül de aynı sonucu verir."
      },
      {
        "title": "Yönler birlikte büyür",
        "predict": "45°’de uzunluk çarpanı 1 ile 2 arasında. Alan çarpanı 2’den küçük mü?",
        "do": "Enlemi 45° yap. Uzunluk çarpanını kendisiyle çarp. Sonucu tablodaki alan satırıyla karşılaştır.",
        "observe": "Doğrusal çarpan yaklaşık 1,4142. Alan çarpanı tam 2. Mührün iki çapı da aynı oranda uzadı.",
        "explain": "cos 45° = √2/2. Bu sayının tersi √2 ve karesi 2. Yuvarlanmış 1,4142’yi iki kez çarpmak son basamakta küçük bir fark yaratabilir."
      },
      {
        "title": "Yüksek enlem",
        "predict": "60°’den 75°’ye gidince alan çarpanı 10’u aşar mı?",
        "do": "Önce 60°, sonra 75° seç. Uzunlukla alanın hangi hızla arttığını kaydet.",
        "observe": "60°’de çarpanlar 2 ve 4. 75°’de yaklaşık 3,8637 ile 14,9282. Uzunluk henüz dört katına bile ulaşmadı.",
        "explain": "Kuzeye çıktıkça kosinüs küçülüyor. Tersi büyüyor ve alan hesabında bu büyüme iki kez etkili oluyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Alan iki kat, çap kaç kat?",
      "body": "45° enleminde alanı ikiye katlamak için çapın yalnızca yaklaşık %41,4 artması yeter. Bir kenarı √2 olan karenin alanıyla aynı ilişkiyi görüyorsun."
    },
    {
      "title": "Güneydeki ikiz",
      "body": "Aynı deneyi 60° güneyde düşün. Kosinüs açının işaretiyle değişmediği için birim uzunluk yine iki kat, küçük alan dört kat görünür."
    },
    {
      "title": "Bir haritaya sığmayan kutup",
      "body": "Kutuplara yaklaşırken cos φ sıfıra yaklaşır. Mercator haritasında yerel ölçek sınırsız büyür. Bu yüzden tam kutbu sonlu bir yükseklikte çizemezsin."
    }
  ],
  "worked": {
    "title": "Haritadaki çemberden parka dön",
    "prompt": "Ekvatordaki ölçekle ölçtüğünde 60° kuzeydeki küçük bir parkın haritadaki çapı 200 m’ye denk geliyor. Gerçek çapını ve yaklaşık alanını bul.",
    "steps": [
      "60°’de cos φ = 1/2 olduğundan uzunluk çarpanı 2.",
      "Gerçek çap 200/2 = 100 m. Yarıçap 50 m olmalı.",
      "Gerçek alan π × 50² = 2.500π m². Haritada okuduğun çaptan doğrudan hesaplasaydın 10.000π m² bulurdun."
    ],
    "result": "Parkın alanı yaklaşık 7.854 m². Haritadan ekvator ölçeğiyle hesapladığın alanı dörde bölerek de bu sonuca varırsın."
  },
  "misconceptions": [
    {
      "myth": "Dairenin biçimi korunduysa alanı da korunur.",
      "truth": "Aynı oranda uzayan iki çap daireyi yine daire olarak gösterir. Çapların büyümesi alanı da değiştirir."
    },
    {
      "myth": "Bir ülkedeki her noktayı aynı katsayıyla düzeltebilirim.",
      "truth": "Çarpan enleme bağlı. Kuzey ve güney sınırlarında farklı katsayılar gerekebilir."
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
      "Kürede eşit enlem aralıkları, meridyenler boyunca eşit yay uzunluklarıdır. Mercator haritasında enlem arttıkça aynı açı aralığını göstermek için daha çok kâğıt gerekir. φ radyan cinsinden alınırsa harita yüksekliğinin enleme göre türevi R/cos φ olur. Bu nedenle her küçük adımın kendi doğrusal çarpanı vardır. Harita boyunca biriken yükseklik bu türevin integralinden elde edilir."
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
      "explanation": "Sıfır derece enlemde kosinüs birdir. Doğrusal ölçek ve karesi yine birdir."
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
      "explanation": "Kosinüs enlemin işareti değiştiğinde aynı kalır. Alan katsayısı iki yarımkürede simetriktir."
    }
  ],
  "next": [
    {
      "href": "baski-boyutunda-cizgi-olcek.html",
      "title": "Baskı Boyutu Değişince Çizgi Ölçek",
      "why": "Kâğıdı büyütmekle harita üzerinde başka bir enleme geçmek arasındaki farkı incele."
    },
    {
      "href": "raster-hucrelerinde-kiyi-siniri.html",
      "title": "Raster Hücrelerinde Kıyı Sınırı",
      "why": "Bir karenin hangi bölümünün gerçekten su olduğunu ölç. Alanı etkileyen ikinci bir karar bulacaksın."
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
  "revision": "Aralık 2026",
  "moments": {
    "60° kuzey": {
      "at": 500,
      "question": "Mühür 30° kuzeyde. Çap ve alan çarpanlarından hangisi 1,3’ü geçti?",
      "description": "Çap yaklaşık 1,15 kat, alan yaklaşık 1,33 kat. Yalnız alan çarpanı 1,3’ü geçti."
    },
    "45° kuzey": {
      "at": 500,
      "question": "Mühür 22,5° kuzeyde. Başlangıç dairesinin dışındaki ince halka ne kadarlık alan artışı gösteriyor?",
      "description": "Çap yaklaşık 1,08 kat, alan yaklaşık 1,17 kat. Halka başlangıç alanının yaklaşık %17’si kadar."
    }
  }
};
