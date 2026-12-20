window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["dairesel-hareket"] = {
  "slug": "dairesel-hareket",
  "title": "Dairesel Hareket: Hiç Yere Varmayan Düşüş",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Sürati iki katına çıkarınca aynı ivme için pistin yarıçapı kaç katına çıkmalı? İki pistte aynı ivmeyi bul.",
  "hook": "Sürati iki katına çıkarınca aynı ivme için pistin yarıçapı kaç katına çıkmalı? İki oyuncak tren, iki ayrı çember üzerinde sabit süratle dönüyor. Biri daha hızlı gidiyor ama virajı daha geniş. Hangisinin hız oku bir saniyede daha çok değişir?",
  "predict": "Hareketi istediğin bir anda durdurduğunda sarı hız oku ile mercan ivme oku arasında nasıl bir açı göreceksin?",
  "transfer": {
    "prompt": "Aynı sürede birer tur atan iki koşucudan dıştakinin pist yarıçapı iki kat büyük. İvmeleri nasıl sıralanır?",
    "answer": "Dıştaki iki kat yol aldığı için sürati iki kat. İvmenin payı dörtle, paydası ikiyle çarpılır. Dıştaki koşucunun merkezcil ivmesi iki kat olur."
  },
  "bigIdea": "Sürat, hız okunun uzunluğunu söyler. Tren bir virajdan geçerken ok kısalmadan da değişebilir. Yön değişiminin oluşturduğu ivme, her an pistin merkezine bakar.",
  "story": [
    "Pistin kenarında bir fotoğrafçı olduğunu düşün. Her fotoğrafta bisikletin yönünü ve o anki süratini belirten bir ok çiziyorsun. Sonra bütün fotoğrafları üst üste getirip okların başlangıçlarını çakıştırıyorsun. Uçların bir çember üzerinde dizilmesi için bisikletin sabit süratle gitmesi yeterli. Pistin şekli bile gerekmiyor.",
    "Pist de çemberse güzel bir ilişki ortaya çıkar. Bisikletin tur süresi ile hız okunun bir tam dönüş süresi aynıdır. İki çemberin çevrelerini aynı süreye böl. İlkinden bisikletin süratini, ikincisinden hızın ne kadar çabuk yön değiştirdiğinin bir ölçüsünü, yani ivmenin büyüklüğünü elde edersin.",
    "Huygens’in sorduğu soruyu bu iki çemberle yanıtlayabilirsin. Aynı yarıçapta iki kat süratle gidersen içe doğru gereken kuvvet kaç katına çıkar? Hız çemberinin çevresi iki katına çıkar ve onu yarı sürede dolaşırsın. Aynı kütle için dört kat kuvvet gerekir.",
    "Newton bu ilişkiyi Ay’ın yörüngesiyle Dünya yüzeyindeki serbest düşmeyi karşılaştırmak için kullandı. Yörüngeyi yaklaşık çember alıp yarıçapı 384 milyon metre, dolanım süresini 27,32 gün seçersen 4π²r/T² ile yaklaşık 0,00272 m/s² bulursun. Ay’ın uzaklığı yaklaşık 60 Dünya yarıçapı. Yüzeydeki 9,81 m/s² değerini 60²’ye bölersen de yaklaşık 0,00273 m/s² çıkar."
  ],
  "core": [
    {
      "heading": "Okların başlangıçlarını çakıştır",
      "body": "İlk hızın ucundan son hızın ucuna giden ok hız değişimidir. Bu değişimi geçen süreye bölerek ortalama ivmeyi bulursun. Süreyi kısaltınca anlık değere yaklaşırsın.",
      "formula": "a<sub>c</sub> = 2πv/T = v²/r = ω²r",
      "formulaNote": "İki ayrı kayıttan hesap yaptığında hız oklarının uçlarını birleştiren kirişi ölçersin. Kısa bir Δt aralığında |Δv| = 2v sin(ωΔt/2). Kiriş yaydan kısa olduğu için |Δv|/Δt anlık ivmenin büyüklüğünden küçük kalır. Aralık daraldıkça fark kapanır.",
      "more": "Hız okunun ucu ne kadar hızlı ilerliyor?",
      "further": [
        "Pistte v süratiyle 2πr yol alman T = 2πr/v kadar sürer. Aynı sürede sağdaki hız çemberinde 2πv uzunluğunda bir yay tararsın. Bu ikinci uzunluğun birimi m/s. Süreye böldüğünde 2πv/T = v²/r ve birim olarak m/s² elde edersin. Sarı okun ucu sağdaki çembere teğet ilerler. Bu teğet, soldaki pistte cisimden merkeze çizilen okla aynı yöndedir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir turun süresini ölç",
      "body": "Sabit süratte çevreyi sürate bölersen tur süresini bulursun. Aynı sürede daha büyük bir çemberi dolanan trenin sürati daha büyüktür. İki trenin tur süreleri eşitse açısal hızları da eşittir.",
      "formula": "ω = ω₀ + αt &nbsp; &nbsp; θ = ω₀t + αt²/2<br>a<sub>t</sub> = αr &nbsp; &nbsp; a<sub>c</sub> = ω²r<br>|a| = √(a<sub>t</sub>² + a<sub>c</sub>²)",
      "formulaNote": "Dönen cisim yön değiştirmeden hemen önce bir an durabilir. O anda merkezcil ivme sıfıra iner. Açısal ivme varsa teğetsel ivme devam eder.",
      "more": "Açısal hız, periyot ve hızlanan dönme",
      "further": [
        "Bir plakta iki nokta aynı <strong>açısal hızla</strong> döner. Açısal hız, yarıçapın birim zamanda taradığı yönlü açıdır. Düzgün harekette büyüklüğü 2π/T olur. Aynı ω için yarıçap arttıkça sürat ve merkezcil ivme birlikte artar. Aynı süratte ise daha geniş virajda yön daha yavaş değişir. Dönüş sırasında sürat de değişiyorsa ivmenin teğetsel bileşeni ortaya çıkar. Aşağıdaki açısal hareket denklemlerinde açısal ivme α sabittir ve başlangıç açısı sıfırdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dönüşü kim sağlıyor?",
      "body": "Merkezcil kuvvet, net kuvvetin merkeze doğru bileşeninin adıdır. Treni ray, ipe bağlı bir topu ipteki gerilme döndürebilir. İp koparsa top ilk anda çembere teğet yönde ilerler.",
      "formula": "v<sub>max</sub> = √(μgr) &nbsp; &nbsp; v<sub>ideal</sub> = √(rg tan β)",
      "formulaNote": "İlk bağıntı düz yolda statik sürtünme katsayısı μ ile kaymadan dönüş sınırını verir. İkincisi, β kadar eğimli bir virajda sürtünme gerekmeyen sürattir.",
      "more": "Dönüşü hangi kuvvet sağlıyor?",
      "further": [
        "Cisme etkiyen kuvvetleri çiz ve her birinin merkeze doğru bileşenini bul. Bu bileşenlerin işaretli toplamına <strong>merkezcil kuvvet</strong> diyoruz. Newton’un ikinci yasasına göre bu toplam mv²/r olmalı. Yatay bir masada dönen cismi ip, düz bir virajda kaymadan dönen tekerleği statik sürtünme, Ay’ı ise Dünya’nın kütleçekimi yörüngede tutabilir. Diyagrama bir de merkezcil kuvvet oku eklersen aynı etkiyi iki kez sayarsın.",
        "Yarıçapı r = 50 m olan bir viraj β = 20° eğimle yapılmış; lastik ile yol arasındaki statik sürtünme katsayısı μ = 0,30. Araba virajda kaymadan hangi süratler arasında dönebilir, sürtünmeye hiç ihtiyaç duymadığı ideal sürat nedir? (g = 9,80665 m/s²)",
        "Serbest cisim çizimi: ağırlık mg aşağı, normal kuvvet N yola dik, sürtünme f yol yüzeyi boyunca (f > 0: eğim boyunca aşağı, yani içe). 'Merkezcil kuvvet' diye ayrı ok yok. Yatay (merkeze): N sin β + f cos β = mv²/r. Düşey: N cos β − f sin β = mg.",
        "İdeal sürat (f = 0): iki denklemi bölünce tan β = v²/(rg). rg = 50 m × 9,80665 m/s² = 490,33 m²/s², tan 20° = 0,36397, v² = 178,47 m²/s², v<sub>ideal</sub> = 13,36 m/s (48,1 km/sa).",
        "En yüksek sürat: araba dışa kaymaya çalışır, sürtünme en çok içe doğru μN olur (f = +μN). Denklemleri N’ye bölüp çözünce v² = rg·(tan β + μ)/(1 − μ tan β) = 490,33 × 0,66397/0,89081 = 365,47 m²/s², v<sub>max</sub> = 19,12 m/s (68,8 km/sa).",
        "En düşük sürat: yavaş arabada eğim içe fazla kuvvet verir, araba eğimden aşağı kaymak ister; sürtünme dışa doğru en çok μN olur (f = −μN). v² = rg·(tan β − μ)/(1 + μ tan β) = 490,33 × 0,06397/1,10919 = 28,28 m²/s², v<sub>min</sub> = 5,32 m/s (19,1 km/sa).",
        "Atölyede <strong>Sürtünmeli eğimli viraj</strong> ile sürat taramasını başlat. Yaklaşık 12 saniye sonra işaretli f/N oranının −μ, 0 ve +μ değerlerine karşılık gelen üç sürati incele. Sürtünme katsayısını sıfıra indirirsen üçü de 13,36 m/s değerinde birleşir.",
        "Modelde kaymadan dönüş yaklaşık 5,32 ile 19,12 m/s arasında mümkün. 13,36 m/s süratte yolun tepki kuvveti gereken içe doğru bileşeni tek başına sağlar. Bu süratin altında sürtünme eğim boyunca yukarı, üstünde aşağı yönelir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bağlantıyı sorgula",
      "body": "Bir ip çekebilir, fakat itemez. Düşey çemberin tepesinde hesap negatif gerilme gerektiriyorsa ipin gergin kaldığını varsayamazsın. Modelin bu kısmında top çemberi terk eder.",
      "formula": "cos θ = g/(ω²L) (ω > √(g/L)) · v<sub>alt</sub> ≥ √(5gL) · T<sub>alt</sub> − T<sub>tepe</sub> = 6mg",
      "formulaNote": "Son eşitlik süratten bağımsızdır: tam tur atan her cisimde alttaki ve tepedeki ip gerilmesinin farkı altı ağırlıktır.",
      "more": "Konik sarkaç ne zaman açılır, düşey çemberde ip ne zaman gevşer?",
      "further": [
        "Dönen bir mile menteşeyle bağlı, kütlesi ihmal edilen L boylu bir çubuk ve ucunda m kütleli küçük bir cisim düşün. Çubuk θ açısıyla açılınca çubuğun cisme uyguladığı T kuvveti iki iş görür: düşey bileşen ağırlığı taşır (T cos θ = mg), yatay bileşen merkezcil kuvveti sağlar (T sin θ = mω²L sin θ). İkisini bölünce cos θ = g/(ω²L) çıkar. Bu denklemin θ ≠ 0 çözümü yalnız ω² > g/L iken vardır: <strong>kritik açısal hız</strong> ω<sub>k</sub> = √(g/L)'nin altında çubuk eksende kalır, üstünde birden açılmaya başlar. Matematikte buna <strong>çatallanma</strong> denir. Bu sonuç noktasal kütle içindir: kütlesi boyuna düzgün dağılmış bir çubukta eylemsizlik momenti hesaba girer ve eşik √(3g/(2L))'ye kayar. Düşey çemberde ise ip yalnız çekebilir. Tepede T = mv²/L − mg ≥ 0 olmalıdır; enerji korunumu v<sub>tepe</sub>² = v<sub>alt</sub>² − 4gL verir. İkisi birlikte tam tur için v<sub>alt</sub> ≥ √(5gL) koşulunu çıkarır. Bu sınırın altında cisim tepeye varmadan geri dönebilir ya da ip gevşeyebilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Gözlemcini seç",
      "body": "Dönen bir disk üzerindeki gözlemci, yerdeki birine göre düz giden cismin yolunu eğri görebilir. Hareketi tarif ederken ölçümün hangi çerçevede yapıldığını söyle.",
      "formula": "a′ = −2Ω×v′ + Ω²r′ (Ω sabit) · d(t) ≈ Ωv′t² (Ωt ≪ 1)",
      "formulaNote": "Merkezden hareket eden bir cisim için yanal sapmanın büyüklüğü |vt sin(Ωt)| olur. Kısa sürelerde |Ω|vt² iyi bir yaklaşımdır. Dönüş yönü tersine dönerse sapma da taraf değiştirir.",
      "more": "Aynı hareket dönen diskten nasıl görünür?",
      "further": [
        "Merkezden dışarı doğru kayan sürtünmesiz bir oyun diskini yukarıdan izle. Yatay kuvvet yoksa düz ilerler. Şimdi gözlem noktanı alttaki döner tablaya taşı. Tablanın işaretleri de seninle birlikte döner. Oyun diski bu işaretlere göre eğri bir yol izler. Sabit açısal hızla dönen bu sistemde merkezden dışa doğru <strong>merkezkaç</strong> ivmesini ve bağıl hıza dik <strong>Coriolis</strong> ivmesini hesaba katarsın. Hesaba eklediğin bu iki terim, gözlem eksenlerinin dönmesinden kaynaklanır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce hız okunun ucunu izle. Ardından teğetsel ivmeyi de hesaba kat. Son deneyde aynı hareketi hem sabit bir noktadan hem de diskle dönen bir gözlemcinin yerinden oku.",
    "experiments": [
      {
        "title": "İki hız ucunu birleştir",
        "predict": "Ölçümler arasını açarsan ortalama ivme anlık ivmeye yaklaşır mı?",
        "do": "İlk deneyi sıfırla. Yarıçap 1,5 m ve sürat 3 m/s olsun. Ölçüm aralığını 1, 100, 250 ve 500 ms yap. Her seferinde |Δv|/Δt değerini oku. Süreyi 20 ms’ye indirdikten sonra <strong>İpi kes</strong> düğmesine bas.",
        "observe": "Kirişin yaydan ne kadar kısa kaldığını izle. Ölçüm aralığı uzadıkça gösterge sırasıyla 6,0000, 5,9900, 5,9377 ve 5,7531 m/s² değerlerini veriyor. Son ölçümde hız oku yaklaşık 57,3° dönüyor. İpi kesince ivme sıfırlanıyor ve cisim teğet boyunca ilerliyor.",
        "explain": "Kiriş, hız çemberindeki yayın iki ucunu düz bir çizgiyle birleştirir. Aralık uzadıkça bu kısa yolun etkisi belirginleşir. 500 ms’de ölçtüğün ortalama ivmenin büyüklüğü anlık değerin yaklaşık %4,1 altında kalır.",
        "id": "deney-kiris-mi-yay-mi-t-yi-buyut"
      },
      {
        "title": "Yön değiştirirken",
        "predict": "Bir an duran noktanın hangi ivme bileşeni sıfır kalmayabilir?",
        "do": "02 sekmesinde <strong>İlk açısal hız ω₀</strong>'ı 4,0 rad/s, <strong>Açısal ivme α</strong>'yı −2,00 rad/s² yap (r 1,5 m). Durum satırı 'bir an durdu' yazar yazmaz <strong>Duraklat</strong>'a bas; teğetsel ve merkezcil ivme kartlarına, φ açısına ve ω² − ω₀² kartına bak. Sonra devam ettir ve deneyin nerede durduğunu izle.",
        "observe": "Teğetsel ve radyal ivmeleri durma anında ayrı oku. Durum satırı 't = 2,00 s’de bir an durdu' yazar. Teğetsel ivme deney boyunca −3,0000 m/s² civarındadır (kuram αr = −3,0000). Durmanın hemen ardından merkezcil ivme 1 m/s²'nin altındadır ve φ −90°'ye yakındır: ivme neredeyse tamamen teğettir. ω² − ω₀² kartı her an 2α(θ − θ₀)'ya eşittir. Cisim ileri doğru en çok 4 rad (yaklaşık 229°) gider; ω grafiği sıfırı keserek düz bir çizgi olarak sürer ve deney |ω| = 15 rad/s sınırında, t = 9,50 s’de durur.",
        "explain": "ω = 0 anında a<sub>c</sub> = ω²r sıfırdır, ama α sıfır değildir: a<sub>t</sub> = αr = −3 m/s² cismi ters yöne hızlandırmaya devam eder. Durmak ivmenin değil hızın sıfır olmasıdır; havaya atılan topun tepe noktası da aynı derstir. En büyük açı ω₀²/(2|α|) = 16/4 = 4 rad, dönme kinematiğinin ω² = ω₀² + 2αθ denkleminden gelir.",
        "id": "deney-bir-an-duran-cismin-ivmesi-sifir-mi"
      },
      {
        "title": "Konik sarkacı yavaşlat",
        "predict": "Açısal hız yarıya inince ipin açısı da yarıya iner mi?",
        "do": "03 sekmesinde <strong>Konik sarkaç</strong> düğmesine bas (L 1 m, ω 4 rad/s, b 2,5 1/s). <strong>Milin açısal hızı ω</strong>'yı sırayla 2, 3,5, 4 ve 10 rad/s yap. Her değerde 'Denge açısı · ölçülen (yerleşince)' kartı dolana kadar bekle; varsayılan sönümle bu yaklaşık 8 s sürer. Ölçülen noktaların grafikte kuram eğrisinin üstünde biriktiğine bak.",
        "observe": "Dönerek açık kalabilen konumu ara. 2 rad/s’de çubuk eksene iner, açı 0,00° olur; kritik açısal hız kartı 3,132 rad/s yazar ve 'tek denge θ = 0' der. Gerilme kartı bu durumda T = mg = 4,903 N gösterir: dik çubuk yalnız ağırlığı taşır. 3,5 rad/s’de 36,82°, 4 rad/s’de 52,20°, 10 rad/s’de 84,37° ölçülür; her biri kuramla 0,00° farkla. Gerilme 4 rad/s’de 7,999 N’dir (kuram mω²L = 8,000 N), 10 rad/s’de 50,001 N (kuram 50,000 N). Sönüm b’yi 1 1/s’ye indirirsen aynı açıya yerleşme iki katından uzun sürer.",
        "explain": "Yarı hız yarı açı vermez; açı hiç oluşmaz. cos θ = g/(ω²L) ancak ω > √(g/L) = 3,132 rad/s iken 1’den küçüktür. Eşiğin altında dönme, çubuğu yana açmaya yetmez. Açılan çubukta gerilme T = mω²L’dir ve θ’ya bağlı değildir, çünkü T sin θ = mω²L sin θ eşitliğinde sin θ sadeleşir. Modelin dürüst notu: sayfa, ip yerine düşey mile menteşeli ve mille birlikte döndürülen kütlesiz bir çubuk ile ucundaki noktasal kütleyi benzetir; sönüm menteşe sürtünmesidir ve sarkacın dengeye oturmasını sağlar. Düzlem dışı salınım yoktur.",
        "id": "deney-konik-sarkac-yari-hiz-yari-aci-mi"
      },
      {
        "title": "Diskten ölç",
        "predict": "Ölçüm süresini uzatınca kısa süreli yaklaşım hangi yönde sapar?",
        "do": "04 sekmesinde <strong>Sıfırla</strong>'ya bas (Ω 1 rad/s, v 0,8 m/s, r₀ 0 m). <strong>Ölçüm anı t<sub>m</sub></strong>'yi sırayla 0,1, 0,5 ve 1,5 s yap; her seferinde 'Yanal sapma d(t<sub>m</sub>) · ölçülen' ve 'Coriolis tahmini −Ω·v′·t<sub>m</sub>²' kartlarını karşılaştır. Sonra t<sub>m</sub>'yi 0,5 s’ye getirip <strong>Diskin açısal hızı Ω</strong>'yı −1 yap.",
        "observe": "Önce ölçülen sonra hesaplanan yanal uzaklığa bak. Ölçülen ve tahmin edilen sapmalar: t<sub>m</sub> 0,1 s’de −0,799 ve −0,800 cm; 0,5 s’de −19,177 ve −20,000 cm (fark −%4,11); 1,5 s’de −119,699 ve −180,000 cm (−%33,50). Sapma hareket yönünün sağınadır. Ω = −1’de sapmanın işareti döner: kart 19,177 cm ve 'hareket yönünün soluna' yazar. 'Sözde kuvvetlerle tümleştirilen yol ile fark' kartı 0,0000 mm’de kalır; yerden bakışta net kuvvet 0 N’dir.",
        "explain": "Kısa sürede Coriolis ivmesi 2Ωv′ neredeyse sabittir ve ½·2Ωv′·t² = Ωv′t² sapma verir: t² ile büyüme buradan gelir. Gerçek sapma −v·t·sin(Ωt)'dir; Ωt büyüdükçe sin(Ωt) < Ωt olur ve tahmin abartır. Sıfır milimetrelik fark asıl derstir: düz yolu döndürerek bulunan yol ile Coriolis ve merkezkaç terimleri tümleştirilerek bulunan yol aynıdır. Sözde kuvvetler yeni bir etki değil, dönen çerçevede düz bir yolu yazmanın hesabıdır. Kuzey yarımkürede Dünya, kuzey kutbunun üstünden bakınca saat yönünün tersine döner; büyük ölçekli hareketler bu yüzden sağa sapar.",
        "id": "deney-donen-diskte-sapma-t2-ile-mi-buyur"
      }
    ]
  },
  "wow": [
    {
      "title": "Yörüngede 8,7 m/s²",
      "body": "Dünya’nın merkezinden 6 771 km uzakta, çembersel bir yörüngede 7,67 km/s süratle dolanan bir istasyon düşün. Uzunlukları metreye çevir ve 7 670²/6 771 000 hesabını yap. Yaklaşık 8,7 m/s² bulursun. Astronotlarla istasyon aynı ivmeyle düştüğü için astronotların ayakları zemine basınç uygulamadan da istasyonla birlikte hareket edebilir."
    },
    {
      "title": "Bir buçuk saatten kısa gün, ağırlıksız ekvator",
      "body": "Dünya’nın dönüşü ekvatordaki birini saniyede yaklaşık 465 m (saatte yaklaşık 1670 km) hızla taşır. Buna rağmen merkezcil ivme yalnızca 0,034 m/s² eder, g’nin binde 3,5’i: dönüşün tek başına etkisi, 50 kg’lık birinin tartısında 200 gramdan az bir fark yaratır. Peki gün ne kadar kısa olsaydı ekvatordaki cisimler ağırlıksız kalırdı? ω²R = g koşulundan yaklaşık 84 dakika çıkar. Bu, yeryüzünü sıyırarak dolanan bir uydunun tur süresiyle aynıdır: o hızda dönen bir ekvatorda yerde duran taş, aslında yörüngede olurdu."
    },
    {
      "title": "Bir milyon g ile molekül tartmak",
      "body": "İsveçli kimyacı The Svedberg 1920’lerin ortasında ultrasantrifüjü geliştirdi ve 1926’da dispers sistemler (kolloidler) üzerine çalışmalarıyla Nobel Kimya Ödülü’nü aldı. Fikir a = ω²r’de gizli: bugünkü laboratuvar ultrasantrifüjlerinin ulaştığı dakikada 150 000 devirle dönen bir rotorda merkezden 4 cm uzaktaki nokta yaklaşık 10⁷ m/s² ivmelenir, yani yaklaşık bir milyon g. Böyle bir ivmede proteinler bile kütlelerine ve biçimlerine göre farklı hızlarda çöker. Biyologların ribozomlara '70S' ve '80S' demesindeki S, onun adını taşıyan çökelme birimidir. Kıyas için: dakikada 1200 devir yapan 25 cm yarıçaplı bir çamaşır makinesi tamburunun duvarı yaklaşık 400 g yaşar."
    }
  ],
  "worked": {
    "title": "Aynı ivmeye iki yol",
    "prompt": "Küçük pistin yarıçapı 2 m, trenin sürati 2 m/s. İkinci tren 4 m/s ile gidiyor. İvme büyüklükleri eşit olsun. İkinci pistin yarıçapını bul.",
    "steps": [
      "İlk trende süratin karesini yarıçapa böl. 2² ÷ 2 = 2 m/s².",
      "Büyük pistin yarıçapını önce 4 m dene. 4² ÷ 4 = 4 m/s². Hâlâ iki kat fazla.",
      "Aynı süratte yarıçapı bir kez daha ikiye katla. 16 ÷ 8 = 2 m/s²."
    ],
    "result": "Yarıçap 8 m. Bu eşitlik iki trenin aynı sürede döneceği anlamına gelmez. Büyük pistin çevresi dört kat, sürat yalnız iki kat oldu."
  },
  "misconceptions": [
    {
      "myth": "Merkezkaç kuvvet dönen cismi dışarı iter; ip kesilirse cisim merkezden dışa doğru fırlar.",
      "truth": "Yerden bakan biri için dışa doğru iten bir kuvvet yoktur; yalnızca içe doğru çeken ip vardır. İp kesildiğinde bu kuvvet kaybolur ve cisim o anki hız yönünde, yani çembere teğet olarak düz gider. 01 sekmesinde <strong>İpi kes</strong>'e bas: durum satırı cismin teğet doğrudan 0,000 mm uzakta kaldığını yazar. Merkezkaç, yalnız dönen çerçevede hesaba eklenen bir sözde kuvvettir; 04 sekmesi onu orada gösterir."
    },
    {
      "myth": "Sürat sabitse ivme sıfırdır.",
      "truth": "Hız okunun uzunluğu aynı kalabilir. Ok yön değiştiriyorsa hızın değişimi vardır. Düzgün dairesel harekette bu değişim merkezcil ivmeyi verir."
    },
    {
      "myth": "Merkezcil kuvvet, cisme etki eden kuvvetlere eklenen ayrı bir kuvvettir.",
      "truth": "Merkezcil kuvvet, gerçek kuvvetlerin (gerilme, sürtünme, normal kuvvet, kütleçekim) merkeze yönelen toplamına verilen addır. Serbest cisim çizimine ayrıca 'F<sub>merkezcil</sub>' oku eklemek kuvveti iki kez saymaktır. Doğru yol: gerçek kuvvetleri çiz, merkeze yönelen bileşenlerini topla ve mv²/r’ye eşitle."
    },
    {
      "myth": "Düşey çemberde tepeye çıkacak kadar enerji yeter: alttaki sürat √(4gL) ise cisim tam tur atar.",
      "truth": "Enerji yalnız tepeye ulaşmayı değil, oraya hangi süratle varılacağını söyler. İpe bağlı cisim tepede en az √(gL) süratle olmalıdır, yoksa ip gevşer; bunun için altta √(5gL) gerekir. L = 1 m’de √(4gL) = 6,26 m/s ile ip yaklaşık 132°'de gevşer ve cisim tepeye hiç varmaz. 03 sekmesinde Düşey çember’i seç ve <strong>Alttaki sürat v<sub>alt</sub></strong>'ı 6,26 m/s yap: ip gevşer, iz turuncu kesikli olur."
    }
  ],
  "glossary": [
    {
      "term": "Düzgün dairesel hareket",
      "definition": "Bir cismin çember üzerinde sabit süratle dolanması; hızın büyüklüğü sabit, yönü sürekli değişir."
    },
    {
      "term": "Merkezcil ivme (a<sub>c</sub>)",
      "definition": "Hız vektörünün yön değişiminden doğan, çemberin merkezine yönelik ve büyüklüğü v²/r = ω²r olan ivme."
    },
    {
      "term": "Teğetsel ivme (a<sub>t</sub>)",
      "definition": "Süratin değişiminden doğan, çembere teğet ivme bileşeni; sabit açısal ivmede a<sub>t</sub> = αr."
    },
    {
      "term": "Merkezcil kuvvet",
      "definition": "Cismi çember üzerinde tutan, gerçek kuvvetlerin merkeze yönelen toplamı; büyüklüğü mv²/r'dir."
    },
    {
      "term": "Açısal hız (ω)",
      "definition": "Yarıçapın birim zamanda taradığı açı; düzgün dairesel harekette ω = v/r = 2π/T, birimi rad/s."
    },
    {
      "term": "Eylemsiz referans çerçevesi",
      "definition": "İvmelenmeyen ve dönmeyen bir bakış noktası; Newton yasaları burada ek kuvvet eklemeden geçerlidir."
    },
    {
      "term": "Merkezkaç kuvvet",
      "definition": "Yalnızca dönen bir çerçeveden bakınca hesaba eklenen, dışa yönelik ve kaynağı olmayan mΩ²r büyüklüğündeki sözde kuvvet."
    },
    {
      "term": "Coriolis kuvveti",
      "definition": "Dönen çerçevede hareket eden cisme hesapta eklenen, hıza dik ve büyüklüğü 2mΩv′ olan sözde kuvvet; eylemsiz çerçevede yoktur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede a = v²/r benzer üçgenlerle bulunur; <strong>Fizik I</strong>'de tek satırlık bir türevdir. Konumu vektör olarak yaz: <strong>r</strong>(t) = r·(cos ωt, sin ωt). İki kez türev alınca <strong>a</strong>(t) = −ω²·<strong>r</strong>(t) çıkar: eksi işareti 'merkeze doğru' demektir. Sürat de değişiyorsa ivme teğetsel ve merkezcil bileşenlere ayrılır; kutupsal koordinatlarda genel ivme formülü yarıçapın da değiştiği durumları kapsar ve gezegen yörüngelerinin elips olduğunu kanıtlamanın yolunu açar. Sayfanın kendisi de bir ders taşır: Verlet ve Runge–Kutta gibi <strong>sayısal tümleştirme</strong> yöntemleri, formülü bilmeden hareketi adım adım çözer; Δt’nin hataya etkisi <strong>Sayısal Analiz</strong> dersinin konusudur.",
      "<strong>Klasik Mekanik</strong> dersinde dönen çerçeveler genel biçimde türetilir: dönen eksenlerdeki bir vektörün zaman türevi d/dt|<sub>eylemsiz</sub> = d/dt|<sub>dönen</sub> + Ω× kuralıyla bağlanır ve iki kez uygulanınca Coriolis ile merkezkaç terimleri kendiliğinden çıkar. Bu terimi 1835’te Fransız mühendis Gaspard-Gustave Coriolis, dönen makinelerde iş ve enerji hesabı yaparken türetti. Kuzey yarımkürede tropikal siklonların saat yönünün tersine dönmesi bu etkinin büyük ölçekli sonucudur; hortum ya da lavabo girdabı gibi küçük dönmelerde Coriolis çoğu zaman diğer etkilerin yanında önemsiz kalır. Konik sarkaçtaki ani açılma <strong>Diferansiyel Denklemler</strong> ve doğrusal olmayan dinamikte çatallanma kuramına götürür. Aynı mv²/r eşitliği yüklü parçacıklar için qvB = mv²/r olur ve r = mv/(qB) verir; siklotronlar ve kütle spektrometreleri bu bağıntıyla tasarlanır."
    ],
    "topics": [
      "Vektör değerli fonksiyonların türevi",
      "Kutupsal koordinatlarda ivme",
      "Dönen çerçeveler, Coriolis ve merkezkaç",
      "Kısıtlı hareket ve Lagrange çarpanları",
      "Çatallanma ve denge kararlılığı",
      "Sayısal tümleştirme (Verlet, RK4)",
      "Merkezî kuvvet problemi"
    ]
  },
  "quiz": [
    {
      "question": "Sabit süratte hız okunun hangi özelliği değişebilir?",
      "options": [
        "Boyu",
        "Yönü",
        "Ölçeği kendiliğinden",
        "Temsil ettiği sürat"
      ],
      "answer": 1,
      "explanation": "Virajda hız doğrultusu her an değişir."
    },
    {
      "question": "Aynı süratte yarıçap üç katına çıkarsa merkezcil ivme ne olur?",
      "options": [
        "Üç katına çıkar",
        "Üçte birine iner",
        "Dokuz katına çıkar",
        "Değişmez"
      ],
      "answer": 1,
      "explanation": "Süratin karesi sabit, bölen üç kat büyük."
    },
    {
      "question": "Sürat azalırken merkezcil bileşene dik ivme nereye yönelir?",
      "options": [
        "Merkeze",
        "Hıza karşı",
        "Dışarıya",
        "Hızla aynı yöne"
      ],
      "answer": 1,
      "explanation": "Teğetsel bileşen hız okunu kısaltır."
    }
  ],
  "next": [
    {
      "href": "kepler-yasalari.html",
      "title": "Kepler Yasaları — Gezegen Yörüngeleri",
      "why": "Kütleçekimin merkezcil kuvvet olduğu durum. Birinci sekmedeki Çember düğmesi gezegeni çembersel hızla teğet fırlatır; ölçülen dışmerkezlik sıfıra iner ve buradaki GMm/r² = mv²/r eşitliği geçerli olur. Üçüncü sekmede T² ∝ a³ ilişkisini ölç."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "Kaykay pisti sekmesinde Döngü pistini seç: pist, ipin tersine yalnız iter. Normal kuvvet sıfıra inince kaykaycı pistten ayrılır; döngü için gereken en küçük bırakma yüksekliğini 2.5R kuramıyla karşılaştır."
    },
    {
      "href": "lorentz-kuvveti.html",
      "title": "Lorentz Kuvveti: Yüklü Parçacık Laboratuvarı",
      "why": "Merkezcil kuvveti bu kez manyetik alan sağlar: qvB = mv²/r. Sayfa, yörüngeden ölçtüğü yarıçap ve periyodu r = mv/(|q|B) ve T = 2πm/(|q|B) ile karşılaştırır; periyodun süratten bağımsız olduğunu gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 4.4 Uniform and Nonuniform Circular Motion",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion",
      "note": "Merkezcil ivmenin türetilmesi, teğetsel ivme ve toplam ivme, çözümlü örnekler (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 6.3 Centripetal Force",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force",
      "note": "Düz ve eğimli virajlar, ideal eğim açısı, eylemsiz olmayan çerçeveler; merkezkaç ve Coriolis kuvvetinin sözde kuvvet olarak açıklanması."
    },
    {
      "title": "NASA · International Space Station Facts and Figures",
      "url": "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/",
      "note": "İstasyonun yaklaşık 90 dakikalık tur süresi ve günde 16 tur için resmî veriler."
    },
    {
      "title": "NobelPrize.org · The Svedberg, Nobel Kimya Ödülü 1926",
      "url": "https://www.nobelprize.org/prizes/chemistry/1926/svedberg/facts/",
      "note": "Ödülün gerekçesi: dispers sistemler üzerine çalışmalar; Svedberg'in yaşamı ve ultrasantrifüj çalışmaları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Başvuru hızı": {
      "at": 500,
      "question": "Yarım turda sarı okun ucu sağdaki çemberin tepesine geldi. Ucun o andaki hareketi ile pistin solundaki ivme oku hangi yöne bakıyor?",
      "description": "Cisim pistin sol ucunda. Hız oku yukarı, iki mercan ok da sağa bakıyor. Sürat 4 m/s, ivmenin büyüklüğü 4 m/s²."
    },
    "Yarı hız": {
      "at": 500,
      "question": "Pistte henüz çeyrek tur atıldı. Sağdaki küçük çemberin yarıçapı ile okun dönme hızındaki değişimler ivme okunun boyuna nasıl yansıdı?",
      "description": "Cisim pistin altında. Sarı ok sola, mercan oklar yukarı bakıyor. Yarıçapı 2 m/s olan hız çemberinin dörtte biri çizildi."
    }
  },
  "reading": {
    "question": "Sürati iki katına çıkarınca aynı ivme için pistin yarıçapı kaç katına çıkmalı?",
    "intro": "İki oyuncak tren, iki ayrı çember üzerinde sabit süratle dönüyor. Biri daha hızlı gidiyor ama virajı daha geniş. Hangisinin hız oku bir saniyede daha çok değişir?",
    "lens": "Soldaki trenin yerine noktayı koy. Sağdaki sarı okun boyunu ve dönüşünü birlikte izle. Sürati yarıya indirince ikisi nasıl değişiyor?",
    "practice": "İki pistte aynı ivmeyi bul",
    "takeaway": "Aynı pistte iki kat sürat hem hız okunu iki kat uzatır hem de okun dönüşünü iki kat hızlandırır. İvme bu yüzden dört katına çıkar. Yarıçapı dört katına çıkararak bu artışı dengeleyebilirsin."
  }
};
