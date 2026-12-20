window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilgisayar-sistemleri-ve-mimarisi"] = {
  "slug": "bilgisayar-sistemleri-ve-mimarisi",
  "title": "Bilgisayar Mimarisi: Bir Saat Çevriminin İçi",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Üç komutun aynı anda nerede olduğunu bul. Bir komutu öne alıp bekleme süresini değiştir, aynı verilerin ikinci okumada neden daha hızlı gelebileceğini dene.",
  "hook": "Bir komut beş çevrim sürüyorsa üç komut nasıl yedi çevrimde bitebilir? Bir fotoğrafın üç ayrı noktasını aydınlatan üç bağımsız toplama komutu düşün. İşlemci ilk noktayı henüz değiştirmeden ikinci komutu alabiliyor. Bir çevrim boyunca hangi işleri birlikte yaptığını çizelgede bul.",
  "predict": "İlk ve son komut kaçıncı çevrimde sonuç yazar? Aradaki çevrimlerde hangi komutların sonuçlarını görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "Bir baskı makinesinde her kart sırasıyla boyanıyor, kurutuluyor ve kesiliyor. Her işlem bir dakika ve her istasyona bir kart sığıyor. Altı kart peş peşe girerse sonuncu ne zaman çıkar? Üçüncü kartı bir dakika geç verirsen ne değişir?",
    "answer": "İlk kart üç dakikada çıkar. Sonraki beş kart birer dakika arayla biter, toplam sekiz dakika geçer. Üçüncü karttan önce akış bir dakika durursa sonraki kartlar da bir dakika geriye kayar. Son kart dokuzuncu dakikanın sonunda çıkar."
  },
  "bigIdea": "Komutun girişinden çıkışına geçen süreye <strong>gecikme</strong> denir. <strong>Boru hattı</strong> aynı çevrimde farklı komutların farklı aşamalarını çalıştırır. Böylece bir komutun beş aşaması da yerinde dururken peş peşe sonuç alabilirsin.",
  "story": [
    "1945 yazında Philadelphia'da ENIAC bitmek üzereydi: 17 468 vakum tüpü, yaklaşık 30 ton ağırlık, 150 kilovat güç, saniyede 5000 toplama. Ama bir kusuru vardı: program makinenin belleğinde değil, kabloların ve anahtarların dizilişindeydi. Yeni bir problem için ekipler günlerce fiş takıp sökerdi. 30 Haziran 1945 tarihli, 101 sayfalık bir daktilo metni çözümü kâğıda döktü: <em>First Draft of a Report on the EDVAC</em>. Kapakta yalnızca John von Neumann'ın adı vardı; oysa tasarım, J. Presper Eckert ve John Mauchly ile aylarca süren tartışmalarda olgunlaşmıştı. Herman Goldstine bitmemiş taslağı çoğaltıp dağıtınca fikir kamuya mal oldu; bu erken dağıtım, fikri kamuya açıklanmış saydırarak Eckert ile Mauchly'nin EDVAC için patent yolunu kapadı ve 'von Neumann mimarisi' adı o günden kaldı. Temel fikir şuydu: komut da bir sayıdır, veriyle yan yana aynı bellekte durur; işlemci onu getirir, çözer, çalıştırır ve bir sonrakine geçer. Bu düşünceyi ilk kez 21 Haziran 1948'de Manchester'daki 'Baby' adlı deneme makinesi gerçekten çalıştırdı: 32 kelimelik, toplam 1024 bitlik belleğiyle 2<sup>18</sup>'in en büyük öz bölenini 52 dakikada buldu.",
    "Makinenin içindeki mantık daha da eskidir. George Boole 1854'te doğru ile yanlışı 1 ve 0'la hesaplanan bir cebire çevirdi; amacı düşünmenin yasalarını yazmaktı, aklında devre yoktu. 1937'de MIT'de 21 yaşındaki Claude Shannon yüksek lisans tezinde bu cebirin röle devrelerini tam olarak tarif ettiğini gösterdi: VE, VEYA, DEĞİL birer anahtar düzeneğiydi. Aralık 1947'de Bell Laboratuvarları'nda transistor çalıştı, 1958'de Jack Kilby ilk tümdevreyi yaptı. 1965'te Gordon Moore, en ucuza üretilen çiplerdeki bileşen sayısının her yıl kabaca ikiye katlandığını yazdı ve bunun on yıl daha süreceğini öngördü; 1975'te süreyi iki yıla çıkardı. Bir doğa yasası değil, bir sanayi gözlemi olan bu 'Moore yasası' yaklaşık yarım yüzyıl tuttu (sık anılan '18 ay' Moore'un kendi rakamı değildir). Kasım 1971'de duyurulan Intel 4004'te 2300 transistor vardı ve saat hızı 740 kHz'di; 2020'deki Apple M1'de 16 milyar transistor var. Elli yılda yaklaşık yedi milyon kat.",
    "Transistor sayısı artınca soru 'bunları nasıl düzenleyelim' oldu. Fabrika hattı fikri, yani bir komut çalışırken bir sonrakini çözüp ondan sonrakini getirmek, 1961'deki IBM Stretch gibi erken makinelerde denendi. 1970'lerin ortasında IBM'de John Cocke'un 801 projesi, 1980'lerin başında da Berkeley'de David Patterson ile Stanford'da John Hennessy aynı sonuca vardı: az sayıda, basit ve sabit uzunluklu komut, hatta çok daha iyi akar. Bu felsefeye <strong>RISC</strong> adını Patterson'ın ekibi verdi. Sayfadaki beş aşamalı boru hattı, Hennessy'nin MIPS tasarımının ders kitaplarına geçmiş hâlidir; ikisi 2017 Turing Ödülü'nü birlikte aldı. 1985'te Cambridge'deki küçük Acorn şirketinde Sophie Wilson ile Steve Furber'ın tasarladığı, yaklaşık 25 000 transistorlu ARM1 de aynı felsefenin çocuğudur; bugün telefonların neredeyse tamamında onun torunları çalışır.",
    "Sonra bir duvar çıktı. İşlemciler her yıl hızlanırken belleğin gecikmesi çok daha yavaş iyileşiyordu; 1995'te Wulf ve McKee buna 'bellek duvarı' adını verdi. Cevap önbellek oldu: sık kullanılan veriyi işlemcinin yanındaki küçük ama hızlı belleklerde tutmak. Sayfanın üçüncü sekmesi bunun tek katmanlı bir modelidir. İkinci duvar ısıydı: 2004'te Pentium 4 3,8 GHz'e ulaştı; aradan geçen yirmi yılda saat hızları ancak 5–6 GHz dolayına çıkabildi, çünkü daha hızlı tik taklayan çip soğutulamıyor. Çözüm, tek hızlı çekirdek yerine çok sayıda çekirdek oldu; onun da bir sınırı var ve dördüncü sekmedeki Amdahl yasası bu sınırı verir. Bugün mimari demek, yavaş belleği gizlemek ve işi paylaştırmak demektir."
  ],
  "core": [
    {
      "heading": "Önce veriyi oku",
      "body": "Aydınlık değerini sekiz bitle saklayan bir fotoğrafta 11111111 en parlak tonu, 255’i gösterebilir. Aynı bitler işaretli bir sıcaklık farkı olarak −1 anlamına gelebilir. Sonucu yorumlamadan önce programın hangi gösterimi kullandığına bak.",
      "formula": "−x ≡ 2<sup>n</sup> − x  (mod 2<sup>n</sup>),   V = c<sub>giren</sub> ⊕ c<sub>çıkan</sub>",
      "formulaNote": "n bitlik işaretli aralık −2<sup>n−1</sup> ile 2<sup>n−1</sup> − 1 arasıdır; 8 bitte −128 … 127. En soldaki bitin ağırlığı +2<sup>n−1</sup> değil, −2<sup>n−1</sup>'dir. ⊕ işareti XOR'dur.",
      "more": "İkiye tümleyen, elde ve taşma bayrakları",
      "further": [
        "Makinenin elinde n kutu ve her kutuda 0 ya da 1 var; 'eksi' diye bir simge yok. Çözüm bir kilometre sayacının geriye dönmesine benzer: 8 bitte 0'dan bir geri gidersen 11111111'e gelirsin; bu desen işaretsiz okununca 255, işaretli okununca −1'dir. Genel kural: −x, 2<sup>n</sup> − x ile aynı bitleri taşır; pratikte bitleri ters çevirip 1 eklersin. <strong>İkiye tümleyenin</strong> güzelliği, toplama devresinin işaretten habersiz çalışmasıdır: sayfadaki dalgalı elde toplayıcısı iki okuma için de aynı bitleri üretir. Sonucun sığmadığını iki ayrı bayrak haber verir. <strong>Elde C</strong>, en soldaki bitten çıkan eldedir; işaretsiz okumanın taştığını söyler. <strong>Taşma V</strong>, en soldaki bite giren elde ile oradan çıkan eldenin farklı olmasıdır; işaretli okumanın taştığını söyler. Sayfanın açılışındaki 100 + 50, 8 bitte 10010110 desenini bırakır: işaretsiz okuyana 150 (doğru, C = 0), işaretli okuyana −106 (yanlış, V = 1). Yanlış sonuç gelişigüzel değildir; doğrusundan tam 2<sup>8</sup> = 256 uzaktadır, çünkü devre mod 2<sup>n</sup> toplar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Küsuratı nereye yazarsın?",
      "body": "Bir pikselin parlaklığını yarıya indirmekle onda birine indirmek arasında bir fark var. İkili kesirlerde 0,5 tek basamakla yazılır. 0,1 ise sonsuza uzar. Sınırlı sayıda bit kullanırken ikinci değeri yakındaki gösterilebilir sayıya yuvarlarsın.",
      "formula": "x = (−1)<sup>işaret</sup> × 1,kesir × 2<sup>e</sup>,   aralık = 2<sup>e−52</sup>",
      "formulaNote": "Çift duyarlıkta e = ham üs − 1023; tek duyarlıkta (1 + 8 + 23 bit) e = ham üs − 127 ve aralık 2<sup>e−23</sup>. 1 ile 2 arasında aralık 2<sup>−52</sup> ≈ 2,22 × 10<sup>−16</sup>'dır: yaklaşık 16 ondalık basamak.",
      "more": "Kayan noktanın duyarlığı ve yuvarlama",
      "further": [
        "Kayan nokta, bilimsel gösterimin ikili hâlidir: bir işaret biti, bir üs ve 1 ile 2 arasında bir anlamlı kısım. Çift duyarlıkta 64 bit 1 + 11 + 52 diye bölünür ve saklanan üsten 1023 çıkarılır. 52 kesir biti, 2<sup>e</sup> ile 2<sup>e+1</sup> arasını 2<sup>52</sup> eşit parçaya böler; bu yüzden komşu iki sayının <strong>aralığı</strong> 2<sup>e−52</sup>'dir ve her üs basamağında ikiye katlanır. Sayfa bunu ölçer: bitlere 1 ekleyip farkı alır ve kuramın değeriyle yan yana yazar. Onluk 0,1'in ikilik açılımı 0,000110011… diye sonsuza dek devreder, tıpkı onlukta 1/3 gibi. Makine onu 53 anlamlı bitte keser ve en yakın komşuyu saklar: 0,1000000000000000055511…; hata, o bölgedeki 2<sup>−56</sup>'lık aralığın onda dördüdür. Her işlemin sonucu da en yakın komşuya yuvarlanır; sonuç iki komşunun tam ortasına düşerse kesrinin son biti 0 olan seçilir («eşitlikte çifte»). Hata hiçbir adımda yarım aralığı geçmez, ama sıfır da değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Komutun yolunu çiz",
      "body": "Önce komutu getir, sonra çöz, işlemi yap, bellek aşamasından geç ve sonucu yaz. Bu modelde her aşama bir saat çevrimi sürer. Sonraki komut öncekinin ürettiği sayıyı bekliyorsa iki işlem arasına bağımsız bir iş koyabilirsin.",
      "formula": "çevrim = n + 4 + bekleme,   CPI = çevrim / n  →  1 + bekleme / n",
      "formulaNote": "Bekleme, veri beklemesi ile boşaltma kaybının toplamıdır; CPI komut başına çevrimdir. Kısa programda hattı doldurmanın 4 çevrimi ağır basar (6 komutta CPI 1,667); uzun programda bu pay 4/n diye erir.",
      "more": "Boru hattı, bağımlılıklar ve ileri besleme",
      "further": [
        "Her komut beş aşamadan geçer: getir (IF), çöz ve yazmaç oku (ID), hesapla (EX), belleğe git (MEM), sonucu yaz (WB). Çamaşırhanede ikinci partiyi yıkarken birincisini kurutabilirsin; <strong>boru hattı</strong> aynı numaradır: beş aşama ayrı donanım olduğu için her çevrimde beş komut beş ayrı aşamada durabilir. Tek komut yine beş çevrim sürer; değişen, birim zamanda biten komut sayısıdır. İlk komut 5. çevrimde biter, sonrakiler birer çevrim arayla gelir: n komut n + 4 çevrim. Hat her zaman dolu kalamaz. Bir komut, önündekinin henüz yazmadığı yazmacı isterse (<strong>veri tehlikesi</strong>) ID'de bekler; <strong>ileri besleme</strong>, sonucu yazmaca yazılmadan EX girişine kısa yoldan verip bu bekleyişi siler. Tek istisna yükle–kullan çiftidir: yüklenen değer ancak MEM sonunda hazırdır, bir çevrim kalır. Dallanmanın yönü EX'te belli olur; tahmin yanlışsa arkadan getirilen iki komut boşaltılır. Sayfa bunların hepsini tek satırda toplar ve her koşuda çizelgeden saydığı çevrimle karşılaştırır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Komşu pikselleri birlikte getir",
      "body": "İşlemci bir piksel istediğinde komşuları da aynı blokla küçük ve hızlı bir belleğe gelebilir. Bu <strong>önbellekte</strong> hazır bulunan veriyi okumak bir isabettir. Bir sonraki pikseli kullanana kadar blok çıkarılmışsa yeniden getirmek gerekir.",
      "formula": "t<sub>ort</sub> = t<sub>isabet</sub> + (ıska oranı) × (ıska cezası)",
      "formulaNote": "Sayfanın öğretim değerleriyle (isabet 1, ceza 100 çevrim) yüzde 25 ıska 1 + 0,25 × 100 = 26 çevrim eder; ıska oranındaki her yüzde puanı ortalamaya 1 çevrim ekler.",
      "more": "Yerellik, ıska ve ortalama erişim süresi",
      "further": [
        "İşlemci bir çevrimde hesap yapar, ama ana bellekten bir sözcük getirmek onlarca, yüzlerce çevrim sürer. Bu bekleyişi gizleyen şey programların <strong>yerelliğidir</strong>: az önce dokundukları veriye ve onun komşularına yeniden dokunurlar. Önbellek veriyi tek tek sözcük olarak değil, <strong>blok</strong> olarak getirir; 16 baytlık bir blok 4 baytlık dört elemanı birlikte taşır. Diziyi sırayla gezen bir döngü bu yüzden dört erişimde bir ıskalar: oran 4/B. Bloğun nereye konacağını adres belirler: blok numarası = ⌊adres / B⌋, küme = blok numarası mod küme sayısı. Aynı kümeye düşen bloklar yol sayısı kadar yer için yarışır. Iskalar üç türdür: <strong>soğuk</strong> (blok ilk kez isteniyor, kaçınılmaz), <strong>kapasite</strong> (önbellek bu kadar bloğu tutamıyor) ve <strong>çakışma</strong> (yer var, ama bloklar aynı kümeye yığılıyor). Bedel bir beklenen değerdir: her erişim isabet süresini öder, ıskalayanlar üstüne cezayı ekler."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Tüm fotoğrafın süresini ölç",
      "body": "Toplam çevrim sayısını saniyedeki çevrim sayısına böl. Saat hızlanırken beklemeler arttıysa beklediğin kadar süre kazanamayabilirsin. Birden çok çekirdeğe geçince de işi başlatmak gibi tek başına yapılması gereken adımları ayrıca say.",
      "formula": "T = N × CPI / f<sub>saat</sub>,   S(p) = 1 / ((1 − f) + f / p)",
      "formulaNote": "İlk denklemde f<sub>saat</sub> saat frekansıdır (çevrim/s); çevrim süresi onun tersidir. İkincide f, işin paralelleştirilebilir payıdır; sayfa da aynı ayrımı yapar. S(p), tek çekirdek süresinin p çekirdek süresine oranıdır.",
      "more": "İşlemci süresi, iki tasarımın karşılaştırması ve Amdahl yasası",
      "further": [
        "Bir programın işlemci süresi üç çarpanın çarpımıdır: kaç komut yürütüldüğü (N), komut başına ortalama kaç çevrim gittiği (CPI) ve bir çevrimin ne kadar sürdüğü. Derleyici ile komut kümesi N'yi, mimari CPI'yi, devre teknolojisi saati belirler; birini iyileştiren karar çoğu kez ötekini bozar. CPI bir ağırlıklı ortalamadır: her komut sınıfının payını o sınıfın çevrim sayısıyla çarpıp toplarsın. Aynı mantığı bir işin parçalarına uygularsan <strong>Amdahl yasası</strong> çıkar. İşin f kesri p çekirdeğe bölünebiliyor, 1 − f kesri sırayla yapılmak zorundaysa yeni süre eskisinin (1 − f) + f/p katıdır. Türetme bu kadardır; sonucu ise serttir: p sonsuza giderken hızlanma 1/(1 − f)'te durur. Yüzde 90'ı paralel bir işte sınır 10 kattır; kalan yüzde 10 hiçbir çekirdekle kısalmaz. Yasanın iki varsayımı vardır: iş yükü sabittir ve işi paylaştırmak bedelsizdir. Sayfadaki «Eşgüdüm maliyeti» kaydırıcısı ikincisini bozmana izin verir.",
        "<strong>Saati yüzde 50 hızlı işlemci ne kadar hızlıdır?</strong> 10 milyar komutluk bir programda komutların yüzde 50'si aritmetik, yüzde 25'i yükleme, yüzde 10'u saklama, yüzde 15'i dallanmadır. A tasarımında bu sınıflar sırasıyla 4, 5, 4 ve 3 çevrim tutar; saat 2 GHz'dir. B tasarımı saati 3 GHz'e çıkarır, ama yükleme ve dallanma komutları 2'şer çevrim uzar. (a) İki tasarımın CPI'sini ve süresini bul. (b) B kaç kat hızlıdır? (c) Ek çevrim 4 olsaydı B'nin saati en az kaç GHz olmalıydı? (Çevrim sayıları sayfanın öğretim değerleridir.)",
        "A'nın CPI'si ağırlıklı ortalamadır: 0,50 × 4 + 0,25 × 5 + 0,10 × 4 + 0,15 × 3 = 2,00 + 1,25 + 0,40 + 0,45 = 4,1 çevrim/komut.",
        "A'nın süresi: T = N × CPI / f<sub>saat</sub> = (10 × 10<sup>9</sup> komut × 4,1 çevrim/komut) / (2 × 10<sup>9</sup> çevrim/s) = 20,5 s. Birimleri izle: komut × (çevrim/komut) ÷ (çevrim/s) = saniye.",
        "B'de ek çevrimi yalnız yükleme ve dallanma öder; paylarının toplamı 0,25 + 0,15 = 0,40'tır. CPI = 4,1 + 0,40 × 2 = 4,9 çevrim/komut. Süre: (10 × 10<sup>9</sup> × 4,9) / (3 × 10<sup>9</sup>) = 16,33 s.",
        "Oran: 20,5 s / 16,33 s = 1,255. Kısa yoldan: (3/2) × (4,1/4,9) = 1,5 × 0,837 = 1,255. Saat yüzde 50 hızlandı, CPI yüzde 19,5 büyüdü; net kazanç yüzde 25,5.",
        "(c) Ek çevrim 4 ise CPI = 4,1 + 0,40 × 4 = 5,7. Başa baş koşulu 5,7 / f<sub>B</sub> = 4,1 / 2 GHz, yani f<sub>B</sub> = 2 × 5,7 / 4,1 = 2,78 GHz. Sayfada sına: «B'de yükleme ve dallanmaya ek çevrim» 4 iken 3 GHz'de B yüzde 7,9 daha hızlıdır; 2,5 GHz'de kuramsal süresi 22,8 s'ye çıkar ve durum satırı «yüzde 11,2 daha uzun sürüyor, yani daha yavaş» der.",
        "A tasarımı komut başına 4,1 çevrimle 20,5 saniye, B ise 4,9 çevrimle 16,33 saniye sürer. B’nin saati %50 daha hızlı olsa da aynı program ancak 1,255 kat hızlanır. Yükleme ve dallanma toplam komutların %40’ıdır. Bu iki sınıfa dörder çevrim eklenirse B’nin A ile başa baş gelmesi için yaklaşık 2,78 GHz gerekir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Çizelgedeki bekleme ile bellekteki beklemeyi ayır. <a href='#ikinci-tarama-atolyesi'>Bir simgeyi ikinci kez okurken önbellekte ne kalır?</a> sorusuna tahminini kaydet. Sonra dört sekmede sonuçları karşılaştırırken her defasında tek ayarı değiştir.",
    "experiments": [
      {
        "title": "0,1 + 0,2 neden 0,3 değil?",
        "predict": "Yarım ile çeyreği topladığında ve 0,1 ile 0,2’yi topladığında hangi sonuç saklanan hedefle bit bit örtüşür?",
        "do": "Sayıların gösteriminde çift duyarlığı seç. Toplama deneyinde önce 0,1 + 0,2 = 0,3, ardından 0,5 + 0,25 = 0,75 düğmesine bas. Aralık cinsinden farkı oku.",
        "observe": "İlk toplamda sonuç saklanan 0,3 değerinin bir aralık üstünde. İkinci toplamda aradaki fark sıfır.",
        "explain": "Yarım ve çeyrek ikilikte tam yazılır. Onda birlik kesirler ise önce saklanırken yuvarlanır. Saklanan iki değeri topladığında sonuç yeniden yuvarlanabilir.",
        "id": "deney-0-1-0-2-neden-0-3-degil"
      },
      {
        "title": "Bekleme kaç çevrim tutar, tahminci döngüyü öğrenir mi?",
        "predict": "Altı komut birbirinin sonucunu bekliyorsa ileri beslemeyi açınca kaç çevrim kazanırsın? İç içe döngüde son dalın yönünü hatırlamak yeter mi?",
        "do": "Boru hattında önce bağımsız altı komutu, sonra bağımlılık zincirini seç. İleri beslemeyi kapatıp aç. Açıkken iç içe döngü programında 1 ve 2 bitlik tahmincileri karşılaştır.",
        "observe": "Bağımsız program 10 çevrim sürer. Zincirde ileri beslemeyi açınca süre 20’den 10’a iner. İç içe döngüde 1 bitlik tahminciyle 85, 2 bitlikle 79 çevrim sayarsın.",
        "explain": "Zincirde beş kez ikişer çevrim beklenir. Ara sonucu iletmek bu beklemeleri kaldırır. Döngüde 2 bitlik tahminci üç ek doğru tahmin yapar. Her yanlışın bedeli iki çevrim olduğu için altı çevrim daha kazanır.",
        "id": "deney-bekleme-kac-cevrim-tutar-tahminci-donguyu-ogrenir-mi"
      },
      {
        "title": "Satır satır mı, sütun sütun mu?",
        "predict": "Aynı 1024 pikseli sütunlar boyunca okurken ıska sayısı neden değişebilir? Önbellek boyutunu artırmadan bunu azaltabilir misin?",
        "do": "Önbellekte 1 KiB, 16 baytlık blok ve tek yol seç. Satır ve sütun farkını aç. Sütun taramasında ilişkilendirmeyi önce dört yollu, sonra tam ilişkili yap.",
        "observe": "Satır sırasında 256, sütun sırasında 1024 ıska sayılır. Dört yol bu örnekte yetmez. Tam ilişkili düzende sütun sırası da 256 ıskaya iner.",
        "explain": "Bir blok dört komşu piksel taşır. Sütun boyunca sıçrayınca farklı bloklar aynı az sayıdaki yer için yarışır. Tam ilişkilendirmede bloklar boş satırlardan herhangi birine yerleşebilir ve komşu sütunun verileri korunur.",
        "id": "deney-satir-satir-mi-sutun-sutun-mu"
      },
      {
        "title": "Çekirdek eklemek ne zaman zarar eder?",
        "predict": "İşin onda biri tek çekirdekte sırayla yapılacak. Çekirdek sayısını ikiye katladığında toplam süre de yarıya iner mi?",
        "do": "Başarım sekmesinde paralelleştirilebilir payı 0,9 seç. Eşgüdüm maliyeti 0 iken 8 ve 16 çekirdeği karşılaştır. Maliyeti 2 adıma getirip 16 ve 32 çekirdeği dene.",
        "observe": "İlk durumda 8 çekirdek 213, 16 çekirdek 157 adım sürer. Eşgüdüm eklediğinde 16 çekirdekte 187, 32 çekirdekte 191 adım gerekir.",
        "explain": "Tek çekirdekte kalan 100 adım hep aynı. Diğer 900 işi çekirdeklere dağıtınca yarım kalan son adımı tam sayarsın. Yeni çekirdeklerle iletişim bedeli, bölüşülen işten gelen kazancı aşabilir.",
        "id": "deney-cekirdek-eklemek-ne-zaman-zarar-eder"
      }
    ]
  },
  "wow": [
    {
      "title": "128 baytlık bellekle 52 dakika",
      "body": "21 Haziran 1948'de Manchester'daki 'Baby', programı kendi belleğinde saklayan ilk elektronik bilgisayar olarak çalıştı. Belleği 32 kelime × 32 bit, yani 1024 bit: 128 bayt, 128 harflik kısa bir mesaj kadar. 17 komutluk ilk program 262 144'ün en büyük öz bölenini aradı ve yaklaşık 3,5 milyon işlem, 52 dakika sonra 131 072'yi buldu. 8 GB belleği olan bir telefon ondan 67 milyon kat fazlasını taşır."
    },
    {
      "title": "Işığın bir çevrimde gidebildiği yol: 6 santimetre",
      "body": "Işık bir nanosaniyede yaklaşık 30 santimetre gider. 5 GHz'lik bir çevrim 0,2 nanosaniyedir: 6 santimetre. Çipin kenarı bir iki santimetredir, ama içindeki tellerde sinyal ışıktan çok daha yavaş ilerler ve bir çevrimde art arda dizili pek çok kapıdan geçmek zorundadır. Aynı ölçekle bak: ana bellekten bir yanıt mertebe olarak 100 nanosaniye sürer, yani 500 çevrimlik bir bekleyiştir. Önbelleğin neden şart olduğunu bu tek sayı anlatır."
    },
    {
      "title": "19 Ocak 2038, saat 03:14:07",
      "body": "Pek çok sistem zamanı 1 Ocak 1970'ten beri geçen saniye olarak 32 bitlik işaretli bir sayıda tutar. O sayı 2 147 483 647'ye, yani 0x7FFFFFFF'e 19 Ocak 2038'de 03:14:07 UTC'de ulaşır. Bir saniye sonra en soldaki bit 1 olur ve sayı −2 147 483 648'e, yani 13 Aralık 1901'e düşer. Sayfada «Genişlik»i 32 bit yapıp «En büyük + 1» düğmesine bas: saklanan toplam −2 147 483 648, matematiksel toplamdan farkı −4 294 967 296 = −2³²; elde C = 0, taşma V = 1. O tek bayrak, bu sorunun ta kendisidir."
    }
  ],
  "worked": {
    "title": "Aynı pikseli iki kez değiştir",
    "prompt": "İlk komut bir parlaklık değerine 2 ekliyor. İkincisi ilk sonucu kullanacak. Sonraki iki komut başka piksellerde bağımsız çalışıyor. İşlemci ilk sonucu 5. çevrimde yazıyor. İkinci komut bu değeri en erken o çevrimde okuyabiliyorsa dört komutu kaç çevrimde bitirirsin?",
    "steps": [
      "Beklemesiz durumda ilk yazım 5. çevrimde olur. Kalan üç komut birer çevrim arayla yazarsa sonuncusu 8. çevrimde biter.",
      "İkinci komut 2. çevrimde gelir. Çözme aşamasında veriyi 3. çevrimde okumak ister. İlk sonuç ancak 5. çevrimde yazılıp aynı çevrimde okunabilir.",
      "3. ve 4. çevrimlerdeki beklemeyi ekle. Bu sırada yeni komut da almayan hattın bitişi 8 + 2 = 10. çevrime kayar.",
      "Bağımsız iki komutu araya yerleştir. İlk sonucu isteyen komut şimdi dördüncü sırada. 4. çevrimde gelir ve 5. çevrimde çözüldüğünde değer hazırdır."
    ],
    "result": "İlk sıra 10, yeni sıra 8 çevrim sürer. İki çevrim kazanırsın. Taşıdığın komutlar aynı veriye dokunsaydı önce sırayı değiştirmenin sonucu koruyup korumadığını sınaman gerekirdi."
  },
  "misconceptions": [
    {
      "myth": "Boru hattı her komutu daha hızlı bitirir.",
      "truth": "Tek bir komut yine beş çevrim sürer; çizelgede beklemeyen herhangi bir satırın hücrelerini say, IF'ten WB'ye tam beş tanedir. Hızlanan, birim zamanda biten komut sayısıdır: «Bağımsız altı komut»ta ilk komut 5. çevrimde biter, sonrakiler birer çevrim arayla gelir ve hızlanma 3 kat olur. Program uzadıkça bu sayı 5'e yaklaşır, ama onu geçemez."
    },
    {
      "myth": "Daha yüksek GHz her zaman daha hızlı bilgisayar demektir.",
      "truth": "Süre, komut sayısı × komut başına çevrim × çevrim süresidir; saat yalnızca üçüncü çarpandır. «04 · Başarım» sekmesinde ek çevrimi 4, B'nin saatini 2,5 GHz yap: B'nin saati A'nınkinin 1,25 katıdır, ama CPI 4,1 yerine 5,7'dir ve aynı program B'de yüzde 11,2 daha uzun sürer. Saati hızlandırmak için aşamaları bölen bir tasarım, her komuta ek çevrim ödetiyorsa kazancını geri verir."
    },
    {
      "myth": "Bilgisayar negatif sayıyı başına bir işaret biti koyarak saklar.",
      "truth": "En soldaki bit işareti söyler, ama gösterim 'işaret + büyüklük' değildir: 8 bitte −1, 10000001 değil, sekiz tane 1'dir. İşaret-büyüklük gösteriminde iki ayrı sıfır olurdu ve çıkarma için ayrı devre gerekirdi. İkiye tümleyende tek bir toplama devresi hem toplar hem çıkarır. «−1 + 1» düğmesine bas: 11111111 + 00000001 sekiz sıfır bırakır, dokuzuncu bite taşan elde düşer."
    },
    {
      "myth": "0,1 + 0,2'nin 0,3 çıkmaması bir hesap hatasıdır; bilgisayar yanlış topluyor.",
      "truth": "Toplama kusursuz yapılır: sonuç, saklanan iki sayının tam toplamına en yakın gösterilebilir sayıdır. Yanlış olan beklentidir. 0,1, 0,2 ve 0,3 ikilide sonlu basamakla yazılamaz; üçü de daha toplama başlamadan yuvarlanmıştır. 0,5 + 0,25 gibi ikinin kuvvetleriyle yazılan sayılarda sonuç bit bit doğrudur. Bu yüzden kayan noktalı iki sayı eşitlikle değil, 'fark yeterince küçük mü' diye karşılaştırılır."
    }
  ],
  "glossary": [
    {
      "term": "Komut seti mimarisi (ISA)",
      "definition": "İşlemcinin anladığı komutların, yazmaçların ve bit biçimlerinin sözleşmesi; x86-64, ARM ve RISC-V birer örnektir."
    },
    {
      "term": "Saat çevrimi",
      "definition": "İşlemcinin bütün aşamalarını eşzamanlayan tik; 5 GHz'de bir çevrim 0,2 nanosaniyedir."
    },
    {
      "term": "CPI",
      "definition": "Komut başına ortalama saat çevrimi sayısı; ideal boru hattında 1'e yaklaşır, beklemeler ve ıskalar onu büyütür."
    },
    {
      "term": "Tehlike (hazard)",
      "definition": "Boru hattında bir komutun, önceki komutun henüz hazır olmayan sonucuna ya da henüz belli olmayan dallanma yönüne bağlı olması."
    },
    {
      "term": "İleri besleme (forwarding)",
      "definition": "Bir sonucun yazmaç dosyasına yazılması beklenmeden, ara yazmaçlardan doğrudan EX girişine verilmesi."
    },
    {
      "term": "İkiye tümleyen",
      "definition": "n bitte −x'i 2ⁿ − x deseniyle gösteren yöntem; en soldaki bitin ağırlığı −2ⁿ⁻¹'dir."
    },
    {
      "term": "Aralık (ulp)",
      "definition": "Bir kayan noktalı sayı ile bir sonraki gösterilebilir sayı arasındaki fark; çift duyarlıkta 2 üzeri (e − 52)'dir."
    },
    {
      "term": "Iska (cache miss)",
      "definition": "Aranan bloğun önbellekte bulunamaması; istek daha yavaş belleğe iner ve erişim süresine ıska cezası eklenir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede bilgisayar bir kara kutudur; lisansta kutuyu kapılardan başlayarak yeniden kurarsın. <strong>Sayısal Tasarım</strong> (mantık devreleri) dersinde toplayıcıdan yazmaca, sonlu durum makinesine çıkarsın; <strong>Bilgisayar Organizasyonu ve Mimarisi</strong> dersi ise çoğu yerde Patterson ile Hennessy'nin kitabı etrafında döner: önce bir ISA (bugün genellikle açık <strong>RISC-V</strong>) öğrenir, sonra sayfadaki beş aşamalı boru hattını gerçekten tasarlarsın. Bir çevrim çizelgesinde hangi komutun kimi beklediğini, ileri beslemenin hangi ara yazmaçtan geldiğini ve yanlış tahminin kaç komutu iptal ettiğini elle izlersin. Modern çekirdekler bunun çok ötesine geçer: komutları sırasız yürütür, aynı anda yüzlerce komutu uçuşta tutar ve bunu yaparken programcıya her şey sırayla olmuş gibi görünmelidir.",
      "Bellek tarafında sayfadaki tek katmanlı önbelleğin yerini çok katmanlı bir sıradüzen, sanal bellek, sayfa tabloları ve TLB alır; çok çekirdekte önbellek tutarlılığı ve Amdahl'ın sabit iş yükü varsayımını gevşeten ölçekleme çözümlemeleri gelir. Sayı tarafında <strong>Sayısal Analiz</strong> dersi burada tek bir toplamada gördüğün yuvarlama hatasının uzun bir hesap boyunca nasıl biriktiğini ve hangi algoritmaların onu büyüttüğünü inceler. Ocak 2018'de açıklanan Spectre ve Meltdown saldırıları, dallanma tahmini ile önbelleğin birleşiminden sır sızdırılabildiğini gösterdi: mimari artık bir güvenlik dersidir de. 'Nand2Tetris' gibi dersler bütün bu yolu tek dönemde yürütür: tek bir NAND kapısından çalışan bir Tetris'e."
    ],
    "topics": [
      "RISC-V ve ISA tasarımı",
      "İleri besleme ve dallanma tahmini",
      "Sırasız yürütme",
      "Önbellek düzeni, sanal bellek ve TLB",
      "Amdahl yasası ve paralel ölçekleme",
      "IEEE 754 ve yuvarlama hatası çözümlemesi",
      "Spectre ve Meltdown",
      "GPU ve SIMD"
    ]
  },
  "quiz": [
    {
      "question": "Beş aşamalı hatta ilk komut 5. çevrimde bitiyor. Arada hiç bekleme yoksa altıncı komut ne zaman biter?",
      "options": [
        "6. çevrim",
        "11. çevrim",
        "10. çevrim",
        "30. çevrim"
      ],
      "answer": 2,
      "explanation": "İlk yazımdan sonra beş komut daha var. Her çevrimde biri yazarsa sonuncusu 5 + 5 = 10. çevrimde biter."
    },
    {
      "question": "Üretilen sayı 5. çevrimde yazılıp aynı çevrimde okunabiliyor. İleri besleme kapalı. 4. çevrimde okumak isteyen komut kaç çevrim bekler?",
      "options": [
        "Hiç beklemez",
        "Bir çevrim",
        "İki çevrim",
        "Beş çevrim"
      ],
      "answer": 1,
      "explanation": "4. çevrimde sonuç yazmaçta yok. 5. çevrimde okuma yapılır. Gecikme bir çevrimdir."
    },
    {
      "question": "Başlangıçta boş önbelleğe blok başından başlayarak yan yana sekiz piksel okuyorsun. Her blok dört piksel alıyor. Arada başka erişim yok. Kaç ıska olur?",
      "options": [
        "Dört ıska",
        "İki ıska",
        "Sekiz ıska",
        "Bir ıska"
      ],
      "answer": 1,
      "explanation": "Birinci ve beşinci pikseller yeni bir bloğun başında. Her birinden sonra gelen üç komşu zaten önbellekte bulunuyor."
    }
  ],
  "next": [
    {
      "href": "makine-dili-assembly-c.html",
      "title": "Makine Dili → Assembly → C",
      "why": "Boru hattından geçen komutların bayt bayt nasıl kodlandığını gör: küçük bir öğretim işlemcisine assembly yaz, tek tek yürüt; bayraklar sekmesinde C ile V ayrımını 8 bitlik bir ALU'da yeniden sına."
    },
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları Laboratuvarı",
      "why": "Buradaki dalgalı elde toplayıcısının içine in: yarım toplayıcının tablosunu çıkar, dört bitlik toplayıcıda taşımanın basamaktan basamağa yürüyüşünü izle."
    },
    {
      "href": "isaretciler-ve-bellek-yonetimi.html",
      "title": "İşaretçiler ve Bellek Yönetimi",
      "why": "Adres dediğimiz sayının program tarafındaki yüzü: işaretçiler, çağrı yığını, bellek sızıntısı ve buradaki bayt sırası tablosunun C'deki karşılığı."
    },
    {
      "href": "isletim-sistemleri-ve-linux.html",
      "title": "İşletim Sistemleri ve Linux",
      "why": "Aynı işlemciyi yüzlerce programın nasıl paylaştığını gör: süreç yaşam döngüsü, Round-Robin zamanlayıcı ve çekirdek ile kullanıcı alanı ayrımı."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Von Neumann architecture",
      "url": "https://en.wikipedia.org/wiki/Von_Neumann_architecture",
      "note": "Saklı program fikri, EDVAC taslağının yazarlık tartışması ve darboğaz (İngilizce)."
    },
    {
      "title": "Wikipedia · Classic RISC pipeline",
      "url": "https://en.wikipedia.org/wiki/Classic_RISC_pipeline",
      "note": "Beş aşamanın (IF, ID, EX, MEM, WB) ayrıntısı; veri tehlikeleri, ileri besleme ve yükle–kullan beklemesi. Dikkat: madde dallanmayı ID'de çözen tasarımı anlatır, sayfa EX'te çözer (İngilizce)."
    },
    {
      "title": "Wikipedia · IEEE 754",
      "url": "https://en.wikipedia.org/wiki/IEEE_754",
      "note": "İkili biçimler, duyarlıkları (24 ve 53 anlamlı bit), üs aralıkları ve varsayılan 'en yakına, eşitlikte çifte' yuvarlama kuralı (İngilizce)."
    },
    {
      "title": "MIT OCW · 6.004 Computation Structures",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
      "note": "Sayısal devrelerden boru hatlı bir işlemciye ve önbellek sıradüzenine uzanan açık lisans dersi; konu videoları ve çalışma kâğıtları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir komut beş çevrim sürüyorsa üç komut nasıl yedi çevrimde bitebilir?",
    "intro": "Bir fotoğrafın üç ayrı noktasını aydınlatan üç bağımsız toplama komutu düşün. İşlemci ilk noktayı henüz değiştirmeden ikinci komutu alabiliyor. Bir çevrim boyunca hangi işleri birlikte yaptığını çizelgede bul.",
    "lens": "Üçüncü sütunda dolu kutuları yukarıdan aşağıya oku. Sonra iki koşulda da K1 ile K3’ün “Yaz” kutularını bul. Hangisi yer değiştirdi?",
    "practice": "Komutların yerini değiştir, beklemeyi ölç",
    "takeaway": "Tek bir komutun ne kadar sürdüğünü satırdan, kaç işin birlikte yürüdüğünü sütundan okuyabilirsin. Son komutun ne zaman biteceğini bulmak için veri beklenen çevrimleri de say. Bir hızlanmayı değerlendirirken aynı işin toplam süresini karşılaştır."
  },
  "moments": {
    "Her çevrimde": {
      "at": 365,
      "question": "Üçüncü çevrimde işlem birimi K1 ile meşgul. K2 ve K3 hangi iki işi yapabiliyor?",
      "description": "Üçüncü sütunda K1 yürütülüyor, K2 çözülüyor ve K3 getiriliyor. Henüz hiçbir satırda yazma kutusuna ulaşılmadı."
    },
    "İlk iki komut arasında boş çevrim": {
      "at": 705,
      "question": "Altıncı sütunda sonuç yazan bir komut var mı? K2’nin yazmasına kaç aşama kaldı?",
      "description": "K1 beşinci çevrimde bitmiş. Altıncı çevrimde K2 bellek, K3 yürütme aşamasında. K2 sıradaki çevrimde yazacak."
    }
  }
};
