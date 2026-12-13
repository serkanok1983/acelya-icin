window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["doppler-etkisi"] = {
  slug: "doppler-etkisi",
  title: "Doppler Etkisi: Sirenden Yıldızlara",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Geçen ambulansın perdesi neden düşer, ses üstü bir jet neden önce sessiz gelip sonra patlamayla duyulur? Tepeleri say, frekansı ölç; aynı ilkenin başka güneşlerin gezegenlerini nasıl bulduğunu gör.",
  hook:
    "Saatte 90 kilometreyle yanından geçen bir ambulansın sireni, geçerken yüzde 14 kadar, iki buçuk yarım sese yakın pesleşir; oysa sirenin çaldığı nota hiç değişmez. Aynı etki 1995'te, 50 ışık yılı ötedeki bir yıldızın dört günde bir, saniyede yalnızca birkaç on metreyle ileri geri salındığını ele verdi. Kulağının duyduğu bir ilke, hiç görülmemiş bir gezegeni nasıl tartabilir?",
  predict: "Sağdaki ve soldaki dinleyicilere aynı sürede ulaşan cephe sayıları nasıl karşılaştırılır?",
  transfer: {
    prompt: "Durgun havada bir bisiklet zili, aynı hızla peşinden giden başka bir bisikletliye daha pes mi duyulur?",
    answer: "Kaynak uzaklaştığı için arkasındaki dalga tepelerinin arası açılır. Arkadaki bisikletli de bu tepelere doğru ilerlediğinden onlarla daha sık karşılaşır. Hızlar eşitse iki etki tam dengelenir ve zilin kendi frekansını duyar."
  },
  bigIdea:
    "Duyduğun frekans, kulağına <strong>saniyede kaç dalga tepesi</strong> girdiğidir: kaynağın hareketi tepeleri havada sıkıştırır, senin hareketin yalnızca onlarla karşılaşma sıklığını değiştirir; ışığı taşıyan bir ortam olmadığı için orada yalnızca <strong>bağıl hız</strong> kalır.",
  story: [
    "Prag, 25 Mayıs 1842. Kraliyet Bohemya Bilimler Derneği'nin toplantısında, şehrin politeknik enstitüsünde matematik profesörü olan 38 yaşındaki Christian Doppler bir bildiri okudu: <em>Çift yıldızların ve göğün bazı başka yıldızlarının renkli ışığı üzerine</em>. Fikri sadeydi: bir dalganın algılanan frekansı, kaynakla gözlemcinin birbirine göre hareketine bağlıdır. Doppler buradan, birbirinin çevresinde dolanan çift yıldızlardan bize yaklaşanın mavimsi, uzaklaşanın kırmızımsı görünmesi gerektiği sonucunu çıkardı. İlke doğruydu, örnek yanlış: yıldızların saniyede birkaç on kilometrelik hızları ışık hızının ancak on binde biri kadardır ve rengi gözle fark edilecek kadar değiştirmez; yıldız renklerinin asıl nedeni yüzey sıcaklığıdır. Yine de Doppler bildirisinde ileriyi gördü: ilkesinin pek uzak olmayan bir gelecekte gökbilimcilere, uzaklıkları ölçülemeyen yıldızların hareketlerini belirlemenin yolunu açacağını yazdı.",
    "İlk sınav sesle yapıldı ve sınayan bir kuşkucuydu. Utrecht Üniversitesi'nde ders vermeye yeni başlamış 27 yaşındaki C. H. D. Buys Ballot, doktora tezine Doppler'in kuramını eleştiren bir önerme koymuştu. 1845'te Utrecht ile Maarssen arasındaki yeni demiryolunda nefesli çalgı çalan müzisyenleri ikiye ayırdı: bir kısmı lokomotifin çektiği açık vagonda, bir kısmı hattın kenarındaydı. Biri geçerken sabit bir nota çalıyor, kulağı iyi ötekiler duydukları perdeyi kaydediyordu. Sonuç kuşkucuyu yanılttı: nota yaklaşırken tiz, uzaklaşırken pes duyuldu. Kayma küçüktür ama iyi bir kulak için açıktır: saatte 70 kilometreyle yaklaşan bir nota c/(c − v) ≈ 1.06 kat, tam bir yarım ses tizleşir. Buys Ballot sonucu yayımladı, ama ilkenin yıldız renklerini açıklayabileceğine karşı çıkmayı sürdürdü; bu konuda haklıydı. Bazı ders kitapları tren deneyini Doppler'in kendisine yazar; deneyi yapan Buys Ballot'tur.",
    "Işık için doğru soruyu 1848'de Fransız fizikçi Hippolyte Fizeau sordu: hareket rengi değil, Güneş ve yıldız tayflarındaki karanlık Fraunhofer çizgilerinin yerini kaydırmalıydı. Konuşmasının tam metni ancak 1870'te yayımlandı; 1860'ta genç Ernst Mach da aynı sonuca ulaştı. Doppler 1853'te Venedik'te öldüğünde ilkesi hâlâ tartışılıyordu. Çizgi kaymaları ilk kez 1870'lerin başında, Güneş'in dönüşünde güvenilir biçimde ölçüldü; 1888'den sonra Potsdam'da Hermann Vogel ve Julius Scheiner yıldızların bize yaklaşma ve uzaklaşma hızlarını fotoğraf plakalarından düzenli olarak ölçmeye başladı. Doppler'in öngörüsü gerçekleşmişti. Bir yüzyıl sonra aynı yöntem, başka güneşlerin çevresindeki gezegenleri bulacaktı.",
    "Ses hızını aşan cisimlerin sırrını fotoğraf çözdü. Ernst Mach'ın önerisiyle Peter Salcher, 1886'da Fiume'deki (bugünkü Rijeka) deniz akademisinde uçan mermileri bir elektrik kıvılcımının çok kısa ışığıyla fotoğrafladı. Mach ile Salcher'in 1887'deki makalesi, merminin burnundan geriye açılan koni biçimli bir şok dalgasını gösteriyordu. Koninin yarı açısını merminin hızının ses hızına oranı belirler; bugün bu orana <strong>Mach sayısı</strong> diyoruz. Yarım yüzyıl sonra 'ses duvarı' gerçek bir engel gibi görünüyordu: ses hızına yaklaşan uçaklarda sürükleme birden artıyor, kumandalar ağırlaşıyordu; ses altı akış için kurulmuş kuram da, tıpkı Doppler formülünün paydası gibi, M = 1'de sonsuz kuvvet öngörüyordu. 14 Ekim 1947'de Chuck Yeager, bir B-29'dan havada bırakılan roket motorlu Bell X-1 ile Mach 1.06'ya ulaştı; kayıtlara göre pilotlu bir uçak ilk kez yatay uçuşta ses hızını aştı.",
  ],
  core: [
    {
      heading: "Tepeler çemberdir, merkezleri yürür",
      body:
        "Kaynak saniyede f₀ tepe yayar; her tepe, yayıldığı noktadan her yöne c hızıyla büyüyen bir çemberdir. Kaynak durursa çemberler eş merkezlidir ve aralarında λ₀ = c/f₀ vardır. Kaynak vₛ hızıyla giderse iki tepe arasındaki 1/f₀ sürede vₛ/f₀ kadar ilerler; her yeni çemberin merkezi bir öncekinden o kadar öndedir. Önde çemberler sıkışır, arkada seyrelir. Gözlemcinin hareketi ise çemberlere hiç dokunmaz: ortamdaki dalga boyunu yalnızca kaynağın hareketi değiştirir. Sayfadaki <em>λ önde</em> ve <em>λ arkada</em> satırları bu aralıkları ölçer.",
      formula: "λ<sub>ön</sub> = (c − v<sub>s</sub>)/f₀<br>λ<sub>arka</sub> = (c + v<sub>s</sub>)/f₀",
      formulaNote: "f₀ = 4 Hz ve M = 0.2 ile havada 68.6 m ve 102.9 m (λ₀ = 85.8 m): dalga boyu iki yönde aynı miktarda, %20 değişir.",
    },
    {
      heading: "Genel formül ve işaret kuralı",
      body:
        "Duyulan frekans, kulağa saniyede giren tepe sayısıdır. Kaynağa vₒ hızıyla koşan gözlemci, aralarında λ olan tepelerle c + vₒ hızıyla karşılaşır: f = (c + vₒ)/λ. λ'yı birinci karttan koyunca genel formül çıkar. İşaret kuralı tek cümledir: <strong>yaklaşma frekansı artırır</strong>. Paydaki hız gözlemcinin, paydadaki kaynağındır ve ikisi de ortama göre ölçülür. Hareket bir açıyla olursa yalnızca görüş doğrultusundaki bileşen sayılır; durgun gözlemci için f = f₀/(1 − M cos θ). Buradaki θ, sesin <em>yayıldığı</em> andaki açıdır: siren tam karşından geçerken duyduğun ses, o hâlâ yaklaşırken yayılmıştır ve f₀'dan tizdir; tam f₀'ı d/c sonra duyarsın. Sayfadaki C satırı bu ifadeyi kullanır: θ yaklaşık 90° iken C neredeyse tam f₀ ölçer.",
      formula: "f = f₀ · (c + v<sub>o</sub>) / (c − v<sub>s</sub>)",
      formulaNote: "Hızlar ortama göre ve birbirine doğru pozitif alınır; uzaklaşmada işaretler döner. vₛ → c iken payda sıfıra gider ve formül ses duvarında bozulur.",
    },
    {
      heading: "Ortam ayrıcalıklı bir çerçevedir",
      body:
        "Aynı yaklaşma hızı u ile iki deney düşün. Kaynak gelir, sen durursun: f = f₀·c/(c − u). Sen koşarsın, kaynak durur: f = f₀·(c + u)/c. u = 0.5c için sonuçlar 2.000 f₀ ve 1.500 f₀'dır ve sayfa ikisini de ölçer. Bu, Galileo göreliliğinin bozulduğu anlamına gelmez: ses havaya göre c hızıyla yayılır ve hava gerçek bir maddedir; havaya göre kimin hareket ettiğini yüzüne çarpan rüzgârdan anlarsın. Aynı mantıkla, kaynak da dinleyici de yere göre dururken esen düzgün bir rüzgâr dalga boyunu değiştirir ama frekansı değiştirmez. Küçük hızlarda iki formül birinci mertebede aynıdır; fark ikinci mertebeden gelir.",
      formula: "c/(c − u) − (c + u)/c = u² / [c(c − u)] ≈ (u/c)²",
      formulaNote: "u = 0.5c'de fark 0.5 f₀. Otoyol hızında (u = 30 m/s) yalnızca yüzde 0.8 kadardır; iki durumu kulakla ayırmak bu yüzden zordur.",
    },
    {
      heading: "Ses duvarı, Mach konisi ve şok dalgası",
      body:
        "vₛ = c olduğunda kaynak tepeleriyle yan yana gider; öndeki tepeler üst üste binip düz bir duvar olur. vₛ > c olduğunda kaynak tepelerini geride bırakır: bir tepe yayıldıktan t süre sonra yarıçapı ct'dir ama kaynak vₛt ilerlemiştir. Bütün çemberlere teğet yüzey, tepe noktası kaynakta olan bir konidir. Tepeler bu yüzeyde aynı anda üst üste geldiği için basınç orada birden sıçrar: <strong>şok dalgası</strong>. Koninin dışındaki gözlemci hiçbir şey duymaz; koni üzerinden geçince sesi bir patlama olarak alır. Yoldan d uzaklıktaki biri için şok, kaynak en yakın noktadan geçtikten d√(M² − 1)/vₛ sonra gelir: d = 20 m ve M = 2 için 50 ms. Çember resmi doğrusal akustiktir ve modelin sınırı burada başlar: gerçek bir şokta sıkışmış bölgelerde ses daha hızlı ilerler, arkadaki sıkışmalar öndekilere yetişir ve cephe kendiliğinden dikleşir.",
      formula: "sin μ = c/v<sub>s</sub> = 1/M",
      formulaNote: "M = 1'de μ = 90° (düz duvar), M = 2'de 30°, M = 4'te yaklaşık 14.5°: kaynak hızlandıkça koni daralır, ama açı hızla ters orantılı değildir.",
    },
    {
      heading: "Işıkta ortam yok: yalnızca bağıl hız",
      body:
        "Işık boşlukta yayılır ve her gözlemci onun hızını aynı değerde ölçer (bu kartta c ışık hızıdır); ışık için 'durgun ortam' diye bir çerçeve yoktur. Bu yüzden ışıkta 'kaynak mı hareket ediyor, gözlemci mi' sorusunun fiziksel bir anlamı olamaz; sonuç yalnızca bağıl hıza, β = v/c'ye bağlı olmalıdır. İki klasik formül bunu sağlamaz, zaman genişlemesi sağlar. Hareketli kaynağın saati γ kat yavaş işlediği için kaynak formülü √(1 − β²) çarpanıyla aşağı iner; hareketli gözlemcinin saati yavaş olduğu için gözlemci formülü γ ile çarpılıp yukarı çıkar. İkisi aynı sonuçta, iki klasik sonucun tam geometrik ortalamasında buluşur. Ayrıca gözlemciye göre tam yandan yayılan ışıkta bile frekans 1/γ çarpanıyla düşer; seste böyle bir enine kayma yoktur.",
      formula: "f = f₀ · √((1 + β)/(1 − β))",
      formulaNote: "β = 0.5 için √3 ≈ 1.732 f₀: sayfadaki 1.500 ve 2.000 değerlerinin geometrik ortalaması. Küçük β'da f ≈ f₀(1 + β), sesle aynı.",
    },
  ],
  lab: {
    intro:
      "Sahnede her turkuaz çember bir dalga tepesidir: yayıldığı anda kaynağın bulunduğu noktada merkezlenir ve c hızıyla büyür. Eksen üzerinde önde <strong>A</strong> (mor) ve arkada <strong>B</strong> (mavi) durur; pembe <strong>C</strong>'yi sahneye tıklayıp sürükleyebilirsin. Sayfa frekansı formülden almaz: gözlemcilere varan tepeleri sayar ve <em>Ölçülen / Kuram / Fark</em> tablosunda karşılaştırır. Ayarlar: <strong>Kaynak hızı vₛ</strong>, <strong>Kaynak frekansı f₀</strong>, <strong>Ortam</strong>, <strong>Gözlemci hızı vₒ (kaynağa doğru)</strong>, <strong>Oynatma hızı</strong> ve hazır deney düğmeleri; <em>Ses</em> bölümünde <strong>Dinlenen gözlemci</strong>, <strong>Geçiş uzaklığı d</strong>, <strong>Ses: kapalı/açık</strong> ve <strong>Geçiş sesi</strong>. <em>Geçen siren</em> grafiği, yoldan d uzaklıkta duran birinin duyduğu f/f₀'ı çizer. Kaynak sahneden çıkınca koşu kendiliğinden yeniden başlar; A, B, λ ve μ ölçümleri korunur. Tepeler görünsün diye f₀ birkaç hertzdir (açılışta 4 Hz); f/f₀ ve λ/λ₀ oranları duyulabilir seslerdekiyle aynıdır. A ve B satırlarında Fark hep 0.00 % çıkar: düzgün doğrusal harekette Doppler formülü tamdır ve sayfa varış anlarını tam hesaplar. C satırı ise iki tepe arasındaki ortalamayı anlık formülle karşılaştırdığı için küçük, gerçek farklar gösterir.",
    experiments: [
      {
        title: "Önde sıkışma, arkada seyrelme",
        predict:
          "Kaynak sesin beşte biri hızla giderse (M = 0.2) dalga boyu önde %20 kısalır, arkada %20 uzar. Frekans da iki yönde aynı oranda, %20 mi değişir? f₀ = 4 Hz için A ve B'nin ölçeceği değerleri tahmin et.",
        do: "<strong>M = 0.2</strong> düğmesine bas. İlk tepe A'ya yaklaşık 1.8 saniyede varır; tablo dolana kadar bekle. Sonra <strong>Ortam</strong> menüsünden <strong>Tatlı su, 20 °C · 1480 m/s</strong> seçeneğini seç; Mach sayısı korunur ve deney yeniden başlar.",
        observe:
          "λ önde 68.6 m (0.800 λ₀), λ arkada 102.9 m (1.200 λ₀); f, A 5.000 Hz (1.250 f₀), f, B 3.333 Hz (0.833 f₀); bütün Fark değerleri 0.00 %. Frekans önde %25 artar, ama arkada yalnızca %16.7 düşer. Suda λ₀ 370.0 m olur, dalga boyları 296.0 m ve 444.0 m'ye büyür; A ve B yine 5.000 Hz ve 3.333 Hz ölçer.",
        explain:
          "Kaynak iki tepe arasında vₛ/f₀ yol alır; dalga boyu o kadar kısalır ya da uzar. Frekans ise c/λ olduğu için 1/(1 ∓ M) gibi değişir: 1/0.8 = 1.25, 1/1.2 = 0.833. Bu ters bağıntı simetrik değildir ve M → 1'de sonsuza gider. Sonuç yalnızca M = vₛ/c'ye bağlıdır: ortam ölçeği değiştirir, oranları değil. Bir incelik: önde ve arkada iki tepe arasındaki süreler (1 ∓ M)/f₀'dır ve ortalamaları tam 1/f₀'dır; bu yüzden 5.000 ve 3.333 Hz'in harmonik ortalaması tam 4.000 Hz çıkar.",
      },
      {
        title: "Kim koşuyor: kaynak mı, gözlemci mi?",
        predict:
          "Kaynak durgun A'ya 0.5c ile yaklaşsa da, A durgun kaynağa 0.5c ile koşsa da aradaki yaklaşma hızı 171.5 m/s'dir. A iki durumda aynı frekansı mı ölçer? Hangisinde dalga boyu değişir?",
        do: "Önce <strong>Kaynak 0.5c</strong>, sonra <strong>Gözlemci 0.5c</strong> düğmesine bas; her seferinde f, A ve λ önde satırlarını ve tablonun altındaki notu oku. Sonra <strong>M = 0.2</strong>'ye basıp <strong>Gözlemci hızı vₒ</strong> kaydırıcısını 102.9 m/s (0.30c) yap: yaklaşma hızı yine 171.5 m/s olur.",
        observe:
          "Kaynak 0.5c: f, A 8.000 Hz (2.000 f₀), λ önde 42.9 m. Gözlemci 0.5c: A ve B 6.000 Hz (1.500 f₀) ölçer, dalga boyu her yönde 85.8 m'de, yani λ₀'da kalır. Karışık ayarda A 6.500 Hz (1.625 f₀) ölçer; not üç değeri yan yana yazar: yalnız kaynak 2.000 f₀, yalnız gözlemci 1.500 f₀, bu ayarda 1.625 f₀.",
        explain:
          "Ses havaya göre c hızıyla gider; hava ayrıcalıklı bir çerçevedir. Kaynağın hareketi havadaki tepeleri sıkıştırır: λ = (c − vₛ)/f₀. Gözlemcinin hareketi tepelere dokunmaz, yalnızca onlarla c + vₒ hızıyla karşılaşmasını sağlar. Karışık ayar iki etkinin çarpımıdır: (1 + 0.3)/(1 − 0.2) = 1.625.",
      },
      {
        title: "Ses duvarı ve Mach konisi",
        predict:
          "Kaynak tam ses hızında (M = 1) ve iki katında (M = 2) giderse öndeki A ne duyar? M = 2'de koninin yarı açısı kaç derece olur? Yoldan uzaktaki C, koni gelmeden önce bir şey duyar mı?",
        do: "<strong>M = 1</strong>'e, ardından <strong>M = 2</strong>'ye bas. Sonra <strong>Oynatma hızı</strong> menüsünden 0.25× (ağır çekim) seç, M = 2'ye yeniden bas ve pembe C'yi izle (C'yi yerinden oynatmadıysan).",
        observe:
          "M = 1: λ önde 0.0 m (tepeler üst üste), f, A 'sessiz', f, B 2.000 Hz (0.500 f₀), μ 90.0° (düz duvar). M = 2: 'önde dalga yok', λ arkada 257.3 m (3.000 λ₀), f, B 1.333 Hz (0.333 f₀), μ ölçülen ve kuram 30.0°. C satırı 'koni henüz gelmedi' der; koni C'ye t ≈ 1.3 s'de ulaşır ve not 'C şu anda koninin içinde: sesi duyuyor' olur.",
        explain:
          "M ≥ 1'de kaynak kendi tepelerine yetişir; c − vₛ ≤ 0 olduğundan önde dalga kalmaz. t sürede tepe ct, kaynak vₛt yol aldığı için bütün çemberlere teğet doğru sin μ = ct/(vₛt) = 1/M açısını yapar. Tepelerin üst üste bindiği bu yüzey şok cephesidir. Koni C'ye, kaynak C'nin yatay konumunu h√(M² − 1) kadar geçtiğinde varır; h, C'nin eksene uzaklığıdır.",
      },
      {
        title: "Geçen sirenin perdesi",
        predict:
          "Yoldan 20 m uzakta duruyorsun ve kaynak 0.5c ile geçiyor. Perde yaklaşırken yükselir mi, sabit mi kalır? Yanından geçerken birden mi düşer? Yoldan 100 m uzakta dursaydın ne değişirdi?",
        do: "<strong>Kaynak 0.5c</strong>'ye bas, <em>Geçen siren</em> grafiğini incele ve <strong>Geçiş sesi</strong> ile dinle. Sonra <strong>Geçiş uzaklığı d</strong>'yi 100 m yapıp eğriyi karşılaştır. En son d'yi 20 m'ye geri al (hazır deney düğmeleri d'yi değiştirmez), <strong>M = 2</strong>'ye bas ve geçiş sesini yeniden çal.",
        observe:
          "d = 20 m'de not 1.999 f₀ → 0.667 f₀ (880 Hz → 294 Hz) der: eğri uzun süre 2 f₀'a yakın durur, 0 s çizgisinde tam 1'den geçer ve inişin büyük kısmı yaklaşık 0.3 s'de biter. d = 100 m'de uçlar 1.983 f₀ ve 0.677 f₀ olur, aynı iniş yaklaşık 1.3 s'ye yayılır. M = 2'de grafiğin başı boştur; not, şokun en yakın geçişten 50 ms sonra geldiğini yazar (d = 100 m'de 252 ms). Ardından iki dal duyulur: geç dal 0.333 f₀'a iner, erken dal ters sırada çalarak 1.000 f₀'a yaklaşır.",
        explain:
          "Perdeyi uzaklık değil, hızın sana doğru bileşeni vₛcos θ belirler; uzaktayken θ ≈ 0 ve f ≈ f₀/(1 − M). En yakın noktada yayılan ses θ = 90° ile tam f₀ olarak, d/c = 58 ms sonra gelir. Geometrideki tek uzunluk d olduğundan geçişin süresi d/vₛ ile ölçeklenir: d'yi 5 katına çıkarmak eğriyi zamanda tam 5 kat yayar. Ses üstünde önce yayılan sesler sonra varır; erken dal bu yüzden ters sırada duyulur.",
      },
    ],
  },
  wow: [
    {
      title: "Mach 2'de müzik tersten çalar",
      body:
        "Lord Rayleigh, ses biliminin klasiği <em>The Theory of Sound</em>'un 1896 baskısında tuhaf bir sonuç kaydetti: durgun bir kaynaktan ses hızının iki katıyla uzaklaşan bir dinleyici, daha önce çalınmış bir müziği doğru tempo ve perdede ama tersten duyardı; çünkü önce yayılan tepelere sonradan yetişir. Kaynak sesin iki katı hızla yaklaşırken de aynısı olur. Sayfada <strong>M = 2</strong>'ye basıp <strong>Geçiş sesi</strong>'ni çal: şoktan sonra gelen 'erken dal' ters sırada çalar ve f₀/(M − 1) = 1.000 f₀ değerine, yani tam asıl perdeye yaklaşır.",
    },
    {
      title: "Sputnik'in frekansından yörünge",
      body:
        "Sputnik 1, 4 Ekim 1957'de yörüngeye çıktı. Birkaç gün içinde Johns Hopkins Uygulamalı Fizik Laboratuvarı'ndan William Guier ve George Weiffenbach uydunun radyo sinyalini kaydetmeye başladı ve frekansın tek bir geçiş boyunca nasıl kaydığından uydunun yörüngesini çıkarabildiklerini gösterdi. Mart 1958'de laboratuvarın araştırma merkezini yöneten Frank McClure soruyu tersine çevirdi: uydunun yeri biliniyorsa aynı eğri alıcının yerini verir. Böylece doğan Transit 1964'te ABD Donanması'nın hizmetine girdi ve fiilen kullanılan ilk uydu seyrüsefer sistemi oldu. Eğri, sayfadaki <em>Geçen siren</em> grafiğinin akrabasıdır: frekansın f₀'dan geçtiği an en yakın noktayı, inişin dikliği geçiş uzaklığını söyler.",
    },
    {
      title: "Bir yıldızın dört günlük yalpası",
      body:
        "Jüpiter, Güneş'i ortak kütle merkezi çevresinde saniyede yaklaşık 12 metreyle dolandırır; Dünya'nın payı yalnızca 0.09 m/s'dir. 12 m/s ışık hızının 4×10⁻⁸'i kadardır: 500 nm'lik bir tayf çizgisi 0.00002 nm, bir hidrojen atomunun çapının beş binde biri kadar kayar. Michel Mayor'un ekibinin 1994 baharında bitirdiği tayfçeker 10–15 m/s'yi yakalayabiliyordu. Mayor ve Didier Queloz, 50 ışık yılı ötedeki 51 Pegasi'nin dört günde bir salındığını gördü ve 6 Ekim 1995'te Güneş benzeri bir yıldızın çevresindeki ilk gezegeni duyurdu: yıldızına sekiz milyon kilometreden, Merkür'ün Güneş'e uzaklığının yedide birinden yakın dolanan bir gaz devi. 2019 Nobel Fizik Ödülü'nün yarısı onlara verildi.",
    },
  ],
  worked: {
    title: "Kan akışını sesle ölçmek",
    prompt:
      "Bir Doppler ultrason probu f₀ = 5.00 MHz'lik ses gönderiyor. Atardamardaki kan 0.50 m/s hızla akıyor; ses demeti akışla θ = 60° açı yapıyor ve kan proba doğru geliyor. Yumuşak dokuda ses hızı c = 1540 m/s. Yankının frekansı ne kadar kayar? Cihaza açı 5° yanlış girilirse hız ne kadar yanlış hesaplanır?",
    steps: [
      "Kaymayı yalnızca görüş doğrultusundaki bileşen, yani radyal hız üretir: v<sub>r</sub> = v·cos θ = (0.50 m/s)(0.500) = 0.25 m/s. Demete dik bileşen klasik kayma yaratmaz; sayfadaki C satırında da θ ≈ 90° iken f ≈ f₀ okunur.",
      "Yansıma iki adımdır. Önce kan hücresi, durgun kaynağa yaklaşan bir <strong>gözlemcidir</strong>: f′ = f₀(c + v<sub>r</sub>)/c. Sonra aynı hücre yankıyı yayan ve proba yaklaşan bir <strong>kaynaktır</strong>: f″ = f′·c/(c − v<sub>r</sub>). Birleşince f″ = f₀(c + v<sub>r</sub>)/(c − v<sub>r</sub>).",
      "v<sub>r</sub>/c ≈ 1.6×10⁻⁴ çok küçük olduğundan birinci mertebe yeter: f″ ≈ f₀(1 + 2v<sub>r</sub>/c), yani Δf ≈ 2f₀v<sub>r</sub>/c = 2 × (5.00×10⁶ Hz) × (0.25 m/s) / (1540 m/s) ≈ 1623 Hz. Tam formül 1623.6 Hz verir; fark 0.3 Hz, on binde ikiden az.",
      "Bağıl kayma yalnızca Δf/f₀ ≈ 3.2×10⁻⁴, ama mutlak değeri 1.6 kHz, yani tam duyulabilir aralıkta. Cihazlar bu fark frekansını hoparlöre verir: muayenede duyulan 'vuş vuş' sesi, her kalp atımında hızlanıp yavaşlayan kanın Doppler kaymasıdır.",
      "Ters problem: v = cΔf/(2f₀ cos θ). Açı cihaza 55° girilirse v = (0.25 m/s)/cos 55° ≈ 0.44 m/s (%13 düşük), 65° girilirse ≈ 0.59 m/s (%18 yüksek) çıkar. Aynı 5°'lik hata, gerçek açı 30° olsaydı yalnızca %4–6 hata verirdi: cos θ, 90°'ye yaklaştıkça hızla küçülür.",
    ],
    result:
      "Hesaplanan yankı 5,0016 MHz dolayındadır. 5,00 MHz’lik kaynaktan farkı, yaklaşık 1,62 kHz’dir. Ölçüm, hızın ses demeti doğrultusundaki bileşenini verir. Demet akışa dik olursa akış sürerken bile bu modelde frekans kayması sıfıra iner.",
  },
  misconceptions: [
    {
      myth: "Araba yaklaştıkça sesi gürleşir, bu yüzden perdesi de yükselir.",
      truth:
        "Gürlük (genlik) ile perde (frekans) dalganın ayrı özellikleridir. Gürlük uzaklıkla değişir; perdeyi ise kaynağın sana doğru hız bileşeni belirler. Uzaktan sabit hızla gelen bir araç gittikçe gürleşir, ama perdesi neredeyse sabit ve yüksek kalır. Sayfanın <em>Geçen siren</em> grafiğinde eğri, geçişten önce f₀/(1 − M) kesikli çizgisine neredeyse yapışık, düze yakın bir çizgidir.",
    },
    {
      myth: "Araç yaklaşırken perde sürekli yükselir, yanından geçince birden düşer.",
      truth:
        "Yol kenarındaki biri için perde baştan sona hep azalır: önce çok yavaş, en yakın noktanın çevresinde hızla, sonra yine yavaş. En yakın noktada yayılan ses tam f₀ ile duyulur. İnişin ne kadar ani olduğunu yola uzaklık belirler: <strong>Geçiş uzaklığı d</strong>'yi 5 m yaptığında grafik neredeyse bir basamağa döner, 100 m'de yayvan bir S olur.",
    },
    {
      myth: "Ses patlaması, uçak ses duvarını aştığı anda bir kez olur.",
      truth:
        "Uçak ses üstünde kaldıkça Mach konisini arkasında sürükler; koni yerde ilerleyen bir şerit gibi yol boyunca herkesin üzerinden geçer ve her gözlemci patlamayı koni kendisine ulaştığında duyar, çoğu zaman uçak çoktan geçmişken. Gerçek uçaklarda burun ve kuyruk iki ayrı şok üretir; bu yüzden art arda iki patlama duyulabilir. Sayfada M = 2'de C, koni gelene kadar 'sessiz' kalır.",
    },
    {
      myth: "Hızlı giden bir kaynağın sesi de daha hızlı yayılır, tıpkı koşarken fırlatılan bir top gibi.",
      truth:
        "Ses bir cisim değil, ortamdaki bir bozulmadır; hızı yalnızca ortamın özelliklerine (havada sıcaklığa) bağlıdır. Sayfadaki her tepe çemberi, kaynak ne kadar hızlı giderse gitsin aynı c hızıyla büyür; değişen tek şey çemberlerin merkezlerinin yeridir. Kaynağın hızı dalga boyunu değiştirir, sesin hızını değil.",
    },
  ],
  glossary: [
    { term: "Doppler kayması", definition: "Kaynağın ya da gözlemcinin hareketi yüzünden gözlenen frekansın yayılan frekanstan farkı; seste ortama göre hızlar, ışıkta yalnızca bağıl hız belirler." },
    { term: "Dalga tepesi", definition: "Dalganın aynı evredeki noktalarının oluşturduğu yüzey; sayfada, yayıldığı noktada merkezli ve c hızıyla büyüyen bir çember." },
    { term: "Radyal hız", definition: "Hızın kaynakla gözlemciyi birleştiren doğru boyunca bileşeni; klasik Doppler kaymasını yalnızca bu bileşen üretir." },
    { term: "Ayrıcalıklı çerçeve (ortam)", definition: "Sesin her yönde aynı c hızıyla yayıldığı çerçeve, yani havanın durgun olduğu çerçeve; ses için kaynak ve gözlemci hareketini birbirinden ayırır." },
    { term: "Mach sayısı (M)", definition: "Bir cismin hızının bulunduğu ortamdaki ses hızına oranı, M = v/c; birimsizdir." },
    { term: "Mach konisi", definition: "Ses üstü bir kaynağın bütün tepelerini içine alan, tepe noktası kaynakta olan koni; yarı açısı sin μ = 1/M ile verilir." },
    { term: "Şok dalgası", definition: "Basıncın, yoğunluğun ve sıcaklığın çok ince bir bölgede birden sıçradığı dalga cephesi; yerden geçerken ses patlaması olarak duyulur." },
    { term: "Kırmızıya kayma (z)", definition: "Işığın dalga boyunun uzaması, z = (λ − λ₀)/λ₀; uzaklaşan kaynaklarda ve genişleyen evrende görülür." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede Doppler bir formüldür; üniversitede bir zaman dönüşümüdür. Kaynağın tₑ anında yaydığı tepe gözlemciye τ = tₑ + R(tₑ)/c anında varır ve duyulan frekans, yayım ve varış saatlerinin akış oranıdır: f = f₀·dtₑ/dτ = f₀/(1 − M cos θ). Sayfadaki C satırı tam bunu hesaplar. Gözlemci de hareket ediyorsa aynı türev f = f₀(c − <strong>n</strong>·<strong>v</strong><sub>o</sub>)/(c − <strong>n</strong>·<strong>v</strong><sub>s</sub>) verir; <strong>n</strong>, yayım noktasından varış noktasına giden birim vektördür ve tek doğru üzerinde bu ifade tam olarak f₀(c + vₒ)/(c − vₛ) olur. <strong>Fizik I</strong> ve <strong>Dalgalar ve Titreşimler</strong> derslerinde aynı sonuç, dalganın evresinin (ωt − kx) gözlemcinin yolu boyunca değişim hızı olarak da türetilir. <strong>Akustik</strong> ve sıkıştırılabilir akış derslerinde rüzgâr (hareket eden ortam), sıcaklıkla değişen ses hızının sesi bükmesi ve gerçek uçakların burnundan ve kuyruğundan çıkan iki şoklu 'N dalgası' eklenir. Orada Mach sayısı denklemin türünü belirler: doğrusallaştırılmış akış denklemi (1 − M²)φ<sub>xx</sub> + φ<sub>yy</sub> = 0, M < 1'de eliptik, M > 1'de hiperboliktir. Ses altında bozulma her yöne yayılır, ses üstünde Mach konisinin içine hapsolur.",
      "Işıkta ortam yoktur: <strong>Modern Fizik</strong> dersinde Doppler etkisi Lorentz dönüşümünden çıkar ve zaman genişlemesinden gelen ikinci mertebeden bir kayma içerir. 1938'deki Ives–Stilwell deneyi, ileri ve geri yönde yayılan tayf çizgilerinin ortalamasındaki bu küçük kaymayı ölçerek zaman genişlemesini ilk kez doğrudan ve nicel olarak doğruladı. <strong>Astrofizik</strong>te radyal hız çift yıldızları tartar, gökadaların dönüşünü ve ötegezegenleri ortaya çıkarır. Kozmolojik kırmızıya kayma ise ayrı ele alınır: ışık yoldayken evrenin genişlemesi dalga boyunu da uzatır ve 1 + z, o andan bu yana evrenin ölçeğinin kaç kat büyüdüğünü verir. Mühendislikte aynı ilke hava radarında yağmurun ve fırtına içindeki rüzgârın hızını, Doppler ultrasonda kan akışını ölçer. Atomlara karşıdan gelen lazer ışığının Doppler kaymasından yararlanan soğutma, atomları kelvinin binde birinin altına indirir; atomları lazerle soğutma ve tuzaklama yöntemleri 1997 Nobel Fizik Ödülü'nü getirdi.",
    ],
    topics: [
      "Fizik I: Dalgalar ve ses",
      "Dalgalar ve Titreşimler",
      "Akustik",
      "Sıkıştırılabilir akış ve şok dalgaları",
      "Modern Fizik: göreli Doppler",
      "Astrofizik: radyal hız ve ötegezegenler",
      "Kozmolojik kırmızıya kayma",
      "Doppler radarı ve ultrason",
    ],
  },
  quiz: [
    {
      question:
        "Sen ve bir siren yere göre duruyorsunuz; sirenden sana doğru 10 m/s'lik düzgün bir rüzgâr esiyor. Duyduğun frekans ne olur?",
      options: [
        "Yükselir, çünkü ses rüzgârla birlikte sana daha hızlı ulaşır",
        "Düşer, çünkü rüzgâr dalga boyunu uzatır",
        "Değişmez: dalga boyu uzar ama tepeler sana aynı oranda daha hızlı gelir",
        "Biraz yükselir; fark (w/c)² mertebesinde kalır",
      ],
      answer: 2,
      explanation:
        "Havanın çerçevesinden bak: hava durgun, sen ve siren ise rüzgârın tersine aynı hızla, w = 10 m/s ile kayıyorsunuz. Siren senden uzaklaşır, sen ona yaklaşırsın: f = f₀(c + w)/(c + w) = f₀. Yerden bakınca da sonuç aynı: dalga boyu (c + w)/f₀'a uzar, ama tepeler sana c + w hızıyla gelir. İkiniz de yere göre duruyorsanız aradaki havada tepe birikemez; saniyede kaç tepe yayılıyorsa o kadarı gelir.",
    },
    {
      question:
        "Mach 2 ile uçan bir jetin Mach konisinin yarı açısı 30°'dir. Jet Mach 4'e hızlanırsa yarı açı yaklaşık kaç derece olur?",
      options: ["7.5°", "15°", "60°", "14.5°"],
      answer: 3,
      explanation:
        "sin μ = 1/M. M iki katına çıkınca açı değil, sinüsü yarıya iner: sin μ = 0.25, μ = arcsin 0.25 ≈ 14.5°. 15° cevabı açıyı hızla ters orantılı sanmaktan gelir; bu yalnızca küçük açılarda (sin μ ≈ μ) yaklaşık doğrudur. Koni hızlandıkça daralır, ama doğrusal olarak değil.",
    },
    {
      question:
        "Işıkta kaynak ile gözlemci birbirine β = v/c = 0.5 ile yaklaşıyor. Gözlenen frekans oranı f/f₀ kaçtır?",
      options: ["1.732", "1.500 (gözlemci hareketi gibi)", "2.000 (kaynak hareketi gibi)", "Kimin hareket ettiğine bağlıdır"],
      answer: 0,
      explanation:
        "Işığın ortamı yoktur, yalnızca bağıl hız önemlidir: f/f₀ = √((1 + β)/(1 − β)) = √3 ≈ 1.732. Bu, sesteki iki klasik sonucun (1.5 ve 2) geometrik ortalamasıdır; zaman genişlemesi kaynak formülünü aşağı, gözlemci formülünü yukarı çekerek ikisini aynı değerde buluşturur.",
    },
  ],
  next: [
    {
      href: "gorelilik-uzayzaman.html",
      title: "Görelilik ve Uzay-Zaman",
      why: "Ortamı olmayan dalga: Işık saati senaryosundaki 'Doppler k' satırı, uzaklaşan saatin tıklarını sayarak √((1 + β)/(1 − β))'yı ölçer: β = 0.600 iken 2.000.",
    },
    {
      href: "kara-cisim-isimasi.html",
      title: "Kara Cisim Işıması",
      why: "Doppler yıldız renklerini harekete bağlamıştı; asıl neden sıcaklıktır. Sıcaklık T kaydırıcısıyla tepe dalga boyunun Wien yasasına göre nasıl kaydığını gör.",
    },
    {
      href: "dalga-superpozisyonu.html",
      title: "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri",
      why: "Çözümlü örnekteki 1.6 kHz'lik 'vuş vuş' sesi bir vurudur: cihaz giden 5 MHz'i dönen yankıyla karıştırıp farkı duyurur. Vurunun neden |f₁ − f₂| olduğunu süperpozisyonla öğren.",
    },
    {
      href: "kepler-yasalari.html",
      title: "Kepler Yasaları — Gezegen Yörüngeleri",
      why: "Radyal hız yalnızca yıldızın yalpasını ölçer; periyottan yörünge yarıçapını Kepler'in üçüncü yasası verir, yalpa hızı da gezegenin en az kütlesini. T²/a³ oranının Güneş çevresinde sabit kaldığını gör.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 1, 17.7 The Doppler Effect",
      url: "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
      note: "Hareketli kaynak ve gözlemci için türetmeler, işaret tablosu ve tren düdüğü örneği (İngilizce, açık ders kitabı). Tren deneyini Doppler'e yazar; deney Buys Ballot'undur.",
    },
    {
      title: "OpenStax · University Physics Vol. 1, 17.8 Shock Waves",
      url: "https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves",
      note: "Mach sayısı, sin θ = 1/M türetmesi, burun ve kuyruktan çıkan iki ses patlaması ve ışığın 'Mach konisi' Çerenkov ışıması (İngilizce).",
    },
    {
      title: "Feynman Lectures, Cilt I, Bölüm 34 · Relativistic Effects in Radiation",
      url: "https://www.feynmanlectures.caltech.edu/I_34.html",
      note: "34–6. kısım: göreli Doppler'in kaynak ve gözlemci formüllerinin zaman genişlemesiyle nasıl aynı sonuca vardığı.",
    },
    {
      title: "NobelPrize.org · 2019 Nobel Fizik Ödülü, popüler bilgi",
      url: "https://www.nobelprize.org/prizes/physics/2019/popular-information/",
      note: "Radyal hız yöntemi, Güneş'in Jüpiter yüzünden 12 m/s, Dünya yüzünden 0.09 m/s yalpası ve 51 Pegasi b'nin keşfi.",
    },
  ],
  revision: "Aralık 2026",
};
