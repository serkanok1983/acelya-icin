window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektromanyetik-induksiyon"] = {
  slug: "elektromanyetik-induksiyon",
  title: "Elektromanyetik İndüksiyon: Değişen Akının Doğurduğu Akım",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Durgun bir mıknatıs telde kıpırtı yaratmaz; gerilimi doğuran yalnızca manyetik akının zamanla değişmesidir. Çerçevede, frenlenen çubukta ve dönen sarımda akıyı, EMK yönünü ve güç bütçesini ölçün.",
  hook:
    "29 Ağustos 1831 günü Londra'da Michael Faraday, yumuşak demir bir halkanın bir yanındaki bakır sargıyı pile bağladığı anda karşı sargıdaki galvanometre iğnesinin sıçradığını, ama pil devrede takılı kalırken iğnenin sıfıra dönüp kıpırdamadan durduğunu gördü. Demir halka güçlü bir mıknatısa dönüşmüşken akım neden kesilir de yalnızca anahtar açılıp kapanırken doğar?",
  predict: "Mıknatıs yaklaşırken, beklerken ve uzaklaşırken ibre sırasıyla nereye yönelir?",
  transfer: {
    prompt: "Bir mıknatısı hızla bir bobine yaklaştırıp tam ortasında durduruyorsun. Gerilim ölçer, mıknatıs durduktan sonra niçin sıfıra döner?",
    answer: "Mıknatıs yaklaşırken bobinin sarımlarından geçen manyetik akı değişir. Mıknatıs ve bobin hareketsiz kaldığında akı büyük olsa bile artık değişmez. İndüklenen gerilimi belirleyen, akının zamana göre değişim hızıdır."
  },
  bigIdea:
    "Bir devrede indüklenen elektromotor kuvvet devreden geçen manyetik akının büyüklüğüne değil, zamana göre değişim hızına eşittir (<em>ℰ = −dΦ<sub>B</sub>/dt</em>); başındaki eksi işareti de indüklenen akımın değişime direnip harcanan mekanik işi bire bir elektrik enerjisine çevirdiğini söyler.",
  story: [
    "Hans Christian Ørsted'in 1820'de elektrik akımının pusula iğnesini saptırdığını göstermesinden sonra Avrupa ve Amerika'daki fizikçiler on yıl boyunca ters sorunun peşine düştü: manyetizma elektrik üretebilir mi? Faraday 1822'de laboratuvar defterine 'manyetizmayı elektriğe dönüştür' notunu düşmüştü; ancak ilk denemelerin hepsi sonuçsuz kaldı, çünkü araştırmacılar güçlü ama durağan mıknatısların sürekli bir akım akıtmasını bekliyordu. Düğüm 29 Ağustos 1831'de Londra'daki <strong>Royal Institution</strong> laboratuvarında çözüldü. Faraday, dış çapı yaklaşık 15 cm olan yumuşak demir bir halkanın iki yanına birbirine değmeyen iki ayrı yalıtılmış bakır bobin sardı. Birinci sargıyı volta piline bağladığı anda ikinci sargıya bağlı galvanometre iğnesi bir an saptı ve sıfıra döndü; devreyi açtığında iğne bu kez ters yöne sıçradı. İzleyen haftalarda bir çubuk mıknatısı sarmal bobine sokup çıkararak ve bakır bir diski mıknatıs kutupları arasında döndürerek (ilk doğru akım dinamosu olan Faraday diski) aynı kuralı doğruladı: elektriği doğuran manyetik alanın varlığı değil, zamanla değişmesiydi.",
    "Atlantik'in öte yakasında, New York eyaletindeki Albany Academy'de ders veren <strong>Joseph Henry</strong> de 1830–1831 sıralarında güçlü elektromıknatıslarla çalışırken hem karşılıklı indüksiyonu hem de uzun bir bobin devresi kesildiğinde sıçrayan parlak kıvılcımı, yani <strong>öz-indüksiyonu</strong> bağımsız olarak gözlemlemişti. Ancak yoğun ders yükü yüzünden bulgularını Temmuz 1832'de yayımlayabildi; Faraday ise sonuçlarını Kasım 1831'de Royal Society'ye sunmuştu. İlk yayım ve olgunun bütün koşullarını sistematik biçimde haritalama önceliği nedeniyle yasa Faraday'ın adını aldı; Henry'nin öz-indüksiyon keşfi ise sonradan indüktansın SI birimine <strong>henry (H)</strong> adı verilerek onurlandırıldı.",
    "Faraday bulgularını uzayı dolduran <strong>manyetik kuvvet çizgileri</strong> fikriyle açıkladı: kapalı bir ilmeğin sardığı çizgi sayısı değiştiğinde ya da bir iletken bu çizgileri kestiğinde gerilim doğuyordu. 1834'te Sankt-Peterburg'da çalışan Baltık Almanı fizikçi <strong>Emil Lenz</strong>, indüklenen akımın yönünü tek bir cümleye bağladı: akım her zaman kendisini doğuran akı değişimine karşı koyacak yönde dolaşır. 1840'larda Hermann von Helmholtz ve James Prescott Joule <strong>enerjinin korunumu</strong> ilkesini kurduğunda Lenz kuralının neden zorunlu olduğu da aydınlandı: indüksiyon akımı harekete direnmek yerine onu destekleseydi, manyetik alandaki bir tele verilen küçücük bir itme teli kendi kendine hızlandırırken aynı anda direnci ısıtarak yoktan enerji üretirdi. Bugün baraj ve buhar türbinlerindeki alternatörlerden hızlı trenlerin temassız manyetik frenlerine kadar bütün elektrik enerjisi dönüşümleri, Lenz kuvvetine karşı yapılan mekanik işin elektrik enerjisine çevrilmesine dayanır.",
  ],
  core: [
    {
      heading: "Manyetik akı: yüzeyden geçen alanın ölçüsü",
      body:
        "Bir devrede indüksiyonu izlemek için önce devrenin sınırladığı yüzeyden ne kadar manyetik alan geçtiğini tanımlamak gerekir. Düz bir <em>A</em> yüzeyinde düzgün bir <span class=vec>B</span> alanı yüzey normali <span class=hat>n</span> ile <em>θ</em> açısı yapıyorsa <strong>manyetik akı</strong>, yalnızca yüzeye dik bileşenin alanla çarpımıdır: <em>B·A·cos θ</em>. Alan çizgileri yüzeye paralel kaydığında (<em>θ = 90°</em>) yüzeyden çizgi geçmez ve akı sıfırdır. Alan konuma göre değişiyorsa veya yüzey eğriyse yüzeyi sonsuz küçük <em>d<span class=vec>A</span> = <span class=hat>n</span> dA</em> yamalarına bölüp her yamadan geçen dik katkıyı toplarız. Sayfanın ilk düzeneğinde genişliği <em>d = 0,30 m</em> olan çerçeve <em>W = 0,60 m</em> genişliğindeki alana girerken yalnızca alan içinde kalan örtüşme uzunluğu akıya katılır; bu yüzden <em>Φ<sub>B</sub>(x)</em> önce doğrusal tırmanır, <em>0,30 m ≤ x ≤ 0,60 m</em> aralığında <em>B·h·d</em> tepesinde düz kalır, çıkışta sıfıra iner.",
      formula: "Φ<sub>B</sub> = ∫ <span class=vec>B</span> · d<span class=vec>A</span> = B·A·cos θ",
      formulaNote:
        "İkinci eşitlik düzgün B alanı ve düzlemsel yüzey içindir. Akının SI birimi weberdir: 1 Wb = 1 T·m² = 1\u202f000 mWb.",
    },
    {
      heading: "Faraday–Lenz yasası ve iki eşdeğer kaynak",
      body:
        "<strong>Faraday yasası</strong>, bir ilmekte doğan <strong>elektromotor kuvvetin (EMK)</strong> anlık akıya değil akının zamana göre türevine eşit olduğunu söyler; üst üste sarılmış <em>N</em> özdeş sarımda katkı <em>N</em> ile çarpılır. Yüzey normali <span class=hat>n</span> yönüne başparmağını tuttuğunda sağ elin kıvrılan parmakları pozitif dolaşım yönünü tanımlar; sayfa içine bakan alanda pozitif yön saat yönüdür. Çerçeve alana girerken akı büyüdüğü için (<em>dΦ<sub>B</sub>/dt &gt; 0</em>) <em>ℰ</em> negatif çıkar ve akım saat yönünün tersine dolaşarak sayfa dışına doğru karşı bir alan üretir; çıkarken akı azaldığı için <em>ℰ</em> pozitif olur ve akım saat yönüne döner. Lisans düzeyinde yasa <em>∮ <span class=vec>E</span> · d<span class=vec>l</span> = −dΦ<sub>B</sub>/dt</em> biçiminde yazılır: akı değişimi ister tel dururken zamanla değişen bir <span class=vec>B</span>(t) alanının doğurduğu burgaçlı elektrik alanından, ister durağan alanda hareket eden teldeki manyetik Lorentz kuvvetinden gelsin, tek bir akı türevi kuralı ikisini birleştirir.",
      formula: "ℰ = −N · dΦ<sub>B</sub>/dt = ∮ (<span class=vec>E</span> + <span class=vec>v</span> × <span class=vec>B</span>) · d<span class=vec>l</span>",
      formulaNote:
        "Sayfadaki tek ilmekli çerçevede N = 1 alınır ve öz-indüktans ihmal edildiği için akım anında I = ℰ/R değerini alır.",
    },
    {
      heading: "Hareket EMK'si, Lenz freni ve güç bütçesi",
      body:
        "Düzgün <span class=vec>B</span> alanına dik duran <em>L</em> boyundaki iletken çubuk <em>v</em> süratiyle çekildiğinde içindeki serbest yükler <em>q <span class=vec>v</span> × <span class=vec>B</span></em> manyetik kuvvetiyle çubuğun bir ucuna sürüklenir; uçlar arasında <em>|ℰ| = B L v</em> büyüklüğünde <strong>hareket EMK'si</strong> kurulur. Çubuk <em>R</em> dirençli raylarla kapalı bir devre oluşturuyorsa <em>I = B L v / R</em> akımı dolaşır. Akım taşıyan bu çubuğa manyetik alan <em><span class=vec>F</span><sub>manyetik</sub> = I <span class=vec>L</span> × <span class=vec>B</span></em> kuvveti uygular; büyüklüğü <em>I L B = B²L²v / R</em> olan bu kuvvet daima hıza zıt yönlüdür. Çubuğu ivmesiz (sabit <em>v</em> ile) çekmek için dışarıdan <em>F<sub>dış</sub> = F<sub>manyetik</sub></em> uygulanmalıdır. Birim zamanda harcanan mekanik güç <em>P<sub>mek</sub> = F<sub>dış</sub>·v = B²L²v² / R</em>, dirençteki <em>I²R</em> <strong>Joule ısınma gücüne</strong> özdeş olarak eşittir. Model ray sürtünmesini, ışıma kayıplarını ve ısınmayla direnç artışını dışarıda tutar.",
      formula: "F<sub>manyetik</sub> = B²L²v / R   ·   P<sub>mek</sub> = I²R = B²L²v² / R",
      formulaNote:
        "Hem B hem v karesel girer: sürati ya da alanı iki katına çıkarmak fren gücünü ve ısınmayı dört kat büyütür.",
    },
    {
      heading: "Dönen sarımda alternatif EMK, faz farkı ve etkin değer",
      body:
        "Düzgün <span class=vec>B</span> alanında sabit <em>ω = 2πf</em> açısal hızıyla dönen <em>N</em> sarımlı, <em>A</em> alanlı bir bobinde yüzey normalinin alanla yaptığı açı <em>θ(t) = ωt</em> olur ve toplam akı bağı <em>Φ(t) = N B A cos(ωt)</em> şeklinde salınır. Zamana göre türev alınınca <em>ℰ(t) = −dΦ/dt = N B A ω sin(ωt)</em> bulunur: gerilim ile akı arasında tam <em>90°</em> (çeyrek periyot) faz farkı vardır. <em>θ = 0°</em> anında sarım en çok çizgiyi yakalar ama kenar telleri alan çizgilerine paralel kaydığı için <em>ℰ = 0 V</em> olur; <em>θ = 90°</em> anında anlık akı sıfırdan geçerken kenarlar alanı dik keser ve <em>ℰ<sub>tepe</sub> = 2πfNBA</em> tepesine ulaşılır. Tam periyotta <em>ℰ(t)</em> ortalaması sıfırdır ama ısınma <em>ℰ²(t)</em> ile orantılıdır; <em>sin²(ωt)</em> fonksiyonunun periyot ortalaması <em>1/2</em> olduğundan aynı dirençte aynı ortalama ısıyı üreten <strong>etkin (RMS) gerilim</strong> tepe değerinin <em>√2</em>'ye bölümüdür. Gerçek alternatörlerde yük akımının armatür tepkisi ve demir çekirdek kayıpları bu ideal sinüsü saptırır.",
      formula: "ℰ(t) = 2πf N B A sin(2πft)   ·   ℰ<sub>etkin</sub> = ℰ<sub>tepe</sub> / √2",
      formulaNote:
        "Frekansı artırmak tepe akı bağını (N·B·A) değiştirmez; aynı akı değişimini daha kısa süreye sıkıştırdığı için EMK'yi büyütür.",
    },
  ],
  lab: {
    intro:
      "<a href='#cerceve-akisi-atolyesi'>Çerçeve tamamen alanın içindeyken akım ne olur, çekme hızı ikiye katlanınca ısınma gücü kaç kat artar?</a> Önce atölyede iki tahminini ve gerekçeni kaydet, ardından karşılaştırma düğmeleriyle ilgili düzeneklere geç. Sayfada üç etkileşimli düzenek yer alır: <strong>Manyetik bölgeye giren ve çıkan iletken çerçeve</strong> (akı yamuğu ve basamak EMK grafiği), <strong>Lenz kuvveti ve mekanik iş–Joule ısısı bütçesi</strong> (çakışan <em>P<sub>mek</sub></em> ve <em>I²R</em> parabolleri) ve <strong>Dönen sarım ve alternatif EMK üretimi</strong> (<em>90°</em> faz karşılaştırması ve sinüs dalgası). Her bölümde <strong>Başlangıç değerleri</strong> düğmesi varsayılan ayarları geri yükler, <strong>Veri tablosu</strong> çekmecesi sayısal satırları açar; modeller sabit sürat/frekans, düzgün alan ve sıfır öz-indüktans varsayar.",
    experiments: [
      {
        title: "Akı tepe değerindeyken akım neden kesilir?",
        predict:
          "Çerçeve 0,60 m genişliğindeki alan bölgesinin bütünüyle içindeyken (0,30 m ≤ x ≤ 0,60 m) manyetik akı en büyük değerindedir. Bu aralıkta akım en büyük mü olur, sıfır mı olur; çıkışta hangi yöne döner?",
        do: "<strong>Manyetik bölgeye giren ve çıkan iletken çerçeve</strong> bölümünde <strong>Başlangıç değerleri</strong> düğmesine bas (h = 0,2 m, B = 0,5 T, v = 2 m/s, R = 2 Ω). <strong>Ön kenar konumu x</strong> sürgüsünü sırasıyla 0,15 m, 0,45 m ve 0,75 m konumlarına getir.",
        observe:
          "x = 0,15 m'de akı 0,015 Wb (15 mWb), EMK −0,20 V, akım 0,10 A · Saat yönü tersi ve manyetik fren kuvveti 0,010 N (10 mN) okunur. x = 0,45 m'de akı 0,030 Wb (30 mWb) tepesine çıktığı hâlde EMK 0 V, akım 0 A · Akım yok ve kuvvet 0 N olur. x = 0,75 m'de EMK +0,20 V, akım 0,10 A · Saat yönünde ve fren kuvveti yeniden 0,010 N (10 mN) değerine döner.",
        explain:
          "Faraday yasası anlık akıya değil dΦ<sub>B</sub>/dt eğimine bakar: yamuk grafiğin düz tepesinde eğim sıfırdır. Eşdeğer olarak içeride sağ ve sol düşey kenarların ikisinde de yukarı yönlü 0,20 V hareket EMK'si doğar ve çevrimde birbirini dengeler. Çıkışta yalnızca arka kenar alan içinde kaldığından akım ters döner ama I(L × B) kuvveti yine sola yönelip hareketi frenler.",
      },
      {
        title: "Çekme süratini ikiye ve dörde katlayınca güç bütçesi",
        predict:
          "Ray üzerindeki iletken çubuğu 2 m/s yerine 4 m/s ve 8 m/s sabit süratle çekmek için gereken mekanik güç doğrusal mı yoksa karesel mi büyür?",
        do: "<strong>Lenz kuvveti ve mekanik iş–Joule ısısı bütçesi</strong> bölümünde <strong>Başlangıç değerleri</strong>ne bas (B = 0,5 T, L = 0,2 m, R = 2 Ω). <strong>Çekme sürati v</strong> sürgüsünü 2 m/s, 4 m/s ve 8 m/s değerlerine taşı; <strong>Veri tablosu</strong>nu aç.",
        observe:
          "v = 2 m/s iken |ℰ| = 0,20 V, I = 0,10 A, fren kuvveti 0,010 N (10 mN), P<sub>mek</sub> ve I²R ikisi de 0,020 W (20 mW) olur. v = 4 m/s'de |ℰ| = 0,40 V, I = 0,20 A, kuvvet 0,020 N (20 mN), güçler ise dört katına çıkarak 0,080 W (80 mW) gösterir. v = 8 m/s'de kuvvet 0,040 N (40 mN), güçler on altı katına çıkarak 0,320 W (320 mW) olur; Güç bütçesi farkı hep 0 W kalır.",
        explain:
          "Sürat iki katına çıktığında hem indüklenen akım I = BLv/R dolayısıyla manyetik fren kuvveti iki katına çıkar, hem de bu iki kat büyük kuvvete karşı saniyede iki kat yol alınır: P<sub>mek</sub> = F<sub>dış</sub>·v = B²L²v²/R. Elektriksel tarafta aynı v² çarpanı I²R içindeki akımın karesinden gelir.",
      },
      {
        title: "Manyetik alanı ikiye katlamak ve dirençle dengelemek",
        predict:
          "Manyetik alan şiddeti B iki katına çıkarıldığında fren kuvveti kaç kat artar; bu artışı geri almak için devre direnci R kaç kat büyütülmelidir?",
        do: "Aynı bölümde <strong>Başlangıç değerleri</strong>ne bas (L = 0,2 m, v = 2 m/s, R = 2 Ω). Önce <strong>Manyetik alan şiddeti B</strong> sürgüsünü 0,5 T'den 1 T'ye çıkar; ardından <strong>Devre direnci R</strong> sürgüsünü 2 Ω'dan 8 Ω'a getir.",
        observe:
          "B = 1 T ve R = 2 Ω iken |ℰ| = 0,40 V ve I = 0,20 A olur; manyetik fren kuvveti dört katına çıkarak 0,040 N (40 mN), P<sub>mek</sub> ve I²R ise 0,080 W (80 mW) değerine yükselir. Ardından R = 8 Ω yapıldığında |ℰ| = 0,40 V sabit kalırken akım 0,05 A'e iner; fren kuvveti 0,010 N (10 mN) ve güç 0,020 W (20 mW) başlangıç değerine döner.",
        explain:
          "Manyetik alan hem EMK üretiminde (|ℰ| = BLv) hem de akım taşıyan çubuğa etkiyen Laplace kuvvetinde (F = ILB) çarpan olarak yer aldığından kuvvet ve güç B²/R ile ölçeklenir. Alanı ikiye katlamak B²'yi dört kat büyütür; direnci dört katına çıkarmak ise EMK'ye dokunmadan akımı dörtte bire indirip aynı fren kuvvetini geri verir.",
      },
      {
        title: "Dönen sarımda 90° faz kayması ve 50 Hz şebeke ölçeklenmesi",
        predict:
          "Sarım normali manyetik alana paralelken (θ = 0°) mi yoksa dikken (θ = 90°) mi anlık EMK tepe yapar? Dönme frekansı 10 Hz'den 50 Hz'e çıkarılırsa tepe akı bağı ve etkin EMK nasıl değişir?",
        do: "<strong>Dönen sarım ve alternatif EMK üretimi</strong> bölümünde <strong>Başlangıç değerleri</strong>ne bas (N = 50 sarım, f = 10 Hz, B = 0,5 T, θ = 90 °). Önce <strong>Anlık dönme açısı θ</strong> sürgüsünü 0 °, 90 °, 180 ° ve 270 ° değerlerine taşı; sonra θ = 90 ° iken <strong>Dönme frekansı f</strong> sürgüsünü 50 Hz yap.",
        observe:
          "f = 10 Hz'de (Periyot T = 100,0 ms) θ = 0 ° iken Φ(θ) = 1,000 Wb tepe değerinde, ℰ(θ) = 0 V'tur; θ = 90 ° iken Φ(θ) = 0 Wb olur ama ℰ(θ) = +62,83 V tepesine (ℰ<sub>etkin</sub> = 44,43 V) ulaşır; 180 °'de 0 V, 270 °'de −62,83 V okunur. f = 50 Hz yapıldığında Tepe akı bağı N·B·A = 1,000 Wb sabit kalır; ℰ<sub>tepe</sub> = 314,16 V ve ℰ<sub>etkin</sub> = 222,14 V beşer katına çıkar, T = 20,0 ms olur.",
        explain:
          "Φ(t) = NBA cos(2πft) eğrisinin tepelerinde eğim sıfırdır, sıfır geçişlerinde ise en diktir; türev kosinüsü 90° kaymış sinüse çevirir. Frekansı beş katına çıkarmak sarımın yakaladığı en büyük akıyı (NBA) değiştirmez ama değişimi 20,0 ms periyoda sıkıştırdığı için etkin gerilimi ev şebekesi (~220–230 V) mertebesine taşır.",
      },
    ],
  },
  wow: [
    {
      title: "Sürtünmesiz fren neden treni yokuşta tutamaz?",
      body:
        "Hızlı trenlerde ve lunapark hız trenlerinde kullanılan girdap akımlı manyetik frenler raya hiç sürtünmeden güçlü bir yavaşlatma sağlar; aşınacak balata ya da kıvılcım yoktur. Ancak fren kuvveti F<sub>manyetik</sub> = B²L²v/R doğrudan süratle orantılıdır: sayfadaki ray düzeneğinde 8 m/s'de 40 mN ve 320 mW üreten fren, hız sıfıra inerken kendiliğinden sıfırlanır. Bu yüzden manyetik fren treni yüksek hızdan yumuşakça yavaşlatır ama duran bir treni yokuşta sabitlemek için mekanik park freni şarttır.",
    },
    {
      title: "230 V prizin içindeki 325 V tepe",
      body:
        "Türkiye ve Avrupa ev şebekesinde anılan 230 V (50 Hz, periyot 20,0 ms) değeri tepe gerilim değil, bir dirençte aynı ortalama ısıyı üreten etkin (RMS) değerdir. Sinüs dalgasında ℰ<sub>tepe</sub> = √2 · ℰ<sub>etkin</sub> olduğundan prizdeki gerilim her saniye yüz kez sıfırdan geçip +325,27 V ile −325,27 V arasında salınır; yalıtım malzemeleri etkin değere göre değil bu tepe gerilime göre tasarlanır. Sayfadaki jeneratörde N = 50 sarım, B = 0,5 T ve f = 50 Hz seçtiğinde gördüğün 222,14 V etkin ve 314,16 V tepe değerleri bu şebeke ölçeğine çok yakındır.",
    },
    {
      title: "Hız değişir, toplam taşınan yük değişmez",
      body:
        "Öz-indüktansı ihmal edilen R dirençli bir çerçevede anlık akım I = −(1/R) dΦ<sub>B</sub>/dt olduğundan, çerçeve alana girerken kesitten geçen toplam elektrik yükü Δq = ∫ |I| dt = ΔΦ<sub>B</sub> / R olur ve çekme sürati v sadeleşir. Varsayılan çerçeve (ΔΦ<sub>B</sub> = 0,030 Wb, R = 2 Ω) 2 m/s hızla girerken 0,150 s boyunca 0,10 A akıtır ve 0,015 C (15 mC) yük taşır; 4 m/s hızda 0,075 s boyunca 0,20 A akıtır ve yine tam 0,015 C taşır (harcanan Joule ısısı ise 3,0 mJ'den 6,0 mJ'ye çıkar). Ondokuzuncu yüzyılın balistik galvanometreleri manyetik alan şiddetini tam bu hızdan bağımsız yük toplamıyla ölçüyordu.",
    },
  ],
  worked: {
    title: "Manyetik bölgeden geçen çerçevenin kuvvet ve enerji bilançosu",
    prompt:
      "Yüksekliği h = 0,30 m, genişliği d = 0,30 m ve toplam direnci R = 2,0 Ω olan kare iletken çerçeve, genişliği W = 0,60 m olan düzgün B = 1,0 T manyetik alan bölgesinden sabit v = 4,0 m/s süratle tamamen geçiriliyor (x = 0'dan x = 0,90 m'ye). Üç evredeki EMK'yi, akımı, manyetik fren kuvvetini ve tüm geçiş boyunca harcanan toplam mekanik işi birim denetimiyle hesapla; sonuçları sayfadaki düzeneklerle doğrula.",
    steps: [
      "Giriş evresi (0 < x < 0,30 m): Yalnızca ön kenar alan içindedir; dΦ<sub>B</sub>/dt = B·h·v = (1,0 T)(0,30 m)(4,0 m/s) = 1,20 Wb/s, dolayısıyla ℰ = −1,20 V (T·m²/s = V). Akım |I| = 1,20 V / 2,0 Ω = 0,60 A (saat yönü tersi) olarak bulunur.",
      "Girişte fren kuvveti ve güç: Ön kenara sola doğru F<sub>manyetik</sub> = I·h·B = (0,60 A)(0,30 m)(1,0 T) = 0,180 N (180 mN; A·m·T = N) etkir. Sabit hız için gereken mekanik güç P<sub>mek</sub> = F<sub>dış</sub>·v = (0,180 N)(4,0 m/s) = 0,720 W (720 mW); dirençteki ısınma gücü de I²R = (0,60 A)²(2,0 Ω) = 0,720 W ile bire bir örtüşür.",
      "Tam içeride (0,30 m ≤ x ≤ 0,60 m) ve çıkışta (0,60 m < x < 0,90 m): İçeride akı Φ<sub>tepe</sub> = B·h·d = (1,0 T)(0,30 m)(0,30 m) = 0,090 Wb (90 mWb) değerinde sabittir; ℰ = 0 V, I = 0 A ve F<sub>manyetik</sub> = 0 N olur. Çıkışta akı aynı eğimle azaldığından ℰ = +1,20 V, akım 0,60 A (saat yönünde) ve arka kenara etkiyen sola dönük fren kuvveti yine 0,180 N (180 mN) olur.",
      "Toplam iş ve Joule ısısı: Giriş ve çıkış evrelerinin her biri Δt = d/v = 0,30 m / (4,0 m/s) = 0,075 s sürer. Tek evrede yapılan iş W<sub>giriş</sub> = F<sub>dış</sub>·d = (0,180 N)(0,30 m) = 0,054 J (veya P·Δt = 0,720 W × 0,075 s = 0,054 J); tam içeride iş yapılmaz. Giriş ve çıkış birlikte toplam mekanik iş ve toplam Joule ısısı 2 × 0,054 J = 0,108 J (108 mJ) eder.",
      "Sayfada dene: İlk bölümde h = 0,3 m, B = 1 T, v = 4 m/s, R = 2 Ω seçip x'i 0,15 m → 0,45 m → 0,75 m yap; kartlarda sırasıyla −1,20 V / 0,180 N (180 mN), 0,090 Wb (90 mWb) / 0 V ve +1,20 V / 0,180 N (180 mN) görürsün. İkinci bölümde B = 1 T, L = 0,3 m, v = 4 m/s, R = 2 Ω seçince P<sub>mek</sub> = I²R = 0,720 W (720 mW) okunur.",
    ],
    result:
      "Çerçeve alan bölgesine girerken ve bölgeden çıkarken akımın büyüklüğü 0,60 A’dır. İki aralıkta akım yön değiştirir. Dirençte açığa çıkan güçse her ikisinde de 0,720 W’tır. Çerçeve tümüyle içerideyken akı 0,090 Wb değerinde sabit kalır. Burada akımın sıfır olması, akının değerinden çok değişiminin belirleyici olduğunu gösterir.",
  },
  misconceptions: [
    {
      myth: "Çerçeveden veya sarımdan geçen manyetik akı en büyükken indüksiyon akımı da en büyüktür.",
      truth:
        "İndüksiyon EMK'sini doğuran şey akının kendisi değil, zamana göre türevi −dΦ<sub>B</sub>/dt'dir. İlk düzenekte x = 0,45 m iken akı 0,030 Wb tepe değerindedir ama değişmediği için ℰ = 0 V ve I = 0 A olur; dönen sarımda da θ = 0° iken akı 1,000 Wb tepesindeyken ℰ = 0 V, θ = 90° iken akı 0 Wb'den en dik eğimle geçerken ℰ = +62,83 V tepesindedir.",
    },
    {
      myth: "Lenz kuralına göre indüksiyon akımının ürettiği manyetik alan her zaman dış manyetik alana zıt yöndedir.",
      truth:
        "Lenz kuralı dış alana değil, akıdaki değişime karşı koyar. Çerçeve sayfa içine bakan alana girerken içe doğru akı arttığı için indüksiyon akımı dışa doğru zıt alan üretir; çerçeve çıkarken ise azalan içe doğru akıyı desteklemek için dış alanla aynı yönde (sayfa içine) alan üretir. İki durumda da değişmeyen şey manyetik kuvvetin harekete zıt (sola) yönelmesidir.",
    },
    {
      myth: "Çerçevede küçük bir kesik varsa (açık devre) alana girerken EMK de oluşmaz.",
      truth:
        "Açık devre akımı (I = 0) durdurur ama EMK'yi yok etmez. Ön kenardaki serbest yükler Lorentz kuvvetiyle uçlarda birikene kadar ayrışır ve kesik uçları arasında yine tam |ℰ| = Bhv gerilimi kurulur; ancak kapalı çevrimden sürekli akım geçmediği için F<sub>manyetik</sub> = ILB = 0 olur ve sabit hızla çekmek mekanik güç istemez.",
    },
  ],
  glossary: [
    {
      term: "Manyetik akı (Φ<sub>B</sub>)",
      definition:
        "Bir yüzeyden dik olarak geçen manyetik alan bileşeninin yüzey alanı üzerindeki integrali; SI birimi weberdir (1 Wb = 1 T·m²).",
    },
    {
      term: "İndüksiyon EMK'si (ℰ)",
      definition:
        "Kapalı bir yolun sardığı manyetik akı zamanla değiştiğinde birim yük başına yapılan ve volt (1 V = 1 Wb/s) cinsinden ölçülen elektromotor iş.",
    },
    {
      term: "Lenz kuralı",
      definition:
        "İndüklenen akımın, kendisini doğuran manyetik akı değişimine karşı koyacak yönde manyetik alan üreterek mekanik harekete direnmesi ilkesi.",
    },
    {
      term: "Hareket EMK'si",
      definition:
        "Manyetik alan çizgilerini v süratiyle dik kesen L boyundaki iletkende manyetik Lorentz kuvvetinin yükleri ayırmasıyla oluşan |ℰ| = BLv gerilimi.",
    },
    {
      term: "Girdap akımları",
      definition:
        "Değişen manyetik akıya maruz kalan levha veya blok biçimli hacimli iletkenlerin içinde kapalı halkalar hâlinde dolaşıp ısınma ve frenleme doğuran indüksiyon akımları.",
    },
    {
      term: "Etkin (RMS) gerilim",
      definition:
        "Periyodik bir alternatif gerilimin bir dirençte ürettiği ortalama ısınma gücünü veren doğru gerilim eşdeğeri; sinüs dalgasında ℰ<sub>tepe</sub> / √2.",
    },
    {
      term: "Öz-indüktans (L)",
      definition:
        "Bir devreden geçen akımın kendi değişim hızına (dI/dt) karşı devrenin kendisinde doğurduğu ters EMK katsayısı; SI birimi henrydir (1 H = 1 Wb/A).",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Fizik II</strong> ve <strong>Elektromanyetik Teori</strong> derslerinde bu sayfadaki integral yasa <em>∮ <span class=vec>E</span> · d<span class=vec>l</span> = −dΦ<sub>B</sub>/dt</em>, <strong>Çok Değişkenli Kalkülüs</strong>'teki Stokes teoremiyle yerel diferansiyel biçime çevrilir: <em>∇ × <span class=vec>E</span> = −∂<span class=vec>B</span>/∂t</em> (Maxwell–Faraday denklemi). Elektrostatikte elektrik alanın kapalı yol dolaşımı hep sıfırdır ve alan tek başına <em>−∇V</em> potansiyel gradyanından gelir; zamanla değişen manyetik alan ise kapalı halkalar çizen, korunumsuz bir elektrik alanı doğurur (<em><span class=vec>E</span> = −∇V − ∂<span class=vec>A</span>/∂t</em>). Maxwell bu denklemi Ampère yasasına eklediği yer değiştirme akımıyla birleştirdiğinde boşlukta <em>c = 1/√(μ<sub>0</sub>ε<sub>0</sub>)</em> hızıyla yayılan elektromanyetik dalgaları buldu. Üstelik Albert Einstein 1905'teki <strong>Özel Görelilik</strong> makalesini tam bu konuyla açtı: duran mıknatısın önünde hareket eden çerçevede <em><span class=vec>v</span> × <span class=vec>B</span></em> kuvveti olarak görünen etki, çerçeveyle birlikte giden gözlemci için mıknatısın değişen alanının doğurduğu burgaçlı <span class=vec>E</span> alanıdır.",
      "Sayfanın bilerek dışarıda bıraktığı etkiler <strong>Devre Analizi</strong> ve <strong>Elektrik Makineleri</strong> derslerinin omurgasını kurar. Çevrimin <strong>öz-indüktansı</strong> <em>L</em> hesaba katıldığında akım anında <em>ℰ/R</em> değerine sıçramaz; <em>L dI/dt + R I = ℰ(t)</em> diferansiyel denklemini izleyerek <em>τ = L/R</em> zaman sabitiyle yükselir ve manyetik alanda <em>½LI²</em> enerjisi depolar. İki bobin demir bir çekirdek üzerinde eşlendiğinde Faraday'ın 1831 halkası modern <strong>transformatöre</strong> (<em>V<sub>2</sub>/V<sub>1</sub> ≈ N<sub>2</sub>/N<sub>1</sub></em>) dönüşür; çekirdeğin ince silisli sac dilimlere bölünmesi (laminasyon) istenmeyen girdap akımı kayıplarını bastırır. Dönen tek sarımın yanına birbirinden <em>120°</em> açıyla yerleştirilmiş üç sargı eklendiğinde ise ulusal elektrik şebekesini besleyen üç fazlı senkron alternatörler ve asenkron motorlar elde edilir.",
    ],
    topics: [
      "Maxwell–Faraday denklemi ve Stokes teoremi",
      "Öz ve karşılıklı indüktans (RL devreleri)",
      "Manyetik alan enerji yoğunluğu",
      "Girdap akımları ve çekirdek laminasyonu",
      "Transformatörler ve üç fazlı alternatörler",
      "Hareketli iletkenler ve özel görelilik",
    ],
  },
  quiz: [
    {
      question:
        "Ray üzerinde sabit hızla çekilen iletken çubuk düzeneğinde hem manyetik alan şiddeti B hem de çekme sürati v ikişer katına çıkarılır, devre direnci R ise iki katına büyütülürse dirençteki ısınma gücü P nasıl değişir?",
      options: [
        "Sekiz katına çıkar; EMK dört katına yükselirken direnç iki katına çıktığı için P = ℰ²/R sekiz kat büyür",
        "İki katına çıkar; büyüyen direnç B ve v artışlarının çoğunu dengeler",
        "Dört katına çıkar; devreden geçen akım iki katına çıktığı için güç dört kat büyür",
        "On altı katına çıkar; ısınma gücü yalnızca B²v² çarpımıyla ölçeklenir",
      ],
      answer: 0,
      explanation:
        "P = B²L²v²/R bağıntısında B → 2B dört kat, v → 2v bir dört kat daha getirir; R → 2R ise sonucu ikiye böler: (4 × 4)/2 = 8 kat. Sayfada B = 0,5 T, v = 2 m/s, R = 2 Ω iken 20 mW okunan güç; B = 1 T, v = 4 m/s, R = 4 Ω yapıldığında |ℰ| = 0,80 V, I = 0,20 A ve P = 0,160 W (160 mW), yani tam sekiz kat olur.",
    },
    {
      question:
        "Çerçeve düzeneğinde düzgün manyetik alan bölgesinin genişliği çerçevenin genişliğine tam eşit olsaydı (W = d = 0,30 m), sabit v = 2 m/s süratle geçen çerçevede EMK ℰ(x) grafiği nasıl davranırdı?",
      options: [
        "Akı yine 0,030 Wb tepesine ulaştığı için ortadaki 0 V düzlüğü aynı genişlikte kalırdı",
        "Ortadaki 0 V düzlüğü tamamen kaybolur; akı üçgen biçimli olur ve EMK x = 0,30 m'de doğrudan −0,20 V'tan +0,20 V'a geçerdi",
        "Ön ve arka kenarlar birbirini her konumda sıfırlayacağı için hiçbir yerde akım doğmazdı",
        "Yalnızca girişte −0,20 V darbesi oluşur, çıkış darbesi tümüyle silinirdi",
      ],
      answer: 1,
      explanation:
        "0 V düzlüğü çerçevenin tamamının alan içinde kalarak sabit akı taşıdığı d ≤ x ≤ W aralığından doğar. W = d = 0,30 m olduğunda ön kenar x = 0,30 m'de sağ sınırdan çıktığı anda arka kenar sol sınırdan içeri girer; akı yalnızca tek bir noktada 0,030 Wb'ye değip hemen azalmaya başlar ve EMK ara düzlük olmadan işaret değiştirir.",
    },
    {
      question:
        "Dönen sarım jeneratöründe manyetik alan B = 0,5 T sabit tutulurken sarım sayısı N = 50'den 100'e çıkarılıp dönme frekansı f = 20 Hz'den 10 Hz'e indirilirse tepe akı bağı N·B·A ve etkin EMK ℰ<sub>etkin</sub> nasıl değişir?",
      options: [
        "İkisi de değişmez; sarım artışı ile frekans düşüşü her iki nicelikte birbirini götürür",
        "Tepe akı bağı değişmez, etkin EMK yarıya iner",
        "Hem tepe akı bağı hem etkin EMK iki katına çıkar",
        "Tepe akı bağı iki katına çıkar; etkin EMK ise f·N çarpımı korunduğu için değişmez",
      ],
      answer: 3,
      explanation:
        "Tepe akı bağı Φ<sub>tepe</sub> = N·B·A dönme frekansına bağlı değildir; N iki katına çıkınca 1,000 Wb'den 2,000 Wb'ye yükselir. Buna karşılık ℰ<sub>tepe</sub> = 2πfNBA ve ℰ<sub>etkin</sub> = ℰ<sub>tepe</sub>/√2 ifadelerinde f·N çarpımı (20 × 50 = 10 × 100) sabit kaldığından iki durumda da ℰ<sub>tepe</sub> = 125,66 V ve ℰ<sub>etkin</sub> = 88,86 V aynı kalır.",
    },
  ],
  reasoning: [
    {
      title: "Yarıklı bakır boruda düşen mıknatıs",
      example:
        "Yapay laboratuvar vakası. Öğrenciler özdeş bir neodimyum mıknatısı iki düşey bakır borunun içinden serbest bırakıyor. İki borunun da boyu, et kalınlığı ve iç çapı aynı; ikisi de mıknatıs tarafından çekilmeyen saf bakırdan üretilmiş. Bütün gövdesi kapalı silindir olan birinci boruda mıknatıs 4,2 saniyede sabit limit hızla inerken, boyunca ince bir düşey yarık açılmış ikinci boruda 0,6 saniyede düşüyor. Bir öğrenci farkı yalnızca 'yarık açılırken borudaki bakır kütlesinin azalması' ile açıklıyor.",
      prompt:
        "Vakanın hangi ayrıntısı 'azalan bakır kütlesi' açıklamasını zayıflatır? Kapalı çevrim akımı ve güç bütçesi açısından farkın asıl nedenini açıkla; ayrıca tam kapalı bakır borunun mıknatısı havada tamamen asılı tutup tutamayacağını (model sınırını) belirt.",
      model:
        "İnce bir yarık borunun bakır kütlesini yalnızca yüzde birkaç azaltır; oysa düşüş süresinin 4,2 saniyeden 0,6 saniyeye inmesi frenlemenin neredeyse tümüyle kaybolduğunu gösterir. Kapalı silindir boruda düşen mıknatısın değişen akısı, boruyu çepeçevre dolanan yatay halka akımları (girdap akımları) sürer; düşük R dirençli bu kapalı çevrimlerde büyük I akımı doğar ve kaybedilen potansiyel enerji P = I²R ısısına dönüşerek hareketi frenler. Düşey yarık bu çembersel yolu kesip açık devre yapar; akım yalnızca yüksek dirençli dar yerel ilmeklerde dönebildiği için fren kuvveti keskin biçimde düşer. Yine de tam boru bile mıknatısı havada asılı tutamaz: v = 0 iken dΦ<sub>B</sub>/dt = 0 ve F<sub>manyetik</sub> = 0 olur; bakır süperiletken (R = 0) olmadıkça frenleme için sonlu bir düşme sürati şarttır.",
    },
  ],
  next: [
    {
      href: "lorentz-kuvveti.html",
      title: "Lorentz Kuvveti: Yüklü Parçacık Laboratuvarı",
      why: "Hareket EMK'sinin mikroskobik kökeni: iletken içindeki serbest yükleri ayıran q(E + v × B) kuvvetini siklotronda, hız seçicide ve kütle spektrometresinde sına.",
    },
    {
      href: "alternatif-akim.html",
      title: "Alternatif Akım: RLC Devresi, Fazörler ve Rezonans",
      why: "Dönen sarımın ürettiği sinüzoidal gerilimi öz-indüktanslı ve sığalı devrelere bağla; bobinin dI/dt tepkisini fazörlerle ve rezonans eğrisiyle incele.",
    },
    {
      href: "maxwell-denklemleri-ve-alanlar.html",
      title: "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık",
      why: "Faraday yasasını kapalı yol dolaşımı ∮ E·dl = −dΦ<sub>B</sub>/dt olarak sayısal integralle ölç ve Ampère–Maxwell terimiyle birleşince ışık hızında dalgaya nasıl dönüştüğünü gör.",
    },
  ],
  sources: [
    {
      title: "The Feynman Lectures on Physics · Cilt II, Bölüm 17: The Laws of Induction",
      url: "https://www.feynmanlectures.caltech.edu/II_17.html",
      note: "Hareket EMK'si (v × B) ile zamanla değişen alanın doğurduğu elektrik alanın tek akı kuralında birleşmesi, akı kuralının istisnaları ve öz-indüktans (İngilizce, açık erişim).",
    },
    {
      title: "MIT OpenCourseWare · 8.02 Physics II: Electricity and Magnetism",
      url: "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/",
      note: "Faraday yasası, Lenz kuralı, manyetik frenleme güç bütçesi ve alternatif akım jeneratörleri üzerine lisans ders notları ve çözümlü problemler (İngilizce).",
    },
    {
      title: "Wikipedia · Faraday's law of induction",
      url: "https://en.wikipedia.org/wiki/Faraday%27s_law_of_induction",
      note: "Faraday'ın Ağustos 1831 demir halka deneyi, Joseph Henry'nin 1830–1832 çalışmaları, Emil Lenz'in 1834 kuralı ve Maxwell–Faraday denkleminin türetilişi (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
