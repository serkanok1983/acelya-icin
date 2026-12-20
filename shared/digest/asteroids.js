window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["asteroids"] = {
  "slug": "asteroids",
  "title": "Asteroids: Uzayda Eylemsizlik Dersi",
  "field": "Oyun",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Sağa giden cisim nasıl bir anda solda görünebilir? Başlangıcı 80’de tut. İlerlemeyi 35’ten 135’e çıkarırken üstteki satırları say.",
  "moments": {
    "520 birim": {
      "at": 500,
      "question": "Noktanın 401’de olduğunu gördün. Sınıra kalan yolu bulurken neden yalnızca 325’i kullanamazsın?",
      "description": "Uzun cetvelde konum 401. Alt iz hâlâ sağ sınıra ulaşmadı."
    },
    "400 birim": {
      "at": 500,
      "question": "Üstteki 401 ile alttaki 1 aynı ana ait. Aradaki 400 birimi nasıl açıklarsın?",
      "description": "Üstte 401, altta sol kenarın bir birim içinde bir nokta var."
    }
  },
  "hook": "Sağa giden cisim nasıl bir anda solda görünebilir? Ekranın sağ ucundan çıkan nokta soldan devam ediyor. Bir karede 98, sonrakinde 3 konumunu okudun. Nokta geri mi döndü, yoksa beş birim ileri mi gitti?",
  "predict": "Sağa doğru 650 birim ilerleyen nokta, 76’dan başladığına göre son karede sol kenardan kaç birim uzakta görünür?",
  "transfer": {
    "prompt": "Sağa giden bir işaret 98’den 3’e gelirken 100 birimden az ilerlediyse kaç birim yol aldı?",
    "answer": "Kenara iki, yeni şeritte üç birim gider. Beşten sonraki olası uzaklık 105 olduğu için ek bilgi belirsizliği kaldırır."
  },
  "bigIdea": "Sarılan bir alanda görünen koordinat, açılmış konumun genişliğe bölümünden kalandır. Yönü ve tur sayısını bilmeden iki konumdan tek bir yol çıkaramayız.",
  "story": [
    "Sabah saat 11.58’de yola çıktığını ve 12 saatlik bir saatte 12.03’te vardığını düşün. Akrep yeni bir turu gösterdiğinde geçen dakikalar silinmez. Ekran da aynı fikri uzaya taşır. Karşı kenarları birbiriyle eşleştirdiğinde koordinat geri sarılır, geçen zaman ve alınan yol ise artmayı sürdürür.",
    "Bu ayrımı görmek için aynı hareketi iki ayrı kâğıda çiz. İlkinde sayfayı sağa doğru istediğin kadar uzatabilirsin. İkincisinde çizgi sağdan çıktığı yükseklikte soldan geri girsin. İlk kâğıttaki kesintisiz doğru, ikincisinde iki parçaya ayrılır. Bir parçanın sonundaki eğimi ötekinin başındaki eğimle karşılaştır.",
    "Ekranın kenarında kaybolup karşıda beliren bir nokta için iki ölçüm tutabilirsin. Biri ekrandaki anlık koordinatı, diğeri ise geçtiğin bütün kopyaları hesaba katan uzun cetveldeki konumu verir. Aralarındaki farkın ekran genişliğinin tam katı olması önemli bir denetimdir."
  ],
  "core": [
    {
      "heading": "Sıfırın iki adı",
      "body": "Yüz birimlik şeritte 100 noktası bir sonraki şeridin sıfırıdır. Bunları iki ayrı durak sanarsan bir adım fazladan sayarsın. Alt cetvelde konumu, üstteki satırlarda ise hangi turda olduğunu okuyabilirsin.",
      "more": "Bağıntıyı ayrıntılı incele",
      "further": [
        "<strong>İki sayacın başlangıcı</strong>",
        "Yol sayacı başlangıçta sıfırdır. Konum sayacı ise sol kenara göre 76 gösterir. Yatayda 650 birim ilerlersen uzun cetvelde 726’ya gelirsin. Alan genişliği 520 ise ilk 444 birim sağ sınıra kadar gider. Arta kalan 206 birim soldan başlayan yeni parçadır.",
        "76 + 650 = 726<br>726 = 1 × 520 + 206"
      ]
    },
    {
      "heading": "Sınırda hız neden değişmedi?",
      "body": "Duvardan seken bir noktada yatay hızın işareti değişir. Karşı kenarları birleşen bir alanda geçişin kendisi kuvvet yaratmaz. İz üzerinde eşit zaman aralıklarıyla bırakılan beyaz noktalar aynı doğrultuda ve aynı sıklıkta devam eder. İki konumu çıkarmadan önce ikinci noktayı doğru kopyaya yerleştir.",
      "formula": "(3 + 520) − 518 = 5"
    },
    {
      "heading": "Birden fazla geçişi saymak",
      "body": "Genişliği W olan ekranda 0 ile W aynı sınırı gösterir. Bu yüzden soldaki sınır dâhil, sağdaki hariç olacak biçimde 0 ≤ x &lt; W aralığını seç. Uzun cetvelde X noktasına karşılık gelen koordinat, X’ten kaç tam genişlik çıkardığında bu aralığa girdiğini bulunca belli olur.",
      "formula": "x = X − W ⌊X/W⌋",
      "formulaNote": "Sola da gidebilirsin. W = 400 ve X = −3 için aşağı yuvarlama −1 verir. Ekrandaki konum 397 olur."
    },
    {
      "heading": "Burun bir yön, hız bir ok",
      "body": "Gemi iki ayrı büyüklük taşır: burnunun açısı <em>a</em> ve hız vektörü (v<sub>x</sub>, v<sub>y</sub>). ← ve → yalnızca açıyı değiştirir: saniyede 360°, yani karede 12°; tam tur bir saniye sürer. ↑ ise açıya dokunmaz, hız vektörüne burun yönünde küçük bir ok ekler: her karede 1/6 piksel/kare. Dönerken hız vektörü olduğu gibi kalır; burnu sağa çevirsen de gemi yukarı kaymayı sürdürür. Yeni yön, eski okla yeni okun <strong>vektör toplamıdır</strong>; gemi ancak itişi uzun tutarsan yavaş yavaş burnunun yönüne 'ikna olur'. Kodda bir ayrıntı daha var: ekranda y aşağı doğru büyüdüğü için yukarı itiş y hızını azaltır; sin'in önündeki eksi işareti bundandır.",
      "formula": "v<sub>x</sub> ← v<sub>x</sub> + (5/30)·cos a,  v<sub>y</sub> ← v<sub>y</sub> − (5/30)·sin a",
      "formulaNote": "Hızlar piksel/kare cinsindendir; oyun saniyede 30 kare attığı için 1 px/kare = 30 px/s."
    },
    {
      "heading": "İdeal hareket ile sönümü ayır",
      "body": "Animasyonda eşit sürelerde eşit yol alıyorsun. Etkileşimli örnekteyse itiş kesilince hızın her adımda küçük bir kısmı kaybolur. Bu ek kuralı sınırdan geçişle karıştırmamak için kenarlardan uzakta da ardışık konumları ölç. Aralıklar orada da küçülüyorsa yavaşlamayı kenar açıklayamaz.",
      "formula": "dv/dt = −k·v  ⇒  v = v₀·e<sup>−kt</sup><br>Kodda v<sub>n</sub> = v₀·q<sup>n</sup>,  q = 1 − 0.7/30 ≈ 0.9767",
      "more": "Ek çözüm ve oyun alıştırması",
      "further": [
        "<strong>İki kayıttan hıza</strong>",
        "Genişliği 400 birim olan bir alanda bir nokta 0,2 saniyede 394’ten 9’a geçiyor. Sağa doğru bir kez sınırı geçtiğini biliyorsun. Ortalama yatay hızı nedir?",
        "Sınıra kadar yatay yol 400 − 394 = 6 birim.",
        "Sol kenardan itibaren 9 birim daha ekle. Toplam yatay yer değiştirme 15 birimdir.",
        "15’i 0,2 saniyeye böl. Sonucun işareti sağa hareketle uyumlu olmalı.",
        "Ortalama yatay hız +75 birim/s. Yalnızca son konumdan ilkini çıkarsaydın yönü bile ters bulurdun.",
        "<strong>Yarı yolda iki iz</strong>",
        "520 birim genişlikte animasyonun yarısında iki işaret aynı düşey çizgi üzerinde olur mu?",
        "İlerleme çubuğunu %50’ye getir. Üstteki başlangıç ile eklenen mesafeyi ayrı ayrı oku.",
        "Üstte 76 + 325 = 401 görürsün. Alttaki nokta da aynı yatay konumdadır.",
        "401 henüz 520’ye ulaşmadı. Çıkarman gereken tam genişlik sayısı sıfır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#sarilan-iz\">Kenarın ötesindeki hareketi oku</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kenarın ötesindeki hareketi oku",
        "id": "deney-burun-nereye-gemi-nereye",
        "predict": "Başlangıcı ve bitişi aynı olan iki hareketin aldığı yollar arasında yüz birim fark olabilir mi?",
        "do": "Başlangıcı 80’de tut. İlerlemeyi 35’ten 135’e çıkarırken üstteki satırları say.",
        "observe": "Alt cetveldeki nokta geri gelir. Üstteki iz bir tam satır daha uzar.",
        "explain": "Burada yalnız sağa hareket var. Gerçek bir izde sola gidiş ihtimalini ayrıca düşünmelisin."
      },
      {
        "id": "deney-kayma-mesafesi-olcum-ile-v0-k",
        "title": "Bir birimlik taşma",
        "predict": "Aynı anda alanı 400 birime indirirsen alttaki nokta nereye geçer?",
        "do": "Zamanı yarıda tutarak genişliği değiştir. Kesikli çizgiyi yukarı doğru izle.",
        "observe": "Uzun cetvel 401 göstermeyi sürdürür. Alttaki nokta soldan bir birim içeridedir.",
        "explain": "401 = 400 + 1. Hareket miktarını değiştirmeden sınırın yerini değiştirdin."
      },
      {
        "id": "deney-hiz-siniri-yok-turlar-kisalir-lazer-geride-kalir",
        "title": "Bitişleri karşılaştır",
        "predict": "Aynı 650 birimlik yatay yol, iki alanda neden iki farklı konumda biter?",
        "do": "Son kareyi aç. İki koşuldaki alt sayıları çıkar, sonra iki genişliğin farkını hesapla.",
        "observe": "326 − 206 ile 520 − 400 aynı sonucu, 120’yi verir.",
        "explain": "Bu örnekte her iki alanda da yalnız birer kez sınırı geçtin. Geçiş sayıları farklı olsaydı her genişliği kendi geçiş sayısıyla çarpman gerekirdi."
      },
      {
        "id": "deney-puan-muhasebesi-ve-kalp-atisi",
        "title": "Sıfırı iki kez sayma",
        "predict": "Ekranın genişliği tam 726 olsaydı son yatay konum ne olurdu?",
        "do": "Üst cetveldeki toplamı bir kâğıda çiz. Çizginin sağ ucunu sol uçla birleştir.",
        "observe": "Başlangıç sınırına geri geldin. Ekrandaki yatay konum sıfır olurdu.",
        "explain": "Aynı sınırı hem 0 hem 726 diye saymak aynı yeri iki kez kayda geçirmek olur. Düşey konum hâlâ farklı olabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Işınla çizilen ekran",
      "body": "Asteroids'in kabininde piksel yoktu. Vektör ekranda elektron ışını bir kalem gibi bir noktadan ötekine sürülür ve yalnızca çizgiler parlar; dolgu ya da doku yoktur. 1979'un gemisi bu yüzden birkaç çizgiden, kayaları bir avuç kırık çizgiden oluşur. Oyunun ses yongası bile yoktu: on üç ses efekti, karta elle eklenmiş devrelerle üretiliyordu. Talep o kadar büyüktü ki birkaç yüz Asteroids, sırada bekleyen Lunar Lander kabinlerinin içinde sevk edildi."
    },
    {
      "title": "Kâğıdı silindire sar",
      "body": "Sağ ve sol kenarları birleştirdiğinde bir silindir elde edersin. Üst ve alt kenarları da aynı kuralla eşlersen alanın topolojisi torus olur."
    },
    {
      "title": "Geri giden tekerlek",
      "body": "Dönen bir çarkı seyrek aralıklarla görüntülediğinde de iki kayıt arasındaki tam tur sayısını kaybedebilirsin. Aynı son görüntü birden çok hareketle bağdaşabilir."
    }
  ],
  "worked": {
    "title": "İki kayıtta aynı son",
    "prompt": "Başlangıç 80, son 15 ise sağa giden nokta 35 ve 135 birim yol almış olabilir mi?",
    "steps": [
      "İlkinde 80 + 35 = 115 olur.",
      "İkincide 80 + 135 = 215 olur.",
      "Her sayıdan tamamlanmış yüzlükleri ayır."
    ],
    "result": "Kalanlar 15. İkinci iz kenardan bir kez daha geçmiştir."
  },
  "misconceptions": [
    {
      "myth": "Nokta sola sıçradığı için hızı ters döndü.",
      "truth": "Eşleşen kenarlardaki izler aynı eğimde devam eder. Dönüş iddiasını sınamak için sınırdan sonraki iki noktayı karşılaştır."
    },
    {
      "myth": "Hızın büyüklüğü sabitse ivme sıfırdır.",
      "truth": "Düz bir yolda yön de sabitse bu çıkarım geçerlidir. Bir çemberde sürat sabit kalırken hızın yönü her an değişebilir."
    }
  ],
  "glossary": [
    {
      "term": "Hız vektörü",
      "definition": "Hızın büyüklüğünü ve yönünü birlikte taşıyan ok; gemide (v<sub>x</sub>, v<sub>y</sub>) olarak tutulur ve burun açısından bağımsızdır."
    },
    {
      "term": "Eylemsizlik",
      "definition": "Net kuvvet yokken cismin hızını koruması; Newton'un birinci yasasının içeriği ve itişi bırakınca süzülen geminin nedeni."
    },
    {
      "term": "Sabit ivme",
      "definition": "Hızın her saniye aynı miktarda artması; itişte 150 px/s², alınan yol zamanın karesiyle büyür."
    },
    {
      "term": "Üstel sönüm",
      "definition": "Azalma hızı o anki değerle orantılı olan büyüklüğün davranışı, v = v₀·e<sup>−kt</sup>; sayfada k = 0.7 s⁻¹, yarılanma 0.98 s."
    },
    {
      "term": "Galileo hız toplaması",
      "definition": "Hareketli bir araçtan atılan cismin dışarıdan görülen hızının, aracın hızı ile atış hızının vektör toplamı olması; sayfadaki lazer bunu uygulamaz."
    },
    {
      "term": "Torus",
      "definition": "Bir dikdörtgenin karşılıklı kenarları yapıştırılarak elde edilen kenarsız yüzey; 'kenarlar birbirine bağlı' oyun alanının geometrisi."
    },
    {
      "term": "Çarpışma dairesi",
      "definition": "Bir nesnenin çarpışma hesabında kullanılan görünmez daire; merkezler arası uzaklık yarıçaplar toplamından küçükse çarpışma sayılır."
    },
    {
      "term": "Tünelleme",
      "definition": "Hızlı bir nesnenin bir karede engelin öte yanına atlaması ve çarpışmanın hiç fark edilmemesi; adım, çarpışma gövdesinin genişliğine yaklaştıkça başlar."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın döngüsü bir fizik motorunun en küçük hâlidir: önce hızı güncelle, sonra o yeni hızla konumu. Sayısal Analiz dersinde bunun adı <strong>yarı örtük Euler</strong> adımıdır; çözümlü örnekteki 5 ve 10 piksellik farklar, yöntemin adım başına hatasının Δt ile orantılı olduğunu gösteren ilk elden ölçümlerdir. Aynı derste Verlet ve Runge–Kutta yöntemleriyle bu hatanın nasıl küçültüldüğü, oyun programlamada ise tünellemeyi önleyen sürekli çarpışma tespiti işlenir. Diferansiyel Denklemler dersinin ilk haftası dv/dt = −k·v ile açılır; itişli hâli dv/dt = a − k·v, limit hızı veren ilk mertebeden doğrusal denklemdir. Fizik I'de birinci yasanın asıl içeriği olan <strong>eylemsiz referans çerçevesi</strong> kavramıyla karşılaşırsın: lazerin unuttuğu Galileo dönüşümü, bir çerçeveden ötekine geçmenin kuralıdır ve ışık hızına yaklaşınca yerini Lorentz dönüşümüne bırakır.",
      "Oyunun ikinci üniversite hayatı matematik ve bilgisayar bilimindedir. Topoloji dersinde torus, bir karenin kenarlarının özdeşleştirilmesiyle kurulan ilk bölüm uzayı örneğidir; fizikçiler aynı hileye <strong>periyodik sınır koşulu</strong> der ve moleküler dinamikten kristal örgülerine kadar, sonlu bir kutuyla sonsuz bir ortamı taklit etmek için kullanır. Uçuş mekaniğinde 'burun ayrı, hız ayrı' ilkesi meslektir: bir uydunun yönelimini tepki tekerleri, hızını iticiler değiştirir; yörüngede öndeki araca yetişmek için ileri değil geri itip daha alçak ve daha hızlı bir yörüngeye inmek gerekir. Yapay zekâ tarafında, 2015'te DeepMind'ın yalnızca ekran piksellerinden öğrenen derin pekiştirmeli öğrenme ajanı 49 Atari oyununda sınandı; Asteroids, ajanın insan düzeyinin belirgin biçimde altında kaldığı oyunlardandı."
    ],
    "topics": [
      "Fizik I: eylemsiz çerçeveler ve Galileo dönüşümü",
      "Diferansiyel Denklemler: dv/dt = a − k·v",
      "Sayısal Analiz: Euler, yarı örtük Euler, Verlet",
      "Topoloji: düz torus ve bölüm uzayları",
      "Periyodik sınır koşulları",
      "Çarpışma tespiti ve hesaplamalı geometri",
      "Yörünge mekaniği",
      "Pekiştirmeli öğrenme"
    ]
  },
  "quiz": [
    {
      "question": "Yüz birimlik şerit üzerinde hangi iki konum aynı görünür?",
      "options": [
        "17 ve 217",
        "17 ve 107",
        "17 ve 71"
      ],
      "answer": 0,
      "explanation": "Aradaki fark şeridin tam iki katıdır. Her iki konumun kalanı da 17 olur."
    },
    {
      "question": "Sola doğru 2 birim giden nokta 1’den başlıyor. Genişlik 50 ise nerede görünür?",
      "options": [
        "1 birim",
        "49 birim",
        "48 birim"
      ],
      "answer": 1,
      "explanation": "İlk birimde sıfıra varır. Sonraki birim diğer kenardan içeri girer."
    },
    {
      "question": "İki kare arasında kaç tam tur atıldığını anlamak için hangi ek bilgi işe yarar?",
      "options": [
        "Noktanın rengi",
        "Ekranın yüksekliği",
        "Hız sınırı ve geçen zaman"
      ],
      "answer": 2,
      "explanation": "Olası yer değiştirmelerin büyüklüğünü kısıtlayarak bazı tam turları dışlayabilirsin."
    }
  ],
  "next": [
    {
      "href": "vektorler.html",
      "title": "Vektörler: Bileşenler, Çarpımlar ve Bağıl Hareket",
      "why": "Hızın hangi bileşeninin değiştiğini oklar üzerinden sınayabilirsin."
    },
    {
      "href": "newton-hareket-yasalari.html",
      "title": "Newton'un Hareket Yasaları: Kuvvet, Kütle ve İvme",
      "why": "Kuvvet ortadan kalktığında hızın nasıl davrandığını karşılaştır."
    },
    {
      "href": "gezegen-savunmasi.html",
      "title": "Gezegen Savunması",
      "why": "Hızın yön değiştirdiği anda ivmenin nereye baktığını dairesel yörüngede izle."
    },
    {
      "href": "serbest-dusme.html",
      "title": "Serbest Düşme: Galileo'dan Limit Hıza",
      "why": "Sabit ivme ile hıza bağlı yavaşlamanın yollarını karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Asteroids (video game)",
      "url": "https://en.wikipedia.org/wiki/Asteroids_(video_game)",
      "note": "Rains ve Logg'un tasarımı, vektör donanımı, satış sayıları, pusu taktiği ve rekorlar (İngilizce)."
    },
    {
      "title": "Wikipedia · Spacewar!",
      "url": "https://en.wikipedia.org/wiki/Spacewar!",
      "note": "1962'de PDP-1 üzerinde yazılan ata oyun: dönüş, itiş, eylemsizlik, torpidolar ve kenardan sarma (İngilizce)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 5.2 Newton's First Law",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law",
      "note": "Eylemsizlik ve eylemsiz referans çerçeveleri; geminin süzülmesinin ders kitabı karşılığı (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Torus",
      "url": "https://en.wikipedia.org/wiki/Torus",
      "note": "Karenin kenarlarını yapıştırarak kurulan düz torus ve topolojisi (İngilizce)."
    },
    {
      "title": "NASA Science · Asteroid Facts",
      "url": "https://science.nasa.gov/solar-system/asteroids/facts/",
      "note": "Gerçek asteroitler: ana kuşak, boyutlar ve toplam kütlenin Ay'ınkinden az oluşu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sağa giden cisim nasıl bir anda solda görünebilir?",
    "intro": "Ekranın sağ ucundan çıkan nokta soldan devam ediyor. Bir karede 98, sonrakinde 3 konumunu okudun. Nokta geri mi döndü, yoksa beş birim ileri mi gitti?",
    "lens": "Sarı noktayı kenardan geçerken izle. Aynı uzunluktaki yol iki farklı ekran genişliğinde kaç kez başa dönüyor?",
    "practice": "Şeridi açıp geçişleri say",
    "takeaway": "Sarılan bir alanda görünen koordinat, açılmış konumun genişliğe bölümünden kalandır. Yönü ve tur sayısını bilmeden iki konumdan tek bir yol çıkaramayız."
  }
};
