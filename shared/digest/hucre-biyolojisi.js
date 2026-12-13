window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hucre-biyolojisi"] = {
  slug: "hucre-biyolojisi",
  predict: "Parçalar tamamen ayrılınca dışarı açılan yeni yüzler toplam alana kaç birimkare ekler?",
  transfer: {
    prompt: "Küp biçimindeki bir hücre modeli, eşit büyüklükte sekiz bağımsız küpe ayrılıyor. Toplam hacim aynı kalırken çevreyle temas eden yüzey nasıl değişir?",
    answer: "Küçük küplerin her birinde kenar yarıya, yüzey alanı dörtte bire iner. Sekiz küp ayrı durduğunda toplam yüzey iki katına çıkar. Böylece aynı hacme daha geniş bir alışveriş yüzeyi düşer."
  },
  title: "Hücre Biyolojisi: Zar, Organeller ve Boyutun Sınırı",
  field: "Biyoloji",
  level: "Lise",
  minutes: 40,
  tagline:
    "Hücreler neden bu kadar küçük, mikroskop neden 200 nm'de durur, alyuvar saf suda neden patlar? Organelleri tanı, sonra ölçeği, difüzyonu ve osmozu sayılarla kendin sına.",
  hook: "Çapı 20 µm olan küresel bir hücrenin ortasına oksijen yaklaşık 7 milisaniyede ulaşır. Aynı hücre 1 cm'ye büyüseydi bu süre yarım saate yaklaşırdı. Boy yalnızca 500 katına çıkıyor; süre neden 250 000 katına çıkıyor?",
  bigIdea:
    "Hücre, seçici geçirgen bir zarla çevrili küçük bir kimya fabrikasıdır: ihtiyacı hacmiyle, alışveriş gücü yüzeyiyle orantılıdır ve difüzyon süresi boyun karesiyle uzadığı için hücreler küçük kalır, büyüyünce bölünür.",
  story: [
    "1665'te Robert Hooke, <em>Micrographia</em> adlı kitabında ince bir mantar dilimini anlattı ve gördüğü küçük odacıklara <strong>cell</strong> (hücre) adını verdi. Gördükleri aslında içi boşalmış bitki hücrelerinin duvarlarıydı. Kısa süre sonra Antonie van Leeuwenhoek, daha iyi merceklerle bir damla suda kıpırdayan canlılar gördü. Mercekleri yaklaşık 270 kat büyütüyordu. Royal Society'ye yazdığı 9 Ekim 1676 tarihli mektupta, hareket ettikleri için bu \"küçük hayvancıkların\" canlı olduğunu savundu. Bakteri ve tek hücrelileri ilk gözleyen oydu.",
    "Gözlemlerin bir kurama dönüşmesi 170 yıl sürdü. 1830'ların sonunda Matthias Schleiden bitkilerin, Theodor Schwann da hayvanların hücrelerden ya da hücre ürünlerinden yapıldığını savundu; Schwann'ın kitabı <em>Mikroskopische Untersuchungen</em> 1839'da çıktı. Ama Schleiden yeni hücrelerin bir tür kristalleşmeyle oluştuğunu sanıyordu; bu fikri 1850'lerde Remak, Virchow ve Kölliker çürüttü. Robert Remak 1852'de hücre bölünmesi gözlemlerini yayımladı. 1855'te Rudolf Virchow kuramın üçüncü önermesini Latince bir cümleyle özetledi: <em>Omnis cellula e cellula</em>, her hücre bir hücreden gelir. Fikrin Remak'a ait olduğu ve Virchow'un onu kaynak göstermeden kullandığı da ileri sürülür.",
    "Işık mikroskobu hücrenin büyük parçalarını gösterdi: çekirdek, kloroplast, mitokondri. Daha küçükleri bir duvara takıldı. Ernst Abbe 1873'te bu sınırın merceğin kalitesinden değil ışığın dalga doğasından geldiğini yazdı, 1882'de formülünü verdi. Duvarı elektron mikroskobu aştı. George Palade 1955'te endoplazmik retikulumun yüzeyindeki ribozomları tanımladı. 1960'larda o ve Lucien Caro, James Jamieson gibi meslektaşları, pankreas dokusuna kısa süre radyoaktif amino asit verip sonra işaretsiz olanla sürdürdükleri <strong>darbe-takip</strong> deneyleriyle salgı proteinlerinin yolunu izlediler: işaret önce granüllü ER'de, sonra Golgi'de, en son salgı granüllerinde göründü. Palade 1974 Nobel Fizyoloji ya da Tıp Ödülü'nü, elektron mikroskobu ve hücre fraksiyonlaması alanındaki yenilikleri için Albert Claude ve Christian de Duve ile paylaştı.",
    "Zarın kendisi de bir dedektif öyküsüdür. 1925'te Gorter ve Grendel alyuvar zarındaki yağ tabakasının iki molekül kalınlığında olduğunu buldu. 1970'te Frye ve Edidin bir fare hücresiyle bir insan hücresini kaynaştırdı: iki türün zar proteinleri önce ayrı duruyor, zamanla karışıyordu; soğutunca karışma yavaşladı. Zar katı bir kabuk değil, akışkandı. 1972'de Singer ve Nicolson bunu <strong>akışkan mozaik modeli</strong> olarak toparladı. Aynı yıllarda bir başka eski fikir yeniden canlandı: Konstantin Mereschkowski'nin 1905'te önerdiği, bazı organellerin hücreye yerleşmiş eski bakteriler olduğu düşüncesi. Lynn Margulis 1967 tarihli <em>On the origin of mitosing cells</em> makalesiyle bunu mikrobiyolojik kanıtlarla güçlendirdi. Mitokondri ve kloroplastın kökeni için bu <strong>endosimbiyoz</strong> açıklaması bugün geniş kabul görür; Margulis'in kamçıların da bakteriden geldiği önerisi ise kabul görmedi.",
  ],
  core: [
    {
      heading: "Hücre kuramı ve iki hücre tasarımı",
      body: "Klasik hücre kuramı üç önermedir: bütün canlılar bir ya da daha çok hücreden yapılmıştır; hücre yaşamın temel birimidir; her hücre önceden var olan bir hücreden gelir. Hücreler iki temel tasarıma ayrılır. <strong>Prokaryot</strong> hücrede (bakteri, arke) DNA zarla çevrili bir çekirdekte değil, <strong>nükleoit</strong> denen bölgededir ve zarlı organel yoktur; tipik çap 0,1–5 µm'dir. <strong>Ökaryot</strong> hücrede (hayvan, bitki, mantar, protist) çift zarlı, gözenekli bir çekirdek ve ER, Golgi, mitokondri, lizozom gibi zarlı bölmeler vardır; tipik çap 10–100 µm'dir. Ortak olanlar da önemlidir: her hücrenin zarı, sitoplazması, ribozomları ve DNA'dan kalıtım maddesi vardır. Ribozom zarsız bir yapıdır; bu yüzden bakteride de bulunur.",
      formula: "prokaryot 0,1–5 µm, 70S ribozom ≈ 20 nm &nbsp;;&nbsp; ökaryot 10–100 µm, sitoplazmada 80S ribozom 25–30 nm",
      formulaNote:
        "Sayfadaki tablo ve harita bu değerleri kullanır (OpenStax Biology 2e ve Wikipedia \"Ribosome\"). Haritadaki çizim ölçekli değildir; gerçek boylar organel kartlarındadır.",
    },
    {
      heading: "Ayırma gücü: Abbe sınırı",
      body: "Bir mikroskobun ne kadar büyüttüğü değil, birbirine yakın iki noktayı ne kadar yakından ayrı gösterebildiği önemlidir; buna <strong>ayırma gücü</strong> denir. Işık bir dalga olduğu için, bir noktanın görüntüsü hiçbir zaman nokta olmaz, küçük bir leke olur. İki leke birbirine çok yaklaşınca tek leke gibi görünür. Bu sınır dalga boyuyla ve objektifin ışığı ne kadar geniş bir koniden topladığını anlatan <strong>sayısal açıklık</strong> (NA) ile belirlenir. Yeşil ışık (550 nm) ve yağ immersiyonlu bir objektifle (NA 1,40) d ≈ 196 nm çıkar; kitapların \"yaklaşık 200 nm\" dediği değer budur. Ribozomlar (20–30 nm) bu sınırın çok altında kaldığı için ancak elektron mikroskobuyla görüldü.",
      formula: "d = λ / (2·NA) &nbsp;;&nbsp; NA = n·sin θ",
      formulaNote:
        "λ dalga boyu, n mercekle örnek arasındaki ortamın kırılma indisi (hava 1, immersiyon yağı yaklaşık 1,5), θ objektife giren ışık konisinin yarı açısı. Modern optikte NA yaklaşık 1,4–1,6'ya kadar çıkar; görünür ışıkla d bu yüzden yaklaşık 120–200 nm arasında takılır (380/(2·1,6) ≈ 119 nm). Tek başına parlayan küçük bir cisim yine leke olarak fark edilir, ama biçimi görülmez.",
    },
    {
      heading: "Yüzey/hacim ve difüzyon süresi: hücreler neden küçük?",
      body: "Hücre besinini ve oksijenini yüzeyinden alır, ihtiyacı ise hacmiyle orantılıdır. Kenarı L olan bir küpte yüzey 6L², hacim L³'tür; oranları 6/L. Boy 10 katına çıkınca her birim hacme düşen zar 10'da birine iner. İkinci sorun zamandır. Zardan giren bir molekül merkeze <strong>difüzyonla</strong>, yani rastgele çarpışarak ilerler; ortalama aldığı yol zamanın karekökü kadar büyür. Bu yüzden merkeze varma süresi uzaklığın karesiyle artar. Sayfadaki küre hesabında 1 µm'lik bir bakterinin merkezi dış derişimin yarısına 16,5 µs'de ulaşır, 20 µm'lik bir insan hücresininki 6,61 ms'de: boy 20 kat, süre 400 kat. Büyük canlılar bu yüzden tek dev hücre değil, dolaşım sistemi olan çok sayıda küçük hücredir.",
      formula: "küp: yüzey/hacim = 6/L &nbsp;;&nbsp; küre merkezi: t½ = 0,1388·a²/D",
      formulaNote:
        "a küre yarıçapı, D difüzyon katsayısı (suda 25 °C'de O₂ için 2,10·10⁻⁹ m²/s). 0,1388 sayısı küre için difüzyon denkleminin kesin seri çözümünden gelir: merkezdeki derişimin C₀/2 olduğu an. Kaba tahmin a²/(6D) aynı ölçeği verir. Sitoplazma sudan kalabalıktır ve hücre oksijeni yolda harcar; gerçek durum bu modelden daha kötüdür.",
    },
    {
      heading: "Zardan geçiş: doğru, doyum ve yokuş yukarı",
      body: "Zar, suyu seven başları dışa, suyu sevmeyen kuyrukları içe dönük iki kat fosfolipitten ve içinde yüzen proteinlerden oluşur. Küçük ve apolar moleküller (O₂, CO₂) yağ katmanından doğrudan geçer: bu <strong>basit difüzyondur</strong> ve akı derişim farkıyla doğru orantılıdır. Glikoz gibi polar moleküller bir taşıyıcı proteine bağlanarak geçer: <strong>kolaylaştırılmış difüzyon</strong>. Taşıyıcı sayısı sınırlı olduğu için akı bir tavana yaklaşır; eğri, enzimlerdeki Michaelis–Menten eğrisinin aynısıdır. İkisi de enerji harcamaz ve yalnız derişim farkı yönünde işler. Farka karşı taşımak için enerji gerekir: Jens Christian Skou'nun 1957'de önerdiği <strong>Na⁺/K⁺ pompası</strong> her ATP'de 3 Na⁺'u dışarı atar, 2 K⁺'u içeri alır. Her döngüde net bir pozitif yük dışarı çıktığı için pompa zarın iki yanında elektriksel bir fark da kurar.",
      formula: "J<sub>basit</sub> = P·C &nbsp;;&nbsp; J<sub>kolay</sub> = J<sub>maks</sub>·C/(K<sub>M</sub> + C) &nbsp;;&nbsp; pompa: 1 ATP → 3 Na⁺ dışarı, 2 K⁺ içeri",
      formulaNote:
        "İçerideki derişim sıfır alınmıştır. K<sub>M</sub> taşıyıcıların yarısının dolu olduğu derişimdir. Sayfadaki P = 0,2, J<sub>maks</sub> = 10, K<sub>M</sub> = 2 mM ders değeridir ve birimler görelidir; iki eğri C* = J<sub>maks</sub>/P − K<sub>M</sub> = 48,0 mM'de kesişir.",
    },
    {
      heading: "Osmoz: hareket eden sudur",
      body: "Zar suya geçirgen, içerideki tuz ve proteinlere geçirgen değilse, yer değiştiren sudur. Su, çözünen derişiminin düşük olduğu taraftan yüksek olduğu tarafa geçer. Hücredeki çözünen miktarı sabit kaldığı için hücre şişer ya da büzülür ve iç derişim dışarıya eşitlenince durur. Bu düşünceyi denklem yapan <strong>Boyle–van 't Hoff ilişkisi</strong>dir: hücre hacminin osmotik olarak etkin kısmı dış osmolariteyle ters orantılıdır. Sayfadaki alyuvarın hacmi plazmada (290 mOsm/L) 90 fL'dir; 36 fL'si proteinler ve zar gibi osmotik olarak etkin olmayan kısımdır; hücre ne kadar su kaybederse kaybetsin bunun altına inemez (ders değeri). Alyuvar küreye dönüşerek zarını germeden 150 fL'ye kadar şişebilir; daha fazlasında patlar (<strong>hemoliz</strong>). Bitki hücresi aynı durumda patlamaz: sert duvarı şişmeye karşı koyar ve oluşan iç basınç (turgor) su girişini durdurur.",
      formula: "V = V<sub>b</sub> + (V₀ − V<sub>b</sub>)·π₀/π<sub>dış</sub> &nbsp;;&nbsp; hemoliz eşiği π = π₀(V₀ − V<sub>b</sub>)/(150 fL − V<sub>b</sub>)",
      formulaNote:
        "V₀ = 90 fL, π₀ = 290 mOsm/L, V<sub>b</sub> = 36 fL ile eşik 15 660/114 = 137,4 mOsm/L çıkar. Model ideal bir osmometredir: NaCl'nin tam iki parçacığa ayrıştığı varsayılır (gerçekte etkin değer biraz düşüktür) ve hücre küre olarak çizilir.",
    },
  ],
  lab: {
    intro:
      "Laboratuvar altı sekmedir. <strong>01 · Hücre kuramı ve harita</strong>: 17 olaylık zaman çizelgesi, <strong>Hücre türü</strong> menüsü (hayvan, bitki, bakteri), <strong>Yalnız zarla çevrili organelleri vurgula</strong> kutusu ve organel düğmeleri; her kart işlevi, zar sayısını, boyu, keşfi ve hangi mikroskopla görüldüğünü verir. <strong>02 · Ölçek ve mikroskop</strong>: atomdan insana 16 yapının log eksende boy aralıkları, <strong>Küçük olan</strong> ve <strong>Büyük olan</strong> karşılaştırması, <strong>Dalga boyu λ</strong> ve <strong>Sayısal açıklık NA</strong> kaydırıcıları ile üç hazır düğme. <strong>03 · Hücreler neden küçük?</strong>: <strong>Biçim</strong>, <strong>Boy L</strong>, <strong>Küpü her kenarda kaç parçaya böl</strong>; difüzyon için <strong>Difüzlenen madde</strong> ve <strong>Izgara aralık sayısı</strong>. Kuram kesin seri çözümden, \"ölçülen\" ise aynı denklemin ızgarada adım adım çözümünden gelir. <strong>04 · Zar ve taşıma</strong>: akı eğrileri (<strong>Dış derişim C</strong>, P, J<sub>maks</sub>, K<sub>M</sub>), alyuvarda osmoz (<strong>Dış ortamın osmolaritesi</strong>, beş hazır düğme, <strong>Yeniden oynat</strong>, <strong>Sonuca atla</strong>) ve adım adım Na⁺/K⁺ pompası. <strong>05 · Protein trafiği ve köken</strong>: yedi adımlık salgı yolu, yapay verili darbe-takip deneyi ve endosimbiyoz kanıtlarını sınıflama. <strong>06 · Alıştırma ve hatalar</strong>: üç seviyeli, tohumlu, adım adım çözümlü sorular ve sekiz yaygın hata kartı. Taşıma katsayıları, alyuvarın 36 fL'lik kısmı, objektif NA hazırları ve darbe-takip hız sabitleri sayfanın açıkça yazdığı ders değerleridir; osmozun zaman ekseni gerçek saniye değil, model birimi τ'dur ve simülasyon dengeye ya da patlamaya kadar sürer.",
    experiments: [
      {
        title: "Mikroskobun duvarı",
        predict:
          "Daha iyi bir objektif takarsan (NA 0,65'ten 1,40'a) ribozomu ışık mikroskobunda görebilir misin? Mor ışığa geçmek yeter mi?",
        do: "02 · Ölçek ve mikroskop sekmesinde \"Kuru objektif, NA 0,65\" düğmesine bas ve Abbe sınırı d kartını oku. Sonra \"Yağ immersiyonu, NA 1,40\", ardından \"Mor ışık, 400 nm\" düğmesine bas. Her seferinde \"Yalnız elektron mikroskobu\" kartına ve log eksendeki çubukların rengine bak.",
        observe:
          "NA 0,65 ile d = 423,1 nm (kitap değerinden fark +111,54 %); E. coli \"kısmen\" sınıfına düşer. NA 1,40 ile d = 196,4 nm (fark −1,79 %), ışıkta ayrı görülen yapı 9 / 16 olur. 400 nm ile d = 142,9 nm ve durum satırı bu değerin ulaşılabilecek alt sınıra yakın olduğunu söyler. Üç durumda da yalnız elektron mikroskobu kartı 5'tir: atom, lipit ve protein molekülleri, ribozom, grip virüsü, çekirdek gözeneği.",
        explain:
          "d = λ/(2·NA) olduğundan NA'yı 2,15 kat artırmak d'yi 2,15 kat küçültür, mor ışık bir 1,375 kat daha kazandırır. Ama NA yaklaşık 1,4–1,6'da, görünür ışık 380 nm civarında biter; 25 nm'lik bir ribozom için 142,9 nm'lik d'nin beş kattan fazla küçülmesi gerekirdi. Zaman çizelgesindeki 1945 (ER'in ağ yapısı) ve 1955 (ribozom) olaylarının \"elektron mikroskobu\" etiketi taşıması bundandır.",
      },
      {
        title: "Boy 20 kat, süre 400 kat",
        predict:
          "Küre biçimli bir hücrenin çapı 1 µm'den 20 µm'ye çıkınca merkezine oksijen varma süresi kaç katına çıkar: 20 mi, 400 mü, 8000 mi?",
        do: "03 · Hücreler neden küçük? sekmesinde \"Bakteri, 1 µm\", sonra \"İnsan hücresi, 20 µm\", sonra \"1 cm'lik hücre\" düğmesine bas. Yüzey/hacim kartını ve aşağıdaki \"Kuram t½\" ile \"1 µm'lik bakteriye göre\" kartlarını oku. 20 µm'de \"Küpü her kenarda kaç parçaya böl\" kaydırıcısını 5 yap. Son olarak Izgara aralık sayısını 40'tan 10'a indir.",
        observe:
          "1 µm: yüzey/hacim 6 µm⁻¹, t½ = 16,5 µs. 20 µm: 0,3 µm⁻¹, t½ = 6,61 ms, bakteriye göre 400 kat. 1 cm: t½ = 27,5 dk ve durum satırı difüzyonun dakikalar sürdüğünü yazar. Küp 125 parçaya bölününce yüzey 2400'den 12 000 µm²'ye çıkar (5 kat), hacim 8000 µm³ kalır. Izgara 40 aralıkta kuramdan −0,03 %, 10 aralıkta −0,54 % sapar.",
        explain:
          "Yüzey/hacim 1/L ile düşer, difüzyon süresi a² ile büyür: boy 20 kat → süre 20² = 400 kat. Bölünme hacmi değiştirmeden yüzeyi n katına çıkarır; hücre bölünmesinin yüzey/hacim açısından anlamı budur. Izgara sapması fizikten değil hesap adımından gelir: aralıkları 4 kat sıklaştırmak hatayı yaklaşık 16 kat küçültür (ikinci derece yakınsama).",
      },
      {
        title: "Alyuvar, tuzlu su ve saf su",
        predict:
          "%0,45'lik tuzlu suya konan bir alyuvar ne kadar şişer? Daha seyreltik bir ortamda (100 mOsm/L) ne olur? Bu sırada içerideki çözünen miktarı değişir mi?",
        do: "04 · Zar ve taşıma sekmesinin Osmoz bölümünde \"%0,45 NaCl\" düğmesine, sonra \"Sonuca atla\" düğmesine bas. Ardından \"Çok seyreltik, 100\" ve \"Hipertonik, 600\" ile tekrarla. Her seferinde \"İçerideki çözünen miktarı\" kartına da bak.",
        observe:
          "%0,45 NaCl 154 mOsm/L'ye karşılık gelir: kuram 137,7 fL, ölçülen de 137,7 fL, fark −0,01 %; durum satırı simülasyonun 27,2 τ sürdüğünü yazar. 100 mOsm/L'de hücre 4,17 τ'da 150 fL'ye ulaşır ve kart \"patladı\" der; durum satırı eşiği 137,4 mOsm/L olarak verir. 600 mOsm/L'de hücre 62,1 fL'ye büzülür. Çözünen miktarı her durumda 15 660 mOsm·fL/L'dir.",
        explain:
          "İçerideki çözünen miktarı sabit kalırken su girer ya da çıkar; hacim, iç derişim dışarıya eşitlenene kadar değişir: V = 36 + 54·290/π<sub>dış</sub>. 154'te 36 + 101,7 = 137,7 fL. Simülasyon, hacim kuramdaki değere %0,01 yaklaşana kadar (en az 20 τ) ya da hücre patlayana kadar sürer; kalan küçük fark bu durdurma ölçütündendir. 600'de hücre 36 fL'nin altına inemez, çünkü o kısım osmotik olarak etkin değildir.",
      },
      {
        title: "Darbe-takip: işaret bir dalga gibi ilerler",
        predict:
          "Takibin 20. dakikasında işaretli proteinlerin çoğu nerededir? 60. dakikada? Yalnız 200 protein izlersen sayım kurama ne kadar uyar?",
        do: "05 · Protein trafiği ve köken sekmesinde Takip süresi kaydırıcısını 0, 20 ve 60 dk'ya getir; kartlardaki \"sayılan / kuram\" çiftlerini oku. Sonra 20 dk'da İzlenen protein sayısını 2000'den 200'e, sonra 20 000'e çevir.",
        observe:
          "0 dk'da işaretin tamamı ER'dedir. 20 dk'da (2000 protein, tohum 1) ER 9,3 / 9,1 %, Golgi 40,3 / 42,1 %, salgı keseciği 37,0 / 35,1 %, salgılanmış 13,5 / 13,7 %; en büyük fark 1,86 puan. 60 dk'da salgılanmış oranı kuramda 70,1 %'e çıkar. 20 dk'da 200 proteinle en büyük fark 5,10 puana büyür, 20 000 proteinle 0,39 puana iner.",
        explain:
          "Her protein ER → Golgi → kesecik → dışarı yolunu rastgele bekleme süreleriyle geçer; çok sayıda proteinin ortalaması, ardışık birinci derece adımların kesin çözümüne yaklaşır. Rastgele dalgalanma 1/√N ile küçülür: protein sayısı 10 kat artınca yaklaşık 3,2 kat azalır. Hız sabitleri ders değeridir; sıra ise Palade ve ekibinin pankreasta elektron mikroskobu otoradyografisiyle gördüğü sıradır: önce granüllü ER, sonra Golgi, sonra salgı granülleri.",
      },
    ],
  },
  wow: [
    {
      title: "270 kat büyüten mercekler",
      body: "Leeuwenhoek'in mercekleri yaklaşık 270 kat büyütüyordu; bugün bir üniversite laboratuvarındaki ışık mikroskobu yaklaşık 400 kat büyütür. Leeuwenhoek bu merceklerle bakteri ve tek hücrelileri gördü; 9 Ekim 1676 tarihli mektubunda onların canlı olduğunu hareket etmelerine dayanarak savundu.",
    },
    {
      title: "Enerjinin büyük payı tek bir pompaya",
      body: "Hücreler ATP'lerinin tipik olarak yaklaşık %30'unu Na⁺/K⁺ pompasına harcar; sinir hücrelerinde bu pay %70'e kadar çıkar. Sinir sinyalinin dayandığı derişim farklarını bu pompa kurar.",
    },
    {
      title: "Zarın içinde saniyede 2 µm",
      body: "Ortalama bir lipit molekülü zar düzleminde bir saniyede yaklaşık 2 µm yol alır; bu kabaca büyük bir bakterinin boyu kadardır. Buna karşılık bir yüzden öbür yüze geçmesi (flip-flop) seyrektir ve flipaz enzimleri bunu hızlandırır.",
    },
  ],
  worked: {
    title: "Alyuvar hangi tuzlulukta patlar?",
    prompt:
      "Sayfanın alyuvar modeli: plazmada (π₀ = 290 mOsm/L) hacim V₀ = 90 fL, osmotik olarak etkin olmayan kısım V<sub>b</sub> = 36 fL (ders değeri), zar en fazla 150 fL'ye kadar şişebilir. (a) Hücrenin tam 150 fL'ye şiştiği dış osmolarite kaçtır? (b) Bu, kaç yüzdelik NaCl çözeltisine karşılık gelir (NaCl 58,44 g/mol, ideal ayrışma)? (c) Sayfada sına.",
    steps: [
      "Hücrenin içindeki çözünen miktarı sabittir: π₀·(V₀ − V<sub>b</sub>) = 290 mOsm/L · 54 fL = 15 660 mOsm·fL/L. Sayfadaki \"İçerideki çözünen miktarı\" kartı da bu sayıyı gösterir.",
      "Dengede iç derişim dış derişime eşittir: π<sub>dış</sub> = 15 660 / (V − V<sub>b</sub>). V = 150 fL için π<sub>dış</sub> = 15 660 / 114 fL ≈ 137,4 mOsm/L. Bunun altındaki her dış ortamda denge hacmi 150 fL'yi aşar.",
      "NaCl iki parçacığa ayrışır: 137,4 mOsm/L ÷ 2 = 68,7 mmol/L NaCl. Kütlesi 0,0687 mol/L · 58,44 g/mol ≈ 4,01 g/L, yani yaklaşık %0,40 (kütle/hacim). Karşılaştırma: %0,9 NaCl = 9 g/L → 9/58,44 · 2 ≈ 0,308 Osm/L = 308 mOsm/L.",
      "Sayfada sına: Dış ortamın osmolaritesi kaydırıcısını 136'ya getirip Sonuca atla'ya bas: kuram kartı 151,1 fL (150 fL'yi aşar) der ve ölçülen kart \"patladı, t = 15,71 τ\" gösterir. 137'de kuram 150,3 fL'dir ve hücre 21,31 τ'da patlar; 138'de ise hem kuram hem ölçülen kart 149,5 fL der, hücre patlamaz. Eşiğe yaklaştıkça patlama gecikir, çünkü hacim dengeye yaklaştıkça şişme yavaşlar.",
    ],
    result:
      "Modelde dış ortam seyreldikçe su alyuvara girer ve hacim büyür. Yaklaşık 137 mOsm/L, seçilen hücrenin yüzey alanı ve dayanabileceği hacimle hesaplanan eşiktir. Grafikte bu noktayı, hücrenin artık küre biçiminde erişebildiği en büyük hacimle karşılaştır. Gerçek hücrelerin boyutları ve zar özellikleri farklılık gösterir.",
  },
  misconceptions: [
    {
      myth: "Tuzlu suya konan alyuvardan tuz dışarı çıkar, hücre bu yüzden büzülür.",
      truth:
        "Osmozda hareket eden sudur. Zar içerideki çözünenleri geçirmez; su, derişimin yüksek olduğu dışarıya çıkar. Sayfada hangi ortamı seçersen seç, içerideki çözünen miktarı 15 660 mOsm·fL/L'de sabit kalır; değişen yalnız hacimdir.",
    },
    {
      myth: "Daha çok büyüten mikroskop her şeyi gösterir; ribozom görülmüyorsa büyütme yetersizdir.",
      truth:
        "Büyütme ayrıntı eklemez; ayrıntıyı ayırma gücü belirler. Işık mikroskobunda yaklaşık 1000 katın ötesi \"boş büyütme\"dir. Abbe sınırı d = λ/(2·NA), görünür ışıkla yaklaşık 120–200 nm arasında kalır; 20–30 nm'lik ribozom için daha kısa dalga boylu bir araç, elektron mikroskobu gerekir.",
    },
    {
      myth: "Hücrenin boyu iki katına çıkarsa molekülün merkeze ulaşması da iki kat uzun sürer.",
      truth:
        "Difüzyon rastgele bir yürüyüştür; süre uzaklığın karesiyle büyür. Yarıçap iki katına çıkınca süre dört katına çıkar. Sayfada 1 µm'den 20 µm'ye geçince süre 400 katına çıkar.",
    },
    {
      myth: "Bitkinin kloroplastı var; enerjisini fotosentezden aldığı için mitokondriye ihtiyacı yoktur.",
      truth:
        "Fotosentez şeker üretir; şekeri ATP'ye çeviren hücresel solunumdur ve mitokondride olur. Kökler, tohumlar ve karanlıktaki yapraklar sürekli solunum yapar. Bitki hücrelerinde hem kloroplast hem mitokondri bulunur.",
    },
  ],
  glossary: [
    { term: "Organel", definition: "Hücre içinde belirli bir işi gören, çoğu zarla çevrili yapı; çekirdek, mitokondri, Golgi aygıtı gibi." },
    { term: "Prokaryot", definition: "DNA'sı zarla çevrili bir çekirdekte değil nükleoit bölgesinde bulunan, zarlı organeli olmayan hücre; bakteri ve arkeler." },
    { term: "Ayırma gücü", definition: "Bir mikroskobun iki yakın noktayı hâlâ ayrı gösterebildiği en küçük uzaklık; ışık mikroskobunda yaklaşık 200 nm." },
    { term: "Seçici geçirgenlik", definition: "Zarın bazı maddeleri geçirip bazılarını geçirmemesi ya da yalnız taşıyıcı proteinlerle geçirmesi." },
    { term: "Kolaylaştırılmış difüzyon", definition: "Bir maddenin taşıyıcı ya da kanal proteiniyle, enerji harcamadan, derişim farkı yönünde zardan geçmesi; taşıyıcılı olanı doyum gösterir." },
    { term: "Aktif taşıma", definition: "Bir maddenin ATP gibi bir enerji kaynağı harcanarak derişim farkına karşı taşınması; Na⁺/K⁺ pompası bunun örneğidir." },
    { term: "Osmoz", definition: "Suyun seçici geçirgen bir zardan, çözünen derişiminin düşük olduğu taraftan yüksek olduğu tarafa net geçişi." },
    { term: "Endosimbiyoz", definition: "Mitokondri ve kloroplastın, bir konak hücrenin içine alınıp onunla bütünleşmiş eski bakterilerden geldiğini söyleyen açıklama." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfadaki her konu üniversitede kendi dersine dönüşür. Genel Biyoloji ve Hücre Biyolojisi derslerinde zar taşıması, protein sıralaması (sinyal dizisi, ER'e hedefleme, mannoz-6-fosfat etiketi) ve hücre döngüsü ayrıntılı işlenir. Kolaylaştırılmış difüzyonun doyum eğrisi Biyokimya dersinde enzim kinetiği olarak yeniden karşına çıkar: aynı denklem, farklı bir nesne. Na⁺/K⁺ pompasının kurduğu derişim farkları Fizyoloji ve Nörobilimde dinlenim zar potansiyeline ve sinir sinyaline dönüşür.",
      "Sayıların arkasındaki matematik de bekler. Difüzyon süresinin a²/D ile ölçeklenmesi, Diferansiyel Denklemler ve Fizikokimya derslerindeki difüzyon denkleminden gelir; sayfadaki 0,1388 çarpanı bu denklemin küre için seri çözümünden çıkar. Osmoz Genel Kimyada koligatif özelliklerle, Abbe sınırı Fizik II ve Optikte kırınımla bağlanır. Tıp öğrencisi için bu konular Histoloji, Fizyoloji ve Farmakolojinin ortak zeminidir.",
    ],
    topics: [
      "Hücre biyolojisi: endomembran sistemi ve protein hedeflemesi",
      "Biyokimya: Michaelis–Menten kinetiği",
      "Fizyoloji: zar potansiyeli ve iyon pompaları",
      "Difüzyon denklemi ve Fick yasaları",
      "Koligatif özellikler ve osmotik basınç",
      "Mikroskopi: kırınım sınırı, elektron ve floresan mikroskobu",
    ],
  },
  quiz: [
    {
      question:
        "Küresel bir hücrenin yarıçapı 3 katına çıkıyor; ortam ve difüzlenen madde aynı. Dış yüzeyden giren oksijenin merkezde yarı derişime ulaşma süresi kaç katına çıkar?",
      options: ["3 katına", "6 katına", "9 katına", "27 katına"],
      answer: 2,
      explanation:
        "t½ = 0,1388·a²/D: süre yarıçapın karesiyle orantılıdır, yani 3² = 9 kat. 27 kat hacmin büyümesidir; 3 kat ise difüzyonu sabit hızlı bir yolculuk sanmanın sonucudur. Sayfada boy 20 kat artınca süre 400 kat artar.",
    },
    {
      question:
        "Bir ışık mikroskobunda yeşil ışık (550 nm) ve NA 1,40 ile d ≈ 196 nm. Mor ışığa (400 nm) geçersen 100 nm'lik bir grip virüsünü ayrı bir yapı olarak görebilir misin?",
      options: [
        "Evet; mor ışıkla d yaklaşık 100 nm'ye iner",
        "Hayır; d yaklaşık 143 nm olur ve virüs hâlâ sınırın altında kalır",
        "Evet; büyütme arttığı için her yapı görünür",
        "Hayır; çünkü mor ışık d'yi büyütür",
      ],
      answer: 1,
      explanation:
        "d = λ/(2·NA) = 400/(2·1,40) ≈ 142,9 nm. Bu, 100 nm'den büyüktür; virüs sayfada yine \"yalnız elektron mikroskobu\" sınıfında kalır. Dalga boyu küçüldükçe d küçülür, ama görünür ışıkla ve NA yaklaşık 1,4–1,6 ile çok daha aşağı inilemez.",
    },
    {
      question:
        "Plazmada 90 fL olan alyuvar (36 fL'si osmotik olarak etkin değil) 600 mOsm/L'lik bir çözeltiye konuyor. Denge hacmi ve içerideki çözünen miktarı için hangisi doğru?",
      options: [
        "Hacim 43,5 fL'ye iner; çözünen dışarı çıktığı için miktarı yarıya düşer",
        "Hacim yaklaşık 62,1 fL olur; çözünen miktarı değişmez",
        "Hacim 90 fL'de kalır; yalnız iç derişim artar",
        "Hacim yaklaşık 62,1 fL olur; çözünen miktarı iki katına çıkar",
      ],
      answer: 1,
      explanation:
        "Yalnız osmotik olarak etkin kısım değişir: V = 36 + 54·290/600 = 36 + 26,1 = 62,1 fL. Zar çözüneni geçirmediği için miktarı sabittir (15 660 mOsm·fL/L); dışarı çıkan sudur. 43,5 fL bütün hacmi orantılamanın sonucudur: 90·290/600. Bu, 36 fL'lik etkin olmayan kısmı unutmaktır.",
    },
  ],
  next: [
    {
      href: "enzim-kinetigi.html",
      title: "Enzim Kinetiği Laboratuvarı",
      why: "Temel Biyoloji dizisinin sonraki adımı. Taşıyıcılı geçişteki doyum eğrisinin asıl yurdu: Michaelis–Menten denklemi tam mekanizmayla sınanır, inhibitörler ile sıcaklık ve pH etkisi ölçülür.",
    },
    {
      href: "fotosentez-solunum.html",
      title: "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton",
      why: "Bu sayfada adını andığın kloroplast ve mitokondrinin içine girer: bir glikozun ATP muhasebesi, ışık eğrisi ve zarın iki yanındaki proton farkı.",
    },
    {
      href: "mitoz-mayoz.html",
      title: "Mitoz ve Mayoz Laboratuvarı",
      why: "Virchow'un \"her hücre bir hücreden\" önermesinin mekanizması: hücreyi mitozla ve mayozla bölüp her evrede DNA miktarını ve kromozom sayısını sayarsın.",
    },
    {
      href: "sinir-hucresi-ve-aksiyon-potansiyeli.html",
      title: "Sinir Hücresi ve Aksiyon Potansiyeli: Nernst, Hodgkin–Huxley, Eşik ve İletim",
      why: "Na⁺/K⁺ pompasının kurduğu derişim farklarının nasıl bir elektrik sinyaline dönüştüğünü Nernst denklemi ve Hodgkin–Huxley modeliyle gösterir.",
    },
  ],
  sources: [
    {
      title: "OpenStax · Biology 2e, 4.1 Studying Cells",
      url: "https://openstax.org/books/biology-2e/pages/4-1-studying-cells",
      note: "Işık mikroskobunun yaklaşık 200 nm, elektron mikroskobunun 50 pm ayırma gücü; Hooke ve Micrographia; Schleiden ve Schwann; alyuvarın yaklaşık 8 µm çapı.",
    },
    {
      title: "Wikipedia · Cell theory",
      url: "https://en.wikipedia.org/wiki/Cell_theory",
      note: "Kuramın üç önermesi; Leeuwenhoek'in 270 kat büyütmesi ve 9 Ekim 1676 mektubu; Schwann 1839, Remak 1852, Virchow 1855 ve intihal iddiası.",
    },
    {
      title: "Wikipedia · Fluid mosaic model",
      url: "https://en.wikipedia.org/wiki/Fluid_mosaic_model",
      note: "Singer ve Nicolson 1972; Gorter ve Grendel 1925; Frye ve Edidin 1970; lipitin saniyede yaklaşık 2 µm yanal hareketi ve seyrek flip-flop.",
    },
    {
      title: "Wikipedia · Symbiogenesis",
      url: "https://en.wikipedia.org/wiki/Symbiogenesis",
      note: "Mereschkowski 1905, Margulis 1967; halkasal DNA, 70S ribozom ve ikiye bölünme kanıtları; genlerin çekirdeğe göçü; kamçı önerisinin kabul görmemesi.",
    },
  ],
  revision: "Aralık 2026",
};
