window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mandelbrot+lorenz"] = {
  "moments": {
    "z² − 1": {
      "at": 425,
      "question": "Saat 3,4’ü gösteriyor. Neden dört kutu doldu?",
      "description": "İlk kutuda başlangıç var. Üç işlemle −1, 0, −1 elde ettin. Dördüncü işlem henüz yapılmadı. Sağdaki beyaz nokta son altın işaretin ötesinde."
    },
    "z²": {
      "at": 425,
      "question": "Dört sıfır yan yana gelince zamanın durduğunu söyleyebilir misin?",
      "description": "Başlangıçtan sonra üç işlem bitti. Sıfırın karesi yine sıfır olduğu için sonuç değişmedi. Sağda akış 3 ile 4 arasındaki bir anda."
    }
  },
  "predict": "Saat 3,5 iken son iki kartın ortalamasını almak yeni bir işlem sonucu verir mi?",
  "transfer": {
    "prompt": "Başlangıçta iki kayıt yapıp ilk saati dört aralığa bölsen son yükseklik değişir mi?",
    "answer": "Aynı akışta bir saat geçtiği için gerçek yükseklik değişmez. Harita kuralını dört kez uygulamak ise ilk dört işlemi tamamlar."
  },
  "slug": "mandelbrot+lorenz",
  "title": "Harita ve Akış: Kuraldan Yörüngeye",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Saat iki buçuğu gösterdiğinde ikinci adımın neresindesin? Saat tam sayılar arasındayken üstteki son kartı ve alttaki eğriyi oku.",
  "hook": "Saat iki buçuğu gösterdiğinde ikinci adımın neresindesin? Bir tarafta her tam saatte yeni bir kart açılıyor. Öbür tarafta bir ibre sürekli hareket ediyor. İki kayıt arasında durduğunda hangisinde yeni bir değer okumayı beklersin?",
  "bigIdea": "Bir harita bir durumdan sonraki duruma geçişi tanımlar. Bir akış ise zamanın her anında bir durum verir. Bilgisayar akışı aralıklarla kaydetse de modelde ara zamanlar vardır.",
  "story": [
    "İki kâğıt al. İlkine 1,1 yaz. Hesap makinesinde kare tuşuna her basışında çıkan sayıyı alt satıra yaz. İlk üç sonuç 1,21, ardından 1,4641 ve 2,14358881. İkinci kâğıda bir saatin saniye kolunun konumunu saniyede bir işaretle. İki kâğıtta da birer dizi var. Şimdi üçüncü ve dördüncü kayıtların arasına git. Saatin kolunun bu aralıkta nereden geçtiğini düşünebilirsin. Peki kare tuşuna yarım kez basmanın anlamını kim tarif etti?",
    "Edward Lorenz'in 1963 tarihli Deterministic Nonperiodic Flow makalesindeki üç denklem, sadeleştirilmiş bir konveksiyon modelinden gelir. Denklem sağ tarafları bir sonraki konumu değil, o andaki değişim hızlarını verir. Burada σ = 10 ve β = 8/3 sabit tutuluyor. Bu boyutsuz modelin kısa bir sayısal parçası, gerçek atmosferin hava tahmini veya çekicinin bütün özelliklerinin ölçümü değildir.",
    "Karesel haritada ise z² + c doğrudan sonraki durumu verir. Mandelbrot sorusu, c değişirken özellikle z₀ = 0 başlangıcının ne yaptığıdır. Sayfanın ilk sekmesi c'nin yalnız gerçek eksenini inceler; yanındaki karmaşık düzlem durumları gösterir. Bir parametre kümesini, bir tek başlangıcın yörüngesini ve sürekli zamanlı bir akışı aynı resimde görmek onları aynı matematiksel nesne yapmaz."
  ],
  "core": [
    {
      "heading": "Adım numarası",
      "body": "Bir işlemi üç kez uygulayınca başlangıçla birlikte dört sayı yazarsın. Harita bu dört sayının arasına bir değer yerleştirmez. Ara değer eklemek istersen yeni bir kural tanımlaman gerekir.",
      "more": "Hangi sayıyı değiştirdin?",
      "further": [
        "<strong>Hangi sayıyı değiştirdin?</strong> İki boşluk bırak. Birine başlangıcı, ötekine her adımda eklenecek sayıyı yaz. <strong>Harita</strong> ilkinin karesini alır ve ikinciyi ekler. Bulduğun değeri yalnızca ilk boşluğa geri koy. İlk boşluk z, ikinci boşluk c’dir.<br><br>Mandelbrot kümesini araştırırken z₀ = 0 seçip c’yi değiştirirsin. Şimdi c = 0’da kal ve yanına z₀ = 2 ile başlayan bir deneme ekle. Biri sonsuza kadar sıfır kalırken diğeri 2, 4, 16 diye büyür. İkinci deneme bize c = 0’ı kümeden çıkarma hakkı verir mi? Üyelik sorusunda hangi başlangıcın istendiğine bak.",
        "zₙ₊₁ = zₙ² + c; M = {c : z₀ = 0 yörüngesi sınırlı}",
        "z ve c karmaşık olabilir. Bu sayfadaki c gerçektir; deneme başlangıcının hem gerçek hem sanal bileşeni değiştirilebilir. n boyutsuz tam sayı adım sayısıdır.",
        "<strong>Kaçış ile kaçış görememek simetrik değil</strong> Bu aralıkta |c| ≤ 2. r = |z| > 2 olduğunda ters üçgen eşitsizliği |z² + c| ≥ r² − 2 > r verir; büyüme sonunda sınırsızdır. Ancak eşikteki r = 2 yeterli değildir: c = −2 için 0 → −2 → 2 → 2 dizisi sınırlı kalır. Bilgisayar yalnız N adım baktığında kaçış görememesi, bütün geleceği kontrol ettiği anlamına gelmez. Tam cebirsel çözüm ise bazı özel durumları sonlu bütçeye ihtiyaç duymadan belirler.",
        "|z| > 2 ve |c| ≤ 2 ⇒ kaçış; |z| = 2 tek başına yeterli değil",
        "Kritik yörüngenin kaçışı c'nin M dışında olduğunu gösterir. Deneme başlangıcının kaçışı yalnız o başlangıç hakkında bilgi verir. Ondalıklı sayısal hesap, aralık aritmetiğiyle sertifikalanmış kanıt değildir."
      ]
    },
    {
      "heading": "Sürekli hareket",
      "body": "Lorenz modelinde x ve y sıfırsa bu iki koordinat sıfır kalır. Yükseklik kendi değeriyle orantılı bir hızla azalır. Her eşit zaman aralığında kalan miktar aynı oranla çarpılır.",
      "more": "Bir türev, bir sonraki nokta değildir",
      "further": [
        "<strong>Bir türev, bir sonraki nokta değildir</strong> <strong>Vektör alanı</strong> F(q), her durum q = (x; y; z) için anlık değişim yönünü ve hızını verir. Lorenz sisteminde q′ = F(q). q = (1; 1; 1) ve ρ = 28 için F = (0; 26; −5/3). İlk anda x değişim hızı sıfırdır; fakat y arttıkça 10(y − x) sıfır kalmaz. Bu yüzden Δt = 0,05 sonundaki x yaklaşık 1,28755'tir; başlangıç değeri 1'de kalmaz.",
        "F(x; y; z) = (10(y − x); x(ρ − z) − y; xy − 8z/3)",
        "Durumlar ve zaman boyutsuzdur. F'nin bileşenleri durumun model zamanına göre türevleridir. x-y izdüşümü z'deki hareketi gizleyebilir; üç bileşeni tabloda birlikte oku."
      ]
    },
    {
      "heading": "Ölçüm aralığı",
      "body": "Bir eğrinin iki noktasını doğruyla birleştirmek aradaki hareket için bir tahmindir. Eğrinin aşağı kıvrılması ya da yukarı kıvrılması bu doğrunun hangi tarafta kalacağını belirler.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Sonlu zaman için yaklaşım gerekir</strong> <strong>Euler tahmini</strong>, başlangıç türevini bütün kısa aralık boyunca sabit kabul eder: q + ΔtF(q). Düzgün bir çözümde tek adımın yerel hatası küçük Δt için O(Δt²)'dir. Bu sayfa aynı aralığı 64 küçük RK4 adımıyla da hesaplar; 128 adıma geçince uç noktanın ne kadar değiştiğini gösterir. İki ince çözümün yakın olması yararlı bir yakınsama kontrolüdür; tek başına kesin hata üst sınırı değildir.",
        "q(Δt) = q(0) + Δt F(q(0)) + O(Δt²)",
        "Buradaki karşılaştırma tek Euler adımıdır. Sabit bitiş zamanına çok sayıda Euler adımıyla gitmenin genel küresel hata mertebesi O(h)'dir. Denge noktasında sıfır farktan hata oranı hesaplanmaz.",
        "<strong>Tam çözüm, hesabı sınar</strong> c = 0 haritasını n kez uygulamak, gerçek ve negatif olmayan başlangıç u₀ için uₙ = u₀^(2ⁿ) verir. Lorenz'de x = y = 0 seçilirse bu iki koordinat değişmez; üçüncü denklem z′ = −8z/3 olur. Üstel çözüm her z₀ ≥ 0 için sıfıra yaklaşır. Bu özel eksen, genel Lorenz yörüngesini temsil etmez: ρ = 28'de orijin eksen dışındaki bazı küçük sapmalar karşısında kararsızdır.",
        "uₙ = u₀<sup>2ⁿ</sup>; x(t) = y(t) = 0, z(t) = z₀e<sup>−8t/3</sup>",
        "İlk formül c = 0'a, ikincisi x₀ = y₀ = 0'a özeldir. Ayrık n ile sürekli t aynı zaman değişkeni değildir. Sayısal işlem bu tam formüllerin verdiği sonuçla karşılaştırılabilir.",
        "<strong>Lorenz noktası orijine 2 uzaklığına ne zaman gelir?</strong>",
        "Birinde süreyi, öbüründe işlem sayısını bul. Lorenz akışında (0, 0, 6) noktasının merkeze uzaklığı ne zaman 2’ye iner? Haritada c = 0 ve u₀ = 1,1 iken hangi adımda ilk kez 2’yi geçersin? Her iki hesapta da nicelikler boyutsuzdur.",
        "Değişmez eksende x = y = 0 ve z(t) = 6e^(−8t/3). z pozitif kaldığından Öklid normu da bu değerdir. 6e^(−8t/3) = 2 denklemini kur.",
        "Her iki tarafı 6'ya bölüp doğal logaritma al: −8t/3 = ln(1/3) = −ln 3. Buradan t* = (3/8)ln 3 ≈ 0,411979608 çıkar. Bu anda norm tam 2'dir; t > t* için 2'den küçüktür.",
        "İki tam çözüm sekmesinde z₀ = 6 tut; T = 0,4 ve 0,5 ayarlarını karşılaştır. Analitik sonuçlar sırasıyla yaklaşık 2,064923 ve 1,581583'tür. Kaydırıcının 0,1 adımı eşik anını tam seçemez; iki komşu ölçüm onu aralarına alır.",
        "Haritada uₙ = 1,1^(2ⁿ). İlk değerler 1,1; 1,21; 1,4641; 2,14358881. İlk |u| > 2 adımı n = 3'tür. u₀ > 1 olduğundan modelde büyüme sürer; c = 0'ın kritik 0 yörüngesi ise sabit kalır.",
        "t* sürekli Lorenz zamanı, n = 3 ayrık harita adımıdır. Bunları eşit fiziksel süreler gibi karşılaştırma. Ortak 2 sayısı, birinde yalnız seçtiğimiz uzaklık; diğerinde |c| ≤ 2 için kanıtlı kaçış yarıçapıdır.",
        "Lorenz ekseninde uzaklık 6’dan başlayıp t ≈ 0,41198’de 2’ye düşer. Kareleme haritasında 1,1 ile başlayan değer ise üçüncü adımda 2’yi yukarı doğru geçer. Birinci grafikte yatay eksen sürekli zaman, ötekinde tam sayı adımlarıdır. Eşiğin aynı sayı olması iki grafikteki hareketi eşdeğer yapmaz."
      ]
    }
  ],
  "lab": {
    "intro": "İlk değeri ve kuralı ayrı ayrı kontrol et. Adımı küçültmekle işlem sayısını artırmayı ayır.",
    "experiments": [
      {
        "title": "İlk değer",
        "predict": "Aynı kare alma kuralı iki başlangıcı aynı yere götürür mü?",
        "do": "Aynı c, iki başlangıç bölümünü sıfırla: c = 0, deneme Re(z₀) = 2, Im(z₀) = 0, N = 20. İlk kaçış ve son durum kartlarını karşılaştır. Sonra c = −2, z₀ = 0 düğmesine bas; tablonun ilk dört satırını oku.",
        "observe": "Kritik başlangıç 0’da kalıyor. Deneme sütununda 2’den 4’e ilk adımda geçiyorsun. Şimdi c = −2 örneğini aç. İki sütun da 0, −2, 2, 2 diye başlıyor. Sınırın üzerinde duran 2 ile sınırı aşan 4’ü ayır.",
        "explain": "c = 0'ın üyeliği kritik başlangıcın tam sabitliğinden bilinir; deneme yörüngesi bunu değiştirmez. c = −2 için ilk iki adımdan sonra 2 sabit noktası bulunur. Burada sınırlılık, yalnız N = 20 gözleminden değil, bu cebirsel örüntüden çıkar.",
        "id": "deney-ayni-kural-iki-farkli-baslangic"
      },
      {
        "title": "Bekleme",
        "predict": "Yirmi adımda kaçış görmezsen daha sonra ne olabilir?",
        "do": "Aynı c, iki başlangıç bölümünde c = 0,26; N = 20 düğmesine bas. Sonuç satırını oku. Başlangıçları değiştirmeden En çok dönüşüm N menüsünü 100 yap; tabloda ilk kaçış adımını bul.",
        "observe": "N = 20'de iki başlangıç da 0 olduğu için aynı diziyi verir; kaçış görülmez. N = 100'de ilk kaçış n = 30, değer yaklaşık 3,998873 olur. Hesap ilgili yörüngeyi ilk kaçışta durdurur; yüz satır üretmesi gerekmez.",
        "explain": "Sonlu bütçenin artması önceki 'görülmedi' sonucunu değiştirdi. Bu c için ayrıca uₙ₊₁ − uₙ = (uₙ − 1/2)² + 0,01 ≥ 0,01: gerçek kritik dizi sürekli büyür ve sınırsızdır. Bu eşitsizlik modeldeki kaçışı kanıtlar; ekrandaki n = 30 ise sayısal gözlemdir.",
        "id": "deney-yirmi-adimin-sakladigi-kacis"
      },
      {
        "title": "İlk türev",
        "predict": "Bir bileşenin ilk hızı sıfırsa o bileşen hep sabit mi kalır?",
        "do": "Bir anda ne bilinir? bölümünü sıfırla: ρ = 28 ve Δt = 0,05. Anlık türev, Euler ve RK4 kartlarını oku. Δt'yi 0,01 yap; farkı karşılaştır. Ardından Denge: (0; 0; 0) düğmesine bas.",
        "observe": "İlk türev (0; 26; −1,666667); Euler (1; 2,3; 0,916667), RK4 yaklaşık (1,287555; 2,400160; 0,963806). İki uç noktanın uzaklığı 0,308127. Δt = 0,01'de fark yaklaşık 0,012662 olur. Denge hazırında üç bileşen ve fark sıfırdır.",
        "explain": "Başlangıç türevi yalnız o ana aittir. Değişen y, x'in türevini değiştirir. İlk ayarda 64 ve 128 RK4 adımı yaklaşık 2,02 × 10⁻¹⁰ ayrılır; bu yakınlık kesin hata sınırı değildir. Denge başlangıcı ise analitik olarak sabittir; sıfır hatalardan bir mertebe oranı çıkarılmaz.",
        "id": "deney-baslangicta-durmak-durmaya-devam-etmek-mi"
      },
      {
        "title": "Tam çözüm",
        "predict": "Düşey eksende başlayan özel akışın yüksekliği nasıl değişir?",
        "do": "İki tam çözüm bölümünü sıfırla: u₀ = 1,1, n = 3; z₀ = 6, T = 1. İki hesap/kapalı form çiftini karşılaştır. Sonra Haritada u₀ = 0,5 düğmesine, ardından Haritada u₀ = 1 düğmesine bas; diğer ayarlar aynı kalsın.",
        "observe": "Harita u₃ ≈ 2,14358881; Lorenz z(1) ≈ 0,416900707. Lorenz RK4 hesabı ile üstel çözüm yaklaşık 2,96 × 10⁻¹⁰ ayrılır. u₀ = 0,5 için u₃ = 0,00390625; u₀ = 1 için u₃ = 1. Bu düğmeler Lorenz ayarlarını değiştirmez.",
        "explain": "u₀ > 1 için tekrarlı kare alma sınırsız büyür; 0 ≤ u₀ < 1 için sıfıra yaklaşır. Lorenz'in bu özel eksen çözümü ise üstel sönmedir. Haritadaki 2 kaçış yarıçapını Lorenz'e uygulayamayız. Aynı şekilde eksendeki sönmeden bütün Lorenz başlangıçlarının söndüğü sonucu çıkmaz.",
        "id": "deney-iki-tam-cozumle-siniri-yerli-yerine-koy"
      }
    ]
  },
  "wow": [
    {
      "title": "Sekiz basışta 78 basamak",
      "body": "2’den başlayıp her seferinde kare al. 2’nin üssü 1, 2, 4, 8 diye gider. Sekiz kez kare aldığında üs 256 olur. Sayı yaklaşık 1,158 × 10⁷⁷ olduğuna göre baştaki rakamla birlikte 78 basamağa ulaştın. İki tam çözümü gösteren bölümde başlangıcı 2, adım sayısını 8 yaparak bunu dene."
    },
    {
      "title": "Sabit kalan bir çizim, hareketi gizleyebilir",
      "body": "Lorenz ekseninde x = y = 0 iken x-y izdüşümü sürekli aynı noktadır. Buna rağmen z′ = −8z/3 ve z₀ > 0 için z azalır. Bir anda ne bilinir? sekmesindeki Eksen: (0; 0; 6) hazırını aç; çizimle üçüncü tablo satırını karşılaştır. Bir izdüşümde hareket görmemek, tam durum uzayında hareket olmadığı anlamına gelmez."
    },
    {
      "title": "Kararsız dengeye yaklaşan özel başlangıç",
      "body": "ρ = 28'de orijin kararsızdır ama x = y = 0 ekseninden başlayan çözümler ona yaklaşır. Çelişki yok: kararsızlık, bütün küçük sapmaların büyümesi demek değildir. Orijindeki x-y doğrusal bloğun determinantı 10(1 − 28) = −270 olduğundan bir özdeğer pozitiftir; z doğrultusunun özdeğeri ise −8/3'tür. Yaklaşma doğrultusu ile uzaklaşma doğrultusu aynı noktada bulunabilir."
    }
  ],
  "worked": {
    "title": "Bir buçuk saat",
    "prompt": "Saat 1,5 olduğunda kaç kart açık ve akışta yükseklik kaçtır?",
    "steps": [
      "İlk kart 0. Bir işlem tamamlanınca ikinci kart −1 olur.",
      "İkinci işlem henüz bitmedi. Açık kart sayısı ikidir.",
      "Akışta yükseklik e üzeri −1,5, yaklaşık 0,223’tür."
    ],
    "result": "İki tam saatin yükseklik ortalaması yaklaşık 0,252. Eğrinin orta değeri biraz daha küçük."
  },
  "misconceptions": [
    {
      "myth": "Mandelbrot içindeki bir c için bütün başlangıçlar sınırlı kalır.",
      "truth": "Üyelik kritik başlangıç 0 hakkındadır. c = 0 için 0 sabitken 2, 4, 16,… dizisi kaçar. Sabit c altında sınırlı kalan başlangıçların kümesi, dolu Julia kümesi olarak ayrı incelenir."
    },
    {
      "myth": "Bir bileşenin türevi şu an sıfırsa o bileşen sabittir.",
      "truth": "Yalnız o andaki eğim sıfırdır. Lorenz'de (1; 1; 1) için x′ = 0, ama y′ = 26 olduğundan x′ hemen değişebilir. Bütün durumun sabit çözüm olması için F(q) = 0 gerekir. Tek bir bileşenin sabitliği daha zayıf bir koşuldur: eksen çözümünde x ve y sabitken z değişebilir."
    },
    {
      "myth": "İki ince sayısal çözüm yakınsa hata kesin olarak o fark kadardır.",
      "truth": "Aynı yöntemin iki farklı adım büyüklüğüyle hesabı aynı yönde hata yapabilir. Adım yarılama farkı bir tutarlılık kontrolüdür; kesin hata sınırı için ek analiz gerekir. Tam eksen çözümü olan deneyde ise hata doğrudan analitik değerle hesaplanır."
    },
    {
      "myth": "Lorenz ekseninde sıfıra yaklaşma, bu parametrelerde kaos olmadığını gösterir.",
      "truth": "x = y = 0 özel bir değişmez eksendir. Bu başlangıcın davranışı bütün başlangıçlara genellenmez. Sayfa kısa akışları ve bu özel çözümü inceler; kaos ölçümü veya çekicinin varlık kanıtı yapmaz."
    }
  ],
  "glossary": [
    {
      "term": "Harita",
      "definition": "Bir durumdan sonraki duruma tek adımda geçişi tanımlayan fonksiyon; burada z → z² + c."
    },
    {
      "term": "Akış",
      "definition": "Bir diferansiyel denklemin başlangıç durumunu geçen sürekli zamana göre taşıyan çözüm ailesi."
    },
    {
      "term": "Kritik başlangıç",
      "definition": "Bu karesel haritada türevin 2z = 0 olduğu z = 0; Mandelbrot üyeliğinde izlenen başlangıç."
    },
    {
      "term": "Vektör alanı",
      "definition": "Her durum noktasına o andaki değişim vektörünü atayan fonksiyon F."
    },
    {
      "term": "Değişmez eksen",
      "definition": "Üzerinden başlayan çözümün üzerinde kaldığı eksen; Lorenz'de x = y = 0 bu özelliğe sahiptir."
    },
    {
      "term": "Euler tahmini",
      "definition": "Başlangıç türevini kısa bir aralık boyunca sabit tutarak yapılan q + ΔtF(q) yaklaşımı."
    },
    {
      "term": "Yerel hata",
      "definition": "Tam başlangıçtan yapılan tek sayısal adımın, aynı süre sonundaki tam çözümden farkı."
    },
    {
      "term": "Kaçış yarıçapı",
      "definition": "Modelin koşulları altında aşıldığında sınırsız büyümeyi garanti eden yarıçap; bu haritada |c| ≤ 2 için 2."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Diferansiyel Denklemler</strong> dersinde bir otonom akışın zaman-h dönüşümünü Φₕ ile gösterirsin. Gerçek akış Φₛ₊ₜ = Φₛ ∘ Φₜ özelliğine sahiptir: önce t, sonra s kadar ilerlemek aynı çözüm üzerinde s + t ilerlemektir. Euler'in Eₕ(q) = q + hF(q) kuralı yaklaşık bir haritadır; iki yarım Euler adımı genel olarak tek tam Euler adımıyla aynı değildir. Böylece sürekli bir denklem sayısal hesapta ayrıklaştırılır, ama asıl modelle hesap yöntemi ayrı kalır.",
      "<strong>Dinamik Sistemler</strong> ve <strong>Lineer Cebir</strong> derslerinde sabit noktayı Jacobian matrisiyle incelersin. Lorenz orijininde x-y bloğu [[−10, 10], [ρ, −1]], üçüncü özdeğer −8/3'tür. ρ = 28'de ilk bloğun negatif determinantı zıt işaretli iki özdeğer verir. Bu, sönümlenen eksen ile büyüyen küçük sapmaların birlikte bulunmasını açıklar. <strong>Sayısal Analiz</strong> ise bu model davranışını yöntemin kesme ve yuvarlama hatasından ayırmayı öğretir."
    ],
    "topics": [
      "Ayrık dinamik sistemler",
      "Otonom akış",
      "Kritik yörünge",
      "Değişmez kümeler",
      "Jacobian ve kararlılık",
      "Yerel ve küresel sayısal hata"
    ]
  },
  "quiz": [
    {
      "question": "Başlangıç kaydıyla birlikte beş kutu dolduysa kaç işlem yapılmıştır?",
      "options": [
        "Beş işlem",
        "Altı işlem",
        "Dört işlem",
        "Üç işlem"
      ],
      "answer": 2,
      "explanation": "İlk kutu için işlem yapılmaz. Kalan dört kutu birer işlemle dolmuştur."
    },
    {
      "question": "Lorenz'de (1; 1; 1) için F = (0; 26; −5/3). Tek Euler adımı Δt = 0,01 ile hangi tahmini verir?",
      "options": [
        "(0; 0,26; −0,016667)",
        "(1; 1,26; 0,983333)",
        "(1; 27; −0,666667)",
        "(1; 1; 1)"
      ],
      "answer": 1,
      "explanation": "Önce ΔtF = (0; 0,26; −1/60) hesaplanır, sonra başlangıç eklenir. Bu bir Euler tahminidir; gerçek akışın x bileşeni yaklaşık 1,012566 olur."
    },
    {
      "question": "Lorenz'de x₀ = y₀ = 0, z₀ = 6 iken norm zamanla 2'nin altına iniyor. Hangi çıkarım geçerli?",
      "options": [
        "Bütün Lorenz başlangıçları sıfıra yaklaşır",
        "Orijin her doğrultuda kararlıdır",
        "Mandelbrot kaçış ölçütü yanlıştır",
        "Özel eksen çözümü sönüyor; bu davranış eksen dışına genellenemez"
      ],
      "answer": 3,
      "explanation": "Değişmez eksende z′ = −8z/3 tek başına üstel sönme verir. ρ = 28'de orijinin başka doğrultularda pozitif büyüme özdeğeri vardır; bir özel çözüm genel kararlılık kanıtı değildir."
    }
  ],
  "next": [
    {
      "href": "mandelbrot-fraktali.html",
      "title": "Mandelbrot Laboratuvarı",
      "why": "Kritik yörüngeyi yalnız gerçek eksende değil, karmaşık parametre düzleminde incele."
    },
    {
      "href": "julia-fraktali.html",
      "title": "Julia Kümeleri",
      "why": "Parametreyi sabitleyip bu kez bütün başlangıçların kaderini karşılaştır."
    },
    {
      "href": "lorenz-cekici2.html",
      "title": "Lorenz: Faz Uzayı ve Kesit",
      "why": "Kısa akıştan üç boyutlu yörüngeye, kesitlere ve adım yarılama deneyine geç."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi",
      "why": "Euler'in başlangıç türevinden gelen ilk terimini daha yüksek mertebeli yaklaşımlara bağla."
    }
  ],
  "sources": [
    {
      "title": "Robert L. Devaney — The Mandelbrot Set, Boston University",
      "url": "https://math.bu.edu/DYSYS/FRACGEOM/node2.html",
      "note": "Kritik başlangıçla üyelik tanımı, sonlu iterasyonun sınırı ve |c| ≤ 2 için kaçış ölçütü."
    },
    {
      "title": "Devaney — Basic Definitions, Boston University",
      "url": "https://math.bu.edu/DYSYS/FRACGEOM2/node1.html",
      "note": "Parametre ile başlangıç kümelerinin ayrımı; c = 0 için kapalı çözüm ve genel kaçış yarıçapı."
    },
    {
      "title": "Edward N. Lorenz — Deterministic Nonperiodic Flow (1963)",
      "url": "https://courses.seas.harvard.edu/climate/eli/Courses/EPS281r/Sources/Chaos-and-weather-prediction/3-Lorenz-1963-highlighted.pdf",
      "note": "Özgün makalenin Harvard ders kopyası; s.135, denklemler 25–27 ve orijinde doğrusallaştırma 32. Eksen çözümü bu denklemlerden türetilir."
    },
    {
      "title": "MIT OCW — Algorithms to Solve Differential Equations",
      "url": "https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/52e98a5e6a9335b3553c29a36bd2a3e7_lab7_8_ode.pdf",
      "note": "Slayt 8–12: Euler'in Taylor yaklaşımı ve Runge–Kutta adımları. Buradaki sayılar laboratuvarın kendi hesaplarından gelir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Saat iki buçuğu gösterdiğinde ikinci adımın neresindesin?",
    "intro": "Bir tarafta her tam saatte yeni bir kart açılıyor. Öbür tarafta bir ibre sürekli hareket ediyor. İki kayıt arasında durduğunda hangisinde yeni bir değer okumayı beklersin?",
    "lens": "Sol tarafta başlangıç kutusunu da say. Saat tam sayıları geçtiğinde kaç kutu doluyor? Sağdaki hareketi aynı aralıkta izle.",
    "practice": "Saat ile adımları ayır",
    "takeaway": "Haritada işlem sayısını, akışta geçen süreyi izle. Bir akışın iki örneği arasındaki gerçek değer doğrusal bir ortalamadan farklı olabilir."
  }
};
