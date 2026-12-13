window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makine-muhendisligi"] = {
  "predict": "Kütlenin en büyük sapması mavi kızağın en büyük sapmasının ne kadarı olur?",
  "transfer": {
    "prompt": "Bir oyuncakta 12 dişi olan bir çark, 36 dişi olan başka bir çarkı döndürüyor. Küçük çark dakikada 90 tur atarsa büyük çarkın hızı ve ideal durumda torku nasıl değişir?",
    "answer": "Küçük çark üç turda 36 dişi geçirir, büyük çark bu sırada bir tur atar. Çıkış hızı dakikada 30 turdur. Kayıp yoksa güç korunduğundan çıkış torku giriş torkunun üç katına çıkar."
  },
  slug: "makine-muhendisligi",
  title: "Makine Mühendisliği: Çevrim, Dişli, Titreşim ve Isı",
  field: "Mühendislik",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Gaz türbininde verim neden sıcaklığa değil basınç oranına bakar, yay titreşimi ne zaman keser, beş santim köpük neden tuğla duvardan çok yalıtır? Dört deneyde önce ölç, sonra formülle karşılaştır.",
  hook:
    "Bir makineyi taşıyan kızak titreşiyor. Aradaki yayın makineyi koruyacağını düşünüyorsun. Kızak ağır ağır sallanırken makinenin daha da geniş bir aralıkta gidip geldiğini görürsen şaşırır mısın? Aynı düzeneği bu kez daha hızlı salladığında ne beklerdin?",
  bigIdea:
    "Titreşimin ne kadarının makineye geçtiğini görmek için iki hareketi aynı ölçekte izle. Denge konumundan en büyük uzaklığa <strong>genlik</strong> denir. Kütlenin genliğini kızağın genliğine böldüğünde elde ettiğin oran, uyarım frekansına ve sistemin ne kadar sönümlü olduğuna bağlıdır.",
  story: [
    "Makineler mühendislikten eskidir. 1206'da Diyarbakır'daki Artuklu sarayında İsmail el-Cezerî, su kaldıran pompalar, su saatleri ve kendi kendine çalan müzik düzenekleri çizdiği kitabını tamamladı; pompalarından birinde dönme hareketini gidip gelmeye çeviren krank-biyel düzeneği vardır, yani bugün her pistonlu motorda çalışan düzeneğin erken ve iyi belgelenmiş bir örneği. Ama mesleğe adını ve ölçüsünü buhar verdi. 1765'te Glasgow Üniversitesi'nin alet yapımcısı James Watt, Newcomen'in buhar makinesinin her darbede silindiri soğutup yeniden ısıtarak kömürü boşa yaktığını fark etti; buharı ayrı bir kapta yoğuşturan <strong>ayrı kondansör</strong> fikrini 1769'da patentledi. Kayıtlara göre yeni makine aynı iş için kömürün yaklaşık dörtte birini yakıyordu. Watt makinesini satabilmek için bir ölçüye ihtiyaç duydu ve bir değirmen atının dakikada 33 000 foot-pound iş yaptığını kabul etti: <strong>beygir gücü</strong> böyle doğdu. 1847'de Birmingham'da, demiryolu öncüsü George Stephenson'ın başkanlığında Makine Mühendisleri Kurumu (IMechE) kurulduğunda meslek artık kendi adını taşıyordu.",
    "Buhar makinesi çalışıyordu ama verimin nereye kadar yükseltilebileceğini kimse bilmiyordu. 1824'te 28 yaşındaki Fransız subay Sadi Carnot, <em>Ateşin Hareket Ettirici Gücü Üzerine Düşünceler</em> adlı ince kitabında bütün ısı makinelerinin ortak sınırını buldu: en yüksek verim, makinenin malzemesine ya da içindeki akışkana değil, yalnızca sıcak ve soğuk kaynağın sıcaklıklarına bağlıdır. Kitap neredeyse hiç okunmadı; Carnot 1832'de kolera salgınında 36 yaşında öldü. Fikir, Clapeyron, Kelvin ve Clausius onu yeniden ele alınca termodinamiğin ikinci yasasına dönüştü. Mühendisler ise bu tavana yaklaşmanın yolunu aradı. 1876'da Nikolaus Otto, Köln'ün Deutz semtinde, benzinli motorların bugün de kullandığı dört zamanlı çevrimi çalıştırdı. Rudolf Diesel, yakıtı bujiyle değil sıkıştırılmış havanın sıcaklığıyla tutuşturan motoru için 1892'de patent başvurusu yaptı; Augsburg'da 1897'de sınanan motoru yaklaşık yüzde 26 verime ulaştı; bu, o günün buhar makinelerinin epeyce üstündeydi. Gaz türbininin çevrimi ise George Brayton'ın adını taşır: Amerikalı mühendis, pistonlu bir kompresörle pistonlu bir genleştiriciyi birleştiren <em>Ready Motor</em>'u için 1872'de patent başvurusu yaptı; aynı çevrimi kullanan, kompresörlü ve türbinli bir makineyi İngiliz John Barber daha 1791'de patentlemişti. Sayfanın ilk sekmesi bu çevrimi merkeze alır; Otto ile Diesel karşılaştırma için yanında durur.",
    "Bir kirişin ne zaman kırılacağı sorusu da bir fizikçinin elinden çıktı. 1638'de ev hapsindeki Galileo, <em>İki Yeni Bilim</em>'de duvara gömülü bir kirişin ucuna asılan ağırlığı hesaplamaya çalıştı ve doğru şeyi gördü: dayanım kesitin genişliğiyle doğru orantılı, yüksekliğinin ise karesiyle büyür. Yine de bugünkü elastik kurama göre sayıyı üç kat fazla buldu, çünkü kirişin alt kenarı etrafında bir menteşe gibi döndüğünü varsaymıştı; gerçekte kesitin ortasında ne gerilen ne sıkışan bir <strong>tarafsız eksen</strong> vardır. Hatayı 1713'te Antoine Parent, sonra 1773'te Coulomb düzeltti; 1826'da Paris'te Navier'nin ders notları formülü bugünkü biçimine kavuşturdu. Formül köprüleri kurdu ama mühendislik, hatalarından da öğrendi: 1 Temmuz 1940'ta açılan Tacoma Narrows Köprüsü, 7 Kasım'da saatte yaklaşık 65 kilometrelik bir rüzgârda burula burula parçalandı. 853 metrelik ana açıklık durağan yük hesabından geçmişti; onu yıkan, tabliyenin hareketinin rüzgârdan enerji çekerek kendi kendini büyüttüğü burulma salınımıydı (aeroelastik çırpınma). Birçok ders kitabı olayı basit rezonans diye anlatır; gerçeği daha incedir ve o günden beri her uzun köprünün kesiti rüzgâr tünelinde sınanır. Sayfanın üçüncü sekmesi bu hikâyenin çok daha yalın bir kuzenini ölçer: tek kütle, tek yay ve altında titreşen bir zemin.",
    "Akışkanlar en son hizaya girdi. 1883'te Manchester'da Osborne Reynolds, cam bir borudan akan suya ince bir boya şeridi bıraktı: yavaş akışta şerit dümdüz gitti, hız arttıkça bir noktadan sonra dağılıp bütün boruyu boyadı. Düzenliden karmaşığa geçişi tek bir boyutsuz sayı belirliyordu; o sayıya 1908'de Arnold Sommerfeld, Reynolds'ın adını verdi. 1904'te Heidelberg'deki matematik kongresinde Ludwig Prandtl, akışkanın yüzeye yapışan incecik katmanını, <strong>sınır tabakayı</strong> tanıttı; birkaç sayfalık bildiri, sürüklemenin ve akışın yüzeyden ayrılmasının kuramını başlattı. Bugün bir makine mühendisi bu dört yüzyıllık mirası bir bilgisayarda birleştirir: kirişi binlerce küçük parçaya böler, motoru çevrim çevrim benzetir, havayı Navier-Stokes denklemleriyle hücre hücre çözer. Sayfadaki dört sekme bu mirastan dört deney seçer: çevrim, dişli, titreşim ve ısı. Kiriş, denge ve akış için sitenin kendi laboratuvarları var; bağlantıları defterin sonunda.",
  ],
  core: [
    {
      heading: "Verimin tavanı ve Brayton çevrimi",
      body:
        "Her ısı makinesi sıcak kaynaktan Q<sub>H</sub> ısısı alır, bir kısmını işe çevirir, kalanını soğuk kaynağa atar; verim, işin alınan ısıya oranıdır. Carnot'nun keşfi bu oranın 1 − T<sub>L</sub>/T<sub>H</sub>'yi asla geçemeyeceğidir. Gaz türbininin ideal çevrimi (<strong>Brayton</strong>) dört adımdır: kompresör havayı ısı alışverişsiz ve tersinir (<strong>izentropik</strong>) biçimde sıkıştırır (1→2), yanma odası sabit basınçta ısı verir (2→3), türbin izentropik genişletir (3→4), egzoz sabit basınçta ısı atar (4→1). İzentropik adımda T·P<sup>−(k−1)/k</sup> sabit kaldığından T₂/T₁ = T₃/T₄ = τ = r<sub>p</sub><sup>(k−1)/k</sup> olur. Alınan ısı c<sub>p</sub>·(T₃ − T₂), atılan c<sub>p</sub>·(T₄ − T₁); oranları 1/τ çıkar ve T<sub>maks</sub> sadeleşir: verim yalnız basınç oranına bakar. Sayfanın açılış ayarında r<sub>p</sub> = 10 için τ = 1,931 ve verim 48,21 %; Carnot tavanı 78,57 %. Fark çevrimin biçimindedir: ısı tek sıcaklıkta değil, 579 K'den 1400 K'e uzanan bir aralıkta alınır; T–s diyagramındaki eğri bu yüzden kesikli Carnot dikdörtgenini dolduramaz. Net iş ise T<sub>maks</sub>'a bağlıdır ve r<sub>p</sub> = (T₃/T₁)<sup>k/(2(k−1))</sup> = 14,8 dolayında tepe yapar; tam o noktada T₂ = T₄ olur.",
      formula: "η = 1 − Q<sub>L</sub>/Q<sub>H</sub> ≤ 1 − T<sub>L</sub>/T<sub>H</sub>;  Brayton: η = 1 − r<sub>p</sub><sup>−(k−1)/k</sup> = 1 − T₁/T₂",
      formulaNote: "Sıcaklıklar kelvin. Brayton formülü ideal gaz, sabit k = 1,4, tersinir kompresör ve türbin, sıfır basınç kaybı varsayar (soğuk hava standardı; sayfadaki hava değerleri öğretim değeridir). Gerçekte k sıcaklıkla düştüğü için bu verim iyimserdir.",
    },
    {
      heading: "Geri iş oranı: kayıplar neden bu kadar pahalı?",
      body:
        "Türbinin ürettiği işin kompresöre geri dönen payına <strong>geri iş oranı</strong> denir. İdeal çevrimde w<sub>k</sub>/w<sub>t</sub> = T₁·τ/T₃ çıkar; açılış ayarında 41,4 %. Gerçek makinede kompresör ideal işin 1/η<sub>k</sub> katını ister, türbin ideal işin ancak η<sub>t</sub> katını verir; bu iki sayıya <strong>izentropik verim</strong> denir. Net iş iki büyük sayının farkı olduğundan küçük kayıplar büyük iz bırakır: η<sub>k</sub> = 85 %, η<sub>t</sub> = 88 % ile kompresör işi 280,5'ten 330,0 kJ/kg'a çıkar (yaklaşık yüzde 18), türbin işi 677,9'dan 596,6'ya iner (yüzde 12), ama net iş 397,4'ten 266,6 kJ/kg'a, yani üçte bir oranında düşer; verim yüzde 48,21'den yüzde 34,40'a iner. Artık T<sub>maks</sub> sadeleşmez: türbin girişini ısıtmak geri iş oranını küçültür ve verimi de yükseltir. <strong>Rejeneratör</strong> başka bir kapıyı açar: egzoz (T₄) kompresör çıkışından (T₂) sıcaksa, o ısıyla hava yanma odasına girmeden ön ısıtılır, T<sub>x</sub> = T₂ + ε·(T₄ − T₂). İş değişmez, dışarıdan verilecek ısı azalır. Yalnız düşük basınç oranında işe yarar: r<sub>p</sub> büyüdükçe T₂ yükselir, T₄ düşer ve geri kazanılacak ısı kalmaz.",
      formula: "T₂ = T₁ + T₁·(τ − 1)/η<sub>k</sub>;  T₄ = T₃ − η<sub>t</sub>·T₃·(1 − 1/τ);  w<sub>k</sub>/w<sub>t</sub> = T₁·τ / (η<sub>k</sub>·η<sub>t</sub>·T₃)",
      formulaNote: "τ = r<sub>p</sub><sup>(k−1)/k</sup>. Kayıplı adım P–v'de kesikli çizilir: ara hâller denge hâli olmadığından eğrinin altındaki alan artık işi vermez (Gerçekçi türbin ayarında alan 417,5, gerçek net iş 266,6 kJ/kg). İş, köşe sıcaklıklarının enerji dengesinden okunur.",
    },
    {
      heading: "Dişli: bir diş geçerse karşıdan da bir diş geçer",
      body:
        "Kavrama noktasında iki dişlinin çevre hızı eşittir; bu yüzden devirler diş sayılarıyla ters orantılıdır: n₁·z₁ = n₂·z₂. Kademeler art arda bağlanınca oranlar çarpılır. Açılıştaki zincirde (60/20)·(72/18) = 12: 1500 dev/dk giren mil 125 dev/dk çıkar. Güç tork ile açısal hızın çarpımıdır; 5 kW ve 1500 dev/dk (157,08 rad/s) için giriş torku 5000/157,08 = 31,83 N·m'dir. Hız 12 kat düşerken tork en fazla 12 kat artar; her kavrama gücün bir kısmını ısıya çevirir. Kavrama başına 98 % verimle çıkış torku 31,831 × 12 × 0,98² = 366,85 N·m, çıkış gücü 4,802 kW olur. Her dış kavrama dönüş yönünü çevirir; çift sayıda kavrama girişle aynı yönü verir. <strong>Planet dişlide</strong> eksenlerden biri de döner: planetleri taşıyan kolla birlikte dönen bir gözlemci sıradan bir dişli zinciri görür ve Willis denklemi bunu yazar. Eş eksenlilik z<sub>ç</sub> = z<sub>g</sub> + 2·z<sub>p</sub> ister. Güneş 30, planet 15, çember 60 dişken çember sabit tutulursa n<sub>g</sub>/n<sub>t</sub> = 1 + z<sub>ç</sub>/z<sub>g</sub> = 3; taşıyıcı sabitse oran −2; güneş sabitse 0,6667, yani düzenek hız artırır. Aynı üç dişli, hangisini tuttuğuna göre üç ayrı makinedir.",
      formula: "i = n<sub>giriş</sub>/n<sub>çıkış</sub> = Π (z<sub>döndürülen</sub>/z<sub>döndüren</sub>);  T<sub>çıkış</sub> = T<sub>giriş</sub>·i·η<sup>N</sup>;  (n<sub>g</sub> − n<sub>t</sub>)/(n<sub>ç</sub> − n<sub>t</sub>) = −z<sub>ç</sub>/z<sub>g</sub>",
      formulaNote: "N kavrama sayısı, η kavrama başına verim (sayfada yükten ve hızdan bağımsız tek sayı). g güneş, ç çember, t taşıyıcı. Sayfa dişlileri rijit ve boşluksuz sayar, planet düzeneğinde kayıp almaz; diş dayanımı hesaplanmaz.",
    },
    {
      heading: "İletilebilirlik: yay titreşimi ne zaman keser?",
      body:
        "Bir cihazı yay ve sönümleyici üstüne oturt, zemini y = Y·sin ωt ile titret. Kütlenin denklemi m·x″ = −k·(x − y) − c·(x′ − y′) olur: yay yer değiştirme farkını, sönümleyici hız farkını kütleye taşır. Kalıcı rejimde x de aynı frekansta salınır; genliklerin oranına <strong>iletilebilirlik</strong> (TR = X/Y) denir. Karmaşık genlikle çözünce X/Y = (k + i·c·ω)/(k − m·ω² + i·c·ω) çıkar; frekans oranı r = f/f<sub>n</sub> ve sönüm oranı ζ cinsinden mutlak değeri aşağıdaki formüldür. Üç bölge var. r ≪ 1'de kütle zeminle birlikte gider, TR ≈ 1. r ≈ 1'de rezonans: genliği yalnız sönüm sınırlar, küçük ζ için TR ≈ 1/(2ζ). r = √2'de (1 − r²)² = 1 olur, pay ile payda eşitlenir ve TR sönüm ne olursa olsun 1'dir. Yalıtım ancak r &gt; √2'de başlar; bunun tek yolu doğal frekansı uyarım frekansının epeyce altına çekmek, yani yumuşak yay ya da ağır kütledir. Sönüm iki yüzlüdür: rezonansta tepeyi törpüler, yalıtım bölgesinde ise zeminin hızını kütleye taşıyan ikinci bir yol olduğu için iletimi artırır. Yayın kendi ağırlığı altındaki statik çökmesi δ<sub>st</sub> = m·g/k doğal frekansı doğrudan verir: açılış ayarında 2,452 mm çökme, 10,066 Hz demektir.",
      formula: "TR = √[1 + (2ζr)²] / √[(1 − r²)² + (2ζr)²];  f<sub>n</sub> = (1/2π)·√(k/m) = (1/2π)·√(g/δ<sub>st</sub>)",
      formulaNote: "Tek serbestlik derecesi, doğrusal yay, hıza orantılı (viskoz) sönüm ve rijit zemin için. Dönen dengesizlikte aynı TR, zemine inen kuvvetin dönen kuvvete (F₀ = m₀·e·ω²) oranıdır.",
    },
    {
      heading: "Isı da dirençle karşılaşır: duvar, kanat, Biot sayısı",
      body:
        "Düz bir katmandan iletimle geçen ısı için direnç L/k, yüzeydeki hava filmi için 1/h'dir; seri dirençler toplanır ve ısı akısı q = ΔT/ΣR olur. Sayfanın açılış duvarında (2 cm sıva, 19 cm tuğla, 5 cm EPS, içeride 20 °C, dışarıda −5 °C) dirençler sırasıyla 0,125 (iç film), 0,040, 0,264, 1,429 ve 0,040 (dış film) m²·K/W'tır: toplam 1,897, akı 25/1,897 = 13,176 W/m². Sıcaklık her katmanda direnciyle orantılı düşer; 25 kelvinlik farkın yüzde 75,3'ü beş santimlik köpüğün içindedir. <strong>Yalıtımı kaldır</strong> düğmesi akıyı 53,318 W/m²'ye çıkarır. <strong>Kanat</strong> aynı fikri tersinden kullanır: yüzeyi büyüterek taşınım direncini küçültür, ama ısı uca kadar iletimle taşınmak zorunda olduğundan uç soğur. Enerji dengesi d²θ/dx² = m²·θ verir (θ = T − T<sub>∞</sub>, dairesel çubukta m = √(4h/(k·D))); ucu yalıtılmış kanadın verimi tanh(mL)/(mL)'dir. 5 mm çaplı, 10 cm boyunda alüminyum çubukta m·L = 0,923, verim 78,815 %, atılan ısı 2,3213 W. <strong>Biot sayısı</strong> bir cismin içindeki iletim direncini yüzeyindeki taşınım direncine oranlar. Küçükse (ölçüt Bi &lt; 0,1) cisim neredeyse tek sıcaklıktadır ve soğuması tek bir üstel eğriyle, τ = ρ·c·V/(h·A) zaman sabitiyle yazılabilir; buna <strong>toplu kütle modeli</strong> denir.",
      formula: "q = ΔT/ΣR,  R<sub>iletim</sub> = L/k,  R<sub>taşınım</sub> = 1/h;  η<sub>kanat</sub> = tanh(mL)/(mL);  Bi = h·L<sub>c</sub>/k",
      formulaNote: "Kararlı, tek boyutlu, sabit özellikli model; ışınım ve temas direnci yok, malzeme değerleri öğretim değeridir. Verim formülü yalıtılmış uç içindir. Uç koşulunu <strong>Uç ortam sıcaklığında tutuluyor</strong> seçersen kart 149,084 % yazar: verim, ısının yalnız yan yüzeyden taşınımla atıldığı ideal kanada göre tanımlıdır; bu koşulda uçtan iletimle çıkan ısı da sayıldığından oran % 100'ü aşabilir.",
    },
  ],
  lab: {
    intro:
      "Sayfa dört sekmedir ve hepsinde aynı alışkanlık var: sayısal çözümden gelen <strong>ölçülen</strong> değer, kapalı <strong>formül</strong> değerinin yanında, aradaki farkla birlikte durur. <strong>01 · Güç çevrimleri</strong>'nde çevrim türünü, basınç (ya da sıkıştırma) oranını, T<sub>maks</sub>'ı, kompresör ve türbin izentropik verimlerini ve rejeneratör etkenliğini seçersin; P–v, T–s ve tarama grafikleri birlikte çizilir. <strong>02 · Dişli ve güç aktarımı</strong>'nda diş sayılarını, avarayı, giriş devrini ve gücünü ayarlarsın; oran dönen dişlilerin turları sayılarak ölçülür. <strong>03 · Titreşim yalıtımı</strong>'nda kütle, yay sabiti, sönüm oranı ve uyarım frekansı vardır; ölçülen genlik arka planda durgun hâlden kalıcı rejime koşturulan ayrı bir çözümden gelir. <strong>04 · Isı geçişi</strong>'nde <strong>Deney</strong> menüsü bileşik duvar, çubuk kanat ve soğuyan küre arasında geçer. Sayılar ondalık virgülle yazılır. R tuşu etkin sekmeyi sıfırlar; dişli ve titreşim sekmelerinde boşluk tuşu canlandırmayı durdurur. Hava ve malzeme özellikleri öğretim değeridir; hiçbir sonuç bir tasarım hesabının yerini tutmaz.",
    experiments: [
      {
        title: "Sıcaklık mı, basınç oranı mı?",
        predict: "Güç çevrimleri sekmesi Brayton çevrimiyle açılır: basınç oranı 10, T_maks = 1400 K, verim 48,21 %. En yüksek sıcaklığı 1800 K'e çıkarırsan verim artar mı? Kompresör ve türbin kayıplı olduğunda cevabın değişir mi?",
        do: "<strong>Çevrimi sıfırla</strong>'ya bas; net işi, iki verim kartını ve geri iş oranını not et. <strong>En yüksek sıcaklık T_maks</strong> kaydırıcısını 1800 K'e getir, yeniden oku. Sonra <strong>Gerçekçi türbin</strong>'e bas (kompresör 85 %, türbin 88 %; sıcaklık 1400 K'e döner) ve sıcaklığı bir kez daha 1800 K yap. Son olarak <strong>Rejeneratörlü</strong>'ye bas, verimi oku ve <strong>Rejeneratör etkenliği ε</strong> kaydırıcısını sıfıra çek.",
        observe: "İdeal çevrimde verim kıpırdamaz: 1400 K'de de 1800 K'de de ölçülen ve formül 48,21 %. Değişen iştir: net iş 397,4'ten 591,1 kJ/kg'a çıkar, geri iş oranı yüzde 41,4'ten yüzde 32,2'ye iner. Gerçekçi türbinde net iş 266,6 kJ/kg, verim 34,40 %, geri iş oranı 55,3 % olur; kayıplı adımlar kesikli çizilir. Burada sıcaklık verimi de oynatır: 1800 K'de verim 37,14 %, net iş 437,0 kJ/kg. Rejeneratörlü ayarda (basınç oranı 5, ε = 80 %) verim 45,76 %; ε sıfırlanınca net iş 249,2 kJ/kg'da kalır, verim yüzde 27,75'e düşer.",
        explain: "İdeal Brayton'da verim 1 − r_p<sup>−(k−1)/k</sup>'dir: sıcaklık yükselince alınan ısı da iş de aynı oranda büyür. Kayıplı makinede kompresör işi 330,0 kJ/kg'da sabit kalırken türbin işi sıcaklıkla büyür; geri iş oranı yüzde 55,3'ten yüzde 43,0'a iner, verim yükselir. Rejeneratörlü ayarda egzoz 946 K, kompresör çıkışı 506 K'dir: hava yanma odasına 858 K'de girer, dışarıdan verilecek ısı 898'den 545 kJ/kg'a düşer, iş aynı kalır. Basınç oranını 20 yaparsan egzoz (692 K) kompresör çıkışından (778 K) soğuk kalır ve rejeneratörün etkisi sıfırlanır. Model k'yi sabit tutar, yanmayı ve basınç kaybını bilmez.",
      },
      {
        title: "Avara dişli neyi değiştirir, neyi değiştirmez?",
        predict: "Dişli sekmesi iki kademeyle açılır: 20/60 ve 18/72 diş, oran 12,0000 : 1. Birinci kademenin arasına 25 dişli bir avara dişli girerse oran, dönüş yönü ve çıkış torku ne olur? Avara 25 yerine 40 dişli olsa?",
        do: "<strong>Dişlileri sıfırla</strong>'ya bas. Giriş mili bir tur atınca dolan <strong>Çevrim oranı (ölçülen: sayılan turların oranı)</strong> kartını, çıkış devrini, torku ve gücü not et. <strong>1. kademede avara dişli</strong> menüsünü <strong>Var (araya girer)</strong> yap, kartları yeniden oku; sonra <strong>Avara dişli z_a</strong> kaydırıcısını 40'a çek. En sonda <strong>60 : 1 redüktör</strong> düğmesine bas ve durum satırını oku.",
        observe: "Avarasız: çıkış 125,00 dev/dk, saat yönünde; tork 366,85 N·m, güç 4,802 kW (kayıp 198 W); sayılan oran 12,0000. Avaralı: diş sayılarından gelen oran yine 12,0000, ama ölçülen kart −12,0000 (ters yön) yazar; tork 359,51 N·m'ye, güç 4,706 kW'a iner (kayıp 294 W). Avarayı 40 dişe çıkarmak oranı, torku ve gücü değiştirmez; yalnız avara milinin devri (−1200,00'den −750,00 dev/dk'ya) ve eksen aralıkları değişir. 60 : 1 redüktörde çıkış 25,00 dev/dk, tork 1797,54 N·m, güç yine 4,706 kW; ölçülen kart −60,0000 (ters yön) yazar, durum satırı 12 dişli pinyonlar için alt kesilme uyarısı verir.",
        explain: "Avara hem döndürülen hem döndürendir: (z_a/z₁)·(z₂/z_a) çarpımında kendi diş sayısı sadeleşir. Ama araya bir kavrama daha girmiştir: yön bir kez daha çevrilir, verim çarpanı 0,98² = 0,9604'ten 0,98³ = 0,9412'ye düşer. 60 : 1 redüktör de üç kavramalıdır; gücü bu yüzden avaralı zincirle aynıdır, torku 31,831 × 60 × 0,941192 = 1797,54 N·m. Alt kesilme, 20° kavrama açılı standart dişte yaklaşık 17 dişin altında diş dibinin oyulmasıdır; sayfa yalnız uyarır. Model dişlileri rijit sayar, kavrama verimini sabit alır, diş dayanımını hesaplamaz.",
      },
      {
        title: "Yay ne zaman yalıtır?",
        predict: "Titreşim sekmesinde 50 kg'lık cihaz 200 kN/m'lik yayın üstünde durur; zemin 20,0 Hz'te 2,0 mm genlikle titrer, kütle 0,7235 mm sallanır (TR = 0,3618). Zemin daha yavaş titrese kütle daha mı az sallanır? Yalıtım bölgesinde sönümü beş katına çıkarmak işe yarar mı?",
        do: "Sırayla <strong>Rezonans: f ≈ f_n</strong>, <strong>Eşik: f ≈ √2·f_n</strong> ve <strong>Yalıtım: f ≈ 3·f_n</strong> düğmelerine bas; her birinde r'yi, ölçülen X'i ve TR'yi not et. Eşik'teyken <strong>Sönüm oranı ζ</strong> kaydırıcısını 0,01 ile 0,50 arasında gezdir, sonra 0,10'a geri getir. Yalıtım'a bas ve ζ'yi 0,50 yap. Son olarak <strong>Titreşimi sıfırla</strong>'ya bas, <strong>Uyarım</strong> menüsünden <strong>Makine titreşiyor (dönen dengesizlik)</strong>'i seç ve zemine iletilen kuvveti önce 20,0 Hz'te, sonra Rezonans düğmesiyle 10,1 Hz'te oku.",
        observe: "Doğal frekans 10,066 Hz. Rezonans: f = 10,1 Hz, r = 1,003, TR = 5,0795, X = 10,1590 mm; kütle zeminin beş katı sallanır. Eşik: f = 14,2 Hz, r = 1,411, TR = 1,0092, X = 2,0185 mm; ζ'yi 0,01'den 0,50'ye gezdirirken TR 1,0100 ile 1,0033 arasında kalır. Yalıtım: f = 30,2 Hz, r = 3,000, TR = 0,1453, X = 0,2907 mm; durum satırı zemin titreşiminin % 85,5 kadarının kesildiğini yazar. Aynı yerde ζ = 0,50 yapınca TR 0,3701'e kötüleşir, kesilen pay % 63,0'a iner. Dengesizlikte 20,0 Hz'te dönen kuvvet 157,91 N, zemine inen 57,13 N'dur; 10,1 Hz'te dönen kuvvet yalnız 40,27 N iken zemine 204,56 N iner.",
        explain: "Bütün sönüm eğrileri r = √2'de TR = 1'den geçer; altında her yay titreşimi büyütür, üstünde keser. Eşik düğmesi tam 1 vermez, çünkü hazır düğmeler frekansı kaydırıcının 0,1 Hz adımına yuvarlar: √2 × 10,066 = 14,235 Hz yerine 14,2 Hz seçilir, r = 1,411 eşiğin (1,4142) hemen altında kalır ve durum satırı 'büyütüyor' der. Rezonansta tepe 1/(2ζ) = 5,00 dolayındadır. Yalıtımda sönümleyici, zeminin hızını kütleye taşıyan ikinci bir yoldur: sönümsüz yay 0,125 verirdi. Yine de sönümsüz olmaz; makine her açılışta rezonanstan geçer. Model tek serbestlik dereceli ve doğrusaldır.",
      },
      {
        title: "Bir küre ne zaman tek sıcaklıktadır?",
        predict: "Isı geçişi sekmesinde <strong>Deney</strong> menüsünden <strong>Toplu kütle soğuması (küre)</strong>'yi seç: 200 °C'deki 20 mm'lik bakır küre 25 °C'lik ortamda, h = 50 W/(m²·K) ile soğur. Toplu kütle modeli küreyi tek sıcaklıkta sayar ve zaman sabitini 229,20 s verir. İçi 40 kabuğa bölünmüş radyal çözüm bununla ne kadar anlaşır? Küre camdan olup suya daldırılırsa?",
        do: "Bakır kürede Biot sayısı, zaman sabiti ve <strong>Ortalama sıcaklığın 1/e'ye inme süresi (ölçülen)</strong> kartlarını oku; grafikte ortalama, merkez ve yüzey eğrilerinin kesikli toplu model eğrisine göre nerede durduğuna bak. <strong>Cam küre, suya daldır</strong> düğmesine bas (cam, 50 mm, h = 500 W/(m²·K)) ve aynı kartları yeniden oku. Sonra <strong>Bakır bilye, durgun hava</strong>'yı dene.",
        observe: "Bakır: Bi = 0,0004, τ = 229,20 s, ölçülen süre 229,32 s (fark 0,05 %); t = τ anında ortalama 89,41 °C (toplu model 89,38 °C), merkez ve yüzey 89,4 / 89,4 °C, en büyük merkez–yüzey farkı 0,11 K; eğriler üst üste biner. Cam: Bi = 2,9762, τ = 31,25 s, ama ölçülen süre 81,37 s (fark 160,37 %); t = τ anında ortalama 134,39 °C, merkez 199,5 °C, yüzey 65,3 °C; en büyük fark 138,96 K. Bakır bilyede (10 mm, h = 10 W/(m²·K)) Bi = 4,2·10⁻⁵, τ = 573,01 s, ölçülen 573,17 s (fark 0,03 %).",
        explain: "Kürede L<sub>c</sub> = D/6'dır. Bakırda Bi = 50 × (0,020/6)/400 = 0,0004: iç direnç yüzey direncinin yanında yok gibidir ve τ = ρ·c·D/(6h) = 8930 × 385 × 0,020/300 = 229,2 s tutar. Camda Bi = 500 × (0,050/6)/1,4 = 2,98, ölçüt (Bi &lt; 0,1) çoktan aşılmıştır: toplu modelin 'sıcaklık farkının üçte ikisi eridi' dediği anda merkez daha yalnızca yarım derece soğumuştur. τ formülünde k hiç geçmez; toplu model iletkenliği sormaz, Biot denetimini sen yaparsın. Bakırdaki yüzde 0,05'lik farkın yarısı gerçek iç direnç, yarısı sayısal zaman adımıdır. Değerler öğretim değeridir.",
      },
    ],
  },
  wow: [
    {
      title: "Bir atın gücü sayıya dönüşünce",
      body:
        "James Watt 1780'lerde buhar makinelerini satarken müşterilerine 'kaç atın işini görür' sorusunu yanıtlamak zorundaydı. Değirmen atlarını ölçü alıp bir atın sürekli olarak dakikada 33 000 foot-pound iş yapabildiğini kabul etti; bu yaklaşık 745,7 watt'tır. İşin tatlı yanı şu: Watt'ın uydurduğu birim hâlâ otomobil kataloglarında yaşıyor, kendi adı ise SI'da o birimin yerini alan birim oldu. Avrupa'da kullanılan metrik beygir biraz küçüktür, 735,5 watt; 100 beygirlik bir motor hangi beygirin kastedildiğine göre 74,6 ya da 73,5 kilowatt üretir.",
    },
    {
      title: "Bir milyon dolarlık denklem",
      body:
        "Akışkanların hareketini anlatan Navier-Stokes denklemleri 1840'lardan beri biliniyor; hava tahmini, uçak kanadı ve Formula 1 aracı her gün bu denklemlerle bilgisayarda hesaplanıyor. Yine de üç boyutta bu denklemlerin her düzgün başlangıç koşulu için sonsuza dek düzgün kalan bir çözümünün var olup olmadığını kimse kanıtlayamadı. Clay Matematik Enstitüsü 24 Mayıs 2000'de bunu yedi 'milenyum probleminden' biri ilan etti ve kanıta bir milyon dolar ödül koydu. Ödül hâlâ sahibini bekliyor.",
    },
    {
      title: "Bir gemiyi iten 2300 tonluk motor",
      body:
        "Dünyanın en büyük pistonlu motorları konteyner gemilerinin kalbindedir. Wärtsilä RT-flex96C'nin 14 silindirli sürümünde her silindirin çapı 960 mm, piston stroku 2,5 metredir; motor dakikada en çok 102 devirle yaklaşık 80 megawatt, yani 107 000 beygirin üstünde güç üretir. Ağırlığı 2300 tonu aşar; 2006'da hizmete giren Emma Mærsk'in ana makinesidir. Asıl şaşırtıcı sayı yakıt tüketimidir: kilowatt-saat başına 171 gram dolayında. Bu, yakıt enerjisinin yaklaşık yarısının mile ulaşması demektir; otomobil motorları bu düzeyin epey altında kalır. Dev silindirlerde ısı kaçıran yüzey, hacme göre küçüktür; uzun strok ve yavaş devir de yanmaya ve genişlemeye bol zaman tanır.",
    },
  ],
  worked: {
    title: "Kayıplı bir gaz türbininin iş ve ısı bilançosu",
    prompt:
      "Hava 300 K ve 100 kPa'da kompresöre giriyor, basınç oranı 10, türbin girişi 1400 K. Kompresörün izentropik verimi 85 %, türbininki 88 %. Havayı sabit özgül ısılı ideal gaz say: k = 1,4, c<sub>p</sub> = 1,0045 kJ/(kg·K) (soğuk hava standardı, öğretim değerleri). Köşe sıcaklıklarını, net işi, geri iş oranını ve ısıl verimi bul. Egzoz ısısının yüzde 80'ini geri kazanan bir rejeneratör verimi kaça çıkarır? Sonuçları sayfada <strong>Gerçekçi türbin</strong> düğmesiyle sına.",
    steps: [
      "İzentropik sıcaklık oranı: τ = r_p<sup>(k−1)/k</sup> = 10<sup>0,2857</sup> = 1,9307. Kayıpsız makinede kompresör çıkışı T₂s = 300 K × 1,9307 = 579,2 K, türbin çıkışı T₄s = 1400 K / 1,9307 = 725,1 K olurdu; sayfanın ideal çevrim tablosundaki 2 ve 4 numaralı hâller bunlardır.",
      "Kayıpları ekle. Kompresör ideal sıcaklık artışının 1/η_k katını yaratır: T₂ = 300 + (579,2 − 300)/0,85 = 628,5 K. Türbin ideal sıcaklık düşüşünün η_t katını alır: T₄ = 1400 − 0,88 × (1400 − 725,1) = 806,1 K. İkisi de kayıpsız değerinden sıcaktır: kayıp, havada ısı olarak kalır.",
      "İşler (sürekli akışta iş, c<sub>p</sub> ile sıcaklık farkının çarpımıdır): kompresör w_k = 1,0045 × (628,5 − 300) = 330,0 kJ/kg; türbin w_t = 1,0045 × (1400 − 806,1) = 596,6 kJ/kg. Net iş w_net = 596,6 − 330,0 = 266,6 kJ/kg. Geri iş oranı 330,0/596,6 = 55,3 %.",
      "Isı ve verim: yanma odası havayı T₂'den T₃'e ısıtır, q_giren = 1,0045 × (1400 − 628,5) = 775,0 kJ/kg. η = 266,6/775,0 = 34,40 %. Aynı basınç oranında ideal çevrim 48,21 %, Carnot tavanı 1 − 300/1400 = 78,57 % verir.",
      "Rejeneratör: egzoz (806,1 K) kompresör çıkışından (628,5 K) sıcak, yani geri kazanılacak ısı var. ε = 0,80 ile T_x = 628,5 + 0,80 × (806,1 − 628,5) = 770,6 K. Yanma odasının vereceği ısı 1,0045 × (1400 − 770,6) = 632,2 kJ/kg'a iner; iş değişmez. η = 266,6/632,2 = 42,17 %. Sayfada Gerçekçi türbin'den sonra ε kaydırıcısını 80 %'e getirince verim kartı bu sayıyı yazar.",
    ],
    result:
      "Kompresörün çıkışı 628,5 K, türbinin çıkışı 806,1 K’dir. Net iş 266,6 kJ/kg, geri iş oranı %55,3 ve ısıl verim %34,40 çıkar. Egzoz kompresörden çıkan havadan daha sıcak olduğu için aralarındaki ısı alışverişi dışarıdan verilmesi gereken ısıyı azaltır. Modelde %80 etkenlikte bu geri kazanım verimi %42,17’ye çıkarır.",
  },
  misconceptions: [
    {
      myth: "Yay ne kadar sertse ve sönüm ne kadar çoksa titreşim o kadar iyi kesilir.",
      truth:
        "Tam tersi. Yalıtım yalnız uyarım frekansı doğal frekansın √2 katını geçince başlar; sert yay doğal frekansı yükseltir ve seni büyütme bölgesine iter. Sayfada yalıtım noktasında (r = 3,000) sönüm oranını 0,10'dan 0,50'ye çıkarmak iletilebilirliği 0,1453'ten 0,3701'e kötüleştirir. Sönüm rezonanstan geçerken gereklidir; yalıtım bölgesinde bedeli vardır.",
    },
    {
      myth: "Redüktör motorun gücünü artırır.",
      truth:
        "Redüktör torku artırır, devri aynı oranda düşürür; güç en fazla korunur. Sayfadaki 12 : 1 zincire 5 kW girer, 4,802 kW çıkar: tork 31,83 N·m'den 366,85 N·m'ye büyürken devir 1500'den 125 dev/dk'ya iner, aradaki 198 W kavramalarda ısıya döner. Kaldıraçta kuvvet kazancı yolla ödenir; dişlide tork kazancı devirle ödenir.",
    },
    {
      myth: "Soğutma kanadını üç kat uzatırsam üç kat ısı atar.",
      truth:
        "Kanadın ucu dibinden soğuktur ve her santimetre bir öncekinden az ısı atar. Sayfadaki alüminyum çubukta <strong>Boyu üç katına çıkar</strong> düğmesi boyu 10 cm'den 30 cm'ye getirir; atılan ısı 2,3213 W'tan 3,1675 W'a, yalnızca 1,36 katına çıkar, verim yüzde 78,815'ten yüzde 35,849'a düşer. m·L 2,65'i geçince kanat 'sonsuz uzun' gibi davranır: uzatmak malzeme harcar, ısı kazandırmaz.",
    },
    {
      myth: "Carnot verimini santigrat ile hesaplamak da aynı sonucu verir.",
      truth:
        "Formül mutlak sıcaklık ister. 600 °C ve 27 °C için santigratla 1 − 27/600 = yüzde 95,5 çıkar; kelvinle 1 − 300/873 = yüzde 65,6. İlki anlamsızdır: aynı mantıkla 0 °C'lik bir soğuk kaynak yüzde 100 verim verirdi. Santigratın sıfırı suyun donma noktasıdır, enerjinin sıfırı değil.",
    },
  ],
  glossary: [
    { term: "Basınç oranı (r_p)", definition: "Kompresör çıkış basıncının giriş basıncına oranı, P₂/P₁; ideal Brayton çevriminin verimini k ile birlikte tek başına belirler." },
    { term: "İzentropik verim", definition: "Gerçek kompresör ya da türbinin, aynı basınçlar arasında çalışan kayıpsız (izentropik) makineye göre başarımı; kompresörde ideal iş/gerçek iş, türbinde gerçek iş/ideal iş." },
    { term: "Geri iş oranı", definition: "Türbinin ürettiği işin kompresörü döndürmeye harcanan payı, w_k/w_t." },
    { term: "Rejeneratör etkenliği (ε)", definition: "Rejeneratörün havaya kazandırdığı sıcaklık artışının, egzoz ile kompresör çıkışı arasındaki farka oranı: (T_x − T₂)/(T₄ − T₂)." },
    { term: "Çevrim oranı (i)", definition: "Giriş devrinin çıkış devrine oranı; döndürülen dişlilerin diş sayıları çarpımının döndürenlerinkine bölümüdür." },
    { term: "Modül (m)", definition: "Dişin büyüklük ölçüsü: bölüm dairesi çapının diş sayısına oranı, d = m·z; birbirini kavrayan dişlilerin modülü aynı olmalıdır." },
    { term: "İletilebilirlik (TR)", definition: "Kalıcı rejimde kütleye geçen titreşim genliğinin zemin genliğine (ya da zemine inen kuvvetin uyaran kuvvete) oranı; 1'in altı yalıtım demektir." },
    { term: "Biot sayısı (Bi)", definition: "h·L_c/k; bir cismin içindeki iletim direncinin yüzeyindeki taşınım direncine boyutsuz oranı, toplu kütle modelinin geçerlilik ölçüsü." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Makine mühendisliği lisansında bu dört sekmenin her biri bir dersin ilk haftalarıdır. <strong>Termodinamik</strong> dersinde Carnot'nun tavanı <strong>entropi</strong> kavramıyla kanıta kavuşur; Brayton çevrimi sabit k yerine sıcaklıkla değişen özgül ısılarla (hava tablolarıyla) yeniden çözülür, ara soğutma ve ara ısıtma eklenir, egzoz ısısıyla bir buhar çevrimi beslenir. Serbest P–V süreçleri için <a href='termodinamik.html'>Termodinamik</a> sayfasına bak. <strong>Isı Transferi</strong> dersi buradaki üç problemi genişletir: taşınım katsayısı h artık verilmez, akıştan hesaplanır; Biot sayısı büyüdüğünde toplu model yerine zamana bağlı iletim denklemi ∂T/∂t = α·∇²T çözülür; ışınım devreye girer. Isı değiştirici için <a href='kimya-muhendisligi.html'>Kimya Mühendisliği</a> sayfasında bir örnek var.",
      "<strong>Makine Elemanları</strong> dersi dişlinin bu sayfada sorulmayan sorusunu sorar: diş dayanır mı? Diş dibi bir ankastre kiriş gibi eğilir; hesabın ilk adımı olan σ = M·c/I'yı <a href='mukavemet.html'>Mukavemet</a> sayfasının Kiriş sekmesinde, denge denklemlerini <a href='statik.html'>Statik</a> sayfasında sınayabilirsin. Ardından evolvent profil, yüzey basıncı, yorulma ve rulman ömrü gelir. <strong>Mekanik Titreşimler</strong> dersinde tek kütle çok serbestlik dereceli sisteme, tek doğal frekans bir özdeğer problemine dönüşür: [M]·x″ + [C]·x′ + [K]·x = F(t). Serbest ve zorlanmış salınımın temeli <a href='yay-kutle.html'>Yay-Kütle</a> sayfasındadır. Akışın payına düşenler <a href='akiskanlar-mekanigi.html'>Akışkanlar Mekaniği</a> ve <a href='hidrolik-sistemler.html'>Hidrolik Sistemler</a> sayfalarında, kuvvet kazancının yolla ödendiği en yalın örnekler <a href='basit-makineler.html'>Basit Makineler</a> sayfasında. Mühendislik, hesabı bilmek kadar hesabın hangi varsayımla yapıldığını bilmektir.",
    ],
    topics: ["Mühendislik termodinamiği ve entropi", "Gaz türbini çevrimleri: ara soğutma, ara ısıtma, rejenerasyon", "Isı transferi: iletim, taşınım, ışınım", "Zamana bağlı iletim ve Biot–Fourier sayıları", "Makine elemanları: dişli, mil, rulman, yorulma", "Mekanizma tekniği ve planet dişli sistemleri", "Mekanik titreşimler ve modal analiz", "Sonlu elemanlar yöntemi"],
  },
  quiz: [
    {
      question: "İdeal (kayıpsız) bir Brayton çevriminde basınç oranı sabit tutulup türbin giriş sıcaklığı 1400 K'den 1800 K'e çıkarılıyor. Ne değişir?",
      options: ["Verim de net iş de artar", "Verim aynı kalır; net iş artar, geri iş oranı düşer", "Verim artar; net iş aynı kalır", "Hiçbiri değişmez; ideal çevrim sıcaklıktan bağımsızdır"],
      answer: 1,
      explanation: "İdeal verim 1 − r_p^(−(k−1)/k)'dir, sıcaklık sadeleşir: sayfada iki durumda da 48,21 %. Alınan ısı ve iş birlikte büyür: net iş 397,4'ten 591,1 kJ/kg'a çıkar. Kompresör işi değişmediği için türbin işindeki payı küçülür (yüzde 41,4'ten yüzde 32,2'ye). Sayfanın kayıplı modelinde türbin giriş sıcaklığını artırmak verimi de yükseltebilir.",
    },
    {
      question: "Bir makinenin takozları daha yumuşak olanlarla değiştiriliyor ve makinenin kendi ağırlığı altındaki statik çökme 2,45 mm'den 9,8 mm'ye, yani dört katına çıkıyor. Zemin 20 Hz'te titriyorsa ne olur?",
      options: ["Doğal frekans dört katına çıkar; yalıtım bozulur", "Doğal frekans değişmez; çökme yalnız yükseklik ayarını etkiler", "Doğal frekans yarıya iner; frekans oranı iki katına çıkar ve yalıtım iyileşir", "Doğal frekans dörtte bire iner; makine rezonansa girer"],
      answer: 2,
      explanation: "f_n = (1/2π)·√(g/δ_st): çökme dört katına çıkınca doğal frekans yarıya iner, r = f/f_n iki katına çıkar. Sayfada yay sabitini 200'den 50 kN/m'ye indir: f_n 10,066'dan 5,033 Hz'e, r 1,987'den 3,974'e gider ve iletilebilirlik 0,3618'den 0,0862'ye düşer. Bedeli, makinenin takozlar üstünde daha çok çökmesi ve daha kolay sallanmasıdır.",
    },
    {
      question: "Sayfanın açılış duvarında (toplam direnç 1,897 m²·K/W, bunun 1,429'u 5 cm EPS) yalıtım 10 cm'ye çıkarılıyor. Isı akısı için hangisi doğrudur?",
      options: ["Tam yarıya iner, çünkü yalıtım iki katına çıktı", "Dörtte bire iner, çünkü kalınlığın karesi önemlidir", "Yarıdan biraz fazlası kalır, çünkü öteki dirençler değişmedi", "Değişmez; akıyı yalnız sıcaklık farkı belirler"],
      answer: 2,
      explanation: "Yalnız EPS'nin direnci iki katına çıkar: toplam 1,897 + 1,429 = 3,326 m²·K/W olur. Akı 1/ΣR ile değişir: 1,897/3,326 = 0,57. Sayfada <strong>Yalıtım 10 cm</strong> düğmesi akıyı 13,176'dan 7,516 W/m²'ye indirir. Her eklenen santimetre bir öncekinden az kazandırır; kanattaki azalan getirinin duvardaki karşılığı budur.",
    },
  ],
  next: [
    { href: "mukavemet.html", title: "Mukavemet: Gerilme, Sehim ve Burkulma", why: "Bu sayfanın eski kiriş hesabı artık orada: Kiriş sekmesinde gerilmeyi ve sehimi sayısal çözümle formül yan yana oku, Kesiti 90° çevir düğmesiyle yan yatan kesitin neden zayıfladığını gör; Kolon sekmesinde Euler burkulmasını dene." },
    { href: "termodinamik.html", title: "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler", why: "İdeal gazı PV diyagramında adım adım yönet; hazır Carnot, Otto ve Stirling çevrimlerinde işi, ısıyı ve verimi tablodan oku." },
    { href: "yay-kutle.html", title: "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans", why: "Titreşim sekmesinin öncesi: serbest salınımı ve sönümü ölç, Zorlanma ve rezonans sekmesinde kuvvetle sürülen sistemin genliğinin doğal frekans yakınında nasıl büyüdüğünü gör." },
    { href: "otomotiv-muhendisligi.html", title: "Otomotiv Mühendisliği: Motor, Aktarma ve Araç Dinamiği", why: "Otto çevriminin piston ve krank-biyel tarafını izle; Aktarma ve çekiş sekmesinde dişli oranının tekerlekteki çekişe nasıl yansıdığını gör." },
  ],
  sources: [
    { title: "OpenStax · University Physics Vol. 2, 4.5 The Carnot Cycle", url: "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle", note: "Carnot çevriminin dört adımı ve verim tavanı e = 1 − T_c/T_h; açık ders kitabı (İngilizce)." },
    { title: "Wikipedia · Brayton cycle", url: "https://en.wikipedia.org/wiki/Brayton_cycle", note: "İdeal verim 1 − (P₁/P₂)^((γ−1)/γ), ısı geri kazanımının yalnız düşük basınç oranında mümkün oluşu; Barber (1791) ve Brayton (1872) tarihçesi." },
    { title: "Wikipedia · Fin (extended surface)", url: "https://en.wikipedia.org/wiki/Fin_(extended_surface)", note: "Kanat denklemi, yalıtılmış ve taşınımlı uç için ısı formülleri, kanat verimi ve etkinliği tanımları." },
    { title: "Wikipedia · Lumped-element model", url: "https://en.wikipedia.org/wiki/Lumped-element_model", note: "Toplu kütle (ısıl) modeli, Bi < 0,1 ölçütü ve zaman sabiti." },
  ],
  revision: "Aralık 2026",
};
