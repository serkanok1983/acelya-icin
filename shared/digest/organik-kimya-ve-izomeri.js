window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["organik-kimya-ve-izomeri"] = {
  "predict": "Zincir hareketini tamamladığında hangi karbonlar hâlâ aynı komşulara bağlı olur?",
  "transfer": {
    "prompt": "Bir öğrenci dört karbonlu düz zinciri kâğıtta zikzak çiziyor. Arkadaşı kâğıdı çevirince farklı bir yapı izomeri bulduğunu söylüyor. Bağlantılardan bunu nasıl sınarsın?",
    "answer": "Karbonların komşularını sayarsan düz zincirde uçtakilerin birer, ortadakilerin ikişer karbona bağlandığını görürsün. Kâğıdı çevirmek bu sayıları değiştirmez. Dallanmış izomerde ise bir karbonun üç karbon komşusu vardır."
  },
  slug: "organik-kimya-ve-izomeri",
  title: "Organik Kimya ve İzomeri: Aynı Formül, Başka Molekül",
  field: "Kimya",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "C₁₀H₂₂ formülü tek bir madde değil, 75 ayrı molekül demektir. Karbon iskeletini bir ağaç gibi okuyunca izomerleri saymak, aynalardaki farkı görmek ve dönen bağların nüfusunu hesaplamak mümkün olur.",
  hook:
    "Dört karbon atomunu bir zincir hâlinde çizip kâğıdı çevirirsen yeni bir madde elde etmezsin. Peki, zincirin son karbonunu üçüncü karbon yerine ikinciye bağlarsan ne olur? Aynı molekül formülünün farklı bağ düzenlerini nasıl gizleyebildiğini dört numaralı karbonu izleyerek araştır.",
  bigIdea:
    "<strong>Yapı izomerleri</strong> aynı molekül formülüne sahipken atomların bağlandığı komşular farklıdır. Aynı zinciri bükerek yeniden çizdiğinde bağlar korunuyorsa farklı bir bağlantı düzeni oluşmaz. Atomların uzaydaki dizilişi ise ayrı bir sorudur.",
  story: [
    "1820'lerin ortasında iki genç kimyacının sonuçları çatıştı: Friedrich Wöhler'in gümüş siyanatı ile Justus von Liebig'in gümüş fulminatı aynı bileşimi veriyordu, ama biri sakin bir tuz, öteki patlayıcıydı. Liebig önce analizde bir hata aradı; sonunda ikisinin de doğru ölçtüğü anlaşıldı. 1828'de Wöhler amonyum siyanatı <strong>üre</strong>ye dönüştürdü; yine aynı bileşim, başka madde. Bu örnekler biriktikçe Jöns Jacob Berzelius 1830'da onlara bir ad verdi: <strong>izomer</strong>, Yunanca <em>isos</em> (eşit) ve <em>meros</em> (parça). Üre sentezi sık sık \"canlılık kuramını tek darbede yıkan deney\" diye anlatılır; tarihçiler buna katılmaz. Dalton'un ve Berzelius'un analizleri organik maddenin de aynı birleşme yasalarına uyduğunu zaten göstermişti, Wöhler de böyle bir savaş açmamıştı; canlılık düşüncesi sonraki on yıllarda yavaş yavaş söndü. Ders kitaplarının çoğu yine de efsaneyi tekrarlar.",
    "İzomeri anlamak için önce bağı düşünmek gerekiyordu. August Kekulé karbonun dört değerlikli olduğunu 1857 sonunda, karbon atomlarının birbirine bağlanıp zincir kurduğunu Mayıs 1858'de yayımladı. İskoç kimyacı Archibald Scott Couper aynı fikre bağımsız olarak vardı; Haziran 1858'deki makalesi bağları çizgiyle gösteren ilk formülleri içeriyordu. Kekulé benzenin halka yapısını Ocak 1865'te önerdi. Zincirler ve dallar çizilebilir hâle gelince matematikçiler de işe karıştı: Arthur Cayley 1874'te izomer saymayı ağaç saymaya bağladı, 1875'te de Alman Kimya Derneği'nin dergisine (<em>Berichte der deutschen chemischen Gesellschaft</em>) \"ağaç\" denen şekiller ve onların kimyadaki kullanımı üzerine bir yazı gönderdi. Bir alkanın karbon iskeleti tam da her düğümün en çok dört komşusu olan bir ağaçtır.",
    "Uzay ise başka bir hikâyedir. Louis Pasteur 1848'de üzüm asidinin (bugünkü adıyla rasemik tartarik asidin) sodyum amonyum tuzunun kristallerinin iki ayna görüntüsü biçimde geldiğini fark etti ve onları iki yığına ayırdı; çözeltileri ışığın kutuplanma düzlemini zıt yönlere çeviriyordu. Bu, el yönlülüğün (kiralitenin) moleküllerin içinde olduğunun ilk göstergesiydi. Nedenini Eylül 1874'te, henüz 22 yaşındaki Jacobus van 't Hoff bir broşürle açıkladı: karbonun dört bağı bir dörtyüzlünün köşelerine yönelir. Joseph Le Bel aynı yıl aynı fikre bağımsız olarak ulaştı. Van 't Hoff 1901'de ilk Nobel Kimya Ödülü'nü alacaktı; ama dörtyüzlü için değil, kimyasal dinamik ve ozmotik basınç çalışmaları için.",
    "Yirminci yüzyılda iki eksik kapandı. Birincisi şekil: Derek Barton 1950'de organik moleküllerin tercih edilen bir <strong>konformasyonu</strong> olduğunu ve tepkimelerin bu şekle bağlı olduğunu gösterdi; 1969 Nobel Kimya Ödülü'nü Norveçli Odd Hassel'le paylaştı. İkincisi dil: Robert Cahn, Christopher Ingold ve Vladimir Prelog öncelik kurallarının ilk biçimini 1956'da yayımladı, 1966'daki \"Specification of Molecular Chirality\" makalesinde bugün R/S dediğimiz sistemi oturttu; Prelog ile Günter Helmchen 1982'de kuralları yeniden düzenledi. Çift bağlar için E/Z gösterimi de aynı öncelik sırasına dayanır. Bu arada 1947'de Harry Wiener, bir alkan çizgesindeki bütün uzaklıkların toplamının kaynama noktalarını şaşırtıcı iyi izlediğini göstermişti. Sayfadaki dört sekme bu dört düşünce çizgisini yeniden kurar.",
  ],
  core: [
    {
      heading: "Fonksiyonel grup bir çizge örüntüsüdür",
      body:
        "Molekülü bir çizge olarak düşün: atomlar düğüm, bağlar kenar, bağ derecesi kenarın ağırlığı. Bir <strong>fonksiyonel grup</strong>, bu çizgede aranan küçük bir örüntüdür. C=O taşıyan bir karbonun öteki komşusu O–H ise karboksilik asit, O–C ise ester, N ise amit, H ise aldehit, iki karbon ise ketondur. Aynı oksijen atomu karbonilsiz bir karbona ve H'ye bağlıysa alkol, iki karbona bağlıysa eterdir. Kimyasal davranışın büyük kısmı bu örüntülerden gelir; bu yüzden etanol ve dimetil eter aynı formülü taşıdığı hâlde çok farklıdır: birinde hidrojen bağı kurabilen bir O–H vardır, ötekinde yoktur. Sayfa grupları öncelik sırasıyla arar ve bir asidin O–H'sini ayrıca \"alkol\" diye saymaz.",
      formula: "R–OH (alkol) · R–O–R′ (eter) · R–COOH · R–COOR′ · R–CONH₂",
      formulaNote: "R ve R′ karbon iskeletinin geri kalanıdır; grup adı yalnız bağlantı örüntüsüne bakar.",
    },
    {
      heading: "Doymamışlık iki yoldan sayılır",
      body:
        "Ağırlık toplamı her bağ için bir sayılırsa bir molekülün toplam bağ derecesi B = (4C + 3N + 2O + H + X)/2'dir; her atom değerliği kadar bağ ucu getirir, her bağ iki uç kullanır. Halkasız, tek bağlı bir molekül bir <strong>ağaçtır</strong> ve A atomu birbirine bağlamak için tam A − 1 bağ yeter. Fazladan her bağ birimi ya bir halka kapatır ya da bir π bağı ekler. Farkı yazınca formüldeki <strong>doymamışlık derecesi</strong> (DBE) çıkar. Sayfa bunu bir de yapıdan sayar: halka sayısı E − V + parça sayısı (çizgenin döngü sayısı), π bağı sayısı Σ(derece − 1). Aspirinde ikisi de 6'dır: 1 halka + 5 π bağı. İki ayrı parçada ise ağaç değil orman vardır; formül tek molekül varsaydığı için 1 eksik sayar.",
      formula: "DBE = C − (H + X)/2 + N/2 + 1",
      formulaNote: "X halojen. Oksijen formüle girmez: iki değerlikli atom zincire eklenir ama bağ fazlası yaratmaz.",
    },
    {
      heading: "Alkan izomerleri ağaç saymaktır",
      body:
        "Hidrojenleri silersen bir alkandan geriye karbon iskeleti kalır: her düğümün derecesi en çok 4 olan etiketsiz bir ağaç. CₙH₂ₙ₊₂'nin yapı izomeri sayısı, n düğümlü böyle ağaçların sayısıdır ve n = 1'den 10'a 1, 1, 1, 2, 3, 5, 9, 18, 35, 75 diye gider (OEIS A000602). Sayfa bunu kaba kuvvetle yapar: (n − 1) karbonlu her ağacın dört bağı dolmamış her düğümüne bir yaprak ekler, sonra aynı ağacın farklı çizimlerini ayıklamak için ağacı merkezinden köklenmiş kanonik bir dizgiye çevirir. n = 5'te 8 aday kurulur ama yalnız 3'ü farklıdır. Zor olan kurmak değil, \"aynı mı?\" sorusudur: iki çizimin eşyapılı olup olmadığını anlamak bu sayımın kalbidir. Bir oksijen eklemek aileyi ikiye böler: alkol sayısı alkil grubu sayısıdır (R–OH), eter sayısı toplamı n olan sırasız alkil çiftlerinin sayısıdır.",
      formula: "C₄H₁₀O: 4 alkol + 3 eter = 7",
      formulaNote: "Bütan-2-ol kiral olduğu için stereoizomerlerle sayınca 8 olur.",
    },
    {
      heading: "Stereomerkez, CIP öncelikleri ve 2ⁿ'nin sınırı",
      body:
        "Dört farklı grup taşıyan sp³ karbon bir <strong>stereomerkezdir</strong>: dörtyüzlünün iki ayna görüntüsü düzeni dönmeyle birbirine çakışmaz. Hangisinin R, hangisinin S olduğunu <strong>CIP kuralları</strong> söyler: önce bağlı atomun atom numarasına bakılır; eşitlik varsa bir sonraki küredeki atom kümeleri karşılaştırılır ve ilk farkta karar verilir; çift bağlı atom iki kez sayılır. En düşük öncelikli grup arkaya bakarken 1 → 2 → 3 saat yönündeyse R, tersiyse S. n stereomerkez en çok 2ⁿ düzen verir. Molekülün kendi içinde bir simetrisi varsa bazı düzenler aynı molekülün iki çizimidir: tartarik asidin (2R,3S) ve (2S,3R) biçimleri aynı mezo bileşiktir, bu yüzden 4 değil 3 stereoizomer vardır. Sayfa düzenleri molekülün simetri işlemleriyle gruplayarak sayar.",
      formula: "stereoizomer sayısı ≤ 2ⁿ",
      formulaNote: "Eşitlik molekülde iç simetri yoksa sağlanır; mezo biçimler sayıyı düşürür.",
    },
    {
      heading: "Konformerler Boltzmann'a uyar",
      body:
        "Tek bağ etrafındaki dönme serbesttir ama eşit değildir. Bütanda merkez C–C bağı döndükçe enerji V(φ) değişir: anti (φ = 180°) en düşük, gauche (≈ 60°) 3,8 kJ/mol yukarıda, metillerin örtüştüğü biçim 19 kJ/mol yukarıdadır. Bir dengede bir biçimin payı e<sup>−V/RT</sup> ile orantılıdır. Kaba üç durumlu hesap anti payını 1/(1 + 2e<sup>−3,8/RT</sup>) verir; 298 K'de 69,9 %. Sürekli integral 68,6 % bulur, çünkü kuyuların genişlikleri eşit değildir. Siklohekzanda aynı fikir iki koltuk arasındadır: bir grup aksiyelken 1,3-diaksiyel hidrojenlerle sıkışır. Bu cezanın serbest enerjisine <strong>A-değeri</strong> denir; metil için 7,6, tert-bütil için 22,8 kJ/mol.",
      formula: "p(I) = 1 / (1 + e<sup>−ΔG/RT</sup>) · K = e<sup>ΔG/RT</sup>",
      formulaNote: "ΔG = G(II) − G(I); 298 K'de RT = 2,48 kJ/mol. Her 5,7 kJ/mol, denge sabitini yaklaşık on kat büyütür.",
    },
  ],
  lab: {
    intro:
      "Laboratuvarın dört sekmesi var. <strong>01 · Fonksiyonel gruplar</strong>'da 8 × 6'lık bir ızgaraya atom ve bağ koyarak (ya da <strong>Hazır molekül</strong> menüsünden seçerek) molekül kurarsın; sayfa kapalı formülü, mol kütlesini, iki yoldan doymamışlığı ve grupları yazar. <strong>02 · Yapı izomerleri</strong> bütün alkan iskeletlerini kurup sayar, adlandırır ve OEIS değeriyle karşılaştırır; altında alkol/eter ailesi ve kaynama noktası–Wiener indeksi saçılımı vardır. <strong>03 · Kiralite</strong> seçili karbonun 3-B modelinden R/S'yi ölçer, ayna testini 12 dönmeyle yapar ve stereoizomerleri sayar. <strong>04 · Cis–trans ve konformasyon</strong> E/Z adlandırmayı, bütanın anti/gauche dengesini ve siklohekzan koltuğunu hesaplar. Her sekmenin <strong>Sekmeyi sıfırla</strong> düğmesi var.",
    experiments: [
      {
        title: "Aynı formül, iki madde",
        predict: "Etanol ile dimetil eterin kapalı formülleri, mol kütleleri ve doymamışlıkları aynı mı olur? Sayfa ikisini hangi gruplarla tanır?",
        do: "01 · Fonksiyonel gruplar sekmesinde Hazır molekül menüsünden önce Etanol'ü, sonra Dimetil eter'i seç. Ardından Aspirin'e dön; en sonda \"Etan ve metan (iki ayrı parça)\" ön ayarını aç.",
        observe: "İkisinde de C₂H₆O, 46,069 g/mol ve doymamışlık 0; gruplar listesinde biri alkol, öteki eter. Aspirin C₉H₈O₄, 180,159 g/mol; formülden de yapıdan da 6 (1 halka + 5 π bağı). İki parçalı ön ayarda formülden −1, yapıdan 0 çıkar.",
        explain: "Formül yalnız hangi atomlardan kaç tane olduğunu söyler, kimin kime bağlandığını söylemez. Doymamışlık formülü molekülün tek parça olduğunu varsayar; iki ağaç bir ağaçtan bir bağ eksik olduğu için formül 1 eksik sayar.",
      },
      {
        title: "İzomer patlaması ve ilk kiral alkan",
        predict: "C₇H₁₆ için kaç karbon iskeleti bekliyorsun? Stereoizomerler de sayılınca bu sayı değişir mi?",
        do: "02 · Yapı izomerleri sekmesinde \"n = 7 (ilk kiral alkanlar)\" düğmesine bas; galeride turuncu ve yıldızlı olanlara bak. Sonra \"n = 10\" düğmesine bas ve sayfanın altındaki tabloyu oku.",
        observe: "n = 7'de 29 aday kurulur, 9 izomer kalır (A000602: 9); stereoizomerlerle 11 (A000628: 11). Kiral olanlar 3-metilhekzan ve 2,3-dimetilpentan. n = 10'da 296 adaydan 75 izomer, stereoizomerlerle 136; 40 iskeletin stereomerkezi vardır (sayfa bunlara \"kiral iskelet\" der). Tablo n = 14'te 1 858'e ulaşır.",
        explain: "Bir dört bağlı karbonun dört farklı kolu olması için en az bir H, bir metil, bir etil ve bir propil (ya da izopropil) gerekir: 1 + 1 + 2 + 3 = 7, ilk fırsat yedi karbonda gelir. İki çözüm de bu yüzden vardır: 3-metilhekzan propil, 2,3-dimetilpentan izopropil taşır. Sayı üstel büyür, çünkü her yeni karbon her uygun düğüme eklenebilir; tekrarları ayıklamak eşyapı sınamasıdır.",
      },
      {
        title: "Dallanma kaynama noktasını düşürür, ama her zaman sırayla değil",
        predict: "Pentan, 2-metilbütan ve 2,2-dimetilpropandan hangisi en düşük sıcaklıkta kaynar? Wiener indeksi W sıralamayı kusursuz izler mi?",
        do: "02 · Yapı izomerleri sekmesinin altındaki \"Dallanma kaynama noktasını düşürür\" bölümünde Formül menüsünden C₅H₁₂'yi, sonra C₆H₁₄'ü seç; tabloyu ve saçılım grafiğini incele.",
        observe: "C₅'te W = 20, 18, 16 ve kaynama 36,0 / 27,7 / 9,5 °C: fark 26,5 °C, r = 0,978. C₆'da fark 19,0 °C, r = 0,911; durum satırı 3-metilpentanın (W = 31, 63,3 °C) 2-metilpentandan (W = 32, 60,3 °C) yüksek kaynadığını söyler.",
        explain: "Dallı molekül daha küresel, yüzeyi daha küçüktür; London kuvvetleri temas alanıyla büyür. W = Σ çift uzaklıkları bu \"yayılmayı\" ölçer, ama tek bir sayı şeklin bütün ayrıntısını taşıyamaz: dalın zincirin neresinde durduğu da önemlidir.",
      },
      {
        title: "Tartarik asit üç tane, bütan çoğunlukla anti",
        predict: "İki stereomerkezli tartarik asidin kaç stereoizomeri vardır? 298 K'de bütan moleküllerinin yüzde kaçı anti biçimdedir?",
        do: "03 · Kiralite sekmesinde Molekül menüsünden L-tartarik asit'i seç, Ayna görüntüsüne geç'e bas; sonra mezo-Tartarik asit'i seç. 04 · Cis–trans ve konformasyon sekmesinde bütan bölümünü varsayılanda oku, sonra 150 K ve 1 000 K düğmelerine bas.",
        observe: "n = 2, 2² = 4, sayılan 3, mezo 1; (2R,3R) aynada (2S,3S) olur, mezo biçim kendi ayna görüntüsüdür. Bütanda integral 68,6 %, Monte Carlo 69,2 % ± 0,40 %, üç durumlu hesap 69,9 %. 150 K'de 90,9 %, 1 000 K'de 43,2 %.",
        explain: "Mezo bileşiğin içinde bir ayna düzlemi vardır; (2R,3S) ile (2S,3R) aynı molekülün iki çizimidir. Bütanda sıcaklık arttıkça enerji farkı önemini yitirir; çok yüksek sıcaklıkta anti payı kuyunun turdaki genişliğine, 34,5 %'e yaklaşır.",
      },
    ],
  },
  wow: [
    {
      title: "Dekanın 75 yüzü",
      body:
        "On karbon ve yirmi iki hidrojen 75 ayrı molekül kurar; stereoizomerler de sayılırsa 136. On dört karbonda iskelet sayısı 1 858'e çıkar. Bu dizi, hiçbir düğümü dörtten fazla komşu taşımayan etiketsiz ağaçların sayısıyla birebir aynıdır ve OEIS'te A000602 numarasıyla durur. Henze ve Blair 1931'de bu sayıları elle kurmadan, alkil gruplarını sayan yineleme bağıntılarıyla hesapladı.",
    },
    {
      title: "Ders kitaplarındaki Wöhler efsanesi",
      body:
        "1828 üre sentezinin canlılık kuramını bir anda yıktığı anlatısı tarihçilere göre yanlıştır: organik ve inorganik maddenin aynı yasalara uyduğu fikri zaten yerleşmişti ve Wöhler böyle bir iddiada bulunmamıştı. Yine de 2000 yılında yapılan bir taramada kimya ders kitaplarının yaklaşık 90 %'ının efsanenin bir biçimini tekrarladığı bulundu.",
    },
    {
      title: "Kendi kuyruğunu ısıran yılan",
      body:
        "Kekulé benzen halkasını 1865'te yayımladı, ama onu bir hayalde, kendi kuyruğunu ısıran bir yılan görerek bulduğunu ilk kez 1890'da, makalesinin 25. yıldönümü konuşmasında anlattı. Tarihçiler hikâyeye temkinle yaklaşır: 1886'da bir parodi dergisi yılan yerine el ele tutuşup halka kuran altı maymun çizmişti. Kimisi hikâyenin o tarihten önce ağızdan dolaştığını, kimisi 1890 anlatısının sonradan kurulduğunu düşünür.",
    },
  ],
  worked: {
    title: "Koltuktaki metil",
    prompt:
      "Metilsiklohekzanda metil grubunun aksiyel olması 7,6 kJ/mol'lük bir cezadır (A-değeri). 298 K'de moleküllerin yüzde kaçı metili ekvatoryal tutar? cis-1-tert-bütil-4-metilsiklohekzanda (tert-bütil için A = 22,8 kJ/mol) bu oran ne olur? Bir konformerin 99 % baskın olması için ne kadar ΔG gerekir?",
    steps: [
      "RT'yi hesapla: R = 8,314 J/(mol·K), T = 298 K için RT = 2 478 J/mol = 2,478 kJ/mol.",
      "Metilsiklohekzan: konformer I ekvatoryal (G = 0), II aksiyel (G = 7,6 kJ/mol). K = [I]/[II] = e<sup>ΔG/RT</sup> = e<sup>7,6/2,478</sup> = e<sup>3,067</sup> ≈ 21,5. Ekvatoryal payı K/(1 + K) = 21,48/22,48 = 0,9555, yani 95,55 %; aksiyel yalnız 4,45 %.",
      "cis-1,4 ilişkisinde iki grubun biri aksiyel, öteki ekvatoryal olmak zorundadır. I: tert-bütil ekvatoryal, metil aksiyel (G = 7,6); II: tert-bütil aksiyel, metil ekvatoryal (G = 22,8). Toplanabilirlik varsayımıyla ΔG = 22,8 − 7,6 = 15,2 kJ/mol.",
      "K = e<sup>15,2/2,478</sup> ≈ 461,6 ve p(I) = 461,6/462,6 ≈ 99,78 %. Molekül, metili aksiyele itme pahasına tert-bütili ekvatoryalde tutar: büyük grup halkayı \"kilitler\".",
      "Tersini sor: p = 0,99 için K = 99, ΔG = RT·ln 99 = 2,478 × 4,595 ≈ 11,4 kJ/mol. Sayfada 04 · Cis–trans ve konformasyon sekmesinde Metil ve cis-1-tert-bütil-4-metil düğmeleriyle ilk iki sonucu oku: 7,6 kJ/mol, 95,55 %, K 21,5; 15,2 kJ/mol, 99,78 %, K 461,6.",
    ],
    result:
      "298 K’de metilsiklohekzan moleküllerinin yaklaşık %95,55’i ekvatoryal konumdadır. Yaklaşık 100 moleküllük bir topluluğu düşünürsen ortalama 95–96’sını bu konumda beklersin. Tek bir molekül aynı konumda kilitli kalmaz. Verilen yüzde, dengedeki topluluğun dağılımını anlatır.",
  },
  misconceptions: [
    {
      myth: "Aynı kapalı formül aynı madde demektir.",
      truth:
        "Formül yalnız atom sayımıdır. C₂H₆O hem etanol hem dimetil eterdir; C₄H₁₀O yedi ayrı yapıya karşılık gelir. Özellikleri bağlantı belirler: O–H taşıyan alkol hidrojen bağı kurar, eter kuramaz. 01 · Fonksiyonel gruplar sekmesinde iki ön ayarı art arda seçip aynı formülü, farklı grupları gör.",
    },
    {
      myth: "n stereomerkez her zaman 2ⁿ stereoizomer verir.",
      truth:
        "2ⁿ yalnız üst sınırdır. Molekülün içinde bir simetri varsa bazı düzenler aynı molekülün iki çizimidir: tartarik asit 4 değil 3, 2,3-diklorobütan 3 stereoizomerlidir. Tersine bir tuzak da var: 3,4,5-trimetilheptanda C3 ve C5 stereomerkezdir, ortadaki C4 ise yalnız bu ikisi zıt düzendeyken stereojenik olur (<strong>psödoasimetrik</strong> merkez). Sonuç bir enantiyomer çifti ile iki ayrı mezo biçim, toplam 4; sayının 2² çıkması bir rastlantıdır.",
    },
    {
      myth: "cis her zaman Z, trans her zaman E demektir.",
      truth:
        "cis/trans aynı grup çiftine bakar, E/Z ise her uçtaki en yüksek öncelikli gruplara. 2-klorobüt-2-en'de metiller aynı taraftadır (cis), ama klor metilden önceliklidir ve öbür uçtaki metille zıt taraftadır: ad (E) olur. 04 · Cis–trans ve konformasyon sekmesinde \"2-klorobüt-2-en, metiller cis\" düğmesi bunu gösterir.",
    },
    {
      myth: "R ışığı sağa, S sola çevirir; D ve L de R ve S'nin öteki adıdır.",
      truth:
        "R/S bir çizim kuralıdır, öncelik sırasının uzaydaki dönüş yönünü söyler. Işığın hangi yöne döndüğü ölçülerek bulunur ve R/S'den çıkarılamaz. D/L ise gliseraldehite benzetmeye dayalı eski bir adlandırmadır: L-amino asitlerin çoğu S'dir, ama L-sistein R'dir: yan zincirdeki kükürt öncelik sırasını değiştirir, geometri aynı kalır.",
    },
  ],
  glossary: [
    { term: "Yapı (konstitüsyon) izomeri", definition: "Aynı kapalı formüle sahip, atomlarının bağlanma sırası farklı moleküller; ör. bütan ve 2-metilpropan." },
    { term: "Doymamışlık derecesi (DBE)", definition: "Bir molekülde halkaların ve π bağlarının toplam sayısı; formülden C − (H + X)/2 + N/2 + 1 ile hesaplanır." },
    { term: "Stereomerkez", definition: "Dört farklı grup taşıyan, iki grubunun yer değiştirmesiyle başka bir stereoizomer oluşan sp³ karbon." },
    { term: "Enantiyomer", definition: "Birbirinin ayna görüntüsü olup dönmeyle üst üste getirilemeyen iki stereoizomer." },
    { term: "Diastereomer", definition: "Birbirinin ayna görüntüsü olmayan stereoizomerler; ör. L-tartarik asit ile mezo-tartarik asit." },
    { term: "Mezo bileşik", definition: "Stereomerkezleri olduğu hâlde kendi ayna görüntüsüyle çakışan, bu yüzden kiral olmayan molekül." },
    { term: "Konformer", definition: "Aynı molekülün yalnız tek bağlar etrafındaki dönmeyle birbirine geçebilen biçimleri; ör. bütanın anti ve gauche biçimleri." },
    { term: "A-değeri", definition: "Siklohekzanda bir grubun ekvatoryalden aksiyele geçmesinin serbest enerji bedeli; kJ/mol ile verilir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede izomeri çoğu zaman \"aynı formül, farklı yapı\" cümlesiyle geçeriz. Üniversitede <strong>Organik Kimya I</strong> dersi bunu bir dil hâline getirir: IUPAC adlandırma, CIP öncelikleri, R/S ve E/Z, Newman ve koltuk izdüşümleri, enantiyomer ile diastereomer ayrımı. Aynı ders kısa süre sonra bu geometrinin tepkimeyi nasıl yönettiğini gösterir: SN2'de merkez ters döner, E2 eliminasyonu siklohekzanda iki ayrılan grubun aksiyel ve anti olmasını ister, ilaçların bir enantiyomeri etkili, öteki etkisiz ya da zararlı olabilir. Konformer nüfusları ise <strong>Fizikokimya</strong> ve istatistik mekaniğin Boltzmann dağılımıdır; sayfadaki Monte Carlo örneklemesi, hesaplamalı kimyanın moleküler simülasyon araçlarının en sade biçimidir.",
      "Sayma tarafı <strong>Ayrık Matematik</strong> ve <strong>Kombinatorik</strong> derslerine bağlanır. Etiketsiz ağaç sayımı, simetri altında yörünge saymayı gerektirir; Burnside önsavı ve Pólya'nın sayma kuramı bu soruların genel çözümüdür ve kimyasal bileşik sayımı onların klasik örneğidir. Ağaçların eşyapı sınaması doğrusal zamanda yapılabilir; genel çizgeler için ise eşyapı hâlâ ünlü bir açık hesaplama sorusudur. Wiener indeksi gibi çizge değişmezleri bugün <strong>kemoinformatik</strong>te, molekül yapısından özellik tahmin eden QSPR/QSAR modellerinin ilk tanımlayıcıları arasındadır.",
    ],
    topics: ["Stereokimya ve CIP kuralları", "Konformasyon analizi", "SN2 ve E2 stereokimyası", "Boltzmann dağılımı", "Burnside önsavı ve Pólya sayımı", "Çizge eşyapısı", "Kemoinformatik ve QSPR"],
  },
  quiz: [
    {
      question: "Kapalı formülü C₆H₁₀ olan bir molekül aşağıdakilerden hangisi OLAMAZ?",
      options: ["Siklohekzen", "Hekz-1-in", "Hekza-1,3-dien", "Siklohekzan"],
      answer: 3,
      explanation: "DBE = 6 − 10/2 + 1 = 2: iki halka, bir halka + bir π bağı, iki π bağı ya da bir üçlü bağ olmalı. Siklohekzen (1 halka + 1 π), hekzin (üçlü bağ = 2 π) ve dien (2 π) uyar. Siklohekzanın DBE'si 1'dir; formülü C₆H₁₂'dir.",
    },
    {
      question: "Tartarik asidin iki stereomerkezi vardır. 2² = 4 olduğu hâlde neden yalnız 3 stereoizomeri vardır?",
      options: [
        "Biri kararsız olduğu için kendiliğinden öteki biçime döner",
        "(2R,3S) ve (2S,3R) iç simetri yüzünden aynı moleküldür (mezo)",
        "Karboksil grupları stereomerkezlerin sayılmasını engeller",
        "R ve S yalnız bir merkezde tanımlıdır",
      ],
      answer: 1,
      explanation: "İki merkezin grupları aynıdır; (2R,3S) düzeninde molekülün ortasından bir ayna düzlemi geçer ve ayna görüntüsü kendisidir. Bu yüzden (2R,3S) ile (2S,3R) tek bir mezo bileşiği sayılır: (2R,3R), (2S,3S) ve mezo, toplam üç.",
    },
    {
      question: "Bütanın anti payı 298 K'de yaklaşık 69 %'dur. Sıcaklık çok yükseltilirse bu pay neye yaklaşır?",
      options: ["100 %'e", "Tam 1/3'e, çünkü üç kuyu vardır", "Anti kuyusunun tam turdaki genişlik payına, yaklaşık 34,5 %'e", "0 %'e"],
      answer: 2,
      explanation: "T → ∞'da e<sup>−V/RT</sup> her açıda 1'e gider; dağılım açıya göre düzgünleşir ve bir bölgenin payı genişliğine eşit olur. Sayfanın modelinde anti kuyusu 117,8° ile 242,2° arasıdır: 124,3°/360° ≈ 34,5 %. Üç durumlu hesap 1/3 der, çünkü kuyuları eşit genişlikte sayar.",
    },
  ],
  next: [
    { href: "molekul-sekli.html", title: "Molekül Şekli (VSEPR)", why: "Karbonun dört bağı neden 109,47°'lik bir dörtyüzlüye yönelir: elektron bölgelerinin itişmesinden ölçülen bağ açıları." },
    { href: "cizge-teorisi.html", title: "Çizge Teorisi: Yapı, Değişmezler ve Teoremler", why: "Alkan iskeletlerinin dili: ağaçlar, kapsayan ağaç sayısı, Cayley formülü ve çizge değişmezleri." },
    { href: "kombinatorik-ve-sayma.html", title: "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan", why: "İzomer saymanın arkasındaki sayma ilkeleri: sıralı ve sırasız seçimler, içerme–dışlama ve Catalan sayıları." },
    { href: "spektroskopi-beer-lambert.html", title: "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR", why: "Fonksiyonel grupları laboratuvarda nasıl görürüz: IR spektrumunda O–H, C–H ve C=O tepeleri ve bağ sertliği." },
  ],
  sources: [
    { title: "OEIS · A000602: n karbonlu alkan sayısı", url: "https://oeis.org/A000602", note: "1, 1, 1, 1, 2, 3, 5, 9, 18, 35, 75, … dizisi; Cayley'nin 1875 tarihli Berichte yazısı ve Henze–Blair 1931 kaynakları (İngilizce)." },
    { title: "OpenStax · Organic Chemistry", url: "https://openstax.org/details/books/organic-chemistry", note: "Açık ders kitabı: bütan konformasyonları (3.7), siklohekzan A-değerleri (4.7), stereokimya ve CIP kuralları (5. bölüm) (İngilizce)." },
    { title: "Wikipedia · Cahn–Ingold–Prelog priority rules", url: "https://en.wikipedia.org/wiki/Cahn%E2%80%93Ingold%E2%80%93Prelog_priority_rules", note: "Öncelik kuralları, kopya atomlar, R/S ve E/Z; 1966 \"Specification of Molecular Chirality\" makalesi (İngilizce)." },
    { title: "Wikipedia · Wöhler synthesis", url: "https://en.wikipedia.org/wiki/W%C3%B6hler_synthesis", note: "1828 üre sentezi, kullanılan tepkimeler ve canlılık kuramının \"yıkılışı\" efsanesine yönelik tarihçi eleştirileri (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
