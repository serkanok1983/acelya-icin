window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["lorenz-cekici2"] = {
  "moments": {
    "Yukarı geçiş": {
      "at": 50,
      "question": "Düzlem üç kez kesildi. Sağda neden iki nokta var?",
      "description": "Yaklaşık 0,302 ve 0,859 anlarında nokta düzlemi yukarı yönde geçti. Aralarındaki aşağı geçişi gri okta görüyorsun."
    },
    "Aşağı geçiş": {
      "at": 50,
      "question": "Ortadaki oku sağdaki halkayla nasıl eşleştirirsin?",
      "description": "Seçilen tek geçiş yaklaşık 0,590 anında. Öbür iki ok yukarıyı gösteriyor. Bir zaman birimi dolduğunda nokta düzlemin üstünde."
    }
  },
  "predict": "Başlangıçta düzlemin altında duran bir nokta ilk aşağı geçişini yapmadan kaç yukarı geçiş yapabilir?",
  "transfer": {
    "prompt": "Aynı dört sayıda düzlemi 28’e taşırsan sonuç değişir mi?",
    "answer": "Değişmez. 25 ve 26 yeni düzlemin altında, 29 ve 30 üstünde kalır. Yön sırası yine yukarı, aşağı, yukarı olur."
  },
  "slug": "lorenz-cekici2",
  "title": "Lorenz: Görüntüden Ölçüme",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir düzlemden üç kez geçen yörünge neden iki iz bırakır? Yükseklik çizgisi boyunca ilerleyip z = 27 çizgisini seçilen yönde kesen noktaları say.",
  "hook": "Bir düzlemden üç kez geçen yörünge neden iki iz bırakır? Bir asansörün hareketini kaydediyorsun. Sayaç yalnız yukarı giderken dördüncü kattan geçişleri yazıyor. Aynı katı toplam üç kez geçtiğinde iki kayıt görmen mümkün mü?",
  "bigIdea": "Bir kesit kaydı için hem bir düzlem hem bir yön seçeriz. Yörüngenin bu düzlemi seçtiğimiz yönde kestiği anda öteki iki koordinatı kaydederiz.",
  "story": [
    "Şeffaf bir levhayı yatay tut ve ışıklı bir noktanın levhanın iki yanında dolaştığını düşün. Üstten bakan kamera noktanın gölgesini kesintisiz çizer. Levhaya yerleştirdiğin algılayıcıysa nokta tam içinden geçtiğinde yanar. Bir de yön seçersen aşağı inen noktayı görmezden gelebilirsin. İki resmi aynı hareketten elde ettin. Hangisinden geçiş sırasını çıkarabilirsin?",
    "Buradaki ışık üç sayı taşıyor. Edward Lorenz’in 1963’te yayımladığı modelde biri akışkanın dolaşımını, diğer ikisi sıcaklık dağılımını anlatır. Bu üç sayının her an birlikte belirlediği noktalara <strong>faz uzayında</strong> bakıyoruz. Sağda işaretlenen her yeni nokta, değişkenlerden birinin önceden seçtiğimiz değere hangi koşullarda döndüğünü söylüyor.",
    "Poincaré kesiti, sürekli hareketi belirli bir yüzeyden geçiş anlarında kaydeder. Böylece bir zaman eğrisinden bir nokta dizisine geçilir. MIT'nin dönüş haritası dersinde de kullanılan bu düşünce, salınımlardan yürüyen robotlara kadar işe yarar: her anı saklamak yerine aynı tür olaya tekrar bakarsın. Ancak hangi yüzeyi ve hangi geçiş yönünü seçtiğin, topladığın verinin anlamını belirler."
  ],
  "core": [
    {
      "heading": "Bakış açısını ayır",
      "body": "Bir yörüngeyi farklı yönlerden çizerken koordinatlar değişmez. Bir çizimde iki izin kesişmesi de aynı duruma dönüldüğünü göstermez. Görünmeyen koordinat farklı olabilir.",
      "more": "Geçiş anında hangi bilgi eksik?",
      "further": [
        "<strong>Geçiş anında hangi bilgi eksik?</strong> (x, y, z) o anki durumu, üç türev bu durumun nasıl değiştiğini verir. Örneğin z = 27 olduğunda üçüncü denklem dz/dt = xy − 72 olur. O hâlde kâğıdındaki x ve y sayılarından bile geçişin yönünü denetleyebilirsin. Çarpım 72’yi aşıyorsa nokta yükseliyor. 72’nin altındaysa alçalıyor. Eşitlik anında tek başına bu işlem yönü söylemez.<br><br>Atölye yörüngeyi dördüncü mertebeden Runge–Kutta yöntemiyle (RK4) hesaplar. Kamera döndüğünde bu hesap sabit kalır. Zaman sürgüsüyle aynı izin başka bir anını seçebilirsin.",
        "dx/dt = 10(y − x)<br>dy/dt = x(28 − z) − y<br>dz/dt = xy − (8/3)z",
        "x, y, z ve t boyutsuzdur. Bir görüntüdeki piksel uzaklığını metre veya saniye diye okuyamazsın.",
        "<strong>İzdüşüm bir koordinatı saklar</strong> x–y grafiğinde aynı noktaya düşen iki durumun z değerleri farklı olabilir. Örneğin (1; 1; 1) ve (1; 1; 10), bu izdüşümde aynıdır. Kamerayı döndürmek derinliği başka bir yönde görünür yapar. Lorenz'in düzgün vektör alanı için bir başlangıç değer probleminin çözümü yerel olarak tektir: farklı yörüngeler tam faz uzayında kesişip sonra farklı yönlere ayrılamaz. Ekrandaki kesişme bu tekliği ihlal etmez. Küçük grafiklerin çizim ölçekleri de birbirinden bağımsızdır.",
        "π<sub>xy</sub>(x; y; z) = (x; y)",
        "İzdüşüm bilgi kaybettirir. Çizilen doğru parçaları da yalnız ardışık sayısal örnekleri birleştirir; tam çözümün biçimini aralarında kanıtlamaz."
      ]
    },
    {
      "heading": "Yönü belirle",
      "body": "Arka arkaya iki yükseklik kaydından ilki düzlemin altında, ikincisi üstündeyse arada bir yukarı geçiş vardır. Eşikte bir örnek varsa onu hangi aralığa yazacağını baştan belirle.",
      "more": "Kesit, düzlemin yönlü bölümüdür",
      "further": [
        "<strong>Kesit, düzlemin yönlü bölümüdür</strong> z = c düzlemindeki bir nokta hâlâ iki serbest koordinat taşır: x ve y. Yukarı geçiş için normal hız xy − βc pozitif, aşağı geçiş için negatif olmalıdır. Teğet temas bu deneyde geçiş sayılmaz. Ardışık kesit durumları arasında, yeniden dönen noktalar için iki boyutlu bir dönüş haritası kurulabilir. Sayfadaki (xₙ; xₙ₊₁) saçılımı bunun yalnız bir izdüşümüdür; y bilgisini attığı için tek değerli xₙ₊₁ = f(xₙ) fonksiyonu varsayamazsın.",
        "S₊ = {(x; y; c) : xy − βc > 0}<br>(xₙ; yₙ) → (xₙ₊₁; yₙ₊₁)",
        "n zaman adımı değil, saklanan geçişlerin sırasıdır. m nokta max(0, m − 1) ardışık çift verir; yeniden dönüş her kesit noktası için peşinen garanti değildir."
      ]
    },
    {
      "heading": "Ölçüyü incelt",
      "body": "İki örnek arasında yörünge düzlemi geçip geri dönebilir. Yalnız uçlara bakınca bu geçişler görünmez. Zaman adımını küçültüp geçiş sayısını karşılaştırarak hesabı denetleyebilirsin.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Olay, iki hesap adımının arasında olabilir</strong> Yukarı yönde z₀ < c ≤ z₁ bulunduğunda sayfa iki örnek arasında doğrusal ara değerleme yapar; x ve y'yi de aynı α ile hesaplar. Ardından normal hızın işaretini denetler. Bu, kesite en yakın zaman örneğini seçmekten farklıdır. Fakat RK4 kullanılması kesit noktasını otomatik olarak dördüncü mertebede doğru yapmaz: enine, teğetlikten uzak geçişlerde doğrusal ara değerleme genel olarak O(h²) hata ekler. Teğete yaklaşınca zaman hatası büyüyebilir; bir adım içindeki birden fazla geçişin hepsi yakalanmayabilir.",
        "α = (c − z₀)/(z₁ − z₀)<br>t<sub>geçiş</sub> ≈ t₀ + αh",
        "Kesitte h = 0,005 sabittir. İlk geçişleri atmak yerleşme veya istatistiksel yakınsama kanıtı değildir; ortalama dönüş aralığı da periyot değildir.",
        "<strong>Aynı son zamanı üç kez hesapla</strong> Euler her adımda başlangıç eğimini kullanır: uₖ₊₁ = uₖ + hF(uₖ). RK4 dört eğimin ağırlıklı birleşimini kullanır. Düzgün çözüm ve sabit son zaman için, yeterince küçük h'de ve yuvarlama baskın değilken, küresel hata Euler'de O(h), RK4'te O(h⁴) olur. u_h(T) − u(T) = C hᵖ + daha küçük terimler ve C ≠ 0 ise ardışık çözümler arasındaki farkların oranı 2ᵖ'ye yaklaşır. Ekrandaki oran, tablonun referansa uzaklıklarını bölerek hesaplanmaz; üç çözümün birbirine uzaklıklarını kullanır.",
        "d₁ = ‖u<sub>h</sub> − u<sub>h/2</sub>‖₂; d₂ = ‖u<sub>h/2</sub> − u<sub>h/4</sub>‖₂<br>d₁/d₂ → 2ᵖ",
        "Beklenen sınır Euler için 2, RK4 için 16'dır. Sonlu h'de tam eşitlik gerekmez; bu deney kesin hata sınırı, kaos kanıtı veya uzun zaman istatistiklerinin doğrulaması değildir.",
        "<strong>Aynı eksende tam çözüm, Euler ve RK4</strong>",
        "Adım boyunun etkisini tam çözümünü bildiğin bir örnekte ölç. (0, 0, 10) noktasından başla. β = 8/3 ve h = 0,005 için T = 1 anındaki Euler sonucunu gerçek z değeriyle karşılaştır. Adım çarpanları RK4’ün daha küçük hatasını nasıl açıklar? Tüm nicelikler boyutsuzdur.",
        "x = y = 0 değişmez olduğundan dz/dt = −βz kalır. Değişkenleri ayır: dz/z = −βdt. Başlangıcı kullanınca z(t) = 10 exp(−βt); z(1) ≈ 0,694834512228 çıkar.",
        "Adım sayısı N = T/h = 200. Euler'de zₖ₊₁ = (1 − βh)zₖ ve βh = 1/75. Böylece z₂₀₀ = 10(74/75)²⁰⁰ ≈ 0,682482104053 bulunur.",
        "Mutlak son nokta hatası |0,682482104053 − 0,694834512228| ≈ 0,012352408175'tir. x ve y sıfır kaldığı için bu, üç boyutlu Öklid hatasıyla aynıdır; tablodaki ilk Euler satırını verir.",
        "Doğrusal z' = −βz denklemine RK4 uygula. Bir adımın çarpanı R(q) = 1 + q + q²/2 + q³/6 + q⁴/24, q = −βh = −1/75'tir. 200 adım sonunda 10R(−1/75)²⁰⁰ ≈ 0,694834512721; hata yaklaşık 4,935 × 10⁻¹⁰ olur.",
        "h'yi yarılayınca Euler hatası yaklaşık 0,006176281231'e, RK4 hatası 3,067 × 10⁻¹¹'e iner. Bunlar tam referansa uzaklıklardır; ekrandaki d₁/d₂ kartları ise h, h/2, h/4 çözümlerinin birbirine uzaklıklarından ayrı hesaplanır.",
        "200 adım sonra son z değerinin hatası Euler’de yaklaşık 0,01235, dördüncü dereceden Runge–Kutta’da 4,935 × 10⁻¹⁰ olur. Bu başlangıçta x ve y hep sıfır kaldığından z için kesin üstel çözümü biliyoruz. Böylece iki yöntemi, sonucu önceden bilinen bir hareket üzerinde sınayabiliyoruz."
      ]
    }
  ],
  "lab": {
    "intro": "Aynı yörüngede kamerayı, geçiş yönünü ve hesap adımını ayrı değiştir.",
    "experiments": [
      {
        "title": "Kamerayı çevir",
        "predict": "Görüntü değişince kaydedilen üç sayı da değişir mi?",
        "do": "1 · Faz uzayı bölümünde Sıfırla'ya bas. Hesaplanan süre T = 40, Seçilen zaman t = 10,00 kalsın. Önce x–z görünümü, sonra x–y görünümü düğmesine bas; Dönme açısı ve Bakış eğimi kaydırıcılarını da değiştir. Son olarak t'yi 0 yap.",
        "observe": "t = 10’da kartta (−4,903, −3,744, 24,691) değerlerini ve 8.000 hesap adımını görürsün. Kamerayı çevirdiğinde siluet değişir, karttaki üç değer yerinde kalır. Şimdi zamanı başa sar. Seçili konum (1, 1, 1) olurken 40 birimlik izin tümü görünür.",
        "explain": "Kamera koordinatları çizim için dönüştürür; denklemi yeniden tanımlamaz. Zaman seçimi bir örneği işaretler, geçmişi silmez. 8000 adım, 40/0,005 hesabıdır; başlangıç örneğiyle birlikte 8001 nokta saklanır.",
        "id": "deney-kamera-mi-degisti-durum-mu"
      },
      {
        "title": "Kayıtları ayır",
        "predict": "İlk geçişleri atmak saklanan sayıyı nasıl değiştirir?",
        "do": "2 · Poincaré kesiti bölümünde Sıfırla'ya bas: c = 27, Yukarı, T = 120, ilk 10 geçiş atılsın. Sayıları kaydet. Geçiş yönü'nü Aşağı yapıp karşılaştır. Sonra yeniden Sıfırla ve Yüksek kesit: c = 60 düğmesine bas.",
        "observe": "Yukarıda Bulunan / atılan / saklanan = 166 / 10 / 156; ardışık çift 155, ortalama aralık 0,7323'tür. Son geçiş t = 119,9971 ve (−13,346; −18,627; 27,000); normal hız 176,604'tür. Aşağı yönde 165 / 10 / 155 ve 154 çift, ortalama 0,7321 görülür. c = 60'ta bu 0–120 penceresinde geçiş yoktur; son geçiş ve ortalama aralık çizgiyle gösterilir.",
        "explain": "Yön seçimi farklı olayları toplar; sonlu zaman penceresinde yukarı ve aşağı sayıları eşit olmak zorunda değildir. 156 noktayı sırayla eşlemek 155 çift verir. Sıfır olay, seçilen hesap aralığının sonucudur. Geçişler bağımsız rastgele örnekler olmadığı için ortalama aralığı bir güven aralığı ya da yörüngenin periyodu diye sunamayız.",
        "id": "deney-bir-duzlemden-kac-kez-gecildi"
      },
      {
        "title": "Adımı küçült",
        "predict": "RK4 hesabında adımı yarıya indirince kısa süredeki hata hangi oranda değişir?",
        "do": "3 · Hesaba güven bölümünde Sıfırla'ya bas: başlangıç (1; 1; 1), T = 1, en büyük h = 0,005. Üç tablo satırını ve d₁/d₂ kartlarını oku. Son zaman T'yi 0,5 yapıp RK4 oranını yeniden kontrol et.",
        "observe": "T = 1'de h, h/2, h/4 için RK4'ün ince referansa uzaklıkları yaklaşık 2,534 × 10⁻⁶; 1,717 × 10⁻⁷; 1,351 × 10⁻⁸'dir. Euler uzaklıkları 4,609; 2,040; 0,9670 olur. Oran kartları Euler için 2,393 / 2, RK4 için 15,294 / 16 gösterir. T = 0,5'te RK4 oranı 16,335'tir.",
        "explain": "Bu oranlar sabit kısa son zamanda h küçülmesinin etkisini araştırır. Genel başlangıçta referans da h/32 ile hesaplanmış RK4 yaklaşımıdır; tablo kesin hata değildir. Varsayılanda h/16 ve h/32 referansları arasındaki yaklaşık 5,869 × 10⁻¹¹ fark, onların yakınlığını gösterir; bir üst hata sınırı vermez. Eşit h, eşit maliyet de değildir: Euler adım başına bir, RK4 dört türev değerlendirmesi yapar.",
        "id": "deney-rk4-icin-neden-yaklasik-16"
      },
      {
        "title": "Bilinen sonucu kullan",
        "predict": "Başlangıçta iki yatay değer sıfırsa süre sonunda yükseklik nasıl değişir?",
        "do": "3 · Hesaba güven bölümünde önce Sıfırla, sonra Tam çözümü sına düğmesine bas. Başlangıç (0; 0; 10), T = 1 ve h = 0,005 olur. Referansı, tabloyu ve oranları incele; aşağıdaki çözümlü örnekle karşılaştır.",
        "observe": "Tam son durum (0; 0; 0,6948345122…) olup kartta (0,000; 0,000; 0,695) görünür. Euler hatası üç adım boyunda yaklaşık 0,01235; 0,006176; 0,003088, RK4 hatası 4,935 × 10⁻¹⁰; 3,067 × 10⁻¹¹; 1,914 × 10⁻¹² olur. Oranlar 2,000 ve 16,093'e yuvarlanır.",
        "explain": "İlk iki denklem bu eksende sıfırdır; üçüncü denklem dz/dt = −(8/3)z'ye iner. Referans artık başka bir sayısal yörünge değil, üstel fonksiyonla bilinen tam çözümdür; değerlendirmesi yine kayan noktayla yapılır. Kaotik parametrelerde böyle özel, kaotik olmayan çözümler bulunabilir. Bu eksenin sönmesi, genel başlangıçların da orijine gittiğini göstermez.",
        "id": "deney-tam-cozumle-hesap-makinesini-sina"
      }
    ]
  },
  "wow": [
    {
      "title": "Tek geçişten bir ikincisini üret",
      "body": "İlk yukarı geçişte x ≈ 16,89 ve y ≈ 27,16. İkisinin de işaretini değiştir. Çarpım hâlâ 72’den büyük. Bulduğun nokta, başlangıcı (−1, −1, 1) olan eş yörüngenin yukarı geçişine ait. İlk yörüngenin oraya da uğrayacağını bundan çıkaramazsın."
    },
    {
      "title": "Hacim küçülürken uzaklık büyüyebilir",
      "body": "Vektör alanının diverjansı −10 − 1 − 8/3 = −41/3'tür. Tam akışın taşıdığı küçük bir faz hacmi V(t) = V(0) exp(−41t/3) ile küçülür. Bu, üç yöndeki toplam hacim değişimidir; her yöndeki uzaklığın küçüldüğü anlamına gelmez. Bir yönde gerilme, öteki yönlerdeki daha güçlü sıkışmayla birlikte olabilir. Bu sonuç denklemlerden çıkar; sayfa hacmi ölçmez."
    },
    {
      "title": "Üç denklemin içinde çözülebilen bir doğru",
      "body": "x = y = 0 doğrusu değişmezdir. z(0) = 10 için bir boyutsuz zaman sonra z yaklaşık 0,694835 olur; çözüm sonsuz zamanda sıfıra yaklaşır. Buna rağmen ρ = 28'de orijin kararsızdır: x–y doğrultularındaki lineerleştirmenin karakteristik denklemi λ² + 11λ − 270 = 0, bir pozitif kök taşır. Bir doğru boyunca çekilmek, bütün yönlerden kararlı olmak değildir."
    }
  ],
  "worked": {
    "title": "Dört ölçümden kaç iz çıkar?",
    "prompt": "Düzlem 27’de. Sırayla 25, 30, 26, 29 değerlerini ölçtün. Doğrusal geçiş varsayımıyla kaç kayıt var?",
    "steps": [
      "25’ten 30’a geçerken bir yukarı kesişim olur.",
      "30’dan 26’ya geçerken bir aşağı kesişim var.",
      "26’dan 29’a çıkarken ikinci yukarı kayıt oluşur."
    ],
    "result": "Üç kesişimin ikisi yukarı, biri aşağı yönlüdür."
  },
  "misconceptions": [
    {
      "myth": "Kelebek resmi uzayda uçan bir parçacığın yoludur.",
      "truth": "Eksenler durum değişkenleridir: akış ve sıcaklık alanının kiplerini temsil eder. Hepsi boyutsuzdur. Kamera yalnız bu faz uzayı verisinin çizimini değiştirir."
    },
    {
      "myth": "xₙ → xₙ₊₁ grafiği mutlaka tek değişkenli bir fonksiyondur.",
      "truth": "Kesit durumu x ve y gerektirir. y'yi çizimden çıkarmak, bir sonraki x'i yalnız önceki x'in belirlediğini kanıtlamaz. Köşegene yakın bir çift de bütün durumun döndüğünü veya yörüngenin periyodik olduğunu göstermez."
    },
    {
      "myth": "RK4 oranı 16 çıkmadıysa algoritma yanlıştır.",
      "truth": "16, baskın dördüncü mertebe hata teriminin geçerli olduğu küçük adım sınırıdır. Sabit sonlu h'de yüksek mertebeli terimler ve yuvarlama etkili olabilir. h ve T'yi değiştirerek araştırmak gerekir; tek oran yöntem mertebesini belirlemez."
    },
    {
      "myth": "İnce iki hesap anlaşıyorsa uzun yörünge kesin doğrudur.",
      "truth": "Yakın iki yaklaşık sonuç bir hata garantisi değildir. Uzun zaman noktasal doğruluk, kesit istatistikleri ve geometrik görünüm ayrı sorulardır. Sayfa bunları tek bir doğruluk iddiasına birleştirmez."
    }
  ],
  "glossary": [
    {
      "term": "Faz uzayı",
      "definition": "Her noktası sistemin bütün durum değişkenlerini birlikte belirten uzay; burada üç boyutlu (x; y; z)."
    },
    {
      "term": "İzdüşüm",
      "definition": "Bir uzayı daha az koordinatla gösterme işlemi; farklı durumlar aynı ekran noktasına düşebilir."
    },
    {
      "term": "Poincaré kesiti",
      "definition": "Akışa enine seçilen yüzey bölümü; bu laboratuvarda z = c üzerinde normal hızın seçilen işareti taşıdığı noktalar."
    },
    {
      "term": "Dönüş haritası",
      "definition": "Bir kesit durumunu, yeniden dönüyorsa aynı yönlü kesitteki bir sonraki durumuna götüren kural."
    },
    {
      "term": "Doğrusal ara değerleme",
      "definition": "İki örnek arasındaki değeri doğru parçasıyla kestirme; burada geçiş zamanı ve konumu için kullanılır."
    },
    {
      "term": "Küresel hata mertebesi",
      "definition": "Sabit son zamanda adım h küçülürken sayısal hatanın başlıca hangi h kuvveti gibi azaldığı."
    },
    {
      "term": "Değişmez küme",
      "definition": "Tam çözümün, içinde başlayınca içinde kaldığı küme; x = y = 0 ekseni burada bir örnektir."
    },
    {
      "term": "Diverjans",
      "definition": "Vektör alanının yerel hacim değişimini belirleyen türev toplamı; uzaklık değişimiyle aynı şey değildir."
    }
  ],
  "bridge": {
    "heading": "Diferansiyel denklemlerden sayısal analize",
    "body": [
      "Diferansiyel Denklemler dersinde çözümün varlığı ve tekliği, denge noktaları, lineerleştirme ve değişmez kümeler bu laboratuvarın dilini kurar. Dinamik Sistemler dersinde akış Φₜ ve kesit S kullanılır: dönüş süresi τ(s) tanımlıysa P(s) = Φ<sub>τ(s)</sub>(s). Üç boyutlu akışın enine kesiti iki boyutludur. Yerel dönüş haritasının türevi kararlılık hakkında bilgi verir; yalnız (xₙ; xₙ₊₁) çiziminden bu iki boyutlu türevi çıkaramazsın.",
      "Sayısal Analiz dersinde ise ayrıklaştırma, yuvarlama ve olay bulma hataları ayrılır. Aynı sabit T'de h, h/2, h/4 hesapları yakınsama mertebesini sınamaya yardım eder; tam eksen çözümü bağımsız bir karşılaştırma sağlar. Kesit için zaman aralığını daraltan olay çözücüleri ve daha yüksek dereceli ara değerleme ayrıca incelenir. Uzun zamanlı kaotik bir hesapta tek bir noktanın doğruluğu ile bir dağılımın doğruluğu ayrı araştırmalardır; ikincisi için de yalnız güzel bir resim yeterli olmaz."
    ],
    "topics": [
      "Başlangıç değer problemi",
      "Çözümün tekliği",
      "Lineerleştirme",
      "Poincaré dönüş haritası",
      "Runge–Kutta yöntemleri",
      "Olay bulma ve yakınsama"
    ]
  },
  "quiz": [
    {
      "question": "Aşağıdan başlayan yol yukarı geçip aşağı dönüyor. Yalnız yukarı kaydında kaç iz kalır?",
      "options": [
        "İki iz",
        "Üç iz",
        "Bir iz",
        "Hiç iz"
      ],
      "answer": 2,
      "explanation": "İki kesişimden yalnız ilki yukarı yönlüdür."
    },
    {
      "question": "Bir kesitte 166 yönlü geçiş bulundu; ilk 30'u atıldı. Alt grafikte kaç ardışık (xₙ; xₙ₊₁) çifti kalır?",
      "options": [
        "166",
        "136",
        "135",
        "30"
      ],
      "answer": 2,
      "explanation": "136 nokta kalır. Sıradaki her komşu çifti bir kez eşlediğin için 135 çift vardır. Son noktayı ilkine bağlamak kapalı ve periyodik bir dizi varsayardı; sayfa bunu yapmaz."
    },
    {
      "question": "Sabit kısa T'de u<sub>h</sub> − u = C h⁴ + daha küçük terimler, C ≠ 0 ve yuvarlama ihmal edilebilir olsun. ‖u<sub>h</sub> − u<sub>h/2</sub>‖ / ‖u<sub>h/2</sub> − u<sub>h/4</sub>‖ neye yaklaşır?",
      "options": [
        "2'ye",
        "4'e",
        "16'ya",
        "Her zaman tam sıfıra"
      ],
      "answer": 2,
      "explanation": "İlk farkın baskın terimi C h⁴(1 − 1/16), ikincininki C(h/2)⁴(1 − 1/16)'dır. Normların oranında ortak çarpanlar gider ve 16 kalır. Varsayımlar sonlu bir ayarda tam 16 görülmesini veya uzun zaman için hata garantisini gerektirmez."
    }
  ],
  "next": [
    {
      "href": "lorenz-cekici.html",
      "title": "Lorenz: Başlangıç ve Duyarlılık",
      "why": "Parametreleri, yakın başlangıçları ve sonlu zaman duyarlılığını ayrı deneylerle incele."
    },
    {
      "href": "mandelbrot+lorenz.html",
      "title": "Harita ve Akış",
      "why": "Ayrık bir güncelleme ile sürekli bir türevin neden farklı nesneler olduğunu karşılaştır."
    },
    {
      "href": "cift-sarkac.html",
      "title": "Çift Sarkaç",
      "why": "Faz uzayı ve başlangıç koşulu fikirlerini mekanik bir sistemle ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Edward N. Lorenz · Deterministic Nonperiodic Flow (1963)",
      "url": "https://people.ucsc.edu/~rmont/classes/chao/2013/Orig_Papers/Lorentz_EN.pdf",
      "note": "Özgün makale; §5–7'de konveksiyon denklemleri, denge analizi ve sayısal sonuçlar. Journal of the Atmospheric Sciences 20, 130–141; UCSC kopyası."
    },
    {
      "title": "MIT · Russ Tedrake, Underactuated Robotics: Poincaré Maps",
      "url": "https://underactuated.mit.edu/simple_legs.html",
      "note": "Enine kesit, dönüş süresi ve haritası; kesit boyutu ile periyodik hareketin kararlılığı arasındaki bağlantı. Bu sayfanın x koordinatlarını tek başına kullanmak için ek bir indirgeme gerekçesi gerekir."
    },
    {
      "title": "Cleve Moler · Numerical Computing with MATLAB, Ordinary Differential Equations",
      "url": "https://www.mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/odes.pdf",
      "note": "§7.4: Euler, klasik dört aşamalı RK4 ve adım yarılama; klasik RK4 tek başına bir hata kestirimi üretmez. Lorenz modeli ve sayısal çözüm örnekleri de bulunur."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir düzlemden üç kez geçen yörünge neden iki iz bırakır?",
    "intro": "Bir asansörün hareketini kaydediyorsun. Sayaç yalnız yukarı giderken dördüncü kattan geçişleri yazıyor. Aynı katı toplam üç kez geçtiğinde iki kayıt görmen mümkün mü?",
    "lens": "Soldaki okları sırayla oku. Her okla sağda bir nokta oluşuyor mu? İkinci denemede hangi okların izlendiğine bak.",
    "practice": "Yönlü geçişleri say",
    "takeaway": "Yalnız yukarı geçişleri kaydettiğinde iki kayıt arasındaki süre bir sabit değildir. Yönleri ayrı saymak aynı geçişi iki kez yazmayı önler."
  }
};
