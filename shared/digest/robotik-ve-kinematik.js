window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["robotik-ve-kinematik"] = {
  "slug": "robotik-ve-kinematik",
  "title": "Robotik ve Kinematik: Eklem Açılarından Uç Noktaya ve Geri",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Kalem iki uca değebiliyor. Peki aradaki çizgiyi tamamlayabilir mi? İki çemberle dirseğin yerini bul, sonra robotun uzanamadığı bölgeyi keşfet.",
  "hook": "Robot kolu, çok yakındaki bir noktaya neden ulaşamaz? Masaya sabitlenmiş bir çizicinin iki çubuğu var. Çubuklar dirsekte birleşiyor, kalem ikinci çubuğun ucunda. Kalemi kendine doğru çek. Dirsek iyice katlandığında kalem tabana kadar gelebilir mi? Önce eşit boyda iki çubuk kullan, sonra birini kısalt.",
  "predict": "Dirseğin ilk duruşunu değiştirirsen kalemin ulaştığı son nokta da değişir mi? İki duruş arasındaki açıklık ne zaman sıfıra iner?",
  "transfer": {
    "prompt": "Çubuk boyları 7 cm ve 4 cm. Kalem tabanın 2 cm önünden geçen yatay bir çizgi çizecek. Çizgi en yakın noktadan sağa ve sola 6’şar cm uzanıyor. İki uç da erişilebilir mi? Çizginin tamamını izleyebilir mi?",
    "answer": "Uzaklık aralığı 3–11 cm. Her iki ucun tabana uzaklığı √(6² + 2²) = √40 ≈ 6,32 cm. İki uç da aralıkta. Ancak çizginin ortası yalnız 2 cm uzakta. Kalem 3 cm’den daha yakına gelemediği için iki uç arasındaki çizgiyi tamamlayamaz."
  },
  "bigIdea": "Elindeki iki cetveli zıt yönlere yatır. Eşit boydalarsa ikinci cetvelin ucu başlangıca gelebilir. Biri daha kısaysa arada bir açıklık kalır. Robotun kalemi de aynı kurala uyar. Tabanın hemen çevresinde, kalemin değemediği bir bölge olabilir.",
  "story": [
    "“Robot” sözcüğü bir fabrikadan değil, bir tiyatro sahnesinden çıktı. Karel Čapek 1920'de yazdığı <em>R.U.R.</em> oyununda insan yerine çalışan yapay işçilere bu adı verdi; oyun Ocak 1921'de sahnelendi. Karel Čapek, sözcüğün asıl mucidinin ağabeyi ressam Josef Čapek olduğunu bir gazete yazısında anlatmıştır. Kök, Çekçede serflerin efendileri için yaptığı karşılıksız angarya anlamındaki <em>robota</em>dır. İlginç olan şu: oyundaki robotlar metal makineler değil, insanla karıştırılabilecek yapay biyolojik varlıklardı. Yirmi yıl sonra, Mayıs 1941'de <em>Astounding Science Fiction</em>'da yayımlanan “Liar!” öyküsünde Isaac Asimov <strong>robotics</strong> sözcüğünü kullandı; Oxford İngilizce Sözlüğü'ne göre bu, sözcüğün bilinen ilk kaydıdır.",
    "Bilim kurgu gerçeğe dönüşmekte gecikmedi. George Devol, programlanabilir bir el aktarma makinesi için 10 Aralık 1954'te patent başvurusu yaptı; patent 13 Haziran 1961'de verildi. Devol, iş ortağı Joseph Engelberger ile dünyanın ilk robot üreticisi sayılan Unimation şirketini kurdu. 1961'de ilk <strong>Unimate</strong>, General Motors'un New Jersey'deki (Ewing Township) Inland Fisher Guide fabrikasında çalışmaya başladı ve sıcak döküm parçalarını hattan almak gibi işçiler için tehlikeli bir işi üstlendi. Hidrolik tahrikli, beş serbestlik dereceli bu kol yaklaşık 1,8 ton (4000 libre) ağırlığındaydı ve yapacağı hareketleri bir manyetik tamburda saklıyordu.",
    "Kolları hesaplanabilir kılan dil de aynı yıllarda kuruldu. Jacques Denavit ve Richard Hartenberg 1955'te <em>Journal of Applied Mechanics</em>'te yayımladıkları makalede her eklemi dört sayıyla (θ, d, a, α) tanımlayan, eklemden ekleme matris çarpımıyla geçen bir gösterim önerdiler; bu sayfadaki A<sub>i</sub> = Rot(θ<sub>i</sub>)·Trans(L<sub>i</sub>, 0) matrisleri o gösterimin düzlemdeki en yalın hâlidir. 1969'da Stanford Üniversitesi'nde Victor Scheinman altı serbestlik dereceli <strong>Stanford kolu</strong>nu tasarladı: tabanda iki döner eklem, bir kayar eklem ve küresel bir bilek. Farklı eklem türlerini bir arada taşıdığı için bugün de ders kitaplarında kinematik örneği olarak kullanılır. Bugünkü kaynak, montaj ve cerrahi robotları üç boyutta, çoğu altı eklemle, ama bu sayfadaki aynı üç soruyu çözerek çalışır: uç nerede, oraya nasıl gidilir, nerede takılınır."
  ],
  "core": [
    {
      "heading": "Eklem açılarını bilirsen kalemi bulursun",
      "body": "İlk çubuğu masaya çizdiğin yatay çizgiye göre döndür. İkinci çubuğun açısını ilk çubuğa göre ölç. Kalemin konumunu bulmak için birinci çubuğun ucundan başlayarak ikinciyi yerleştir. Açılardan konuma giden bu hesaba <strong>ileri kinematik</strong> denir.",
      "formula": "x = L₁cos θ₁ + L₂cos(θ₁+θ₂), y = L₁sin θ₁ + L₂sin(θ₁+θ₂)",
      "formulaNote": "Homojen biçim: A<sub>i</sub> = [[cos θ<sub>i</sub>, −sin θ<sub>i</sub>, L<sub>i</sub>cos θ<sub>i</sub>], [sin θ<sub>i</sub>, cos θ<sub>i</sub>, L<sub>i</sub>sin θ<sub>i</sub>], [0, 0, 1]]. Üçüncü boyutta aynı fikir 4×4 matrislerle sürer.",
      "more": "Yatay ve düşey yer değiştirmeleri topla",
      "further": [
        "İki bağlantılı düzlemsel kolda birinci bağlantı θ₁ açısıyla durur, ikincisi ona göre θ₂ kadar döner; ikinci bağlantının yatayla yaptığı açı θ₁ + θ₂ olur. Uç nokta iki vektörün toplamıdır. Aynı hesabı matrislerle de yapabilirsin: her eklem için önce θ<sub>i</sub> kadar dön, sonra bağlantı boyunca L<sub>i</sub> kadar ilerle. Bu iki hareket 3×3 bir <strong>homojen matrise</strong> sığar; kolun tamamı T = A₁A₂ çarpımıdır. T'nin sol üst 2×2 bloğu ucun yönelimini, son sütunu konumunu verir. Sayfada iki yol aynı noktayı bulur; aradaki fark 2,2 × 10⁻¹⁶ m, yani yalnız bilgisayarın yuvarlama hatası kadardır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hedefi bilirsen dirseği ara",
      "body": "Pergeli tabana koyup birinci çubuğun boyuyla bir çember çiz. Sonra pergeli hedefe koyup ikinci çubuğun boyuyla başka bir çember çiz. Dirsek iki çemberin üzerinde birden bulunmalı. Her kesişim, aynı hedef için bir duruştur. Konumdan açılara giden bu soruya <strong>ters kinematik</strong> denir.",
      "formula": "cos θ₂ = (x² + y² − L₁² − L₂²) / (2L₁L₂),  θ₁ = atan2(y, x) − atan2(L₂sin θ₂, L₁ + L₂cos θ₂)",
      "formulaNote": "İki θ₂ değerinin her biri kendi θ₁'ini verir. Altı eklemli kollarda dal sayısı daha da artabilir.",
      "more": "Üçgenin kenarlarından açıları bul",
      "further": [
        "Taban, dirsek ve uç bir üçgen oluşturur; kenarları L₁, L₂ ve r = √(x² + y²). <strong>Kosinüs teoremi</strong> cos θ₂'yi doğrudan verir. Arkkosinüs işaret bilmez: θ₂ ve −θ₂ aynı üçgeni verir, bu yüzden genelde iki çözüm vardır. Sayfanın kuralında θ₂ < 0 <strong>dirsek yukarı</strong>, θ₂ > 0 <strong>dirsek aşağı</strong> dalıdır. Hedef halkanın sınırındaysa iki dal birleşir ve tek çözüm kalır; |cos θ₂| > 1 çıkarsa hedefe ulaşılamaz. L₁ = L₂ iken hedef tam tabandaysa θ₁ keyfidir: sonsuz çözüm vardır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki sınırın arasını boya",
      "body": "Kol tam açıldığında uç, tabandan iki boyun toplamı kadar uzaktadır. Tam katlandığında bu uzaklık boyların farkına iner. Taban çevresinde serbestçe dönebiliyorsan bu iki sınır arasındaki alan bir halkadır. Boylar eşitlenince ortadaki boşluk kapanır.",
      "formula": "A = ½ ∬ |L₁L₂ sin θ₂| dθ₁ dθ₂ = 4πL₁L₂",
      "formulaNote": "θ₁ üzerinden integral 2π, |sin θ₂| üzerinden 4 verir; ½ ile çarpınca 4πL₁L₂.",
      "more": "Halka alanı neden iki kez sayılabilir?",
      "further": [
        "Uç, tabandan en çok L₁ + L₂, en az |L₁ − L₂| uzağa gidebilir; erişilebilir bölge bir <strong>halkadır</strong>. Alanı π[(L₁+L₂)² − (L₁−L₂)²] = 4πL₁L₂ olur: L₁ = 1, L₂ = 0,7 m için 8,7965 m². Aynı sonuca değişken değiştirmeyle de ulaşılır: eklem açısı düzlemindeki küçük bir dθ₁dθ₂ karesi, uçta |det J|·dθ₁dθ₂ alanlı bir parçaya dönüşür. Eklem uzayının tamamını taradığında halkayı iki kez kaplarsın (dirsek yukarı ve dirsek aşağı), bu yüzden integralin yarısını almak gerekir. Dirsek |θ₂| ≤ θ<sub>sınır</sub> ile kısıtlanırsa iç yarıçap büyür ve alan 2πL₁L₂(1 − cos θ<sub>sınır</sub>) olur: ±90°'de 4,3982 m²."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Uzanabilmek ve hareket edebilmek",
      "body": "Tam açılmış kolun ucunu düşün. Bir eklemi çok az döndürdüğünde uç önce yana doğru gider. Bu duruşta ucun kol boyunca anlık hızı sıfırdır. Buna <strong>tekillik</strong> denir. Yeniden katlanmak mümkündür, ancak tam o anda uca içeri doğru sıfırdan farklı bir hız veremezsin.",
      "formula": "J = [[−L₁sin θ₁ − L₂sin θ₁₂, −L₂sin θ₁₂], [L₁cos θ₁ + L₂cos θ₁₂, L₂cos θ₁₂]],  det J = L₁L₂ sin θ₂",
      "formulaNote": "θ₁₂ = θ₁ + θ₂. Hız J ile, kuvvet Jᵀ ile taşınır; tekillikte kolun hareket edemediği yönde kuvveti tork harcamadan taşıması da buradan gelir.",
      "more": "Eklem hızları ve eklemlerdeki yükler",
      "further": [
        "<strong>Jacobian</strong> J, eklem hızlarını uç hızına çeviren 2×2 matristir: v = Jθ′ (θ′ = dθ/dt). Determinantı hesaplandığında θ₁ tümüyle düşer: det J = L₁L₂ sin θ₂. Kol gerginken (θ₂ = 0°) ya da katlıyken (±180°) det J = 0 olur; uç radyal yönde hareket edemez, θ′ = J⁻¹v tanımsızlaşır. Yakınında eklem hızları patlar: uç tabana doğru r′ hızıyla giderken |θ′₂| = r|r′|/(L₁L₂|sin θ₂|). Birim eklem hızlarının uçta çizdiği şekil bir elipstir; yarı eksenleri J'nin tekil değerleri σ₁ ve σ₂, alanı πσ₁σ₂ = π|det J|'dir. Aynı matrisin devriği kuvveti taşır: uç F kuvveti uygularken eklemlerde gereken tork τ = JᵀF. Bu, sanal işten gelir: τ·θ′ = F·v, yani eklemlerin gücü uçtaki güce eşittir.",
        "L₁ = 1,00 m ve L₂ = 0,70 m kolun ucu (1,20; 0,60) m noktasına gidecek ve orada yüzeye aşağı doğru 10 N bastıracak, yani F = (0; −10) N. İki eklem çözümünü bul, det J'yi hesapla ve her iki duruşta eklemlerin vermesi gereken torkları karşılaştır.",
        "Erişim: r² = 1,20² + 0,60² = 1,80 m², r = 1,3416 m. Halka 0,30 ile 1,70 m arasında, hedef içeride. cos θ₂ = (1,80 − 1,00 − 0,49)/(2 · 1,00 · 0,70) = 0,31/1,40 = 0,2214.",
        "θ₂ = ±arccos 0,2214 = ±77,21°. atan2(0,60; 1,20) = 26,565° ve atan2(0,70 sin 77,21°; 1,00 + 0,70 cos 77,21°) = atan2(0,6826; 1,155) = 30,584°. Dirsek aşağı (θ₂ = +77,21°): θ₁ = 26,565° − 30,584° = −4,02°. Dirsek yukarı (θ₂ = −77,21°): θ₁ = 26,565° + 30,584° = 57,15°.",
        "det J = L₁L₂ sin θ₂ = 1,00 · 0,70 · sin 77,21° = 0,6826 m² (yukarı dalda işareti eksi). Büyüklüğü en büyük olası değer L₁L₂ = 0,70 m²'ye yakın: kol tekillikten uzak, iyi bir duruşta.",
        "τ = JᵀF. F<sub>x</sub> = 0 olduğundan τ₁ = (L₁cos θ₁ + L₂cos θ₁₂)F<sub>y</sub> = x·F<sub>y</sub> = 1,20 · (−10) = −12,0 N·m; iki dalda da aynı, çünkü omuz yalnız ucun yatay uzaklığını görür. τ₂ = L₂cos θ₁₂ · F<sub>y</sub> = (x − L₁cos θ₁)F<sub>y</sub>.",
        "Dirsek aşağı: τ₂ = (1,20 − cos 4,02°)(−10) = (1,20 − 0,9975)(−10) ≈ −2,02 N·m. Dirsek yukarı: τ₂ = (1,20 − cos 57,15°)(−10) = (1,20 − 0,5425)(−10) ≈ −6,57 N·m. Aynı uç, aynı kuvvet; dirsek motoru yukarı duruşta üç kattan fazla zorlanır.",
        "Sayfada dene: 03 · Jacobian ve tekillik sekmesinde θ₁ = −4°, θ₂ = 77° yap (açılar tam derece adımlıdır), F<sub>x</sub> 0, F<sub>y</sub> −10 kalsın. Tork kartı (−12,022; −2,047) N·m, det J 0,6821 m² gösterir; θ₁ = 57°, θ₂ = −77°'de (−12,024; −6,578) N·m. Küçük farklar yuvarlanmış açılardan gelir.",
        "İki eklem çözümü (−4,02°; 77,21°) ve (57,15°; −77,21°) olup her ikisinde |det J| ≈ 0,6826 m²’dir. Aynı uç noktasına aynı düşey kuvvet uygulandığından omuz ile kuvvet doğrusu arası 1,20 m kalır. Omuz torku bu yüzden her iki çözümde −12,0 N·m olur. Dirsek yer değiştirdiği için onun torku yaklaşık −2,0 veya −6,6 N·m çıkar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir noktadan ötekine git",
      "body": "Hedefi bulmak için açılara birer tahmin ver. Ucu nereye getirdiğine bak, hedefe kalan mesafeye göre açıları düzelt. Böyle bir <strong>sayısal çözüm</strong> seçtiğin ilk duruşa bağlı olabilir. Bir çizgi çizerken her yeni hedefe bir önceki duruştan başlamak hareketi izlemeyi kolaylaştırır.",
      "formula": "Δθ<sub>DLS</sub> = Jᵀ(JJᵀ + λ²I)⁻¹e,  e<sub>k+1</sub>/e<sub>k</sub> → λ²/(σ<sub>min</sub>² + λ²)",
      "formulaNote": "λ → 0 iken Newton'a, λ büyüdükçe küçük adımlı Jᵀ'ye yaklaşır. Yerel yöntemlerin hepsi başlangıç tahmininin yakınındaki dalı bulur.",
      "more": "Aynı hatayı üç yöntemle azalt",
      "further": [
        "Analitik çözüm her kol için bulunamaz; o zaman tahmin edip düzeltirsin. Hata e = hedef − uç olsun. <strong>Newton</strong> adımı Δθ = J⁻¹e'dir; çözüme yakınken hatanın karesiyle küçülür (mertebe 2) ama tekilliğe yakın J⁻¹ büyür ve adım fırlar. <strong>Jacobian devriği</strong> Δθ = αJᵀe her zaman hatayı azaltan yönde, ama doğrusal ve yavaş ilerler. <strong>Sönümlü en küçük kareler</strong> (DLS) ikisinin arasında durur: Δθ = Jᵀ(JJᵀ + λ²I)⁻¹e. Her tekil yönde adım σe/(σ² + λ²) olur; bu en çok e/(2λ) olabilir, yani tekillikte bile sınırlıdır. Bedeli, hatanın her adımda yalnız λ²/(σ<sub>min</sub>² + λ²) oranında küçülmesidir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#cizici-atolyesi'>Çizim masasında tahminini kaydet.</a> Sonra tabana en yakın noktayı kontrol et. Bir çizgiye bütünüyle erişebiliyorsan bu kez eklem hızlarına ve önündeki engele bak. Bu modelde motor torkunu ve yerçekimini hesaba katmıyoruz.",
    "experiments": [
      {
        "id": "deney-halkanin-alani-ve-izgaranin-payi",
        "title": "Halkanın boşluğu ne kadar büyük?",
        "predict": "Kolun parçaları 1 m ve 0,70 m uzunluğunda. Tabanın çevresinde kalemin erişemediği bölgenin alanı ne kadar? İki parçayı eşitlersen ne değişir?",
        "do": "İleri kinematik bölümünde alan ızgarasını 60’tan 120’ye, sonra 240’a çıkar. Sırayla “Dirsek ±90° ile sınırlı” ve “Eşit bağlantılar” düğmelerine bas.",
        "observe": "Serbest kolda iç yarıçap 0,30 m. Izgaradan ölçülen alan 9,18 m²’den 8,90 m²’ye inerken hesaplanan 8,80 m² değerine yaklaşıyor. Sınır konunca iç yarıçap 1,22 m’ye çıkıyor. Serbest ve eşit iki çubukta iç yarıçap sıfıra iniyor.",
        "explain": "İlk durumda ortadaki boşluk yaklaşık π × 0,30² = 0,28 m². Ekleme sınır koyunca katlanma tamamlanamadığı için bu bölge büyür. Izgara hücreleri sınırları tam izlemediği için alanı yaklaşık verir."
      },
      {
        "id": "deney-iki-cozum-uc-yontem",
        "title": "Aynı hedefe iki başlangıç",
        "predict": "İki çemberin kesiştiğini biliyorsun. Açılara farklı ilk değerler verdiğinde yöntemler aynı dirsek yerini mi bulur?",
        "do": "Ters kinematik bölümünde ilk hedefi koru. Üç yöntemin kaç adımda nereye ulaştığını oku. “Öbür dala başla” düğmesine basıp yeniden karşılaştır.",
        "observe": "Başta üç yöntem de dirseği aşağıda buluyor. Newton yöntemi 5 adımda yakınsıyor. Öbür başlangıçta dirsek yukarıda kalıyor ve Newton yöntemi 11 adım kullanıyor.",
        "explain": "Kalemin hedefi iki durumda da aynı. İlk tahmin, hesap boyunca hangi kesişime yaklaştığını etkiliyor. Bu yüzden bir yöntemi değerlendirirken hem adım sayısını hem de hangi çözümü bulduğunu kaydet."
      },
      {
        "id": "deney-gergin-kolda-patlayan-eklem-hizi",
        "title": "Tam uzamaya yaklaş",
        "predict": "Kalemin tabana doğru hızı sabitken dirseği giderek açıyorsun. Gerekli eklem hızı büyür mü, küçülür mü?",
        "do": "Jacobian ve tekillik bölümünde ucun hızını tabana doğru 0,20 m/s tut. İlk duruşu “Tekilliğe yakın” ve “Gergin” ayarlarıyla karşılaştır.",
        "observe": "Dirsek açısı 60°’den 2°’ye inince gerekli dirsek hızı yaklaşık 0,49 rad/s’den 13,92 rad/s’ye çıkıyor. Tam uzamada bu hareket için çözüm kalmıyor.",
        "explain": "Dirsek neredeyse tam açıkken küçük bir dönme esas olarak yan yönde harekete yol açar. İçe doğru aynı hızı sürdürmek için çok daha hızlı dönmek gerekir. Tam açıkken sonlu bir eklem hızı bu isteği karşılayamaz."
      },
      {
        "id": "deney-acilari-duz-cizgide-mi-ucu-duz-cizgide-mi-goturmeli",
        "title": "Kalemin yolunu seç",
        "predict": "İki eklemi aynı sürede hedef açılara getirirsen kalem doğru parçası boyunca mı ilerler? Engelin hangi yanından geçer?",
        "do": "Yörünge planlamayı sıfırla ve oynat. Eklem açılarını izleyen yolla ucu düz götüren yolu karşılaştır. Ardından beşinci derece profili seç ve başlangıç ivmesini oku.",
        "observe": "Eklem açılarına göre çizilen yol doğrudan yaklaşık 60 cm sapıyor ve engele çarpıyor. Kalemi doğru üzerinde tutan yol engele yaklaşık 26 cm uzaktan geçiyor. Beşinci derece profilde başlangıç ivmesi sıfır.",
        "explain": "Hedef açılara birlikte varmak kalemin arada hangi yoldan gideceğini tek başına belirlemez. Düz yolu seçtiğinde de süreyi kontrol et. Bu örnekte hız sınırını aşmamak için en az yaklaşık 2,19 saniye gerekiyor."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk robotlar etten kemikten yapılmıştı",
      "body": "Čapek'in 1920 tarihli R.U.R. oyunundaki robotlar dişli ve kablodan değil, insana benzeyen yapay biyolojik dokudan yapılmıştı; fabrikada birleştiriliyorlardı. Karel'in kendi anlatımına göre sözcüğü bulan da o değil, ağabeyi Josef Čapek'ti. Metal robot imgesi sonradan geldi."
    },
    {
      "title": "“Robotik” bir bilim kurgu öyküsünde doğdu",
      "body": "Oxford İngilizce Sözlüğü'ne göre <em>robotics</em> sözcüğünün bilinen ilk kaydı, Isaac Asimov'un Mayıs 1941'de Astounding Science Fiction'da yayımlanan “Liar!” öyküsüdür. Asimov bu adı gerçek bir mühendislik dalı için değil, kurguladığı bir gelecek için kullandı; dal ona yetişti."
    },
    {
      "title": "Alanı yalnız çarpım belirler",
      "body": "İki bağlantılı kolun ucunun taradığı alan 4πL₁L₂'dir; bağlantıların toplamı değil çarpımı önemlidir. 1,0 m + 0,7 m bir kol ile 1,4 m + 0,5 m bir kol aynı 8,7965 m²'yi tarar, biri daha uzağa uzansa da. Sayfada L₁ = 1,40 ve L₂ = 0,50 yapıp kuram kartına bak."
    }
  ],
  "worked": {
    "title": "Pergel açıklığını değiştirmeden dene",
    "prompt": "İki parçanın boyları 8 cm ve 5 cm. Eklemler serbestçe dönüyor. Kalemin tabandan 2, 3, 10 ve 13 cm uzaktaki dört ayrı hedefe kaç farklı duruşla değebileceğini bul.",
    "steps": [
      "Tam katlandığında açıklık 8 − 5 = 3 cm. Tam uzandığında 8 + 5 = 13 cm. Kalem bu aralığın dışına çıkamaz.",
      "2 cm’de küçük çember büyük çemberin içinde kalır. Ortak nokta yoktur. 3 cm’de iki çember içeriden birbirine değer. Tek dirsek yeri vardır.",
      "10 cm iki sınırın arasında. Çemberler iki yerde kesişir. Dirsek bir üstten, bir alttan yaklaşabilir. 13 cm’de iki çember dıştan teğet olur."
    ],
    "result": "Sırayla sıfır, bir, iki ve bir duruş. Hem iç sınırda hem de dış sınırda yalnız bir duruş buldun. Aynı hesabı eşit boydaki parçalar için yaptığında tabanda neyin değiştiğine bak."
  },
  "misconceptions": [
    {
      "myth": "Erişilebilir her noktaya kol tek bir duruşla ulaşır.",
      "truth": "Serbestçe dönen, farklı boydaki iki parçada halkanın sınırları arasında iki duruş bulunur. Sınırda iki duruş birleşir. Parçalar eşitse özel bir durum daha var. Uç tam tabana geldiğinde çemberler çakışır ve sonsuz sayıda duruş mümkün olur."
    },
    {
      "myth": "Newton yöntemi en hızlısı olduğuna göre her zaman en iyisidir.",
      "truth": "Varsayılan hedefte Newton 5 yinelemeyle kazanır. Ama <strong>Erişim dışı (2,00; 0,50)</strong> hedefinde kol gerilir, J tekilleşir ve Newton 3,267 m hatayla savrulur. Jᵀ ulaşılabilecek en kısa uzaklıkta, 0,3616 m'de durur; DLS λ = 0,10 iken 0,5737 m'de sıçrar, λ = 0,30 yapınca 37 yinelemede 0,3616 m'ye iner. Hız ile sağlamlık arasında bir seçim var."
    },
    {
      "myth": "Uç düz gitsin istiyorsan iki açıyı aynı anda düzgünce değiştirmek yeter.",
      "truth": "Açılar arasında doğrusal bir yol uçta eğri çizer. 04 · Yörünge planlama sekmesinin varsayılanında bu eğri AB doğrusundan 59,8 cm sapar ve engele çarpar. Ucu gerçekten düz götürmek için her an ters kinematik çözülür; bu Kartezyen yol da tekilliğe yaklaştığında çok yüksek eklem hızı ister (<strong>Deliğin kıyısından geçen doğru</strong>'da θ′₁ 6,235 rad/s)."
    },
    {
      "myth": "Kol tam gerginken en güçlü ve en becerikli hâlindedir.",
      "truth": "Gergin kol tekildir: det J = 0, elips bir doğru parçasına ezilir ve uç radyal yönde hiç hız üretemez. Öte yandan τ = JᵀF gereği kol boyunca etkiyen bir kuvveti eklem torku harcamadan taşır. Yani gergin kol bir yönde güçlü, aynı yönde hareketsizdir; bu ikisi aynı olgunun iki yüzüdür."
    }
  ],
  "glossary": [
    {
      "term": "İleri kinematik",
      "definition": "Eklem açıları bilinirken ucun konumunu ve yönelimini hesaplamak; her zaman tek bir cevabı vardır."
    },
    {
      "term": "Ters kinematik",
      "definition": "Ucun istenen konumu için eklem açılarını bulmak; iki, bir, sonsuz ya da hiç çözüm çıkabilir."
    },
    {
      "term": "Homojen dönüşüm matrisi",
      "definition": "Dönme ve ötelemeyi tek bir matris çarpımında birleştiren, düzlemde 3×3, uzayda 4×4 matris."
    },
    {
      "term": "Çalışma alanı",
      "definition": "Ucun ulaşabildiği noktaların kümesi; iki bağlantılı düzlemsel kolda iç yarıçapı |L₁ − L₂|, dış yarıçapı L₁ + L₂ olan halka."
    },
    {
      "term": "Jacobian (J)",
      "definition": "Eklem hızlarını uç hızına çeviren kısmi türevler matrisi: v = Jθ′. Devriği kuvveti eklem torkuna çevirir: τ = JᵀF."
    },
    {
      "term": "Tekillik",
      "definition": "det J = 0 olan duruş; kol bazı yönlerde hareket edemez ve o yönlere yakın hızlar için eklem hızları sınırsız büyür."
    },
    {
      "term": "Yöndürülebilirlik elipsi",
      "definition": "Birim büyüklükteki bütün eklem hızlarının uçta ürettiği hızların oluşturduğu elips (İngilizce <em>manipulability ellipse</em>); yarı eksenleri J'nin tekil değerleri, alanı π|det J|."
    },
    {
      "term": "Sönümlü en küçük kareler (DLS)",
      "definition": "Ters kinematik adımı Δθ = Jᵀ(JJᵀ + λ²I)⁻¹e; λ sönümü tekilliğe yakın adımın patlamasını önler, yakınsamayı yavaşlatır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her şey <strong>Doğrusal Cebir</strong> ve <strong>Çok Değişkenli Kalkülüs</strong> derslerinin doğrudan uygulamasıdır: homojen matrisler bileşke dönüşümdür, Jacobian çok değişkenli zincir kuralıdır, elips tekil değer ayrışımıdır, ½∬|det J| da değişken değiştirme formülüdür. Mühendislik fakültelerindeki <strong>Robotiğe Giriş</strong> dersinde aynı fikirler üç boyuta taşınır: her eklem dört Denavit–Hartenberg parametresiyle 4×4 bir matrise yazılır, altı eklemli bir kolun ters kinematiği için bilekteki eksenlerin kesiştiği özel yapılar kullanılır, tekillikler omuz, dirsek ve bilek tekillikleri diye sınıflanır.",
      "Sayfanın bilerek dışarıda bıraktığı şey <strong>dinamiktir</strong>. Gerçek kolda kütle ve eylemsizlik vardır; hareket denklemi M(θ)θ″ + C(θ, θ′)θ′ + g(θ) = τ biçimindedir ve Lagrange mekaniğiyle türetilir. Torkları üretecek motorları ve onları süren geri besleme döngülerini <strong>Kontrol Sistemleri</strong> dersi, yineleme yöntemlerinin yakınsamasını <strong>Sayısal Analiz</strong> dersi inceler. Yörünge planlama, engelden kaçınma ve en kısa süreli hareket ise eniyileme problemleri olarak lisansüstü düzeye kadar uzanır."
    ],
    "topics": [
      "Denavit–Hartenberg gösterimi",
      "Tekil değer ayrışımı",
      "Değişken değiştirme ve Jacobian",
      "Newton ve Levenberg–Marquardt yöntemleri",
      "Lagrange dinamiği",
      "Yörünge eniyilemesi"
    ]
  },
  "quiz": [
    {
      "question": "Parçaları 6 cm ve 4 cm olan serbest bir kolda tabandan 2 cm uzaktaki hedefe kaç farklı duruşla ulaşılır?",
      "options": [
        "Hiç ulaşılamaz",
        "İki farklı duruşla",
        "Yalnız bir",
        "Sonsuz sayıda"
      ],
      "answer": 2,
      "explanation": "Çemberler içten teğet olur. Çubuklar tam katlanır ve tek bir dirsek konumu kalır."
    },
    {
      "question": "Eşit boyda iki çubukla kalemi tam tabana getiriyorsun. Eklemler her yönde dönebiliyor. Dirsek nerede olabilir?",
      "options": [
        "Yalnız tabanın sağında",
        "Taban merkezli çemberin her noktasında",
        "Yalnızca iki kesişimde",
        "Tabanın üzerinde"
      ],
      "answer": 1,
      "explanation": "İki çemberin merkezleri ve yarıçapları aynı. Her noktaları ortak olduğu için ilk çubuğu dilediğin yöne uzatıp ikinciyle geri dönebilirsin."
    },
    {
      "question": "Bir çizginin iki ucu da erişim halkasında. Aradaki bir nokta iç yarıçaptan daha yakın. Ne olur?",
      "options": [
        "Kalem çizginin tamamını izleyemez.",
        "Süreyi uzatmak yeterlidir.",
        "Dirseği ters çevirmek yeterlidir.",
        "Kalem her noktayı iki duruşla izler."
      ],
      "answer": 0,
      "explanation": "Yakındaki nokta için iki çember kesişmez. Dirsek seçimini değiştirmek ya da süreyi uzatmak erişim sınırını değiştirmez."
    }
  ],
  "next": [
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Determinantın alan çarpanı olduğunu ve AB ile BA'nın neden farklı olduğunu ölç: Jacobian ve homojen matrislerin arkasındaki doğrusal cebir."
    },
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "τ = JᵀF'nin tek eklemli hâli: kaldıraç, kiriş ve merdivende ΣF = 0 ve Στ = 0 ile kuvvetin döndürme etkisi."
    },
    {
      "href": "mekatronik-muhendisligi.html",
      "title": "Mekatronik Mühendisliği Laboratuvarı",
      "why": "Eklemleri gerçekten döndüren parçalar: DC motor, enkoder, servo konumlama ve dişli oranı seçimi."
    },
    {
      "href": "kontrol-kurami.html",
      "title": "Kontrol Kuramı: Transfer Fonksiyonu, Kök Yeri, Bode ve PID",
      "why": "Planlanan yörüngeyi motora izletmek bir geri besleme problemidir: kutuplar, kararlılık payları ve PID ayarı."
    }
  ],
  "sources": [
    {
      "title": "George C. Devol · Programmed Article Transfer (1961)",
      "url": "https://patents.google.com/patent/US2988237A/en",
      "note": "Unimate’ın öncülü olan programlanabilir endüstri robotunun özgün patent belgesi. Nesne aktarmada konumların nasıl kaydedilip tekrarlandığını açıklar (İngilizce)."
    },
    {
      "title": "Wikipedia · Inverse kinematics",
      "url": "https://en.wikipedia.org/wiki/Inverse_kinematics",
      "note": "Analitik ve sayısal ters kinematik, Jacobian tersi ve sözde tersiyle yinelemeli çözüm (İngilizce)."
    },
    {
      "title": "Wikipedia · Denavit–Hartenberg parameters",
      "url": "https://en.wikipedia.org/wiki/Denavit%E2%80%93Hartenberg_parameters",
      "note": "Her eklemi dört parametreyle tanımlayan 1955 gösterimi ve homojen matrislerle bileşke dönüşüm (İngilizce)."
    },
    {
      "title": "Wikipedia · Unimate",
      "url": "https://en.wikipedia.org/wiki/Unimate",
      "note": "Devol'un “Programmed Article Transfer” patenti, Engelberger ve Unimation, 1961'de General Motors'ta ilk kurulum, ağırlık ve serbestlik derecesi (İngilizce)."
    },
    {
      "title": "Wikipedia · R.U.R.",
      "url": "https://en.wikipedia.org/wiki/R.U.R.",
      "note": "Čapek'in 1920 oyunu, “robot” sözcüğünün kökeni ve Josef Čapek'in payı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Robot kolu, çok yakındaki bir noktaya neden ulaşamaz?",
    "intro": "Masaya sabitlenmiş bir çizicinin iki çubuğu var. Çubuklar dirsekte birleşiyor, kalem ikinci çubuğun ucunda. Kalemi kendine doğru çek. Dirsek iyice katlandığında kalem tabana kadar gelebilir mi? Önce eşit boyda iki çubuk kullan, sonra birini kısalt.",
    "lens": "Sarı dirseği ve boş halkayı birlikte izle. Hedef sağa giderken aralarındaki mesafe nasıl değişiyor? Dirseği öbür taraftan başlatıp son duruşlara bak.",
    "practice": "Çubuklardan birini kısalt",
    "takeaway": "İki parçalı serbest bir kolda en uzağı toplam, en yakını boy farkı belirler. Bir çizgi için iki uçla yetinme. Tabanla arasındaki uzaklığın en küçük ve en büyük olduğu yerleri de bul. Sonra eklem sınırlarını, engelleri ve süreyi ayrı ayrı sına."
  },
  "moments": {
    "Üst çözüm": {
      "at": 500,
      "question": "Hedef yolun yarısındayken sarı dirseğin altında kalan boş halka neyi gösteriyor?",
      "description": "İki çemberin üstteki kesişimi dirsek olarak seçili. Alttaki halka aynı kalem konumuna ulaşan ikinci dirsek yerini gösteriyor. İki dirsek arası yaklaşık 182 çizim birimi."
    },
    "Alt çözüm": {
      "at": 500,
      "question": "Alt çözümde dirsek yukarı çıkarken kalemin yüksekliği ne oluyor? Bunu hangi işaretten okuyorsun?",
      "description": "Kırmızı uç tabanla aynı yatay hizada duruyor. Bu kez dirsek alt kesişimde. Üstteki boş halkaya uzaklığı, ilk denemedeki gibi yaklaşık 182 çizim birimi."
    }
  }
};
