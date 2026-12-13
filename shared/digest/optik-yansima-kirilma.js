window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["optik-yansima-kirilma"] = {
  "predict": "Işın alt ortama geçtiğinde normalle yaptığı açı geliş açısına göre nasıl değişir?",
  "transfer": {
    "prompt": "Havadan cama tam dik gelen tek renkli bir ışık demetinin yönü değişmiyor. Yine de camın içine giren dalganın boyu kısalabilir mi?",
    "answer": "Dik gelişte kırılan ışın yüzeye dik kalır. Camın kırılma indisi havanınkinden büyükse ışığın yayılma hızı azalır. Frekans aynı kaldığı için bir dönem içinde katettiği yol, yani dalga boyu kısalır."
  },
  slug: "optik-yansima-kirilma",
  title: "Sınırdaki Işık: Snell'den Optik Fibere",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Işık camın yüzeyinde yön değiştirir, bir kısmı geri döner, belli bir açıdan sonra hiç dışarı çıkamaz. İbn Sehl'in 984'teki oranından kıtaları bağlayan cam ipliklere, kırılma ve yansımanın fiziği.",
  hook:
    "Bir havuzun dibinden yukarı bak: bütün gökyüzü başının üstündeki parlak bir daireye, tepe açısı 97 derece olan bir koninin içine sıkışır; dairenin dışında su yüzeyi, havuzun dibini yansıtan kusursuz bir aynadır. Oysa aynı yüzey, dışarıdan dik bakana ışığın yalnızca yüzde 2'sini geri yollar. Tek bir sınır nasıl hem pencere hem ayna olabiliyor?",
  bigIdea:
    "Sınırı geçen ışığın frekansı değişmez, hızı c/n'ye iner: sınır boyunca dalga tepelerinin kesintisiz kalması (ya da Fermat'ın en kısa zaman ilkesi) doğrultuyu <em>n₁ sin θ₁ = n₂ sin θ₂</em> ile, Maxwell'in sınır koşulları yansıyan payı Fresnel denklemleriyle belirler; yoğun ortamdan çıkarken sin θ₂ 1'i aşmak zorunda kalınca ışığın tamamı geri döner.",
  story: [
    "984 dolaylarında, Bağdat'taki Büveyhî sarayıyla bağlantılı matematikçi <strong>İbn Sehl</strong> (Ibn Sahl), güneş ışığını tek noktada toplayıp ateş yakacak aynalar ve mercekler üzerine bir inceleme yazdı. Bilim tarihçisi Roshdi Rashed'in Şam ve Tahran'daki iki el yazmasından yeniden kurup 1990'da tanıttığı bu metinde, Rashed'in okumasıyla kırılmayı iki dik üçgenin hipotenüsleri arasındaki sabit bir oranla, yani bugünkü sinüs yasasına denk bir kuralla anlatan bir çizim vardır; İbn Sehl bu oranı, ışığı kusursuz odaklayan mercek biçimlerini bulmak için kullanır. Ondan çok önce İskenderiyeli Ptolemaios bir kırılma tablosu derlemişti, ama bulduğu ilişki büyük açılarda yanlıştı. Yasa Avrupa'da yeniden keşfedildi: Thomas Harriot 1602'de, Hollandalı Willebrord Snellius 1621'de buldu, ikisi de yayımlamadı. Yasayı dünyaya René Descartes 1637'de <em>La Dioptrique</em> ile duyurdu; Fransızcada bugün de 'Snell–Descartes yasası' denir. 1662'de Isaac Vossius, Descartes'ın Snell'in notlarını görüp kendi kanıtını uydurduğunu ileri sürdü; tarihçiler bugün bu suçlamayı haksız buluyor.",
    "Descartes'ın türetmesinin tuhaf bir yanı vardı: ışığın hızını sonsuz sayarken yoğun ortamda daha hızlı gittiğini varsayıyordu. Pierre de Fermat buna itiraz etti ve 1 Ocak 1662 tarihli bir mektupta aynı yasayı tek bir ilkeden çıkardı: ışık iki nokta arasında en kısa sürede gidilen yolu izler. Fermat'ın hesabı tersini gerektiriyordu: camda ve suda ışık yavaşlamalıydı. Christiaan Huygens 1678'de dalga cepheleriyle aynı sonuca vardı; Newton'un parçacık kuramı ise Descartes'ın safındaydı, çünkü yoğun ortamın ışık parçacıklarını çekip hızlandırdığını söylüyordu. İki görüş de aynı sinüs yasasını öngördüğü için açıları ölçmek tartışmayı bitiremezdi; hızları doğrudan karşılaştırmak gerekiyordu. 1850'de Léon Foucault dönen bir aynayla ışığın suda havadakinden yavaş gittiğini gösterdi; deney, parçacık kuramının tabutuna çakılan son çivi sayıldı. Bugün bu yavaşlama tek bir sayıyla anlatılır, <strong>kırılma indisiyle</strong>: BK7 camında n = 1.5168, yani ışık camda saniyede yaklaşık 197 600 km yol alır.",
    "Işığın sınırda nasıl bölüştürüldüğü ayrı bir hikâyedir. 1808'de Étienne-Louis Malus, camdan yansıyan ışığın kutuplandığını fark etti; anlatıldığına göre Paris'teki Lüksemburg Sarayı'nın pencerelerinden yansıyan güneş ışığına çift kırıcı bir kristalden bakarken, kristali döndürdükçe iki görüntünün sırayla söndüğünü gördü. Olaya <em>kutuplanma</em> adını o verdi. Malus kutuplama açısını kırılma indisine bağlamaya çalıştı; su için doğru ilişkiyi buldu ama camlarda başaramadı, çünkü dönemin camlarının indisi yüzeyden içe doğru değişiyordu. 1815'te İskoç fizikçi David Brewster daha kaliteli camlarla yasayı buldu: yansıyan ışığın tamamen kutuplandığı açının tanjantı kırılma indisine eşittir. 1821'de Augustin-Jean Fresnel, ışığı enine titreşen bir dalga sayarak yansıyan payın formüllerini buldu; ayrıntılı türetmeyi Ocak 1823'te Fransız Bilimler Akademisi'nde okudu. Aynı formülleri elektromanyetik kuramdan, alanların sınır koşullarından ilk kez 1875'te Hendrik Lorentz türetti; titreşen esnek bir esire artık gerek kalmamıştı.",
    "Tam iç yansıma ışığı bir boru gibi taşıyabilir. 1840'ların başında Daniel Colladon ve Jacques Babinet, ışığın kavis çizen bir su akıntısının içinde hapsolup onunla birlikte büküldüğünü gösterdi; Colladon bunu 1842'de yayımladı, John Tyndall da gösteriyi 12 yıl sonra Londra'daki halka açık derslerine taşıdı. Işıkla haberleşme içinse cam inanılmaz saf olmalıydı: 1960'ların fiberleri ışık sinyalini yalnızca 20 metre taşıyabiliyordu. Harlow'daki Standard Telecommunication Laboratories'de çalışan Charles Kao ve George Hockham, 1966'da yayımladıkları makalede kaybın camın doğasından değil ayıklanabilir safsızlıklardan geldiğini savundu ve doğru malzemenin yüksek saflıkta silika cam olduğunu gösterdi; Kao'nun hesabına göre en saf camda sinyal 100 kilometre gidebilirdi. Dört yıl sonra, 1970'te Corning'de Robert Maurer, Donald Keck, Peter Schultz ve Frank Zimar, titanyum katkılı silikadan kilometrede 17 dB kayıplı bir fiber üreterek 20 dB'lik eşiği aştı. Kao, 2009 Nobel Fizik Ödülü'nün yarısını aldı.",
  ],
  core: [
    {
      heading: "Kırılma indisi: ışığın camdaki temposu",
      body:
        "Işık boşlukta saniyede 299 792 km gider; camda, suda, elmasta daha yavaştır. İki hızın oranına <strong>kırılma indisi</strong> denir: n = c/v. BK7 camında n = 1.5168 ve ışık saniyede yaklaşık 197 600 km gider; elmasta (2.417) 124 000 km. Yavaşlamanın kaynağı mikroskobiktir: gelen dalga camdaki elektronları titretir, titreşen elektronlar aynı frekansta ama biraz gecikmeli yeni dalgalar yayar ve toplam dalganın tepeleri daha yavaş ilerler. Frekansı kaynak belirler ve sınırda değişmez; değişen dalga boyudur: 589 nm'lik sodyum sarısı camda yaklaşık 388 nm'ye kısalır. Sayfadaki dalga cepheleri tam bunu gösterir: cepheler yoğun ortamda sıklaşır ama sınırda kopmaz. n'nin dalga boyuyla değişmesi, yani dispersiyon, beşinci kartın konusudur.",
      formula: "n = c/v  ·  λ<sub>ortam</sub> = λ₀/n  ·  f değişmez",
      formulaNote: "c = 299 792 458 m/s tanım gereği tamdır. Havanın indisi 0 °C ve 1 atm'de 1.000293'tür (sayfanın kullandığı değer); çoğu hesapta 1 alınır.",
    },
    {
      heading: "Snell yasası: kesintisiz cepheler, en kısa zaman",
      body:
        "Düz bir dalga cephesi sınıra eğik gelsin. Sınır boyunca tepelerin dizilişi iki tarafta aynı olmalıdır, yoksa dalga sınırda kopardı. Sınır üzerindeki tepe aralığı birinci ortamda λ₁/sin θ₁, ikincide λ₂/sin θ₂'dir; ikisini eşitleyip λ = λ₀/n koyunca Snell yasası çıkar. Aynı sonuca Fermat'ın yolu da götürür. A noktası sınırdan a, B noktası b kadar uzakta olsun ve sınır boyunca aralarında ℓ mesafe bulunsun; ışık A'dan sınırdaki x noktasına, oradan B'ye gitsin. Süre t(x) = [n₁√(a² + x²) + n₂√(b² + (ℓ − x)²)]/c olur. dt/dx = 0 koşulu n₁·x/√(a² + x²) = n₂·(ℓ − x)/√(b² + (ℓ − x)²) verir; iki kesir tam olarak sin θ₁ ve sin θ₂'dir. Kumsaldan denizdeki birine koşan cankurtaran da düz çizgiyi değil, kumda daha çok yol aldığı kırık çizgiyi seçer. İlkenin modern biçimi 'en kısa' değil <strong>durağan</strong> optik yoldur: komşu yollar birinci mertebede aynı süreyi verir, fazları uyuşur ve dalgalar o yol boyunca birbirini güçlendirir.",
      formula: "n₁ sin θ₁ = n₂ sin θ₂",
      formulaNote: "Açılar yüzey normalinden ölçülür. Eşdeğer biçim: sin θ₁/sin θ₂ = v₁/v₂ = λ₁/λ₂.",
    },
    {
      heading: "Tam iç yansıma ve sönümlenen dalga",
      body:
        "Yoğun ortamdan seyrek ortama çıkan ışın normalden uzaklaşır. Geliş açısı büyüdükçe kırılan ışın sınıra yatar; sin θ₂ = 1 olduğu açı <strong>kritik açıdır</strong>. Daha büyük açılarda Snell yasası sin θ₂ > 1 ister, kırılan ışın yoktur ve gelen gücün tamamı geri döner. İyi bir gümüş ayna ışığın yüzde 90 küsurunu yansıtıp gerisini soğurur; tam iç yansıma ise kayıpsız bir aynadır. BK7 → hava için θ<sub>c</sub> = 41.26°, su → hava için 48.63°, elmas → hava için 24.45°. Alan sınırda aniden sıfırlanamaz: öbür tarafta yüzeye paralel ilerleyen, derinlikle üstel olarak sönen bir <strong>sönümlenen dalga</strong> kalır. Zaman ortalamasında sınırdan enerji taşımaz; ama ikinci bir cam birkaç yüz nanometreye yaklaştırılırsa ışık aradaki boşluğu aşar (engellenmiş tam iç yansıma), tıpkı kuantum tünellemedeki gibi. TIRF denen floresan mikroskopi, hücrenin cama değen zarını bu ince ışık tabakasıyla aydınlatır. Yansıyan dalga tam güçle döner ama fazı kayar: Fresnel 1823'te formüllerinin kritik açının ötesinde büyüklüğü 1 olan karmaşık sayılar verdiğini görmüş ve bu fazı deneyle doğrulamıştı.",
      formula: "θ<sub>c</sub> = arcsin(n₂/n₁)  ·  d = λ₀ / (2π√(n₁² sin²θ₁ − n₂²))",
      formulaNote: "d, sönümlenen dalganın genliğinin 1/e'ye indiği derinlik; şiddet bunun yarısında 1/e'ye iner. Sayfada BK7 → hava, θ₁ = 50° ve λ₀ = 589 nm için d = 159 nm.",
    },
    {
      heading: "Fresnel denklemleri, kutuplanma ve Brewster açısı",
      body:
        "Snell yasası ışığın nereye gittiğini söyler, ne kadarının gittiğini söylemez. Bunun için ışığı elektromanyetik dalga olarak ele alıp sınırda elektrik ve manyetik alanların yüzeye paralel bileşenlerini sürekli tutmak gerekir; çıkan formüller <strong>Fresnel denklemleridir</strong>. İki kutuplanma ayrı davranır: elektrik alanı geliş düzlemine dik, yani yüzeye paralel salınan <em>s</em> ışığı ve geliş düzleminde salınan <em>p</em> ışığı. Dik gelişte ikisi aynıdır: R₀ = ((n₁ − n₂)/(n₁ + n₂))²; havadan BK7'ye 4.21 %, elmasa 17.19 %. Eğik gelişte p ışığının yansıması azalır ve <strong>Brewster açısında</strong> sıfıra iner. O açıda yansıyan ve kırılan ışınlar birbirine diktir: p ışığının camda titrettiği elektronlar tam yansıma doğrultusunda salınır ve bir dipol kendi salınım ekseni boyunca ışıma yapmaz. Yoldan ve sudan yansıyan parıltı bu yüzden büyük ölçüde s kutupludur, yani elektrik alanı yataydır; geçiş ekseni dikey olan kutuplayıcı güneş gözlükleri onu keser.",
      formula: "r<sub>s</sub> = (n₁cos θ₁ − n₂cos θ₂)/(n₁cos θ₁ + n₂cos θ₂)  ·  r<sub>p</sub> = (n₂cos θ₁ − n₁cos θ₂)/(n₂cos θ₁ + n₁cos θ₂)  ·  tan θ<sub>B</sub> = n₂/n₁",
      formulaNote: "R = r²; kutuplanmamış ışıkta R = (R<sub>s</sub> + R<sub>p</sub>)/2. Soğurmayan, manyetik olmayan ortamlar için geçerlidir. Hava → BK7: θ<sub>B</sub> = 56.60°.",
    },
    {
      heading: "Dispersiyon, Sellmeier ve en küçük sapma",
      body:
        "Camın indisi dalga boyuyla değişir: BK7'de mavi F çizgisi (486.1 nm) için 1.52238, kırmızı C çizgisi (656.3 nm) için 1.51432. Nedeni, camdaki elektronların morötesinde, atomlar arası bağların titreşimlerinin kızılötesinde rezonans yapmasıdır; görünür ışık morötesi rezonanslara yaklaştıkça indis artar. <strong>Sellmeier denklemi</strong> her rezonansı bir terimle yazar; BK7'nin katsayıları yaklaşık 77 ve 141 nm'de (morötesi) ve 10.2 µm'de (kızılötesi) birer etkin rezonans içerir. Dar bir aralıkta Cauchy'nin n ≈ A + B/λ² yaklaşımı da iş görür. Renk ayrımını tek sayıyla özetleyen <strong>Abbe sayısıdır</strong>: büyükse cam renkleri az ayırır (BK7 taç camı 64.17), küçükse çok (N-SF11 çakmaktaşı camı 25.68). Prizmadaki sapma, ışın prizmayı simetrik geçtiğinde en küçüktür ve ölçülen δ<sub>min</sub> indisi doğrudan verir. Simetrinin nedeni tersinirliktir: en küçük sapma simetrik olmayan bir yolda olsaydı, ters çevrilmiş yol aynı sapmayı başka bir giriş açısında verirdi ve eğrinin tek olan çukuru iki olurdu.",
      formula: "n²(λ) = 1 + Σ B<sub>i</sub>λ²/(λ² − C<sub>i</sub>)  ·  n = sin((A + δ<sub>min</sub>)/2) / sin(A/2)  ·  V<sub>d</sub> = (n<sub>d</sub> − 1)/(n<sub>F</sub> − n<sub>C</sub>)",
      formulaNote: "A prizmanın tepe açısı. δ<sub>min</sub>'de θ₂ = θ₃ = A/2: ikizkenar prizmada içerideki ışın tabana paraleldir.",
    },
  ],
  lab: {
    intro:
      "Laboratuvarın üç sekmesi var; adresin sonuna <code>#arayuz</code>, <code>#prizma</code> ya da <code>#fiber</code> ekleyerek doğrudan açabilirsin. <strong>Arayüz</strong> sekmesinde Üst ortam ve Alt ortam menüleri (hava, su, buz, akrilik, BK7, elmas; indis kaydırıcısını oynatınca menü 'Özel'e geçer), Geliş açısı θ₁ kaydırıcısı, Gelen ışığın kutuplanması menüsü, Fermat kutusu ve Ortamları değiştir, Dik geliş, Brewster açısına git, Kritik açıya git düğmeleri var; lazeri sahnede sürükleyebilirsin. Kutuplanma menüsünün yanındaki R seçtiğin kutuplanmanın yansımasıdır, R kartı ise her zaman kutuplanmamış ışığınkini gösterir. <strong>Prizma ve dispersiyon</strong> sekmesinde Cam menüsü, Tepe açısı A, İlk yüzde geliş açısı θ₁, Işık menüsü, İncelenen dalga boyu λ, F/d/C düğmeleri (486.1, 587.6, 656.3 nm) ve En küçük sapmaya getir düğmesi; <strong>Optik fiber</strong> sekmesinde çekirdek ve kılıf indisleri, Havadan giriş açısı θ₀, Çekirdek çapı menüsü ve Tipik cam fiber düğmesi bulunur. Her sekmedeki <strong>Ölçülen / Kuram / Fark</strong> tablosu, çizimden ya da ışın izlemeden okunan değeri kapalı formülle karşılaştırır. Sıfırla düğmesi ya da R tuşu o sekmeyi varsayılana döndürür.",
    experiments: [
      {
        title: "Snell yasasını Fermat'a sor",
        predict:
          "Varsayılan ayarda ışık havadan (n₁ = 1.000293) BK7 camına (n₂ = 1.5168) 45° ile giriyor. θ₂'yi Snell yasasıyla hesapla. Işık sınırı, çarptığı noktanın 1.6 cm ya da 3.2 cm yanından kesseydi optik yol ne kadar uzardı: fazlalık uzaklıkla mı, uzaklığın karesiyle mi büyür?",
        do: "Arayüz sekmesinde Sıfırla'ya bas. Kırılma açısı θ₂ kartını ve tablonun 'Kırılma açısı θ₂: Fermat çizimi ile Snell' satırını oku. Sonra 'Fermat: komşu yolları ve fazla optik yollarını göster' kutusunu işaretle; kesikli mor yolların altındaki milimetreleri oku.",
        observe:
          "θ₂ = 27.80°. Tabloda Fermat aramasının bulduğu açı 27.796°, Snell'inki 27.796°, Fark 0.00 %. Komşu yolların hepsi daha uzundur: 1.6 cm yanda +2.13 ve +2.21 mm, 3.2 cm yanda +8.45 ve +9.03 mm optik yol fazlası. Kesişme noktası iki kat uzaklaşınca fazlalık yaklaşık dört katına çıkar.",
        explain:
          "sin θ₂ = 1.000293 · sin 45°/1.5168 = 0.4663, θ₂ = 27.80° (havanın indisini 1 alırsan 27.79°). Sayfa ışını Snell formülüyle çizmez; n₁|SP| + n₂|PD|'yi en küçük yapan noktayı sayısal olarak arar. Aynı açıyı bulması, Fermat ilkesiyle Snell yasasının aynı şey olduğunu gösterir. Fazlalığın x² ile büyümesi durağanlığın imzasıdır: en iyi yolda birinci türev sıfırdır, geriye ikinci mertebe terim kalır. İki yan arasındaki küçük fark üçüncü mertebe terimden gelir.",
      },
      {
        title: "Camın içinden: Brewster'dan tam iç yansımaya",
        predict:
          "Ortamları değiştirince ışık camdan havaya çıkar. Brewster açısını arctan(1.000293/1.5168), kritik açıyı arcsin(1.000293/1.5168) ile hesapla: hangisi önce gelir? 50°'de ışığın ne kadarı yansır ve sınırın öbür yanındaki sönümlenen dalga kaç nanometrede 1/e'ye iner?",
        do: "Sıfırla'ya, sonra Ortamları değiştir'e bas. Gelen ışığın kutuplanması menüsünden 'p kutuplu' seçeneğini seç ve Brewster açısına git'e bas; yansıyan demete, menünün yanındaki R'ye ve θ₂'ye bak. Ardından Kritik açıya git'e bas, kartları ve durum metnini oku. Son olarak Geliş açısı θ₁ kaydırıcısını önce 41.2°'ye, sonra 50°'ye getir; R kartını ve durum metnini izle.",
        observe:
          "Brewster açısı 33.40°: menünün yanında R = 0.00 %, yansıyan demetin kalınlığı sıfıra iner (yalnızca görünsün diye çizilen ince çizgi kalır), θ₂ = 56.60°. Kritik açıya git 41.26°'ye götürür: R kartı 100.00 %, θ₂ kartı 'yok (tam iç yansıma)', durum metni 'Kritik açıdasın' der; tabloda T'nin sıfıra indiği açı da 41.260°. 41.2°'de R kartı 75.82 %, θ₂ = 87.20°. 50°'de R = 100.00 % ve durum metni sönümlenen dalganın genliğinin yaklaşık 159 nm'de 1/e'ye indiğini yazar.",
        explain:
          "Aynı oran n₂/n₁ = 0.6595 Brewster'da tanjanta, kritik açıda sinüse eşitlenir; tan x hep sin x'ten büyük olduğu için θ<sub>B</sub> hep θ<sub>c</sub>'den küçüktür. 33.40° + 56.60° = 90°: içerideki Brewster açısı, dışarıdaki Brewster açısında camın içindeki kırılma açısıdır; Brewster açısında duran bir cam levha p ışığını iki yüzünden de kayıpsız geçirir. Tam kritik açıda kırılan ışın sınırı sıyırır ve güç taşımaz, bu yüzden θ₂ kartı 'yok' yazar. Ötesinde d = λ₀/(2π√(n₁² sin²θ₁ − n₂²)) = 159 nm.",
      },
      {
        title: "Prizmada renk yarışı: en küçük sapma ve Abbe sayısı",
        predict:
          "60°'lik BK7 prizmasında (n<sub>d</sub> = 1.51680) en küçük sapmayı δ<sub>min</sub> = 2 arcsin(n sin 30°) − 60° ile hesapla. Mavi F ve kırmızı C ışınları arasındaki açı 1°'den büyük mü? N-SF11'in Abbe sayısı (25.68) BK7'ninkinin (64.17) 2.5'te biri; renk ayrımı da 2.5 kat mı artar?",
        do: "Prizma ve dispersiyon sekmesinde Sıfırla'ya, ardından En küçük sapmaya getir'e bas. Kartlarda θ₂ / θ₃'ü, tabloda δ<sub>min</sub>, 'n = sin((A + δ<sub>min</sub>)/2)/sin(A/2) ile Sellmeier', 'Renk ayrımı δ<sub>F</sub> − δ<sub>C</sub>' ve 'Abbe sayısı' satırlarını oku. Sonra Cam menüsünden N-SF11'i seçip En küçük sapmaya getir'e yeniden bas.",
        observe:
          "BK7'de θ₁ = 49.32°, θ₂ / θ₃ = 30.00° / 30.00°, δ<sub>min</sub> = 38.647° (formül de 38.647°) ve geri hesaplanan indis 1.51680. Renk ayrımı 0.710° (42.6′), Abbe sayısı 64.17. N-SF11'de θ₁ = 63.17°, δ<sub>min</sub> = 66.342°, renk ayrımı 4.001° (240.1′), Abbe sayısı 25.68: renkler BK7'dekinin 5.6 katı açılır.",
        explain:
          "En küçük sapmada ışın içeride tabana paraleldir (θ₂ = θ₃ = A/2) ve n = sin 49.323°/sin 30° = 1.5168. Renk ayrımı yaklaşık 2 sin(A/2)·(n<sub>F</sub> − n<sub>C</sub>)/cos θ₁'dir. N-SF11'de n<sub>F</sub> − n<sub>C</sub> 3.8 kat büyüktür, çünkü hem Abbe sayısı küçük hem n − 1 büyüktür; üstelik ışın prizmaya daha eğik girer (63.17°) ve 1/cos θ₁ çarpanı 1.44 kat büyür. 3.8 × 1.44 ≈ 5.5; tam ışın izleme 5.6 verir. Abbe sayısı camı tanıtır, ama yelpazenin genişliğini tek başına belirlemez.",
      },
      {
        title: "Fiberde ışık hapsi: kabul konisi ve gecikme",
        predict:
          "Varsayılan fiberde çekirdek 1.48, kılıf 1.46. NA = √(1.48² − 1.46²) ve kabul yarı açısı θ<sub>a</sub> = arcsin(NA/n₀) kaç olur? θ₀ = 10° ile giren ışın 50 µm'lik çekirdekte metrede kaç kez yansır, eksenel ışından kilometrede kaç nanosaniye geç kalır? Kabul açısını 0.1° aşınca ne değişir?",
        do: "Optik fiber sekmesinde Sıfırla'ya bas ve kartları oku. Havadan giriş açısı θ₀'ı sırayla 10°, 14.0° ve 14.1° yap; her seferinde Durum kartını, '1 m sonra kalan güç' kartını ve tablonun yansıma sayısı ile gecikme satırlarını not et. Grafikte turuncu güç eğrisinin θ<sub>a</sub> çizgisinde nasıl düştüğüne bak.",
        observe:
          "NA = 0.2425, θ<sub>a</sub> = 14.03°, çekirdek–kılıf kritik açısı 80.57°. 10°'de φ = 83.26°, 'kılavuzlanır'; sayım 2364 /m (kuram 2363.6 /m), gecikme 34.36 ns/km, kalan güç 96.26 %. 14.0°'de 3315 /m ve 67.35 ns/km. 14.1°'de Durum 'kılıfa sızar' olur: durum metnine göre her çarpmada yansıyan pay 66.82 %, 1 m sonra kalan güç ≈ 0.",
        explain:
          "Girişteki n₀ sin θ₀ = n₁ sin θ<sub>r</sub> ile duvardaki φ = 90° − θ<sub>r</sub> ≥ θ<sub>c</sub> şartı birleşince n₀ sin θ<sub>a</sub> = √(n₁² − n₂²) çıkar. Metredeki yansıma sayısı tan θ<sub>r</sub>/d'dir; sayfa çarpmaları tek tek saydığı için tamsayı bulur, Fark +0.02 %. Soğurma yok sayıldığından kılavuzlanan ışının tek kaybı giriş yüzündeki 3.74 %'lük Fresnel yansımasıdır. Eğik ışın 1/cos θ<sub>r</sub> kat uzun yol alır; koninin kenarındaki ışın 67.6 ns/km geç kalır. Sınırın hemen ötesinde her çarpmada gücün üçte biri kılıfa geçer; 3339 çarpmadan sonra kalan pay 10<sup>−500</sup>'ün de altındadır; bilgisayar bunu sıfırdan ayıramaz, sayfa ≈ 0 yazar.",
      },
    ],
  },
  wow: [
    {
      title: "Balığın gökyüzü: 97 derecelik pencere",
      body:
        "Su yüzeyinin üstündeki bütün yarım küre, suyun altındaki bir göze tepe açısı 97.3° olan bir koninin içinden görünür. Ufuktan yatay gelen ışık bile suya girerken normale doğru kırılır ve dikeyle en fazla 48.63° açı yapar; bu, su → hava kritik açısının ta kendisidir. Koninin dışında su yüzeyi, tam iç yansımayla havuzun dibini gösteren bir aynadır. Bu daireye <strong>Snell penceresi</strong> denir; ufka yakın ağaçlar ve binalar onun kenarında ezilmiş görünür. Sayfada üst ortamı Su, alt ortamı Hava seç: θ₁ = 45° iken durum metni 'tepe açısı 2θc = 97.3°' yazar.",
    },
    {
      title: "Elmasın 24 derecelik kapısı",
      body:
        "Elmasın kırılma indisi 2.417'dir; ışık içinde saniyede yalnızca 124 000 km gider. Elmastan havaya kritik açı 24.45°'dir (camda 41.26°): içerideki ışın dışarı ancak normalin çevresindeki bu dar koninin içinden çıkabilir. Kesimdeki yüzeyler, tepeden giren ışığı alt yüzlerde tam iç yansımayla geri çevirip yine tepeden çıkaracak biçimde dizilir; parıltı buradan gelir. Dik gelişte bile elmas yüzeyinin yansıttığı pay 17.19 %, camınki yalnızca 4.21 %. Taşın renk saçması ise dispersiyondandır. Sayfada üst ortamı Elmas, alt ortamı Hava seçip Kritik açıya git'e bas.",
    },
    {
      title: "Bir milyar kilometrelik cam iplik",
      body:
        "İsveç Kraliyet Bilimler Akademisi 2009 Nobel basın bülteninde, dünyayı saran cam fiberler uç uca eklense bir milyar kilometreyi aşan, Dünya'yı 25 000 kereden fazla saracak tek bir iplik çıkacağını yazdı; uzunluk saatte binlerce kilometre artıyordu. Fiberlerin kaybı 1965'te kilometrede yaklaşık 1000 dB'di: böyle bir camda 20 metre sonra ışığın yalnızca yüzde 1'i kalır. Bugün en iyi telekom fiberlerinde 1550 nm'de kayıp kilometrede yaklaşık 0.15 dB; ışığın yarısı ancak 20 km sonra kaybolur. Tam iç yansımanın kendisi kayıpsızdır: kalan kaybın çoğu, camın içinde donup kalmış yoğunluk dalgalanmalarından gelen Rayleigh saçılmasıdır.",
    },
  ],
  worked: {
    title: "Spektrometreyle camın indisini ve Abbe sayısını ölçmek",
    prompt:
      "Tepe açısı A = 60.0° olan bir BK7 prizması spektrometrede döndürülüyor ve her rengin en küçük sapması 1′ (yay dakikası) duyarlıkla okunuyor: helyumun sarı d çizgisi (587.6 nm) için 38°39′, hidrojenin mavi F çizgisi (486.1 nm) için 39°08′, kırmızı C çizgisi (656.3 nm) için 38°26′. (a) n<sub>d</sub> kaçtır, ışın prizmaya hangi açıyla girer? (b) 1′ duyarlıkla okumak n<sub>d</sub>'yi ne kadar belirsiz bırakır? (c) Abbe sayısı kaçtır ve bu duyarlık onu ne kadar sarsar?",
    steps: [
      "Formülü kur: en küçük sapmada ışın prizmayı simetrik geçer, θ₂ = θ₃ = A/2 = 30° ve θ₁ = θ₄. Sapma δ = θ₁ + θ₄ − A olduğundan θ₁ = (A + δ<sub>min</sub>)/2. Birinci yüzdeki Snell yasası sin θ₁ = n sin(A/2) olur; buradan n = sin((A + δ<sub>min</sub>)/2)/sin(A/2).",
      "(a) d çizgisi: (60° + 38°39′)/2 = 49°19.5′ = 49.325°. sin 49.325° = 0.75842 ve sin 30° = 0.5, dolayısıyla n<sub>d</sub> = 1.51684. Işın prizmaya 49.3° ile girer, aynı açıyla çıkar ve içeride tabana paralel ilerler.",
      "(b) Türev al: dn/dδ = cos((A + δ)/2)/(2 sin(A/2)) = cos 49.325° = 0.652 (radyan başına). 1′ = π/(180 · 60) rad = 2.91 × 10⁻⁴ rad, yani 1′'lik açı farkı n'de 0.652 × 2.91 × 10⁻⁴ = 1.9 × 10⁻⁴ fark yaratır. 1′ duyarlıkla okunan açının yuvarlama hatası en çok ±0.5′ olduğundan n<sub>d</sub> ±1 × 10⁻⁴ içinde bilinir; katalogdaki 1.51680 ile fark 4 × 10⁻⁵, aralığın içinde.",
      "(c) Aynı formülle n<sub>F</sub> = 2 sin 49°34′ = 1.52232 ve n<sub>C</sub> = 2 sin 49°13′ = 1.51437; fark 0.00795. V<sub>d</sub> = (1.51684 − 1)/0.00795 = 65.0; katalog 64.17 der, fark 1.3 %. İki okumanın ±0.5′'lik yuvarlamaları en kötü durumda ters yönde toplanır ve n<sub>F</sub> − n<sub>C</sub>'yi ±1.9 × 10⁻⁴, yani ±2.4 % kaydırır: V<sub>d</sub> 63.5 ile 66.6 arasında herhangi bir değer çıkabilir, katalog değeri de bu aralıktadır.",
      "Sayfada dene: Prizma ve dispersiyon sekmesinde Sıfırla'ya bas; tablonun 'Aynı yöntem, δ<sub>min</sub> 1′ duyarlıkla okunursa' satırı 38° 39′ → 1.51684 gösterir. F düğmesiyle (486.1 nm) 39° 08′ → 1.52232, C düğmesiyle (656.3 nm) 38° 26′ → 1.51437 okursun. Abbe sayısı satırı ise yuvarlamasız hesapla 64.17 verir.",
    ],
    result:
      "Camın d çizgisindeki kırılma indisi 1,5168 ± 0,0001, Abbe sayısı yaklaşık 65 ± 1,6 bulunur. İndisteki küçük belirsizlik aynı hassasiyetle bir Abbe sayısı vermez. İki yakın indisi çıkarınca paydadaki küçük farkın göreli belirsizliği büyür.",
  },
  misconceptions: [
    {
      myth: "Işık yavaşladığı için bükülür; yeni ortama giren her ışın yön değiştirir.",
      truth:
        "Yavaşlama tek başına bükülme yaratmaz: dik gelen ışık camda da yavaşlar ama doğrultusu değişmez (sayfada Dik geliş düğmesi). Bükülme eğik gelişte olur, çünkü dalga cephesinin bir ucu yeni ortama ötekinden önce girer; sınır boyunca tepelerin dizilişi korunurken dalga boyu kısalır ve cephe döner. Ne kadar döneceğini hızların oranı belirler: sin θ₁/sin θ₂ = v₁/v₂. Sınırın iki yanında ışık düz çizgide ve sabit hızla gider; sınırda onu itip çeken bir kuvvet yoktur.",
    },
    {
      myth: "Temiz cam saydamdır, ışığı yansıtmaz.",
      truth:
        "Her cam yüzeyi dik gelişte ışığın yaklaşık yüzde 4'ünü geri yollar (BK7 için 4.21 %); iki yüzlü bir pencere yaklaşık yüzde 8'ini. Gece aydınlık bir odadan karanlık pencereye bakınca kendini görmenin nedeni budur: dışarıdan gelen ışık azdır ve bu küçük yansıma baskın çıkar. Eğik bakışta pay büyür: 45°'de 5.25 %, 80°'de 39 % civarı, sıyırarak gelişte (89.9°) 99.00 %. Onlarca yüzeyi olan fotoğraf merceklerine bu yüzden yansıtmaz kaplama yapılır.",
    },
    {
      myth: "Tam iç yansıma için yüzeyin aynalı, yani gümüş kaplı olması gerekir.",
      truth:
        "Gerekmez: tam iç yansıma çıplak cam–hava sınırında kendiliğinden olur ve yansıyan pay tam 100 %'dür; iyi bir gümüş ayna bile ışığın yüzde 90 küsurunu yansıtır, gerisini soğurur. Dürbünlerdeki Porro prizmaları ve optik fiberler ışığı ayna kaplaması olmadan yansıtır. Önemli olan kaplama değil dışarıdaki ortamdır: BK7 yüzeyine su değerse n₂ büyür, kritik açı 41.26°'den 61.5°'ye çıkar ve bu iki açı arasında gelen ışık sızmaya başlar. Fiberde ışığı koruyan kılıfın indisi bu yüzden çekirdeğinkinden düşüktür.",
    },
    {
      myth: "Renkleri prizma üretir; beyaz ışık camın içinde boyanır.",
      truth:
        "Newton, kendi anlatımına göre 1666'nın başında edindiği bir prizmayla deneylere başladı; tayftan tek bir rengi ayırıp ikinci bir prizmadan geçirdiğinde renk değişmedi, ışık yalnızca yeniden kırıldı. Sonucu 1672'de yayımladı: beyaz ışık zaten renklerin karışımıdır; prizma her rengi kendi indisiyle farklı açıda büktüğü için onları yelpaze gibi açar. Sayfada beyaz ışıkta 31 dalga boyu ayrı ayrı izlenir; en küçük sapmada mavi F ışığı kırmızı C ışığından 0.710° fazla sapar.",
    },
  ],
  glossary: [
    { term: "Kırılma indisi (n)", definition: "Işığın boşluktaki hızının ortamdaki faz hızına oranı, n = c/v; BK7 camında 1.5168, suda 1.333." },
    { term: "Fermat ilkesi", definition: "Işığın iki nokta arasında, optik yol uzunluğunun (n × uzunluk toplamı) durağan, çoğu durumda en kısa olduğu yolu izlediğini söyleyen ilke." },
    { term: "Kritik açı (θc)", definition: "Yoğun ortamdan seyrek ortama geçerken kırılan ışının sınıra yattığı geliş açısı, sin θc = n₂/n₁; ötesinde tam iç yansıma olur." },
    { term: "Sönümlenen dalga", definition: "Tam iç yansımada sınırın öbür yanında yüzeye paralel ilerleyen, derinlikle üstel olarak sönen ve ortalamada sınırdan enerji taşımayan alan." },
    { term: "s ve p kutuplanma", definition: "Elektrik alanının geliş düzlemine dik (yüzeye paralel) salındığı ışık s, geliş düzleminde salındığı ışık p kutupludur; ikisi farklı oranda yansır." },
    { term: "Brewster açısı (θB)", definition: "p kutuplu ışığın hiç yansımadığı geliş açısı, tan θB = n₂/n₁; o açıda yansıyan ve kırılan ışınlar birbirine diktir." },
    { term: "Abbe sayısı (Vd)", definition: "Bir camın renkleri ne kadar ayırdığının ölçüsü, Vd = (nd − 1)/(nF − nC); büyük değer az dispersiyon demektir." },
    { term: "Sayısal açıklık (NA)", definition: "Bir fiberin ışık toplama yeteneği, NA = √(n₁² − n₂²) = n₀ sin θa; θa kabul konisinin yarı açısıdır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede kırılma bir açı formülüdür; üniversitede <strong>Fizik II</strong> ve <strong>Elektromanyetik Teori</strong> derslerinde bir sınır değer problemine dönüşür. Maxwell denklemlerinin düzlem dalga çözümleri alınır ve sınırda E ile H'nin teğet bileşenleri sürekli tutulur. Snell yasası dalga vektörünün yüzeye paralel bileşeninin korunmasından (k<sub>x</sub> iki ortamda aynı), Fresnel denklemleri genliklerin eşleşmesinden çıkar. Kritik açının ötesinde k<sub>z</sub> sanal olur ve sönümlenen dalga kendiliğinden belirir; soğuran ortamlarda n karmaşık sayıdır ve metallerin parlaklığı da aynı formüllerden gelir. <strong>Optik</strong> dersinde bunlar ince filmlere uzanır: kalınlığı film içindeki dalga boyunun dörtte biri, indisi yaklaşık √n<sub>cam</sub> olan tek bir katman, o dalga boyunda dik gelen ışığın yansımasını söndürür; yansıtmaz kaplamaların temel fikri budur. Prizmadaki dispersiyonu Lorentz salınıcı modeli açıklar; Sellmeier formülü o modelin soğurmasız sınırıdır.",
      "<strong>Fotonik</strong> ve optik haberleşme derslerinde fiber bir <strong>dalga kılavuzudur</strong>: ışın optiğinin yerini kipler (modlar) alır. Çekirdek inceldikçe izinli doğrultuların sayısı azalır; V = (2πa/λ)·NA parametresi (a çekirdek yarıçapı) 2.405'in altına inince yalnızca tek bir kip yayılır ve sayfadaki kipler arası gecikme ortadan kalkar. Uzun mesafe hatları bu yüzden çekirdeği 8–9 µm civarında olan tek kipli fiberlerdir. Çok kipli fiberlerde ise kırılma indisi merkezden kenara doğru yavaşça azaltılır (dereceli indis): eğik ışınlar daha hızlı bölgelerden geçerek geri kalmalarını telafi eder. Aynı sınır koşulları entegre fotonik devrelerde, lazer kavitelerinde ve ince film filtrelerde yeniden karşına çıkar.",
    ],
    topics: [
      "Fizik II: elektromanyetizma ve optik",
      "Elektromanyetik Teori: sınır koşulları",
      "Fresnel denklemleri ve kutuplanma",
      "İnce filmler ve yansıtmaz kaplamalar",
      "Lorentz salınıcı modeli ve dispersiyon",
      "Dalga kılavuzları ve fiber kipleri",
      "Fotonik ve optik haberleşme",
    ],
  },
  quiz: [
    {
      question: "Işık camdan havaya çıkarken Brewster açısı θ<sub>B</sub> ile kritik açı θ<sub>c</sub> arasındaki ilişki hangisidir?",
      options: [
        "Her zaman θ<sub>B</sub> < θ<sub>c</sub>",
        "Her zaman θ<sub>B</sub> > θ<sub>c</sub>",
        "İkisi her zaman eşittir",
        "Camın indisine göre bazen büyük, bazen küçüktür",
      ],
      answer: 0,
      explanation:
        "İki açıyı da aynı oran belirler: tan θ<sub>B</sub> = n₂/n₁ = sin θ<sub>c</sub>. 0° ile 90° arasında tan x her zaman sin x'ten büyüktür; aynı değere tanjant daha küçük bir açıda ulaşır. BK7 → hava için 33.40° ve 41.26°, su → hava için 36.88° ve 48.63°. Grafikte R<sub>p</sub> önce sıfıra iner, yaklaşık 8° sonra kritik açıda 100 %'e tırmanır.",
    },
    {
      question: "Çekirdeği n₁ = 1.48 olan bir fiberde kılıf indisini 1.46'dan 1.47'ye çıkarırsan ne olur?",
      options: [
        "Sayısal açıklık ve kipler arası gecikme azalır, kabul konisi daralır",
        "Sayısal açıklık artar, fiber daha çok ışık toplar",
        "Hiçbir şey değişmez; ışığı yalnızca çekirdek taşır",
        "Kritik açı küçülür, ışın daha kolay kılavuzlanır",
      ],
      answer: 0,
      explanation:
        "NA = √(1.48² − 1.47²) = 0.1718'e iner ve kabul yarı açısı 14.03°'den 9.89°'ye daralır. Kritik açı büyür (80.57° → 83.34°): ışın duvara daha yatık çarpmak zorundadır. Karşılığında en dik ışının gecikmesi n₁(n₁ − n₂)/(c·n₂) yarıya iner, 67.6'dan 33.6 ns/km'ye. Sayfada dene: θ₀ = 10° ile giren ışın artık kılıfa sızar.",
    },
    {
      question: "Sarı sodyum ışığı (λ₀ = 589 nm) havadan suya (n = 1.333) geçiyor. Hangisi değişmez?",
      options: ["Hızı", "Dalga boyu", "Frekansı", "Eğik gelişte yayılma doğrultusu"],
      answer: 2,
      explanation:
        "Frekansı kaynak belirler; sınırın iki yanındaki alanlar her an eşleşmek zorunda olduğu için saniyedeki salınım sayısı korunur. Hız c/n'ye, dalga boyu λ₀/n'ye iner: suda 442 nm olur. Yine de ışık suyun içinde maviye dönmez; gözdeki alıcılar fotonun enerjisine, yani frekansa tepki verir. Sayfadaki dalga cepheleri bu yüzden yoğun ortamda sıklaşır ama sınırda kopmaz.",
    },
  ],
  next: [
    { href: "mercek-isinlari.html", title: "Mercek Işın Diyagramı", why: "Snell yasasını iki eğri yüzeye uygula: ince merceğin odak uzaklığı, görüntünün yeri ve büyütme aynı kırılmadan çıkar." },
    { href: "elektromanyetik-dalgalar-ve-polarizasyon.html", title: "Elektromanyetik Dalgalar ve Polarizasyon: Malus, Brewster, Dalga Plakaları", why: "Snell yasası ışığın nereye gittiğini söyler, Fresnel denklemleri ne kadarının yansıdığını: Brewster açısında yansıyan ışık tamamen polarize olur." },
    { href: "klasik-girisim.html", title: "Young'un Çift Yarık Deneyi", why: "Yansıtmaz kaplamaların ve sabun köpüğü renklerinin arkasındaki ilke: yol farkı ve girişim." },
    { href: "maxwell-denklemleri-ve-alanlar.html", title: "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık", why: "Fresnel denklemlerinin kaynağı: ışık bir elektromanyetik dalgadır ve sınırda alanların teğet bileşenleri süreklidir." },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 3, 1.4 Total Internal Reflection",
      url: "https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection",
      note: "Kritik açı, optik fiberler ve elmasın parıltısı; su için 48.6°, elmas için 24.4° örnekleri (İngilizce, açık ders kitabı).",
    },
    {
      title: "Feynman Lectures · Vol. I, Ch. 26 Optics: The Principle of Least Time",
      url: "https://www.feynmanlectures.caltech.edu/I_26.html",
      note: "Fermat ilkesi, karada koşup suda yüzerek en kısa sürede varma benzetmesi ve ilkenin daha kesin, 'durağan yol' biçimi (İngilizce).",
    },
    {
      title: "NobelPrize.org · The Nobel Prize in Physics 2009, basın bülteni",
      url: "https://www.nobelprize.org/prizes/physics/2009/press-release/",
      note: "Charles Kao'nun 1966 hesabı (20 metreye karşı 100 kilometre), 1970'teki ilk ultra saf fiber ve dünyayı saran cam fiberlerin toplam uzunluğu (İngilizce).",
    },
    {
      title: "Wikipedia · Snell's law",
      url: "https://en.wikipedia.org/wiki/Snell%27s_law",
      note: "Tarihçe (Ptolemaios, İbn Sehl 984, Harriot 1602, Snellius 1621, Descartes 1637, Vossius 1662, Huygens 1678) ve yasanın Fermat ilkesinden, Maxwell denklemlerinden türetilişi (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
