window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuzde-egim-ve-egim-acisi"] = {
  "predict": "Rampanın ucu yatayda 100 metre ötede. Seçtiğin yüksekliğe ulaştığında ibre kaç dereceyi gösterecek? Yolun boyu 100 metreyi aşacak mı?",
  "transfer": {
    "prompt": "Yatayda 80 metre gidip 20 metre yükseldiğinde eğim %25 ise açı da 25° mi olur?",
    "answer": "Hayır. tan α = 20/80 = 0,25 için ters tanjant alırım. Yaklaşık 14,04° bulurum. Yüzde ve derece farklı büyüklükleri ifade eder."
  },
  "slug": "yuzde-egim-ve-egim-acisi",
  "title": "Yüzde Eğim ile Eğim Açısı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Tabelada yüzde yüz yazıyorsa yol dikey mi? Açıyı 45° yap. Yolu 100 metreden 50 metreye kısalt. Sonra açıyı 30°’ye getir.",
  "hook": "Tabelada yüzde yüz yazıyorsa yol dikey mi? Eğik yol boyunca yüz metre yürüdün. Arkadaşın aşağıdaki düzlüğe aynı yolu kuşbakışı çizdi. Çizdiği uzunluk da yüz metre mi? Eğim hesabında hangi uzunluğu kullanacağın bu ayrıma bağlı.",
  "bigIdea": "Yüzde eğim, yükselmenin yatay uzunluğa oranının yüz katıdır. Yatayla yapılan açının tanjantı aynı oranı verir. Bu yüzden %100 eğim 45° demektir.",
  "story": [
    "Bisikletin tekerine taktığın sayaç rampanın yüzeyi boyunca döner. Haritadaysa aynı iki nokta arasına bir cetvel koyduğunda yatay uzaklığı okursun. Eğimli bir yolda bu iki ölçümün farklı çıkması doğaldır. Hangisini kullanacağını bulmak için yolun yandan görünüşünü çiz.",
    "Rampanın üst ucundan yere bir çekül sarkıt. İpin boyu yükselmeyi, ayağıyla başlangıç arasındaki düz çizgi yatay gidişi gösterir. Tekerleğin izlediği yol üçgenin en uzun kenarıdır. Şimdi çekülü uzatırken ayağını yerinde tut. Çekülün boyunu iki katına çıkarmak, aynı miktarda bir dönüş daha yapmak anlamına gelir mi?"
  ],
  "core": [
    {
      "heading": "Tabeladaki sayıyı kur",
      "body": "Bir ucu 150 m, öteki 200 m yükseklikte olan rampada kazanılan yükseklik 50 m’dir. Yatayda 100 m ilerlediysen her iki yatay metre başına ortalama bir metre yükseldin. Bu oranı 100 yatay metreye taşıyınca tabelaya %50 yazarsın.",
      "formula": "Yüzde eğim = 100 × (bitiş kotu − başlangıç kotu) / yatay uzaklık",
      "formulaNote": "Kot, bir noktanın seçilen başlangıç düzeyine göre yüksekliğidir. İki kotu aynı düzeye göre ölç."
    },
    {
      "heading": "İbreyi üçgenle denetle",
      "body": "Üçgenin tabanındaki açının tanjantı, karşı dik kenarın komşu dik kenara oranıdır. %50 için bu oran 0,5. Hesap makinesinde derece birimini seçip ters tanjantını al. Yaklaşık 26,57° bulursun. İki kenar eşitlenince oran 1 olur. İkizkenar dik üçgende iki dar açı 90°’yi eşit paylaştığından ibre 45°’ye gelir.",
      "formula": "θ = arctan(yükselme / yatay uzaklık)"
    },
    {
      "heading": "İki uç arasında ne saklı?",
      "body": "İlk 50 yatay metrede 15 m yükselip ikinci 50 metrede 5 m inen bir yol düşün. Toplam kot farkı yalnızca 10 m. İki uçtan bulduğun %10, ilk parçadaki %30’luk çıkışı ve arkasından gelen inişi gizler. En dik bölümle ilgileniyorsan araya başka ölçüm noktaları koy."
    },
    {
      "heading": "Üçgeni iki katına büyüt",
      "body": "Bir dik üçgenin iki dik kenarını da iki katına çıkardığında eğik kenar da iki katına çıkar. Köşedeki açı ve dik kenarların oranı ise aynı kalır. Yalnızca yürüdüğün mesafeyi bilerek yokuşun eğimini bulamazsın.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Tekerlekteki sayaç ile haritadaki cetvel</strong>",
        "Başlangıç ve bitiş kotları 80 m ve 110 m. Haritada yatay uzaklık 40 m. Düz bir rampada tekerin kaç metre yol alır? Tabelada hangi yüzdeyi, açıölçerde kaç dereceyi görürsün?",
        "Kotları çıkar. Yükselme 110 − 80 = 30 m.",
        "Pisagor bağıntısıyla eğik yolu bul. √(40² + 30²) = 50 m.",
        "Tabelayı yazarken yükselmeyi 40’a böl. 100 × 30/40 = 75.",
        "Açıyı arctan(0,75) ≈ 36,87° olarak hesapla.",
        "Sayaç 50 m, tabela %75, açıölçer yaklaşık 36,87° gösterir. Üçü de aynı üçgeni tarif ediyor."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#aci-izdusu\">Yolun yatay izdüşümünü bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yolun yatay izdüşümünü bul",
        "id": "deney-aci-izdusu",
        "predict": "Yüz metrelik yolda elli metre yükselmek eğimin yüzde elli olduğunu gösterir mi?",
        "do": "Açıyı 45° yap. Yolu 100 metreden 50 metreye kısalt. Sonra açıyı 30°’ye getir.",
        "observe": "Yol kısaldığında yatay ve düşey uzaklıklar birlikte yarıya iner. Yalnız açıyı değiştirince eğim değişir.",
        "explain": "Yeşil yol, sarı yatay izdüşüm ve mavi yükselme aynı ölçekte çizildi. Bu modelde yol tek bir doğru parçasıdır."
      },
      {
        "title": "İniş yönü",
        "predict": "Doğu ucu batıdan 50 m aşağıda. İbre hangi yöne döner? Eğim açısının işareti ne olur?",
        "do": "Kot farkını −50 m yap. Tabloda doğu ucunun kotunu bul. Batıdan doğuya bakarken çizginin yataya göre konumunu tarif et.",
        "observe": "Doğu ucu 100 m kotuna indi. Doğuya ilerledikçe 50 m kaybediyorsun. Göstergede yaklaşık −26,5651° okuyorsun.",
        "explain": "Kot farkı 100 − 150 = −50 m. Yatay uzaklık pozitif kaldığı için oran −0,5 olur. Eksi işareti yürüyüş yönündeki inişi anlatır.",
        "id": "deney-inis-yonu"
      },
      {
        "title": "Yataydan çıkışa",
        "predict": "İnişi bir çıkışa çevirirsen hangi kotta açı sıfır olur? 10 m yükselmede 10°’ye ulaşır mısın?",
        "do": "Sürgüde önce 0 m, sonra 10 m seç. İki ucun kotlarını ve açı değişimini not et.",
        "observe": "İki uç 150 m kotundayken çizgi yatay. Doğu ucu 160 m’ye geldiğinde açı yaklaşık 5,7106° oldu.",
        "explain": "İlkinde yükselme yok. İkincisinde her 10 yatay metreye 1 metre çıkış düşüyor. Tanjantı 0,1 olan açı yaklaşık 5,71°.",
        "id": "deney-yataydan-cikisa"
      },
      {
        "title": "Yüzde yüz eğim",
        "predict": "Yükselmeyi 50 metreden 100 metreye çıkarırsan açının 53°’yi aşmasını bekler misin?",
        "do": "50 m ayarındaki açıyı ikiyle çarp. Ardından 100 m seç ve okuduğun açıyla karşılaştır.",
        "observe": "İlk açının iki katı yaklaşık 53,13°. Son durumda iki dik kenar eşit ve ibre tam 45°’de.",
        "explain": "İkiye katlanan büyüklük tanjant. Açıdaki artış 45° − 26,57° ≈ 18,43° ile sınırlı kaldı.",
        "id": "deney-yuzde-yuz-egim"
      }
    ]
  },
  "wow": [
    {
      "title": "Yüzde yüzden daha dik",
      "body": "Yatayda 2 m ilerleyip 3 m yükselen bir doğru parçasının eğimi %150, açısı yaklaşık 56,31° olur. Yüzdede 100 bir üst sınır oluşturmuyor."
    },
    {
      "title": "Aynı rampaya geriden bak",
      "body": "Yukarı çıkarken %50 bulduğun rampadan geri döndüğünde eğim −%50 olur. Yüzeyin uzunluğu ve yatayla yaptığı dar açının büyüklüğü iki yürüyüşte de aynı kalır."
    },
    {
      "title": "Çıkışsız görünen bir yol",
      "body": "Bir tepeyi aşıp ilk kotuna dön. Başlangıçla bitiş arasında yatay bir mesafe bırak. Uçlardan hesapladığın ortalama eğim sıfır olsa bile tırmandığın yüksekliği hatırlarsın."
    }
  ],
  "worked": {
    "title": "Yüz metre yürüdükten sonra",
    "prompt": "30°’lik düz bir rampada yüz metre yürüyünce eğim yüzde kaç olur?",
    "steps": [
      "Yükselme 100 × sin 30° = 50 metredir.",
      "Yatay mesafe 100 × cos 30° ≈ 86,60 metredir.",
      "50’yi yatay mesafeye bölüp yüzle çarp."
    ],
    "result": "Eğim yaklaşık %57,74 olur. 50/100 hesabı eğik yolu kullanır ve açının sinüsünü verir."
  },
  "misconceptions": [
    {
      "myth": "%50 eğim 50° yükselir.",
      "truth": "Tanjantı 0,5 olan açı yaklaşık 26,57°’dir. 50°’lik bir rampanın yüzde eğimi yaklaşık %119 olur."
    },
    {
      "myth": "Tekerle ölçtüğüm yolu eğim hesabında doğrudan kullanabilirim.",
      "truth": "Bu uzunluk hipotenüstür. Yükselmeyi buna bölersen sinüsü bulursun. Tanjant için yatay uzaklığı kullan."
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
      "Yol boyunca kotu yatay konumun bir fonksiyonu olarak yaz. İki nokta arasında kullandığın yükselme oranı bir kesenin eğimidir. Ölçüm noktalarını yaklaştırdıkça bu oran bir sınıra gidiyorsa o noktadaki türevi ölçüyorsun. Arazide çok kısa mesafelerin bir bedeli var. Aynı kot ölçüm hatasını daha küçük bir yatay uzaklığa bölersen hesaplanan eğimdeki hata büyür."
    ],
    "topics": [
      "Yüzde eğim",
      "Eğim açısı",
      "Kot farkı"
    ]
  },
  "quiz": [
    {
      "question": "Açı sabitken rampanın bütün boyları iki katına çıkarsa yüzde eğim ne olur?",
      "options": [
        "Aynı kalır",
        "İki katına çıkar",
        "Yarıya iner"
      ],
      "answer": 0,
      "explanation": "Yükselme ve yatay uzunluk aynı oranda büyüdüğü için bölüm aynı kalır."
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
      "href": "arazi-profilinde-dusey-abarti.html",
      "title": "Arazi Profilinde Düşey Abartı",
      "why": "Atölyedeki %10’luk rampayı düşeyde büyüt. Çizimin açısını gerçek açıyla karşılaştır."
    },
    {
      "href": "turev.html",
      "title": "Türev",
      "why": "İki ölçüm noktasını yaklaştırarak yolun tek bir yerdeki eğimini araştır."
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
  "revision": "Aralık 2026",
  "moments": {
    "100 metre": {
      "at": 500,
      "question": "Yükselme 50 metreye geldi. İbre 45°’nin tam yarısında mı?",
      "description": "Yatay uzunluğun yarısı kadar yükseldin. İbre yaklaşık 26,57°’de, yani 22,5°’yi çoktan geçti."
    },
    "50 metre": {
      "at": 500,
      "question": "Sağ uç 25 metre yukarıda. Rampanın boyu ile yatay taban arasında kaç metre fark var?",
      "description": "Rampa yaklaşık 103,08 metre. Taban 100 metre kaldığı için fark 3,08 metreye ulaştı."
    }
  },
  "reading": {
    "question": "Tabelada yüzde yüz yazıyorsa yol dikey mi?",
    "intro": "Eğik yol boyunca yüz metre yürüdün. Arkadaşın aşağıdaki düzlüğe aynı yolu kuşbakışı çizdi. Çizdiği uzunluk da yüz metre mi? Eğim hesabında hangi uzunluğu kullanacağın bu ayrıma bağlı.",
    "lens": "İbreyi ve yatay tabanı birlikte izle. Uç yükselirken yolun eğik uzunluğuyla taban arasındaki farkı ölç.",
    "practice": "Yolun yatay payını bul",
    "takeaway": "Yüzde eğim, yükselmenin yatay uzunluğa oranının yüz katıdır. Yatayla yapılan açının tanjantı aynı oranı verir. Bu yüzden %100 eğim 45° demektir."
  }
};
