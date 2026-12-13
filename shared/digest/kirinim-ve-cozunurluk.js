window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kirinim-ve-cozunurluk"] = {
  "predict": "Açıklık büyüdükçe iki ışık lekesinin arasında nasıl bir çukur oluşur?",
  "transfer": {
    "prompt": "Aynı dalga boyunda çalışan iki ideal teleskoptan birinin ayna çapı diğerinin iki katı. Uzak bir çift yıldızı ayırt etmek için hangisini seçersin?",
    "answer": "Büyük ayna bu gözlem için daha elverişlidir. Dairesel açıklıkta kırınımın belirlediği en küçük ayırma açısı, çap ikiye katlanınca yarıya iner. Atmosferdeki çalkantı bu kazancı gözlem sırasında sınırlayabilir."
  },
  slug: "kirinim-ve-cozunurluk",
  title: "Kırınım ve Çözünürlük: Tek Yarık, Rayleigh ve Abbe",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Dar bir yarıktan geçen ışık düzgün çizgide gitmez; ekranda (sin β/β)² deseni açılır. Aynı dalga mantığı teleskop gözbebeğinde iki yıldızı, mikroskop objektifinde iki noktayı ayırt edip edemeyeceğinizi söyler.",
  hook:
    "Işığı tek bir yarıktan geçir; Fraunhofer düzeninde ekranda merkezden dışarı doğru inen parlak bir çubuk ve iki yana açılan daha zayıf saçaklar görürsün. Yarığı ikiye bölsen çift yarık girişimi çıkar — burada ise tek açıklığın kenarlarından gelen dalgacıklar birbirine karışır ve ilk karanlık çizgi açısı yalnızca λ/a ile ölçülür.",
  bigIdea:
    "Kırınım, dalganın sınırda bükülmesidir: tek yarıkta yoğunluk <em>(sin β/β)²</em> ile dağılır, dairesel açıklıkta <em>[2J₁(z)/z]²</em> Airy diski oluşur. Çözünürlük sorusu, iki kaynağın tepelerinin birbirinin dibine kadar ayrılıp ayrılmadığına döner; ölçütler Rayleigh (1,22 λ/D) ve Abbe (λ/(2 NA)) ile formüle edilir.",
  story: [
    "17. yüzyılda Francesco Grimaldi, parlak bir nesnenin gölgesinin beklenenden geniş ve kenarlarında renkli çizgiler taşıdığını gözlemiş ve latince <em>diffractionem</em> (kırınım) demişti; ışığın düz çizgide gitmek zorunda olmadığını ilk kez açıkça söyleyen bu gözlemdir. Isaac Newton dalganın kenarda kırıldığını kabul eder ama ışığı tanecik sayar; dalga kuramı Fresnel ve Young ile güçlenince açıklıktan geçen ışığın yön dağılımını hesaplamak zorunlu hâle gelir. Joseph von Fraunhofer, 19. yüzyılın başında tek yarıktaki karanlık çizgileri ölçülebilir kılmış; bugünün ders kitaplarındaki (sin β/β)² ifadesi bu uzak alan (Fraunhofer) limitinin özetidir.",
    "Teleskopta sorun dairesel gözbebeği veya aynadır. George Biddell Airy, 1835'te dairesel açıklığın merkez diski ve halkalarını Bessel fonksiyonlarıyla tarif etti; bu profil bugün hâlâ «Airy diski» diye anılır. Lord Rayleigh 1879'da iki eş parlak noktanın «çözülmüş» sayılması için birinin tepe noktasının ötekinin ilk dip noktasına denk gelmesi gerektiğini önerdi; dairesel açıklıkta bu koşul θ<sub>min</sub> = 1,22 λ/D verir ve teleskop optiğinin temel ölçütlerinden biri oldu.",
    "Mikroskopta ölçek küçülür ama ilke aynıdır. Ernst Abbe, 1873'te Jena'daki Carl Zeiss ile çalışırken görüntünün yalnızca mercek kusuru değil, dalga boyu ve objektifin sayısal açıklığı (NA) ile sınırlı olduğunu gösterdi. Abbe'nin öğretim sınırı d<sub>min</sub> = λ/(2 NA), ayrık uzaysal frekans bandını tanımlar; teleskoptaki 0,61 λ/NA ifadesi aynı hikâyede ikinci bir karşılaştırma satırıdır. Süper çözünürlük, yapılandırılmış ışık ve elektron mikroskopları bu öğretim üst sınırını aşabilir; sayfa bilinçli olarak klasik Fraunhofer ve ideal açıklık varsayımında kalır.",
  ],
  core: [
    {
      heading: "Tek yarık: β, sinc ve ilk minimum",
      body:
        "Monokromatik düz dalga dar bir yarıktan geçince ekrandaki normalize yoğunluk <strong>I/I₀ = (sin β/β)²</strong> biçimindedir; burada <strong>β = π a sinθ/λ</strong> ve a yarık genişliğidir. β = 0'da limit sin β/β → 1, merkez tepe tam parlaklıktadır. İlk sıfır sin β = 0'dan gelir; β = π iken <strong>a sinθ = λ</strong>, yani <strong>sinθ = λ/a</strong>. Küçük açılarda θ ≈ sinθ; ekran L uzaktaysa ilk minimum tek tarafta <strong>y ≈ L tanθ</strong> konumuna düşer ve merkez lobun genişliği 2y olur. Varsayılanda λ = 550 nm, a = 50 µm, L = 1,5 m için sinθ = 0,011, θ ≈ 11 mrad, y = 16,5 mm ve 2y = 33 mm okunur. Yarık genişledikçe sinθ küçülür: desen içeri daralır. Dalga boyu büyürse sinθ büyür: desen genişler.",
      formula: "I/I₀ = (sin β/β)²,  β = πa sinθ/λ  ·  ilk minimum: sinθ = λ/a",
      formulaNote: "Fraunhofer (uzak alan); düzlemsel ekran ve küçük açı yaklaşımı. Geniş açılarda tam ifade tanθ kullanır.",
    },
    {
      heading: "Girişimden ayrım: tek açıklık, çift yarık değil",
      body:
        "Young'un çift yarığında iki koherent kaynak yol farkıyla <strong>bindirme</strong> üretir; ardışık aydınlık aralığı Δy = λL/d ile ölçülür. Tek yarıkta ise tek bir açıklığın kenarları Huygens kaynakları gibi davranır ve desen kırınım integralinden çıkar; merkez lobun genişliği λ/a ile belirlenir, L yalnızca ölçeği ekrana taşır. Çift yarık deseninin üstüne (sin β/β)² zarfı oturur; bu sayfada zarfın kendisi konudur. λ ve a aynı olsa bile çift yarıkta saçak aralığı d'ye, tek yarıkta merkez genişliği a'ya bağlıdır. İki deneyi yan yana kurmak, bindirmenin periyodik saçakları ile tek yarığın geniş merkez lobunu karıştırmayı önler.",
      formula: "Çift yarık: Δy = λL/d  ·  Tek yarık: sinθ₁ = λ/a",
      formulaNote: "Komşu sayfa <a href='klasik-girisim.html'>Young'un Çift Yarık Deneyi: Işığın Girişimi</a> bindirmeyi; burada tek açıklık kırınımı modellenir.",
    },
    {
      heading: "Dairesel açıklık ve Rayleigh ölçütü",
      body:
        "Gözbebeği veya dairesel ayna Fraunhofer düzeninde <strong>I ∝ [2J₁(z)/z]²</strong> profiline sahiptir; z = πD sinθ/λ, D açıklık çapıdır. Merkez disk dışındaki enerji zayıf halkalara gider; ilk karanlık halkanın açısı yaklaşık <strong>θ<sub>min</sub> = 1,22 λ/D</strong> açısındadır. İki özdeş nokta kaynağının açısal aralığı α, Rayleigh tanımına göre çözülmüş kabul edilirken α ≥ θ<sub>min</sub> olmalıdır. Sayfada D = 20 mm, λ = 550 nm için θ<sub>min</sub> ≈ 6,92 yay saniyesi, α = 10″ seçildiğinde durum «Çözülmüş» ve oran α/θ<sub>min</sub> ≈ 1,45 çıkar. Açıklığı iki katına çıkarmak θ<sub>min</sub>'i yarıya indirir; kırmızıya kayan λ ise θ<sub>min</sub>'i büyütür ve çözünürlük kötüleşir.",
      formula: "θ<sub>min</sub> = 1,22 λ/D  ·  çözülmüş: α ≥ θ<sub>min</sub>",
      formulaNote: "İki eş parlaklıklı nokta kaynağı varsayımı; kesit yalnız θ düzleminde gösterilir.",
    },
    {
      heading: "Abbe sınırı ve Rayleigh okuması",
      body:
        "Mikroskop objektifinin <strong>sayısal açıklığı</strong> NA, kırılma ve giriş açısını birleştirir. Abbe öğretim biçimi <strong>d<sub>min</sub> = λ/(2 NA)</strong> ayrık uzaysal frekans bandının üst sınırını verir; karşılaştırma satırı <strong>d<sub>R</sub> = 0,61 λ/NA</strong> dairesel açıklık Rayleigh okumasıyla aynı ailede durur (0,61/0,5 ≈ 1,22 ilişkisi). NA = 0,65 ve λ = 550 nm'de d<sub>min</sub> ≈ 423,1 nm, d<sub>R</sub> ≈ 516,2 nm okunur. İki nokta aralığı d = 350 nm seçildiğinde d < d<sub>min</sub> olduğundan durum «Abbe altında (d < d<sub>min</sub>)» yazar. NA iki katına çıkınca d<sub>min</sub> yarıya iner; daha mavi ışık da kısa λ ile sınırı aşağı çeker. Süper çözünürlük teknikleri bu klasik bandı bilinçli olarak aşmayı hedefler.",
      formula: "d<sub>min</sub> = λ/(2 NA)  ·  d<sub>R</sub> = 0,61 λ/NA",
      formulaNote: "Transmisyon ışık mikroskobu, tek λ, ideal objektif. Model Gauss benzeri çift tepe profili kullanır.",
    },
    {
      heading: "Modelin sınırları",
      body:
        "Üç laboratuvar da monokromatik Fraunhofer varsayımında çalışır: kaynak sonsuz uzakta ya da linse odaklandı, yarık kenarları keskin ve sonsuz ince, atmosfer ve dedektör gürültüsü yok. Tek yarık grafiği I/I₀ eğrisi verir; Rayleigh ve Abbe bölümleri öğretim eğrileriyle durum satırı okur. Abbe ifadesi eksenel uzaysal frekans bandını sınırlar; faz kontrastı, yapılandırılmış aydınlatma ve STED gibi yöntemler sayfanın kapsamı dışındadır. Çift yarık girişimi ve kırınımın çarpımı bu sayfada ayrı bir sekme değildir; tam desen için komşu girişim sayfasına bakılır.",
      formula: "Fraunhofer: düz dalga + uzak ekran  ·  Abbe: d ≥ λ/(2 NA) ayırt edilebilir",
      formulaNote: "Başlangıç değerleri düğmesi her laboratuvarı varsayılana döndürür.",
    },
  ],
  lab: {
    intro:
      "<a href='#kirinim-minimum-atolyesi'>λ = 550 nm ve a = 50 µm yarıkta ilk minimum nerede?</a> sorusunu atölyede tahmin edip modelle karşılaştırabilirsin. Sayfada üç laboratuvar ve bir atölye vardır: <a href='#tek-yarik'>Tek yarık Fraunhofer</a> bölümünde Dalga boyu λ, Yarık genişliği a ve Ekran uzaklığı L kaydırıcılarıyla sinθ, θ, y ve 2y okunur; turkuaz eğri I/I₀, dikey kesik çizgiler ilk minimumlarda. <a href='#rayleigh'>Rayleigh ölçütü</a> bölümünde Açıklık çapı D, λ ve Nokta ayrımı α ile θ<sub>min</sub>, çözünürlük durumu ve α/θ<sub>min</sub> oranı ölçülür. <a href='#abbe'>Abbe mikroskop sınırı</a> bölümünde NA, λ ve İki nokta aralığı d ile Abbe d<sub>min</sub>, Rayleigh d<sub>R</sub> ve Abbe'ye göre çözünürlük kartları güncellenir. Her bölümde <strong>Başlangıç değerleri</strong> varsayılanlara döner; <strong>Veri tablosu</strong> örnek satırları açar.",
    experiments: [
      {
        title: "İlk minimum: λ/a oranını ekrana taşımak",
        predict:
          "Varsayılan ayar (λ = 550 nm, a = 50 µm, L = 1,5 m) için sinθ = λ/a kaç olmalı? a'yı 100 µm'ye çıkarırsan sinθ ve ekrandaki y yarıya iner mi? λ'yı 440 nm'e indirirsen 2y nasıl değişir?",
        do: "<a href='#tek-yarik'>Tek yarık</a> bölümünde Başlangıç değerleri'ne bas; İlk minimum sinθ, Açısal konum θ, İlk minimum y ve Merkez saçağı 2y kartlarını oku. Yarık genişliği a'yı 100 µm yap, sonra λ'yı 440 nm'e getir; her seferinde dört kartı ve grafiğin ilk minimum çizgilerini izle.",
        observe:
          "Varsayılanda sinθ = 0,011, θ = 11 mrad, y = 16,5 mm, 2y = 33 mm. a = 100 µm'de sinθ = 0,0055, θ ≈ 5,5 mrad, y ≈ 8,25 mm, 2y ≈ 16,5 mm: tam yarı. λ = 440 nm'de sinθ = 0,0088, 2y ≈ 26,4 mm.",
        explain:
          "sinθ = λ/a doğrudan boyut oranıdır; L yalnızca aynı açıyı milimetreye çevirir. Geniş yarık kırınımı daraltır çünkü kenarlar birbirine yaklaşır; kısa dalga boyu deseni genişletir. Atölyedeki doğru seçenek sinθ = 0,011 ve θ ≈ 11 mrad'dır; β = π koşulu ile a sinθ = λ aynı sonucu verir.",
      },
      {
        title: "Rayleigh: α ile θ_min'i kıyaslamak",
        predict:
          "D = 20 mm ve λ = 550 nm için θ_min = 1,22 λ/D'yi yay saniyesine çevir. α = 10″ ile durum «Çözülmüş» mü? α'yı 5″ yapınca oran ve durum ne olur?",
        do: "<a href='#rayleigh'>Rayleigh</a> bölümünde Başlangıç değerleri'ne bas; θ_min ve α kartlarını, Durum satırını ve α/θ_min oranını not et. Nokta ayrımı α'yı 5,0″, ardından 15,0″ yap.",
        observe:
          "Varsayılanda θ_min = 6,92 arcsn, α = 10 arcsn, Durum «Çözülmüş», oran 1,45. α = 5″'de durum «Çözülmemiş», oran ≈ 0,72. α = 15″'de yine çözülmüş, oran ≈ 2,17.",
        explain:
          "Rayleigh ölçütü bir karar kuralıdır: α ≥ θ_min olduğunda iki Airy tepesi birbirine yeterince yakın değildir. Oran α/θ_min > 1 çözülmüş tarafını gösterir. D'yi küçültmek veya λ'yı büyütmek θ_min'i büyütür; aynı α ile çözünürlük kötüleşir.",
      },
      {
        title: "Abbe altında iki nokta",
        predict:
          "NA = 0,65 ve λ = 550 nm için d_min = λ/(2 NA) ve d_R = 0,61 λ/NA kaç nanometre? d = 350 nm seçildiğinde Abbe durumu ne yazar?",
        do: "<a href='#abbe'>Abbe</a> bölümünde Başlangıç değerleri'ne bas. d_min Abbe, Rayleigh d_R ve Abbe'ye göre çözünürlük kartlarını oku. İki nokta aralığı d'yi 500 nm, sonra 400 nm yap; turuncu profil ile mor kesikli referansları karşılaştır.",
        observe:
          "Varsayılanda d_min = 423,1 nm, d_R = 516,2 nm, d = 350 nm, durum «Abbe altında (d < d_min)». d = 500 nm'de d ≥ d_min ve ayırt edilebilir tarafına geçilir. d = 400 nm hâlâ Abbe altındadır.",
        explain:
          "Abbe sınırı d_min ile ölçülür; d_R daha gevşek bir karşılaştırma satırıdır. 350 nm aralık, 423,1 nm eşiğinin altında kaldığı için model çözülmemiş der. NA artınca d_min küçülür; yeşil lazerden kırmızıya kaymak λ ile sınırı yukarı iter.",
      },
      {
        title: "Atölye tahmini ve laboratuvara köprü",
        predict:
          "550 nm ve 50 µm için λ/a = 0,011. Seçenekler arasında sinθ = 0,11 (ondalık kayması) ile sinθ = 0,011'i ayırt edebilir misin? Doğru cevap seçildiğinde geri bildirim ne der?",
        do: "<a href='#kirinim-minimum-atolyesi'>Atölye</a> bölümünde «sinθ = 0,011 ve θ ≈ 11 mrad» seçeneğini işaretle; β = π ve sinθ = λ/a gerekçeni yaz ve gönder. Karşılaştırma sonrası «Tek yarık laboratuvarını atölye değerlerinde aç» düğmesine bas.",
        observe:
          "Doğru seçenekte model ölçümü sinθ = 0,011, θ = 11,00 mrad ve y = 16,50 mm (tek taraf) bildirir. Düğme <a href='#tek-yarik'>tek yarık</a> kaydırıcılarını 550 nm, 50 µm ve 1,5 m'ye ayarlar ve veri tablosunu açar.",
        explain:
          "Hata çoğu zaman bir onluk basamak kaymasıdır: 0,011 ile 0,11 arasında tam bir sıra fark vardır. Laboratuvara geçmek, formülü kaydırmadan sayısal doğrulama sağlar; gerekçe alanı β = π'de (sin β/β)²'nin sıfıra indiğini hatırlatmalıdır.",
      },
    ],
  },
  wow: [
    {
      title: "Haberleşmenin en ince çizgisi",
      body:
        "Tek bir optik yarıktaki ilk minimum açısı yalnızca λ/a'dır; bu yüzden lazer holografisi ve yüksek lümen projeksiyonunda difrakif optik elemanlar binlerce mikrometrelik yarığı tek camda üretir. Aynı (sin β/β)² fiziği, ışığın yönünü cetvelle kontrol etmeyi ucuzlaştırmıştır; Fraunhofer düzeninde ekrandaki milimetre, kaynaktaki nanometre ile doğrudan bağlıdır.",
    },
    {
      title: "Hubble ve «Airy»",
      body:
        "Uzay teleskoplarının «bulanıklığı» çoğu zaman atmosferden önce dairesel aynanın Airy diskinden gelir. James Webb Uzay Teleskobu'nun 6,5 m aynası bile 2 μm'de θ<sub>min</sub> ≈ 1,22 λ/D ölçeğinde çalışır; iki yakın kaynağı ayırmak için aralığın bu açısal bandın üstünde olması gerekir. Rayleigh ölçütü, astronomide hâlâ ilk tartışma satırıdır.",
    },
    {
      title: "Abbe'nin mikroskop devrimi",
      body:
        "Ernst Abbe, mikroskobun çözünürlüğünün sonsuz olmadığını kanıtlamadan önce lensler «ne kadar parlak ve düzgün» sorusuyla üretiliyordu. NA ve λ ile d<sub>min</sub> = λ/(2 NA) formülü, biyolojide hücreyi gören ışığın neden 200 nm mertebesinde durduğunu açıkladı ve elektron mikroskobunun aranmasına zemin hazırladı.",
    },
  ],
  worked: {
    title: "Tek yarıkta ilk karanlık çizgiyi bulmak",
    prompt:
      "Monokromatik ışık (λ = 550 nm) genişliği a = 50 µm olan tek yarıktan geçiyor; Fraunhofer düzeninde ekran L = 1,5 m uzakta. (a) İlk minimum için sinθ ve θ (mrad) değerlerini bul. (b) İlk karanlık çizginin merkezden uzaklığı y ve merkez lob genişliği 2y kaç milimetre? (c) Aynı λ ile yarık iki katına (100 µm) çıkarsa y nasıl değişir?",
    steps: [
      "İlk minimum: a sinθ = λ, sinθ = λ/a = (550 × 10⁻⁹ m)/(50 × 10⁻⁶ m) = 1,1 × 10⁻² = 0,011. Küçük açıda θ ≈ sinθ = 0,011 rad = 11 mrad.",
      "Konum: y = L tanθ ≈ Lθ = 1,5 m × 0,011 = 0,0165 m = 16,5 mm (tek taraf). Merkez lob 2y = 33,0 mm.",
      "a = 100 µm'de sinθ yarıya iner (0,0055); aynı L için y ≈ 8,25 mm ve 2y ≈ 16,5 mm. Geniş yarık daha dar desen verir.",
      "Sayfada λ = 550 nm, a = 50 µm, L = 1,5 m seçildiğinde kartlar sinθ = 0,011, θ = 11 mrad, y = 16,5 mm ve 2y = 33 mm okur; atölye geri bildirimi aynı sayıları verir.",
    ],
    result:
      "Ekranın merkezinden ilk karanlık noktaya uzaklık 16,5 mm’dir. Ortadaki aydınlık şerit iki karanlık nokta arasında uzandığı için genişliği 33 mm olur. Yarık genişliği iki katına çıkarıldığında bu küçük açılı düzende uzaklık yaklaşık 8,25 mm’ye, şerit genişliği 16,5 mm’ye iner.",
  },
  misconceptions: [
    {
      myth: "Tek yarıktaki koyu çizgiler, çift yarıktaki karanlık saçaklarla aynı mekanizmadan gelir.",
      truth:
        "Çift yarıkta iki kaynak yol farkıyla söndürür; aralık Δy = λL/d'dir. Tek yarıkta ise tek açıklığın kırınımı (sin β/β)² ile dağılım oluşur; ilk minimum sinθ = λ/a ile belirlenir ve d parametresi yoktur. Aynı λ ve L olsa bile iki düzenek farklı formül taşır; komşu girişim sayfası bindirmeyi, bu sayfa tek açıklığı modeller.",
    },
    {
      myth: "Yarığı daraltırsan kırınım deseni genişler.",
      truth:
        "Tam tersi: dar yarıkta sinθ = λ/a büyür, merkez lob ekranda dışa yayılır. Geniş yarık sinθ'yi küçültür ve 2y'yi daraltır. Karışıklık bazen çift yarıkta d arttıkça saçakların sıklaşmasıyla gelir; tek yarıkta kontrol parametresi a'dır.",
    },
    {
      myth: "Abbe d_min ile Rayleigh d_R aynı şeydir; hangisini yazarsan yaz olur.",
      truth:
        "Sayfa ikisini yan yana verir: d_min = λ/(2 NA) öğretim bandı, d_R = 0,61 λ/NA dairesel açıklık okumasıdır. Varsayılanda 423,1 nm ile 516,2 nm farklıdır; durum kartı Abbe d_min'e göre «Abbe altında» der. Mikroskopta hangi ölçütün kullanıldığını okumak gerekir.",
    },
  ],
  glossary: [
    { term: "Kırınım", definition: "Dalganın engel veya açıklık kenarında bükülüp yön dağılımına girmesi; tek yarıkta (sin β/β)² deseni." },
    { term: "Fraunhofer kırınımı", definition: "Kaynağın uzak olduğu (veya odak düzleminde ölçülen) uzak alan kırınımı; sinθ ≈ tanθ yaklaşımı geçerlidir." },
    { term: "β (beta)", definition: "Tek yarıkta β = πa sinθ/λ; yoğunluk (sin β/β)² ile verilir, ilk minimum β = π'de." },
    { term: "Airy diski", definition: "Dairesel açıklıktan gelen ışığın [2J₁(z)/z]² yoğunluk profili; merkez disk enerjinin çoğunu taşır." },
    { term: "Rayleigh ölçütü", definition: "İki eş kaynağın çözülmüş sayılması için α ≥ θ_min koşulu; dairesel açıklıkta θ_min = 1,22 λ/D." },
    { term: "Sayısal açıklık (NA)", definition: "Mikroskop objektifinin açı ve kırılmayla tanımlanan açıklığı; Abbe sınırında d_min = λ/(2 NA)." },
    { term: "Abbe sınırı", definition: "Klasik mikroskopta ayırt edilebilir mesafenin λ ve NA ile sınırlı olduğu öğretim üst sınırı." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Fizik II / Dalgalar ve Optik</strong> dersinde kırınım integralinden Fraunhofer deseni çıkar: ekrandaki alan, açıklık fonksiyonunun Fourier dönüşümünün karesidir. Tek yarık dikdörtgen açıklık → sinc katsayısı; dairesel açıklık → Bessel profili. Çözünürlük, bu dönüşümün ana lob genişliği ile ilişkilidir: dar ana lob uzaysal frekanslarda geniş bant demektir. Mikroskopta Abbe, objektifin aktardığı uzaysal frekans koniğini NA ile sınırlar; süper çözünürlük bu koniyi genişletmeyi veya yapay taşıyıcı frekanslar eklemeyi hedefler.",
      "Rayleigh ölçütü ile Abbe sınırı aynı «dalga sınırı» hikâyesinin iki ölçeğidir: açısal (teleskop) ve uzamsal (mikroskop). <strong>Fourier optiği</strong> ve konvolüsyon kuramı iki noktanın görüntüsünü tek diskin yayılması olarak yazar; çözünürlük analizi bu yayılmanın ne zaman iki tepe ayırt etmeye yetmediğini sorar. Elektron mikroskobunda λ çok küçüldüğü için Abbe sınırı nanometreye iner; foton enerjisi ve örnek hasarı başka tavanlar getirir.",
    ],
    topics: [
      "Fizik II / Dalgalar ve Optik",
      "Fourier optiği",
      "Fraunhofer kırınımı",
      "Bessel fonksiyonları ve Airy diski",
      "Mikroskop çözünürlük kuramı",
      "Süper çözünürlük (özet)",
    ],
  },
  quiz: [
    {
      question:
        "Tek yarıkta varsayılan ayar (λ = 550 nm, a = 50 µm, L = 1,5 m): yarık genişliği a iki katına çıkarılırsa 2y nasıl değişir?",
      options: [
        "İki katına çıkar; dar yarık daha çok kırınım yapar",
        "Değişmez; yalnızca çift yarıkta d etkilidir",
        "Yarıya iner; sinθ = λ/a küçülür",
        "Dört katına çıkar; L de artmalıdır",
      ],
      answer: 2,
      explanation:
        "İlk minimum sinθ = λ/a'dan gelir. a iki katına çıkınca sinθ yarıya iner; küçük açıda y ≈ Lθ de yarıya iner ve 2y ≈ 16,5 mm olur. L ve λ sabitken bu yalnızca a'ya bağlıdır.",
    },
    {
      question:
        "Rayleigh bölümünde D = 20 mm, λ = 550 nm. Dalga boyu 700 nm'e çıkarılırsa θ_min ve aynı α = 10″ ile çözünürlük durumu nasıl değişir?",
      options: [
        "θ_min küçülür, daha kolay çözülür",
        "θ_min değişmez, yalnızca Abbe etkilenir",
        "θ_min büyür, aynı α ile çözünürlük kötüleşebilir",
        "θ_min sıfır olur",
      ],
      answer: 2,
      explanation:
        "θ_min = 1,22 λ/D λ ile doğru orantılıdır. Kırmızıya kayınca θ_min büyür; α = 10″ sabit kalırsa α/θ_min oranı düşer ve çözülmemiş tarafa yaklaşılabilir.",
    },
    {
      question:
        "Abbe bölümünde λ ve d sabitken NA 0,65'ten 1,30'a çıkarılırsa d_min ve d = 350 nm için durum ne olur?",
      options: [
        "d_min iki katına çıkar, yine Abbe altında",
        "d_min yarıya iner, ayırt edilebilir olabilir",
        "d_min değişmez, yalnızca Rayleigh d_R değişir",
        "d_min sıfıra iner",
      ],
      answer: 1,
      explanation:
        "d_min = λ/(2 NA) NA ile ters orantılıdır. NA iki katına çıkınca d_min ≈ 211,5 nm olur; 350 nm artık d_min üstünde kalır ve model ayırt edilebilir tarafına geçer.",
    },
  ],
  next: [
    { href: "klasik-girisim.html", title: "Young'un Çift Yarık Deneyi: Işığın Girişimi", why: "Bindirme saçakları Δy = λL/d ile ölçülür; tek yarık kırınımı ile karıştırmamak için çift kaynak desenini yan yana kur." },
    { href: "optik-yansima-kirilma.html", title: "Işığın Yansıması ve Kırılması: Snell, Fresnel ve Tam İç Yansıma", why: "Mikroskopta NA kırılma ve giriş açısından gelir; Snell ve Fresnel sınırda yön ile payı birlikte belirler." },
    { href: "elektromanyetik-dalgalar-ve-polarizasyon.html", title: "Elektromanyetik Dalgalar ve Polarizasyon: Malus, Brewster, Dalga Plakaları", why: "Kırınımdaki λ ve açısal ölçek, EM dalganın dalga boyu ve polarizasyon düzlemiyle aynı optik düzenekte okunur." },
    { href: "mercek-isinlari.html", title: "İnce Mercekler: Işın Diyagramı ve Görüntü Oluşumu", why: "Fraunhofer düzeni çoğu zaman bir mercekle uzak alana taşınır; odak düzlemi ve görüntü mesafesi kırınım okumasını tamamlar." },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 3",
      url: "https://openstax.org/details/books/university-physics-volume-3",
      note: "Optik ve Modern Fizik (İngilizce, açık ders kitabı); 4. bölümde tek yarık (sin β/β)², çift yarık kırınımı, ızgaralar ve çözünürlük. Bölüm sayfası bağlantısı yerine kitap özeti: eski /pages/4-3-diffraction adresi artık açılmıyor.",
    },
    {
      title: "Feynman Lectures · Vol. I, Ch. 30: Diffraction",
      url: "https://www.feynmanlectures.caltech.edu/I_30.html",
      note: "Kırınım integralinin fikri ve açıklıktan yayılan dalganın yön dağılımı; girişim bölümünün devamı (İngilizce).",
    },
    {
      title: "Wikipedia · Rayleigh criterion",
      url: "https://en.wikipedia.org/wiki/Rayleigh_criterion",
      note: "İki noktanın çözünürlük tanımı ve 1,22 λ/D ölçeği (İngilizce).",
    },
    {
      title: "Wikipedia · Abbe diffraction limit",
      url: "https://en.wikipedia.org/wiki/Abbe_diffraction_limit",
      note: "d_min = λ/(2 NA) ve mikroskop çözünürlük tarihi (İngilizce).",
    },
    {
      title: "MIT OCW · 8.03 Physics III: Vibrations and Waves",
      url: "https://ocw.mit.edu/courses/8-03-physics-iii-vibrations-and-waves-fall-2004/pages/lecture-notes/",
      note: "Dalga optiği ve kırınım notları; Fraunhofer düzeni (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};