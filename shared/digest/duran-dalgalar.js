window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["duran-dalgalar"] = {
  slug: "duran-dalgalar",
  title: "Duran Dalgalar: Tele ve Boruya Sığan Notalar",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Bir tel ya da bir boru her frekansı çalamaz: dalga kendi yansımasıyla buluşur ve yalnızca uçlara sığan dalga boyları birikir. Gitarın notası, klarnetin pesliği ve tınının rengi bu kuraldan doğar.",
  hook:
    "Gitarın en ince telini çekip bıraktığında kulağın tek bir nota duyar: mi (E4). Oysa tel aynı anda yaklaşık 330, 659 ve 989 Hz'le, daha yukarısıyla da titreşir. Teli tam ortasından çekersen 659 Hz, 1319 Hz ve öteki bütün çift katlar neredeyse tümüyle susar; hangi frekansın çalacağına, hangisinin susacağına ne karar veriyor?",
  predict: "Uçlar dışında hiç kıpırdamayan kaç nokta ve kaç karın görmeyi beklersin?",
  transfer: {
    prompt: "Bir telin tam ortasına hafifçe dokunarak o noktanın titreşmesini önlüyorsun. İki ucu sabit telin ilk üç titreşim biçiminden hangisi sürebilir?",
    answer: "İkinci harmonikte telin ortası zaten bir düğümdür. Birinci ve üçüncü harmoniklerde ise orta nokta en geniş salınımı yapar. Dokunuşun bu iki titreşimi bastırırken ikinci harmoniğin sürmesine izin verir."
  },
  bigIdea:
    "Sınırlı bir ortamda dalga kendi yansımasıyla üst üste biner ve yalnızca uçlara tam sığan dalga boyları (iki ucu bağlı telde L = nλ/2) her gidiş-dönüşte aynı fazda buluşup birikir; bu yüzden her tel ve borunun kendine özgü bir <strong>harmonik merdiveni</strong> vardır ve hangi basamağın ne kadar çalacağını uyarma biçimi belirler.",
  story: [
    "Anlatılana göre Pisagor bir demirci dükkânının önünden geçerken çekiçlerin uyumlu sesler çıkardığını duymuş, içeri koşup çekiçleri tartmış: 12, 9, 8 ve 6 birim. 12'ye 6 oktav, 12'ye 8 beşli, 12'ye 9 dörtlü veriyormuş. Hikâyenin bilinen en eski kaydı, Pisagor'dan aşağı yukarı altı yüz yıl sonra, MS 1. ya da 2. yüzyılda Nikomakhos'un <em>Armoni El Kitabı</em>'ndadır ve çekiçler kısmı fiziksel olarak yanlıştır: bir çekicin perdesi ağırlığıyla bu oranlarda değişmez. Kanıtlanabilir çekirdek ise gerçektir: tek telli bir çalgıda (<strong>monokord</strong>) aynı gerginlikteki telin boyunu yarıya indirmek oktav, üçte ikisine indirmek beşli verir. Efsanenin ikinci yarısı da tutmaz: Nikomakhos'a göre Pisagor aynı oranlardaki ağırlıkları tellere asmış ve aynı aralıkları duymuştu. 1589'da Galileo'nun babası, müzik kuramcısı Vincenzo Galilei, bu ağırlık oranlarının tellerde doğru olmadığını yazdı; 1636'da Marin Mersenne <em>Harmonie universelle</em>'de hatanın kaynağını gösterdi: frekans gerilme kuvvetiyle değil, onun kareköküyle orantılıdır. Oktav için iki değil, dört kat ağırlık gerekir.",
    "Bir telin parçalar hâlinde titreşebildiği 1670'lerde Oxford'da gözle görüldü. William Noble ve Thomas Pigot bir teli çaldıklarında, ondan bir oktav pes akort edilmiş komşu telin üzerine taktıkları küçük kâğıt binicilerin iki yarıda titrediğini, tam ortadakinin ise kıpırdamadığını gördüler; John Wallis bunu 1677'de Royal Society'nin dergisinde duyurdu. Yedi yaşına kadar konuşamayan, işitmesi de kusurlu olan Fransız Joseph Sauveur aynı deseni kendi yolundan buldu: monokordun teline, boyunun basit bir kesrinde hafif bir engel değdirip teli çekti. Kıpırdamayan noktalara Ay yörüngesinin düğümlerine benzeterek <em>nœud</em> (düğüm), temel sesle uyumlu üst seslere <em>harmonique</em> (harmonik) dedi. 1701'de Bilimler Akademisi'ne sunduğu çalışmalarla <em>acoustique</em> sözcüğünü bilime kazandırdı ve iki org borusunun vurularını sayarak bir notanın mutlak frekansını ölçtü.",
    "Matematik peşinden geldi. Brook Taylor 1713'te telin temel frekansını Newton yasalarından türetti; d'Alembert 1747'de bugünkü dalga denklemini ve onun zıt yönlerde koşan iki dalgadan oluşan genel çözümünü yazdı. Daniel Bernoulli 1753'te her titreşimin modların toplamı olduğunu savununca Euler itiraz etti: düzgün sinüslerin toplamı, köşeli bir üçgen gibi çekilmiş bir teli nasıl verebilirdi? Tartışmayı ancak Fourier'nin trigonometrik serileri ve 19. yüzyıl analizi kapattı: sonsuz bir sinüs serisi köşeli biçimleri de kurabilir. Bugün iki resmin de doğru olduğunu biliyoruz; aynı hareket hem iki ilerleyen dalganın hem de modların toplamıdır. Sayfanın ilk sekmesi teli iki dalgaya, son sekmesi modlara ayırır.",
    "19. yüzyılda duran dalgalar laboratuvar aletine dönüştü. Franz Melde 1859'da bir ipi diyapazonla titreştirdi; 1860'ta yayımlanan makalesinin başlığında 'duran dalgalar' (<em>stehende Wellen</em>) sözcükleri geçer. Diyapazon ipin doğrultusunda titreştiğinde ip onun yarı frekansıyla salınıyordu: bugün <strong>parametrik rezonans</strong> denen bu etkide diyapazon ipi yana itmez, gerilmesini her salınımda iki kez artırıp azaltır. Sayfanın ilk sekmesi düzeneğin teli yana süren, elektrikli titreştiricili hâlidir. Hermann von Helmholtz 1863'te <em>Ton Duyumları Üzerine</em> kitabında tınının, yani aynı notayı çalan keman ile flütü ayıran rengin, harmoniklerin karışım oranından geldiğini savundu. Thomas Young'ın 1800'de yazdığı kuralı da rezonatörlerle ve komşu tellerle doğruladı: tel bir harmoniğin düğümünden çekilirse o harmonik duyulmaz. Ortasından çekilen telde bütün çift harmonikler eksiktir; Helmholtz'a göre ses bu yüzden 'kof ya da genizden' gelir.",
  ],
  core: [
    {
      heading: "İki zıt dalga, yerinde duran bir desen",
      body:
        "Bir ipin ucunu düzenli sallarsan dalga öbür uca koşar, yansır ve geri döner. Artık ipte zıt yönlerde giden iki eşit dalga vardır ve her noktada yer değiştirmeleri toplanır. Sonuç şaşırtıcıdır: desen ilerlemez. Bazı noktalar hiç kıpırdamaz; bunlara <strong>düğüm</strong> denir. Aradaki noktalar aynı ritimde ama farklı genliklerle inip kalkar; en büyük genlikle salınan noktaya <strong>karın</strong> denir. Ardışık iki düğüm arası her zaman yarım dalga boyudur. Sayfada 'Teli oluşturan iki ilerleyen dalgayı da çiz' kutusunu açınca mavi (sağa giden) ve pembe (sola giden, yansıyan) kesikli eğriler görünür; ikisinin toplamı kalın çizgiyle çizilen teli verir.",
      formula: "y = A sin(kx − ωt) + A sin(kx + ωt) = 2A sin(kx)·cos(ωt)",
      formulaNote:
        "Biçim sin(kx) yerinde durur, yalnızca yüksekliği cos(ωt) ile değişir. Düğümler sin(kx) = 0 olan x = 0, λ/2, λ, … noktalarındadır; k = 2π/λ, ω = 2πf.",
    },
    {
      heading: "Tele sığan dalgalar: v = √(T/μ) ve harmonik merdiveni",
      body:
        "Teli dx uzunluğunda küçük parçalara böl. Parça eğri durduğunda iki ucundaki gerilme kuvvetleri tam karşılıklı olmaz: kuvvetlerin düşey bileşenleri iki uçtaki T·∂y/∂x değerleridir ve farkları T·(∂²y/∂x²)·dx'tir. Newton'un ikinci yasası bu farkı parçanın kütlesi μ·dx ile ivmesinin çarpımına eşitler ve <em>dalga denklemi</em> çıkar: μ·∂²y/∂t² = T·∂²y/∂x². Burada T gerilme kuvveti, μ telin birim uzunluğunun kütlesidir (<strong>çizgisel yoğunluk</strong>) ve T/μ dalga hızının karesidir. İki ucu sabit telde iki uç da düğüm olmalıdır; bu ancak tele tam sayıda yarım dalga boyu sığarsa olur: L = nλ/2. Bu koşul izinli frekansları bir merdivene dizer. Sayfadaki laboratuvar telinde (L = 1 m, T = 2.5 N, μ = 1 g/m) v = √(2.5/0.001) = 50 m/s ve f₁ = 25 Hz'tir; 100 Hz'lik titreştirici dördüncü basamağa denk gelir ve tel 4 ilmekle titreşir.",
      formula: "f<sub>n</sub> = n·v/(2L) = (n/2L)·√(T/μ),  n = 1, 2, 3, …",
      formulaNote:
        "Mersenne yasaları tek satırda: boyu iki katına çıkarmak frekansı yarıya indirir, gerilmeyi dört katına çıkarmak iki katına çıkarır. Model küçük eğim (∂y/∂x ≪ 1) ve sabit gerilme varsayar.",
    },
    {
      heading: "Rezonans: her gidiş-dönüşte bir itme daha",
      body:
        "Titreştirici dalgayı gönderir; dalga makaradan yansır ve 2L/v sürede geri döner. Bu süre titreşim periyodunun tam katıysa geri gelen dalga yeni itmeyle aynı fazda buluşur ve genlik her turda biraz büyür. Büyüme sonsuza gitmez: sönüm genliği e<sup>−βt</sup> hızında eritir, kazanç ile kayıp dengelenince <strong>kararlı genlik</strong> oluşur. Laboratuvar telinde 1/β = 0.5 s'lik sönüm süresine 2L/v = 0.04 s'lik gidiş-dönüşlerden 12.5 tane sığar: her ilerleyen dalga titreştiricinin genliğinin yaklaşık 12.5 katına (5 mm) büyür, ikisi üst üste binince duran dalganın genliği 25 kata (10.00 mm) çıkar. Tepe dar ve keskindir: yarı genişlik β/(2π) = ±0.32 Hz, yani 100 Hz'lik mod için <strong>kalite çarpanı</strong> Q ≈ 157. Rezonans dışında dönen dalgalar farklı fazlarda gelir ve birbirini büyük ölçüde söndürür; genlik titreştiricininkine yakın kalır.",
      formula: "A<sub>tepe</sub> = a/sinh(βL/v) ≈ a·v/(βL),  Q = πf<sub>n</sub>/β",
      formulaNote:
        "Sayfanın modeli y<sub>tt</sub> + 2βy<sub>t</sub> = v²y<sub>xx</sub>; laboratuvar telinde v/(βL) = 50/(2·1) = 25. β bütün modlarda aynı olduğu için bütün tepeler aynı yüksekliktedir; gerçek tellerde yüksek modlar daha çabuk söner.",
    },
    {
      heading: "Hava sütunları: açık uç, kapalı uç, biraz dışarıdaki uç",
      body:
        "Borudaki ses boyuna bir dalgadır: hava parçacıkları boru boyunca ileri geri gider ve basıncı sırayla artırıp azaltır. Yer değiştirmenin en büyük olduğu yerde basınç değişmez, basıncın en çok değiştiği yerde hava kıpırdamaz: biri karın iken öteki düğümdür. Açık uçta basınç dış hava basıncına eşit kalır (basınç düğümü, yer değiştirme karnı); kapalı uçta hava ilerleyemez (yer değiştirme düğümü). İki ucu açık boruya tam sayıda λ/2 sığar ve bütün harmonikler çalar; bir ucu kapalı boruya yalnızca λ/4'ün tek katları sığar, bu yüzden yalnız tek harmonikler vardır. Ses ağızdan biraz dışarıda yansır: flanşsız her açık uç boruyu etkin olarak yaklaşık 0.61r uzatır (<strong>uç düzeltmesi</strong>). Sayfadaki 60 cm'lik, 2 cm yarıçaplı boru 20 °C'de iki ucu açıkken 274.84 Hz, bir ucu kapalıyken 140.16 Hz verir; uç düzeltmesi bu frekansları %3.91 ve %1.99 düşürür.",
      formula: "açık–açık: f<sub>n</sub> = n·v/(2(L + 1.22r))  ·  kapalı–açık: f = (2m − 1)·v/(4(L + 0.61r))",
      formulaNote:
        "v = 331.3·√(1 + T/273.15) m/s (T, °C); 20 °C'de 343.21 m/s. Formül dar borular içindir: kr ≪ 1 (k = 2π/λ, r iç yarıçap).",
    },
    {
      heading: "Fourier: çekme noktası tınıyı seçer",
      body:
        "Çekilip bırakılan bir tel başlangıçta köşeli bir üçgendir; sonraki hareket, bu üçgeni oluşturan modların her birinin kendi frekansıyla salınmasıdır. Her modun payı üçgenin o modun sinüs biçimine izdüşümüdür: b<sub>n</sub> = (2/L)∫y₀(x)·sin(nπx/L)dx. Sonuçtan iki şey okunur. Birincisi, çekme noktası n. modun düğümüne denk gelirse sin(nπp) = 0 olur ve o harmonik hiç uyarılmaz (<em>Young yasası</em>): ortadan çekilen telde bütün çift harmonikler, L/5'ten çekilende 5., 10., 15. … harmonikler yoktur. İkincisi, katsayılar 1/n² ile azalır; ama uca yakın çekişte sin(nπp) ≈ nπp olduğundan ilk harmoniklerde düşüş 1/n'ye yavaşlar ve enerji üst harmoniklere kayar. Temel modun enerji payı ortadan çekişte %81.1, L/5'te %43.8, L/10'da %21.5'tir. Perde aynı kalır; değişen <strong>tını</strong>dır.",
      formula: "b<sub>n</sub> = 2h·sin(nπp) / (n²π²·p(1 − p)),  p = x<sub>ç</sub>/L",
      formulaNote:
        "h çekme yüksekliği. Mod enerjisi n²b<sub>n</sub>² ile orantılıdır; temel modun payı E₁/E = 2sin²(πp)/(π²p(1 − p)), p = 1/2 için 8/π² ≈ %81.1.",
    },
  ],
  lab: {
    intro:
      "Sayfada üç sekme var. <strong>Titreşen tel</strong>: soldaki titreştirici teli sürer, tel sonlu farklarla adım adım çözülür ve tablo ölçülen kararlı genliği, düğüm aralığını ve ilmek sayısını kuramla karşılaştırır. Frekansı kaydırıcıyla, 'f (Hz)' kutusuna yazarak, −0.1 Hz ve +0.1 Hz düğmeleriyle ya da grafiğe tıklayarak seçersin. Değerler 'ölçülüyor… %' yazısı bitince oturur (laboratuvar telinde 3.5 s benzetim zamanı). Tel stroboskopla yavaşlatılıp düşey yönde büyütülerek çizilir; Hazır düzen menüsünde laboratuvar teli ve bir gitar teli var. <strong>Hava sütunu</strong>: açık ve kapalı boruların harmonik merdiveni ile rezonans tüpü deneyi; tüpteki desibeller rezonans dışına göre görelidir. <strong>Harmonikler ve tını</strong>: çekilen gitar telinin tayfı ve 'Sesi çal' düğmesi (sitenin sesi açıksa çalar). R tuşu bulunduğun sekmeyi sıfırlar.",
    experiments: [
      {
        title: "Düğümler rezonansı bekler mi?",
        predict:
          "Laboratuvar telinde (L = 1 m, T = 2.5 N, μ = 1 g/m) titreştirici 100 Hz'te. Tel kaç ilmekle titreşir, düğümler kaç cm arayla durur, genlik titreştiricinin 0.40 mm'sinin kaç katı olur? Frekansı 90 Hz'e indirirsen düğümler kaybolur mu?",
        do: "Sıfırla'ya bas, 'ölçülüyor…' bitince tabloyu oku; 'Teli oluşturan iki ilerleyen dalgayı da çiz' kutusunu aç. Sonra 'f (Hz)' kutusuna 90 yazıp Enter'a bas: tel durmadan yeni frekansa geçer ve ölçüm baştan başlar. 'ölçülüyor…' yeniden bitince bir iki saniye daha bekle ve tabloyu yeniden oku.",
        observe:
          "100 Hz: 4 ilmek, düğümler 75, 50 ve 25 cm'de, aralık 25.00 cm (λ/2), kararlı genlik ≈ 10.00 mm, yani titreştiricinin 25 katı; mavi ve pembe dalgaların her biri telin genliğinin yaklaşık yarısıdır. 90 Hz: düğümler kaybolmaz, yalnızca kayar (cetvelde yaklaşık 72, 44 ve 17 cm); aralık ≈ 27.8 cm (kuram 27.78 cm), ilmek sayısı ≈ 3.6. Kaybolan şey birikmedir: genlik ≈ 0.42 mm'ye (kuram 0.421 mm) iner. 100 Hz'ten kalan salınım sönerken son basamaklar bir süre oynar; durum satırındaki kazanç 1.0 ile 1.1 arasında gidip gelebilir, gerçek değer 1.05'tir.",
        explain:
          "Düğümleri zıt yönlü iki dalganın toplamı yaratır; aralıkları her frekansta λ/2 = v/(2f)'dir ve makaradaki sabit uçtan ölçülür. 100 Hz = 4·f₁ olduğunda yansıyan dalga titreştiriciye aynı fazda döner ve her gidiş-dönüşte büyür. 90 Hz'te L/(λ/2) = 3.6 tam sayı değildir; dönen dalgalar farklı fazlarda gelip birbirini söndürür ve titreştiricinin bağlı olduğu uç bir düğüme denk gelmez.",
      },
      {
        title: "Dört kat gerilme, iki kat frekans",
        predict:
          "Gerilmeyi 2.5 N'dan 10 N'a, yani dört katına çıkarırsan dalga hızı ve f₁ kaç katına çıkar? Titreştirici 100 Hz'te kalırsa tel kaç ilmekle titreşir, genlik ne olur? Efsaneye göre iki kat ağırlık bir oktav verirdi.",
        do: "Sıfırla'dan sonra T kaydırıcısını 10.00 N'a getir (sürükle, sonra kaydırıcı seçiliyken ok tuşlarıyla 0.01 N adımlarla düzelt). Tel durgun başlar; ölçüm oturunca kartları ve tabloyu oku. Ardından 'Rezonans eğrisini tara'ya bas ve grafikteki noktaları izle.",
        observe:
          "v = 100.00 m/s, f₁ = 50.00 Hz: tam iki kat. 100 Hz artık ikinci harmoniktir: tel 2 ilmekle titreşir, tek iç düğüm 50.00 cm'de, kararlı genlik ≈ 20.00 mm, titreştiricinin 50 katı. Tarama noktaları 50, 100, 150, 200 ve 250 Hz'te aynı yükseklikte tepeler çizer ve mor kuram eğrisinin üstüne oturur.",
        explain:
          "f₁ = √(T/μ)/(2L) olduğundan frekans gerilmenin kareköküyle büyür: √4 = 2. Tepe genliği a·v/(βL) de v ile orantılıdır: dalga hızlanınca bir sönüm süresine iki kat fazla gidiş-dönüş sığar ve genlik iki kat birikir. Pisagor efsanesindeki 'iki kat ağırlık, bir oktav' hatasının sayısal düzeltmesi budur.",
      },
      {
        title: "Rezonans tüpüyle sesin hızı",
        predict:
          "512 Hz'lik diyapazon, 20 °C (v = 343.21 m/s, λ = 67.03 cm), r = 2 cm. Su ağızdan aşağı indikçe ses ilk kez tam λ/4 = 16.76 cm'de mi yükselir, yoksa biraz yukarıda mı? İkinci yükseliş nerededir? İki konumdan ses hızını nasıl bulursun?",
        do: "Hava sütunu sekmesinde Düzen menüsünden 'Rezonans tüpü: diyapazon ve su'yu seç. Suyu kaydırıcıyla ya da sahnedeki tutamaçla yavaşça indir; ses belirgin yükselince 'En yakın tepeye git', sonra 'L₁ olarak kaydet'e bas. İndirmeyi sürdür, ikinci tepeyi aynı yolla L₂ olarak kaydet ve tabloyu oku.",
        observe:
          "L₁ = 15.55 cm (kuram 15.54 cm), L₂ = 49.05 cm (kuram 49.06 cm). Tablo λ = 2(L₂ − L₁) = 67.00 cm, v = 343.04 m/s (kuram 343.21 m/s, fark −0.05 %) ve e = (L₂ − 3L₁)/2 = 1.20 cm (kuram 0.61r = 1.22 cm) verir. İki tepe de λ/4 ve 3λ/4'ün yaklaşık 1.2 cm yukarısındadır.",
        explain:
          "Su yüzeyi kapalı uçtur (yer değiştirme düğümü), ağız açık uçtur ama yansıma ağzın biraz dışında olur: rezonans koşulu L + e = λ/4, 3λ/4, … Farkta e düşer, bu yüzden ses hızı binde birden iyi çıkar. e ise kaydırıcının 0.5 mm'lik adımı yüzünden ancak ±0.05 cm duyarlılıkla, yaklaşık 1.2 cm olarak okunur. Kapalı boruda olduğu gibi üçüncü tepe 5λ/4 − e = 82.57 cm'dedir.",
      },
      {
        title: "Teli nereden çektiğin neyi susturur?",
        predict:
          "Gitar teli (f₁ = 329.47 Hz) tam ortasından (L/2) çekilirse hangi harmonikler hiç oluşmaz, temel mod enerjinin yüzde kaçını alır? L/5 ve L/10'da ne değişir; hangisi daha parlak duyulur?",
        do: "Harmonikler ve tını sekmesinde L/2 düğmesine bas; tayfa (kırmızı ×), tabloya ve 'Enerjinin temel moddaki payı' kartına bak, sitenin sesi açıksa 'Sesi çal'a bas. Sonra L/5 ve L/10 ile tekrarla. 'İlk 6 harmoniği ayrı ayrı çiz' kutusunu açıp her çekme noktasında hangi modların çizildiğine bak; ağır çekimdeki telin biçimini de izle.",
        observe:
          "L/2: 2., 4., 6. … harmonikler × ile işaretli, tabloda '0 (düğüm)', ayrı çizimde yalnız 1., 3. ve 5. modlar var; b₁ = 1.6211 mm, b₃ = −0.1801 mm (b₁'in dokuzda biri), temel modun payı %81.1. L/5: 5., 10., 15. harmonikler yok, pay %43.8. L/10: pay %21.5. Ağır çekimde tel bir sinüs gibi kıvrılmaz: düz parçalardan oluşur ve iki köşesi zıt yönlere koşar. Ses ortadan çekişte yuvarlak ve kof, uca yakın çekişte parlak ve incedir; perde hep aynıdır.",
        explain:
          "Bir modu düğümünden tutarak uyaramazsın: sin(nπp) = 0. Çekme noktası uca yaklaştıkça sin(nπp) ≈ nπp olur ve ilk harmoniklerde katsayılar 1/n² yerine 1/n ile azalır; enerji üst harmoniklere yayılır. Koşan köşeler d'Alembert'in iki ilerleyen dalgasıdır: aynı hareket hem modların toplamı hem de zıt yönlü iki dalgadır. 'bₙ sayısal' sütunu çizilen üçgenin integralle bulunan izdüşümüdür ve formülle örtüşür (Fark sütunu 0.00 %).",
      },
    ],
  },
  wow: [
    {
      title: "Dünya bir çan gibi çınlar",
      body:
        "A. E. H. Love 1911'de Dünya büyüklüğünde katı bir kürenin yaklaşık bir saatlik periyotla bütünüyle titreşebileceğini hesapladı. Kanıt 22 Mayıs 1960'taki büyük Şili depreminden geldi: Kaliforniya ve Peru'daki kayıtlarda gezegenin en pes modu ₀S₂, 53.1 ve 54.7 dakikalık iki yakın periyotla görüldü (kuram 53.7 dk). Gezegenin duran dalgaları, bir telin harmonikleri gibi, iç yapısının izini taşır; frekansları bugün Dünya modellerini sınamakta kullanılır.",
    },
    {
      title: "Bir cam boru, bir avuç toz ve cıva atomu",
      body:
        "August Kundt'un 1866'da tanıttığı cam boruda hafif toz, duran ses dalgasının düğümlerinde yarım dalga boyu arayla yığılır; tepecikler arası bir cetvelle ölçülünce sesin hızı bulunur. 1876'da Kundt ve Emil Warburg aynı frekansta cıva buharındaki ve havadaki dalga boylarını karşılaştırıp cıva buharı için özgül ısılar oranını γ = 1.666 buldu. Bu, kinetik kuramın dönme enerjisi taşımayan tek atomlu bir gaz için öngördüğü 5/3'tü: bir cetvel ve bir boru, cıva buharının tek tek atomlardan oluştuğunu söyledi.",
    },
    {
      title: "Mikrodalga fırında ışık hızı",
      body:
        "Ev tipi mikrodalga fırınların çoğu 2.45 GHz'te çalışır; dalga boyu λ = c/f ≈ 12.2 cm'dir. Metal kutu dalgayı duvarlarından yansıtır ve içinde duran dalgalar kurulur; tek bir doğrultudaki duran dalgada sıcak noktalar (karınlar) λ/2 ≈ 6.1 cm arayla dizilir. Döner tabla yemeği bu sıcak ve soğuk bölgeler arasında gezdirir. Tablayı çıkarıp ince bir çikolata tabakasını kısa süre ısıtırsan erime lekeleri arasını ölçebilirsin: 6.1 cm için 2 × 0.061 m × 2.45×10⁹ Hz ≈ 3.0×10⁸ m/s, yani ışık hızı. Gerçek fırının deseni üç boyutludur; bu yüzden sonuç ancak kaba bir tahmindir.",
    },
  ],
  worked: {
    title: "Gitar telini mi (E4) notasına akort etmek",
    prompt:
      "D'Addario EXL110 (10–46) setinin tiz mi teli düz çeliktir: çapı 0.254 mm (0.010 inç), çizgisel yoğunluğu μ = 0.3956 g/m, titreşen boyu L = 64.77 cm. Teli E4 = 329.63 Hz'e getiren gerilme kuvvetini bul ve sayfanın gitar ayarıyla karşılaştır. Gerilme %1 eksik kalırsa ne duyulur? Telin içindeki gerilme (stres) ne kadardır?",
    steps: [
      "Temel modda tele yarım dalga boyu sığar: λ₁ = 2L = 1.2954 m. Gereken dalga hızı v = f·λ₁ = 329.63 Hz × 1.2954 m = 427.00 m/s.",
      "v = √(T/μ) ⇒ T = μv² = (3.956×10⁻⁴ kg/m) × (427.00 m/s)² = 72.13 N. Bu, yaklaşık 7.35 kg'lık bir kütlenin ağırlığıdır (72.13 N / 9.81 m/s²).",
      "Sayfayla karşılaştır: Hazır düzen menüsündeki gitar teli, D'Addario tablosundaki 16.2 lb = 72.06 N'u kullanır ve f₁ = 329.47 Hz gösterir. f ∝ √T olduğundan Δf/f = ½·ΔT/T: gerilmedeki −0.10 %'lik fark frekansta −0.05 % olarak görünür.",
      "Gerilme %1 eksikse f = 329.63 Hz × √0.99 = 327.98 Hz, yani 1.65 Hz pes. Doğru akortlu bir referansla birlikte çalınınca saniyede yaklaşık 1.65 vuru duyulur; akortçu vurular kaybolana kadar burguyu çevirir.",
      "Kesit alanı A = π(0.127 mm)² = 0.0507 mm² = 5.07×10⁻⁸ m². Stres σ = T/A = 72.13 N / 5.07×10⁻⁸ m² ≈ 1.42 GPa; yoğunluk μ/A ≈ 7.8×10³ kg/m³, yani çelik. v = √(T/μ) = √(σ/ρ) olduğundan aynı boyda aynı notayı çalan iki düz çelik tel, kalınlıkları ne olursa olsun aynı strese gerilmelidir.",
    ],
    result:
      "Teli 329,63 Hz’e akort etmek için hesaplanan germe kuvveti yaklaşık 72,1 N’dur. Germe kuvvetindeki %1’lik fark frekansı yaklaşık %0,5 değiştirir. Başka bir tel 329,63 Hz’i koruyorsa iki ses arasında saniyede yaklaşık 1,65 vuru duyulmasının nedeni bu küçük farktır.",
  },
  misconceptions: [
    {
      myth: "Duran dalga hareket etmez, enerji de taşımaz.",
      truth:
        "Düğümler dışında her nokta salınır; her ilmekte enerji kinetik ve potansiyel biçimler arasında gidip gelir. Duran dalga, zıt yönlerde enerji taşıyan iki ilerleyen dalganın toplamıdır; ideal durumda iki akış birbirini götürür. Sayfadaki sönümlü telde küçük bir net akış kalır: 100 Hz'te titreştiriciden çıkan dalga (mavi) kuramda 5.20 mm genlikle yola çıkar, makaraya 5.00 mm olarak varır, yansıyıp titreştiriciye 4.80 mm ile döner (pembe). Yolda sönüme giden enerjiyi titreştirici her an yeniden karşılar.",
    },
    {
      myth: "Düğümler yalnızca rezonansta oluşur; rezonans dışında tel düzensiz çalkalanır.",
      truth:
        "Kararlı durumda tel her frekansta titreştiricinin ritmiyle salınır ve makaradaki sabit uçtan başlayarak λ/2 = v/(2f) arayla düğümler dizilir. Sayfada 90 Hz'te düğümler yaklaşık 27.8 cm arayla durur. Rezonansın farkı genliktedir: 100 Hz'te 10 mm, 90 Hz'te 0.42 mm. Rezonans dışında desen tele 'tam oturmaz': titreştiricinin bağlı olduğu uç bir düğüme denk gelmez.",
    },
    {
      myth: "Bir ucu kapalı boru da açık boru gibi bütün harmonikleri verir, yalnızca biraz daha pes çalar.",
      truth:
        "Kapalı uçta yer değiştirme düğümü, açık uçta karın olmalıdır; bu yalnızca boruya λ/4'ün tek katları sığarsa olur. Sayfadaki 60 cm'lik kapalı boru 140.16, 420.47, 700.78 Hz … verir; 280 Hz yoktur. Klarnet bunun canlı örneğidir: silindirik borusu, kamışlı ucu kapalı bir boru gibi davranır. Flütle aşağı yukarı aynı boyda olduğu hâlde en pes notası (re, D3) flütünkinden (do, C4) on yarım ses, yani neredeyse bir oktav aşağıdadır ve güçlü üflenince oktava değil, on ikiliye (3f) sıçrar.",
    },
    {
      myth: "Açık bir borunun 'ucu' tam ağzının olduğu yerdedir.",
      truth:
        "Ses dalgası ağızdan çıkarken dışarıdaki havanın bir kısmını da birlikte titreştirir; yansıma ağzın biraz dışında olur. Flanşsız ince bir boruda bu pay yarıçapın 0.6133 katıdır; kesin değeri 1948'de Harold Levine ile sonradan Nobel alacak Julian Schwinger hesapladı. Rezonans tüpünde ilk tepe bu yüzden 16.76 cm'de değil 15.55 cm'dedir; v = 4L₁f ile hesaplanan ses hızı 318 m/s çıkar, yani %7 düşük.",
    },
  ],
  glossary: [
    { term: "Duran dalga", definition: "Zıt yönlerde giden, frekansı ve genliği eşit iki dalganın toplamı; desen yerinde durur, yalnızca yüksekliği zamanla değişir." },
    { term: "Düğüm ve karın", definition: "Duran dalgada hiç kıpırdamayan noktalar düğüm, en büyük genlikle salınanlar karındır; ardışık iki düğüm arası λ/2'dir." },
    { term: "Harmonik", definition: "Temel frekansın tam katı olan titreşim modu, f<sub>n</sub> = n·f₁; temel frekans birinci harmoniktir." },
    { term: "Çizgisel yoğunluk (μ)", definition: "Telin birim uzunluğunun kütlesi (kg/m); gerilmeyle birlikte dalga hızını belirler: v = √(T/μ)." },
    { term: "Rezonans", definition: "Sürücünün frekansı bir doğal frekansa denk geldiğinde enerjinin her periyotta aynı fazda eklenmesi ve genliğin birikmesi." },
    { term: "Kalite çarpanı (Q)", definition: "Rezonansın keskinliği: doğal frekansın yarı güç bant genişliğine oranı, Q = f₀/Δf; sönüm azaldıkça büyür." },
    { term: "Uç düzeltmesi", definition: "Yansıma ağzın biraz dışında olduğu için açık borunun boyuna eklenen pay; flanşsız ince boruda uç başına yaklaşık 0.61 r." },
    { term: "Tını", definition: "Aynı perde ve şiddetteki iki sesi birbirinden ayıran nitelik; büyük ölçüde harmoniklerin göreli genliklerinden ve sönüm biçimlerinden gelir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfanın matematiği lisansın ilk iki yılında birkaç derste yeniden karşına çıkar. <strong>Fizik I–II</strong> ve <strong>Titreşimler ve Dalgalar</strong> derslerinde (MIT'nin 8.03'ü gibi) telin dalga denklemi y<sub>tt</sub> = v²y<sub>xx</sub>, <em>değişkenlere ayırma</em> ile çözülür: y = X(x)·g(t) denemesi X'' = −k²X özdeğer problemine indirgenir ve sınır koşulları k'yı nπ/L değerlerine kilitler. Duran dalgalar bu problemin özfonksiyonları, harmonik merdiveni de özdeğerleridir. <strong>Matematiksel Fizik</strong> ve <strong>Kısmi Diferansiyel Denklemler</strong> derslerinde aynı yapı Sturm–Liouville kuramına genelleşir; sayfadaki b<sub>n</sub> katsayıları bir <em>Fourier serisinin</em> katsayılarıdır. Sayfanın tel çözücüsü bile ders konusudur: Courant sayısı vΔt/Δx = 1 olan birdirbir (leapfrog) şeması, sönümsüz dalga denklemini ızgara noktalarında tam çözer.",
      "<strong>Akustik</strong> dersinde boru bir empedans problemine dönüşür: uç düzeltmesi ağızdaki ışınım empedansından gelir; rezonans tüpündeki kayıplar da ağızdan dışarı ışınan sesten ve duvarlardaki ince sınır tabakasından. Aynı matematik fiziğin başka köşelerinde de çıkar. Kuantum mekaniğinde kutudaki bir parçacığın dalga fonksiyonları ψ<sub>n</sub> ∝ sin(nπx/L) biçimindedir, tıpkı telin modları gibi; ama enerji E = p²/(2m) olduğundan düzeyler n ile değil n² ile artar: E<sub>n</sub> = n²h²/(8mL²). Gerçek piyano tellerinin bükülme sertliği ise üst harmonikleri tam katlardan biraz yukarı iter; akortçuların tiz oktavları hafifçe geniş akort etmesinin nedeni budur.",
    ],
    topics: [
      "Dalga denklemi ve değişkenlere ayırma",
      "Özdeğer problemleri ve normal modlar",
      "Fourier serileri",
      "Sürülen sönümlü salınıcı ve Q",
      "Akustik empedans",
      "Kutudaki parçacık",
      "Sturm–Liouville kuramı",
    ],
  },
  quiz: [
    {
      question:
        "Laboratuvar telinde (v = 50 m/s, L = 1 m) titreştirici 90 Hz'te ve kararlı duruma ulaşıldı. Hangisi doğrudur?",
      options: [
        "Telde düğüm yoktur; rezonans olmadığı için tel bir bütün olarak sallanır",
        "Düğümler yaklaşık 27.8 cm arayla durur, ama genlik titreştiricininkine yakın kalır",
        "Düğümler 25 cm arayla durur ve genlik titreştiricinin 25 katı olur",
        "Tel en yakın rezonans frekansına, 100 Hz'e geçip onunla titreşir",
      ],
      answer: 1,
      explanation:
        "Kararlı durumda tel sürücünün frekansıyla salınır ve düğümler sabit uçtan başlayarak λ/2 = v/(2f) = (50 m/s)/(2·90 Hz) ≈ 27.8 cm arayla dizilir. 25 cm ve 25 kat genlik 100 Hz'teki rezonansa aittir. 90 Hz'te L/(λ/2) = 3.6 tam sayı olmadığından yansıyan dalgalar aynı fazda dönmez ve genlik birikmez: yaklaşık 0.42 mm.",
    },
    {
      question:
        "Sayfadaki 60 cm'lik, 2 cm yarıçaplı boru bir ucu kapalıyken en pes 140.16 Hz'te çınlıyor. Kapalı ucu açarsan (iki ucu açık boru) en pes rezonans ne olur?",
      options: [
        "Yarıya iner: yaklaşık 70 Hz",
        "Aynı kalır; yalnızca çift harmonikler eklenir",
        "Neredeyse iki katına çıkar: 274.84 Hz, tam iki kat (280.32 Hz) değil",
        "Üç katına çıkar: 420.47 Hz",
      ],
      answer: 2,
      explanation:
        "Kapalı boruda etkin boy çeyrek dalga boyudur: L + 0.61r = λ/4. Açık boruda yarım dalga boyudur ve iki ağız da uç düzeltmesi ekler: L + 1.22r = λ/2. Oran f<sub>açık</sub>/f<sub>kapalı</sub> = 2(L + 0.61r)/(L + 1.22r) = 2 × 61.22/62.44 ≈ 1.96; ikinci ağız boyu bir kez daha uzattığı için sonuç tam iki kat değildir. 420.47 Hz kapalı borunun bir sonraki rezonansıdır (3f₁); açık boru buna ek olarak çift harmonikleri de çalar.",
    },
    {
      question:
        "Rezonans tüpünde 512 Hz'lik diyapazonla L₁ = 15.55 cm ve L₂ = 49.05 cm ölçülüyor. Bir öğrenci v = 4L₁f ile 318 m/s buluyor. En iyi tahmin ve hatanın nedeni hangisidir?",
      options: [
        "318 m/s doğrudur; L₂'ye gerek yoktur",
        "343 m/s; 4L₁ uç düzeltmesini atlar, 2(L₂ − L₁) farkında ise düzeltme sadeleşir",
        "172 m/s; çünkü λ = L₂ − L₁'dir",
        "335 m/s; çünkü L₂ tam olarak 3λ/4'tür",
      ],
      answer: 1,
      explanation:
        "Rezonans koşulu L + e = λ/4, 3λ/4 … olduğundan L₁ = λ/4 − e'dir ve 4L₁ dalga boyunu yaklaşık 5 cm kısa verir. Farkta e düşer: λ = 2(0.4905 − 0.1555) m = 0.670 m, v = 512 Hz × 0.670 m ≈ 343 m/s. L₂'yi 3λ/4 saymak (335 m/s) hatayı küçültür ama silmez; L₂ − L₁ ise yarım dalga boyudur.",
    },
  ],
  next: [
    {
      href: "fourier-ses.html",
      title: "Fourier: Ses Analizi",
      why: "Harmonik toplam, örnekleme ve canlı spektrumu ayrı deneylerde incele; mikrofonun ölçtüğü spektrumla kurduğun sinyalin bileşenlerini karşılaştır.",
    },
    {
      href: "klasik-girisim.html",
      title: "Young'un Çift Yarık Deneyi",
      why: "Tel kuralını 1800'de yazan Thomas Young, birkaç yıl içinde aynı üst üste binme ilkesini ışığa uyguladı. Telde düğüm aralığı λ/2 idi; perdede saçak aralığı Δy = λL/d. Saçakları ekrandan ölçüp formülle karşılaştır.",
    },
    {
      href: "kuantum-dalga.html",
      title: "Kuantum Dalga Fonksiyonu",
      why: "'Sonsuz kuyu' seçeneğinde özfonksiyonlar telin modlarıyla aynı sin(nπx/L) biçimindedir; enerji düzeylerinin neden n² ile arttığını sayısal Schrödinger çözümüyle gör.",
    },
    {
      href: "alternatif-akim.html",
      title: "Alternatif Akım: RLC ve Rezonans",
      why: "Aynı rezonans eğrisi bir devrede: RLC devresinde kalite çarpanı Q = √(L/C)/R ve bant genişliği Δf = f₀/Q; tepenin genişliğini direnç belirler.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 1, 16.6 Standing Waves and Resonance",
      url: "https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance",
      note: "Zıt yönlü dalgalardan duran dalga, düğüm ve karınlar, iki ucu sabit telde normal modlar; titreştirici, makara ve asılı kütleli düzenek sayfanın ilk sekmesinin aynısıdır (İngilizce, açık ders kitabı).",
    },
    {
      title: "OpenStax · University Physics Vol. 1, 17.4 Normal Modes of a Standing Sound Wave",
      url: "https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave",
      note: "Bir ucu kapalı ve iki ucu açık borularda normal modlar, uçlardaki düğüm ve karın koşulları, diyapazonla rezonans; ayrıca ses girişimi ve gürültü önleyici kulaklıklar.",
    },
    {
      title: "Feynman Lectures · Vol. I, Ch. 49 Modes",
      url: "https://www.feynmanlectures.caltech.edu/I_49.html",
      note: "Yansımadan modlara: telin doğal frekansları, iki boyutlu modlar ve bağlı sarkaçlar; Feynman'ın deyişiyle matematiksel fiziğin belki en geniş kapsamlı ilkesi.",
    },
    {
      title: "Feynman Lectures · Vol. I, Ch. 50 Harmonics",
      url: "https://www.feynmanlectures.caltech.edu/I_50.html",
      note: "Müzik sesleri, Fourier serisi, tını ve uyum; Fourier katsayılarının bulunuşu ve enerji teoremi.",
    },
  ],
  revision: "Aralık 2026",
};
