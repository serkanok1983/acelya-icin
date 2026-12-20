window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cok-degiskenli-kalkulus"] = {
  "slug": "cok-degiskenli-kalkulus",
  "title": "Çok Değişkenli Kalkülüs: Dağda Pusula, Kısıtta Fiyat",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 45,
  "tagline": "Yamaçta pusulanı çevir. İlk anda düz görünen yolun birkaç adım sonra nasıl alçaldığını yükseklik çizgilerinden oku.",
  "hook": "İlk anda yokuş yoksa adım sonunda da aynı yükseklikte mi olursun? Yuvarlak bir tepenin yamacındasın. Haritadaki yükseklik çizgisine tam teğet bir yol tutturuyorsun. Dümdüz ilerlemekle kıvrılan çizgiyi izlemek seni aynı yere götürür mü?",
  "predict": "Yürüyüşçü kuzey yamacına geçince en hızlı yükseliş hangi yönde olur? Eş yükselti eğrilerinin sıklaşması ilk adımı nasıl etkiler?",
  "transfer": {
    "prompt": "Aynı noktadan kuzeye yarım birim git. Teğet düzlemin tahmin hatası ne kadar azalır?",
    "answer": "Yükseklik 12 − 0,5² = 11,75. Teğet düzlem yine 12 diyor. Adım yarıya inince hata bir birimden çeyrek birime düşer."
  },
  "bigIdea": "Sıfırdan farklı bir <strong>gradyan</strong>, o noktada en hızlı yükseliş yönünü gösterir. Birim yön üzerine düşen bileşeni o yöndeki ilk eğimdir. Yön gradyana dikse ilk eğim sıfır olur.",
  "story": [
    "Bir dağın haritasını iki kez kes. İlk kesit doğudan batıya, ikinci kesit güneyden kuzeye uzansın. Yürüyüşçünün durduğu yerde şimdi iki ayrı yamaç profili görüyorsun. İlkinde kuzey koordinatı, ikincisinde doğu koordinatı sabit. Bu profillerde bildiğin tek değişkenli türevi alırsan iki <strong>kısmi türev</strong> elde edersin. Hesap yaparken hangi koordinatı değiştirdiğini unutmamak için ∂ işaretini kullanıyoruz. Kısmi türevi yazmak için kullanılan bu kıvrımlı d’nin geçmişi 18. yüzyıla uzanır. Şimdi okunu iki kesitin tam arasına çevir. Bu yeni kesiti ayrıca çizmeden eğimini bulmak mümkün mü?",
    "Kısıtlı en iyileme problemi, yani \"bu koşulu bozmadan ne kadar yükseğe çıkabilirim?\" sorusu, Joseph-Louis Lagrange'ın adını taşır. Turin'de 1736'da doğan Lagrange, 1788'de yayımlanan <em>Mécanique analytique</em>'te bugün Lagrange çarpanları dediğimiz yöntemi mekaniğin kısıtlarıyla birlikte sundu (yöntem orada ilk kez yayımlanmıyordu). Fonksiyonların en büyük ve en küçük değerleri için genel biçimini ise 1804'te yayımlanan <em>Leçons sur le calcul des fonctions</em>'da ortaya koydu. <em>Mécanique analytique</em>'in girişinde, kitapta tek bir şekil bulunmayacağını yazar: geometri bile cebire dönüşmüştü. Bugün iktisatçılar aynı çarpana <strong>gölge fiyat</strong> der: kısıt düzeyini bir birim kaydırmanın en iyi değeri ne kadar değiştirdiğini ölçer.",
    "Çift integralin en ünlü hilesi bir çan eğrisi üzerinde oynandı. Abraham de Moivre bu tür integralle 1733'te karşılaştı; Gauss kesin değeri 1809'da yayımladı ve buluşu Laplace'a atfetti. Bugün derslerde anlatılan kısa kanıt (tek boyutlu integrali kendisiyle çarpıp düzlemde kutupsal koordinatlara geçmek) Poisson'a dayandırılır. İki katlı integralin sırasının değiştirilebileceği ise sanıldığı kadar bedava değildir: geniş koşullarda geçerli olduğunu Guido Fubini 1907'de kanıtladı, Leonida Tonelli 1909'da negatif olmayan fonksiyonlar için bir biçimini verdi."
  ],
  "core": [
    {
      "heading": "Bir ekseni izle",
      "body": "Bir haritada doğuya giderken kuzey koordinatını sabit tut. Birim doğu hareketi başına yüksekliğin değişim hızını arıyorsun. Buna doğu doğrultusundaki <strong>kısmi türev</strong> denir.",
      "formula": "∂f/∂x ≈ [f(x+h, y) − f(x−h, y)] / 2h, hata ≈ (h²/6)·∂³f/∂x³",
      "formulaNote": "x³ − 3x + y³ − 3y için ∂³f/∂x³ = 6, bu yüzden hata tam olarak h²'dir: h = 10⁻³ iken 10⁻⁶.",
      "further": [
        "f(x, y) düzlemin her noktasına bir sayı atar; bunu bir yükseklik haritası gibi düşün. <strong>Kısmi türev</strong> ∂f/∂x, y'yi sabit tutup yalnız x'i değiştirdiğinde eğimdir; yani yüzeyi doğu–batı doğrultusunda kesip tek değişkenli bir eğrinin türevini almaktır. Sayfa bunu iki yoldan bulur: <em>Formül</em> sütunu ifadeyi sembolik olarak türetir, <em>Ölçülen</em> sütunu merkezî fark alır. Merkezî farkın hatası Taylor açılımından gelir ve h² ile küçülür; ama h çok küçülünce bilgisayarın 16 basamaklık yuvarlaması (yaklaşık 10⁻¹⁶·|f|/h) büyür. İki hata h ≈ 10⁻⁵ civarında dengelenir."
      ],
      "more": "Kısmi türev: bir girdiyi oynat, ötekini dondur",
      "advancedFormula": true
    },
    {
      "heading": "İki eğimi birleştir",
      "body": "Doğu ve kuzey eğimlerini bir okun iki bileşeni yap. Yürüyeceğin birim yönün doğu ve kuzey bileşenleriyle bu eğimleri ayrı ayrı çarp. Toplamları o yöndeki ilk eğimi verir.",
      "formula": "Dᵤf = ∇f · u = |∇f| cos(θ − φ)",
      "formulaNote": "θ baktığın yönün, φ gradyanın açısı. İkisi de doğudan başlayarak saat yönünün tersine ölçülüyor. Ok gradyanla aynı yönü gösterdiğinde kosinüs 1 olur, yön türevi en büyük değerini alır.",
      "further": [
        "Haritadaki tepenin yüksekliğini z = 9 − x² − 2,25y² ile modelledik. Doğuya doğru x, kuzeye doğru y artıyor. İki kısmi türevi yan yana yazınca <strong>gradyanı</strong> bulursun. Bu tepede ∇z = (−2x, −4,5y). Doğu yamacında x = 1,5 ve y = 0. Gradyan üç birim batıya bakıyor. Kuzey yamacında x = 0 ve y = 1. Burada gradyan 4,5 birim güneye bakıyor. İki yerde de yükseklik 6,75 ama eşit ve yeterince küçük bir yatay adımla kuzeyde daha çok yükselirsin. Birim yön oku u ile gradyanın skaler çarpımı, o yöne düşen payı verir. Ok gradyana dikken bu pay sıfırdır. Tam o anda bulunduğun eş yükselti eğrisine teğet bakıyorsun."
      ],
      "more": "Bir noktada iki ölçümle her yönü bul",
      "advancedFormula": true
    },
    {
      "heading": "Eğriliği fark et",
      "body": "Teğet düzlem yamaca değdiği noktada yüzeyle aynı yüksekliğe ve eğimlere sahiptir. Biraz ileride iki yükseklik ayrılabilir. Düzgün bir yüzeyde ayrım çoğu zaman adımın karesiyle büyür.",
      "formula": "f(p + s·u) − L ≈ ½ s² uᵀHu, D = fₓₓ fᵧᵧ − fₓᵧ²",
      "formulaNote": "x² + 2y² gibi ikinci dereceden bir f için yaklaşım tam eşitliktir. Maymun eyeri x³ − 3xy²'de orijinde H = 0, hata s³ ile küçülür.",
      "further": [
        "Türevlenebilir bir f, noktanın yakınında <strong>teğet düzlemine</strong> L(x, y) = f₀ + fₓ(x − x₀) + fᵧ(y − y₀) benzer. Ne kadar benzer? İki değişkenli Taylor açılımı, s kadar uzaklaştığında farkın ½s²·uᵀHu olduğunu söyler; burada H, ikinci türevlerden oluşan <strong>Hessian</strong> matrisidir. Hata s² ile küçülür: s'yi yarıya indirirsen hata dörtte bire iner. Ama uᵀHu = 0 olabilir; o zaman sıradaki terim, s³, öne çıkar. Hessian aynı zamanda kritik noktaları sınıflandırır: D = fₓₓfᵧᵧ − fₓᵧ² > 0 ve fₓₓ > 0 ise yerel en küçük, fₓₓ < 0 ise en büyük, D < 0 ise <strong>eyer</strong>; D = 0 ise test susar."
      ],
      "more": "Teğet düzlem ve ikinci mertebe: hata neden s² ile küçülür?",
      "advancedFormula": true
    },
    {
      "heading": "Yol sınırlıysa",
      "body": "Bir çember üzerinde yürümek zorundaysan istediğin yöne dönemezsin. Yol üzerindeki en yüksek noktada, düzgün yüzeyin yol boyunca eğimi sıfırdır. Gradyanın o yoldaki teğet bileşeni kaybolur.",
      "formula": "∇f = λ∇g, g(x, y) = c, λ = d(Opt)/dc",
      "formulaNote": "λ < 0 ise c'yi artırmak en iyi değeri düşürür; çemberde x + 2y'nin en küçüğü −√(5c) böyledir. Kısıt eğrisi sınırsızsa (bir doğru) en iyi değer hiç olmayabilir: ∇f = λ∇g yalnız aday verir.",
      "further": [
        "g(x, y) = c eğrisi üzerinde f'nin en büyüğünü arıyorsun. En iyi noktada f'nin seviye eğrisi kısıta değmeli, kesmemeli; kesseydi eğri boyunca biraz daha ilerleyip f'yi artırabilirdin. Değen iki eğrinin normalleri paraleldir: ∇f = λ∇g. Çarpanın da bir anlamı var: kısıt düzeyini c'den c + dc'ye kaydırınca en iyi değer yaklaşık λ·dc kadar değişir. Yani <strong>λ = d(Opt)/dc</strong>, kısıtın gölge fiyatıdır. Sayfa bunu doğrudan ölçer: c ± 0.01 için kaba aramayı yeniden yapar ve merkezî farkla dOpt/dc'yi hesaplar; aradaki küçük fark, merkezî farkın δ² hatasıdır.",
        "<strong>Yalnız bir çemberde yürüyebiliyorsan zirve nerede?</strong>",
        "Bu kez yükseklik f(x, y) = x + 2y ve izin verilen yol x² + y² = c olsun. c pozitif. Lagrange çarpanlarıyla en yüksek ve en alçak noktaları bul. Çember genişleyince ulaşabildiğin en büyük değerin c’ye göre türevi neden λ’ya eşit? Kısıt deneyinde c = 1 ile doğrula.",
        "Koşulları yaz: ∇f = (1, 2), ∇g = (2x, 2y). ∇f = λ∇g ⇒ 1 = 2λx ve 2 = 2λy, yani x = 1/(2λ), y = 1/λ. λ = 0 olamaz, çünkü ∇f hiçbir yerde sıfır değildir.",
        "Kısıta koy: 1/(4λ²) + 1/λ² = c ⇒ 5/(4λ²) = c ⇒ λ = ±√5/(2√c). Artı işaret en büyüğü, eksi işaret en küçüğü verir; çember kapalı ve sınırlı olduğundan ikisi de vardır.",
        "Değeri hesapla: f = x + 2y = 1/(2λ) + 2/λ = 5/(2λ) = ±√(5c). c = 1'de en büyük √5 = 2.236067977, (x, y) = (1/√5, 2/√5) = (0.44721, 0.89443) ve λ = √5/2 = 1.118034; en küçük −2.236067977, λ = −1.118034.",
        "Çarpanı yorumla: Opt(c) = √(5c) ⇒ dOpt/dc = √5/(2√c) = λ. Sayfa c ± 0.01 ile ölçüp 1.11805 bulur; fark +1.4·10⁻⁵, merkezî farkın δ²·Opt‴(c)/6 hatasıdır: Opt‴(1) = (3/8)√5 ≈ 0.839, 0.839 × 10⁻⁴ / 6 ≈ 1.4·10⁻⁵.",
        "Geometrik sağlama: en büyük noktada ∇f = (1, 2) ile ∇g = (0.894, 1.789) aynı yönü gösterir, sayfadaki açı kartı 0.0000° okur; en küçükte 180.0000°. Kaba arama (4 000 nokta ve altın oran) aynı değeri hiç türev almadan bulur.",
        "c pozitifken en büyük değer √(5c), en küçük değer −√(5c) olur. c = 1’de uç değerler yaklaşık ±2,236, bunlara ait çarpanlar ±1,118’dir. Üst değerdeki çarpan c’deki küçük değişime duyarlılığı ölçer. c’yi 1’den 1,2’ye çıkarmak için teğet hesabı 0,224 artış öngörür. Gerçek artış 0,213’tür, çünkü eğim bu aralık boyunca azalır."
      ],
      "more": "Lagrange çarpanı: kısıtın fiyatı",
      "advancedFormula": true
    },
    {
      "heading": "Haritanın tümünü ölç",
      "body": "Yüksekliğin her noktada değiştiği bir arazinin hacmini bulmak için küçük hücreler seç. Her alanı o hücrenin yüksekliğiyle çarp. Daha ince hücrelere geçtiğinde toplamın yaklaştığı değer çift integraldir.",
      "formula": "∬ e<sup>−(x²+y²)</sup> dA = π ⇒ ∫<sub>−∞</sub><sup>∞</sup> e<sup>−x²</sup> dx = √π",
      "formulaNote": "Kutupsal geçişteki fazladan r, e<sup>−r²</sup>'nin tam türevini mümkün kılar; tek boyutta bu integralin temel fonksiyonlarla yazılan bir ilkel fonksiyonu yoktur.",
      "further": [
        "∬<sub>R</sub> f dA, bölgeyi küçük hücrelere bölüp her hücrede f × alan toplamanın limitidir. Hücrelerin sınıra tam oturduğu karede, ya da köşegen üzerindeki hücrelerin yarım sayıldığı sayfadaki üçgende, orta nokta kuralının hatası n⁻² ile küçülür. Diskte ise Kartezyen hücreler sınırı merdiven gibi keser ve hata düzensiz iner. Kutupsal hücrelerde alan elemanı <strong>dA = r dr dθ</strong> olur: dış halkadaki bir dilim, içtekinden r ile orantılı olarak daha geniştir. Rastgele noktalarla <strong>Monte Carlo</strong> tahmini boyuttan bağımsız ama yavaştır: hata N<sup>−1/2</sup> ile, yani bir basamak doğruluk için yüz kat nokta. En güzel sonuç bir çan eğrisinden çıkar: tüm düzlemde ∬e<sup>−(x²+y²)</sup> dA = ∫₀<sup>2π</sup>∫₀<sup>∞</sup> e<sup>−r²</sup> r dr dθ = 2π·½ = π; integral, tek boyutlu integralin karesi olduğundan ∫e<sup>−x²</sup> dx = √π."
      ],
      "more": "Çift integral: hücreleri topla, koordinatı akıllıca seç",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Dairesel tepedeki hesabı başka bir yüzeyde dene. Önce x yönünde, sonra y yönünde eğimi ölç. İki sayıdan en hızlı çıkış yönünü tahmin et ve yön taramasıyla karşılaştır.",
    "experiments": [
      {
        "title": "Hesap adımı",
        "predict": "İki yükseklik ölçümünü sürekli yakınlaştırmak daha doğru eğim verir mi?",
        "do": "<strong>Fark adımı h = 10⁻ᵏ</strong> kaydırıcısını k = 1, 2, 3, 4, 5, 6, 8, 10, 12 değerlerine getir ve <strong>Formül ∂f/∂x · fark</strong> kartındaki farkı not et. Sonunda <strong>En yakın kritik noktaya git</strong> düğmesine bas.",
        "observe": "İlk başta fark hızla küçülüyor. Adım yaklaşık 10⁻⁵ düzeyine gelince hata küçülmeyi bırakıyor, sonra büyüyor.",
        "explain": "Büyük h'de hata kesme hatasıdır, (h²/6)·∂³f/∂x³ = h²: on kat küçük adım, yüz kat küçük hata. Küçük h'de ise f'nin iki yakın değerini çıkarırken 16 basamağın sonuncuları kaybolur ve bu yuvarlama hatası 10⁻¹⁶·|f|/h gibi büyür. İki hatanın toplamı h ≈ 10⁻⁵ civarında en küçüktür. Gradyan sıfır olduğunda en dik yön diye bir şey kalmaz; seviye eğrisinin teğeti de tanımsızlaşır.",
        "id": "deney-fark-adimi-ne-kadar-kucuk-olmali"
      },
      {
        "title": "En hızlı çıkış",
        "predict": "Yönleri tek tek tarayınca en büyük eğim gradyanın yönünde mi görülür?",
        "do": "Önce <strong>Taramada en büyük Dᵤf</strong> kartını <strong>Gradyan yönü · |∇f|</strong> kartıyla karşılaştır. <strong>θ'yı gradyan yönüne çevir</strong>, sonra <strong>Seviye eğrisi yönüne</strong> düğmesine bas. Ardından <strong>Yön açısı θ</strong>'yı yeniden 0°'ye getir ve <strong>Uzaklık s</strong> kaydırıcısını 1.5, 1, 0.5 ve 0.1'e getir. Son olarak <strong>Fonksiyon</strong> menüsünden maymun eyerini (x³ − 3xy²) seç, x₀ = y₀ = 0, θ = 0° ve s = 0.5 yap.",
        "observe": "Tarama ve gradyan yaklaşık 296,57°’de 4,472 eğim veriyor. Tam dereceye yuvarlanan teğet yönde eğim sıfıra yakın kalıyor.",
        "explain": "∇f = (2x, 4y) = (2, −4); açısı atan2(−4, 2) = −63.43°, yani 296.57°, boyu √20. Gradyana dik bir yönde eğim sıfırdır. x² + 2y² ikinci dereceden olduğu için teğet düzlem hatası tam ½s²·uᵀHu'dur; θ = 0°'de uᵀHu = fₓₓ = 2, hata s²; θ'yı 27°'de bıraksaydın uᵀHu = 2cos²θ + 4sin²θ ≈ 2.41 olur, s = 1.5'te hata 2.71374 çıkardı, oran yine 1. Maymun eyerinde orijinde hem gradyan hem Hessian sıfırdır: ilk sıfır olmayan terim kübiktir, hata s³ ile iner.",
        "id": "deney-en-dik-yokus-ve-teget-duzlemin-hatasi"
      },
      {
        "title": "Kısıtı biraz gevşet",
        "predict": "İzin verilen bölge genişleyince en iyi değeri çarpanla kestirebilir misin?",
        "do": "Varsayılan durumda <strong>Çarpan λ</strong> ile <strong>Ölçülen dOpt/dc (c ± 0.01)</strong> kartlarını karşılaştır, <strong>Ölçülen açı ∇f ile ∇g</strong> kartına bak. Sonra <strong>Kısıt değeri c</strong>'yi 1.2 ve 4 yap. Ardından <strong>Amaç fonksiyonu f</strong> menüsünden f = x·y'yi, <strong>Kısıt</strong> menüsünden doğruyu seç ve <strong>Aranan</strong> menüsünde en büyük ile en küçük arasında geçiş yap.",
        "observe": "Sınır 1’den 1,2’ye çıkınca yeni değer yaklaşık 2,4495. Yerel kestirim 2,460 ile biraz yüksek kalıyor.",
        "explain": "∇f = (1, 2) = λ(2x, 2y) ⇒ x = 1/(2λ), y = 1/λ; kısıttan λ = √5/(2√c) ve Opt = √(5c). Türevi dOpt/dc = √5/(2√c), yani tam λ: çarpan, kısıtı gevşetmenin marjinal kazancıdır. λ c büyüdükçe küçülür (azalan getiri). Ölçülen dOpt/dc'deki +1.4·10⁻⁵, δ = 0.01'lik merkezî farkın δ²·Opt‴/6 hatasıdır. Doğru sınırsız olduğu için x·y = x(1 − x) aşağı doğru sınırsızdır: Lagrange noktası vardır ama bu nokta bir en büyüktür.",
        "id": "deney-bir-fiyattir"
      },
      {
        "title": "Aynı açı, farklı alan",
        "predict": "Daireyi açılı dilimlerle toplarken merkeze uzaklığı hesaba katmasan ne olur?",
        "do": "<strong>Gauss → π</strong> düğmesine bas; Riemann, kesin değer, iki kutupsal toplam ve <strong>√(kutupsal toplam) · √π</strong> kartlarını oku. Sonra <strong>Boyut a</strong>'yı 1, 2, 3 yap. Ardından <strong>Sekmeyi sıfırla</strong> ve <strong>Hücre sayısı n</strong>'yi 4, 8, 16, 32, 64 yaparak <strong>Kutupsal toplam, r ile</strong> hatasını izle; en sonda <strong>Monte Carlo nokta sayısı N = 10ᵏ</strong>'yı 2'den 5'e çıkar.",
        "observe": "Yarıçap 4 iken doğru hesap yaklaşık 3,1416. Alan çarpanı atlanınca yaklaşık 5,5683 çıkıyor.",
        "explain": "Disk üzerinde kesin değer π(1 − e<sup>−a²</sup>)'dir; a = 4'te e⁻¹⁶ ≈ 10⁻⁷ olduğundan neredeyse π. r unutulunca her dilim yanlış alanla tartılır: toplam 2π∫₀⁴e<sup>−r²</sup>dr ≈ 2π·√π/2 = π√π ≈ 5.568 olur, yani doğru sonucun tam √π katı. Kutupsal orta nokta kuralı x² + y² için hatayı tam −π/(4n²) yapar: n⁻². Kartezyen hücreler diskin kenarını merdivenle keser; o yüzden düzensiz. Gauss'ta ise kenarda f ≈ 10⁻⁷ olduğundan merdiven önemsizleşir ve Kartezyen toplam kutupsaldan iyi çıkar. Monte Carlo'nun standart hatası her on kat noktada yalnız √10 ≈ 3.2 kat küçülür: N<sup>−1/2</sup>.",
        "id": "deney-bir-can-egrisinden"
      }
    ]
  },
  "wow": [
    {
      "title": "Yatay başla, aşağıda bitir",
      "body": "Doğu yamacında x = 1,5 iken kuzeye yönel. İlk anda eğim sıfır. Yine de y’yi 0’dan 0,2’ye çıkarırsan yükseklik 6,75’ten 6,66’ya düşer. Çünkü teğet doğruyu izlerken elips senden uzaklaşır. Aynı yükseklikte kalmak için yürüdükçe yönünü değiştirmelisin."
    },
    {
      "title": "Kare, iki disk arasında sıkışır",
      "body": "[−a, a]² karesi a yarıçaplı diski içerir, a√2 yarıçaplı diskin içinde kalır. Bu yüzden ∬e<sup>−(x²+y²)</sup> karede π(1 − e<sup>−a²</sup>) ile π(1 − e<sup>−2a²</sup>) arasındadır. a = 1 için 1.986 ≤ 2.231 ≤ 2.716; a büyüdükçe iki sınır da π'ye sıkışır ve kare integrali, yani (∫e<sup>−x²</sup>)², de π'ye gitmek zorunda kalır."
    },
    {
      "title": "Gradyan inişi 1847'den kalma",
      "body": "Bugün yapay sinir ağlarını eğiten yöntem, gradyanın tersine küçük adımlar atmak, genellikle Augustin-Louis Cauchy'ye atfedilir; Cauchy bu fikri 1847'de önerdi. Jacques Hadamard 1907'de benzer bir yöntemi bağımsız olarak ortaya attı. Bir kayıp fonksiyonunun milyonlarca değişkeni olabilir; yöntem yine de bu sayfadaki iki değişkenli pusulayla aynıdır."
    }
  ],
  "worked": {
    "title": "Doğu yamacında kuzeye yürü",
    "prompt": "Yükseklik 16 − x² − y². (2, 0) noktasından kuzeye bir birim gidersen ne kadar yükselirsin?",
    "result": "Başlangıçtaki eğim sıfır olmasına rağmen bir birim alçaldın. Aynı yükseklikte kalmak için çemberi izlemeliydin.",
    "steps": [
      "Başlangıçta yükseklik 16 − 4 = 12. Kuzey eğimi −2y olduğundan ilk değer 0.",
      "Doğruca kuzeye gidince yeni nokta (2, 1). Yükseklik 16 − 4 − 1 = 11."
    ]
  },
  "misconceptions": [
    {
      "myth": "İki kısmi türev de sıfırsa orada bir tepe ya da çukur vardır.",
      "truth": "∇f = 0 yalnızca düz bir nokta demektir. x² − y² orijinde bir yönde artar, öbür yönde azalır: eyer. Maymun eyeri x³ − 3xy²'de Hessian bile sıfırdır, test susar; 01 sekmesinin çevre taraması orada 6 işaret değişimi sayar, üç vadi ve üç sırt."
    },
    {
      "myth": "x ekseni ve y ekseni boyunca limit aynıysa çok değişkenli limit vardır.",
      "truth": "Limit bütün yollarda aynı olmalıdır. x²y/(x⁴ + y²) eksenler boyunca ve her doğru boyunca 0'a gider, ama y = x² parabolü boyunca ½'ye gider; orijinde limit yoktur. Aynı nedenle kısmi türevlerin varlığı tek başına türevlenebilirliği güvence altına almaz."
    },
    {
      "myth": "Gradyan yüzeyin üzerinde yukarı doğru uzanan bir oktur.",
      "truth": "∇f, f'nin girdileriyle aynı düzlemde, (x, y) düzleminde yaşar: haritadaki turuncu ok. Hangi yöne yürürsen en hızlı tırmanacağını söyler; yüzey üzerindeki üç boyutlu teğet vektör (u, Dᵤf) ise ayrı bir nesnedir."
    },
    {
      "myth": "Lagrange çarpanı λ yalnızca denklemi çözmek için uydurulmuş yardımcı bir sayıdır.",
      "truth": "λ, en iyi değerin kısıta duyarlılığıdır: dOpt/dc. 03 sekmesinde iki kart yan yana durur, ikisi de 1.118 civarındadır. İktisatta gölge fiyat, mekanikte kısıt kuvvetinin büyüklüğüyle ilgili bir nicelik olarak görünür."
    }
  ],
  "glossary": [
    {
      "term": "Kısmi türev",
      "definition": "Öteki değişkenler sabitken fonksiyonun tek bir değişkene göre anlık değişim hızı, ∂f/∂x."
    },
    {
      "term": "Gradyan (∇f)",
      "definition": "Kısmi türevlerden oluşan, en hızlı artış yönünü gösteren ve boyu o yöndeki eğime eşit olan vektör."
    },
    {
      "term": "Seviye eğrisi",
      "definition": "f'nin aynı değeri aldığı noktaların oluşturduğu eğri; haritadaki eş yükselti çizgisi."
    },
    {
      "term": "Yönlü türev",
      "definition": "f'nin birim u yönündeki anlık değişim hızı, Dᵤf = ∇f·u."
    },
    {
      "term": "Hessian",
      "definition": "İkinci kısmi türevlerin matrisi; teğet düzlemden sapmayı ve kritik noktanın türünü belirler."
    },
    {
      "term": "Eyer noktası",
      "definition": "Gradyanın sıfır olduğu, bazı yönlerde artan bazı yönlerde azalan, ne tepe ne çukur olan nokta."
    },
    {
      "term": "Lagrange çarpanı (λ)",
      "definition": "Kısıtlı en iyide ∇f = λ∇g eşitliğini sağlayan ve en iyi değerin kısıt düzeyine göre türevine eşit olan sayı."
    },
    {
      "term": "Fubini teoremi",
      "definition": "Uygun koşullarda çift integralin, sırası fark etmeksizin iki tek katlı integralin art arda alınmasıyla hesaplanabileceğini söyleyen teorem."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın konuları, mühendislik ve fen fakültelerinde genellikle ikinci ya da üçüncü yarıyılda okutulan <strong>çok değişkenli kalkülüs</strong> (Calculus II–III, Analiz) dersinin çekirdeğidir. Ders buradan üç değişkene, üç katlı integrallere ve <strong>vektör kalkülüsüne</strong> uzanır: Green, Stokes ve diverjans teoremleri, Maxwell denklemlerinin ve akışkanlar mekaniğinin dilidir. Sayfada değişken değiştirme yalnız kutupsal dA = r dr dθ olarak görünür; derste bu, genel bir dönüşümün <strong>Jacobian determinantı</strong> |det J| ile ölçeklenmesine genelleşir. Zincir kuralı da benzer biçimde matris çarpımına dönüşür.",
      "Sayısal tarafta, sayfanın ölçtüğü her üs bir derse açılır. Merkezî farkın h² hatası ile yuvarlamanın 1/h hatası arasındaki denge <strong>Sayısal Analiz</strong>'in ilk konularındandır; n⁻² ile yakınsayan orta nokta kuralı Gauss kareleme ve uyarlamalı yöntemlere, N<sup>−1/2</sup> ile yakınsayan Monte Carlo ise çok boyutlu integralin başka yöntemlerle neredeyse olanaksızlaştığı istatistik fiziğine ve finansa gider. Lagrange çarpanı <strong>Optimizasyon</strong> dersinde eşitsizlik kısıtlarına (Karush–Kuhn–Tucker koşulları) ve iktisattaki gölge fiyata, Gauss integrali de <strong>Olasılık ve İstatistik</strong>'te normal dağılıma bağlanır."
    ],
    "topics": [
      "Vektör kalkülüsü",
      "Jacobian ve değişken değiştirme",
      "Taylor açılımı ve Hessian",
      "KKT koşulları",
      "Sayısal türev ve kareleme",
      "Monte Carlo yöntemleri",
      "Gradyan inişi"
    ]
  },
  "quiz": [
    {
      "question": "Gradyan (3, 4) ise en büyük yön türevi kaçtır?",
      "answer": 1,
      "options": [
        "3 birim",
        "5 birim",
        "4 birim",
        "7 birim"
      ],
      "explanation": "En büyük değer gradyanın uzunluğu olan √(9 + 16) olur."
    },
    {
      "question": "Gradyan (3, 4) iken hangi yönde ilk eğim sıfırdır?",
      "answer": 1,
      "options": [
        "(4, 3)",
        "(4, −3)",
        "(3, 4)",
        "(1, 0)"
      ],
      "explanation": "(3 × 4) + (4 × −3) sıfırdır. Normalleştirme bu sonucu değiştirmez."
    },
    {
      "question": "Bir hücrenin alanı 2 m², ortalama yüksekliği 3 m. Hacme katkısı kaçtır?",
      "answer": 1,
      "options": [
        "5 m³",
        "6 m³",
        "1,5 m³",
        "9 m³"
      ],
      "explanation": "Alanla ortalama yükseklik çarpılır. Birim metreküp olur."
    }
  ],
  "next": [
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "Kısmi türevin tek değişkenli kökü: kesen eğiminin limiti, tek yanlı limitler ve adım fazla küçülünce bilgisayarın neden yanılmaya başladığı."
    },
    {
      "href": "riemann-toplamlari.html",
      "title": "Riemann Toplamları ve Sayısal İntegral",
      "why": "Çift integraldeki hücre toplamının tek boyutlu hâli: dikdörtgen, yamuk ve parabol kurallarının hatasını log–log grafikten ölç, Monte Carlo'yu deterministik kurallarla yarıştır."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi: Fonksiyonları Polinomlarla Yakalamak",
      "why": "Teğet düzlemin ve ½s²uᵀHu teriminin arkasındaki fikir: türevlerden polinom kurmak ve kalanın derece arttıkça nasıl küçüldüğünü ölçmek."
    },
    {
      "href": "integral.html",
      "title": "İntegral: Birikim, Temel Teorem ve Uygulamalar",
      "why": "Birikim fikri, temel teorem, dilimleyerek hacim ve sonsuza uzanan has olmayan integraller: Gauss integralinin tek boyutlu zemini."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Calculus Volume 3",
      "url": "https://openstax.org/details/books/calculus-volume-3",
      "note": "Kısmi türev, yönlü türev ve gradyan, Lagrange çarpanları, kutupsal koordinatta çift integral; açık lisans ders kitabı (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 18.02SC Multivariable Calculus",
      "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
      "note": "Aynı konuların ders videoları, notları ve problem setleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Gaussian integral",
      "url": "https://en.wikipedia.org/wiki/Gaussian_integral",
      "note": "Kutupsal koordinatlarla kanıt ve tarihçe: de Moivre 1733, Gauss 1809, Laplace ve Poisson (İngilizce)."
    },
    {
      "title": "Wikipedia · Lagrange multiplier",
      "url": "https://en.wikipedia.org/wiki/Lagrange_multiplier",
      "note": "Yöntemin geometrisi ve çarpanın en iyi değerin kısıta göre değişim hızı, yani gölge fiyat olarak yorumu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Doğu yamacı": {
      "at": 500,
      "question": "Ok 180°’ye geldi. Aynı anda haritada ve sağdaki eğride ne görüyorsun?",
      "description": "Ok batıya, eş yükselti çizgisine dik bakıyor. Yön türevi +3 ile en yüksek değerinde."
    },
    "Kuzey yamacı": {
      "at": 500,
      "question": "Batıya döndün. Eğimin sıfır olması burada zirvede olduğunu gösterir mi?",
      "description": "Batı yönü bu noktada elipse teğet. Eğim bu yönde sıfır. Güneye döndüğünde hâlâ yükselebilirsin."
    }
  },
  "reading": {
    "question": "İlk anda yokuş yoksa adım sonunda da aynı yükseklikte mi olursun?",
    "intro": "Yuvarlak bir tepenin yamacındasın. Haritadaki yükseklik çizgisine tam teğet bir yol tutturuyorsun. Dümdüz ilerlemekle kıvrılan çizgiyi izlemek seni aynı yere götürür mü?",
    "lens": "İki ayrı yamaçta batıya bak. Eş yükselti çizgisini kesen bir yönle çizgiye teğet bir yönün eğimlerini karşılaştır.",
    "practice": "Yönü ve adım boyunu ayrı değiştir",
    "takeaway": "Yön türevi ilk andaki değişim hızıdır. Sonlu bir adımın sonundaki yükseklik için yolun devamındaki eğimi de bilmen gerekir. İlk tahmin ile ölçüm arasındaki fark, yüzeyin eğriliğine dair ipucu verir."
  }
};
