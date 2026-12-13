window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["donme-dinamigi-ve-acisal-momentum"] = {
  slug: "donme-dinamigi-ve-acisal-momentum",
  title: "Dönme Dinamiği ve Açısal Momentum: Yuvarlanma ve Korunum",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Aynı kütle bir diskin ortasında veya çemberinin kenarında toplanabilir. Bu farkın yuvarlanma hızına etkisini ölç. Ardından birbirine kenetlenen disklerin açısal momentumunu ve kinetik enerjisini karşılaştır.",
  hook:
    "Dönen bir taburenin üzerinde, kollarını açmış oturuyorsun. İki elinde eşit ağırlıklar var. Ayaklarını yere değdirmeden ellerini göğsüne çekersen bir turu kaç saniyede tamamlarsın? Sürenin nasıl değişeceğini bulmak için ağırlıkların dönme eksenine uzaklığını izle.",
  predict: "Kütleler içeri çekildiğinde platform ilk hızının kaç katıyla döner?",
  transfer: {
    prompt: "Dönen bir sahnede dansçılar merkeze yaklaşıyor. Sahneyle birlikte dönmeyi sürdürüyorlar ve sistemin eylemsizlik momenti yarıya iniyor. Dış tork yoksa dönüş hızı ve dönme enerjisi nasıl değişir?",
    answer: "Açısal momentum sabit kaldığından açısal hız iki katına çıkar. Dönme enerjisi de iki katına çıkar. Fazladan enerji, dansçıların içeri doğru ilerlerken yaptığı işten gelir."
  },
  bigIdea:
    "Düz bir çizgide hareket eden cismin momentumu kütlesiyle hızının çarpımıdır. Sabit bir eksen çevresinde bunun karşılığı <strong>açısal momentum</strong> L = Iω olur. Burada I eylemsizlik momenti, ω açısal hızdır. Eksen çevresinde net dış tork sıfırsa L korunur. Kütleleri içeri çekmek için yaptığın iş ise dönme enerjisini artırabilir.",
  story: [
    "Katı bir cismin dönme eksenine karşı ne kadar direnç gösterdiğini ölçen niceliğin hikâyesi, çoğu zaman Galileo'nun eğik düzlem deneyleriyle anlatılan gençlik öyküsünden çok daha geç başlar. İsviçreli matematikçi Leonhard Euler ve kardeşi Johann Bernoulli, 1736'da itiraf edilmesi gereken bir yarışmada <strong>delikli kolu düzgün bir koluna</strong> benzeterek katı bir vücuttaki her kütle parçasının dönme eksenine uzaklığının karesiyle katkı verdiğini gösterdi; bu fikir 1743 civarında Euler'in <em>Theoria motus corporum solidorum</em> (Katı Cisimlerin Hareket Kuramı) kitabında <em>momentum inertiae</em> adıyla sistematikleşti. Huygens bir kuşak önce sarkaç ve eğrisel hareketle uğraşırken benzer toplamları kullanmıştı; Newton ise <em>Principia</em>'da cismin ağırlık merkezinden ve şeklinden söz eder ama modern <strong>eylemsizlik momenti</strong> tablosunu kurmaz. Bugünkü <em>c = I/(mR²)</em> şekil katsayıları (küre 2/5, silindir 1/2, halka 1) bu analitik mekanik geleneğinin sonucudur; efsanevi 'yuvarlanan top' anlatılarına değil, integral hesabın sonucuna dayanırlar.",
    "Açısal momentumun korunumu önce gökyüzünden öğrenildi. 1850'de Arago'nun dönen dambıllarıyla sürtünme deneyleri ve ardından Paris'te inşa edilen büyük <strong>Foucault sarkacı</strong>, gözlemin yalnızca sarkaçtan değil Dünya'nın döndüğünden kaynaklandığına dair tartışmayı alevlendirdi; sarkacın düzlemi, açısal momentumun eksen ekseninde korunmasıyla açıklanır. Buz pateni üzerinde kollarını toplayan sporcu tablosu daha modern bir görseldir ama aynı denklemdir: dış tork ihmal edildiğinde <em>L = Iω</em> sabit kalır, eksen boyunca radyal iç kuvvetler <em>I</em> küçülürken <em>ω</em> büyür ve kasların yaptığı iç iş <em>K₂ − K₁</em> olarak dönme enerjisine aktarılır. Bu ayrım, ötelemedeki momentum korunumu ile örülmesi gereken ama sıkça karıştırılan bir köprüdür: momentum korunumu ivmenin ortalama kuvvetten, açısal momentum korunumu ise toplam dış torktan sıfır olduğunda gelir.",
    "Yuvarlanma hareketine gelince, Descartes ve Galileo'nun zamanına aktarılan 'hangi şekil daha çabuk iner?' yarışı tarihî olarak belirsizdir; erken modern kaynaklar daha çok düz kaymaya odaklanır. Kesin olan, 19. ve 20. yüzyıl mekanik ders kitaplarının kaymadan yuvarlanmayı <em>v = ωR</em> kısıtı altında Newton–Euler denklemlerinden türetmesidir: statik sürtünme iş yapmaz, yalnızca öteleme ile dönme arasında enerji paylaşımı kurar ve gereken minimum sürtünme <em>μ<sub>s,min</sub> = [c/(1 + c)] tan θ</em> ile ölçülür. Tren tekerlekleri, bowling topu ve depolanan enerji çarkları bugün hâlâ aynı <em>c</em> katsayılarıyla tasarlanır; sayfadaki dört cisimli yarış, bloktan halkaya kadar bu tabloyu aynı <em>m</em> ve <em>R</em> ile yalnızca kütle dağılımına göre sıralar.",
  ],
  core: [
    {
      heading: "Eylemsizlik momenti ve şekil katsayısı c",
      body:
        "Sabit bir eksen etrafında dönen katı cismin her kütle parçası <em>v<sub>i</sub> = ω r<sub>i</sub></em> süratiyle hareket eder; toplam dönme kinetik enerjisi <em>K = ½ I ω²</em> biçiminde yazılınca <strong>eylemsizlik momenti</strong> <em>I = ∑ m<sub>i</sub> r<sub>i</sub>²</em> (sürekli cisimde <em>∫ r² dm</em>) ortaya çıkar. Aynı toplam kütle ve dış yarıçap için kütlenin eksene yakınlığına göre <em>I</em> değişir: içi dolu kürede <em>I = (2/5)mR²</em>, silindirde <em>I = ½mR²</em>, ince halkada <em>I = mR²</em>. Karşılaştırmayı kolaylaştırmak için <em>c = I/(mR²)</em> tanımlanır; sayfadaki yarışta blok <em>c = 0</em>, küre 0,4, silindir 0,5, halka 1,0 değerlerini taşır. Kütle merkezi eksenden <em>d</em> kaydırıldığında <strong>paralel eksen teoremi</strong> <em>I = I<sub>km</sub> + md²</em> ekler. Net dış tork sıfır değilse <em>Iα = Στ</em> ile açısal ivme belirlenir; bu sayfa dengeyi değil sabit eksenli dönüşü inceler.",
      formula: "K = ½ I ω²,   I = c m R²,   I = I<sub>km</sub> + m d²",
      formulaNote:
        "c boyutsuz şekil katsayısıdır. Eşit m ve R'de büyük c, aynı tork altında daha küçük açısal ivme demektir.",
    },
    {
      heading: "Kaymadan yuvarlanma: ivme, sürtünme ve enerji payı",
      body:
        "Eğik düzlemde kaymadan yuvarlanan cisimde kütle merkezi <em>v = ωR</em> ve <em>a = αR</em> bağı ile öteleme ve dönme kilitlenir. Kütle merkezi için <em>m g sin θ − f<sub>s</sub> = m a</em>, eksen etrafında <em>f<sub>s</sub> R = I α = (c m R²)(a/R)</em> denklemleri birlikte çözülür; <em>f<sub>s</sub> = c m a</em> ve <strong>doğrusal ivme</strong> <em>a = g sin θ/(1 + c)</em> bulunur. Hem payda hem sürtünme denkleminde <em>m</em> ve <em>R</em> sadeleşir: aynı eğimde silindir halkadan her zaman daha çabuk iner, kütle veya tekerlek boyutu değiştirilerek yarış kazanılamaz. Temas noktası anlık olarak durduğu için statik sürtünme mekanik iş yapmaz; potansiyel enerjinin <em>1/(1 + c)</em> kadarı ötelemeye, <em>c/(1 + c)</em> kadarı dönüşe gider. Kaymaya geçiş için gereken minimum statik sürtünme <em>μ<sub>s,min</sub> = [c/(1 + c)] tan θ</em> ile ölçülür.",
      formula: "a = g sin θ / (1 + c)   ·   μ<sub>s,min</sub> = [c/(1 + c)] tan θ   ·   K<sub>öte</sub>/K = 1/(1 + c)",
      formulaNote:
        "c = 0 (kayan blok) için a = g sin θ ve μ<sub>s,min</sub> = 0; dönme olmayan cismin sürtünmeye ihtiyacı yoktur.",
    },
    {
      heading: "Açısal momentum korunumu ve iç mekanik iş",
      body:
        "Herhangi bir eksen için <strong>açısal momentum</strong> <em>L = Iω</em> (çoklu cisimde <em>L = ∑ I<sub>i</sub> ω<sub>i</sub></em>) tanımlanır. Newton'un dönme yasası <em>dL/dt = Στ<sub>dış</sub></em> olduğundan net dış tork sıfırken <em>L</em> zamanla değişmez. Buz patencisi kollarını içeri çektiğinde eksen boyunca radyal iç kuvvetler tork üretmez; <em>I</em> küçülür, <em>ω</em> büyür ve <em>L</em> sabit kalır. Dönme enerjisi ise <em>K = L²/(2I)</em> ifadesinde <em>I</em> paydada yer aldığı için <em>I</em> azalınca <em>K</em> artar; fark <em>W<sub>iç</sub> = K₂ − K₁</em> kasların yaptığı pozitif iç işten gelir. Sayfanın skater düzeneğinde varsayılan <em>I₁ = 3,6 kg·m²</em>, <em>ω₁ = 4 rad/s</em> iken <em>L = 14,40 kg·m²/s</em> korunur; <em>I₂ = 1,2 kg·m²</em> yapıldığında <em>ω₂ = 12 rad/s</em>, <em>K₁ = 28,80 J</em> → <em>K₂ = 86,40 J</em> ve <em>W<sub>iç</sub> = 57,60 J</em> okunur.",
      formula: "L = I ω = sabit   ·   K = L²/(2I)   ·   W<sub>iç</sub> = ΔK",
      formulaNote:
        "Dış tork sıfırken L korunması mekanik enerjiyi korumaz; enerji bütçesi iç kuvvetlerin yaptığı işle belirlenir.",
    },
    {
      heading: "Esnek olmayan eş eksenli kenetlenme",
      body:
        "Aynı mil üzerinde bağımsız dönen iki disk yüzey sürtünmesiyle kenetlendiğinde iç torklar eşit ve zıt yönlüdür (<em>τ₁ = −τ₂</em>), dolayısıyla toplam dış tork sıfırdır ve <em>I₁ω₁ + I₂ω₂ = L</em> korunur. Kayma bittiğinde ortak açısal hız <em>ω<sub>son</sub> = (I₁ω₁ + I₂ω₂)/(I₁ + I₂)</em> olur. Sürtünme kayma sırasında negatif iç iş yapar; başlangıç toplam dönme enerjisi <em>K<sub>ilk</sub> = ½I₁ω₁² + ½I₂ω₂²</em> ile son enerji <em>K<sub>son</sub> = ½(I₁ + I₂)ω<sub>son</sub>²</em> arasındaki fark ısıdır. Azaltılmış kütle <em>μ<sub>red</sub> = I₁I₂/(I₁ + I₂)</em> ile <em>ΔK = −½ μ<sub>red</sub>(ω₁ − ω₂)²</em> yazılır. Varsayılanda <em>I₁ = 2</em>, <em>ω₁ = 10</em>, <em>I₂ = 3</em>, <em>ω₂ = −5 rad/s</em>: <em>ω<sub>son</sub> = 1 rad/s</em>, <em>L = 5 kg·m²/s</em>, <em>K<sub>ilk</sub> = 137,50 J</em>, <em>K<sub>son</sub> = 2,50 J</em>, ısı ≈ 135 J (% 98,2).",
      formula: "ω<sub>son</sub> = (I₁ω₁ + I₂ω₂)/(I₁ + I₂)   ·   ΔK = −½ [I₁I₂/(I₁ + I₂)](ω₁ − ω₂)²",
      formulaNote:
        "ω₁ + ω₂ işaretli büyüklüklerdir; zıt yönlü dönüşte toplam L küçülür ama yine korunur. τ<sub>k</sub> büyüklüğü ω<sub>son</sub> ve ΔK'yi değiştirmez, yalnızca süreyi kısaltır.",
    },
  ],
  lab: {
    intro:
      "Sayfada üç laboratuvar ve bir atölye bulunur. <a href='#yuvarlanma'>Kaymadan yuvarlanma yarışı</a> bölümünde dört cisim (<em>c</em> = 0, 0,4, 0,5, 1) aynı eğimde yarışır; <strong>Başlangıç değerleri</strong> varsayılan küreyi (<em>L = 4 m</em>, <em>θ = 20°</em>, <em>m = 2 kg</em>, <em>R = 0,15 m</em>) geri yükler, <strong>Veri tablosu</strong> tüm şekillerin ivme ve varış sürelerini listeler. <a href='#korunum'>Açısal momentum korunumu</a> skater modelinde <em>I</em> kaydırıcısını değiştirirken <em>L</em> kartının sabit kaldığını izleyin. <a href='#kenetlenme'>Eş eksenli kenetlenme</a> zıt yönlü <em>ω₂</em> ile enerji kaybını ölçer. <a href='#yuvarlanma-yarisi-atolyesi'>Yuvarlanma yarışı atölyesinde</a> silindir ile halkayı <em>L = 4 m</em>, <em>θ = 30°</em> koşullarında tahmin edip sayısal geri bildirimi karşılaştırın.",
    experiments: [
      {
        title: "Aynı kütlede hangi şekil önce varır?",
        predict:
          "Eğik düzlemde iki kilogramlık küre ile ince halka aynı yarıçapla bırakılırsa hangisi alt uca önce varır? Kütle ve yarıçapı iki katına çıkarmak varış süresini değiştirir mi?",
        do: "<strong>Eğik düzlemde kaymadan yuvarlanma yarışı</strong> bölümünde <strong>Başlangıç değerleri</strong>ne bas. Önce cismi <em>İnce halka</em> seçip <strong>Yarışı oynat</strong>; ardından <em>İçi dolu küre</em> ile tekrarla. Son olarak kütle ve yarıçap kaydırıcılarını iki katına çıkarıp küre yarışını yeniden çalıştır.",
        observe:
          "Varsayılan eğimde küre a ≈ 2,40 m/s², t ≈ 1,83 s, v ≈ 4,38 m/s ve μ<sub>s,min</sub> ≈ 0,104 okur; enerji payı yaklaşık % 71 öteleme / % 29 dönme. Halka a ≈ 1,96 m/s², t ≈ 2,02 s ile küreden sonra varır. Kütle 4 kg ve R = 0,30 m yapıldığında kürenin a ve t değerleri aynı kalır; yalnızca toplam kinetik enerji iki katına çıkar.",
        explain:
          "a = g sin θ/(1 + c) denkleminde m ve R yoktur; c büyüdükçe ivme küçülür. Kütle dağılımı eksenden uzaklaştıkça dönüşe daha çok enerji ayrılır ama öteleme ivmesi azalır. Paralel eksen teoremi boyutu değiştirse de şekil katsayısı c'yi değiştirmez.",
      },
      {
        title: "Kollar toplanınca ω neden üç katına çıkar?",
        predict:
          "Skater modelinde I₁ = 3,6 kg·m² ve ω₁ = 4 rad/s iken eylemsizlik aniden I₂ = 1,2 kg·m² olursa ω₂ kaç rad/s olmalı? L ve K kartlarından hangisi değişmez?",
        do: "<strong>Dış tork sıfırken açısal momentumun korunumu</strong> bölümünde <strong>Başlangıç değerleri</strong>ne bas, <strong>Geçişi canlandır</strong> düğmesine bas. I₂ kaydırıcısını 1,2 kg·m² dışında 2,4 ve 4,8 kg·m² değerlerine taşıyarak L kartını her seferinde kontrol et.",
        observe:
          "Varsayılanda L = 14,40 kg·m²/s sabit kalır; I₂ = 1,2 iken ω₂ = 12 rad/s, K₁ = 28,80 J → K₂ = 86,40 J ve W<sub>iç</sub> = 57,60 J ölçülür. I₂ iki katına çıkınca ω₂ altıya iner; L kartı yine 14,40 değerinde durur.",
        explain:
          "dL/dt = τ<sub>dış</sub> = 0 olduğundan Iω çarpımı korunur. K = L²/(2I) ifadesinde payda küçüldükçe enerji artar; eksen boyunca radyal çekme iş yapar ama tork üretmez. Eksik enerji kasların kimyasal enerjisinden gelir.",
      },
      {
        title: "Zıt yönlü diskler kenetlenince enerji nereye gider?",
        predict:
          "Üst disk ω₁ = +10 rad/s, alt disk ω₂ = −5 rad/s ile kenetlenince ortak ω<sub>son</sub> pozitif mi çıkar? Mekanik enerjinin yüzde kaçı ısıya gidebilir?",
        do: "<strong>Eş eksenli iki diskin kenetlenmesi</strong> bölümünde <strong>Başlangıç değerleri</strong>ne bas (<em>I₁ = 2</em>, <em>I₂ = 3 kg·m²</em>). <strong>Kenetlenmeyi canlandır</strong>; ardından ω₂'yi +5 rad/s yapıp aynı |ω| farkıyla ikinci bir deneme çalıştır.",
        observe:
          "Zıt yön koşulunda ω<sub>son</sub> = 1 rad/s, L = 5 kg·m²/s, K<sub>ilk</sub> = 137,50 J, K<sub>son</sub> = 2,50 J, ΔK = −135 J (yaklaşık % 98,2 kayıp). Aynı hızlarla aynı yöne döndüklerinde ω<sub>son</sub> = 7 rad/s olur ve enerji kaybı çok daha küçüktür.",
        explain:
          "Kenetlenme esnek olmayan bir açısal çarpışmadır: L korunur, K korunmaz. Kayıp ΔK = −½ μ<sub>red</sub>(ω₁ − ω₂)² ile bağıl hız farkının karesine bağlıdır; zıt yönlerde fark büyük olduğundan ısıya giden pay neredeyse tamamdır.",
      },
    ],
  },
  wow: [
    {
      title: "Tren tekerleği neden masif bir halka gibi tasarlanır?",
      body:
        "Raylı sistemlerde tekerlek göbekleri hafif alaşım iken dış jant kalın ve ağırdır; tasarımcılar kütleyi eksenden uzak tutarak eylemsizlik momentini büyütür. Bu, başlangıçta yavaş hızlanma gibi görünse de kaymadan yuvarlanmada titreşimi azaltır ve kütlenin yol boyunca stabil dönmesini sağlar. Sayfadaki ince halka (c = 1) modeli aşırı uçtur: aynı R'de ivme yarıya iner; gerçek tekerlek c değerini 0,5 ile 0,7 aralığında tutmaya çalışır.",
    },
    {
      title: "Foucault sarkacı Dünya mı dönüyor, sarkaç mı?",
      body:
        "1851'de Léon Foucault, 28 kg'lık küreyi 67 m ipli dev bir sarkaçla Paris Panthéon'unda sergiledi; gözlemciler salınım düzleminin saat başına yaklaşık 11° kaydığını gördü. Yerel çerçevede bakıldığında bu, sözde bir Coriolis etkisi gibi görünür; asıl açıklama sarkacın büyük açısal momentumunun yer çerçevesine göre sabit kalmasıdır. Dünya saat yönünün tersine döndükçe Kuzey yarımkürede salınım düzlemi saat yönünde kayar. Bu sayfadaki skater deneyi aynı L korunumunu mikro ölçekte gösterir.",
    },
    {
      title: "Bowling topu neden içi dolu?",
      body:
        "Bowling topunun içi yoğun bir çekirdek ve daha hafif bir kabuktan oluşur; böylece eylemsizlik momenti, homojen bir küreden biraz daha büyük ama tam bir halkadan çok daha küçük kalır. Kaymadan yuvarlanmada c büyüdükçe aynı enerjinin daha büyük payı dönüşe gider ve öteleme hızı düşer. Profesyonel yarışlarda top seçimi, bu c değerinin bant koşullarına göre ayarlanmasıyla ilgilidir; m ve R aynı kalsa bile iç dağılım hızı belirler.",
    },
  ],
  worked: {
    title: "30° eğimde silindir–halka yarışı ve enerji bilançosu",
    prompt:
      "Eşit kütle (m = 2 kg) ve eşit dış yarıçap (R = 0,15 m) ile içi dolu silindir (c = 0,5) ve ince halka (c = 1,0), θ = 30° eğimli L = 4 m uzunluğundaki düzlemin tepesinden kaymadan yuvarlanıyor (g = 9,81 m/s²). Her cismin ivmesini, varış süresini, alt uç hızını ve toplam kinetik enerjisini hesapla; silindirin ne kadar önde olduğunu birim denetimiyle göster.",
    steps: [
      "Ortak ivme formülü: sin 30° = 0,5. Silindir: a<sub>s</sub> = 9,81 × 0,5 / (1 + 0,5) = 4,905/1,5 = 3,27 m/s². Halka: a<sub>h</sub> = 4,905/2 = 2,45 m/s² (m/s² biriminde g ve sin θ boyutsuz).",
      "Varış süresi: t = √(2L/a). Silindir: t<sub>s</sub> = √(8/3,27) = 1,56 s. Halka: t<sub>h</sub> = √(8/2,45) = 1,81 s. Fark Δt = 0,25 s; silindir önde.",
      "Alt uç hızı: v = a t. Silindir v<sub>s</sub> = 3,27 × 1,56 = 5,11 m/s. Halka v<sub>h</sub> = 2,45 × 1,81 = 4,43 m/s. ω = v/R ile silindir ω ≈ 34,1 rad/s, halka ω ≈ 29,5 rad/s.",
      "Enerji: düşüş yüksekliği h = L sin θ = 2 m. Toplam K = m g h = 2 × 9,81 × 2 = 39,24 J her iki cisim için eşit (statik sürtünme iş yapmaz). Silindirde K<sub>öte</sub> = 39,24 × 2/3 = 26,16 J, K<sub>dön</sub> = 13,08 J; halkada pay % 50–% 50.",
      "Sayfada dene: atölyede silindir ve halkayı seç; ölçülen süreler 1,56 s ve 1,81 s, toplam enerji kartları 39,24 J göstermelidir. Yuvarlanma laboratuvarında cisim türlerini değiştirerek aynı a değerlerini doğrula.",
    ],
    result:
      "Silindir 5,11 m/s, halka 4,43 m/s ile alt uca varır. İkisi de 39,24 J enerji kazanmıştır. Halka kütlesinin daha büyük bir bölümünü eksenden uzakta taşır. Kaymadan yuvarlanırken enerjisinin daha büyük bölümü dönmeye ayrıldığı için silindirden 0,25 s sonra varır.",
  },
  misconceptions: [
    {
      myth: "Yuvarlanma yarışında daha ağır cisim daha çabuk iner.",
      truth:
        "a = g sin θ/(1 + c) ifadesinde kütle yoktur. Atölyede her iki cisim de m = 2 kg taşır; silindir halkadan önce varır çünkü kütlesi eksene daha yakındır (c = 0,5 &lt; 1). Kütle ve yarıçapı birlikte iki katına çıkarmak ivmeyi değiştirmez, yalnızca enerji ölçeğini büyütür.",
    },
    {
      myth: "Dış tork sıfırken açısal momentum korunursa dönme enerjisi de korunmalıdır.",
      truth:
        "L = Iω sabitken K = L²/(2I) paydada I taşır. Skater düzeneğinde L = 14,40 kg·m²/s sabit kalırken K 28,80 J'den 86,40 J'ye çıkar; W<sub>iç</sub> = 57,60 J kas işinden gelir. Enerji korunumu ancak yalnızca konservatif dış kuvvetlerle mümkündür.",
    },
    {
      myth: "İki disk kenetlenince sürtünme torku ortak açısal hızı ve ısınan enerjiyi değiştirir.",
      truth:
        "Sayfa notunda τ<sub>k</sub> öğretim amaçlı sabit tutulur ama ω<sub>son</sub> = (I₁ω₁ + I₂ω₂)/(I₁ + I₂) ve ΔK yalnızca başlangıç I ve ω değerlerine bağlıdır. Daha büyük τ<sub>k</sub> kenetlenmeyi hızlandırır, aynı son duruma ulaşılan enerji faturasını değiştirmez.",
    },
  ],
  glossary: [
    {
      term: "Eylemsizlik momenti (I)",
      definition:
        "Katı cismin sabit bir eksen etrafındaki dönme hareketine karşı gösterdiği direnç; I = ∑ mᵢ rᵢ² veya sürekli cisimde ∫ r² dm.",
    },
    {
      term: "Şekil katsayısı (c)",
      definition:
        "Eylemsizlik momentini c m R² biçiminde yazmayı sağlayan boyutsuz oran; küre 2/5, silindir 1/2, ince halka 1.",
    },
    {
      term: "Açısal momentum (L)",
      definition:
        "Dönme hareketinin momentum karşılığı; sabit eksen için L = Iω, birimi kg·m²/s.",
    },
    {
      term: "Kaymadan yuvarlanma",
      definition:
        "Temas noktasında anlık hızın sıfır olduğu yuvarlanma; v = ωR bağı ve statik sürtünme kısıtı altında a = g sin θ/(1 + c).",
    },
    {
      term: "İç mekanik iş",
      definition:
        "Sistem içi kuvvetlerin yaptığı iş; dış tork sıfırken L korunurken K değişimini W<sub>iç</sub> = ΔK olarak açıklar.",
    },
    {
      term: "Azaltılmış kütle (μ<sub>red</sub>)",
      definition:
        "İki eksenli kenetlenmede enerji kaybı formülünde I₁I₂/(I₁ + I₂) olarak geçen etkin eylemsizlik.",
    },
    {
      term: "Paralel eksen teoremi",
      definition:
        "Eylemsizlik momentini kütle merkezinden d kadar kaydırınca I = I<sub>km</sub> + m d² artışını veren kural.",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Fizik I</strong> ve <strong>Klasik Mekanik</strong> derslerinde bu sayfadaki skaler denklemler vektör ve tensör diline genişler. Üç boyutta <em><strong>L</strong> = <strong>I</strong> ω</em> bağıntısında <strong>I</strong> simetrik bir tensördür; asal eksenlerde çapraz terimler sıfırlanır ve sayfadaki dört model tek eksenli özel durum olur. Euler denklemi <em>d<strong>L</strong>/dt = <strong>τ</strong><sub>dış</sub></em> ile sabit yön ekseni yerine ön işlem ve nutasyon içeren cisim hareketini açıklar. Kaymadan yuvarlanma problemleri <strong>holonom kısıtlar</strong> (v = ωR) altında Lagrange mekaniğinde türetilir; genelleştirilmiş koordinat sayısı bir azalır. Enerji paylaşımı <em>1/(1 + c)</em> oranı, ileri düzeyde normal mod analizi ve tekerlek–ray etkileşiminin basitleştirilmiş girişidir.",
      "Kenetlenme deneyindeki enerji kaybı, <strong>makine elemanları</strong> ve fren sistemlerinde günlük bir sorudur: debriyaj disklerinin ısınması ΔK'nin tam karşılığıdır. Biyomekaniğe uzanan yolda patenci modelindeki radyal iç kuvvet, kas–tendon sisteminin yaptığı işin nicel ölçüsüne dönüşür. Gökyüzüne dönerseniz Kepler'in ikinci yasası (eşit alanlar) merkezî kuvvet altında açısal momentum korunumunun geometrik ifadesidir; bu sayfadan <a href='kepler-yasalari.html'>Kepler Yasaları</a> sayfasına geçiş doğaldır.",
    ],
    topics: [
      "Atalet tensörü ve asal eksenler",
      "Euler denklemleri ve üç boyutlu dönme",
      "Holonom kısıtlar ve Lagrange mekaniği",
      "Enerji–momentum korunumu ayrımı",
      "Debriyaj ve esnek olmayan çarpışma",
      "Kepler yörüngelerinde L korunumu",
    ],
  },
  quiz: [
    {
      question:
        "L = 4 m, θ = 20°, m = 2 kg, R = 0,15 m varsayılanında içi dolu kürenin alt uç hızı yaklaşık 4,38 m/s ölçülüyor. Yalnızca cismi ince halkaya çevirirseniz (diğer tüm kaydırıcılar sabit) alt uç hızı nasıl değişir?",
      options: [
        "Artar; halkanın tüm kütlesi dış çemberde olduğu için daha çabuk iner",
        "Aynı kalır; m ve R değişmediği için hız da değişmez",
        "Azalır; c = 1 büyük olduğu için ivme ve hız küçülür",
        "Önce artar sonra azalır; enerji paylaşımı hızı salınımlı yapar",
      ],
      answer: 2,
      explanation:
        "Halkada c = 1 olduğundan a = g sin 20°/2 ≈ 1,20 m/s²'ye düşer (kürede ≈ 2,40 m/s²). Aynı L için v = √(2 a L) kürenin yaklaşık 4,38 m/s değerinden belirgin şekilde küçük çıkar. Kütle dağılımı ivmede belirleyicidir, toplam kütle değil.",
    },
    {
      question:
        "Skater düzeneğinde I₁ = 3,6 kg·m² ve ω₁ = 4 rad/s sabitken I₂ = 0,9 kg·m² seçilirse ω₂ kaç rad/s olur ve K₂/K₁ oranı nedir?",
      options: [
        "ω₂ = 16 rad/s; oran 4",
        "ω₂ = 12 rad/s; oran 3",
        "ω₂ = 16 rad/s; oran 16/9",
        "ω₂ = 9,6 rad/s; oran 2,67",
      ],
      answer: 0,
      explanation:
        "L = 3,6 × 4 = 14,40 kg·m²/s korunur; ω₂ = L/I₂ = 14,40/0,9 = 16 rad/s. K₂/K₁ = (L²/2I₂)/(L²/2I₁) = I₁/I₂ = 3,6/0,9 = 4. Varsayılan I₂ = 1,2 kg·m² düzeninde ω₂ = 12 rad/s ve aynı oran I₁/I₂ = 3 olur; sayfadaki kartlarla doğrula.",
    },
    {
      question:
        "Kenetlenme bölümünde I₁ = 2 kg·m², ω₁ = 10 rad/s, I₂ = 3 kg·m², ω₂ = −5 rad/s varsayılanında ısıya giden enerji yaklaşık ne kadardır ve başlangıç kinetik enerjisinin yüzde kaçına karşılık gelir?",
      options: [
        "≈ 15 J; yaklaşık % 11",
        "≈ 45 J; yaklaşık % 33",
        "≈ 135 J; yaklaşık % 98",
        "≈ 137,5 J; % 100 (tüm enerji ısınır)",
      ],
      answer: 2,
      explanation:
        "ω<sub>son</sub> = (20 − 15)/5 = 1 rad/s, K<sub>ilk</sub> = 100 + 37,5 = 137,50 J, K<sub>son</sub> = ½ × 5 × 1² = 2,50 J. Kayıp 135 J, yani 135/137,5 ≈ % 98,2. ΔK formülü −½ × (6/5) × 15² = −135 J ile örtüşür.",
    },
  ],
  reasoning: [
    {
      title: "İçi dolu küre ile içi boş kabuk aynı anda inecek mi?",
      example:
        "Bir öğretmen iki aynı dış yarıçaplı topu serbest bırakır: biri homojen dolu küre, öbürü ince kabuk (halka gibi). Öğrenciler 'hepsi aynı anda varır, çünkü kütle ve yarıçap eşit' der. Öğretmen eğimi 30° yapıp ikisinin de kaymadan yuvarlandığını söyler; fakat alt uçta hızları farklı ölçülür.",
      prompt:
        "Öğrenci gerekçesindeki hangi varsayım yanlıştır? c katsayıları farklıyken hangi nicelik değişir, hangisi değişmez? Alt uç toplam kinetik enerjilerini karşılaştır.",
      model:
        "Öteleme yarışında yalnızca kütle belirleyiciyken kaymadan yuvarlanmada ivme a = g sin θ/(1 + c) ile şekle bağlıdır; dolu küre c = 0,4, kabuk c = 1 alır, küre daha önce varır. m ve R eşitse toplam K = m g L sin θ aynı kalır (30°, L = 4 m, m = 2 kg için 39,24 J). Fark hız paylaşımındadır: kürede öteleme payı daha büyüktür.",
    },
  ],
  next: [
    {
      href: "tork-denge.html",
      title: "Tork ve Denge: Kaldıraçtan Kayan Merdivene",
      why: "Dönme dinamiğinin öncülü: net tork ve eylemsizlik momenti Iα = Στ denklemi kaldıraç ve kiriş deneylerinde somutlanır.",
    },
    {
      href: "dairesel-hareket.html",
      title: "Dairesel Hareket: Hiç Yere Varmayan Düşüş",
      why: "ω ve açısal ivme dilini düzgün dairesel hareketle pekiştir; merkezcil ivme ile dönen çerçeve sözde kuvvetlerini karşılaştır.",
    },
    {
      href: "is-enerji.html",
      title: "İş, Enerji ve Güç Laboratuvarı",
      why: "Kenetlenmede kaybolan 135 J, iç iş W<sub>iç</sub> ve potansiyel–kinetik dönüşümlerini aynı enerji bütçesi çerçevesinde oku.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 1, 11.1 Rolling Motion",
      url: "https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion",
      note: "Kaymadan yuvarlanma ivmesi, şekil katsayıları ve eğik düzlem örnekleri (İngilizce, açık ders kitabı).",
    },
    {
      title: "OpenStax · University Physics Vol. 1, 11.3 Conservation of Angular Momentum",
      url: "https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum",
      note: "L korunumu, buz pateni örneği ve esnek olmayan çarpışmalar (İngilizce).",
    },
    {
      title: "The Feynman Lectures on Physics · Vol. I, Ch. 19: Center of Mass; Moment of Inertia",
      url: "https://www.feynmanlectures.caltech.edu/I_19.html",
      note: "Eylemsizlik momentinin tanımı ve katı cisimlerde dönme enerjisi (İngilizce, açık erişim).",
    },
  ],
  revision: "Aralık 2026",
};
