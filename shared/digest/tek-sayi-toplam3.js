window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tek-sayi-toplam3"] = {
  "slug": "tek-sayi-toplam3",
  "predict": "Köşe karosunu alt sıraya bırakırsan sağ sütunda kaç, son katmanın tamamında kaç karo sayacaksın?",
  "transfer": {
    "prompt": "Bir kare panonun en alt sırasını ve en sağ sütununu söktüğünde elinde 31 taş var. Köşe taşını yalnızca bir kez saydıysan pano başlangıçta kaç taştan oluşuyordu?",
    "answer": "Ortak köşeyi sayımdan ayırınca iki eşit kolda toplam 30 taş kalır. Her kolda 15 taş ve uçta bir ortak köşe olduğundan karenin kenarı 16 taştır. Başlangıçta 256 taş vardı."
  },
  "title": "Tek Sayılardan Kareye: Say, Eşle, Kanıtla",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kareye yeni bir sıra ve sütun ekle. Köşe karosunu iki farklı biçimde say. İlk tek sayıların toplamının neden her seferinde bir kare verdiğini gör.",
  "hook": "5 × 5 kare için bir arkadaşın “Beş karo sağa, beş karo alta” diyor. Elinde 4 × 4 kare ve yalnızca dokuz yeni karo var. Bir karo daha alman gerekir mi?",
  "bigIdea": "Kenar bir karo uzadığında sağ sütun ve alt sıra bir köşeyi paylaşır. k + k − 1 yeni karo eklenir. 1, 3, 5 diye büyüyen L parçaları üst üste binmeden kareyi kaplar. İlk n pozitif tek sayının toplamı bu yüzden n² eder.",
  "story": [
    "Elindeki küçük kareyi bozmadan büyütmek istiyorsun. Sağ tarafına dört karo diz. Henüz kare elde etmedin. Burası artık beş sütunlu ve dört sıralı bir dikdörtgen. Alta uçtan uca bir sıra ekle. Bu kez beş karo gerekiyor. Arkadaşının onuncu karoyu nereye koyacağını sor.",
    "Şimdi işi ters sırayla yap. Alta dört karo koy, sağ sütunu en son tamamla. Köşe taşı bu kez sağ sütunun beşinci karosu oldu. İki arkadaşın ellerindeki karoları farklı paylaşıyor, ama bitmiş panonun sağ alt köşesinde hâlâ tek bir yer var.",
    "Bir sonraki siparişte 73 karon olsun. Sekiz sıra ve sekiz sütun için 64 karo kullanırsın. Kalan dokuz karoyu sonraki L’nin içine yerleştir. Tam bir katman için 17 karo gerekiyor. Elindeki dokuz karoyu hesaba katınca satın alman gereken miktar sekize düşer."
  ],
  "core": [
    {
      "heading": "Köşeyi bir kez say",
      "body": "Sağa bir sütun, alta bir sıra eklediğinde köşe iki parçaya da değiyor. Önce köşeyi alt sıraya yaz. k karonun yanına sağ sütunun k − 1 karosunu ekle. Şimdi köşeyi sütuna yaz. Bu kez sırada k − 1, sütunda k karo var. İki sayımın toplamı da 2k − 1 eder.",
      "formula": "k + (k − 1) = 2k − 1<br>Σ<sub>k=1…n</sub> (2k − 1) = n²",
      "formulaNote": "k ≥ 1; n = 0 için hiç katman yoktur ve boş toplam 0'dır."
    },
    {
      "heading": "Örneklerden bütün doğal sayılara",
      "body": "Kenar 1 olduğunda bir karo yeter. Bir önceki karenin dolu olduğunu düşün. Yeni L parçasını yerleştirmek, içeride kalan hiçbir karoya dokunmadan daha büyük kareyi tamamlar. Her adımın neden geçerli olduğunu gösterdiğinde, çizmediğin kareler de aynı kanıtın içine girer.",
      "formula": "S₀ = 0<br>S<sub>k+1</sub> = S<sub>k</sub> + 2k + 1 = k² + 2k + 1 = (k + 1)²",
      "formulaNote": "k. katmanın büyüklüğü 2k − 1; k'dan k + 1'e geçerken eklenen büyüklük 2k + 1'dir."
    },
    {
      "heading": "Halkayı taşı, sayıyı koru",
      "body": "n × n karenin sol üstünden m × m kareyi çıkar. Kalan şekil ortalanmış bir çerçeve değildir. Alt şerit A, n(n − m) hücre taşır. Üst sağ şerit B, m(n − m) hücre taşır; döndürülüp A'nın sağına gelince n + m sütunlu, n − m satırlı dikdörtgen oluşur. Her kaynak hücre bir hedefe gider ve her hedef bir kez kullanılır: bu bir <strong>birebir eşleme</strong>dir. Aynı zamanda m + 1'den n'ye kadar L katmanlarını toplamış olursun.",
      "formula": "Σ<sub>k=m+1…n</sub> (2k − 1) = n² − m² = (n − m)(n + m)",
      "formulaNote": "0 ≤ m ≤ n tam sayıları için geçerlidir. n = m'de iki hücre kümesi de boştur."
    },
    {
      "heading": "Bir bütçe, iki kare sınırı",
      "body": "L hücre bütçesiyle tamamlanabilen en büyük karenin kenarındaki hücre sayısı <strong>tam sayı karekökü</strong>dür: √L'nin aşağı yuvarlanmış değeri. Sonuç yalnız n² ≤ L koşulunu sağlamamalı; bir sonraki kare bütçeyi aşmalıdır. Kalan r = L − n² hücre sonraki katmanın bir bölümünü doldurur. Katmanın tamamı 2n + 1 hücre, satın alınması gereken ek miktar ise 2n + 1 − r'dir.",
      "formula": "n = ⌊√L⌋, n² ≤ L < (n + 1)²<br>r = L − n², 0 ≤ r < 2n + 1",
      "formulaNote": "L ≥ 0 bir tam sayıdır. Tam kare bütçede r = 0 olur; bir sonraki katman yine yeni hücre ister."
    },
    {
      "heading": "Kesin hesap için bir aralık değişmezi",
      "body": "Sayfanın büyük sayı hesabı yaklaşık karekök almaz. Alt ve üst tam sayı sınırları için alt² ≤ L < üst² koşulunu korur. Aralıktaki orta tam sayının karesi L'yi aşarsa üst sınır, aşmazsa alt sınır değiştirilir. <strong>Döngü değişmezi</strong> denen bu koşul her adımda doğru kalır. Üst − alt = 1 olunca alt, aranan tam sayı kareköktür. BigInt çarpma ve karşılaştırmaları tam sayılarla yapar; çizim sınırı hesap sınırından ayrıdır.",
      "formula": "alt² ≤ L < üst² ve üst − alt = 1<br>⇒ alt = ⌊√L⌋",
      "formulaNote": "Girdi en çok 120 rakamdır. Bütçe çizimi n ≤ 16'da yapılır; daha büyük n için sonuç ve eşitsizlikler yine kesindir."
    }
  ],
  "lab": {
    "intro": "<strong>Kareyi kur</strong> bölümünde köşe karosunun hangi kola yazılacağını seç. Ardından aynı karoları dikdörtgene taşı. Bütçe deneyinde sayını girdikten sonra <strong>Hesapla</strong> düğmesine bas.",
    "experiments": [
      {
        "title": "Bir sonraki kare kaç hücre ister?",
        "predict": "Köşeyi alt sıra yerine sağ sütunda sayınca yeni katmanın büyüklüğü değişir mi?",
        "do": "5 × 5 düğmesiyle başla. <strong>Köşeyi sağ sütuna say</strong> düğmesine bas. Sonra 8 × 8 karede iki sayımı yinele.",
        "observe": "Beşli karede 4 + 5 ile 5 + 4 aynı dokuz karoyu verir. Sekizli karede 7 + 8 ile 8 + 7 toplamını karşılaştır.",
        "explain": "Bir kol uzarken diğeri bir karo kısalır. Her iki sayımda da köşe yalnızca bir defa hesaba girer."
      },
      {
        "title": "40 hücre gerçekten aynı 40 hücre mi?",
        "predict": "n = 7, m = 3 halkası dikdörtgene dönüşünce kaç hücre taşımalı? Yalnız toplamların eşitliği, her hücrenin doğru eşlendiğini gösterir mi?",
        "do": "Halkadan dikdörtgene sekmesinde Sıfırla'ya bas. Birebir eşleme tablosunu aç. İzlenen hücre kimliği'ni önce 12, sonra 13 yap. Son olarak n = m = 6 düğmesine bas.",
        "observe": "Başlangıçta 49 − 9 = 40; dikdörtgen 10 sütun ve 4 satırdır. A / B sayıları 28 / 12; eşlenmeyen / çift kullanılan hedef 0 / 0'dır. Kimlik 12, B parçasında (6; 2)'den (7; 3)'e; kimlik 13, A'da (0; 3)'ten (0; 0)'a gider. n = m = 6 seçilince hücre sayısı 0 olur ve kimlik seçimi kapanır.",
        "explain": "Kaynak koordinatları (sütun; satır) biçiminde ve 0'dan başlar. A ötelenir, B döner; iki hedef bölge ayrıdır. 7 + 9 + 11 + 13 = 40 sayımı ile hücre kimliklerinin eşlemesi birbirini tamamlar. Genel dönüşümün tersi, bunun yalnız bu örneğe özgü olmadığını gösterir."
      },
      {
        "title": "Kalan, katman maliyeti, eksik",
        "predict": "73 hücre için kalan 9 ise sonraki kareye kaç hücre eksiktir? Bütçeyi 80'den 81'e çıkarınca hangi okuma sıçrar?",
        "do": "Bütçeden kareye sekmesinde Sıfırla'ya bas. Altındaki bütçe sınırları tablosunu oku. Sırayla 80 hücre ve 81 hücre düğmelerine bas; sonra Toplam hücre bütçesi L kutusuna 0 yazıp Hesapla'ya bas.",
        "observe": "73'te n = 8, kare 64, kalan 9, sonraki katmanın maliyeti 17 ve eksik 8'dir. 80'de n yine 8, kalan 16, eksik 1 olur. 81'de n = 9, kalan 0, sonraki katmanın maliyeti ve eksik miktar 19'dur. 0 bütçede n = 0, kalan 0 ve ilk kareye eksik 1'dir.",
        "explain": "81 sınırına gelince 17 hücrelik katman tamamlanır. Artık sıradaki hedef 100'dür; 100 − 81 = 19. Bütçenin artması kalan sayacını her zaman artırmaz: yeni kare bitince kalan sıfıra dönebilir."
      },
      {
        "title": "Resim bittiğinde hesap da biter mi?",
        "predict": "Çizilemeyecek kadar büyük bir karede doğru sonucu nasıl sınarsın? Ondalık karekökün ekranda düzgün görünmesi yeterli mi?",
        "do": "Bütçeden kareye sekmesinde Sıfırla'ya bas. L kutusuna 288 yazıp Hesapla; ardından 289 ile tekrarla. Son olarak 10³⁰ hücre düğmesine bas. Bu düğme tam sayıyı yazar; kutu 10^30 gibi üs gösterimini kabul etmez.",
        "observe": "288'de n = 16, kare 256, kalan 32 ve eksik 1'dir; hücreler çizilir. 289'da n = 17, kalan 0 ve eksik 35 olur; hücre çizimi kapanır. 10³⁰'da n = 10¹⁵, kalan 0 ve sonraki katmanın maliyeti 2.000.000.000.000.001 hücredir. Tablo bu değerleri üs kısaltması olmadan tam rakamlarıyla gösterir.",
        "explain": "Çizim sınırı matematiksel bir sınır değildir. Her sonuç için n² ≤ L < (n + 1)² eşitsizliklerini tam sayılarla kontrol edebilirsin. Büyük bütçede milyonlarca hücreyi temsil ediyormuş gibi görünen küçük bir resim üretmek yerine hesap açıkça resimden ayrılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Dokuz karo nereye sığar?",
      "body": "Dört artı beş sana dokuz verir. 4 × 4 karenin kenarına bu dokuz karoyu eklediğinde 5 × 5 kare oluşur. Aynı hesabı tersinden yap. 25 − 16 = 9. Her pozitif tek sayı iki ardışık karenin farkıdır."
    },
    {
      "title": "Ortadan başlayan on tek sayı",
      "body": "Toplam 1'den başlamıyorsa mutlaka kare çıkmaz. 101 + 103 + … + 119 toplamında 10 terim vardır; bunlar 51. katmandan 60. katmana uzanır. Sonuç 60² − 50² = 1.100'dür: 10 × 110'luk bir dikdörtgen. Bu örnek sayfanın halka kaydırıcı sınırını aşar, fakat aynı genel hücre sayımıyla hesaplanır."
    },
    {
      "title": "120 rakamlık bütçede tek hücrelik eksik",
      "body": "Bütçeye 120 tane 9 yazarsan L = 10¹²⁰ − 1 olur. Tamamlanan karenin kenarında n = 10⁶⁰ − 1 hücre bulunur. Kalan 2 × 10⁶⁰ − 2 hücre olmasına rağmen bir sonraki kareye yalnız 1 hücre eksiktir. Çünkü o sonraki karenin alanı tam 10¹²⁰'dir. Çok büyük kalan ile çok küçük eksik aynı anda mümkündür."
    }
  ],
  "worked": {
    "title": "Dikdörtgendeki karonun izini sür",
    "prompt": "7 × 7 kareden sol üstteki 3 × 3 parçayı çıkar. Kalan karoları 10 × 4 dikdörtgene taşı. Hedefteki (7, 3) karosunun eski yeri neresi? Koordinatları sol üstten, sıfırdan başlayarak say.",
    "steps": [
      "Alt şeritte 7 × 4 = 28 karo, sağ üst şeritte 4 × 3 = 12 karo var. 28 + 12 = 40, yani 49 − 9.",
      "Alt şeridi üç sıra yukarı kaydır. (x, y) noktasındaki karo (x, y − 3) noktasına gelir. İlk yedi sütun bu parçayla dolar.",
      "Sağ üst parçayı döndür. Bu parçadaki (x, y) karosu (9 − y, x − 3) konumuna geçer. Son üç sütun da doldu.",
      "Hedefte (7, 3) yazdığın için 9 − y = 7 ve x − 3 = 3 olmalı. Buradan y = 2 ve x = 6 çıkar. İzlenen hücre kimliğini 12 yaparak kontrol et."
    ],
    "result": "(6, 2) konumundaki karo (7, 3) konumuna taşındı. İki parça ayrı sütunlara oturur ve her konumdan tek bir kaynak konuma dönebilirsin. Karo başına 4 cm² sayarsan iki yerleşimin de toplam alanı 160 cm² eder."
  },
  "misconceptions": [
    {
      "myth": "16 kareyi denediysem eşitliği bütün doğal sayılar için kanıtladım.",
      "truth": "Sonlu sayıda doğru örnek genel iddiayı tek başına kanıtlamaz. Her k için geçerli hücre ayrımı veya başlangıçla birlikte tümevarım adımı gerekir. Sayım − formül = 0, seçtiğin örneğin kontrolüdür."
    },
    {
      "myth": "n = 0'da son tek sayı 2n − 1 = −1 olur.",
      "truth": "k. katmanın 2k − 1 formülü k ≥ 1 içindir. n = 0 toplamında hiç k seçilmez. Toplam 0'dır; son katman yoktur."
    },
    {
      "myth": "Kare halkasında ortadaki kare çıkarılır; dış ve iç kenarın farkı halka kalınlığıdır.",
      "truth": "Bu sayfada küçük kare sol üst köşeden çıkarılır. n − m, oluşan dikdörtgenin satır sayısıdır. Ortalanmış bir çerçevenin her yandaki kalınlığıyla aynı büyüklük değildir."
    },
    {
      "myth": "Sonraki katman 17 hücreyse mutlaka 17 yeni hücre gerekir.",
      "truth": "Elindeki kalanı kullanırsın. 73 bütçede tamamlanan kare 64, kalan 9'dur; 17 hücrelik katmanı bitirmek için 17 − 9 = 8 ek hücre gerekir. Toplam maliyet ile eksik miktar farklıdır."
    }
  ],
  "glossary": [
    {
      "term": "L katmanı",
      "definition": "Bir kareyi, kenarında bir hücre daha bulunan kareye tamamlayan satır ve sütun hücreleri; ortak köşe bir kez sayılır."
    },
    {
      "term": "Boş toplam",
      "definition": "Hiç terim seçmeyen toplam; değeri 0'dır. Burada sıfır katmanın toplamıdır."
    },
    {
      "term": "Tümevarım",
      "definition": "Bir başlangıç durumunu ve herhangi bir durumdan sonrakine geçişi kanıtlayarak doğal sayılar boyunca ilerleyen ispat yöntemi."
    },
    {
      "term": "Birebir eşleme",
      "definition": "Her kaynak elemanı bir hedefe bağlayan, her hedefi de tam bir kez kullanan eşleme; bijeksiyon."
    },
    {
      "term": "Tam sayı karekökü",
      "definition": "L ≥ 0 için karesi L'yi aşmayan en büyük tam sayı; ⌊√L⌋."
    },
    {
      "term": "Döngü değişmezi",
      "definition": "Bir algoritmanın her adımında korunan koşul; burada alt² ≤ L < üst²."
    },
    {
      "term": "BigInt",
      "definition": "JavaScript'te büyük tam sayılarla kesin tamsayı işlemleri yapmayı sağlayan sayı türü; bellek ve süre gereksinimini ortadan kaldırmaz."
    },
    {
      "term": "Boyutsuz sayım",
      "definition": "Hücre adedi gibi uzunluk veya alan birimi taşımayan sayı; alan için ayrıca bir hücrenin alanıyla çarpılır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Ayrık Matematik</strong>'te iki sonlu kümenin aynı büyüklükte olduğunu göstermek için onları tek tek saymak zorunda değilsin; aralarında bijeksiyon kurabilirsin. Buradaki parçalara ayrılmış koordinat dönüşümü bunun somut bir örneğidir. Tersini yazmak hem iki kaynağın aynı hedefte birleşmesini hem de boşta hedef kalmasını dışlar. n = m sınırında eşleme boş kümeler arasında kalır; 0 = 0 sonucu genel bağıntının doğal parçasıdır.",
      "<strong>Algoritmalara Giriş</strong>'te bütçe sorusu bir doğruluk kanıtına dönüşür. Başlangıç aralığı karekökü içerir, aralık daraltılırken eşitsizlik korunur ve tam sayı aralığı sonunda uzunluk 1'e iner. Bu üç adım başlangıç, korunma ve sonlanmadır. İkiye bölme adım sayısı L'nin rakam sayısıyla aynı mertebede büyür; fakat büyük tam sayı çarpmasının maliyeti sabit değildir. Ayrıca hücreleri gerçekten çizmek n² nesne ister. Sonucu kısa bir tamsayıyla hesaplayabilmek, o sayıda nesneyi ekrana veya belleğe sığdırabilmek anlamına gelmez."
    ],
    "topics": [
      "Matematiksel tümevarım",
      "Sonlu kümeler ve bijeksiyon",
      "İkili arama",
      "Döngü değişmezleri",
      "Bit karmaşıklığı",
      "Boyut analizi"
    ]
  },
  "quiz": [
    {
      "question": "8 × 8'lik kareden 9 × 9'luk kareye geçerken kaç hücre eklenir?",
      "options": [
        "8 hücre",
        "16 hücre",
        "17 hücre",
        "18 hücre"
      ],
      "answer": 2,
      "explanation": "Yeni alt satır 9, sağ sütunun kalan kısmı 8 hücredir: 9 + 8 = 17. 9² − 8² = 81 − 64 de aynı sonucu verir. 18 saymak ortak köşeyi iki kez sayar."
    },
    {
      "question": "L = 80 bütçede n = 8 bulunuyor. Bir sonraki kareye kaç hücre eksiktir?",
      "options": [
        "1 hücre",
        "16 hücre",
        "17 hücre",
        "19 hücre"
      ],
      "answer": 0,
      "explanation": "8² = 64 ve kalan 16'dır. Yeni katman 17 hücre istediği için eksik 1'dir; doğrudan 9² − 80 = 1. 16 kalan, 17 katmanın toplam maliyetidir."
    },
    {
      "question": "n = 7, m = 3 halkasında hücre kenarı 1 cm'den 2 cm'ye çıkarılırsa hangisi doğrudur?",
      "options": [
        "Hücre sayısı 80, alan 80 cm² olur",
        "Hücre sayısı 40, alan 80 cm² olur",
        "Hücre sayısı 160, alan 160 cm² olur",
        "Hücre sayısı 40, alan 160 cm² olur"
      ],
      "answer": 3,
      "explanation": "Eşleme yine 7² − 3² = 40 hücreyi taşır. Her hücrenin alanı uzunluğun karesiyle büyür: (2 cm)² = 4 cm². Toplam 40 × 4 = 160 cm²; sayım değişmez."
    }
  ],
  "next": [
    {
      "href": "tek-sayi-toplam4.html",
      "title": "Farklar ve Toplamlar",
      "why": "Karelerin ardışık farkını açık indislerle hesapla; aritmetik toplamı ve orta nokta integral toplamını karşılaştır."
    },
    {
      "href": "tek-sayi-toplam5.html",
      "title": "Tek Sayılar: Toplamdan Seriye",
      "why": "Tek sayılara geometrik ağırlık ver; sonlu toplamın kalanını ve normalize edilmiş olasılıkları incele."
    },
    {
      "href": "fibo+pascal.html",
      "title": "Fibonacci ve Pascal: İki Sayma Yolu",
      "why": "Aynı döşemeleri iki farklı biçimde saymanın Fibonacci toplamını nasıl verdiğini araştır."
    }
  ],
  "sources": [
    {
      "title": "MIT OCW · I. K. Lundqvist · Proofs",
      "url": "https://ocw.mit.edu/courses/16-01-unified-engineering-i-ii-iii-iv-fall-2005-spring-2006/0599163e36acf0715fa1323a0e78fe3b_20_proofs.pdf",
      "note": "İlk slayt 5 Mayıs 2004 tarihli; PDF sayfa 10'daki 19–20. slaytlarda n = 0 tabanı ve tek sayı toplamının tümevarımı. Barındırıldığı ders 2005–2006 dönemine aittir."
    },
    {
      "title": "Stanford CS103 · Keith Schwarz · Mathematical Foundations of Computing",
      "url": "https://theory.stanford.edu/~trevisan/cs103-14/keith.pdf",
      "note": "2013 güz dönemi notları; basılı sayfa 86–90'da tek sayı toplamı, geometrik düzenlemeler ve L katmanı. Bijeksiyonlar Bölüm 6'da geliştirilir."
    },
    {
      "title": "Python 3.14 belgeleri · math.isqrt",
      "url": "https://docs.python.org/3.14/library/math.html#math.isqrt",
      "note": "Tam sayı karekökünü karesi bütçeyi aşmayan en büyük tam sayı olarak tanımlar. Sayfanın hesabı Python kullanmaz; JavaScript BigInt ve aralık daraltma ile bağımsız uygulanmıştır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "5 × 5": {
      "at": 650,
      "question": "Sağ sütuna ayrılan son karo yerine yaklaşırken alt sırada kaç karo bekliyor?",
      "description": "Dördüncü sarı karo sağ sütuna yaklaşıyor. Sağdaki beş alt sıra karosunun sonuncusunda köşe işareti var."
    },
    "8 × 8": {
      "at": 900,
      "question": "Alt sırada yerleşmeyi bekleyen karolardan hangisinde köşe işareti var?",
      "description": "Yedi sarı karo yerinde. Alt sıradaki altıncı karo taşınıyor. Onu izleyecek iki karodan sonuncusu köşe işaretini taşıyor."
    }
  }
};
