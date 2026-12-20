window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mantik-devresi"] = {
  "predict": "A doluyken B’yi bu konuma getirirsen üst ve alt lambalar sırayla hangi iki biti gösterir? Bu kaç kuş demek?",
  "transfer": {
    "prompt": "İki oyuncunun düğmesine aynı anda basıldığı an hakem masasında bir ışık yanacak. Oyuncular ellerini çekse bile hakem ışığı görebilmeli. Hangi kapıyı nereye bağlar, yeni turu nasıl başlatırsın?",
    "answer": "İki düğmeyi AND girişlerine bağlarım. Çıkış 1 olduğunda belleği kurarım. Düğmeler bırakılınca AND çıkışı 0’a döner ama bellek 1 kalır. İki düğme de bırakılmışken hakem belleği sıfırlayıp yeni turu başlatabilir."
  },
  "slug": "mantik-devresi",
  "title": "Mantık Devresi: Kapılardan Hesaplamaya",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İki tünekteki kuşları iki lambayla say. Bir kuş uçunca hangi bilginin kaybolduğunu gör ve bunu saklayacak bir devre kur.",
  "hook": "İki kuş da uçup gittikten sonra, bir ara yan yana konduklarını nasıl anlarsın? Kuş gözlem evinde iki tünek var. Her biri bir kuş alıyor. Görevlinin iki sorusu var. Şu an kaç kuş var? Bugün ikisi birden hiç doldu mu? Aynı iki algılayıcıyla işe başla.",
  "bigIdea": "Şu an çektiğin fotoğraftan kaç kuş olduğunu sayabilirsin. Sabah tüneklerin birlikte dolup dolmadığını ise bu kareden anlayamazsın. Şimdiki sayıyı <strong>iki kapı</strong> hesaplar. Gün içinde bir çift görülüp görülmediğini <strong>bir bellek biti</strong> saklayabilir.",
  "story": [
    "George Boole 1815'te İngiltere'nin Lincoln kentinde bir ayakkabıcının oğlu olarak doğdu; üniversitede hiç okumadı, dilleri ve matematiği büyük ölçüde kendi başına öğrendi, on altı yaşında öğretmenlik yaparak ailesini geçindirdi. 1847'de <em>The Mathematical Analysis of Logic</em>, 1854'te <em>An Investigation of the Laws of Thought</em> adlı kitaplarında garip bir cebir önerdi: değişkenler yalnızca 0 ya da 1 olabiliyor, x·x = x oluyor, 've' çarpma gibi, 'veya' toplama gibi davranıyordu. Boole bunu düşüncenin yasalarını yazmak için yapmıştı; aklında devre diye bir şey yoktu. 1849'da Cork'taki Queen's College'ın ilk matematik profesörü oldu; 1864'te, 49 yaşında, yağmur altında derse yürüdükten sonra hastalanıp öldü. Cebri yaklaşık seksen yıl boyunca daha çok mantıkçıların ve matematikçilerin konusu olarak kaldı.",
    "1937'de MIT'de yüksek lisans yapan 21 yaşındaki Claude Shannon, Vannevar Bush'un diferansiyel analizörüne, onun röleli denetim devresine bakıyordu. Röle, bir elektromıknatısın çektiği anahtardır: akım var ya da yok, kontak kapalı ya da açık. Shannon lisansta gördüğü Boole cebrini hatırladı ve iki şeyin aynı olduğunu fark etti: seri bağlı iki anahtar 'VE', paralel bağlı iki anahtar 'VEYA' demekti. Tezi <em>A Symbolic Analysis of Relay and Switching Circuits</em> 1938'de yayımlandı ve devre tasarımını deneme yanılmadan cebire çevirdi: artık bir devreyi önce kâğıtta sadeleştirip sonra kurabiliyordun. Fikir havadaydı: Japonya'da Akira Nakashima ve Sovyetler Birliği'nde Viktor Şestakov da aynı yıllarda, birbirinden bağımsız olarak anahtarlama devrelerini Boole cebriyle yazmaya girişmişti; dünyaya yayılan ise Shannon'ın tezi oldu. Yine o yıllarda Berlin'de Konrad Zuse, Shannon'dan habersiz, yaklaşık 2600 röleyle çalışan Z3'ü kurdu (1941); saniyede 5–10 vuruşluk saatiyle bu makine, programla yönetilen ilk bilgisayarlardan biriydi.",
    "Röle yavaş ve gürültülüydü. 1947'de Bell Laboratuvarları'nda transistör bulundu; 1958'de Texas Instruments'ta Jack Kilby bir transistörü, dirençleri ve kondansatörü tek bir germanyum parçasının üstünde birleştirerek ilk tümleşik devreyi yaptı ve 2000 Nobel Fizik Ödülü'nü paylaştı. 1960'larda MIT Instrumentation Laboratory, Apollo Yönlendirme Bilgisayarı'nın mantığını neredeyse bütünüyle tek tür çipten kurdu: yaklaşık 2800 entegre, hemen hepsi içinde iki tane üç girişli NOR kapısı taşıyan aynı parça. 1971'de Intel 4004 işlemcisinde 2300 transistör vardı; 2020'de Apple M1'de 16 milyar. Aradaki fark yedi milyon kat, ama ilke aynı: Devre kurucu sekmesinde tek tek yerleştirdiğin kapılar, yalnızca çok daha küçük ve çok daha hızlı."
  ],
  "core": [
    {
      "heading": "Dört fotoğrafı sırala",
      "body": "A ve B için boşsa 0, doluysa 1 yaz. Sırayla 00, 01, 10 ve 11 görebilirsin. Bunların yanına kuş sayılarını yazınca 0, 1, 1, 2 elde edersin. Her olasılığın karşılığını gösteren bu liste bir <strong>doğruluk tablosudur</strong>.",
      "formula": "A ⊕ B = Σm(1, 2) = ¬A·B + A·¬B   ·   satır sayısı = 2<sup>n</sup>",
      "formulaNote": "Satır numarası, en soldaki değişken en anlamlı bit sayılarak okunur: A = 0, B = 1 satırı 1, A = 1, B = 0 satırı 2'dir. Boole cebrinde 1 + 1 = 1'dir; + işareti 'veya' demektir.",
      "more": "Tablodan Boole ifadesine",
      "further": [
        "Bir devreyi tanımlayan şey çizimi ya da formülü değil, <strong>doğruluk tablosudur</strong>: her giriş birleşimi için çıkışın ne olduğu. n girişle 2<sup>n</sup> satır vardır; iki girişte dört satırın her birine 0 ya da 1 yazılabildiğine göre olası işlev sayısı 2⁴ = 16'dır. AND, OR, XOR ve bunların tersleri olan NAND, NOR, XNOR bu on altının en kullanışlı altısıdır. Aynı tabloyu veren ifade ise sonsuz sayıdadır; bu yüzden tablonun kendisinden okunan bir <em>kimlik</em> işe yarar. Tablonun tek bir satırında 1 veren çarpıma <strong>minterim</strong> denir; çıkışın 1 olduğu satırların minterimlerini toplarsan işlevin kanonik biçimini elde edersin ve onu kısaca satır numaralarıyla yazarsın. İlk sekme açılışta ¬(A·B) ile ¬A + ¬B'yi karşılaştırır ve ikisi için de aynı listeyi verir: Σm(0, 1, 2) = ΠM(3). İki ifadenin özdeş olup olmadığını anlamanın en dürüst yolu da budur: bütün satırları denemek. Dört değişkende 16 satır vardır ve hepsi denenebildiği için sonuç bir örnekleme değil, kanıttır. Aynı yöntem 64 girişli bir toplayıcıda işlemez; satır sayısı her yeni girişle ikiye katlanır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki lambaya iki görev ver",
      "body": "Üst lamba için “İkisi de dolu mu?” diye sor. Bu <strong>AND</strong> kapısının kuralı. Alt lamba için “Yalnız biri mi dolu?” diye sor. Bu da <strong>XOR</strong>. Kuş sayısını bulmak için üst lambanın değerini ikiyle çarpıp alt lambanın değerini ekle.",
      "formula": "¬(A·B) = ¬A + ¬B    ¬(A + B) = ¬A·¬B",
      "formulaNote": "İlk sekmedeki De Morgan 1 ve De Morgan 2 düğmeleri iki yanı tabloda karşılaştırır: 4 / 4. İkinci sekmedeki 'Dört NAND ile XOR' hazır devresi XOR'u yalnız NAND'dan kurar ve hedefle 4 / 4 uyuşur.",
      "more": "Aynı kararı başka kapılarla vermek",
      "further": [
        "Augustus De Morgan'ın (1806–1871) iki yasası, değil işaretini bir çarpımın içine taşırken çarpımı toplama, toplamı çarpıma çevirir. Bu, NAND'ı özel yapar: aynı kapı hem 'A ve B'nin değili' hem de 'A'nın değili veya B'nin değili'dir. İki girişini birbirine bağlarsan NOT olur; arkasına bir NOT koyarsan AND; girişlerine birer NOT koyarsan OR. Bu üçü neden her şeye yeter? Çünkü her doğruluk tablosu, çıkışın 1 olduğu satırların minterimleri AND ile yazılıp hepsinin OR'lanmasıyla kurulabilir; bu iş yalnızca AND, OR ve NOT ister. Yani yalnızca NAND'larla her tablo, dolayısıyla geri beslemesiz her devre kurulur; buna <strong>işlevsel tamlık</strong> denir ve NOR da tek başına aynı güce sahiptir. Charles Sanders Peirce bunu 1880 dolaylarında fark etmiş ama yayımlamamıştı; Henry Sheffer 1913'te yayımladı ve NAND'ın cebirdeki simgesi bugün 'Sheffer çizgisi' diye anılır. Fabrikalar da NAND'ı sever: CMOS teknolojisinde iki girişli bir NAND 4 transistördür, AND ise NAND artı NOT, yani 6."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi bilgiyi silebilirsin?",
      "body": "Bir sütuna da havanın güneşli olup olmadığını yaz. Aynı iki tünek için güneşli ve bulutlu hava aynı sonucu veriyorsa sayımda bu sütuna ihtiyacın yok. Karnaugh haritasında böyle çiftleri yan yana getirip bir değişkeni elersin.",
      "formula": "X·Y + X·¬Y = X·(Y + ¬Y) = X   ·   2<sup>k</sup> hücrelik grup → n − k harfli terim",
      "formulaNote": "Sınırı da sayfada görürsün: 'Dama tahtası' haritasında hiçbir 1'in komşusu yoktur ve kapı girişi 44 → 44 kalır. O işlev dört girişin XOR'udur; iki düzeyli çarpımlar toplamı XOR'u göremez, sayfanın maliyet ölçüsü de çok düzeyli çözümleri saymaz.",
      "more": "Karnaugh haritasında komşuluk",
      "further": [
        "Sadeleştirmenin bütün sırrı tek satırlık bir özdeşliktir: X·Y + X·¬Y = X. İki çarpım yalnızca bir değişkende ayrılıyorsa o değişken düşer. <strong>Karnaugh haritası</strong> (Maurice Karnaugh, 1953) bu çiftleri göze görünür kılar: satır ve sütunlar 00, 01, 11, 10 sırasıyla, yani Gray koduyla dizilir; böylece yan yana duran iki hücre her zaman tek bitte ayrılır, haritanın karşılıklı kenarları da komşudur. İki hücrelik grup bir değişkeni, dört hücrelik grup iki değişkeni, sekiz hücrelik grup üçünü siler. Daha büyük bir gruba katılamayan gruplara <strong>asal implikant</strong> denir; iş, 1'lerin hepsini en az sayıda asalla örtmektir. Değeri hiç sorulmayacak girişler <strong>önemsiz</strong> (X) diye işaretlenir ve grubu büyütmek için bedava kullanılır. Üçüncü sekmenin açılış haritası bunun güzel bir örneğidir: yedi parçalı göstergenin a parçası 0, 2, 3, 5, 6, 7, 8, 9 rakamlarında yanar, 10–15 girişleri hiç gelmez. Sekiz minterimin toplamı 44 kapı girişi isterken sadeleşmiş F = C + A + ¬B·¬D + B·D yalnızca 12 ister; ¬B·¬D grubu haritanın dört köşesidir. Sayfa bu işi elle değil, Quine–McCluskey yöntemiyle yapar: bütün asalları bulur, en küçük örtüyü kesin aramayla seçer ve sonucu tabloyla satır satır karşılaştırır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki yolu birlikte izle",
      "body": "A ve B’den gelen kabloların her biri iki kapıya ayrılıyor. Üstteki kapı eldeyi, alttaki toplam bitini veriyor. Buna <strong>yarım toplayıcı</strong> denir. Gerçek bir devrede kapıların çıkışları farklı anlarda değişebilir. İki biti de okumadan önce son değişimin bitmesini bekle.",
      "formula": "T<sub>dalgalı</sub> = max(2N + k, 2N − 2 + 2k)·τ   ·   T<sub>öngörülü, 4 bit</sub> = (2k + 2)·τ",
      "formulaNote": "k = 1, N = 4 için 9τ ve 4τ. Sayfadaki τ = 10 ns bir öğretim değeridir; model beş girişli kapıyı da τ sayar, bu iyimserdir. Gerçekte geniş kapı yavaştır ve büyük toplayıcılar öngörüyü 4 bitlik öbekler hâlinde kademelendirir.",
      "more": "Elde gecikmesi ve sekiz bitlik bir örnek",
      "further": [
        "İkilik sayılarda tek basamağı toplamak dört durumdur: 0+0=0, 0+1=1, 1+0=1, 1+1=10. Toplam basamağı tam olarak XOR'un tablosudur, elde basamağı ise AND'in; bu çifte <strong>yarım toplayıcı</strong> denir. Bir önceki basamaktan gelen eldeyi de alan <strong>tam toplayıcı</strong> beş kapıdır: P = A ⊕ B, G = A·B, T = P·C, C' = G + T, S = P ⊕ C. N tanesini zincirlediğinde elde bir basamaktan ötekine dalga gibi yürür; adı da buradan gelir: dalgalı elde toplayıcısı. Bedeli zamandır. Her kapı sonucunu bir τ gecikmesiyle verir; elde her blokta bir VE ve bir VEYA kapısından geçer, yani blok başına 2τ öder, en başta P'nin hazırlanması için bir XOR gecikmesi daha gerekir. XOR'un gecikmesi kτ ise en kötü durumda son elde (2N + k)τ, son toplam biti (2N − 2 + 2k)τ sonra oturur. Dördüncü sekme bu formülü, giriş değişimlerini tek tek benzeterek ölçtüğü en kötü durumla yan yana koyar (4 bite kadar hepsini, daha fazlasında bir örneklemi dener). <strong>Elde öngörülü</strong> yapı ise her eldeyi P ve G sinyallerinden iki kapı düzeyinde doğrudan hesaplar; gecikme bit sayısıyla büyümez, karşılığında daha çok ve daha geniş kapı ister: 4 bitte 20 yerine 26 kapı, 40 yerine 68 kapı girişi.",
        "<strong>Sekiz bitlik toplayıcı bir saat vuruşuna sığar mı?</strong> Sekiz bitlik bir dalgalı elde toplayıcı, beş kapılı tam toplayıcılardan kurulmuş: P = A ⊕ B, G = A·B, T = P·C, C' = G + T, S = P ⊕ C. VE ve VEYA kapıları τ = 10 ns, XOR kapıları 2τ = 20 ns gecikiyor (öğretim değerleri; k = 2). Girişler t = 0'da değişiyor. (a) Son elde C₈ ve son toplam biti S₇ en geç ne zaman oturur? (b) Çıkışı bir yazmaç yakalayacaksa saat en çok hangi frekansta çalışabilir? (c) XOR'lar da τ gecikseydi ne değişirdi? (d) Dört bitte elde öngörülü yapı ne kazandırır?",
        "Hazırlık sinyalleri: G = A·B bir VE kapısıdır, τ = 10 ns'de hazırdır. P = A ⊕ B bir XOR'dur, kτ = 2τ = 20 ns'de hazırdır. Bunlar bütün bloklarda aynı anda, birbirini beklemeden oluşur.",
        "Elde yolu: ilk blokta T = P·C₀ için P beklenir, sonra bir VE (τ), sonra C₁ = G + T için bir VEYA (τ): C₁ = (k + 2)τ = 4τ = 40 ns. Sonraki her blokta P ve G çoktan hazırdır; elde yalnızca bir VE ve bir VEYA'dan geçer, yani blok başına 2τ eklenir: C₂ = 6τ, C₃ = 8τ, …, C<sub>N</sub> = (2N + k)τ. N = 8 için C₈ = (16 + 2)τ = 18τ = 180 ns.",
        "Toplam yolu: S₇ = P₇ ⊕ C₇. C₇ = (2·7 + 2)τ = 16τ'da gelir, üstüne bir XOR (2τ) biner: S₇ = (2N − 2 + 2k)τ = 18τ = 180 ns. İki yol bu kez berabere kalır; T = max(2N + k, 2N − 2 + 2k)·τ = 18τ = 180 ns.",
        "Saat: yazmacın doğru değeri yakalaması için periyot en az bu kadar olmalıdır. Kurulum süresi ve flip-flop'un kendi gecikmesi yok sayılırsa f ≤ 1/T = 1/(180 × 10⁻⁹ s) ≈ 5,56 × 10⁶ Hz = 5,56 MHz. Bu payları eklemek sınırı yalnızca aşağı çeker.",
        "XOR'lar τ gecikseydi (k = 1): C₈ = (16 + 1)τ = 17τ = 170 ns, S₇ = (16 − 2 + 2)τ = 16τ = 160 ns; kritik yol elde çıkışıdır, T = 170 ns ve f ≤ 5,88 MHz. Dört bitte, k = 2 ile: dalgalı yapı max(10, 10)τ = 10τ = 100 ns, elde öngörülü yapı (2k + 2)τ = 6τ = 60 ns; XOR ile P (2τ), iki kapı düzeyinde elde (2τ), XOR ile toplam (2τ).",
        "Sekiz bitte k = 2 durumunda yerleşme süresi 18τ = 180 ns, k = 1 durumunda 17τ = 170 ns’dir. 180 nanosaniyenin tersi yaklaşık 5,56 MHz verir. Bu yalnız toplayıcının gecikmesinden türetilen üst sınırdır. Bir yazmacın kurulum süresi hesaba eklenirse gerekli saat periyodu uzar. Dört bitlik elde öngörülü öğretim devresi 6τ’da yerleşir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dünü bugünden ayır",
      "body": "İki tünek de boşken bir çift az önce uçmuş olabilir. Belki de sabahtan beri hiç kuş gelmedi. İki öyküde de giriş 00. Çifti gördüğünde 1 olan ve sıfırlanana kadar bunu koruyan bir <strong>kilit</strong> bu öyküleri ayırır.",
      "formula": "Q = ¬(R + Qn),  Qn = ¬(S + Q)   ·   T<sub>saat</sub> ≥ T<sub>mantık</sub> + t<sub>k</sub>",
      "formulaNote": "S = 1 kurar, R = 1 sıfırlar, ikisi 0 iken tutar; S = R = 1 iki çıkışı da 0 yapar (yasak durum). Saat koşulunda gerçek tasarım flip-flop'un çıkış gecikmesini de ekler ve kenardan sonraki tutma süresini ayrıca denetler; sayfa elemanları davranışsal işler, çıkış gecikmesini sıfır alır ve tutma süresini modellemez.",
      "more": "Geri besleme, kilit ve saat kenarı",
      "further": [
        "Buraya kadarki devrelerde sinyal hep girişten çıkışa aktı; girişler belliyse çıkış bellidir. Buna <strong>kombinasyonel</strong> devre denir. İki NOR kapısının çıkışlarını çaprazlama birbirinin girişine bağladığında kural bozulur: S = R = 0 iken denklemlerin iki ayrı tutarlı çözümü vardır, (Q, Qn) = (1, 0) ve (0, 1). Devre en son hangisine itildiyse orada kalır; bir bitlik bellek budur. Bu <strong>SR kilidi</strong>, 1918'de William Eccles ve Frank Jordan'ın iki vakum tüpüyle kurduğu tetikleme devresinin torunudur. Böyle <strong>ardışıl</strong> devrelerde çıkış girişlere değil, girişlerin <em>tarihine</em> bağlıdır. Tarihi yönetilebilir kılan şey saattir. <strong>D kilidi</strong> saat 1 olduğu sürece saydamdır: D'deki her oynama, bir önceki kartta gördüğün glitch'ler dahil, çıkışa geçer. <strong>Flip-flop</strong> ise yalnız yükselen kenardaki D'yi alır ve sonraki kenara kadar tutar; kombinasyonel mantığın bütün dalgalanması iki kenar arasında kalır. Koşulu şudur: veri, kenardan önce <strong>kurulum süresi</strong> t<sub>k</sub> kadar kıpırdamadan beklemelidir. Flip-flop'ların önüne bir sonraki durumu hesaplayan mantığı koyduğunda <strong>sonlu durum makinesine</strong> varırsın."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Tüneklerdeki iki ışığın hesabını devre kurucudaki yarım toplayıcıda bulabilirsin. Ardından aynı girişle iki farklı sonuç veren SR kilidini dene. İfadelerde yan yana yazılan harfler VE, + işareti VEYA, ^ işareti XOR anlamına gelir.",
    "experiments": [
      {
        "title": "Fazladan bir terim: önce tabloya, sonra haritaya sor",
        "predict": "İki ifadeden birinde fazladan BC terimi var. B ve C birlikte 1 olunca diğer terimlerden hangisi zaten 1 verir?",
        "do": "Kapılar ve doğruluk tablosunda <strong>Konsensüs</strong> çiftini aç. A’yı değiştirirken B ile C’yi 1 tutan iki satıra bak. Sadeleştirme sekmesinde üç değişken seçip <code>AB + A'C + BC</code> ifadesinden haritayı doldur.",
        "observe": "İki ifade 8 satırın 8’inde de uyuşur. Harita iki terimle yetinir. B·C grubunu seçmeden de 3 ve 7 numaralı hücreler örtülür.",
        "explain": "B ile C birlikte 1 ise A hangi değeri alırsa alsın bir terim hazırdır. A = 1 iken AB, A = 0 iken ¬A·C değeri 1 olur.",
        "id": "deney-fazladan-bir-terim-once-tabloya-sonra-haritaya-sor"
      },
      {
        "title": "İki NOR ve bir döngü: aynı giriş, iki farklı çıkış",
        "predict": "A’yı bir kez açıp kapat. Sonra aynısını B için yap. İki durumda da girişler 00 iken Q neden farklı kalabilir?",
        "do": "Devre kurucuda <strong>SR kilidi</strong> seçip hazır devreyi yükle. Önce A’ya iki kez, sonra B’ye iki kez bas. Her iki basışın sonunda Q’yu oku.",
        "observe": "A’yı bıraktığında Q = 1, B’yi bıraktığında Q = 0. Her iki okumada da A ve B sıfır. Tabloda 00 satırındaki T, önceki değerin tutulduğunu gösterir.",
        "explain": "İki NOR kapısından her biri diğerinin çıkışını okur. A biti kurar, B sıfırlar. İkisini de bıraktığında bu geri besleme son kararlı durumu korur.",
        "id": "deney-iki-nor-ve-bir-dongu-ayni-giris-iki-farkli-cikis"
      },
      {
        "title": "Elde zinciri: bit sayısını ikiye katla, süreyi ölç",
        "predict": "Dört basamaklı zincire dört basamak daha eklersen son elde kaç kapı gecikmesi daha geç gelir?",
        "do": "Toplayıcılar ve gecikme sekmesinde dalgalı elde ve elde zinciri ayarlarını koru. Kapı gecikmesi 10 ns iken bit sayısını 4’ten 8’e çıkar. Son elde anlarını karşılaştır.",
        "observe": "Dört bitte 9 τ yani 90 ns, sekiz bitte 17 τ yani 170 ns ölçersin. Dört yeni basamak 80 ns ekledi.",
        "explain": "İlk elde üç kapı gecikmesinde hazır. Ondan sonraki her basamak, eldeyi iki kapıdan geçirir. İlk üç gecikmeyi yalnız bir kez sayarsın.",
        "id": "deney-elde-zinciri-bit-sayisini-ikiye-katla-sureyi-olc"
      },
      {
        "title": "Kilit mi, flip-flop mu? Kenara fazla yaklaşan veri",
        "predict": "Saat yükseldikten sonra hâlâ 1 iken D’yi değiştirirsen kilit ve flip-flop bu değişimi aynı anda görür mü?",
        "do": "Ardışıl mantıkta D kilidi ve D flip-flop’u yan yana seç. D’yi 1 yap, saati yükselt ve D’yi 0’a indir. Sonra kurulum ihlali senaryosunda süreyi 0,04 T ve 0,06 T yap.",
        "observe": "Saat yüksekken D inince kilit 0’a döner, flip-flop 1 tutar. İhlal senaryosunda 0,04 T’de temiz olan ikinci kenar 0,06 T’de X ile işaretlenir.",
        "explain": "Kilit açık olduğu sürece girişi izler. Flip-flop yükselen kenarda örnek alır. D o kenardan 0,05 T önce değiştiği için 0,06 T sabit kalma koşulunu sağlayamaz.",
        "id": "deney-kilit-mi-flip-flop-mu-kenara-fazla-yaklasan-veri"
      }
    ]
  },
  "wow": [
    {
      "title": "Yüzyılın en ünlü yüksek lisans tezi",
      "body": "Shannon tezini 1937'de, 21 yaşında yazdı; 1938'de Amerikan Elektrik Mühendisleri Enstitüsü'nün dergisinde yayımlandı. Psikolog Howard Gardner 1985'te bu çalışmayı 'muhtemelen yüzyılın en önemli ve en ünlü yüksek lisans tezi' diye andı. Shannon on yıl sonra bir kez daha çığır açtı: 1948'deki makalesiyle bilgi kuramını kurdu ve bilginin ölçü birimine, meslektaşı John Tukey'nin önerdiği adı verdi: 'bit'."
    },
    {
      "title": "Ay'a tek tür kapıyla gidildi",
      "body": "Apollo Yönlendirme Bilgisayarı'nın insanlı uçuşlarda kullanılan Block II sürümünde yaklaşık 2800 entegre devre vardı ve bunların neredeyse tamamı aynı çipti: içinde iki tane üç girişli NOR kapısı. Yaklaşık 32 kilogramlık bu kutu, 2048 kelimelik silinebilir çekirdek bellek ve 36 864 kelimelik sabit 'halat' bellekle 1969'da astronotları Ay yüzeyine indirdi. NOR da NAND gibi tek başına tamdır; toplayıcısından kaydedicisine bütün mantık ondan örülmüştü."
    },
    {
      "title": "Beş girişten dört milyar işlev",
      "body": "n girişli bir doğruluk tablosunun 2ⁿ satırı vardır ve her satıra 0 ya da 1 yazılabilir. Olası işlev sayısı bu yüzden 2 üzeri 2ⁿ'dir: iki girişle 16, üç girişle 256, dört girişle 65 536, beş girişle 4 294 967 296. Altı girişte sayı 2⁶⁴'e, yani yaklaşık 1,8 × 10¹⁹'a varır. Yedi kapı türü, hatta tek başına NAND, yeterince kapı verildiğinde bu uçsuz bucaksız kümenin her üyesini kurmaya yeter; sayfadaki kurucu dört giriş ve yirmi kapıyla sınırlıdır."
    }
  ],
  "worked": {
    "title": "Aynı son fotoğraf, iki farklı gün",
    "prompt": "Sabah bellek 0. İlk gün tünekleri sırayla 10, 11, 01 görüyorsun. İkinci gün sıra 10, 00, 01. Gün sonunda iki lambadan hangi sayıyı okursun? Çift görüldü ışığı iki gün için ne söyler?",
    "steps": [
      "Her günün son karesini oku. İkisinde de yalnız B dolu. AND çıkışı 0, XOR çıkışı 1. İki lamba birlikte 01 gösterir.",
      "İlk gün ortadaki 11 anında iki kuş birlikte. Bellek o anda 1 olur. A’daki kuş uçunca sayaç 01’e döner, bellek 1 kalır.",
      "İkinci gün A’daki kuş, B’deki gelmeden önce uçmuş. Arada 00 var. Hiçbir anda 11 görülmediği için bellek 0 kalır."
    ],
    "result": "İki günün sonundaki kuş sayısı 1. Çift görüldü ışığı yalnız ilk gün yanıyor. İki ayrı tünek gün içinde kullanılmış olsa da bu, kuşların birlikte konduğunu göstermez."
  },
  "misconceptions": [
    {
      "myth": "OR, günlük dildeki 'ya o ya bu' demektir.",
      "truth": "Kapı dünyasında OR kapsayıcıdır: girişlerin biri <em>ya da ikisi</em> 1 olunca çıkış 1'dir; 11 satırında da 1 verir. 'Yalnızca biri' anlamını XOR taşır ve toplamanın birler basamağını da bu yüzden XOR verir: 1 + 1'in toplam basamağı 0'dır. Boole cebrinde 1 + 1 = 1 yazılmasının nedeni de budur; + işareti toplama değil, 'veya'dır."
    },
    {
      "myth": "Mantıktaki 0 tam 0 volt, 1 tam 5 volttur.",
      "truth": "0 ve 1 birer voltaj <em>aralığıdır</em>. Klasik 5 voltluk TTL ailesinde bir kapı, girişinde 0,8 V'un altını 'düşük', 2,0 V'un üstünü 'yüksek' sayar; aradaki bant tanımsızdır. Çıkışlar daha sıkı bir söz verir: düşükken en çok 0,4 V, yüksekken en az 2,4 V. Aradaki 0,4 voltluk fark <strong>gürültü payıdır</strong>: hatta o kadar parazit binse bile sonraki kapı sinyali doğru okur ve çıkışında yeniden temiz bir seviye üretir. Bin kapıdan geçen bir bitin bin kapı sonra da aynı bit olması bu sayededir. Bu sayfa ideal 0 ve 1 ile çalışır; gerilim tarafı modelin dışındadır."
    },
    {
      "myth": "Doğruluk tablosu her devreyi tam olarak anlatır.",
      "truth": "Yalnızca kombinasyonel devreleri anlatır. Geri beslemeli bir devrede, ikinci deneydeki SR kilidinde gördüğün gibi, aynı girişler için iki farklı çıkış mümkündür; sayfa o hücreye değer yerine T yazar. Bu devreler için durum tablosu, karakteristik denklem ya da zamanlama diyagramı gerekir."
    },
    {
      "myth": "Devre doğru sonucu veriyorsa çıkışına her an güvenilir.",
      "truth": "Sonuç ancak en uzun yol yerleştikten sonra doğrudur. Toplayıcılar ve gecikme sekmesindeki geçici darbe örneğinde toplayıcı sonunda doğru toplamı gösterir ama çıkışları o ana kadar 22 kez boşuna yön değiştirir. Saatli tasarımın bütün amacı bu dalgalanmayı görmezden gelmektir: çıkışa yalnızca saat kenarında, her şey durulduktan sonra bakılır; saat periyodu da en uzun yola göre seçilir."
    }
  ],
  "glossary": [
    {
      "term": "Boole cebri",
      "definition": "Değişkenlerin yalnızca 0 ve 1 değerini aldığı, AND, OR ve NOT işlemleriyle çalışan cebir; adını 1847'de temelini atan George Boole'dan alır."
    },
    {
      "term": "Minterim",
      "definition": "Bütün değişkenleri (düz ya da değilli) içeren ve doğruluk tablosunun tek bir satırında 1 veren çarpım; işlev, 1 olan satırlarının minterimlerinin toplamıdır."
    },
    {
      "term": "İşlevsel tamlık",
      "definition": "Bir kapı kümesinin bütün Boole işlevlerini kurabilmesi; NAND tek başına, NOR da tek başına bu özelliğe sahiptir."
    },
    {
      "term": "Asal implikant",
      "definition": "Karnaugh haritasında yalnız 1 ve önemsiz hücrelerden oluşan, daha büyük bir gruba katılamayan grup; başka hiçbir asalın örtmediği bir hücreyi örtüyorsa zorunludur."
    },
    {
      "term": "Yayılma gecikmesi",
      "definition": "Bir kapının girişi değiştikten sonra çıkışının yeni değerine yerleşmesi için geçen süre; güncel çiplerde pikosaniyelerle ölçülür, bu sayfadaki τ = 10 ns ise bir öğretim değeridir."
    },
    {
      "term": "Glitch",
      "definition": "Bir çıkışın, girişler farklı uzunlukta yollardan ulaştığı için son değerine varmadan önce yaptığı geçici, fazladan geçiş."
    },
    {
      "term": "Kilit ve flip-flop",
      "definition": "İkisi de bir bit saklar; kilit saat düzeyi etkinken girişini izler (saydamdır), flip-flop yalnız saat kenarındaki girişi alır ve sonraki kenara kadar tutar."
    },
    {
      "term": "Kurulum süresi",
      "definition": "Verinin, flip-flop tarafından doğru yakalanabilmesi için saat kenarından önce değişmeden durması gereken en kısa süre; kenardan sonraki karşılığına tutma süresi denir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu beş sekme, üniversitedeki Sayısal Tasarım (Mantık Devreleri) dersinin ilk yarısının iskeletidir: Boole cebri ve kanonik biçimler, Karnaugh haritaları ve Quine–McCluskey ile sadeleştirme, toplayıcılar, kilitler, flip-flop'lar ve sonlu durum makineleri. Derste bunların üstüne zaman biner. Her kapının bir yayılma gecikmesi vardır; iki yazmaç arasında sinyalin geçmek zorunda olduğu en uzun kapı zincirine <strong>kritik yol</strong> denir ve devrenin en yüksek saat frekansını o belirler. Sekiz bitlik toplayıcı için bulduğumuz 18τ süresi bu <em>statik zamanlama analizinin</em> en küçük örneğidir. Gerçek analiz, sayfanın dışarıda bıraktıklarını da hesaba katar: flip-flop'un çıkış gecikmesi, kenardan sonraki tutma süresi, saatin her flip-flop'a aynı anda varmaması ve kurulum penceresi çiğnendiğinde ortaya çıkan kararsızlık (metastabilite). Sadeleştirme de iki düzeyde kalmaz; çok düzeyli sentez, sayfanın 'Dama tahtası' haritasında göremediği XOR'u bulur.",
      "Flip-flop'ları dizdiğinde kaydedicilere ve <strong>sonlu durum makinelerine</strong> varırsın: durum flip-flop'larda saklanır, bir sonraki durumu kombinasyonel mantık hesaplar. Biçimsel Diller ve Otomata Teorisi dersindeki otomatlar bu devrelerin matematiksel modelidir; beşinci sekmedeki dizi algılayıcı, donanıma gömülmüş bir sonlu otomattır: bütün diziyi değil, yalnızca 'örüntünün kaç biti şu an tutuyor' bilgisini saklar. Örnek senaryosu 1101011010 dizisinde 101 örüntüsünü örtüşen eşleşmeler sayılırken 3, sayılmazken 2 kez bulur ve dört durum için iki flip-flop'un yettiğini yazar. Bir işlemci de toplayıcı, kaydediciler ve onları yöneten bir durum makinesinden oluşur; Bilgisayar Organizasyonu dersi bu yolu adım adım kurar. Üniversitede devreyi artık elle çizmez, Verilog ya da VHDL gibi donanım tanımlama dilleriyle yazıp bir FPGA üzerinde çalıştırırsın; MIT'nin 6.004 dersi kapıdan işlemciye tam bu sırayla ilerler. Shannon'ın devreyle cebir arasında kurduğu köprü, bugün yazılımla donanım arasındaki köprüdür."
    ],
    "topics": [
      "Çok düzeyli mantık sentezi",
      "Statik zamanlama analizi ve kritik yol",
      "Kurulum, tutma süresi ve metastabilite",
      "Elde öngörülü ve önek toplayıcılar",
      "Sonlu durum makinesi tasarımı (Moore ve Mealy)",
      "Verilog / VHDL ve FPGA",
      "CMOS transistör düzeyinde kapı tasarımı"
    ]
  },
  "quiz": [
    {
      "question": "Tüneklerde önce 01, sonra 11, sonra 00 gördün. Bellek başlangıçta boştu. Son kuş sayısı ve bellek biti nedir?",
      "options": [
        "0 kuş, bit 0",
        "0 kuş, bit 1",
        "1 kuş, bit 1",
        "2 kuş, bit 0"
      ],
      "answer": 1,
      "explanation": "Son anda iki tünek de boş. Ortadaki 11 anında bir çift görülmüş. Birlikte geçirilen o an bellekte kalır."
    },
    {
      "question": "Alt lambayı yanlışlıkla XOR yerine OR kapısına bağladın. Hangi giriş bu hatayı açığa çıkarır?",
      "options": [
        "00",
        "01",
        "10",
        "11"
      ],
      "answer": 3,
      "explanation": "Her iki tünek doluyken OR çıkışı 1, XOR çıkışı 0 olur. Yanlış bağlantıda lambalar 11 gösterir ve iki kuşu üç sayarsın."
    },
    {
      "question": "Kilit saat yüksekken girişi izliyor. Yükselen kenarda D = 0 idi. Saat hâlâ yüksekken D 1 oldu. Çıkışlar yerleşince ne okursun?",
      "options": [
        "İkisi de 1",
        "İkisi de 0",
        "Kilit 1, flip-flop 0",
        "Kilit 0, flip-flop 1"
      ],
      "answer": 2,
      "explanation": "Kilit yeni D değerini geçirir. Yükselen kenarda örnek alan flip-flop için yeni bir kenar gelmedi. Önceki 0 değeri korunur."
    }
  ],
  "next": [
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları Laboratuvarı",
      "why": "Aynı konunun daha yalın girişi: tek kapıyı tablosuyla sına, De Morgan eşdeğerliklerini yan yana karşılaştır ve dört bitlik toplayıcıda eldeyi basamak basamak izle."
    },
    {
      "href": "bilgisayar-sistemleri-ve-mimarisi.html",
      "title": "Bilgisayar Mimarisi Laboratuvarı",
      "why": "Toplayıcı ve yazmaçların bir işlemcide nereye oturduğunu gör: ikiye tümleyen ve IEEE 754 gösterimi, beş aşamalı boru hattı, önbellek ıskaları ve Amdahl yasası."
    },
    {
      "href": "bicimsel-diller-ve-otomata-teorisi.html",
      "title": "Biçimsel Diller ve Otomata Teorisi",
      "why": "Dizi algılayıcının matematiksel karşılığı: geçiş tablosunu kendin doldurduğun sonlu otomatlar, NFA'dan DFA'ya geçiş ve düzenli ifadeler."
    },
    {
      "href": "elektronik-muhendisligi.html",
      "title": "Elektronik Mühendisliği: Analog Devre Laboratuvarı",
      "why": "Kapının bir kat altı, 0 ile 1'in ardındaki gerilimler: diyot ve doğrultucu, transistörlü yükselteç, işlemsel yükselteç ve süzgeçler."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Logic gate",
      "url": "https://en.wikipedia.org/wiki/Logic_gate",
      "note": "Kapı türleri, simgeler, işlevsel tamlık ve transistör düzeyinde gerçekleme (İngilizce)."
    },
    {
      "title": "Wikipedia · A Symbolic Analysis of Relay and Switching Circuits",
      "url": "https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits",
      "note": "Shannon'ın 1937 tezi: Boole cebrinin anahtarlama devrelerine uygulanışı ve Gardner'ın değerlendirmesi."
    },
    {
      "title": "Wikipedia · Apollo Guidance Computer",
      "url": "https://en.wikipedia.org/wiki/Apollo_Guidance_Computer",
      "note": "NOR kapılarından kurulu Ay bilgisayarı: çip sayısı, bellek ve ağırlık verileri."
    },
    {
      "title": "MIT OpenCourseWare · 6.004 Computation Structures",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
      "note": "Kapılardan işlemciye uzanan lisans dersi; ders notları ve videolar açık (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki kuş da uçup gittikten sonra, bir ara yan yana konduklarını nasıl anlarsın?",
    "intro": "Kuş gözlem evinde iki tünek var. Her biri bir kuş alıyor. Görevlinin iki sorusu var. Şu an kaç kuş var? Bugün ikisi birden hiç doldu mu? Aynı iki algılayıcıyla işe başla.",
    "lens": "İki kablonun da dallandığı noktaları bul. Üstteki lamba bir çift kuşu, alttaki tek kalan kuşu sayıyor. B boşalınca hangisi yanar?",
    "practice": "Anlık sayımı bellekte kalan izle karşılaştır",
    "takeaway": "İki tüneğin o andaki durumundan kuş sayısını çıkarabilirsin. İkisinin daha önce birlikte dolduğunu anlamak için geçmişten bir bit saklaman gerekir. Devreyi sınarken önce girişlere, sonra varsa saklanan duruma bak."
  },
  "moments": {
    "0": {
      "at": 805,
      "question": "B kolundan gelen 0 iki kapıya da ulaştı. Neden yalnız alttaki çıkışta 1 var?",
      "description": "A’dan 1, B’den 0 geliyor. İki giriş farklı olduğu için XOR çıkışı 1. Üstteki AND kapısında çift oluşmadığı için 0 okunuyor."
    },
    "1": {
      "at": 745,
      "question": "İki kablo da 1 taşıyor. Hangi kapıdan çıkan çizgi bir çift kuşu haber veriyor?",
      "description": "Üstteki AND kapısının çıkışı 1. Aynı iki giriş alttaki XOR kapısında 0 veriyor. Sinyaller lambalara doğru ilerliyor."
    }
  }
};
