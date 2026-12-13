window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cozeltiler-ve-koligatif-ozellikler"] = {
  slug: "cozeltiler-ve-koligatif-ozellikler",
  title: "Çözeltiler: Tanecik Saymanın Gücü",
  field: "Kimya",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Seyreltik bir çözeltinin donma noktasındaki düşüş neye bağlıdır? Aynı miktar çözücüdeki tanecik sayısını buhar basıncı, kaynama noktası ve osmotik basınç ölçümleriyle ilişkilendir.",
  hook:
    "Eşit miktarda su içeren iki bardaktan birine şeker, ötekine suda iyonlaşmayan başka bir madde çöz. Her ikisinde de aynı sayıda molekül varsa ideal, seyreltik çözeltide donma noktaları yaklaşık aynı miktarda düşer. İki bardağa eşit kütlede madde koyduğunda da molekül sayılarının eşit olmasını bekler misin?",
  predict: "Dört formül birimi çözündüğünde sağ kapta kaç bağımsız tanecik sayarsın?",
  transfer: {
    prompt: "Aynı kütlede su içeren iki seyreltik çözeltiden birinde bir mol şeker, ötekinde yarım mol tuz var. Tuz iki iyona tam ayrışıyorsa ideal model donma noktalarını nasıl karşılaştırır?",
    answer: "Şeker çözündüğünde bir mol molekül, yarım mol tuz ise toplam bir mol iyon verir. Çözücü kütleleri de aynı olduğundan ideal modelde donma noktaları eşit miktarda düşer. Gerçek çözeltilerde iyonlar arası etkileşim bu eşitliği bozabilir."
  },
  bigIdea:
    "Seyreltik bir çözeltide buhar basıncı düşmesi, donma noktası düşmesi, kaynama noktası yükselmesi ve osmotik basınç aynı kökten gelir: çözünen, çözücünün <strong>kimyasal potansiyelini</strong> karışma entropisiyle düşürür ve etkinin büyüklüğü yalnız <strong>tanecik sayısına</strong> bağlıdır.",
  story: [
    "1748'de Fransız fizikçi Jean-Antoine Nollet, alkol dolu bir şişenin ağzını ıslak bir hayvan mesanesiyle bağlayıp suya daldırdı. Su zardan içeri girdi, alkol dışarı çıkamadı ve mesane gerildi. Bu, <strong>osmozun</strong> belgelenmiş ilk gözlemidir. Bir yüzyıldan uzun süre olay nitel kaldı; çünkü elde yalnız hayvan zarları vardı ve bu zarlar çözüneni de az çok geçiriyordu. 1867'de Moritz Traube çökelti zarlarıyla çok daha seçici zarlar elde etti. 1877'de bitki fizyoloğu Wilhelm Pfeffer, gözenekli pişmiş toprak bir kabın çeperinde bakır ferrosiyanür çöktürdü, kabı bir manometreye bağladı ve şeker çözeltilerinin osmotik basıncını ilk kez sistematik olarak sayıyla ölçtü (<em>Osmotische Untersuchungen</em>, 1877).",
    "Aynı yıllarda Fransız kimyacı François-Marie Raoult donma noktalarıyla uğraşıyordu. Çözünenlerin donma noktasını nasıl düşürdüğünü anlatan ilk makalesi 1878'de çıktı; 1882'de, pek çok çözünende aynı sayıda molün aynı düşmeyi verdiğini genel bir yasa olarak yazdı. 1887'de sıra buhar basıncına geldi: çözücünün buhar basıncı, çözeltideki mol kesriyle orantılı düşer. Tarih burada adil olmayı ister: Guldberg 1870'te, van 't Hoff 1885'te bu düşüşü termodinamikten öngörmüştü; Raoult'un katkısı onu çok sayıda çözücü ve çözünende dikkatle ölçüp genel bir kurala bağlamasıdır. Bu bağıntılar, çözünmüş bir maddenin molar kütlesini ölçmenin yeni bir yolunu açtı; Ernst Beckmann donma noktası yöntemini geliştirdi ve yöntem organik kimyada standart oldu.",
    "1886'da Jacobus van 't Hoff, seyreltik çözeltilerin gazlarınkine çok benzeyen yasalara uyduğunu gösterdi: osmotik basınç, aynı sayıda molekül aynı hacimde gaz olsaydı uygulayacağı basınca eşittir, Π = cRT. Ama tuzlar inatla beklenenden fazla etki yapıyordu. Svante Arrhenius, 1884'te Uppsala'ya sunduğu ve hocalarını pek etkilemeyen (düşük bir geçer notla kabul edilen) iletkenlik tezinde fikrin tohumunu atmıştı; 1887'de açıkça yazdı: tuzlar suda, akım olmadan da yüklü taneciklere ayrışır. Bir NaCl birimi iki tanecik sayılırsa fazlalık anlaşılır; van 't Hoff'un düzeltme çarpanı <em>i</em> bu sayımın adıdır. 1901'de ilk Nobel Kimya Ödülü van 't Hoff'a 'çözeltilerde kimyasal dinamik ve osmotik basınç yasalarının keşfi' için verildi; Arrhenius da 1903'te aynı ödülü aldı.",
    "Yirminci yüzyılda ok tersine döndü. Osmotik basınçtan büyük bir basınç uygularsan su zardan ters yönde, tuzlu taraftan saf tarafa geçer: <strong>ters osmoz</strong>. Fikir eskiydi, ama zarlar ya çok yavaş ya da çok sızdırgandı. UCLA'da yüksek lisans tezi üzerinde çalışan Sidney Loeb ile aynı laboratuvardaki Srinivasa Sourirajan (sonradan Kanada Ulusal Araştırma Konseyi'ne geçti), yüzeyi ince ve sık, gövdesi gözenekli asimetrik bir zar yaptılar. Zar 1965'te Kaliforniya'nın Coalinga kasabasında acı suyu arıtarak denendi. Bugün deniz suyundan içme suyu üreten ters osmoz tesisleri, Pfeffer'in manometresinde okunan türden bir basıncı, yani deniz suyunun yaklaşık 27 bar'lık osmotik basıncını yenmek için çalışıyor.",
  ],
  core: [
    {
      heading: "Raoult yasası: neden buhar basıncı düşer?",
      body:
        "Saf bir sıvının buhar basıncı P°, buharlaşma ile yoğuşmanın dengelendiği basınçtır. Uçucu olmayan bir çözünen eklendiğinde çözücünün kısmi basıncı, sıvıdaki mol kesri x<sub>çözücü</sub> ile orantılı düşer. Sayfadaki oyuncak bunu 'çözünen yüzey yerini kapatır' resmiyle gösterir ve doğru oranı verir; ama asıl neden bu değildir. Çözücü molekülleri çözünenle karışınca düzensizlik, yani <strong>karışma entropisi</strong> artar; çözücünün kimyasal potansiyeli μ = μ° + RT ln x kadar düşer. Sıvı fazda 'daha rahat' olan çözücünün buhara kaçma eğilimi azalır. Yüzeyde hiç durmayan bir çözünen de aynı düşüşü yapar; kapatma resmi bu yüzden bir benzetmedir, mekanizma değil.",
      formula: "P<sub>çözücü</sub> = x<sub>çözücü</sub> · P°  ⇒  ΔP = x<sub>çözünen</sub> · P°",
      formulaNote: "İdeal çözeltide kesindir; seyreltik gerçek çözeltilerde çözücü için yaklaşık doğrudur. ΔP yalnız çözünenin mol kesrine bağlıdır.",
    },
    {
      heading: "İki uçucu bileşen: x–y, T–x–y ve azeotrop",
      body:
        "İki bileşen de uçucuysa her biri kendi Raoult payını verir ve toplam basınç P = x<sub>1</sub>P°<sub>1</sub> + x<sub>2</sub>P°<sub>2</sub> olur (Dalton). Buhar, uçucu bileşence zenginleşir: 80 °C'de yarı yarıya benzen–toluen sıvısının buharında benzen mol kesri y<sub>1</sub> = 0,722'dir. Damıtma bu farkı tekrar tekrar kullanır. Sabit basınçta çizilen T–x–y diyagramında alt eğri (kabarcık) sıvının kaynamaya başladığı, üst eğri (çiy) buharın yoğuşmaya başladığı sıcaklıktır; aradaki yatay bağ çizgisi dengedeki sıvı ve buharı birleştirir. Moleküller birbirini kendi türünden farklı görürse Raoult'tan sapılır; tek parametreli <strong>Margules</strong> modelinde ln γ<sub>1</sub> = A x<sub>2</sub><sup>2</sup>. A &gt; 0 (itişen karışım) buhar basıncını yükseltir ve en düşük kaynayan bir <strong>azeotrop</strong> doğurabilir; A &lt; 0 en yüksek kaynayanını. Azeotropta y = x olduğundan basit damıtma onu ayıramaz.",
      formula: "p<sub>i</sub> = x<sub>i</sub> γ<sub>i</sub> P°<sub>i</sub>(T),  y<sub>1</sub> = p<sub>1</sub>/P,  ln γ<sub>1</sub> = A x<sub>2</sub><sup>2</sup>",
      formulaNote: "γ etkinlik katsayısıdır; ideal karışımda 1. Sonsuz seyreltmede γ<sub>1</sub> = e<sup>A</sup>. Benzen–toluen neredeyse idealdir; sayfadaki A bu çift için ölçülmüş değil, varsayımsaldır.",
    },
    {
      heading: "Donma ve kaynama: K sabiti nereden gelir?",
      body:
        "Saf çözücünün sıvısı ile katısı (ya da buharı) T* sıcaklığında aynı kimyasal potansiyele sahiptir. Çözünen yalnız sıvıyı etkilediği için sıvının μ'sü RT ln x kadar iner; dengeyi yeniden kurmak için katının donması daha soğukta, buharın kaçması daha sıcakta gerçekleşir. Gibbs–Helmholtz bağıntısıyla ln x<sub>çözücü</sub> = (ΔH/R)(1/T* − 1/T) bulunur. Seyreltik sınırda ln x ≈ −x<sub>çözünen</sub> ≈ −mM ve 1/T* − 1/T ≈ ΔT/T*² yaklaşımlarıyla doğrusal yasa çıkar. Böylece sabitler tablodan ezberlenmez, türetilir: su için RT*²M/ΔH<sub>erime</sub> = 1,860 K·kg/mol, tablodaki 1,86 ile aynı. Su için aynı formül K<sub>b</sub> = 0,513 verir (tablo 0,512). K<sub>b</sub>'nin K<sub>f</sub>'den küçük olması, buharlaşma ısısının erime ısısından yaklaşık yedi kat büyük olmasındandır; T*² çarpanı bunun ancak bir kısmını geri alır.",
      formula: "ΔT<sub>f</sub> = i K<sub>f</sub> m,  ΔT<sub>b</sub> = i K<sub>b</sub> m,  K = R T*² M / ΔH",
      formulaNote: "m molalite (mol/kg çözücü), M çözücünün molar kütlesi (kg/mol), ΔH molar erime ya da buharlaşma entalpisi. Molalite büyüdükçe doğrusal yasa tam ideal bağıntıdan ayrılır: 0,5 mol/kg NaCl'de %1,6.",
    },
    {
      heading: "Osmotik basınç: zarın iki yanında eşit potansiyel",
      body:
        "Yalnız suyu geçiren bir zarın bir yanında saf su, öbür yanında çözelti olsun. Çözeltideki suyun kimyasal potansiyeli düşük olduğundan su çözelti tarafına geçer. Akışı durdurmak için çözelti tarafına ek bir basınç Π uygulanmalıdır; bu basınç suyun μ'sünü V<sub>m</sub>Π kadar yükseltir ve kaybı telafi eder. Seyreltik sınırda V<sub>m</sub>Π = RT x<sub>çözünen</sub>, yani Π = cRT: van 't Hoff'un gaz benzetmesi. Basınç büyüktür: 1 mmol/L'lik çok seyreltik bir şeker çözeltisi bile 25 °C'de 2,48 kPa, yani 25 cm su sütunu demektir. U borusunda ise Δh bu değere ulaşamaz, çünkü geçen su çözeltiyi seyreltir ve Π azalır; denge ρgΔh(h<sub>0</sub> + Δh/2) = Π<sub>0</sub>h<sub>0</sub> ikinci derece denkleminden çıkar. Bu çözüm sol kol boşalmadıkça, yani Δh ≤ 2h<sub>0</sub> iken geçerlidir. Ters osmozda da aynı seyrelme tersine işler: kesikli bir hücrede besleme suyu derişirken Π yükselir ve uygulanan P'ye ulaşınca akış durur; geri kazanılabilecek en büyük pay 1 − Π<sub>0</sub>/P'dir.",
      formula: "Π = i c R T",
      formulaNote: "c molarite (mol/m³ ile Pa çıkar). Ters osmozda akı J = L<sub>p</sub>(P − Π): P &lt; Π iken su ters yönde, doğal osmoz yönünde akar.",
    },
    {
      heading: "van 't Hoff faktörü ve molar kütle ölçmek",
      body:
        "Tam ayrışmış bir tuz i = ν tanecik verir (NaCl için 2, MgCl₂ için 3). Ölçülen i neredeyse her zaman biraz küçüktür; çünkü zıt yüklü iyonların bir kısmı kısa süreliğine çift olarak dolaşır ve tek tanecik gibi sayılır, geri kalanlar da birbirini perdeler. Etki yükle büyür: 0,050 m'de NaCl için 1,9, MgSO₄ (2+ ve 2−) için 1,3. Koligatif ölçüm tanecik saydığına göre tersine de kullanılabilir: kütlesi bilinen bir çözünenin kaç mol olduğunu bulup <strong>molar kütleyi</strong> hesaplamak. Bütün koligatif etkiler 1/M ile ölçeklenir; bu yüzden büyük moleküllerde sinyal küçülür. Hangi yöntemin işe yarayacağını sinyalin ölçüm belirsizliğine oranı belirler. Aynı polimer çözeltisinde osmotik yükseklik ile donma düşmesinin oranı M'den bağımsızdır; proteinler ve polimerler için osmometrinin seçilmesinin nedeni budur.",
      formula: "M = K<sub>f</sub> / (m<sub>çözücü</sub> · b),  b = ΔT<sub>f</sub>/w",
      formulaNote: "b, eklenen kütleye karşı donma düşmesi doğrusunun eğimidir. Kesişimli uydurma sabit bir termometre kaymasını eğimden ayırır; tek noktalı hesap ayıramaz.",
    },
  ],
  lab: {
    intro:
      "Sayfa dört sekmeden oluşur ve her kartta ölçülen değer kuramın yanında durur. <strong>01 · Raoult yasası ve buhar basıncı</strong>: soldaki oyuncakta 4000 taneciklik iki sıvı vardır, yüzeyin 200 yeri her adımda karışık sıvıdan rastgele dolar; <strong>Ölçülen P/P°</strong> kutusu iki kutunun ortalama buhar sayılarının oranını belirsizliğiyle verir (ilk 500 adım atılır). Bu bir kapatma modelidir; sayfa da söyler: gerçek neden karışma entropisidir. Aynı sekmede benzen–toluen karışımının P–x ve T–x–y diyagramları, NIST Antoine katsayılarıyla çizilir. <strong>02 · Kaynama ve donma noktası</strong>: ΔT = iKm, K'nin termodinamik verilerden türetilmesi ve aşırı soğumalı bir soğuma eğrisi. <strong>03 · Osmotik basınç</strong>: seyrelmeli U borusu, ters osmoz hücresi ve bir oyuncak hücrenin hacmi (ders kitabı bağlamı; tıbbi bilgi değildir). <strong>04 · van 't Hoff faktörü ve molar kütle</strong>: OpenStax'in ölçülen i tablosu, gürültülü verilerden molar kütle ve büyük moleküllerde iki yöntemin karşılaştırması. <kbd>R</kbd> etkin sekmeyi sıfırlar; <kbd>Boşluk</kbd> 1. sekmede buharlaşmayı, 3. sekmede U borusunu duraklatır.",
    experiments: [
      {
        title: "Buhar sayarak Raoult yasasını ölçmek",
        predict:
          "Çözücünün mol kesri 0,80'den 0,50'ye ve 0,30'a inerse ölçülen P/P° ne olur? Bir de: benzen ile toluenin yarı yarıya karıştığı sıvının buharında benzen yarıdan fazla mı olur, az mı?",
        do:
          "1. sekmede <strong>Çözücünün mol kesri x</strong> kaydırıcısını sırayla 0,80, 0,50 ve 0,30 yap; her seferinde <strong>Baştan başlat</strong>, <strong>Duraklat</strong>, sonra <strong>10 000 adım ileri</strong> düğmesine bas. Ardından <strong>İki uçucu bileşen</strong> panelinde varsayılanları (80 °C, x₁ = 0,50, 1 atm) oku; <strong>Pozitif sapma: A = +1,2</strong> ve <strong>Negatif sapma: A = −1,2</strong> düğmelerini dene.",
        observe:
          "Ölçülen P/P° yaklaşık 0,804–0,805 ± 0,008 (Raoult 0,797), 0,495 ± 0,006 (0,495) ve 0,297 ± 0,004 (0,296) olur; son basamak biraz oynar, fark belirsizlik içinde kalır. Karışımda P° 100,9 ve 38,8 kPa, toplam 69,9 kPa, buharda y₁ = 0,722; 1 atm'de kabarcık sıcaklığı 92,06 °C. A = +1,2'de 80 °C'deki toplam basınç 94,3 kPa'ya çıkar (γ 1,350) ve 1 atm'de x₁ = y₁ = 0,898'de, 79,73 °C'de kaynayan, saf benzenden bile soğukta kaynayan bir azeotrop belirir. A = −1,2'de basınç 51,8 kPa'ya iner (γ 0,741), azeotrop 0,140 bileşiminde 111,45 °C'de, en yüksek kaynama noktasıdır.",
        explain:
          "Oyuncakta yüzeydeki çözücü payı ortalamada x olduğundan buharlaşma hızı x ile orantılıdır; yoğuşma ise buhardaki molekül sayısıyla. Denge buharı bu yüzden x·P° olur. Sonuç doğru, mekanizma ise benzetmedir: gerçekte düşüşü karışma entropisi yaratır. Karışımda benzen daha uçucu olduğu için buhar ondan zengindir; sapma büyüyünce toplam basınç eğrisi bir tepe (A &gt; 0) ya da çukur (A &lt; 0) yapar ve tam orada sıvıyla buhar aynı bileşimde olur. A &lt; 0 azeotropu Antoine aralığı dışındadır; sayfa 'dış değerleme' der.",
      },
      {
        title: "Donma noktası: tablo, kuram ve soğuma eğrisi",
        predict:
          "0,5 mol/kg NaCl suyu kaç derece dondurur? Aşırı soğuma büyüdükçe soğuma eğrisinden okunan donma noktası doğruya yaklaşır mı, uzaklaşır mı?",
        do:
          "2. sekmede varsayılanı (Su, NaCl, İdeal: iyon sayısı, m = 0,50) oku. <strong>van 't Hoff faktörü</strong> menüsünden <strong>OpenStax'te ölçülen (0,050 m)</strong> seç; sonra çözüneni MgSO₄ yap. Sonra çözüneni NaCl'ye, faktörü <strong>İdeal: iyon sayısı</strong>'na geri al ve <strong>Aşırı soğuma</strong> kaydırıcısını 0, 2 ve 5 K yap. Sonra çözücüyü Benzen yap ve K değerlerini oku. Son olarak <strong>Antifriz örneği</strong> düğmesine bas (çözücü suya döner).",
        observe:
          "Türetilen K<sub>f</sub> 1,860 (tablo 1,86), K<sub>b</sub> 0,513 (tablo 0,512); i = 2 ile ΔT<sub>f</sub> 1,860 K, donma −1,86 °C; tam ideal bağıntı 1,831 K verir. Kaynama 100,49 °C'ye çıkar. Ölçülen i = 1,9 ile ΔT<sub>f</sub> 1,767 K; MgSO₄'te i 1,3'e düşer. Aşırı soğuma 0 K iken ısınmanın tepesi de kesişim de −1,860 °C; 2 K'de tepe −1,907, kesişim −1,843 °C; 5 K'de tepe −1,983, kesişim −1,635 °C (+0,225 K) ve durum satırı yöntemin saptığını söyler. Benzende türetilen K<sub>f</sub> 5,109 (tablo 5,12), K<sub>b</sub> 2,639 (+4,3 %). Antifrizde (etilen glikol, 3 mol/kg) ΔT<sub>f</sub> 5,580 K, tam ideal 5,327 K.",
        explain:
          "İyon çiftleri tanecik sayısını azaltır; çift yüklü iyonlarda çok daha fazla. Donan yalnız çözücü olduğu için kalan sıvı derişir: plato eğimlidir ve aşırı soğumada ısınmanın tepesi donma noktasının altında kalır. İki doğrunun kesişimi bunu düzeltir, ama aşırı soğuma büyüyünce bir anda çok buz oluşur ve kesişim de kayar. Benzendeki K<sub>b</sub> farkını buharlaşma entalpisi açıklamaz: kaynamadaki 30,72 kJ/mol ile 2,64 çıkar, 2,53 için 32,0 kJ/mol gerekirdi; tablo değeri büyük olasılıkla doğrudan kaynama ölçümlerinden gelir. 3 mol/kg seyreltik değildir; doğrusal yasa abartır.",
      },
      {
        title: "U borusu ve ters osmoz: seyrelme her şeyi değiştirir",
        predict:
          "1 mmol/L sakaroz için Π₀/(ρg) 25 cm su sütunu eder. U borusunun sağ kolu gerçekten 25 cm yükselir mi? Deniz suyunu (35 g/L NaCl) 60 bar ile ters osmozdan geçirirsen suyun yüzde kaçını geri kazanırsın?",
        do:
          "3. sekmede varsayılanla (Sakaroz, 1 mmol/L, 25 °C, 10 cm) <strong>Dengeye atla</strong> düğmesine bas. <strong>Başlangıçta sıvı yüksekliği</strong>'ni 20 ve 50 cm yap; 50 cm'de kalıp c'yi 5 mmol/L'ye çıkar. Her değişiklik boruyu baştan başlatır; her seferinde yeniden <strong>Dengeye atla</strong>'ya bas. <strong>Ters osmoz hücresi</strong>'nde <strong>Uygulanan basınç</strong>'ı 35, 60 ve 100 bar yap, 20 bar'ı da dene; <strong>NaCl için i</strong> menüsünden i = 1,9'u seç.",
        observe:
          "Π₀ 2,479 kPa, saf tahmin 25,35 cm, ama ölçülen ve kuramsal denge 14,64 cm; %90'a 7,61 dakikada varılır. h₀ = 20 cm'de 17,60 cm, 50 cm'de 20,96 cm; 5 mmol/L ve 50 cm'de 73,19 cm (saf tahmin 126,77 cm). h₀'ı 5 cm'ye indirirsen durum satırı uyarır: denge için sol kolun suyu yetmez. Ters osmozda Π 29,69 bar, akı doğrusunun sıfırından 29,79 ± 0,17 bar ölçülür; i = 1,9 ile 28,21 bar (kaynak deniz suyu için yaklaşık 27 bar verir). Geri kazanım 35, 60 ve 100 bar'da %15,16, %50,51 ve %70,31. 20 bar'da akı −19,4 L/(m²·h): su tuzlu tarafa geçer.",
        explain:
          "Su sağ kola geçtikçe çözelti hem seyrelir hem de kolun yüksekliği artar; Π düşerken ρgΔh büyür ve ikisi saf tahminden çok önce buluşur. Kol ne kadar yüksekse aynı Δh için seyrelme o kadar az olur ve sonuç saf tahmine yaklaşır. Ters osmozda tuz geride kaldıkça besleme derişir: hacim V'ye inince Π = Π₀V₀/V. P = Π olunca akış durur, bu yüzden en çok 1 − Π₀/P kadar su geri kazanılır; 60 bar'da %50,51. İki kat basınç iki kat geri kazanım demek değildir. Gerçek tesislerde tuz geçişi ve zar yüzeyinde derişim birikmesi işi zorlaştırır; sayfadaki hücre bunları içermez.",
      },
      {
        title: "Hemoglobini hangi yöntemle tartarsın?",
        predict:
          "Bilinmeyen B'nin molar kütlesini altı donma ölçümünden kaç belirsizlikle bulursun? Termometre 0,050 K kayarsa ne bozulur? 62 kg/mol'lük bir protein için donma noktası mı, osmotik basınç mı?",
        do:
          "4. sekmede varsayılanı (Su, Bilinmeyen B, 25 g, 1,0 g, 6 ölçüm, σ 0,010 K) oku, <strong>Gerçek değeri göster</strong>'i işaretle, <strong>20 tohum</strong>'a bas. σ'yı 0 yap; sonra σ'yı 0,010'a döndürüp <strong>Termometre kayması</strong>'nı +0,050 K yap. Çözücüyü Benzen yap. Son olarak <strong>Hemoglobin örneği</strong> ve <strong>Küçük molekül: 1 kg/mol</strong> düğmelerini karşılaştır; polimer kütlesini 10 ve 1000 kg/mol de dene.",
        observe:
          "M 132,3 ± 3,1 g/mol, gerçek 128,17 (+3,3 %, yaklaşık 1,4 u); 20 tohumda 17'si 2u içinde; altı noktalı bir uydurmada t dağılımı yüzünden beklenen de %95 değil, yaklaşık %88'dir. Gürültüsüz 128,2 g/mol. Kayma +0,050 K'de kesişimli uydurma yine 132,3 ± 3,1 verir, tek nokta 120,4 g/mol'e kayar. Benzende 129,7 ± 1,1 g/mol. Hemoglobinde ΔT<sub>f</sub> 6,02 × 10⁻⁴ K (termometre σ'sının altında), Π 791,6 Pa yani 81,0 mm su; kriyoskopi 'ölçülemez', osmometri 62 306 ± 173 g/mol. 1 kg/mol'de kriyoskopi 996 ± 12, osmometri 1000 ± 0,045 g/mol; duyarlılık oranı her kütlede 269 kat.",
        explain:
          "Sabit bir kayma bütün noktaları aynı miktarda kaydırır: eğimi değil kesişimi değiştirir, bu yüzden doğru uydurma onu ayıklar. Tek nokta ise kaymayı sinyal sanır. Benzenin K<sub>f</sub>'si sudakinin yaklaşık üç katıdır; aynı gürültüde göreli belirsizlik küçülür. Büyük moleküllerde iki sinyal de 1/M ile küçülür ve oranları sabit kalır; ama hemoglobinde donma düşmesi kelvinin binde birinin altına inerken osmotik sütun 8 cm'dir; 1000 kg/mol'de bile 5 mm kalır. OpenStax'in hemoglobin örneğinin osmotik basınçla çözülmesi bu yüzdendir.",
      },
    ],
  },
  wow: [
    {
      title: "İlk Nobel Kimya Ödülünde osmotik basınç vardı",
      body:
        "1901'de verilen ilk Nobel Kimya Ödülü, van 't Hoff'a çözeltilerde kimyasal dinamik ve osmotik basınç yasaları için gitti. 1886'da gösterdiği şey şaşırtıcı derecede sadeydi: seyreltik bir çözeltideki çözünen, zarın üstüne aynı hacmi dolduran bir gaz gibi basınç yapar. 0,30 mol/L'lik bir glukoz çözeltisi vücut sıcaklığında (310 K) yaklaşık 7,6 atm'ye karşılık gelir: 0,30 × 0,08206 × 310 ≈ 7,6 (OpenStax, Örnek 11.10). Bu, yaklaşık 79 metrelik bir su sütunudur.",
    },
    {
      title: "Bir bardak deniz suyunda 275 metrelik sütun",
      body:
        "Deniz suyunun osmotik basıncı yaklaşık 27 bar'dır. Saf suyla arasına yalnız suyu geçiren ideal bir zar koysan, saf su deniz suyu tarafını yaklaşık 275 metre yüksekliğinde bir su sütunu kadar iterdi (27 × 10⁵ Pa ÷ (1000 kg/m³ × 9,8 m/s²)). Ters osmoz tesisleri bu yüzden 40–82 bar ile çalışır: önce bu basıncı yenmek, sonra derişen tuzlu suya karşı akışı sürdürmek gerekir.",
    },
    {
      title: "Tuz buzu yalnız −21 °C'ye kadar eritir",
      body:
        "Yola serpilen tuz buzun üstünde bir tuzlu su tabakası açar, ama sınırsız değildir: NaCl ile suyun ulaşabildiği en düşük sıcaklık yaklaşık −21 °C'dir. Daha soğukta tuzlu su bütünüyle buz ve tuz kristallerine ayrışır; bu noktaya ötektik denir. Sayfadaki seyreltik model ötektiği hesaplamaz.",
    },
  ],
  worked: {
    title: "Hemoglobinin molar kütlesi: iki yöntem, bir çözelti",
    prompt:
      "0,500 L çözeltide 10,0 g hemoglobin vardır; 22 °C'de osmotik basınç 5,9 torr ölçülüyor (OpenStax Chemistry 2e, Örnek 11.12). Molar kütleyi bul. Aynı çözeltinin (20 g/L) donma noktası ne kadar düşer, osmotik basınç kaç santimetrelik su sütunu eder? Termometrenin okuma belirsizliği 0,001 K ise hangi yöntem işe yarar?",
    steps: [
      "Basıncı atmosfere çevir: Π = 5,9 torr / 760 torr/atm = 7,76 × 10⁻³ atm. Sıcaklık T = 295,15 K, R = 0,08206 L·atm/(mol·K).",
      "Π = cRT'den derişim: c = Π/(RT) = 7,76 × 10⁻³ / (0,08206 × 295,15) = 3,21 × 10⁻⁴ mol/L. Hemoglobin elektrolit değildir, i = 1.",
      "Mol sayısı n = 3,21 × 10⁻⁴ mol/L × 0,500 L = 1,60 × 10⁻⁴ mol; M = 10,0 g / 1,60 × 10⁻⁴ mol ≈ 6,2 × 10⁴ g/mol. Kitabın sonucu budur.",
      "Donma düşmesi: seyreltik suda molalite ≈ molarite, ΔT<sub>f</sub> = K<sub>f</sub>m ≈ 1,86 K·kg/mol × 3,2 × 10⁻⁴ mol/kg ≈ 6 × 10⁻⁴ K: termometre belirsizliğinin altında. Osmotik basınç ise 5,9 torr = 787 Pa; h = Π/(ρg) = 787 / (997 × 9,81) ≈ 0,080 m, yani 8 cm su. Yarım milimetrelik bir okuma belirsizliğiyle kolay ölçülür.",
      "Sayfada dene: 4. sekmede <strong>Hemoglobin örneği</strong> (62 kg/mol, 20 g/L, 22 °C) kuram ΔT<sub>f</sub> = 6,02 × 10⁻⁴ K, Π = 791,6 Pa ve 81,0 mm su gösterir; kriyoskopi 'ölçülemez', osmometri 62 306 ± 173 g/mol verir.",
    ],
    result:
      "Osmotik basınçtan hemoglobinin molar kütlesi yaklaşık 62.000 g/mol çıkar. Aynı çözeltinin donma noktası yalnız 0,0006 K değişirken osmotik düzende yaklaşık 8 cm’lik yükseklik farkı oluşur. İki yöntemi karşılaştırmak için santimetreyi kelvine bölme. Her bir okumayı kendi ölçüm belirsizliğine bölerek hangi sinyalin daha iyi ayırt edildiğini bul.",
  },
  misconceptions: [
    {
      myth: "Çözünen molekülleri yüzeyi tıkadığı için buhar basıncı düşer.",
      truth:
        "Bu resim doğru oranı verir ama nedeni anlatmaz. Asıl neden karışma entropisidir: çözünen, çözücünün kimyasal potansiyelini RT ln x kadar düşürür. Yüzeye hiç çıkmayan bir çözünen de aynı düşüşü yapar. Sayfadaki oyuncak bir benzetmedir ve kendini öyle tanıtır.",
    },
    {
      myth: "Ağır bir molekül donma noktasını daha çok düşürür.",
      truth:
        "Sayılan tanecik sayısıdır, kütle değil. Gram başına bakılırsa hafif molekül kazanır: antifrizde etilen glikolün (62 g/mol) seçilmesinin bir nedeni budur. Hemoglobin gibi dev bir molekül 20 g/L'de suyu yalnız 0,0006 K dondurur.",
    },
    {
      myth: "U borusunda seviye farkı doğrudan Π/(ρg) olur.",
      truth:
        "Su zardan geçtikçe çözeltiyi seyreltir ve osmotik basınç azalır. 1 mmol/L sakaroz, 10 cm kollarla dengede 25,35 cm yerine 14,64 cm yükselir. Π/(ρg), ancak çözelti tarafının hacmi çok büyükse (ya da derişim dışarıdan sabit tutulursa) doğrudur.",
    },
    {
      myth: "NaCl suda her zaman tam iki tanecik verir, i = 2.",
      truth:
        "Bu ideal sayımdır. 0,050 m'de ölçülen değer 1,9'dur; zıt iyonların bir kısmı çift olarak dolaşır, geri kalanlar birbirini perdeler. Çift yüklü iyonlarda sapma çok daha büyüktür: MgSO₄ için 2 yerine 1,3.",
    },
  ],
  glossary: [
    { term: "Koligatif özellik", definition: "Seyreltik çözeltide çözünenin kimliğine değil, yalnız çözünen tanecik sayısına bağlı özellik: buhar basıncı düşmesi, donma düşmesi, kaynama yükselmesi, osmotik basınç." },
    { term: "Mol kesri (x)", definition: "Bir bileşenin mol sayısının çözeltideki toplam mol sayısına oranı; birimsizdir." },
    { term: "Molalite (m)", definition: "Bir kilogram çözücüde çözünen maddenin mol sayısı; sıcaklıkla değişmediği için donma ve kaynama yasalarında kullanılır." },
    { term: "Kimyasal potansiyel (μ)", definition: "Bir bileşenin molar Gibbs enerjisi; madde, μ'sü yüksek olan yerden düşük olan yere kendiliğinden geçer." },
    { term: "Azeotrop", definition: "Sıvının ve buharının aynı bileşimde olduğu, bu yüzden basit damıtmayla ayrılamayan karışım." },
    { term: "Aşırı soğuma", definition: "Sıvının, kristallenme çekirdeği oluşmadığı için donma noktasının altında sıvı kalması." },
    { term: "Osmoz", definition: "Çözücünün yarı geçirgen bir zardan, kimyasal potansiyelinin düşük olduğu derişik tarafa kendiliğinden geçmesi." },
    { term: "van 't Hoff faktörü (i)", definition: "Bir formül biriminin çözeltide gerçekte kaç bağımsız tanecik gibi davrandığını gösteren sayı; elektrolit olmayanlarda 1." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede koligatif özellikler dört ayrı formüldür; <strong>Fizikokimya</strong> (Kimyasal Termodinamik) dersinde tek bir koşulun dört yüzü olur: bir bileşenin kimyasal potansiyeli, birlikte bulunduğu her fazda eşittir. Buradan Raoult ve Henry yasaları, Gibbs–Duhem bağıntısı, etkinlik ve etkinlik katsayısı çıkar. Gerçek elektrolitlerde i'nin derişimle nasıl değiştiğini Debye–Hückel kuramı açıklar; derişik çözeltilerde ozmotik katsayı ve virial açılımlar devreye girer. Sayfadaki Margules modeli, artık Gibbs enerjisi modellerinin (Van Laar, Wilson, NRTL) en basit üyesidir.",
      "<strong>Kimya mühendisliğinde</strong> T–x–y diyagramı damıtma kolonlarının tasarımının başlangıç noktasıdır: McCabe–Thiele yöntemi bağ çizgilerini basamak basamak çizer, azeotropları kırmak için basınç değiştirme ya da üçüncü bileşen eklemek gerekir. Ters osmoz zarları <strong>taşınım olayları</strong> derslerinde derişim kutuplaşması ve tuz geçişiyle birlikte ele alınır. <strong>Polimer kimyası</strong> ve <strong>biyokimyada</strong> ise osmometri, ışık saçılması ve sedimantasyonla birlikte molar kütle ölçmenin klasik yoludur; Flory–Huggins kuramı polimer çözeltilerinde Π = cRT'nin neden yalnız sonsuz seyreltmede geçerli olduğunu gösterir.",
    ],
    topics: ["Kimyasal potansiyel ve faz dengesi", "Etkinlik ve Gibbs–Duhem", "Debye–Hückel kuramı", "Buhar–sıvı dengesi ve damıtma", "Ters osmoz ve zar taşınımı", "Polimer çözeltileri ve osmometri"],
  },
  quiz: [
    {
      question:
        "Aynı suya ayrı ayrı katılan hangi çözünen donma noktasını en çok düşürür? (0,050 m'deki ölçülen i: NaCl 1,9; MgCl₂ 2,7)",
      options: ["0,10 m sakaroz", "0,10 m NaCl", "0,10 m MgCl₂", "0,15 m sakaroz"],
      answer: 2,
      explanation:
        "Önemli olan i·m çarpımıdır, yani tanecik molalitesi: sakaroz 0,10 ve 0,15; NaCl yaklaşık 0,19; MgCl₂ yaklaşık 0,27. Ölçülen i ideal değerin altında olsa da üç iyon veren tuz yine öndedir. (Ölçülen i değerleri 0,050 m'ye aittir; 0,10 m'de biraz daha küçük olabilir ama sıralama değişmez.)",
    },
    {
      question:
        "Bir polimerin molar kütlesi on katına çıkarılır, kütle derişimi ve sıcaklık aynı kalır. Osmotik yükseklik ile donma düşmesinin sinyal/belirsizlik oranlarının birbirine oranı ne olur?",
      options: ["On kat artar", "On kat azalır", "Değişmez", "Yüz kat azalır"],
      answer: 2,
      explanation:
        "Tanecik derişimi c/M olduğu için iki etki de 1/M ile küçülür: ΔT<sub>f</sub> = K<sub>f</sub>c/(ρM), h = cRT/(ρgM). Oranlarında M sadeleşir. Sayfada polimer kütlesini 1, 62 ve 1000 kg/mol yap: duyarlılık oranı her seferinde 269 kat kalır. Değişen, iki sinyalin ölçülebilir olup olmadığıdır.",
    },
    {
      question:
        "Osmotik basıncı 30 bar olan tuzlu su kesikli bir ters osmoz hücresinde 60 bar ile işleniyor. Suyun %75'ini geri kazanmak için yaklaşık ne kadar basınç gerekir?",
      options: ["Yaklaşık 80 bar", "Yaklaşık 90 bar", "Yaklaşık 120 bar", "Yaklaşık 240 bar"],
      answer: 2,
      explanation:
        "Geride kalan hacim V iken Π = Π₀V₀/V; akış P = Π olunca durur, geri kazanım 1 − Π₀/P. %75 için Π₀/P = 0,25, yani P = 4 × 30 = 120 bar. 60 bar ancak %50 verir: basıncı iki katına çıkarmak geri kazanımı iki katına çıkarmaz.",
    },
  ],
  next: [
    { href: "kimyasal-denge-ve-gibbs-enerjisi.html", title: "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük", why: "Kimyasal potansiyelin öteki yüzü: ΔG = ΔG° + RT ln Q, denge sabiti ve çözünürlük dengesi." },
    { href: "entropi-ve-istatistiksel-fizik.html", title: "Entropi ve İstatistiksel Fizik: Mikro Durumlar, Boltzmann ve Ising", why: "Karışma entropisinin kaynağı olan S = k ln W'yi mikro durumları sayarak gör." },
    { href: "ideal-gaz.html", title: "İdeal Gaz: Moleküllerden Basınca (Kinetik Teori)", why: "van 't Hoff'un benzetmesinin öbür ucu: PV = nRT ve basıncın moleküler kökeni." },
    { href: "termokimya-ve-hess-yasasi.html", title: "Termokimya ve Hess Yasası: Kalorimetre, Döngüler ve Bağlar", why: "K sabitlerinin içindeki erime ve buharlaşma entalpileri gibi ısıların nasıl ölçüldüğü: kalorimetre ve Hess döngüleri." },
  ],
  sources: [
    { title: "OpenStax · Chemistry 2e, 11.4 Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "Raoult yasası, K<sub>b</sub> ve K<sub>f</sub> tablosu, 0,050 m'de ölçülen van 't Hoff faktörleri, Π = MRT ve hemoglobin örneği (İngilizce, açık ders kitabı)." },
    { title: "Wikipedia · François-Marie Raoult", url: "https://en.wikipedia.org/wiki/Fran%C3%A7ois-Marie_Raoult", note: "1878 ve 1882 donma noktası çalışmaları, 1887 buhar basıncı yasası, Guldberg ve van 't Hoff'un öngörüleri, Beckmann'ın yöntemi (İngilizce)." },
    { title: "Wikipedia · Jacobus Henricus van 't Hoff", url: "https://en.wikipedia.org/wiki/Jacobus_Henricus_van_%27t_Hoff", note: "Seyreltik çözelti–gaz benzetmesi (1886) ve 1901 Nobel Kimya Ödülü (İngilizce)." },
    { title: "Wikipedia · Reverse osmosis", url: "https://en.wikipedia.org/wiki/Reverse_osmosis", note: "Nollet'nin 1748 gözlemi, Loeb ve Sourirajan'ın zarı, deniz suyunun yaklaşık 27 bar'lık osmotik basıncı ve işletme basınçları (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
