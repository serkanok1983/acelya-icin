window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["atmosfer-ve-hava"] = {
  "slug": "atmosfer-ve-hava",
  "title": "Atmosfer ve Hava: Basınçtan Buluta, Buluttan Rüzgâra",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir litre hava dağa tırmanırken neden genişleyip soğur? Vadideki çiğ noktasını değiştir, bulutun yamaçta nerede başladığını bul.",
  "moments": {
    "20 °C": {
      "at": 500,
      "question": "Yarım kilometrede ilk sıcaklık çizgisiyle termometre arasında kaç derecelik fark var? Hacimdeki değişimle bu farkı nasıl ilişkilendirirsin?",
      "description": "500 metrede ilk işaret 20 °C’de kaldı. Termometre 15,1 °C’yi, hacim göstergesi 1.043 mL’yi gösteriyor."
    },
    "15 °C": {
      "at": 500,
      "question": "Başlangıçta hava zaten serindi. İlk 500 metrede ne kadar soğudu? Hacim göstergesi havanın çevresine yaptığı iş hakkında ne söylüyor?",
      "description": "500 metrede ilk işaret 15 °C’de kaldı. Termometre 10,1 °C’yi, hacim göstergesi 1.044 mL’yi gösteriyor."
    }
  },
  "hook": "Yamaçta bulut nerede başlar? Sabah vadide sis yok. Öğleye doğru dağın yalnız üst kısmı beyaza bürünüyor. Rüzgârın yamaç boyunca taşıdığı bir litre havayı izle. Önce su buharını hesaba katmadan sıcaklığın neden düştüğünü bul.",
  "predict": "İlk sıcaklığı seçtin. Kuru havayı 1.000 m yükselttiğinde kaç derece soğumasını beklersin? Başlangıçtaki bir litre hava şimdi daha mı çok yer kaplar?",
  "transfer": {
    "prompt": "Aynı dağın eteğinde sabah hava 18 °C, çiğ noktası 12 °C. Öğleden sonra hava 24 °C, çiğ noktası 18 °C. Dağ eteğinden 900 m yukarıdaki bir gözetleme kulesi hangi saatlerde bulutta kalabilir? İki koşulda ilk damlanın sıcaklığını da karşılaştır.",
    "answer": "İki durumda da fark 6 °C. Yaklaşık 6 × 125 = 750 m yükselince doygunluk beklerim. Hava kuleye kadar yükselirse iki durumda da kule bulut içinde kalabilir. 750 m’de yaklaşık 0,75 × 9,8 = 7,35 °C soğuma olur. İlk damlanın oluştuğu hava sabah yaklaşık 10,7 °C, öğleden sonra 16,7 °C. Taban yüksekliği aynı olsa da damlalar farklı sıcaklıklarda oluşabilir."
  },
  "bigIdea": "Bir hava paketi çevresine ısı vermeden de soğuyabilir. Yükseldikçe üzerindeki basınç azalır. Hava genişlerken çevresini iter. Bunun için gereken enerji kendi iç enerjisinden gelir. Havada su buharı varsa soğuma bir noktadan sonra yoğuşmayı başlatabilir.",
  "story": [
    "Bir barometrede cıva sütununu yukarıda tutan nedir? Pascal’ın aklına gelen sınama için iki ayrı yükseklik gerekiyordu. 1648’de Florin Périer bir barometreyi Fransa’daki Puy de Dôme’un tepesine taşıdı. Zirvede cıva sütunu kısalmıştı. Yükseğe çıktığında başının üstündeki hava sütununun bir bölümünü aşağıda bırakırsın. Cıvayı dengede tutan <strong>hava basıncı</strong> da bu yüzden azalır.",
    "Bulutların nereden geldiği sorusu ise ısıyla ilgiliydi. Amerikalı James Pollard Espy, 1830'larda yükselen havanın genleşip soğuduğunu, buharını yoğuşturduğunu ve açığa çıkan gizli ısının fırtınayı beslediğini savundu; kuramını 1836'da Amerikan Felsefe Derneği'ne anlattı ve 1841'de Boston'da yayımlanan <em>The Philosophy of Storms</em> kitabında topladı. Konferansları ona \"Fırtına Kralı\" lakabını kazandırdı; 1840'ların başında da ABD hükümetinin ilk resmî meteoroloğu oldu (kaynaklar 1842 ile 1843 arasında ayrışır). Bugün hâlâ kullanılan ve onun adıyla anılan bulut tabanı kuralı şöyledir: sıcaklık ile çiğ noktası arasındaki her derece fark, yaklaşık 125 metre demektir.",
    "Rüzgârın yönü dönen Dünya'ya bağlıdır. Gaspard-Gustave de Coriolis 1835'te dönen parçalı makinelerin, örneğin su çarklarının, enerji hesabını yaparken bugün onun adını taşıyan terimi yazdı. William Ferrel 1856'da bu sapmayı atmosfere uyguladı: orta enlemlerin batı rüzgârlarını ve alçak basıncın çevresinde dönen havayı açıkladı. Hollandalı Christophorus Buys Ballot, 9 Kasım 1857 tarihli bir makalesinde aynı ilişkiyi gözlemlerden kural olarak yazdı: kuzey yarımkürede rüzgârı arkana alırsan alçak basınç solunda kalır.",
    "Yirminci yüzyıl havayı hesaplamaya girişti. Vilhelm Bjerknes 1917'de Bergen'e geçti ve çevresinde genç bir ekip toplandı: oğlu Jacob Bjerknes, Halvor Solberg, biraz sonra Tor Bergeron. Bu \"Bergen okulunun\" 1919–1922 arasında ortaya koyduğu cephe ve siklon modeli hava haritalarının dilini değiştirdi. Aynı yıllarda Lewis Fry Richardson, Fransa'da bir Quaker ambulans biriminde görev yaparken havayı doğrudan hareket ve termodinamik denklemlerinden, elle hesaplamayı denedi. Hesap 1922'de <em>Weather Prediction by Numerical Process</em> kitabında yayımlandı; sonucu felaketti, ama yöntemi doğruydu (ayrıntısı aşağıdaki \"vay\" notunda). Bugünkü sayısal hava tahmini Richardson'ın hayal ettiği hesabın bilgisayarda yapılanıdır."
  ],
  "core": [
    {
      "heading": "Hava sütunu neden hafifler?",
      "body": "Vadide başının üstünde kalın bir hava sütunu var. Zirveye çıkınca alt katmanları geride bırakırsın. Dikey dengede, her metrekareye düşen hava ağırlığı azaldığı için <strong>basınç</strong> da azalır. Bu yüzden dağda su daha düşük sıcaklıkta kaynar.",
      "formula": "d ln p/dz = −Mg/(R*T(z)) &nbsp;·&nbsp; T sabitse p = p₀e<sup>−z/H</sup>, H = R*T/(Mg)",
      "formulaNote": "M = 28,9644 g/mol havanın mol kütlesi, R* = 8,31432 J/(mol·K). p/p₀ aynı zamanda o yüksekliğin üstünde kalan hava kütlesinin payıdır.",
      "more": "Bir metrekarenin üzerindeki hava",
      "further": [
        "Taban alanı bir metrekare olan ince bir hava dilimini gözünde canlandır. Dikey yönde dengedeyken alttan yukarıya iten kuvvet, üstten gelen basınç kuvvetiyle dilimin ağırlığını birlikte dengeler. Yükseklik <em>dz</em> kadar arttığında basınç bu yüzden <em>dp = −ρg dz</em> kadar değişir. Burada ρ havanın yoğunluğu. İdeal gaz bağıntısına göre ρ = pM/(R*T). Sıcaklık sabitse yüksekteki daha düşük basınç, daha küçük yoğunluk demektir. Her metre yükselişte basınç biraz daha az düşer. 288 K’de yaklaşık 8.430 m yükselince basınç başlangıç değerinin 1/e’sine iner. Bu mesafeye <strong>ölçek yüksekliği</strong> denir.",
        "<strong>Dağda suyun kaynadığı sıcaklığı bul</strong><br>Deniz düzeyinde sıcaklık 288,15 K, basınç 1.013,25 hPa. Standart atmosferde ilk 5 km boyunca sıcaklık kilometrede 6,5 K düşüyor. Basıncı önce sıcaklığı 288 K’de sabit tutarak, ardından bu düşüşü hesaba katarak bul. Suyun molar buharlaşma ısısını 40,65 kJ/mol alırsan iki modelde su kaç derecede kaynar?<br><br>Ölçek yüksekliği: H = R*T/(Mg) = (8,31432 J/(mol·K) × 288 K) / (0,0289644 kg/mol × 9,80665 m/s²) ≈ 8430 m. İzotermal model: p = p₀e<sup>−z/H</sup> = 1013,25 hPa × e<sup>−5000/8430</sup> = 1013,25 × 0,5526 ≈ 559,9 hPa.<br><br>Katmanlı profil: troposferde T = T₀ − Lz doğrusal düştüğü için dp/p = −Mg dz/(R*T) tümlenince p = p₀(T/T₀)<sup>Mg/(R*L)</sup> çıkar. 5 km'de T = 288,15 − 32,5 = 255,65 K, üs Mg/(R*L) = (0,0289644 × 9,80665)/(8,31432 × 0,0065) ≈ 5,256. (255,65/288,15)<sup>5,256</sup> = e<sup>5,256 × ln 0,8872</sup> = e<sup>−0,629</sup> ≈ 0,5331, yani p ≈ 540,2 hPa. İzotermal model %3,7 fazla verir, çünkü sütunun ortalaması 288 K'den soğuktur.<br><br>Clausius–Clapeyron: ΔH sabitken 1/T<sub>k</sub> = 1/T<sub>k0</sub> − (R/ΔH) ln(p/p₀). R/ΔH = 8,3145/40 650 ≈ 2,045 × 10⁻⁴ K⁻¹ ve ln(0,5331) = −0,629 için 1/T<sub>k</sub> = 1/373,15 + 1,287 × 10⁻⁴ = 2,6799 × 10⁻³ + 0,1287 × 10⁻³ = 2,8085 × 10⁻³ K⁻¹.<br><br>Tersini al: T<sub>k</sub> ≈ 356,06 K = 82,9 °C. Deniz düzeyine göre 17,1 K düşüş, kilometrede ortalama 3,4 K. Buhar tabloları bu basınçta yaklaşık 83,3 °C verir: buharlaşma ısısı 100 °C'nin altında biraz büyüktür, ΔH'yi sabit almak kaynama noktasını 0,35 K kadar düşük kestirir.<br><br>Basınç ve yükseklik bölümünde yüksekliği 5 km’ye getir. İkinci basınç yerine 559,9 hPa kullandığında kaynama sıcaklığı 83,8 °C’ye çıkıyor. Her iki hesapta da değişen tek girdinin basınç olduğunu kontrol et.<br><br>5 km’de iki ayrı sıcaklıkla karşılaştın. Standart atmosferin sıcaklığı 255,65 K, yani −17,5 °C. Aynı yükseklikte tenceredeki suyun kaynama sıcaklığı ise yaklaşık 82,9 °C. Suyun buhar basıncı bu sıcaklıkta dışarıdaki 540,2 hPa basınca ulaşıyor. Havayı her yerde 288 K saymak kaynama sıcaklığını yaklaşık 0,9 °C yüksek tahmin ettirdi."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Balonun genişlemesinin bir bedeli var",
      "body": "Havayı esnek, çok ince bir balonun içinde düşün. İçindeki bu hava paketine <strong>parsel</strong> diyeceğiz. Çevresiyle ısı alışverişi yapmadan yükselen, henüz doymamış bir parsel bir kilometrede yaklaşık 9,8 °C soğur. İnerken sıkışır ve ısınır.",
      "formula": "Γ<sub>d</sub> = g/c<sub>p</sub> ≈ 9,77 K/km &nbsp;·&nbsp; θ = T(1000 hPa/p)<sup>R<sub>d</sub>/c<sub>p</sub></sup>",
      "formulaNote": "Γ<sub>d</sub> kuru adyabatik soğuma hızıdır. θ, parseli kuru adyabatik yoldan 1.000 hPa basınca getirsen ölçeceğin sıcaklıktır. Yol boyunca θ sabit kalır. Gerçek atmosferin farklı yüksekliklerinde aynı anda ölçülen sıcaklıklar başka bir eğim verebilir.",
      "more": "Isı kaybetmeden soğumak",
      "further": [
        "Bir miktar havayı hayalî bir sınırla çevreleyelim. Bu hava paketine <strong>parsel</strong> denir. Parsel yükselirken çevresiyle aynı basınçta kalacak biçimde genişlesin. Kuru hava için soğuma hızını yaklaşık 9,8 °C/km alırsak 500 m’deki düşüş 9,8 × 0,5 = 4,9 °C olur. Başlangıç 20 °C ise yeni sıcaklık 15,1 °C. Hacmi hesaplarken kelvine geçmek gerekir. İdeal kuru havanın tersinir adyabatik genleşmesinde <em>V/V₀ ≈ (T₀/T)<sup>2,5</sup></em>. Böylece 1.000 mL hava yaklaşık 1.043 mL yer kaplar. Sıcaklık düşerken hacmin büyümesini sağlayan, dış basıncın azalmasıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İlk damlanın yeri",
      "body": "Sabit basınçta havayı, buhar miktarını değiştirmeden, doyuma kadar soğut. Ulaştığın sıcaklık <strong>çiğ noktasıdır</strong>. Yükselirken basınç da değiştiği için çiğ noktası kilometrede yaklaşık 2 °C düşer. Hava sıcaklığı daha hızlı düşer ve aradaki fark kilometrede yaklaşık 8 °C kapanır. İki değer buluşunca yoğuşma başlayabilir. Yoğuşmada açığa çıkan enerji bundan sonraki soğumayı yavaşlatır.",
      "formula": "z<sub>LCL</sub> ≈ 125 m/K × (T − T<sub>d</sub>) &nbsp;·&nbsp; Γ<sub>m</sub> = g(1 + Lr/(R<sub>d</sub>T)) / (c<sub>p</sub> + L²r/(R<sub>v</sub>T²))",
      "formulaNote": "L = 2,501 × 10⁶ J/kg buharlaşma ısısı. Espy kuralı olağan koşullarda yaklaşık %1 içinde tutar.",
      "more": "Çiğ noktası, bulut tabanı ve nemli adyabat",
      "further": [
        "Havadaki su buharı ölçüsü olan <strong>karışım oranı</strong> r, kuru yükselişte korunur; ama doyma buhar basıncı sıcaklıkla üstel düştüğü için (Magnus biçimi, Bolton sabitleri) parsel bir yükseklikte doyar: <strong>yükselme yoğuşma düzeyi</strong> (LCL), yani bulut tabanı. Çiğ noktası da yükselirken düşer, ama kilometrede yalnızca 1,8 K kadar. Parsel sıcaklığı 9,77 K/km, çiğ noktası 1,8 K/km düşerse aradaki fark kilometrede 8 K kapanır: 1/(8 K/km) ≈ 125 m/K. Espy kuralının kökü budur. Bulutun içinde yoğuşan su gizli ısı bırakır ve soğuma yavaşlar: <strong>nemli adyabatik oran</strong> sıcak, nemli havada 4 K/km'ye iner, üst troposferin soğuk ve neredeyse kuru havasında 9 K/km'ye yaklaşır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Rüzgâr durunca hava yükselmeyi sürdürür mü?",
      "body": "Aynı yükseklikte parsel ile çevresini karşılaştır. Basınç ve bileşim aynıysa daha sıcak hava daha az yoğundur. Yukarı itilen kuru parsel çevresinden soğuk kalırsa geri dönme eğilimi gösterir. Buna <strong>kararlılık</strong> denir. Sıcak kalırsa yükselişi kendi kendini güçlendirir.",
      "formula": "N² = (g/θ) dθ/dz = (g/T)(Γ<sub>d</sub> − Γ) &nbsp;·&nbsp; periyot 2π/N &nbsp;·&nbsp; CAPE = ∫ b dz (LFC → EL)",
      "formulaNote": "Standart troposferde N ≈ 0,011 s⁻¹, periyot yaklaşık 10 dakika. LFC serbest konveksiyon düzeyi, EL denge düzeyidir.",
      "more": "Kararlılık, Brunt–Väisälä frekansı ve CAPE",
      "further": [
        "Kararlılık bir karşılaştırmadır: itilen parsel kendi adyabatı boyunca soğur, çevre ise ölçülen eğimiyle (Γ). Γ &lt; Γ<sub>m</sub> ise hava <strong>mutlak kararlı</strong>, Γ &gt; Γ<sub>d</sub> ise <strong>mutlak kararsız</strong>, arada <strong>koşullu kararsızdır</strong>: kuru parsel geri döner, doymuş parsel kaçar. Kararlı havada kaldırma ivmesi b = g(θ<sub>p</sub> − θ<sub>ç</sub>)/θ<sub>ç</sub> yer değiştirmeyle orantılıdır, yani parsel bir yay gibi salınır: z'' = −N²(z − z₀). Kararsız havada N² negatiftir ve parsel üstel kaçar. Doymuş parselin çevreden sıcak olduğu bütün katmandaki kaldırma işi <strong>CAPE</strong>'tir; fırtınanın yakıt deposu. Enerjinin tamamı harekete dönseydi yukarı hız √(2·CAPE) olurdu; gerçek akımlar karışım ve su yükü yüzünden daha yavaştır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Havayı yamaca getiren rüzgâr",
      "body": "Aynı yükseklikteki iki noktanın basınçları farklıysa hava alçak basınca doğru ivmelenir. Dünya’nın dönüşü, kuzey yarımkürede hareketin sağa sapmasına yol açar. Bu <strong>Coriolis etkisi</strong> yüzünden geniş alanlarda, yerden yüksekte rüzgâr çoğu zaman eş basınç çizgilerine paralel eser. Yüzeye yakın sürtünme bu dengeyi değiştirir.",
      "formula": "v<sub>g</sub> = |∂p/∂n| / (ρ|f|) &nbsp;·&nbsp; T<sub>e</sub> = 2π/|f| &nbsp;·&nbsp; tan α = k/|f|",
      "formulaNote": "Ekvatorda f = 0: jeostrofik denge kurulamaz. Model f-düzlemidir; f'nin enlemle değişimi (β etkisi) yoktur.",
      "more": "Dönen çerçevede rüzgâr: Coriolis, jeostrofik denge ve sürtünme",
      "further": [
        "Dünya ile dönen bir çerçevede yatay hareket eden her şey, kuzey yarımkürede hareket yönünün sağına sapar; yerel dönme hızı <strong>Coriolis parametresi</strong> f = 2Ω sin φ'dir (45°'de 1,031 × 10⁻⁴ s⁻¹). Durgun hava basınç gradyanıyla alçağa doğru hızlanmaya başlar, Coriolis onu sağa büker ve sonunda iki kuvvet dengelenir: <strong>jeostrofik rüzgâr</strong> izobarlara paralel eser, alçak basınç solda kalır (Buys Ballot). Hava bu dengeye doğrudan oturmaz; çevresinde 2π/|f| periyotla bir <strong>eylemsizlik çemberi</strong> çizer. Hareket denklemlerini karmaşık hız w = u + iv ile yazınca dw/dt = ia − (k + if)w çıkar; çözüm üstel olarak sönen bir dönmedir. Yere yakın sürtünme (−kv) hızı düşürür, Coriolis zayıflar ve rüzgâr izobarları tan α = k/|f| açısıyla keserek alçağa akar: alçak basınçta hava toplanır, yükselir, bulut olur."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#yamac-bulutu-atolyesi'>iki günden hangisinde yamaçta bulut oluşacağını tahmin et</a>. Sonra dağdaki havayı dört açıdan incele. Her deneyde bir ölçüm seçip ilk beklentinle karşılaştır.",
    "experiments": [
      {
        "title": "Dağda kaynayan su",
        "predict": "5 km yüksekte havayı her yerde 288 K sayarsak basıncı 559,9 hPa buluyoruz. Yükseklikle soğuyan bir atmosferde basınç hangi yönde değişir? Bu fark tenceredeki suya nasıl yansır?",
        "do": "Basınç ve yükseklik bölümünde 5 km’deki iki modeli karşılaştır. Ardından 11 km düğmesine bas. Basınç farkı büyüdüğünde kaynama noktaları birbirine yaklaşıyor mu?",
        "observe": "5 km’de standart model 540,2 hPa ve 82,9 °C veriyor. Sabit sıcaklık varsayımında 559,9 hPa ve 83,8 °C buluyorsun. 11 km’de kaynama sıcaklıkları 61,7 °C ve 66,2 °C. Aralarındaki fark 0,9 °C’den 4,5 °C’ye çıktı.",
        "explain": "Soğuk hava aynı basınçta daha yoğundur. Yukarı çıktıkça basınç daha hızlı düşer. Su buharının basıncı tencerenin üzerindeki hava basıncına ulaştığında kaynama başlar. Dış basınç azalınca bu eşiğe daha az ısıtarak ulaşırsın.",
        "id": "deney-tek-sicaklik-neden-yetmez"
      },
      {
        "title": "Öbür yamaçta neden daha sıcak?",
        "predict": "15 °C sıcaklıkta ve %80 bağıl nemde yola çıkan hava 3.000 m yükselip öbür yamaçtan aşağı iniyor. Başlangıç düzeyine döndüğünde yine 15 °C olacağını düşünüyor musun? Hangi koşulda bu mümkün?",
        "do": "İkinci deneyde Föhn düğmesini kullan. Havanın ilk doyduğu yüksekliği ve karşı yamaçtaki son sıcaklığı oku. Ardından Kuru öğle seçeneğinde bulut tabanının zirveye göre yerini incele.",
        "observe": "İlk koşuda bulut tabanı 429 m. Zirveye kadar her kilogram kuru hava başına yaklaşık 4,3 gram su ayrılıyor. Hava öbür yamacın dibine 26,3 °C’de ulaşıyor. Kuru öğle koşulunda doyma düzeyi 3.252 m’de, zirvenin üstünde. Gidiş dönüşte net sıcaklık değişimi sıfıra yakın.",
        "explain": "İlk koşuda yoğuşma, yükselen havanın soğumasını yavaşlattı. Su yağışla ayrıldığından inişte yeniden buharlaşmadı. Alçalan hava kuru oranda ısındı. İkinci koşuda iki yol boyunca da kuru oran geçerliydi. Gerçek föhn olaylarında üst düzeylerden inen sıcak hava da rol oynayabilir.",
        "id": "deney-fohn-ruzgar-altindaki-sicak-ruzgar"
      },
      {
        "title": "Yukarı itilen parsel geri döner mi?",
        "predict": "Çevrenin sıcaklığı yukarı doğru artıyorsa kısa bir yükselişin ardından kuru parseli geri çeken etki nasıl değişir? İki salınım arasındaki süreyi neye bakarak karşılaştırırsın?",
        "do": "Kararlılık bölümünde Standart ve Yer inversiyonu ayarlarını sırayla seç. Salınım sürelerini kaydet. Süper adyabatik ayarına geçip periyot kutusunun başlığına bak.",
        "observe": "Standart profilde tam salınım 9,70 dakika, sıcaklığın yukarı doğru arttığı alt katmanda 4,21 dakika sürüyor. Üçüncü profilde küçük sapmalar ilk anda büyüyor. Gösterge büyüme hızını veriyor.",
        "explain": "Terselmede yükselen parsel soğurken girdiği çevre daha sıcaktır. Geri döndüren kuvvet güçlenir ve süre kısalır. Çevre parselden daha hızlı soğuduğunda ise yukarı itilen parsel daha sıcak kalır ve ilk anda yükselmeyi sürdürür.",
        "id": "deney-kararli-hava-yaylanir-kararsiz-hava-kacar"
      },
      {
        "title": "Rüzgâr eş basınç çizgilerini nasıl keser?",
        "predict": "45° kuzeyde alçak basınç kuzeyde kalsın. Rüzgârın eş basınç çizgileriyle yaptığı açı, yüzey sürtünmesini eklediğinde büyür mü? Yönünü hangi kuvvet belirler?",
        "do": "Son deneyde sürtünmesiz koşuldaki ortalama rüzgârı oku. Sürtünmeli yüzey düğmesine bas. Hız ve kesme açısını ilk değerlerle karşılaştır.",
        "observe": "Sürtünmesiz durumda ortalama rüzgâr doğuya, eş basınç çizgilerine paralel esiyor. Hız 7,92 m/s. Sürtünme eklendiğinde hız 5,68 m/s’ye iniyor ve rüzgâr çizgileri alçağa doğru yaklaşık 44° açıyla kesiyor.",
        "explain": "Sürtünme rüzgârı yavaşlatır. Hız azaldığında Coriolis ivmesi de azalır. Yeni dengede basınç farkının etkisini hem sürtünme hem Coriolis karşılar ve akışın alçağa doğru bir bileşeni olur.",
        "id": "deney-ruzgar-alcaga-neden-esmez"
      }
    ]
  },
  "wow": [
    {
      "title": "İki dakikada 27 derece",
      "body": "22 Ocak 1943 sabahı 7.32'de Güney Dakota'nın Spearfish kasabasında sıcaklık iki dakikada −20 °C'den 7 °C'ye çıktı, aynı gün 27 dakikada 32 derece geri düştü. ABD Ulusal Hava Servisi bunu Black Hills'in yamaçlarında gelgit gibi ileri geri kayan bir cepheye bağlar: tepeler ılık Pasifik havasının içinde kalırken ovada sığ ve dondurucu bir Arktik hava gölü vardı ve sınır kasabanın üstünden gidip geldi. Saf bir föhn rekoru Montana'dan gelir: 14–15 Ocak 1972'de Loma'da bir chinook (Kuzey Amerika'nın föhnu) sıcaklığı 24 saatte −48 °C'den 9 °C'ye, 57 derece çıkardı; bu ABD'nin resmî ulusal rekorudur."
    },
    {
      "title": "Hava sütununun yarısı nerede kalır?",
      "body": "Basınç, üstteki havanın ağırlığı olduğu için p/p₀ oranı aynı zamanda üstte kalan hava kütlesinin payıdır. Standart atmosferde basınç 5,477 km'de yarıya iner: havanın yarısı bu yüksekliğin altındadır. Everest'in zirvesine yakın 8,8 km'de basınç 316,7 hPa'dır; bir dağcının altında havanın üçte ikisinden fazlası kalmıştır ve sayfanın sabit ΔH'li Clausius–Clapeyron hesabına göre su 69,6 °C'de kaynar (buhar tabloları yaklaşık 70,3 °C verir)."
    },
    {
      "title": "Elle yapılan ilk hava tahmini",
      "body": "Lewis Fry Richardson, Birinci Dünya Savaşı'nda bir ambulans biriminde görevliyken 20 Mayıs 1910 havasının altı saatlik tahminini kâğıt kalemle hesapladı. Sonuç altı saatte 145 hPa'lık bir basınç artışıydı; gerçekte basınç neredeyse hiç değişmemişti. Onlarca yıl sonra Peter Lynch hatanın yöntemde değil, başlangıç verilerinin yumuşatılmamasında olduğunu gösterdi: yumuşatılmış verilerle Richardson'ın hesabı büyük ölçüde doğru çıkıyor."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı yükseklikte iki sıcaklık",
      "example": "Deniz düzeyinde hem çevre hem kuru hava paketi 20 °C. Çevre sıcaklığı her kilometrede 6,5 °C düşüyor. Hava paketini bir kilometre yükseltip orada serbest bırakıyorsun.",
      "prompt": "Çevreyle paketin sıcaklığı nasıl karşılaştırılır? Paketin aşağı yönelmesini beklemek için hangi varsayıma ihtiyacın var?",
      "model": "Çevre 13,5 °C, paket 10,2 °C. Aynı düzeyde basınçlarının eşit, bileşimlerinin aynı olduğunu varsayarsak daha soğuk paket daha yoğundur. Paket durgun bırakıldığında ağırlığı kaldırma kuvvetinden büyük olur. İlk ivmesi aşağı yönelir."
    }
  ],
  "worked": {
    "title": "Geçidi bulut örter mi?",
    "prompt": "Geçit vadiden 1.250 m yukarıda. Vadi sıcaklığı 22 °C, çiğ noktası 14 °C. Hava çevresiyle karışmadan geçide yükseliyor. Buluta varmadan kaç metre yol alır? İlk damla oluşurken havanın sıcaklığı yaklaşık kaç derecedir?",
    "steps": [
      "Vadide hava ile çiğ noktası arasında 22 − 14 = 8 °C fark var. Hava yükselirken iki sıcaklık da düşüyor.",
      "Fark her kilometrede yaklaşık 8 °C kapanır. Bir derecelik fark için 1.000 ÷ 8 = 125 m gerekir. Sekiz derece için 8 × 125 = 1.000 m yükselmek yeter.",
      "İlk kilometrede hava yaklaşık 9,8 °C soğur. Böylece 22 − 9,8 = 12,2 °C bulursun. Çiğ noktası da yaklaşık 12 °C’ye iner. Küçük fark, soğuma hızlarını yuvarlamamızdan kaynaklanıyor.",
      "Geçit, tahmini bulut tabanından 1.250 − 1.000 = 250 m yukarıda. Yoğuşma başladığı için son 250 m’de sıcaklığın ne kadar düşeceğini aynı kuru oranla hesaplayamazsın."
    ],
    "result": "Bu modelde geçide varmadan önce, yaklaşık 1.000 m yükselince ilk damlalar oluşur. Bulut tabanında sıcaklık yaklaşık 12 °C. Bulutun ne kadar yükseleceğini ve yağmur yağıp yağmayacağını bu iki yüzey ölçümünden çıkaramayız."
  },
  "misconceptions": [
    {
      "myth": "Lavabo ve klozet suyu kuzey yarımkürede bir yöne, güneyde öbür yöne döner; bunu Coriolis belirler.",
      "truth": "Coriolis ivmesi hızın f katıdır ve f ≈ 10⁻⁴ s⁻¹'dir. 30 cm'lik bir lavaboda 0,1 m/s'lik akış için Rossby sayısı U/(fL) ≈ 0,1/(10⁻⁴ × 0,3) ≈ 3000'dir: dönmenin etkisi kabın biçimi, giderin konumu ve suyun ilk hareketi yanında binlerce kat küçüktür. Ascher Shapiro 1962'de MIT'te 2 metrelik bir havuzu bir gün dinlendirdikten sonra boşaltınca tutarlı bir saat yönü tersi dönüş görebildi; Coriolis ivmesi orada yerçekiminin yaklaşık 3 × 10⁻⁷'si kadardı; Trefethen'in ekibi Sidney'de saat yönünde dönüş buldu. Coriolis ancak yüzlerce kilometrelik akımlarda belirleyicidir."
    },
    {
      "myth": "Rüzgâr yüksek basınçtan alçak basınca dosdoğru eser.",
      "truth": "Yerden yüksekte rüzgâr izobarlara neredeyse paraleldir: basınç kuvvetini Coriolis dengeler ve alçak basınç (kuzeyde) rüzgârı arkana aldığında solunda kalır. Alçağa doğru akış yalnız yere yakın sürtünme katmanında, izobarları bir açıyla keserek olur. Sayfada sürtünmesiz kesme açısı 0,00°, \"Sürtünmeli yüzey\" ile 44,12°'dir."
    },
    {
      "myth": "Dağların tepesi soğuktur, çünkü Güneş'in ısıttığı yerden uzaktır ya da ince hava ısıyı tutamaz.",
      "truth": "Yükselen hava genleşir ve çevresini iterken iç enerjisini harcar: kuru hava kilometrede 9,77 K soğur. Aynı hava yeniden alçaldığında sıkışır ve aynı oranda ısınır; föhn bunun gösterisidir. Troposferin ortalama 6,5 K/km'lik soğuması da buradan çıkar: yerden ısınan hava konveksiyonla yükselip karışır, ışınım soğutur ve nemli konveksiyon eğimi kuru orandan aşağıda tutar."
    },
    {
      "myth": "Bulut tabanı, havanın soğuyup buharı tutamadığı rastgele bir yüksekliktir.",
      "truth": "Bulut tabanı, hava iyi karışmışsa yüzeydeki sıcaklık ve çiğ noktasından iyi bir yaklaşıkla hesaplanır: fark her kilometrede yaklaşık 8 K kapanır, bu yüzden z ≈ 125 m × (T − T<sub>d</sub>). Yaz öğleden sonralarında kümülüs bulutlarının düz ve aynı yükseklikte tabanları bundandır. Sayfanın varsayılanında parsel tümlemesi 1394 m, Espy kuralı 1392 m verir."
    }
  ],
  "glossary": [
    {
      "term": "Hidrostatik denge",
      "definition": "Bir hava diliminin ağırlığının altındaki ve üstündeki basınç farkıyla tam karşılanması, dp/dz = −ρg."
    },
    {
      "term": "Ölçek yüksekliği (H)",
      "definition": "İzotermal bir atmosferde basıncın e katı azaldığı yükseklik, H = R*T/(Mg); 288 K için yaklaşık 8,4 km."
    },
    {
      "term": "Kuru adyabatik oran (Γ<sub>d</sub>)",
      "definition": "Doymamış bir parselin ısı alışverişi olmadan yükselirken soğuma hızı, g/c<sub>p</sub> ≈ 9,77 K/km."
    },
    {
      "term": "Çiğ noktası (T<sub>d</sub>)",
      "definition": "Havadaki buhar miktarı değişmeden soğutulursa havanın doyduğu sıcaklık."
    },
    {
      "term": "Yükselme yoğuşma düzeyi (LCL)",
      "definition": "Yükselen parselin doyduğu ve bulut tabanının oluştuğu yükseklik."
    },
    {
      "term": "Potansiyel sıcaklık (θ)",
      "definition": "Parsel kuru adyabatik olarak 1000 hPa'ya getirilseydi sahip olacağı sıcaklık; kuru adyabatik süreçte korunur."
    },
    {
      "term": "CAPE",
      "definition": "Konvektif kullanılabilir potansiyel enerji: serbest konveksiyon düzeyinden denge düzeyine kadar parselin kaldırma ivmesinin yükseklikçe tümlevi, J/kg."
    },
    {
      "term": "Jeostrofik rüzgâr",
      "definition": "Basınç gradyanı kuvveti ile Coriolis kuvvetinin dengelendiği, izobarlara paralel esen rüzgâr, v<sub>g</sub> = |∂p/∂n|/(ρ|f|)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede bu konu birkaç kural olarak öğrenilir: yükseldikçe hava soğur, alçak basınçta yağmur yağar. Üniversitede (<strong>Termodinamik</strong>, <strong>Atmosfer Fiziği</strong> ve <strong>Dinamik Meteoroloji</strong> derslerinde) aynı kurallar türetilir: birinci yasa ve hidrostatik dengeden Γ<sub>d</sub> = g/c<sub>p</sub>, Clausius–Clapeyron'dan doyma buhar basıncı ve nemli adyabat, küçük yer değiştirme analizinden Brunt–Väisälä frekansı. Bu sayfanın parseli basınç koordinatında RK4 ile ilerletmesi, meteorolojinin neden yükseklik yerine basıncı dikey eksen seçtiğini de gösterir: denklemler orada sadeleşir ve skew-T, tefigram gibi termodinamik diyagramlar bu seçimin ürünüdür.",
      "Dördüncü sekmenin denklemleri, <strong>Akışkanlar Mekaniği</strong>'nin Navier–Stokes denklemlerinin dönen çerçevedeki, yatay ve sürtünmesi basitleştirilmiş biçimidir. Ölçek analizi bir adım daha atar: Rossby sayısı U/(fL) küçükken jeostrofik denge baskındır, bu da büyük ölçekli havanın neden yarı-jeostrofik kuramla anlatılabildiğini açıklar. f'nin enlemle değişimi (β etkisi) eklendiğinde Rossby dalgaları, yatay sıcaklık farkları eklendiğinde termal rüzgâr ve barotropik-baroklinik kararsızlık, yani orta enlem siklonlarının doğuşu gelir. Bugünkü sayısal hava tahmini bu denklemleri Richardson'ın hayal ettiği gibi bir ızgarada çözer."
    ],
    "topics": [
      "Atmosfer termodinamiği",
      "Clausius–Clapeyron ve nem",
      "Termodinamik diyagramlar (skew-T)",
      "Dönen çerçevede dinamik",
      "Rossby sayısı ve ölçek analizi",
      "Yarı-jeostrofik kuram",
      "Sayısal hava tahmini"
    ]
  },
  "quiz": [
    {
      "question": "Bir litre doymamış hava yalıtılmış, esnek bir zar içinde yükseliyor. İçeride neden soğuma ölçebilirsin?",
      "options": [
        "Genleşen hava çevresini iterken iş yapar.",
        "Basınç düşünce hava hemen yoğuşur.",
        "Zarın içinden soğuk hava girer."
      ],
      "answer": 0,
      "explanation": "Dışarıya ısı aktarmadan da iş yapmak için iç enerji harcanabilir. Soğuma için yoğuşma gerekmez."
    },
    {
      "question": "Vadi sıcaklığı 20 °C iken çiğ noktası 10 °C’den 14 °C’ye çıkıyor. Aynı modelde bulut tabanı nasıl yer değiştirir?",
      "options": [
        "500 m yükselir.",
        "500 m alçalır.",
        "Aynı kalır."
      ],
      "answer": 1,
      "explanation": "Başlangıç farkı 10 °C’den 6 °C’ye iner. Doygunluk için 4 × 125 = 500 m daha az yükselmek yeterlidir."
    },
    {
      "question": "Yükselttikten sonra durgun bıraktığın kuru bir parsel 11 °C, çevresi 14 °C. Basınç ve bileşim aynı. İlk hareketi ne yöndedir?",
      "options": [
        "Yukarı",
        "Dengede kalır",
        "Aşağı"
      ],
      "answer": 2,
      "explanation": "Çevresinden soğuk olduğu için daha yoğundur. Ağırlığı, çevresindeki havanın sağladığı kaldırma kuvvetini aşar."
    }
  ],
  "next": [
    {
      "href": "basinc.html",
      "title": "Basınç: Hidrostatik, Pascal İlkesi ve Hidrolik",
      "why": "Hidrostatik basıncın sıvıdaki hâli, U-tüpü manometre ve kendi \"Barometre ve yükseklik\" sekmesi: buradaki dp = −ρg dz'nin temeli."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Adyabatik genleşme ve sıkışmayı PV diyagramında iş ve ısıyla izle; kuru adyabatik oranın arkasındaki birinci yasa."
    },
    {
      "href": "iklim-ve-sera-etkisi.html",
      "title": "İklim ve Sera Etkisi: Enerji Dengesi, Zorlama ve Geri Beslemeler",
      "why": "Havadan iklime: Dünya'nın enerji dengesi, katmanlı atmosferin ışınımı ve sıcaklığı belirleyen geri beslemeler."
    },
    {
      "href": "okyanus-ve-gelgitler.html",
      "title": "Okyanus ve Gelgitler: Gelgit Kuvveti, Deniz Suyu ve Dalgalar",
      "why": "Atmosferin akışkan kardeşi: tuzluluk ve sıcaklıkla değişen deniz suyu yoğunluğu, gelgit kuvveti ve derin ile sığ su dalgaları."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Barometer",
      "url": "https://en.wikipedia.org/wiki/Barometer",
      "note": "Berti'nin su sütunu, Torricelli'nin cıva barometresi (1643/1644 tartışması) ve Pascal ile Périer'nin 1648 Puy de Dôme deneyi (İngilizce)."
    },
    {
      "title": "Wikipedia · Lifted condensation level",
      "url": "https://en.wikipedia.org/wiki/Lifted_condensation_level",
      "note": "Bulut tabanı, Espy'nin 125 m/K yaklaşımı ve kökeni, doğruluğu (İngilizce)."
    },
    {
      "title": "Wikipedia · Coriolis force",
      "url": "https://en.wikipedia.org/wiki/Coriolis_force",
      "note": "Coriolis'in 1835 makalesi, Ferrel'in 1856 dolaşım modeli, Buys Ballot kuralı ve lavabo efsanesi: Shapiro ve Trefethen deneyleri (İngilizce)."
    },
    {
      "title": "NWS Rapid City · The Black Hills Remarkable Temperature Change of January 22, 1943",
      "url": "https://www.weather.gov/unr/1943-01-22",
      "note": "ABD Ulusal Hava Servisi: Spearfish'teki iki dakikalık 27 derecelik sıçrama ve Black Hills yamaçlarında gidip gelen Arktik cephe (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yamaçta bulut nerede başlar?",
    "intro": "Sabah vadide sis yok. Öğleye doğru dağın yalnız üst kısmı beyaza bürünüyor. Rüzgârın yamaç boyunca taşıdığı bir litre havayı izle. Önce su buharını hesaba katmadan sıcaklığın neden düştüğünü bul.",
    "lens": "Başlangıç sıcaklığını seç. Ölçekte yarı yola geldiğinde termometreyi ilk çizgiyle karşılaştır. O sırada bir litrelik hava ne kadar yer kaplıyor?",
    "practice": "Bulutun alt sınırını bul",
    "takeaway": "Bir hava paketini yükselttiğinde basınç düşüyor. Paket genleşirken iş yapıyor ve soğuyor. Başlangıç sıcaklığı ile çiğ noktası arasındaki fark, doyuma ulaşmak için ne kadar yükselmesi gerektiğine dair ilk ipucun. Dağın yüksekliği bu mesafeye yetiyor mu?"
  }
};
