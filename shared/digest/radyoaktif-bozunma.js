window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["radyoaktif-bozunma"] = {
  slug: "radyoaktif-bozunma",
  title: "Radyoaktif Bozunma: Zar Atan Çekirdeklerin Saati",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Tek bir çekirdeğin ne zaman bozunacağını kimse söyleyemez; milyarlarcasının yarısının ne zaman gideceğini ise şaşmadan söyleriz. Rastlantı, sayı büyüdükçe yasaya dönüşür.",
  hook:
    "İki saattir bozunmadan duran bir F-18 çekirdeğinin önümüzdeki dakikada bozunma olasılığı, az önce oluşmuş bir F-18 çekirdeğininkiyle tıpatıp aynıdır: çekirdekler yaşlanmaz. Hangisinin ne zaman gideceğini kimse bilemez; yine de bir PET merkezi, sabah gelen dozun öğlene ne kadarının kalacağını dakikası dakikasına hesaplar. Tek tek rastlantısal olan bir şey nasıl bu kadar güvenilir bir saate dönüşür?",
  predict: "Süre dolduğunda başlangıçtaki yüz on iki noktadan kaçının parlak kalmasını beklersin?",
  transfer: {
    prompt: "Bir simülasyonda başlangıçta 80 çekirdek var. Bir yarı ömür sonunda 44 çekirdek kaldığını gördün. İkinci yarı ömrün sonunda kaç çekirdek kalmasını beklersin?",
    answer: "İlk ölçümden sonra hesabı kalan 44 çekirdekle yaparsın. Her birinin bir yarı ömür daha bozunmadan kalma olasılığı yarı olduğundan beklenen sayı 22’dir. Tek bir denemede sonuç bu değerin altında ya da üstünde çıkabilir."
  },
  bigIdea:
    "Her çekirdek yaşından ve komşularından bağımsız olarak birim zamanda aynı <strong>λ</strong> olasılığıyla bozunur; çok sayıda çekirdekte bu hafızasız rastlantı <em>N(t) = N₀e<sup>−λt</sup></em> yasasını doğurur ve yasadan göreli sapma kabaca 1/√N kadardır.",
  story: [
    "20 Ocak 1896'da Paris Bilimler Akademisi'nde Henri Poincaré, Röntgen'in gönderdiği ilk X ışını fotoğraflarını gösterdi. Henri Becquerel ışınların tüpün neresinden çıktığını sordu; yanıt, tüpün parlayan cam duvarıydı. Becquerel hemen bir soruya takıldı: güneş ışığıyla parlayan fosforışıl maddeler de böyle delici ışınlar salıyor olabilir miydi? Kalın siyah kâğıda sarılı fotoğraf plakalarının üstüne uranyum tuzu kristalleri koyup güneşe çıkardı; banyo edilen plakalarda kristallerin silüeti belirdi ve bunu Akademi'ye bildirdi. 26 ve 27 Şubat'ta güneş ancak ara ara göründü; hazırladığı düzenekleri bir çekmeceye kaldırdı. 1 Mart'ta plakaları yine de banyo etti. 2 Mart'taki notuna göre çok zayıf görüntüler bekliyordu, ama silüetler büyük bir şiddetle çıktı. Mayıs'a kadar süren deneylerle ışınımın güneşe gerek duymadan uranyumun kendisinden geldiğini gösterdi. Olay çoğu zaman saf bir 'şans eseri keşif' diye anlatılır; Becquerel'in notu ise şansın, zayıf bir sonuç bekleyip yine de bakan bir deneyciye denk geldiğini gösterir. 1898'de Marie Curie, uranyum cevherinin içerdiği uranyumun açıklayabileceğinden daha etkin olduğunu ölçtü; Pierre Curie ile birlikte kimyasal ayırmayla polonyumu ve radyumu buldular ve olaya <strong>radyoaktivite</strong> adını verdiler. 1903 Nobel Fizik Ödülü Becquerel ile Curie'ler arasında paylaştırıldı.",
    "İlk yarı ömür ölçümü genellikle Ernest Rutherford'a verilir. Rutherford 1900'de Montreal'deki McGill Üniversitesi'nde toryum bileşiklerinden sızan radyoaktif bir gazı, bugün radon-220 dediğimiz 'yayıntıyı' inceliyordu. Gazın ışınımı geometrik bir dizi gibi azalıyor, yaklaşık bir dakikada yarıya iniyordu (bugünkü değer 55.6 saniye). Odanın karşı ucundaki bir kapının açılıp kapanmasının bile ölçümü belirgin biçimde düşürdüğünü not etti: ölçtüğü şey hava akımına kapılan bir gazdı. Kimyacı Frederick Soddy ile birlikte vardıkları sonuç simyaya benziyordu: radyoaktif atomlar kendiliğinden başka elementlerin atomlarına dönüşüyordu. Soddy'nin yıllar sonraki anlatımına göre bunu kavradıkları an 'Rutherford, bu transmutasyon!' diye haykırmış; Rutherford ise simyacı sayılıp kafalarının koparılacağını söyleyerek bu kelimeden uzak durmasını istemişti. 1902'de toryumdan 'toryum X' adlı çok etkin bir madde ayırdılar: ayrılan maddenin etkinliği yaklaşık dört günde yarıya iniyor, geride kalan toryum ise etkinliğini aynı hızla geri kazanıyordu. 1902–1903'te yayımladıkları dönüşüm kuramının nicel çekirdeği bugün de kullandığımız üstel yasaydı. Atom çekirdeği henüz bilinmiyordu; onu 1911'de yine Rutherford bulacaktı.",
    "Üstel yasa bir ortalamadır; altında rastlantı yatar. 1905'te Viyanalı Egon von Schweidler, her atomun yaşından bağımsız, sabit bir olasılıkla dönüştüğünü varsayarak yasayı türetti ve sayımların bu yüzden dalgalanması gerektiğini öngördü. 1910'da Manchester'da Rutherford ve Hans Geiger bu dalgalanmayı tek tek saydı; matematikçi Harry Bateman da sayıların dağılımını veren formülü yazdı (aşağıdaki 'Vay' notlarından birine bak). Bateman aynı yıl, bir radyoaktif maddenin kızına, kızın da torununa dönüştüğü zincirlerin denklemlerini genel olarak çözdü; sayfadaki Mo-99 → Tc-99m eğrileri onun adını taşır. Peki zar neden atılıyor? 1928'de George Gamow ve ondan bağımsız olarak Ronald Gurney ile Edward Condon, α bozunmasını kuantum mekaniğiyle açıkladı: α parçacığı çekirdeği çevreleyen enerji duvarını klasik olarak aşamaz, ancak tünelleyerek geçer ve duvara her çarpışında bunu çok küçük, sabit bir olasılıkla başarır. Kuantum mekaniği yalnızca bu olasılığı verir; tek bir çekirdeğin bozunma anını önceden söylemenin bilinen hiçbir yolu yoktur.",
    "Rastlantıdan doğan bu saat, bilimin en güvenilir saatlerinden biri oldu. 1949'da Chicago Üniversitesi'nde Willard Libby ile James Arnold, canlılar öldükten sonra yenilenmeyen karbon-14'ün azalmasından yaş ölçtüler ve yöntemi yaşı tarih kayıtlarından bilinen örneklerle sınadılar: firavun Zoser ve Sneferu'nun mezarlarından alınan ahşap için kayıtlar MÖ 2625 ± 75 diyordu, radyokarbon ortalaması MÖ 2800 ± 250 çıktı. Libby 1960 Nobel Kimya Ödülü'nü aldı. Bir bozunma zinciri de hastaneye girdi. 1938'de Emilio Segrè ve Glenn Seaborg, Berkeley siklotronunda döteronlarla bombardıman edilmiş molibdende, henüz adı bile konmamış 43 numaralı elementin 6.6 saatlik bir izomerini ve onun 67 saatlik molibden annesini buldu (bugünkü değerler 6.0 ve 65.9 saat). 1958'de Brookhaven Ulusal Laboratuvarı'nda Walter Tucker ve Margaret Greene ilk Tc-99m jeneratörünü yaptı; Powell Richards 1960'ta Tc-99m'yi tıbbi izleyici olarak önerdi. İngilizcede 'moly cow' (molibden ineği) diye anılan bu jeneratörden Tc-99m genellikle her gün 'sağılır' ve bugün dünyada yılda on milyonlarca görüntüleme onunla yapılır.",
  ],
  core: [
    {
      heading: "Hafızasız zar: çekirdekler yaşlanmaz",
      body:
        "Yetişkin bir insanın önümüzdeki yıl içinde ölme olasılığı yaşla artar; bir çekirdeğinki artmaz. Bozunmamış her çekirdek, ne kadar zamandır var olursa olsun, kısa bir dt aralığında aynı <strong>λ·dt</strong> olasılığıyla bozunur. Bu tek varsayımdan, bir çekirdeğin t süresince hayatta kalma olasılığının e<sup>−λt</sup> olduğu çıkar. Üstel fonksiyon geçmişi unutur: t kadar yaşamış bir çekirdeğin s kadar daha yaşama olasılığı, yeni oluşmuş birininkiyle aynıdır. Sayfa tam bunu yapar: her adımda (Δt = T½/200) yaşayan her çekirdek kendi zarını atar ve p = 1 − e<sup>−λΔt</sup> = 3.460×10⁻³ olasılıkla bozunur; bu sayı her izotop ve her adım için aynıdır. Izgarada yaşayan bir çekirdeğe dokunursan altyazı da aynı şeyi söyler: 'bozunma olasılığı yaşına bağlı değil'.",
      formula: "P(T > t) = e<sup>−λt</sup>  ·  P(T > t + s | T > t) = e<sup>−λs</sup>",
      formulaNote:
        "T bir çekirdeğin bozunma anıdır. Koşullu olasılıkta t görünmez: geçen süre geleceği değiştirmez. Bu hafızasızlık özelliğine sahip tek sürekli dağılım üstel dağılımdır.",
    },
    {
      heading: "dN/dt = −λN ve logaritmanın doğrusu",
      body:
        "N çekirdeğin her biri dt içinde λ·dt olasılıkla bozunursa beklenen kayıp −dN = λN·dt olur: azalma hızı kalan miktarla orantılıdır. Değişkenleri ayır, dN/N = −λ·dt, iki yanın integralini al: ln(N/N₀) = −λt, yani N(t) = N₀e<sup>−λt</sup>. Logaritma alınca yasa bir doğruya dönüşür: ln N = ln N₀ − λt, eğimi −λ. Sayfadaki <strong>λ: ln N – t eğiminden</strong> kartı bu doğruyu ölçülen noktalara en küçük kareler yöntemiyle uydurur ve her noktayı N ile ağırlıklandırır, çünkü az sayıda çekirdeğin ln N'si daha gürültülüdür (Var(ln N) ≈ 1/N). Bir uyarı: diferansiyel denklem <em>beklenen</em> değeri anlatır. Gerçek N(t) bir merdivendir; her basamak bir bozunmadır ve basamakların yeri rastlantısaldır.",
      formula: "dN/dt = −λN  ⇒  N(t) = N₀·e<sup>−λt</sup>  ⇔  ln N = ln N₀ − λt",
      formulaNote:
        "λ'nın birimi zamanın tersidir (s⁻¹, min⁻¹, yıl⁻¹). Logaritmik eksende eğri doğru olur; eğimden λ, ondan da yarı ömür okunur.",
    },
    {
      heading: "Yarı ömür, ortalama ömür ve aktivite",
      body:
        "N(T½) = N₀/2 koşulundan T½ = ln 2/λ çıkar. Her yarı ömürde kalan yarıya iner; başlangıçta ne kadar madde olduğu fark etmez. Bir çekirdeğin ortalama ömrü τ = 1/λ = T½/ln 2 ≈ 1.443·T½'dir; τ kadar süre sonra e⁻¹ ≈ %36.8 kalır. F-18 için T½ = 109.77 dakika, λ = 6.315×10⁻³ min⁻¹ = 1.052×10⁻⁴ s⁻¹ ve τ = 158.36 dakikadır; sayfanın model notu bu sayıları yazar. Laboratuvarda çoğu zaman çekirdek sayısını değil, birim zamandaki bozunmayı ölçeriz: <strong>aktivite</strong> A = λN, birimi <strong>becquerel</strong> (1 Bq = saniyede bir bozunma). 370 MBq'lik bir F-18 dozunda bu yüzden N = A/λ ≈ 3.5×10¹² çekirdek vardır. A, N ile orantılı olduğu için o da aynı yarı ömürle söner.",
      formula: "T½ = ln 2/λ ≈ 0.693/λ  ·  τ = 1/λ  ·  A = λN = A₀e<sup>−λt</sup>",
      formulaNote: "Eski aktivite birimi curie, yaklaşık bir gram radyumun aktivitesidir: 1 Ci = 3.7×10¹⁰ Bq.",
    },
    {
      heading: "Binom, Poisson ve 1/√N kuralı",
      body:
        "Her çekirdek t anına kadar q = e<sup>−λt</sup> olasılıkla hayatta kalır ve çekirdekler birbirinden bağımsızdır. Bu yüzden kalan sayı, yazı tura sayar gibi bir <strong>binom dağılımı</strong> izler: ortalaması N₀q, standart sapması σ = √(N₀q(1 − q)). t = T½'de q = 1/2 ve σ = √N₀/2 olur; göreli sapma tam olarak 1/√N₀'dır: N₀ = 100 için %10, 2500 için %2. Geç zamanlarda (q ≪ 1) ya da kısa bir aralıktaki bozunmaları saydığında dağılım <strong>Poisson</strong>'a yaklaşır: σ = √<span class=ov>N</span>. Sayfanın <strong>Beklenen dalgalanma σ (binom)</strong> kartı ilkini, alt satırındaki 'Poisson sınırı' ikincisini gösterir; aktivite histogramındaki bant da ±√m genişliğinde bir Poisson bandıdır. Kuralın özü: çekirdek sayısını 100 katına çıkarırsan göreli gürültü 10 kat küçülür. 10¹² çekirdekte milyonda birdir; makroskobik bir numunenin bozunması bu yüzden kusursuz bir eğri gibi görünür.",
      formula: "σ = √(N₀q(1 − q)),  q = e<sup>−λt</sup>  ·  t = T½ iken σ/<span class=ov>N</span> = 1/√N₀",
      formulaNote: "Poisson sınırında (q ≪ 1) σ ≈ √<span class=ov>N</span>. Ortalaması m olan bir sayımın göreli gürültüsü kabaca 1/√m'dir.",
    },
    {
      heading: "Zincirler: Bateman çözümü ve geçici denge",
      body:
        "Ana çekirdek A, kendisi de radyoaktif olan bir B kızına dönüşüyorsa B'nin sayısı iki akışın farkıyla değişir: A'dan gelenler eksi bozunanlar. Mo-99 bozunmalarının yalnızca f = %87.6'sı Tc-99m'ye gider, kalanı doğrudan Tc-99'a iner. Bu doğrusal sistemi 1910'da Bateman çözdü. Yeni sağılmış bir jeneratörde B önce birikir, sonra tepe yapar; türevi sıfıra eşitlersen t<sub>max</sub> = ln(λ<sub>B</sub>/λ<sub>A</sub>)/(λ<sub>B</sub> − λ<sub>A</sub>) çıkar ve o anda λ<sub>B</sub>N<sub>B</sub> = f·λ<sub>A</sub>N<sub>A</sub> olur. Ana daha uzun yaşıyorsa birkaç B yarı ömrü sonra e<sup>−λ<sub>B</sub>t</sup> terimi söner ve B annesinin yarı ömrüyle azalır: <strong>geçici denge</strong>, A<sub>B</sub>/A<sub>A</sub> → fλ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>). Mo-99/Tc-99m için bu oran 1.100'dür (f = 1), gerçek dallanmayla 0.964. Ana çok daha uzun yaşıyorsa (U-238 ile zincirin aşağısındaki Ra-226 gibi) oran f'ye iner: <strong>seküler denge</strong>. Ana kızdan kısa yaşıyorsa denge kurulmaz; kız sonunda kendi yarı ömrüyle söner.",
      formula:
        "dN<sub>B</sub>/dt = fλ<sub>A</sub>N<sub>A</sub> − λ<sub>B</sub>N<sub>B</sub>  ⇒  N<sub>B</sub>(t) = fN₀·λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>)·(e<sup>−λ<sub>A</sub>t</sup> − e<sup>−λ<sub>B</sub>t</sup>)",
      formulaNote:
        "Başlangıçta B hiç yok sayılmıştır (yeni sağılmış jeneratör). İki yarı ömür eşitse çözüm f·N₀·λt·e^(−λt) olur ve tepe t = 1/λ anındadır.",
    },
  ],
  lab: {
    intro:
      "Sayfa N₀ tane çekirdeğe tek tek zar attırır. Panelde <strong>Mod</strong> (Tek çekirdek türü ya da Bozunma zinciri A → B → C), <strong>İzotop</strong> menüsü (F-18, Tc-99m, I-131, Rn-222, C-14, Özel), <strong>Başlangıç sayısı N₀</strong> (100–2500), <strong>Hız</strong> kaydırıcısı ve <strong>Logaritmik eksen: ln N – t</strong> kutusu var. <strong>Tohum</strong> kutusu rastgele sayı üretecini başlatır: aynı tohum, N₀ ve izotop her seferinde birebir aynı koşuyu verir (sayıyı yaz, Enter'a bas). <strong>Yeni tohum</strong> rastgele bir tohum seçer, <strong>Aynı tohumla tekrarla</strong> koşuyu yineler; ikisi de önceki koşuyu soluk bir iz olarak bırakır. <strong>+1 T½</strong> bir sonraki yarı ömür katına gidip durur; <strong>Sıfırla</strong> aynı tohumla t = 0'dan başlatır ve koşu listesini siler. Hız ve log ekseni koşuyu bozmaz; N₀, izotop ya da mod değişince koşu baştan başlar. Kartlar kalan N'yi kuram ve σ ile, son aralığın aktivitesini, ln N doğrusundan uydurulan λ'yı ve yarı ömrü, N'nin N₀/2'ye ilk indiği anı ve farklı tohumlar arasındaki dağılımı verir. Aşağıdaki sayılar sayfada bu tohumlarla doğrulandı; Yeni tohum ile farklı ama σ ölçeğinde benzer değerler görürsün. Sayfa açılınca kendiliğinden oynar: rahat çalışmak için Hız'ı en sola (0.02 T½/s) çek.",
    experiments: [
      {
        title: "Her yarı ömürde yarısı, ama tam yarısı değil",
        predict:
          "F-18, N₀ = 1000 ve Tohum 1938 ile başlıyorsun. Bir, iki, üç ve dört yarı ömür sonra kaç çekirdek kalır? Kalan sayı her seferinde tam yarıya mı iner?",
        do: "Varsayılan ayarlarda Hız'ı en sola çek, <strong>Sıfırla</strong>'ya bas, sonra <strong>+1 T½</strong> düğmesine dört kez bas. Her basışta Kalan çekirdek N kartını ve alt satırındaki σ farkını, Beklenen dalgalanma σ (binom) kartını oku; N ≤ N₀/2 olduğu ilk an kartına da bak. Sonra dört kez daha basıp koşuyu 8 T½'de bitir.",
        observe:
          "N = 494, 263, 139, 61; kuram 500, 250, 125, 62.5. Alt satırlar −0.38σ, +0.95σ, +1.34σ, −0.20σ der; σ kartı ±15.8 (3.2 %), ±13.7 (5.5 %), ±10.5 (8.4 %), ±7.7 (12.2 %) gösterir. Ardışık oranlar 0.494, 0.532, 0.529, 0.439. N ≤ N₀/2 olduğu ilk an kartı 109.22 min der (−0.5 %). Koşu 8 T½'de 7 çekirdekle biter; alt satır 'kuram 3.9 · fark +79.2 % (+1.57σ)'.",
        explain:
          "Her çekirdek bağımsız bir zar atar. Yarı ömür, tek bir çekirdeğin o süre içinde bozunma olasılığının 1/2 olduğu süredir; sayının tam yarıya inmesi değil. Oranların beklenen değeri 1/2'dir, kendileri değil. Sapmalar σ'nın bir iki katı içinde kalır, ama göreli σ N küçüldükçe büyür: sondaki %79'luk fark ürkütücü görünür, oysa yalnızca 1.6σ'dır.",
      },
      {
        title: "ln N doğrusundan yarı ömür ve izotopların ortak saati",
        predict:
          "Logaritmik eksende N(t) nasıl görünür? Eğimden bulunan T½ gerçek değere ne kadar yakın çıkar? F-18 yerine C-14 seçsen ama tohumu aynı bıraksan koşu değişir mi?",
        do: "Tohum 1938, N₀ = 1000, F-18 iken <strong>Logaritmik eksen: ln N – t</strong> kutusunu işaretle, Sıfırla'ya, ardından bir kez +1 T½ düğmesine bas. λ ve T½ = ln2/λ (uydurma) kartlarını oku, imleci N(t) grafiğinde ilk kesikli dikey çizgiye getir. Sonra +1 T½ düğmesine yedi kez daha basıp koşuyu bitir. En son İzotop menüsünden C-14'ü seç ve +1 T½ düğmesine bir kez bas.",
        observe:
          "Ölçülen amber merdiven bir doğru boyunca iner; pembe kesikli uydurma doğrusu turkuaz kuram doğrusunun hemen yanından geçer, bant geç zamanlarda genişler. 1 T½'de λ = 6.25×10⁻³ /min (−1.0 %), T½ = 110.90 min (+1.0 %); imleç kutusu 'ln N = 6.203 · kuram 6.215' yazar. Koşu sonunda uydurma 111.50 min (+1.6 %). C-14'te Zaman t kartı 5700 yıl gösterir, N yine 494; uydurma 5759 yıl (+1.0 %), N ≤ N₀/2 anı 5672 yıl (−0.5 %).",
        explain:
          "ln N = ln N₀ − λt olduğu için eğim doğrudan −λ'yı verir. Sayfanın uydurması koşu sonunda tohumdan tohuma yaklaşık %4 oynar (N₀ = 1000); birkaç yüzdelik fark bu yüzden beklenen bir şeydir. Model zamanı T½ biriminde saydığı için aynı tohum ve N₀ her izotopta aynı koşuyu üretir: yasa evrenseldir, yalnızca saatin birimi değişir.",
      },
      {
        title: "Az çekirdek titrer, çok çekirdek çizgiye yapışır",
        predict:
          "N₀'ı 100'den 2500'e, yani 25 katına çıkarırsan t = T½'deki dalgalanma σ kaç katına çıkar? Göreli dalgalanma σ/N kaç kat küçülür?",
        do: "Hız en solda kalsın (izotop fark etmez). Tohum'a 1 yazıp Enter'a bas, sonra N₀'ı 100'e getir (liste silinir, tohum 1 baştan başlar) ve +1 T½ düğmesine bas. Ardından Tohum'a sırayla 2, 3, 4, 5, 6 yaz; her birinde Enter ve +1 T½. Koşular arası N(T½) kartını oku. Sonra N₀'ı 2500'e çek (tohum 6 baştan başlar), +1 T½ düğmesine bas ve 1'den 5'e kadar tohumları aynı yolla ekle.",
        observe:
          "N₀ = 100'de N(T½) = 54, 55, 45, 49, 46, 51; kart s = 4.1 (8.2 %), kuram σ = 5.0 (10.0 %). N₀ = 2500'de 1232, 1249, 1284, 1258, 1213, 1267; s = 25.3 (2.0 %), kuram σ = 25.0 (2.0 %). Beklenen dalgalanma kartı da ±5.0 (10.0 %) ve ±25.0 (2.0 %) yazar.",
        explain:
          "T½'de σ = √N₀/2: N₀ 25 kat büyüyünce σ 5 kat büyür (5 → 25) ama göreli σ = 1/√N₀ 5 kat küçülür (%10 → %2). Altı tohumdan hesaplanan s'nin kendisi de yaklaşık ±%30 belirsizdir; 4.1 ile 5.0 arasındaki fark bu yüzden olağandır. Yeni tohum ve +1 T½ ile koşu ekledikçe s kurama yaklaşır.",
      },
      {
        title: "Hastanedeki inek: Mo-99 → Tc-99m jeneratörü",
        predict:
          "Yeni sağılmış bir jeneratörde (içinde hiç Tc-99m yokken) Tc-99m sayısı kaç saat sonra en büyük olur? Birkaç gün sonra Tc-99m aktivitesi Mo-99'unkinden küçük mü, ona eşit mi, büyük mü olur?",
        do: "Tohum'a 1938 yazıp Enter'a bas. Mod menüsünden Bozunma zinciri A → B → C'yi seç (Zincir: Mo-99 → Tc-99m → Tc-99), N₀'ı 2500 yap ve koşunun bitmesini bekle (varsayılan hızda yaklaşık 15 saniye). Tc-99m tepesi t<sub>max</sub> ve Denge oranı A<sub>B</sub>/A<sub>A</sub> kartlarını oku. Sonra <strong>Gerçek dallanma</strong> kutusunu işaretle; koşu baştan başlar, yine sonuna kadar bekle.",
        observe:
          "Tepe kartı 22.84 h, alt satırı 'ölçülen 182 · Bateman 179.2'. Aktivite grafiğinde kesikli Bateman eğrileri t max çizgisinde kesişir; sonra Tc-99m eğrisi Mo-99'unkinin üstünde kalır. Log ekseni açıksa mor ln N(Tc-99m) çizgisi yaklaşık 44 saatten sonra amber Mo-99 doğrusuna paralel iner. Koşu 201.92 h'te biter: denge oranı 1.099 ± 0.011, kuram 1.100. Dallanmayla tepe yine 22.84 h'te ama 153 çekirdekte (Bateman 157.0); oran 0.980 ± 0.014, kuram 0.964.",
        explain:
          "Tc-99m (6 saat) annesinden (66 saat) çok hızlı bozunur; birikim, kaybın kazanca yetiştiği t<sub>max</sub>'ta durur. f = 1 iken o anda iki aktivite eşittir; dallanmayla A<sub>B</sub> = 0.876·A<sub>A</sub> olur. Birkaç Tc-99m yarı ömrü sonra Tc-99m annesinin yarı ömrüyle azalır, aktiviteler sabit oranda kilitlenir: geçici denge. Oranın 1'i aşması, önceden birikmiş Tc-99m stoğunun da azalarak bozunmaya katkı vermesindendir; gerçek dallanmada bozunmaların %12.4'ü Tc-99m'yi atladığından oran 1'in altına iner.",
      },
    ],
  },
  wow: [
    {
      title: "525'e 525",
      body:
        "1910'da Rutherford ve Geiger, polonyum kaplı küçük bir diskin karşısındaki çinko sülfür ekranda α pırıltılarını beş gün boyunca gözle saydı; gözlerini dinlendire dinlendire, her pırıltıda elle bir devre kapatıp onu kayıt şeridine işlediler. Sonuç: 2608 tane 7.5 saniyelik aralıkta 10 097 parçacık, aralık başına ortalama 3.87. Bateman'ın formülü (bugün Poisson dağılımı diyoruz) tam üç parçacıklı aralık sayısı için 525 öngördü; sayılan da 525'ti. Yazarlar uyumu 'mükemmel' bulur, en büyük sapmayı da yazar (dört parçacıklı aralıklar yaklaşık %5 fazla); olasılığı 600'de birden küçük 11 parçacıklı aralıklarda bile tutan eşleşmeye ise dürüstçe 'kuşkusuz rastlantı' derler.",
    },
    {
      title: "Bilerek korunan eski yarı ömür",
      body:
        "Radyokarbon laboratuvarları yaşları bugün de 5568 yıllık 'Libby yarı ömrü' ile hesaplar; güncel değer ise 5700 ± 30 yıl. Libby 1949'da 5720 ± 47 yıl kullanmış, değer kısa süre sonra 5568 ± 30'a çekilmiş, 1960'ların başında 5730 ± 40'a düzeltilmişti. 1962'de Cambridge'deki Radyokarbon Konferansı eski yayınlarla tutarlılık için 5568'de kalmaya karar verdi. 'Geleneksel radyokarbon yaşı' bu yüzden −8033 · ln F yıl olarak hesaplanır (F, örnekteki ¹⁴C'nin modern değere oranı; 8033 yıl, 5568'in ortalama ömrü) ve 'günümüz' 1950 sayılır. Fark, ağaç halkaları ve başka arşivlerle kurulan kalibrasyon eğrisinde düzelir: kalibre edilmiş takvim yaşı bundan etkilenmez.",
    },
    {
      title: "Evrenin yaşının milyar katı",
      body:
        "Bizmut-209 uzun süre kararlı sanıldı. 2003'te Orsay'daki bir ekip onun α bozunmasını yakaladı; 2012'de Gran Sasso'da doğrulanan yarı ömür 2.01×10¹⁹ yıl, evrenin yaşının (13.8 milyar yıl) milyar katından fazla. Böyle bir yarı ömür beklenerek değil, sayılarak ölçülür: A = λN. Bir kilogram bizmutta yaklaşık 2.9×10²⁴ çekirdek vardır ve bunlardan saatte yalnızca 11 kadarı bozunur. Çekirdek sayısı yeterince büyükse en tembel zar bile okunabilir.",
    },
  ],
  worked: {
    title: "Jeneratörde Tc-99m ne zaman tepe yapar?",
    prompt:
      "Bir Mo-99/Tc-99m jeneratörü t = 0'da tamamen sağılmış: içinde N₀ = 2500 Mo-99 çekirdeği var, Tc-99m yok (sayfanın zincir modu). T½(Mo-99) = 65.924 h, T½(Tc-99m) = 6.0072 h; önce bütün Mo-99 bozunmalarının Tc-99m'ye gittiğini varsay (f = 1). (a) Tc-99m sayısı ne zaman en büyük olur ve kaçtır? (b) O anda iki aktiviteyi karşılaştır. (c) Uzun sürede A<sub>B</sub>/A<sub>A</sub> neye yaklaşır; gerçek dallanma (f = 0.876) bunu nasıl değiştirir?",
    steps: [
      "Bozunma sabitleri: λ<sub>A</sub> = ln 2 / 65.924 h = 0.010514 h⁻¹ ve λ<sub>B</sub> = ln 2 / 6.0072 h = 0.11539 h⁻¹. Tc-99m'nin dengesi dN<sub>B</sub>/dt = λ<sub>A</sub>N<sub>A</sub> − λ<sub>B</sub>N<sub>B</sub>; N<sub>B</sub>(0) = 0 koşuluyla çözüm Bateman formülüdür: N<sub>B</sub>(t) = N₀·λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>)·(e<sup>−λ<sub>A</sub>t</sup> − e<sup>−λ<sub>B</sub>t</sup>).",
      "Tepe için türevi sıfıra eşitle: λ<sub>B</sub>e<sup>−λ<sub>B</sub>t</sup> = λ<sub>A</sub>e<sup>−λ<sub>A</sub>t</sup>, yani e<sup>(λ<sub>B</sub> − λ<sub>A</sub>)t</sup> = λ<sub>B</sub>/λ<sub>A</sub>. Buradan t<sub>max</sub> = ln(λ<sub>B</sub>/λ<sub>A</sub>)/(λ<sub>B</sub> − λ<sub>A</sub>) = ln 10.974 / 0.10487 h⁻¹ = 2.3955 / 0.10487 h⁻¹ ≈ 22.84 h. Sayfanın Tc-99m tepesi t<sub>max</sub> kartı da 22.84 h yazar.",
      "Tepedeki sayı: tepe koşulu e<sup>−λ<sub>A</sub>t</sup> = (λ<sub>B</sub>/λ<sub>A</sub>)·e<sup>−λ<sub>B</sub>t</sup> çözüme konunca şık bir sadeleşme çıkar: N<sub>B</sub>(t<sub>max</sub>) = N₀e<sup>−λ<sub>B</sub>t<sub>max</sub></sup> = 2500 × e<sup>−2.6357</sup> = 2500 × 0.07167 ≈ 179.2 çekirdek. Bu, sayfanın Bateman değeridir; Tohum 1938 ile ölçülen 182.",
      "Aktiviteler: tepede dN<sub>B</sub>/dt = 0 olduğu için λ<sub>B</sub>N<sub>B</sub> = λ<sub>A</sub>N<sub>A</sub>. Sayılarla N<sub>A</sub> = 2500 × e<sup>−0.24017</sup> ≈ 1966; A<sub>A</sub> = 0.010514 h⁻¹ × 1966 ≈ 20.7 h⁻¹ ve A<sub>B</sub> = 0.11539 h⁻¹ × 179.2 ≈ 20.7 h⁻¹. İki aktivite tam bu anda eşittir; bundan sonra Tc-99m'ninki Mo-99'unkini geçer.",
      "Uzun sürede e<sup>−λ<sub>B</sub>t</sup> söner: N<sub>B</sub>/N<sub>A</sub> → λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>), yani A<sub>B</sub>/A<sub>A</sub> → λ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>) = 0.11539/0.10487 ≈ 1.100. Gerçek dallanmada N<sub>B</sub> her an f katına iner; t<sub>max</sub> değişmez, oran 0.876 × 1.100 ≈ 0.964 olur. Oranın %99'una t = ln 100/(λ<sub>B</sub> − λ<sub>A</sub>) ≈ 43.9 h'te varılır.",
    ],
    result:
      "Modelde yavru çekirdek sayısı önce artar, sonra azalır. Eğrinin tepesinde eğim sıfırdır. Bu anda üretim ve bozunma hızları eşittir, iki çekirdek türünün sayılarının eşit olması gerekmez. Simülasyondaki tek koşunun tam sayılı çıktısı ile sürekli kuramsal eğriyi bu ayrımı koruyarak oku.",
  },
  misconceptions: [
    {
      myth: "Uzun süredir bozunmamış bir çekirdeğin 'sırası yaklaşmıştır'.",
      truth:
        "Çekirdeğin hafızası yoktur: hayatta kalan her çekirdeğin önümüzdeki bir yarı ömür içinde bozunma olasılığı, yaşı ne olursa olsun 1/2'dir. Sayfa her adımda her çekirdeğe aynı p = 3.460×10⁻³ ile zar attırır; ızgarada yaşayan bir çekirdeğe dokununca altyazı 'bozunma olasılığı yaşına bağlı değil' der. Yaşla artan ölüm riski canlılara özgüdür; çekirdekler yaşlanmaz.",
    },
    {
      myth: "Yarı ömür yarısının gittiği süreyse, iki yarı ömürde hepsi biter.",
      truth:
        "Her yarı ömür kalanın yarısını götürür: iki T½ sonra dörtte bir, üç T½ sonra sekizde bir kalır. Azalma doğrusal değil üsteldir. Sonlu bir numunede son çekirdek de rastlantısal bir anda gider: N₀ = 100 ve Tohum 1938 ile son çekirdek 703.08 dakikada (6.4 T½) bozunur; aynı tohum ve N₀ = 1000 ile 8 T½ sonunda hâlâ 7 çekirdek vardır.",
    },
    {
      myth: "Isıtırsan ya da bileşiğe sokarsan bozunma hızlanır; tıpkı kimyasal tepkimeler gibi.",
      truth:
        "Bozunmayı çekirdeğin içindeki keV–MeV düzeyindeki enerjiler yönetir; sıcaklık ve kimyasal bağlar ise eV düzeyindedir. Marie Curie'nin 1898'de gördüğü gibi uranyum bileşiklerinin etkinliği yalnızca içerdikleri uranyum miktarına bağlıdır; ışınımın kimyadan değil atomun derinlerinden (bugün biliyoruz: çekirdekten) geldiğinin ilk ipuçlarından biri budur. İstisnalar atom elektronlarının işe karıştığı durumlardır ve çoğu çok küçüktür. Çarpıcı olanı çıplak renyum-187'dir: nötr atomda yaklaşık 42 milyar yıl olan yarı ömür, bütün elektronları sökülünce 32.9 yıla iner (GSI Darmstadt, 1996).",
    },
    {
      myth: "Kız çekirdeğin aktivitesi annesininkini geçemez; sonuçta bütün kızlar anneden gelir.",
      truth:
        "Geçici dengede geçebilir. Ba-140'ın (12.75 gün) bütün bozunmaları La-140'a (1.68 gün) gider; denge kurulunca La-140 aktivitesi Ba-140'ınkini yaklaşık %15 aşar. Fazlalık, daha önce birikmiş ve azalmakta olan kız stoğundan gelir. Sayfada f = 1 ile Tc-99m de Mo-99'u geçer: oran λ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>) = 1.100, ölçülen 1.099 ± 0.011 (Tohum 1938, N₀ = 2500). Gerçek jeneratörde ise bozunmaların %12.4'ü Tc-99m'yi atlar ve oran 0.964'e iner; Gerçek dallanma kutusuyla sayfa 0.980 ± 0.014 ölçer.",
    },
  ],
  glossary: [
    { term: "Bozunma sabiti (λ)", definition: "Bozunmamış bir çekirdeğin birim zamanda bozunma olasılığı; birimi s⁻¹. Çekirdeğin yaşına bağlı değildir." },
    { term: "Yarı ömür (T½)", definition: "Bir çekirdeğin bozunma olasılığının 1/2'ye ulaştığı süre; çok sayıda çekirdekte sayının yarıya indiği süre. T½ = ln 2/λ." },
    { term: "Ortalama ömür (τ)", definition: "Çekirdeklerin bozunmadan önce ortalama yaşadığı süre; τ = 1/λ ≈ 1.443·T½. τ sonunda e⁻¹ ≈ %36.8 kalır." },
    { term: "Aktivite (A)", definition: "Birim zamandaki bozunma sayısı, A = λN. SI birimi becquerel (1 Bq = saniyede bir bozunma); eski birim curie, 1 Ci = 3.7×10¹⁰ Bq." },
    { term: "Binom dağılımı", definition: "Her biri aynı p olasılıklı N bağımsız denemenin kaçının gerçekleştiğinin dağılımı; t anında kalan çekirdek sayısı Binom(N₀, e<sup>−λt</sup>) dağılımlıdır." },
    { term: "Poisson dağılımı", definition: "Bağımsız ve seyrek olayların belli bir aralıktaki sayısının dağılımı; ortalaması m ise standart sapması √m'dir." },
    { term: "Geçici ve seküler denge", definition: "Daha uzun ömürlü bir ananın kızı, birkaç kız yarı ömrü sonra annesinin yarı ömrüyle azalır ve aktivite oranı sabitlenir (geçici denge); ana çok daha uzun yaşıyorsa aktiviteler eşitlenir (seküler denge)." },
    { term: "Metastabil durum (izomer)", definition: "Çekirdeğin uzun süre kalabildiği uyarılmış hâli; Tc-99m'deki 'm' bunu belirtir. Tc-99m yaklaşık 6 saatlik yarı ömürle, çoğunlukla 140.5 keV'lik gama yayarak Tc-99'a iner." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lise fiziğinde bozunma bir formüldür; üniversitede birkaç dersin kesiştiği bir sorudur. <strong>Modern Fizik</strong> ve <strong>Nükleer Fizik</strong>'te λ'nın neden sabit olduğunu sorarsın: kuantum mekaniğinde bir geçişin birim zamandaki olasılığını Fermi'nin altın kuralı verir; α bozunmasında ise Gamow'un tünelleme hesabı, enerji duvarını aşma olasılığının α enerjisine üstel olarak bağlı olduğunu gösterir. Sonuç çarpıcıdır: yaklaşık 4 MeV'lik α salan toryum-232'nin yarı ömrü 14 milyar yıl, yaklaşık 8.8 MeV'lik α salan polonyum-212'ninki ise yaklaşık 0.3 mikrosaniyedir: enerji yalnızca 2.2 katına çıkınca yarı ömür yaklaşık 10²⁴ kat kısalır (Geiger–Nuttall kuralı). Aynı derslerde β bozunmasını zayıf etkileşimle, Tc-99m gibi metastabil durumları çekirdeğin kabuk yapısıyla tanırsın. Kuantum kuramı üstel yasanın bile bir yaklaşım olduğunu, çok kısa ve çok uzun zamanlarda küçük sapmalar beklendiğini de söyler.",
      "<strong>Olasılık ve İstatistik</strong>'te bu sayfanın her kartı bir konu başlığıdır: hafızasız tek sürekli dağılım olan üstel dağılım, sayımların Poisson süreci, binom dağılımının normal ve Poisson yaklaşımları, χ² uyum testi ve kestiriciler. Örneğin λ'yı ln N doğrusundan değil de en çok olabilirlik yöntemiyle (bozunma sayısı bölü toplam çekirdek-zaman) kestirmek, tohumdan tohuma yayılımı yaklaşık 1.3/√N₀'dan 1/√N₀'a indirir. <strong>Diferansiyel Denklemler</strong>'de Bateman zinciri dN/dt = M·N biçiminde, katsayı matrisi üçgen olan doğrusal bir sistemdir; özdeğerleri −λ'lardır ve çözüm matris üsteliyle ya da Bateman'ın kullandığı Laplace dönüşümüyle yazılır. <strong>Nükleer Tıp</strong>'ta aynı matematik jeneratör lojistiğine, doz hesabına ve etkin yarı ömre (1/T<sub>etkin</sub> = 1/T<sub>fiziksel</sub> + 1/T<sub>biyolojik</sub>) dönüşür; jeolojide U–Pb tarihlemesine ve seküler dengeye. Hepsinin altında aynı fikir yatar: çok sayıda bağımsız rastlantı, öngörülebilir bir ortalama ve √N kadar gürültü üretir.",
    ],
    topics: [
      "Modern Fizik: α tünellemesi ve Gamow faktörü",
      "Nükleer Fizik: bozunma türleri ve zincirler",
      "Olasılık ve İstatistik: üstel dağılım, Poisson süreci",
      "En çok olabilirlik ve χ² uyum testi",
      "Diferansiyel Denklemler: doğrusal sistemler, matris üsteli",
      "Nükleer Tıp: jeneratörler ve etkin yarı ömür",
      "Radyometrik tarihleme ve kalibrasyon",
    ],
  },
  quiz: [
    {
      question:
        "Sayfadaki F-18 koşusu (Tohum 1938, N₀ = 1000) 8 T½ sonunda 7 çekirdekle bitiyor. Bu 'dayanıklı' yedi çekirdekten her birinin önümüzdeki 109.77 dakikada bozunma olasılığı nedir?",
      options: [
        "1/2'den az: bu kadar dayananlar sağlam çekirdeklerdir",
        "1/2'den çok: sıraları gelmiştir",
        "Tam 1/2: geçmiş, geleceği değiştirmez",
        "255/256: sekiz yarı ömrü geride bıraktılar",
      ],
      answer: 2,
      explanation:
        "Bütün F-18 çekirdekleri özdeş ve hafızasızdır: hayatta kalan her birinin bir sonraki yarı ömürde bozunma olasılığı 1/2'dir. Hayatta kalanlar 'ayıklanmış' sağlam çekirdekler değildir; ayıklanma ancak farklı izotopların karışımında olur, orada uzun ömürlüler gerçekten kalanların arasında birikir. 255/256 ise yeni bir çekirdeğin sekiz yarı ömür içinde bozunma olasılığıdır.",
    },
    {
      question:
        "Sayfada N₀'ı 100'den 2500'e çıkarıyorsun. t = T½ anında kalan çekirdek sayısının göreli dalgalanması (σ/<span class=ov>N</span>) nasıl değişir?",
      options: ["25 kat küçülür", "5 kat küçülür: %10'dan %2'ye", "Değişmez, çünkü bozunma olasılığı aynıdır", "5 kat büyür, çünkü σ büyür"],
      answer: 1,
      explanation:
        "T½'de kalan sayı binom dağılımlıdır ve σ = √N₀/2; göreli değer σ/(N₀/2) = 1/√N₀. √25 = 5 olduğu için mutlak σ 5'ten 25'e büyür ama göreli σ %10'dan %2'ye iner. Beklenen dalgalanma σ (binom) kartı ±5.0 (10.0 %) ve ±25.0 (2.0 %) gösterir.",
    },
    {
      question:
        "Tarih öncesi bir ocaktan alınan odun kömüründe gram karbon başına ¹⁴C aktivitesi, modern referans değerin (1950'deki canlı karbon) %12.5'i. Atmosferdeki ¹⁴C oranı hep aynı kalmış olsun. T½ = 5700 yıl ile örnek kaç yıllıktır ve laboratuvar 'geleneksel radyokarbon yaşı' olarak ne yazar?",
      options: ["11 400 yıl; geleneksel yaş 11 136 BP", "17 100 yıl; geleneksel yaş da 17 100 BP", "45 600 yıl; geleneksel yaş 44 544 BP", "17 100 yıl; geleneksel yaş 16 704 BP"],
      answer: 3,
      explanation:
        "%12.5 = 1/8 = (1/2)³, yani üç yarı ömür: 3 × 5700 = 17 100 yıl. Geleneksel yaş uzlaşma gereği Libby yarı ömrüyle hesaplanır: 3 × 5568 = 16 704 BP (−8033 · ln 0.125 ile aynı sonuç; BP, 1950'den geriye sayar). Aradaki 396 yıllık (yaklaşık %2.3) fark ve atmosferdeki gerçek ¹⁴C değişimleri kalibrasyon eğrisiyle düzeltilir.",
    },
  ],
  next: [
    { href: "nukleer-fizik.html", title: "Nükleer Fizik", why: "Çekirdekler neden bozunur? Bağlanma enerjisi eğrisinde ağır bir çekirdek α saldığında neden enerji açığa çıktığını gör." },
    { href: "normal-dagilim.html", title: "Normal Dağılım", why: "N₀ büyükken N(T½)'nin binom dağılımı çan eğrisine döner; ±1σ bandında ölçümlerin neden yaklaşık üçte ikisinin kaldığını örnek çekerek gör." },
    { href: "diferansiyel-denklemler.html", title: "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa", why: "dy/dt = ky ailesi ve doğrusal sistemlerin özdeğerlerle sınıflandırılması: Bateman zinciri, özdeğerleri −λ olan bir doğrusal sistemdir." },
    { href: "derin-zaman-ve-radyometrik-tarihleme.html", title: "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı", why: "Bozunma saati iş başında: izokron yöntemi başlangıç miktarını bilmeden yaş verir; jeolojik zaman ölçeği ve kitlesel yok oluşlar böyle tarihlenir." },
  ],
  sources: [
    { title: "OpenStax · University Physics Vol. 3, 10.3 Radioactive Decay", url: "https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay", note: "Bozunma yasasının türetilişi, aktivite, ln A – t doğrusu ve karbon tarihlemesi, çözümlü örneklerle (İngilizce, açık ders kitabı; C-14 için eski 5730 yıl değerini kullanır)." },
    { title: "HyperPhysics · Radioactive Half-Life", url: "http://hyperphysics.phy-astr.gsu.edu/hbase/Nuclear/halfli2.html", note: "Yarı ömür, bozunma sabiti ve ortalama ömür arasındaki bağ; birden çok yolla (dallanarak) bozunma için kısa formüller." },
    { title: "Wikipedia · Bateman equation", url: "https://en.wikipedia.org/wiki/Bateman_equation", note: "Zincir denklemleri, Bateman'ın 1910 genel çözümü ve yarı ömürler birbirine yakınken neden sayısal yöntemlere başvurulduğu (İngilizce)." },
    { title: "NobelPrize.org · Willard F. Libby, Kimya 1960", url: "https://www.nobelprize.org/prizes/chemistry/1960/libby/facts/", note: "Radyokarbon tarihlemesine verilen ödülün gerekçesi ve yöntemin kısa özeti (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
