window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kirpilmis-ortalama"] = {
  "predict": "Son taş seçtiğin konuma geldiğinde on taşın merkezi nerede olacak? İki ucu kaldırınca dayanak hangi yönde ve kaç birim kayacak?",
  "transfer": {
    "prompt": "Yirmi ölçümün her iki ucundan %10 kırptın. Son toplamı hangi sayıya bölersin?",
    "answer": "Yirmi ölçümün onda biri iki eder. Soldan iki, sağdan iki kayıt çıkarınca geriye on altı kalır. Toplamı 16’ya bölerim."
  },
  "slug": "kirpilmis-ortalama",
  "title": "Kırpılmış Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "En uzun beklemeyi hesaptan çıkarınca hangi kısa beklemeyi de çıkarırsın? Her uçtan iki süre çıkar. En uzun beklemeyi 40’tan 70’e yükselt.",
  "hook": "En uzun beklemeyi hesaptan çıkarınca hangi kısa beklemeyi de çıkarırsın? Bir kafede on siparişten biri çok gecikmiş. Yalnız o siparişi çıkarmakla iki ucu eşit kırpmak aynı şey mi? Sıralı süreleri tek tek işaretleyerek karar verebilirsin.",
  "bigIdea": "İki uçtan eşit sayıda değeri ayırıp kalanları kendi sayısına bölersin. Hesapta kaç kaydın kaldığını ve her uçtan ne kadar kırptığını birlikte bildir.",
  "story": [
    "Kasadaki işlem sürelerini bir cetvelde canlandır. Bir dakikaya bir birim ayır. 4’ten 12’ye kadar her tam sayının üzerine aynı kütlede bir taş koy. En sağdaki onuncu taşı da 13’e yerleştir. Cetveli ağırlıksız kabul edersen bu on taşı 8,5 noktasında dengeleyebilirsin. Uçlardan eşit uzaklıktaki taşları eşleştirerek nedenini gör.",
    "Son işlem uzadıkça sağdaki taşı biraz daha uzağa götür. Şimdi dayanağı yerinde bırakırsan sağ taraf aşağı iner. Dengeyi yeniden kurmanın bir yolu dayanağı sağa taşımak. Bir başka deney daha yapabilirsin. En sağdaki taşı ve onunla birlikte en soldaki 4’ü kaldır. Artık her bir çiftin ortası yine 8,5. Son taşı nereye götürdüğünü bilmeden denge noktasını buldun."
  ],
  "core": [
    {
      "heading": "Önce sırala, sonra kırp",
      "body": "On süreyi küçükten büyüğe diz. Her uçtan %10 kırpmak bu dizide birer kaydı ayırmak demek. İlk ve son müşterinin geliş sırası önemli değil. En kısa ve en uzun işlemi buluyorsun. Kalan sekiz süre 5, 6, 7, 8, 9, 10, 11 ve 12 dakika.",
      "formula": "Kırpılmış ortalama = (5 + 6 + 7 + 8 + 9 + 10 + 11 + 12) / 8 = 8,5 dk"
    },
    {
      "heading": "Denge noktası nasıl hareket eder?",
      "body": "İçteki sekiz taşın konumları toplamı 68. En soldaki 4’ü de katınca 72 elde edersin. Son taşın konumuna x dersen bütün taşların ortalaması (72 + x)/10 olur. Son taşı bir birim sağa götürünce on taşın merkezi yalnızca 0,1 birim kayar.",
      "formula": "İki ortalamanın farkı = (x − 13) / 10",
      "formulaNote": "x en sağdaki konumda kaldığı sürece içteki sekiz taşın seçimi değişmez."
    },
    {
      "heading": "Sorduğun soruya geri dön",
      "body": "İş yükünü hesaplarken uzun işlemde geçen her dakika vardiyanın parçasıdır. Bu yüzden tam toplamı kullan. Olağan bir işlemin kaç dakika sürdüğünü anlatırken %10 kırpılmış ortalama, ortanca ve en uzun süreyi birlikte aktarabilirsin. Böylece nadir de olsa yaşanan uzun beklemeler görünür kalır."
    },
    {
      "heading": "Değişmeyen sayı ne saklıyor?",
      "body": "En uzun süre zaten kırpılmış grubun dışındaysa onu daha da uzatmak kalan kayıtları değiştirmez. Bu özellik tipik süreyi izlerken işe yarar. Geciken siparişleri anlamak için onları ayrıca saymalısın.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir vardiyada kaybolan süre</strong>",
        "Son işlem 30 dakika sürdü. Müdür olağan süreyi onla çarpıp toplam çalışma süresine yazmış. Kayıttaki farkı bul.",
        "4’ten 12’ye kadar dokuz süre toplam 72 dakika. Otuz ekleyince 102 dakika eder.",
        "En kısa ve en uzun işlemi ayır. Kalan toplam 102 − 4 − 30 = 68 dakika.",
        "68’i sekize bölüp 8,5 bul. Müdürün kaydı 10 × 8,5 = 85 dakika.",
        "Günün gerçek toplamı 102 dakika. Kayıtta 17 dakika eksik var. Aynı farkı iki ortalamanın farkını onla çarparak da bulursun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kirpma-payi\">Kaç süreyi dışarıda bıraktın?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kaç süreyi dışarıda bıraktın?",
        "id": "deney-kirpma-payi",
        "predict": "Kırpma oranı her uçta %20 ise on süreden kaçını ortalamaya katarsın?",
        "do": "Her uçtan iki süre çıkar. En uzun beklemeyi 40’tan 70’e yükselt.",
        "observe": "Tam ortalama üç dakika artar. Hesaptaki altı süre ve ortalamaları aynı kalır.",
        "explain": "Koyu çubuklar asıl kayıtlarda duruyor. Yalnızca seçtiğin özetin dışında kalıyorlar."
      },
      {
        "id": "deney-kisa-son-islem",
        "title": "Dengenin kurulduğu an",
        "predict": "Son işlem 13 dakika olursa kırpma ortalamayı mutlaka küçültür mü?",
        "do": "Sürgüyü 13’e çek. 4 ile 13’ü, ardından 5 ile 12’yi eşleştir. İki çiftin ortalamalarını hesapla.",
        "observe": "Her iki çiftin ortalaması 8,5 dakika. On işlemin ortalaması da kırpılmış ortalama da 8,5. Gösterge 0 dakika.",
        "explain": "4 ve 13 simetrik bir çift. Merkezi aynı olan bir çifti çıkarmak kalanların ortalamasını değiştirmedi."
      },
      {
        "id": "deney-uclari-ayir",
        "title": "Bir taşın on taşa etkisi",
        "predict": "Son işlemi 20 dakikadan 30 dakikaya çıkarmak bütün günün ortalamasını kaç dakika artırır?",
        "do": "Önce 20, sonra 30’u seç. İki ayarda da ortalamaları ayrı ayrı not et.",
        "observe": "Günlük ortalama 9,2’den 10,2 dakikaya çıktı. Kırpılmış ortalama iki durumda da 8,5 dakika. Fark 0,7’den 1,7’ye yükseldi.",
        "explain": "On dakika fazladan çalışma on işlemin ortalamasına bir dakika olarak yansıdı. Aynı iki uç ayrıldığı için kırpılmış hesapta değişiklik yok."
      },
      {
        "id": "deney-gunluk-yuk-ile-olagan-hizmet",
        "title": "Bir vardiyanın eksik dakikaları",
        "predict": "Son işlem 80 dakika sürdüğünde kırpılmış ortalamayı onla çarpmak kaç dakikayı gözden kaçırır?",
        "do": "80’i seç. İki ortalamanın farkını oku ve işlem sayısıyla çarp. Toplam süreyle karşılaştır.",
        "observe": "Tam ortalama 15,2 dakika. İki ortalama arasındaki fark 6,7 dakika. Onla çarpınca 67 dakika bulursun.",
        "explain": "Vardiyada 72 + 80 = 152 dakika çalışıldı. 8,5 × 10 = 85 dakika yazmak, en uzun işlem için ayrılan sürenin önemli kısmını dışarıda bırakır."
      }
    ]
  },
  "wow": [
    {
      "title": "Dört çiftle dengele",
      "body": "5 ile 12’nin, 6 ile 11’in, 7 ile 10’un ve 8 ile 9’un toplamı 17. Bu yüzden sekiz taşı dengede tutan dayanağı yalnız bir çiftin orta noktasından bulabilirsin."
    },
    {
      "title": "Son taşı hiç görmeden",
      "body": "Son değer hakkında yalnızca 12’den büyük olduğunu biliyorsun. Bu bile kırpılmış ortalamayı hesaplamak için yeterli. Aynı bilgi, günün toplam süresine bir üst sınır koymana yetmez."
    },
    {
      "title": "En uzun iki işlem uzarsa",
      "body": "Bir işlem daha 12’den 60 dakikaya çıksın. Sonuncusu hâlâ 80 dakika. Bu kez kırpmadan sonra 60 içeride kalır. Kırpılmış ortalama 48/8 = 6 dakika artarak 14,5’e çıkar."
    }
  ],
  "worked": {
    "title": "On siparişten altısı",
    "prompt": "Süreler 1’den 9’a kadar tam dakikalar ve 40 dakika. İki uçtan da ikişer kayıt ayırınca kaç dakika bulursun?",
    "steps": [
      "En kısa 1 ve 2, en uzun 40 ve 9 çıkar.",
      "3, 4, 5, 6, 7, 8 toplam 33 dakika tutar.",
      "Altı kayıt kaldığı için 33’ü altıya böl."
    ],
    "result": "Kırpılmış ortalama 5,5 dakikadır. On kaydın tam ortalaması ise 8,5 dakikadır."
  },
  "misconceptions": [
    {
      "myth": "Her uçtan yüzde on kırpmak toplamda tek işlem çıkarmaktır.",
      "truth": "On kayıt için soldan bir, sağdan bir gözlem ayrılır. Geriye sekiz işlem kalır."
    },
    {
      "myth": "Son müşteri hep kırpılmış hesabın dışında kalır.",
      "truth": "Hesapta süreleri sıralarsın. Son gelenin süresi ortalarda bir değerse onu da hesaba katarsın."
    }
  ],
  "glossary": [
    {
      "term": "Kırpma oranı",
      "definition": "Her uçtan çıkarılacak gözlem sayısının toplam sayıya oranı."
    },
    {
      "term": "Kırpılmış ortalama",
      "definition": "Belirlenen uçlar çıkarıldıktan sonra kalanların ortalaması."
    },
    {
      "term": "İş yükü",
      "definition": "İşlemlere harcanan sürelerin toplamı."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Kırpma oranını değiştirerek bir özetin uç değerlere duyarlılığını karşılaştırabilirsin. On kaydı hiç kırpmadan, iki uçtan birer ve ikişer kayıt ayırarak hesapla. Sonuçları verirken her uçtan kaç kayıt ayırdığını ve ortalamayı kaç gözlemle hesapladığını belirt."
    ],
    "topics": [
      "Kırpma oranı",
      "Kırpılmış ortalama",
      "İş yükü"
    ]
  },
  "quiz": [
    {
      "question": "Her uçtan bir süre çıkarınca on sürenin hangi payı kalır?",
      "options": [
        "%80",
        "%90",
        "%70"
      ],
      "answer": 0,
      "explanation": "İki uçtan toplam iki süre çıkar. Kalan sekiz süre başlangıcın yüzde seksenidir."
    },
    {
      "question": "En uzun süre artınca hangi ortalama aynı kalır?",
      "options": [
        "Uçların ortalaması",
        "Kırpılmış ortalama",
        "Bütün günün ortalaması"
      ],
      "answer": 1,
      "explanation": "Değişen değer son sıradayken iki uç çıkarıldıktan sonra aynı sekiz süreyi topluyorsun."
    },
    {
      "question": "Toplam iş süresini hangi hesap korur?",
      "options": [
        "Sekiz sürenin ortalaması",
        "En kısa sürenin on katı",
        "On sürenin toplamı"
      ],
      "answer": 2,
      "explanation": "Gerçek çalışma süresini hesaplarken on işlemin her birine harcanan dakikaları saymalısın."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Kayıtları toplarken dışarıda kalan kişilerle, hesap sırasında ayırdığın uç kayıtları karşılaştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Bir dağılımın simetrisiyle iki uçtan eşit pay ayırmanın merkez üzerindeki etkisini ilişkilendir."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html",
      "title": "R · Arithmetic Mean",
      "note": "Her iki uçtan kırpma oranı ile aritmetik ortalamanın ilişkisini belgeler."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      "title": "NIST · Measures of Location",
      "note": "Bir veri kümesinin merkezini özetleyen farklı ölçüleri açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "24 birim": {
      "at": 500,
      "question": "24’e ulaşan taş denge noktasını 8,5’in ne kadar sağına taşıdı?",
      "description": "On taşın konumları toplamı 96. Dayanak 9,6’ya geldi. Başlangıca göre 1,1 birim sağda."
    },
    "16 birim": {
      "at": 500,
      "question": "Son taş üç birim ilerledi. Dayanak da üç birim ilerledi mi?",
      "description": "On eş taşın yalnız biri hareket etti. Merkez 0,3 birim ilerleyip 8,8’e geldi."
    }
  },
  "reading": {
    "question": "En uzun beklemeyi hesaptan çıkarınca hangi kısa beklemeyi de çıkarırsın?",
    "intro": "Bir kafede on siparişten biri çok gecikmiş. Yalnız o siparişi çıkarmakla iki ucu eşit kırpmak aynı şey mi? Sıralı süreleri tek tek işaretleyerek karar verebilirsin.",
    "lens": "Son taş uzaklaşırken tam ortalamanın dayanağını izle. İki uç çıkarıldığında hangi taşlar ağırlık yapıyor?",
    "practice": "İki ucu birlikte seç",
    "takeaway": "İki uçtan eşit sayıda değeri ayırıp kalanları kendi sayısına bölersin. Hesapta kaç kaydın kaldığını ve her uçtan ne kadar kırptığını birlikte bildir."
  }
};
