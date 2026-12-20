window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["av-avci-lotka-volterra"] = {
  "slug": "av-avci-lotka-volterra",
  "title": "Av ve Avcı: Birbirini Sürükleyen Nüfuslar",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Gölette iki balık grubunu say. Avcı sayısının av azalmaya başladıktan sonra da artabildiği bölgeyi bul.",
  "hook": "Av azalırken avcı sayısı neden hâlâ artar? Gölde küçük balıkların sayısı geçen aya göre azaldı. Avcı balıkların yavrularıysa çoğalıyor. Bir besin kaynağının azalmaya başlamasıyla yetersiz kalması aynı ana mı denk gelir?",
  "predict": "İlk sayımdan sonra turkuaz iz mi, sarı iz mi önce yükselir? İkisi de yatay kalabilir mi?",
  "transfer": {
    "prompt": "Pazarda avcı balıkların payı %20’den %40’a çıkmış. Avcıların sayısı hiç artmadan bu olabilir mi?",
    "answer": "20 avcı ve 80 av varsa pay 20/100. Avcı sayısı 20 kalıp av 30’a inerse 20/50 olur. Üstelik pazar kaydı gölde kalan tüm balıkları saymaz."
  },
  "bigIdea": "Basit Lotka–Volterra modelinde avın artışını avcı sayısı sınırlar. Avcıların artışını ise avın bolluğu belirler. Bu iki karşılıklı etki bir grubun tepesini ötekinin tepesinden ayırır.",
  "story": [
    "1920'lerin ortasında İtalyan deniz biyoloğu Umberto D'Ancona, Trieste, Venedik ve Fiume balık hallerinin satış kayıtlarını savaş öncesi, savaş ve sonrası için karşılaştırıyordu. Martin Braun'un diferansiyel denklemler kitabına aldığı Fiume tablosu aradaki yılları da gösterir: yırtıcı kıkırdaklı balıkların payı 1915–1917'de %21–22'de durur, 1918’de %36,4’e çıkar, barıştan sonra geriler ve 1923’te savaş öncesindeki düzeyin de altına, %10,7’ye iner. İlk akla gelen açıklama yetmiyordu: savaşta az balık tutulduysa yırtıcıların yiyeceği bollaşmıştı, ama aynı ağlardan kurtulan av balıkları da çoğalmış olmalıydı. Avlanmadaki düşüş neden avcıya avdan daha çok yaramıştı? D'Ancona soruyu, o sıralar kızına kur yaptığı ve sonradan kayınpederi olacak matematikçi Vito Volterra'ya (1860–1940) götürdü. İntegral denklemleriyle ün yapmış Volterra yanıtı 1926'da yayımladı: iki türü birden azaltan avlanma avın ortalamasını yükseltir, avcınınkini düşürür; avlanma azalınca terazi avcıdan yana döner. Volterra sonradan, hesapla ve gözlemle ayrı ayrı vardıkları sonuçların uyuştuğunu görünce ikisinin de aynı ölçüde sevindiğini yazdı.",
    "Volterra yazısını yayımladığında bilmiyordu, ama aynı denklemler Atlantik'in öbür yanında zaten yazılmıştı. Amerikalı fiziksel kimyacı ve istatistikçi Alfred J. Lotka 1910'da varsayımsal bir kimyasal tepkimenin sönümlü salınımlar yapabileceğini göstermiş, on yıl sonra bir bitki ile onu yiyen bir otçul için sönümsüz salınımlar bulmuş, 1925'te <em>Elements of Physical Biology</em> kitabında da aynı denklemleri av ile avcıya uygulamıştı. Volterra kitabı sonradan öğrendi ve Lotka'nın başka bir yoldan aynı integrale, aynı faz çizimine ve küçük salınımların aynı periyoduna ulaştığını kendisi kaydetti; model bugün ikisinin adını taşır. Laboratuvar sınavı 1930'larda Moskova'dan geldi. Henüz yirmili yaşlarının başındaki Georgii Gause, 1934 tarihli <em>The Struggle for Existence</em> kitabında aynı besinle büyütülen iki <em>Paramecium</em> türünden birinin ötekini dışladığını gösterdi. Avcı siliyat <em>Didinium</em>'u <em>Paramecium</em>'la tek bir tüpe koyduğunda ise döngü değil yok oluş gördü: avcı avın hepsini yedi, sonra açlıktan öldü. Tüpe avın saklanabileceği bir tortu koyunca bu kez avcı tükendi, av kurtuldu. Salınımı ancak her üç günde bir kaba birer <em>Paramecium</em> ve <em>Didinium</em> ekleyerek sürdürebildi: modelin kapalı halkaları deneyde kendiliğinden ortaya çıkmıyordu.",
    "Sonraki kuşak modelin varsayımlarını tek tek gerçekçi kıldı. Kanadalı ekolog C. S. Holling 1959'da bir avcının tüketiminin av bollaştıkça sınırsız artmadığını, her avı yakalayıp yemek için harcanan süre yüzünden doyduğunu gösterdi; bu doyan eğri bugün <strong>Holling'in II. tip işlevsel tepkisi</strong> diye anılır. Michael Rosenzweig ile Robert MacArthur 1963'te dengeyi sıfır eğrileriyle okuyan grafik bir kural verdi: av sıfır eğrisi tümsekliyse, denge tümseğin sağında kararlı, solunda kararsızdır. Lojistik büyüyen avı doyan avcıyla birleştiren model de bugün onların adını taşır. Rosenzweig 1971'de <em>Science</em>'ta bu tür modellerin rahatsız edici bir sonucunu yayımladı: avın ortamını zenginleştirmek dengeyi bozar, döngüleri büyütür ve nüfusları yok oluşun eşiğine iter. Makalenin adı bir uyarıydı: <em>zenginleştirme paradoksu</em>. Derste bu modeli de deneyebilirsin.",
    "Ders kitaplarının en ünlü av–avcı grafiği ise Kanada'dan gelir: Hudson's Bay Company'nin bir yüzyılı aşan kürk alım kayıtlarında vaşak ve kar tavşanı postları yaklaşık on yılda bir tepe yapar (seriler D. A. MacLulich'in 1937 ve Charles Elton ile M. Nicholson'ın 1942 çözümlemelerinden gelir). Ama burası efsaneyle kanıtın ayrıştığı yerdir. Kayıtlar hayvan sayısını değil satın alınan postu gösterir; tuzakçılık çabası ve kürk fiyatıyla değişir. Michael Gilpin 1973'te 1875–1906 yıllarını faz diyagramına çizdi ve şaşırtıcı bir şey gördü: üç döngünün genel gidişi saat yönündeydi, yani modelin tersine; sanki tavşan avcıydı. Yazısına şakacı bir ad koydu: <em>Tavşanlar vaşak mı yer?</em> Kanıt sonunda sahadan geldi. Charles Krebs ve arkadaşları Yukon'da 1 km²'lik orman parsellerini sekiz yıl boyunca elektrikli çitle memeli avcılara kapattı ya da ek yemle besledi: çit tavşan yoğunluğunu yaklaşık iki, yem üç, ikisi birlikte on bir katına çıkardı (1995). Birlikte etki ayrı etkilerin toplamından çok büyüktü: döngüyü tek bir av–avcı çifti değil, bitki, tavşan ve avcılardan oluşan üç basamaklı bir etkileşim üretiyordu. Lotka–Volterra'nın değeri doğayı kopyalamasında değil, hangi mekanizmanın döngü ürettiğini sordurmasındadır."
  ],
  "core": [
    {
      "heading": "Her grubun iki hesabı",
      "body": "Avlar çoğalır, karşılaşmaların bir bölümünde avcılara yem olur. Avcıların yeni birey kazanması besine, kayıpları kendi sayılarına bağlıdır. İki grup için de kazançtan kaybı çıkarmalısın.",
      "formula": "dx/dt = αx − βxy,  dy/dt = δxy − γy",
      "formulaNote": "α ve γ /yıl, β ve δ /(bin·yıl) birimindedir; varsayılan değerler α = 1, β = 0.1, δ = 0.01, γ = 0.4.",
      "advancedFormula": true,
      "more": "Dört terim, dört varsayım",
      "further": [
        "Modelde av x ve avcı y bin birey, zaman yıl cinsindendir. <strong>αx</strong>: avcı yokken av üstel çoğalır; besini sınırsız sayılır. <strong>βxy</strong>: avlanma karşılaşmalarla, karşılaşmalar da iki yoğunluğun çarpımıyla orantılıdır; kimyadaki kütle etkisi yasasının aynısı. Avcı hiç doymaz: av on kat bollaşırsa bir avcının yediği de on kat artar. <strong>δxy</strong>: yenen avın bir kısmı yeni avcıya dönüşür; sayfanın varsayılanında δ/β = 0.1, yani yenen her on av bir avcı doğurur. <strong>γy</strong>: av yokken avcı üstel azalır. Yaş, mevsim, rastlantı ve mekân yoktur. <strong>Sıfır eğrileri</strong>, bir türün değişmediği çizgilerdir: y = α/β'nın altında av artar, üstünde azalır; x = γ/δ'nın sağında avcı artar, solunda azalır. Bu dört bölgeyi sırayla dolaşan nokta Faz diyagramında saat yönünün tersine döner: av çoğalır, ardından avcı çoğalır, av çöker, sonra avcı çöker."
      ]
    },
    {
      "heading": "İki eşik çiz",
      "body": "Yatay eksene avı, düşey eksene avcıyı yerleştir. Avcılar belli bir sayıya geldiğinde avın kazancı ile kaybı eşitlenir. Avcı sayısının durması içinse avın kendi eşiğinde olması gerekir. İki çizginin kesişimi ortak dengedir.",
      "formula": "V = δx − γ ln x + βy − α ln y = sabit,  λ = ±i√(αγ)",
      "formulaNote": "Varsayılanla √(αγ) = 0.6325 /yıl ve T₀ = 9.9346 yıl. Büyük döngüler eksenlere yaklaşır, orada toparlanma yavaştır; bu yüzden periyot genlikle uzar.",
      "advancedFormula": true,
      "more": "Denge, Jacobi matrisi ve korunan V",
      "further": [
        "İki sıfır eğrisi (x*, y*) = (γ/δ, α/β) noktasında kesişir; varsayılan değerlerle (40, 10) bin. Avın denge düzeyini avcının parametreleri, avcınınkini avın parametreleri belirler. Dengede <strong>Jacobi matrisinin</strong> köşegeni sıfırdır ve özdeğerler ±i√(αγ) çıkar: küçük bir sapma ne söner ne büyür, dengenin çevresinde T₀ = 2π/√(αγ) periyotla döner. Doğrusal çözümde av sapması cos ωt, avcınınki sin ωt gibi gider: avcı tepesi çeyrek periyot geç gelir. Gerçel kısmın tam sıfır olması doğrusal kuramın karar veremediği sınır durumudur; kararı korunan nicelik verir. V'nin türevi (δx − γ)(α − βy) + (βy − α)(δx − γ) = 0'dır, yani her yörünge V'nin bir eş-yükselti eğrisinde kalır. V'nin dengede tek çukuru olduğundan bu eğriler kapalı halkalardır ve sistem başlangıç noktasını hiç unutmaz. Bu yapı kırılgandır: avın büyümesine küçük bir sınır eklemek halkaları içe doğru sönen sarmallara, avcıya küçük bir doyma eklemek dışa doğru açılan sarmallara çevirir; ikisi birlikte ise tek bir kararlı döngü doğurabilir. Böyle bir modele <strong>yapısal olarak kararsız</strong> denir.",
        "<strong>Varsayılan modelin dengesi, periyodu ve genlik düzeltmesi</strong>",
        "α = 1 /yıl, β = 0.1 /(bin·yıl), δ = 0.01 /(bin·yıl), γ = 0.4 /yıl. Dengeyi ve Jacobi matrisini bul, küçük salınımların periyodunu ve avcı gecikmesini hesapla; sonra periyodun genlikle nasıl uzadığını türet ve sayfanın (60, 10) bin başlangıcında ölçtüğü 10.0445 yıllık periyotla karşılaştır.",
        "Denge ve Jacobi matrisi: ẋ = x(α − βy) = 0 ⇒ y* = α/β = 10 bin; ẏ = y(δx − γ) = 0 ⇒ x* = γ/δ = 40 bin. J = [α − βy, −βx; δy, δx − γ] dengede [0, −4; 0.1, 0] /yıl olur: iz 0, determinant 0 − (−4)(0.1) = 0.4 /yıl². λ² + 0.4 = 0 ⇒ λ = ±0.6325i /yıl: doğrusal kuramda bir merkez.",
        "Periyot ve gecikme: T₀ = 2π/0.6325 = 9.9346 yıl. Doğrusal çözümde u = x − x* = A cos ωt ise u′ = −βx*·v'den v = y − y* = (ω/βx*)·A sin ωt = 0.158·A sin ωt çıkar: avcı tepesi T₀/4 = 2.4836 yıl sonra gelir ve 1 bin av sapmasına 0.158 bin avcı sapması eşlik eder.",
        "Hamilton biçimi: p = ln(x/x*), q = ln(y/y*) ile dp/dt = α(1 − e<sup>q</sup>), dq/dt = γ(e<sup>p</sup> − 1) olur. Bunlar H = γ(e<sup>p</sup> − 1 − p) + α(e<sup>q</sup> − 1 − q) = V − V* için dp/dt = −∂H/∂q, dq/dt = ∂H/∂p denklemleridir. Tek serbestlik dereceli bir Hamilton sisteminde periyot, H eğrisinin çevrelediği alanın H'ye göre türevidir: T = dA/dH.",
        "Alanı aç: e<sup>p</sup> − 1 − p = u²/2 dönüşümü p ≈ u − u²/6 + u³/36, yani dp ≈ (1 − u/3 + u²/12) du verir; q ile v için de aynısı. H eğrisi γu² + αv² = 2H elipsine dönüşür; tek kuvvetli terimler simetriden düşer, u² ve v² terimleri A ≈ (2πH/√(αγ))[1 + H(1/α + 1/γ)/24] verir. Türevi T ≈ T₀[1 + H(1/α + 1/γ)/12]'dir. (60, 10) için H = 0.2 − 0.4·ln 1.5 = 0.0378 ve T ≈ 9.9346 × 1.01103 = 10.0442 yıl.",
        "Sayfayla karşılaştır: Orta genlik ön ayarında ölçülen 10.0445 yıl, T₀'dan +1.106 %, düzeltmeli değerden yalnız +0.003 % farklıdır. Gecikme 2.1447 yıl = 0.2135·T'dir: genlik artık küçük olmadığı için çeyrek periyottan kısadır.",
        "Denge, 40 bin av ve 10 bin avcıya karşılık gelir. Küçük salınımlar yaklaşık 9,93 yılda, 60 bin avla başlayan daha geniş döngü yaklaşık 10,04 yılda tamamlanır. Aynı iki denge değerini bilmek, her salınımın aynı sürede tamamlanacağını göstermez. Periyodu ölçerken iki ardışık av tepesini karşılaştır."
      ]
    },
    {
      "heading": "Tek bir günün sınırı",
      "body": "Gölde en çok balığı saydığın günü seçersen tipik bolluğu fazla tahmin edebilirsin. Bir tam döngü boyunca eşit aralıklarla sayım yap. Bu basit modelde ortalama ile denge değeri arasındaki bağı o zaman sınayabilirsin.",
      "formula": "⟨x⟩ = (γ + ε)/δ,  ⟨y⟩ = (α − ε)/β",
      "formulaNote": "ε = 0.2 /yıl ile ortalamalar (40, 10) bin'den (60, 8) bin'e kayar: av +ε/δ = +20, avcı −ε/β = −2 bin.",
      "advancedFormula": true,
      "more": "Kesin ortalamalar ve Volterra ilkesi",
      "further": [
        "Av denklemini x'e bölünce d(ln x)/dt = α − βy olur. Bir tam döngüde x başladığı değere döndüğü için sol yanın integrali sıfırdır: 0 = αT − β∫y dt, yani ⟨y⟩ = α/β. Aynı hesap avcı denkleminden ⟨x⟩ = γ/δ verir. Bu bir yaklaşım değil, kesin bir sonuçtur: genlik ne kadar büyük olursa olsun döngü ortalaması dengeye eşittir. Şimdi iki türü de kendi sayısıyla orantılı avlayan bir hasat ε ekle; ağ ya da böcek ilacı türleri ayırt etmez. Avın büyüme hızı α − ε'a düşer, avcının ölüm hızı γ + ε'a çıkar ve ortalamalar aşağıdaki gibi kayar: av artar, avcı azalır. D'Ancona'nın savaş verisi bunun tersidir: balıkçılık azalınca ε küçüldü, avcının payı büyüdü. İlke ε &lt; α oldukça geçerlidir; ε ≥ α ise av hasada dayanamaz ve iç denge kaybolur."
      ]
    },
    {
      "heading": "Avcı ne kadar yiyebilir?",
      "body": "Avın iki katına çıkması avcıya iki kat fırsat verebilir. Yine de bir avcının yakaladığı besini işlemesi zaman alır. Doygunluğu ekleyince karşılaşma ile tüketim arasındaki doğru orantı kaybolur.",
      "formula": "x* = γ/(δ − γβh),  K<sub>H</sub> = 2x* + 1/(βh)",
      "formulaNote": "Sayfanın türleri ve h = 0.1 yıl ile x* = 66.67 bin, K<sub>H</sub> = 233.33 bin. Tümsek x = (K − 1/(βh))/2'dedir.",
      "advancedFormula": true,
      "more": "Doyan avcı, lojistik av ve Hopf çatallanması",
      "further": [
        "Gerçekçi sekme iki varsayımı düzeltir. Av, <strong>taşıma kapasitesi</strong> K'de durur: büyüme αx(1 − x/K) olur. Avcı da doyar: her avı yakalayıp yemek h süresi aldığından bir avcının yıllık tüketimi βx/(1 + βhx) olur ve av ne kadar bollaşırsa bollaşsın 1/h'yi aşamaz. Bu, Holling'in II. tip işlevsel tepkisidir; Michaelis–Menten enzim hızıyla aynı doyan eğri. Avcı ancak δx/(1 + βhx) = γ iken sabit kalır; buradan x* = γ/(δ − γβh) çıkar, yani x* K'ye bağlı değildir. Lojistik terim dengeyi kararlı kılar. Doyma ters yönde iter: av bollaştıkça tek bir avın yakalanma riski azalır ve av patlamaları kendini besler. Determinant hep pozitif olduğundan yarışın sonucunu Jacobi matrisinin izi belirler. İz K = K<sub>H</sub>'de sıfırdan geçer, karmaşık özdeğer çifti sanal ekseni aşar ve kararlı bir <strong>sınır döngüsü</strong> doğar: süperkritik <strong>Hopf çatallanması</strong>. Geometrisi basittir: denge av sıfır eğrisinin tümseğinin sağındaysa kararlı, solundaysa kararsızdır. K büyüdükçe tümsek sağa kayar; avı zenginleştirmek dengeyi bozar."
      ]
    },
    {
      "heading": "İki tür aynı besini paylaşırsa",
      "body": "Rekabette iki tür de aynı sınırlı kaynağı kullanabilir. Birincinin artışı ikinciyi, ikincinin artışı birinciyi zorlar. Bu kez iki etkinin de yönü olumsuzdur. Av ve avcı arasındaki karşılıklı etki farklıydı.",
      "formula": "Birlikte yaşama ⇔ a₁₂ &lt; K₁/K₂ ve a₂₁ &lt; K₂/K₁",
      "formulaNote": "Varsayılan K₁ = 100, K₂ = 80 bin ile eşikler 1.25 ve 0.8'dir; a₁₂ = 0.6 ve a₂₁ = 0.5 iki türü (74.29, 42.86) bin'de bir arada tutar.",
      "advancedFormula": true,
      "more": "Rekabet: Gause ilkesi ve dört son",
      "further": [
        "Üçüncü sekmede iki tür birbirini yemez, aynı kaynağı paylaşır. Her biri lojistik büyür, ama ötekinin bireyleri de onun taşıma kapasitesinden yer kaplar: a₁₂, bir tür-2 bireyinin tür 1'in büyümesini kaç tür-1 bireyi kadar kıstığını söyler. Sıfır çizgileri düz doğrulardır ve sonucu onların konumu belirler. Tür 1 tek başına K₁'de otururken az sayıda tür 2 gelirse, tür 2 ancak K₂ &gt; a₂₁K₁ ise çoğalabilir; tersi de aynıdır. Buradan dört son çıkar: tür 1 kazanır, tür 2 kazanır, ikisi birlikte yaşar ya da iki tek-tür dengesi de kararlıdır ve kazananı başlangıç seçer. Son durumda iç denge bir <strong>eyerdir</strong>; onun kararlı dalı (<strong>ayrıç</strong>) düzlemi iki çekim havzasına böler. Birlikte yaşama, her türün kendini ötekinden daha çok sınırlamasını ister. Aynı tek kaynak için yarışan iki türden birinin ötekini dışlamasına <strong>rekabetçi dışlama</strong> ya da Gause ilkesi denir."
      ]
    }
  ],
  "lab": {
    "intro": "Faz çiziminde her nokta aynı andaki iki sayımı gösterir. Başlangıç noktasını değiştirerek bir turun süresini ve o turdaki ortalamayı karşılaştır.",
    "experiments": [
      {
        "title": "Tepeden tepeye zaman",
        "predict": "Başlangıç dengeden uzaklaşınca bir turun süresi aynı kalır mı?",
        "do": "İlk bölümde küçük ve büyük genlik hazır ayarlarının periyotlarını oku.",
        "observe": "Küçük salınım yaklaşık 9,94 yıl, büyük salınım 11,87 yıl sürer.",
        "explain": "Yörüngenin farklı bölgeleri farklı hızlarla geçilir. Küçük salınım yaklaşımı geniş turlarda sapar.",
        "id": "deney-genlik-periyodu-uzatir-ortalamaya-dokunmaz"
      },
      {
        "title": "İki grup aynı oranda azalır mı?",
        "predict": "İki tür de avlanınca ikisinin döngü ortalaması da düşer mi?",
        "do": "Hasat örneğinde 100 yıl ileri sar. İki ortalamayı başlangıçtaki değerlerle karşılaştır.",
        "observe": "0,2 düzeyinde av ortalaması 40 binden 60 bine çıkar. Avcı 10 binden 8 bine iner.",
        "explain": "Avcının azalması, avın üzerindeki baskıyı da düşürür. Sonuç bu modelin varsayımlarına bağlıdır.",
        "id": "deney-agi-buyut-volterra-ilkesi"
      },
      {
        "title": "Dalgalanma sönüyor mu?",
        "predict": "Taşıma kapasitesi artınca çizgi her zaman dengeye sarılır mı?",
        "do": "Gerçekçi av–avcı bölümünde 200 ve 300 kapasiteli hazır örnekleri aç.",
        "observe": "200’de salınım söner. 300’de yaklaşık 17,44 yıllık bir döngü kalır.",
        "explain": "Doygun avcı örneğinde dengenin kararlılığı kapasiteyle birlikte değişebilir.",
        "id": "deney-zenginlestirme-paradoksu-k-yi-buyut"
      },
      {
        "title": "Başlangıç önemli mi?",
        "predict": "Rekabet eden türlerden hangisinin kalacağını ilk sayım değiştirebilir mi?",
        "do": "Rekabet bölümünde birlikte yaşama ve çift kararlılık sonuçlarını karşılaştır.",
        "observe": "Çift kararlılıkta yedi başlangıçtan beşi bir sonuca, ikisi ötekine gidiyor.",
        "explain": "Aynı kurallar altında başlangıç noktaları farklı çekim bölgelerine düşebilir.",
        "id": "deney-rekabet-kazanani-kim-secer"
      }
    ]
  },
  "wow": [
    {
      "title": "Böcek ilacı zararlıyı çoğalttığında",
      "body": "Braun'un ders kitabının aktardığına göre, 1868'de Avustralya'dan kazara ABD'ye taşınan bir kabuklu bit (<em>Icerya purchasi</em>) Amerikan turunçgil üretimini tehdit etti. Avustralya'dan getirilen doğal avcısı, bir uğur böceği, zararlıyı düşük düzeye indirdi. DDT çıkınca turunçgil üreticileri kabuklu biti büsbütün yok etmek umuduyla ilaçladı; sonuç zararlının artması oldu. İlaç iki türü birden vuruyordu ve Volterra ilkesinin söylediği tam buydu."
    },
    {
      "title": "Gözleri bağlı bir avcı",
      "body": "Holling 1959'da işlevsel tepkiyi ölçmek için avcı yerine bir insan kullandı. 4 santimetrelik zımpara kâğıdı diskler, kenarı yaklaşık 91 cm olan kare bir masaya raptiyeyle tutturuldu; gözleri bağlı denek bir dakika boyunca parmağıyla masaya dokunarak diskleri aradı, bulduğunu kenara koydu. Disk sayısı 4'ten 256'ya çıktıkça bulunan disk sayısı arttı ama giderek yavaşladı, çünkü her diski kaldırmak arama süresinden çalıyordu. Bu 'disk denklemi', sayfadaki βx/(1 + βhx) teriminin kendisidir."
    },
    {
      "title": "Canlı bir sistemde Hopf eşiği",
      "body": "2000'de Gregor Fussmann ve arkadaşları, içinden sürekli besin akan kaplarda (kemostat) tek hücreli yeşil alg <em>Chlorella</em> ile beslenen <em>Brachionus</em> rotiferlerini incelediler. Akış hızını değiştirdikçe sistem, basit bir doğrusal olmayan modelin öngördüğü gibi dengeye, kalıcı döngülere ya da tükenmeye gitti. Makalelerinin adı sayfanın ikinci sekmesini özetler: <em>Canlı bir av–avcı sisteminde Hopf çatallanmasını geçmek</em>. Model döngülerin periyodunu ve faz ilişkisini ise tutturamadı; 2002'de sınanan dört açıklamadan gözlemlerle uyuşan tek açıklama, avlanmaya karşı evrimleşen alglerdi."
    }
  ],
  "worked": {
    "title": "Sayımın hangi yanında?",
    "prompt": "Eşikler 40 bin av ve 10 bin avcı. Bugün 50 bin av, 12 bin avcı var. İlk anda hangisi artar?",
    "steps": [
      "Avın yönü için avcı sayısına bak. 12 bin, 10 binin üstünde.",
      "Avcı baskısı avın büyümesini aşıyor. Av azalır.",
      "Avcı için 50 bini 40 binle karşılaştır. Av hâlâ eşiğin üstünde olduğundan avcı artar."
    ],
    "result": "Bugünkü yönü bildik. Av 40 binin altına inince avcı sayısının yönü de değişebilir."
  },
  "misconceptions": [
    {
      "myth": "Bir ağ ya da ilaç iki türü aynı oranda vurursa ikisinin de ortalaması düşer.",
      "truth": "Lotka–Volterra'da avın ortalaması (γ + ε)/δ'ya çıkar, avcınınki (α − ε)/β'ya iner: ε = 0.2 /yıl ile (40, 10) bin'den (60, 8) bin'e. Avcının ortalamasını avın büyüme hızı, avınkini avcının ölüm hızı belirler. İlke ε &lt; α oldukça geçerlidir; daha güçlü bir hasat avı da tüketir."
    },
    {
      "myth": "Avcı tepesi her zaman av tepesinden çeyrek periyot sonra gelir.",
      "truth": "Çeyrek periyot doğrusal kuramın, yani küçük genliğin sonucudur. Sayfada gecikme (42, 10) başlangıcında 0.2458·T, varsayılan (60, 10)'da 0.2135·T, (160, 10)'da 0.1197·T'dir: büyük döngüde av hızla çöker ve avcı tepesi av tepesine yaklaşır. Gerçek sistemlerde gecikmeyi biyoloji de değiştirir: rotifer–alg kemostatlarında gözlenen faz ilişkisini basit model tutturamadı."
    },
    {
      "myth": "Avın besinini bollaştırmak (K'yi büyütmek) ekosistemi her zaman daha kararlı yapar.",
      "truth": "Doyan avcıyla tersi olabilir: h = 0.1 yılda K, K<sub>H</sub> = 233.33 bini aşınca denge kararsızlaşır ve bir sınır döngüsü doğar. K = 800'de av döngünün dibinde 0.53 bireye iner; gerçek bir topluluk orada tükenirdi. Paradoks küçük ölçekli laboratuvar deneylerinde görülmüştür ama doğada desteği sınırlıdır; yenmeyen av türleri, avın saklanabildiği sığınaklar ve avcıların kalabalıkta artan ölümü gibi etkenlerin dengeyi koruyabildiği düşünülür."
    },
    {
      "myth": "Kanada'daki vaşak–kar tavşanı döngüsü Lotka–Volterra modelini kanıtlar.",
      "truth": "Kürk kayıtları hayvan sayısını değil satın alınan postu gösterir. Lotka–Volterra döngüsünün genliği başlangıca bağlıdır ve en küçük değişiklikte bozulur; yıllarca yaklaşık on yıllık periyotla tekrarlayan bir döngü daha çok bir sınır döngüsüne benzer. Gilpin verinin bazı yıllarda modelin tersi yönde döndüğünü gösterdi; Yukon'daki saha deneyleri de döngüde besinin ve avcıların birlikte rol oynadığını gösterdi."
    }
  ],
  "glossary": [
    {
      "term": "Faz diyagramı",
      "definition": "Eksenleri iki nüfus olan düzlem; her an bir nokta, zaman içindeki değişim bir yörüngedir."
    },
    {
      "term": "Sıfır eğrisi",
      "definition": "Bir türün değişim hızının sıfır olduğu eğri; iki türün sıfır eğrilerinin kesiştiği yer dengedir."
    },
    {
      "term": "Merkez",
      "definition": "Komşu bütün yörüngelerin çevresinde kapalı halkalar çizdiği denge; doğrusallaştırmada özdeğerleri tam sanaldır, ama tam sanal özdeğer tek başına merkezi garanti etmez."
    },
    {
      "term": "Korunan nicelik",
      "definition": "Her yörünge boyunca sabit kalan durum fonksiyonu; Lotka–Volterra'da V = δx − γ ln x + βy − α ln y."
    },
    {
      "term": "İşlevsel tepki",
      "definition": "Bir avcının birim zamanda yediği av sayısının av yoğunluğuna bağlılığı; II. tip tepki işleme süresi yüzünden 1/h'de doyar."
    },
    {
      "term": "Sınır döngüsü",
      "definition": "Yalıtılmış kapalı yörünge; kararlıysa komşu yörüngeleri kendine çeker ve genliğini başlangıç değil parametreler belirler."
    },
    {
      "term": "Hopf çatallanması",
      "definition": "Bir parametre değişirken karmaşık özdeğer çiftinin sanal ekseni geçtiği, kararlı odağın kararsızlaşıp bir sınır döngüsü doğurduğu eşik."
    },
    {
      "term": "Rekabetçi dışlama",
      "definition": "Aynı tek kaynakla sınırlanan iki türün kararlı biçimde bir arada yaşayamayacağı ilkesi; Gause ilkesi de denir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede av–avcı ilişkisi bir besin zinciri okudur; üniversitede <strong>doğrusal olmayan bir diferansiyel denklem sistemidir</strong>. <strong>Diferansiyel Denklemler</strong> dersinde faz düzlemi, sıfır eğrileri, Jacobi matrisiyle doğrusallaştırma ve özdeğerlere göre denge türleri (düğüm, odak, eyer, merkez) öğretilir; Lotka–Volterra bu konuların klasik örneğidir ve çözümlü örnekteki hesap tipik bir sınav sorusudur. <strong>Dinamik Sistemler</strong> dersinde soru 'çözüm nedir?'den 'yörüngeler ne yapar?'a döner: korunan nicelikler, yapısal kararlılık, sınır döngüleri, Hopf çatallanması ve <strong>Poincaré–Bendixson teoremi</strong>. Teorem, düzlemde sınırlı kalan bir yörüngenin bir dengeye, bir kapalı yörüngeye ya da dengeleri birleştiren yörüngelerden oluşan bir çevrime yaklaştığını söyler; iki türlü bir modelde kaos bu yüzden olamaz. Üç tür yeter: Alan Hastings ile Thomas Powell 1991'de üç basamaklı bir besin zinciri modelinde kaotik bir çekici buldu.",
      "<strong>Matematiksel Biyoloji</strong> ve <strong>Ekoloji</strong> derslerinde model genelleşir: Kolmogorov'un ẋ = x·f(x, y), ẏ = y·g(x, y) biçimindeki genel av–avcı sistemleri, işlevsel tepki türleri, yaş yapısı, mekân ve rastlantı. Gause'un tüplerinde döngüyü ancak dışarıdan eklenen bireyler sürdürdü; Huffaker de 1958'de portakallar arasında yaşattığı akarlarda salınımları ancak engellerle bölünmüş karmaşık bir düzen kurunca birkaç tur sürdürebildi. Homojen bir kapta çabuk çöken av–avcı çiftlerini göç ve parçalı mekân ayakta tutar; 0.53 bireylik bir dip ise deterministik modelin sustuğu yerde stokastik modellerin yok oluş olasılığını hesapladığını hatırlatır. Aynı denklemler başka derslerde de çıkar: <strong>Kimyasal Kinetik</strong>'te Lotka'nın kendi kendini çoğaltan tepkimeleri ve salınan kimyasal tepkimeler; evrimsel oyun kuramında <em>replikatör dinamiği</em>: n stratejili replikatör denklemi, n − 1 türlü genelleştirilmiş bir Lotka–Volterra sistemine denktir."
    ],
    "topics": [
      "Faz düzlemi ve doğrusallaştırma",
      "Korunan nicelikler ve Hamilton sistemleri",
      "Yapısal kararlılık",
      "Sınır döngüleri ve Poincaré–Bendixson",
      "Hopf çatallanması",
      "Stokastik ve mekânsal nüfus modelleri",
      "Kolmogorov sistemleri",
      "Replikatör dinamiği"
    ]
  },
  "quiz": [
    {
      "question": "Av eşiğin üstündeyken avcı için ne beklersin?",
      "answer": 1,
      "options": [
        "Azalma",
        "Artış",
        "Zorunlu denge",
        "Anında tükenme"
      ],
      "explanation": "Avcı başına besin kazancı modelde kaybı aşar."
    },
    {
      "question": "Avın en yüksek olduğu anda ne eşitlenir?",
      "answer": 1,
      "options": [
        "İki grubun sayısı",
        "Avın kazancı ile kaybı",
        "İki grubun ortalaması",
        "İki tepenin zamanı"
      ],
      "explanation": "Tepe noktasında net değişim sıfırdan geçer."
    },
    {
      "question": "Faz çizimindeki bir nokta neyi verir?",
      "answer": 0,
      "options": [
        "Aynı andaki iki sayımı",
        "Yalnız zamanı",
        "İki yılın farkını",
        "Yalnız ortalamayı"
      ],
      "explanation": "Her eksen bir grubu temsil eder. Zaman boyunca nokta yer değiştirir."
    }
  ],
  "next": [
    {
      "href": "nufus-ekolojisi.html",
      "title": "Nüfus Ekolojisi: Lojistik Büyüme, Kaos, Leslie Matrisi ve Rekabet",
      "why": "Tek türün kendi sınırı: lojistik büyüme, ayrık zamanda kaos, yaş yapısı ve Leslie matrisi, rekabet ve sürdürülebilir avlanma ölçülerek incelenir."
    },
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "Aynı türden bir etkileşim modeli: duyarlılar ve enfekteler. R₀ eşiği, son salgın büyüklüğü ve rastlantının erken sönmeye etkisi bir model olarak."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Avcı avın evrimini de yönlendirir: Göç, mutasyon, doğa sekmesinde kuşların açık ve koyu güveleri ne oranda yediğine bak, koyu forma karşı seçilimi ayarla. Rotifer–alg döngülerini değiştiren de hızla evrimleşen alglerdi."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Lojistik denklem, faz düzlemi ve Euler yönteminin hatası. Euler'in kaba adımı Lotka–Volterra'nın kapalı halkalarını dışa açılan sarmallara çevirir; bu sayfanın RK4 kullanmasının nedeni budur."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Lotka–Volterra equations",
      "url": "https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations",
      "note": "Model, korunan nicelik, dengeler ve tarihçe: Lotka 1910–1925, Volterra 1926 ve D'Ancona'nın Adriyatik verisi (İngilizce)."
    },
    {
      "title": "Wikipedia · Paradox of enrichment",
      "url": "https://en.wikipedia.org/wiki/Paradox_of_enrichment",
      "note": "Rosenzweig'ın 1971'de altı modelde gösterdiği etki, Hopf çatallanmasıyla bağı ve paradoksu doğada yumuşatabilecek etkenler (İngilizce)."
    },
    {
      "title": "Wikipedia · Competitive Lotka–Volterra equations",
      "url": "https://en.wikipedia.org/wiki/Competitive_Lotka%E2%80%93Volterra_equations",
      "note": "İki türlü rekabet modeli, sıfır çizgileri ve olası sonuçlar (İngilizce)."
    },
    {
      "title": "OpenStax · Biology 2e, 45.6 Community Ecology",
      "url": "https://openstax.org/books/biology-2e/pages/45-6-community-ecology",
      "note": "Açık lisans biyoloji kitabının topluluk ekolojisi bölümü: vaşak–kar tavşanı döngüsü ve iki Paramecium türüyle rekabetçi dışlama ilkesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Av azalırken avcı sayısı neden hâlâ artar?",
    "intro": "Gölde küçük balıkların sayısı geçen aya göre azaldı. Avcı balıkların yavrularıysa çoğalıyor. Bir besin kaynağının azalmaya başlamasıyla yetersiz kalması aynı ana mı denk gelir?",
    "lens": "Turkuaz iz ilk kez aşağı kıvrıldığında sarı izi takip et. Balıkların hareketini sayılarındaki değişimden ayır.",
    "takeaway": "Bir grubun artıp azaldığını anlamak için modelde öteki grubun hangi eşiğin üzerinde olduğuna bak. İki eşik farklı anlarda geçildiği için tepeler de ayrılabilir.",
    "practice": "Bir sayımdan sonraki yönü bul"
  },
  "moments": {
    "Düşük": {
      "at": 360,
      "question": "Turkuaz iz aşağı inerken sarı iz hangi yöne gidiyor?",
      "description": "Av ilk tepesini geçmişken avcı sayısı hâlâ artıyor."
    },
    "Denge değerinde": {
      "at": 400,
      "question": "Yüzen balıklara rağmen hangi iki ölçü sabit?",
      "description": "Her iki iz de denge çizgisinde kalır. Sayılar değişmez."
    }
  }
};
