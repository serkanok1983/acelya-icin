window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["arazi-profilinde-dusey-abarti"] = {
  "slug": "arazi-profilinde-dusey-abarti",
  "title": "Arazi Profilinde Düşey Abartı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir dağ kâğıtta neden olduğundan daha dik görünür? Arazideki eğimi %20 yap. Düşey büyütmeyi 1’den 5’e getir ve sarı çizgiyi izle.",
  "hook": "Bir dağ kâğıtta neden olduğundan daha dik görünür? Uzun bir vadinin engebelerini göstermek için yüksekliği daha büyük ölçekte çizdin. Şimdi arkadaşın profilden bir açı ölçtü. Bu açıya bakarak yokuşun gerçek dikliğini söylemeden önce hangi iki cetveli karşılaştırmalı?",
  "predict": "Arazide ilk yamaç %10 eğimli. Seçtiğin büyütmeyle çizimde hangi yüzdeyi okuyacaksın? Açının da aynı oranda artmasını bekler misin?",
  "transfer": {
    "prompt": "Hem düşey hem yatay uzunlukları dört kat çizersen görünen eğim değişir mi?",
    "answer": "Hayır. İki uzunluk aynı katsayıyla büyüdüğünde oran korunur. Kâğıtta daha büyük bir üçgen görsem de eğim ve açı değişmez."
  },
  "bigIdea": "Yalnız düşey mesafeleri büyütmek yüzde eğimi de aynı katsayıyla büyütür. Açıyı doğrudan bu katsayıya bölme. Önce görünen eğimden arazideki eğime dön.",
  "story": [
    "Bir yürüyüşün her yüz metresinde yüksekliği kaydettin. Kâğıtta her yüz yatay metreye on santimetre ayırdın. Aynı ölçeği yükseklikte de kullanırsan on metrelik bir tırmanışı bir santimetreyle gösterebilirsin. Peki yalnızca bir metrelik tümsekleri anlatmak isteseydin?",
    "Küçük yükseltileri daha rahat seçmek için düşeydeki bir santimetreyi dört santimetreye çıkar. Tepeler başlarını kaldırır, çukurlar derinleşir. Yatay cetvelin yerinde durur. Çizimin anlattığı yürüyüş değişmez ama artık açıölçeri kâğıda dayadığında arazidekinden farklı bir açı okursun."
  ],
  "core": [
    {
      "heading": "Bir metreyi iki kez çiz",
      "body": "Önce iki eksenin birimlerini eşitle. Yataydaki bir metre kâğıtta 1 mm, düşeydeki bir metre 4 mm ise düşey abartı 4’tür. Eksenlerin üzerindeki işaretler eşit aralıkta görünse bile birinin kilometre, ötekinin metre göstermesi mümkündür.",
      "formula": "Düşey abartı = düşeyde 1 metrenin çizim boyu / yatayda 1 metrenin çizim boyu"
    },
    {
      "heading": "Üçgenin hangi kenarı değişiyor?",
      "body": "Yatay 100 metrelik gidişin karşılığı sabit kalsın. Gerçekte 10 m yükselen çizgiye dört kat düşey abartı uygula. Yeni üçgenin yüksekliği, yatay cetvelin birimiyle 40 metreye karşılık gelir. Görünen eğim 40/100, yani %40 olur. Evin gerçek yüksekliği hâlâ başlangıcın 10 m üzerindedir.",
      "formula": "tan(görünen açı) = düşey abartı × tan(gerçek açı)"
    },
    {
      "heading": "Çizimden geriye git",
      "body": "Çizim üzerinde okuduğun açının tanjantını bul. Bu oranı düşey büyütme çarpanına böl. Aradığın yüzde eğimse sonucu 100 ile çarp, gerçek açıysa arktanjantını al. Örneğin dört kat abartıda 21,80° görünen yamaç aslında yaklaşık 5,71°’dir."
    },
    {
      "heading": "Bir eğim, iki açı",
      "body": "Her yüz yatay metre için on metre yükseliyorsan gerçek eğim %10’dur. Düşeyi iki kat çizersen %20 okursun. Açıları bulmak için her oranı ayrı ayrı ters tanjantla dereceye çevir. Biri yaklaşık 5,71°, diğeri 11,31° çıkar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki kitabın ölçeklerini karşılaştır</strong>",
        "İki çizimde de yatayda 1 cm, arazide 20 m gösteriyor. İlkinde düşeyde 1 cm’ye 20 m, ikincisinde 5 m düşüyor. 100 metrede 10 metre çıkan yolun açıları ne olur?",
        "İki profilde de yatay uzunluk 100/20 = 5 cm.",
        "İlk profilde yükselme 10/20 = 0,5 cm. Çizgi yatayla arctan(0,5/5) ≈ 5,71° yapar.",
        "İkinci profilde yükselme 10/5 = 2 cm. Açı arctan(2/5) ≈ 21,80° olur.",
        "İki düşey çizim boyunu karşılaştır. 2/0,5 = 4.",
        "İkinci kitap düşeyde dört kat abartı kullanmış. İki profil de aynı arazi ölçülerinden elde edilebilir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#gercek-yamac\">İki cetveli birlikte oku</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki cetveli birlikte oku",
        "id": "deney-gercek-yamac",
        "predict": "Çizimde 45° görünen bir yamaç arazide yalnızca %20 eğimli olabilir mi?",
        "do": "Arazideki eğimi %20 yap. Düşey büyütmeyi 1’den 5’e getir ve sarı çizgiyi izle.",
        "observe": "Sarı çizgi 45°’ye ulaşırken gerçek eğimi gösteren yeşil çizgi sabit kalır.",
        "explain": "İki çizimin yatay birimi ortak. Düşeyi büyütmek küçük engebeleri okumayı kolaylaştırır. Açı ölçerken büyütme bilgisini de kullanmalısın."
      },
      {
        "title": "Ölçekler eşit",
        "predict": "Çarpan 1 olduğunda iki çizgiyle iki yüzde nasıl görünmeli?",
        "do": "Düşey abartıyı 1’e getir. Gerçek ve görünen eğimleri oku. Bu açıyı sonraki denemeler için kaydet.",
        "observe": "İki çizgi üst üste. Her iki eğim de %10 ve açı yaklaşık 5,7106°.",
        "explain": "Aynı uzunluk her iki eksende aynı boyda çizildiği için üçgenin dik kenarları arasındaki oran korunuyor.",
        "id": "deney-olcekler-esit"
      },
      {
        "title": "Kabartıyı büyüt",
        "predict": "Yüksekliği dört katına çıkarınca ilk açı da dört katına çıkar mı?",
        "do": "1 kat ayarındaki açıyı dörtle çarp. Sürgüyü 4’e götürüp hesapladığın değerle göstergedeki açıyı karşılaştır.",
        "observe": "Açıları doğrudan çarptığında yaklaşık 22,84° bekliyordun. Görünen eğim %40, görünen açı yaklaşık 21,80° oldu.",
        "explain": "Dört katına çıkan 0,1’lik orandır. 0,4’ün arktanjantı, 0,1’in arktanjantının dört katından yaklaşık 1,04° küçük.",
        "id": "deney-kabartiyi-buyut"
      },
      {
        "title": "Görünen 45 derece",
        "predict": "İlk yamaç 45° göründüğünde evin yüksekliği hakkında hangi sonucu çıkarabilirsin?",
        "do": "Çarpanı 10 yap. Görünen eğimi ve gerçek eğimi oku. Ardından çizimdeki yükselme oranını 10’a böl.",
        "observe": "Çizimde iki dik kenar eşitlendi. Eğim %100 ve açı 45°. Gerçek oran 1/10 = 0,1 kaldı.",
        "explain": "Arazide 100 yatay metrede hâlâ 10 metre tırmanıyorsun. Üçgenin iki kenarı yalnız kâğıtta aynı boyda.",
        "id": "deney-gorunen-45-derece"
      }
    ]
  },
  "wow": [
    {
      "title": "Küçük tümsekler niçin görünür olur?",
      "body": "Bir metrelik yükselti çizimde bir milimetre yer tutuyorsa 5 kat abartıda beş milimetreye çıkar. Kâğıttaki bu ek boşluk, az önce fark edemediğin bir inişi görünür kılabilir."
    },
    {
      "title": "Yatay çizgiye ne olur?",
      "body": "Yükseklik farkı sıfır olan bir yol seç. Düşey çarpanı istediğin kadar artır. Sıfırla çarpım yine sıfır olduğu için yatay yol kâğıtta da yatay kalır."
    },
    {
      "title": "En yüksek nokta yer değiştirir mi?",
      "body": "Her yüksekliği aynı pozitif sayıyla çarptığında sıralama korunur. Eksen değişse de tepenin soldan sağa hangi konumda olduğu ve komşu noktalardan daha yüksek olduğu bilgisi kalır."
    }
  ],
  "worked": {
    "title": "Kâğıttaki dik üçgen",
    "prompt": "Düşey boyları beş katına çıkardığın çizimde açı 45° ise gerçek eğim nedir?",
    "steps": [
      "45° için düşey kenar yatay kenara eşit görünür.",
      "Çizimden okuduğun eğim %100’dür.",
      "Yüzdeyi büyütme katsayısına böl. 100/5 = 20."
    ],
    "result": "Arazide eğim %20, açı yaklaşık 11,31°’dir. 45°’yi beşe bölüp 9° bulmak yanlış olurdu."
  },
  "misconceptions": [
    {
      "myth": "Görünen açıyı düşey çarpana bölmek yeterlidir.",
      "truth": "45°’yi 10’a bölmek 4,5° verir. Oysa önce tanjantı 10’a bölersen arctan(0,1) ≈ 5,71° bulursun."
    },
    {
      "myth": "İki profilin aynı sayıda yatay ve düşey çizgisi varsa ölçekleri eşittir.",
      "truth": "Aralıkların kâğıttaki boyuna ve arazide gösterdikleri mesafelere birlikte bak. Birimleri çevirmeden çizgileri saymak yanıltabilir."
    }
  ],
  "glossary": [
    {
      "term": "Düşey abartı",
      "definition": "Çizimde düşey uzunluk ölçeğinin yatay uzunluk ölçeğine oranı."
    },
    {
      "term": "Görünen eğim",
      "definition": "Kesitte çizilmiş yükselmenin aynı çizimdeki yatay gidişe oranı."
    },
    {
      "term": "Gerçek eğim",
      "definition": "Arazide ölçülen yükselmenin gerçekteki yatay gidişe oranı."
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
      "Yüksekliği yatay konumun bir fonksiyonu olarak düşün. Profilin düşey eksenini k katına çıkardığında her noktadaki türev de k ile çarpılır. Böylece bir tepenin yatay teğetinin olduğu yerde türev yine sıfır kalır. Gerçek eğimin işareti korunurken, sıfırdan farklı eğimlerin büyüklüğü değişir."
    ],
    "topics": [
      "Düşey abartı",
      "Görünen eğim",
      "Gerçek eğim"
    ]
  },
  "quiz": [
    {
      "question": "Düşey abartı üç kat ve kâğıttaki eğim %30 ise arazide eğim nedir?",
      "options": [
        "%90",
        "%27",
        "%10"
      ],
      "answer": 2,
      "explanation": "Gerçek eğimi bulmak için çizimdeki yüzdeyi düşey büyütmeye bölersin."
    },
    {
      "question": "Abartı çarpanı 1 olduğunda çizim hakkında ne söyleyebilirsin?",
      "options": [
        "Düşey ve yatay birim uzunlukları aynı ölçekte çizilmiştir",
        "Arazinin kot farkı sıfırdır",
        "Bütün kesitler yatay görünür"
      ],
      "answer": 0,
      "explanation": "Bir katsayısı bir birim yüksekliği ve bir birim yatay uzaklığı aynı çizim uzunluğuna dönüştürür."
    },
    {
      "question": "Çizimdeki açıdan gerçek açıyı geri bulmak için hangi sıra uygundur?",
      "options": [
        "Açıya çarpanı ekle",
        "Tanjantı al, çarpana böl, arktanjantı al",
        "Açıyı doğrudan çarpana böl"
      ],
      "answer": 1,
      "explanation": "Ölçek çarpanı açıya değil yükselme/gidiş oranına uygulanır."
    }
  ],
  "next": [
    {
      "href": "yuzde-egim-ve-egim-acisi.html",
      "title": "Yüzde Eğim ile Eğim Açısı",
      "why": "Aynı yatay 100 metrede çizim ölçeğini sabit bırakıp doğu ucunu gerçekten 10 metre yükselt."
    },
    {
      "href": "baski-boyutunda-cizgi-olcek.html",
      "title": "Baskı Boyutu Değişince Çizgi Ölçek",
      "why": "Kâğıdı iki yönde birden büyüttüğünde hangi oranların korunduğunu araştır."
    }
  ],
  "sources": [
    {
      "url": "https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide",
      "title": "USGS · US Topo Map Symbol Guide",
      "note": "Haritadaki eş yükselti aralıklarının ve yamaç dikliğinin nasıl okunduğunu açıklar."
    },
    {
      "url": "https://pubs.usgs.gov/gip/usgsmaps/usgsmaps.html",
      "title": "USGS · USGS Maps",
      "note": "Harita ölçeği, düşey ayrıntı ve topografik gösterimi örneklerle karşılaştırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "4 kat": {
      "at": 500,
      "question": "Sarı çubuk ilk boyunun 2,5 katına ulaştı. Eğim %25 olduysa gerçek yamaç kaç derece?",
      "description": "Görünen açı yaklaşık 14,04°. %25’i 2,5’e bölünce arazideki %10 eğime, yani yaklaşık 5,71°’ye dönersin."
    },
    "2 kat": {
      "at": 500,
      "question": "Çizimdeki eğim %15 olduğunda sarı çubuk beyaz çubuğu ne kadar geçti?",
      "description": "Sarı çubuğun boyu beyazın 1,5 katı oldu. Arada yarım çubuk var. Arazideki yükselme aynı."
    }
  },
  "reading": {
    "question": "Bir dağ kâğıtta neden olduğundan daha dik görünür?",
    "intro": "Uzun bir vadinin engebelerini göstermek için yüksekliği daha büyük ölçekte çizdin. Şimdi arkadaşın profilden bir açı ölçtü. Bu açıya bakarak yokuşun gerçek dikliğini söylemeden önce hangi iki cetveli karşılaştırmalı?",
    "lens": "İlk yamacın başıyla sonunu birleştir. Sarı cetvel uzarken yatay uzaklığa ve değişmeden kalan beyaz cetvele bak.",
    "practice": "Görünen eğimden araziye dön",
    "takeaway": "Yalnız düşey mesafeleri büyütmek yüzde eğimi de aynı katsayıyla büyütür. Açıyı doğrudan bu katsayıya bölme. Önce görünen eğimden arazideki eğime dön."
  }
};
