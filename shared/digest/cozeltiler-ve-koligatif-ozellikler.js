window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cozeltiler-ve-koligatif-ozellikler"] = {
  "slug": "cozeltiler-ve-koligatif-ozellikler",
  "title": "Çözeltiler: Tanecik Saymanın Gücü",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Dört şeker molekülüyle dört tuz grubunu suya bırak. İyonları say, su miktarını değiştir ve iki kabın hangi koşulda aynı sıcaklıkta donmaya başladığını bul.",
  "hook": "Yarım mol tuz, donma noktasını bir mol şeker kadar düşürebilir mi? İki kaba eşit kütlede su koydun. Şekeri ve tuzu mol cinsinden ölçüyorsun. Bir mol, belirli sayıda molekülü ya da formül birimini ifade eder. Suda çözündüklerinde hangilerini ayrı ayrı sayarsın?",
  "predict": "Dört tuz formül birimi suda tamamen ayrıştığında kaç iyon beklersin? Şekere göre kaç kat donma noktası düşüşü öngörüyorsun?",
  "transfer": {
    "prompt": "Bir kapta 2 kg suya 0,12 mol şeker, diğerinde 1 kg suya 0,025 mol MgCl₂ ekledin. İdeal tam ayrışmada hangi kapta daha az mol tanecik var? Hangi kap daha düşük sıcaklıkta donmaya başlar?",
    "answer": "Şeker 0,12 mol, tuz 3 × 0,025 = 0,075 mol tanecik verir. Tuzlu kapta daha az tanecik var. Ama kilogram başına miktarlar şekerde 0,12 ÷ 2 = 0,060, tuzda 0,075 mol/kg. Tuzlu kap yaklaşık −0,140 °C’de, şekerli kap −0,112 °C’de donmaya başlar. Daha düşük sıcaklık tuzlu kaptadır."
  },
  "bigIdea": "Bir şeker molekülü suda da tek molekül olarak kalır. Bir NaCl formül birimi ise bir Na⁺ ve bir Cl⁻ verir. <strong>Tanecik sayısı</strong> böylece iki katına çıkar. Seyreltik ideal bir çözeltinin donma noktasını hesaplarken bu taneciklerin kaç kilogram suya dağıldığını da bilmen gerekir.",
  "story": [
    "Etiketsiz bir şişedeki çözeltinin donma noktasını ölçtüğünü düşün. Suyun kütlesi de biliniyorsa kaç mol taneciğin etkisini gördüğünü tahmin edebilirsin. Ama bunun şekerden mi, daha az miktardaki bir tuzdan mı geldiğini nasıl ayırt edersin? Aynı belirsizlik, çözünenin türü bilindiğinde moleküllerinin kütlesini hesaplamanın yolunu açar.<br><br>1748'de Fransız fizikçi Jean-Antoine Nollet, alkol dolu bir şişenin ağzını ıslak bir hayvan mesanesiyle bağlayıp suya daldırdı. Su zardan içeri girdi, alkol dışarı çıkamadı ve mesane gerildi. Bu, <strong>osmozun</strong> belgelenmiş ilk gözlemidir. Bir yüzyıldan uzun süre olay nitel kaldı; çünkü elde yalnız hayvan zarları vardı ve bu zarlar çözüneni de az çok geçiriyordu. 1867'de Moritz Traube çökelti zarlarıyla çok daha seçici zarlar elde etti. 1877'de bitki fizyoloğu Wilhelm Pfeffer, gözenekli pişmiş toprak bir kabın çeperinde bakır ferrosiyanür çöktürdü, kabı bir manometreye bağladı ve şeker çözeltilerinin osmotik basıncını ilk kez sistematik olarak sayıyla ölçtü (<em>Osmotische Untersuchungen</em>, 1877).",
    "Aynı yıllarda Fransız kimyacı François-Marie Raoult donma noktalarıyla uğraşıyordu. Çözünenlerin donma noktasını nasıl düşürdüğünü anlatan ilk makalesi 1878'de çıktı; 1882'de, pek çok çözünende aynı sayıda molün aynı düşmeyi verdiğini genel bir yasa olarak yazdı. 1887'de sıra buhar basıncına geldi: çözücünün buhar basıncı, çözeltideki mol kesriyle orantılı düşer. Tarih burada adil olmayı ister: Guldberg 1870'te, van 't Hoff 1885'te bu düşüşü termodinamikten öngörmüştü; Raoult'un katkısı onu çok sayıda çözücü ve çözünende dikkatle ölçüp genel bir kurala bağlamasıdır. Bu bağıntılar, çözünmüş bir maddenin molar kütlesini ölçmenin yeni bir yolunu açtı; Ernst Beckmann donma noktası yöntemini geliştirdi ve yöntem organik kimyada standart oldu.",
    "1886'da Jacobus van 't Hoff, seyreltik çözeltilerin gazlarınkine çok benzeyen yasalara uyduğunu gösterdi: osmotik basınç, aynı sayıda molekül aynı hacimde gaz olsaydı uygulayacağı basınca eşittir, Π = cRT. Ama tuzlar inatla beklenenden fazla etki yapıyordu. Svante Arrhenius, 1884'te Uppsala'ya sunduğu ve hocalarını pek etkilemeyen (düşük bir geçer notla kabul edilen) iletkenlik tezinde fikrin tohumunu atmıştı; 1887'de açıkça yazdı: tuzlar suda, akım olmadan da yüklü taneciklere ayrışır. Bir NaCl birimi iki tanecik sayılırsa fazlalık anlaşılır; van 't Hoff'un düzeltme çarpanı <em>i</em> bu sayımın adıdır. 1901'de ilk Nobel Kimya Ödülü van 't Hoff'a 'çözeltilerde kimyasal dinamik ve osmotik basınç yasalarının keşfi' için verildi; Arrhenius da 1903'te aynı ödülü aldı.",
    "Yirminci yüzyılda ok tersine döndü. Osmotik basınçtan büyük bir basınç uygularsan su zardan ters yönde, tuzlu taraftan saf tarafa geçer: <strong>ters osmoz</strong>. Fikir eskiydi, ama zarlar ya çok yavaş ya da çok sızdırgandı. UCLA'da yüksek lisans tezi üzerinde çalışan Sidney Loeb ile aynı laboratuvardaki Srinivasa Sourirajan (sonradan Kanada Ulusal Araştırma Konseyi'ne geçti), yüzeyi ince ve sık, gövdesi gözenekli asimetrik bir zar yaptılar. Zar 1965'te Kaliforniya'nın Coalinga kasabasında acı suyu arıtarak denendi. Bugün deniz suyundan içme suyu üreten ters osmoz tesisleri, Pfeffer'in manometresinde okunan türden bir basıncı, yani deniz suyunun yaklaşık 27 bar'lık osmotik basıncını yenmek için çalışıyor."
  ],
  "core": [
    {
      "heading": "Bir iyonu yükü kadar sayma",
      "body": "Tanecik sayısını ideal modelde kaç kat artırdığını gösteren çarpana <strong>i</strong> diyelim. Şekerde i = 1, NaCl’de 2, MgCl₂’de 3. Mg²⁺ iki artı yük taşır ama tek iyondur. Yanındaki iki Cl⁻ ile birlikte üç iyon eder.",
      "more": "Tanecik sayısından molar kütleye",
      "further": [
        "Tam ayrışmış bir tuz i = ν tanecik verir (NaCl için 2, MgCl₂ için 3). Ölçülen i neredeyse her zaman biraz küçüktür; çünkü zıt yüklü iyonların bir kısmı kısa süreliğine çift olarak dolaşır ve tek tanecik gibi sayılır, geri kalanlar da birbirini perdeler. Etki yükle büyür: 0,050 m'de NaCl için 1,9, MgSO₄ (2+ ve 2−) için 1,3. Koligatif ölçüm tanecik saydığına göre tersine de kullanılabilir: kütlesi bilinen bir çözünenin kaç mol olduğunu bulup <strong>molar kütleyi</strong> hesaplamak. Aynı kütle derişiminde ve sabit i ile seyreltik çözeltinin koligatif etkileri yaklaşık 1/M ile ölçeklenir; bu yüzden büyük moleküllerde sinyal küçülür. Hangi yöntemin işe yarayacağını sinyalin ölçüm belirsizliğine oranı belirler. Aynı polimer çözeltisinde osmotik yükseklik ile donma düşmesinin oranı M'den bağımsızdır; proteinler ve polimerler için osmometrinin seçilmesinin nedeni budur."
      ],
      "formula": "M = K<sub>f</sub> / (m<sub>çözücü</sub> · b),  b = ΔT<sub>f</sub>/w",
      "formulaNote": "b, eklenen kütleye karşı donma düşmesi doğrusunun eğimidir. Kesişimli uydurma sabit bir termometre kaymasını eğimden ayırır; tek noktalı hesap ayıramaz.",
      "advancedFormula": true
    },
    {
      "heading": "Bir kilogram suya ne düşer?",
      "body": "Çözünenin mol miktarını suyun kilogramına bölünce <strong>molaliteyi</strong> bulursun. Bunu i ile çarp. Her 1 mol/kg tanecik, seyreltik yaklaşımda suyun donma noktasını 1,86 °C düşürür. Örneğin 0,10 mol/kg için düşüş 0,186 °C.",
      "more": "Donma ve kaynama sabitleri nereden gelir?",
      "further": [
        "Saf çözücünün sıvısı ile katısı (ya da buharı) T* sıcaklığında aynı kimyasal potansiyele sahiptir. Çözünen yalnız sıvıyı etkilediği için sıvının μ'sü RT ln x kadar iner; dengeyi yeniden kurmak için donma daha düşük, kaynama daha yüksek sıcaklıkta başlar. Donma için erime entalpisini sabit alıp Gibbs–Helmholtz bağıntısını kullanırsan ln x<sub>çözücü</sub> = (ΔH/R)(1/T* − 1/T) bulunur. Seyreltik sınırda ln x ≈ −x<sub>çözünen</sub> ≈ −imM ve 1/T* − 1/T ≈ ΔT/T*² yaklaşımlarıyla doğrusal yasa çıkar. Böylece sabitler tablodan ezberlenmez, türetilir: su için RT*²M/ΔH<sub>erime</sub> = 1,860 K·kg/mol, tablodaki 1,86 ile aynı. Su için aynı formül K<sub>b</sub> = 0,513 verir (tablo 0,512). K<sub>b</sub>'nin K<sub>f</sub>'den küçük olması, buharlaşma ısısının erime ısısından yaklaşık yedi kat büyük olmasındandır; T*² çarpanı bunun ancak bir kısmını geri alır."
      ],
      "formula": "ΔT<sub>f</sub> = i K<sub>f</sub> m,  ΔT<sub>b</sub> = i K<sub>b</sub> m,  K = R T*² M / ΔH",
      "formulaNote": "m molalite (mol/kg çözücü), M çözücünün molar kütlesi (kg/mol), ΔH molar erime ya da buharlaşma entalpisi. Molalite büyüdükçe doğrusal yasa tam ideal bağıntıdan ayrılır: 0,5 mol/kg NaCl'de %1,6.",
      "advancedFormula": true
    },
    {
      "heading": "Su buharına ne olur?",
      "body": "Aynı sıcaklıkta şekerli suyun üzerindeki denge buhar basıncı saf suyunkinden düşüktür. İdeal modelde çözücünün tanecikler içindeki payı 0,8 ise basınç da saf su değerinin %80’i olur.",
      "more": "Raoult yasası ve karışma entropisi",
      "further": [
        "Saf bir sıvının buhar basıncı P°, buharlaşma ile yoğuşmanın dengelendiği basınçtır. Uçucu olmayan bir çözünen eklendiğinde çözücünün kısmi basıncı, sıvıdaki mol kesri x<sub>çözücü</sub> ile orantılı düşer. Sayfadaki oyuncak bunu 'çözünen yüzey yerini kapatır' resmiyle gösterir ve doğru oranı verir; ama asıl neden bu değildir. Çözücü molekülleri çözünenle karışınca düzensizlik, yani <strong>karışma entropisi</strong> artar; çözücünün kimyasal potansiyeli μ = μ° + RT ln x kadar düşer. Sıvı fazda 'daha rahat' olan çözücünün buhara kaçma eğilimi azalır. Yüzeyde hiç durmayan bir çözünen de aynı düşüşü yapar; kapatma resmi bu yüzden bir benzetmedir, mekanizma değil."
      ],
      "formula": "P<sub>çözücü</sub> = x<sub>çözücü</sub> · P°  ⇒  ΔP = x<sub>çözünen</sub> · P°",
      "formulaNote": "İdeal çözeltide kesindir; seyreltik gerçek çözeltilerde çözücü için yaklaşık doğrudur. ΔP yalnız çözünenin mol kesrine bağlıdır.",
      "advancedFormula": true
    },
    {
      "heading": "İki madde de buharlaşırsa",
      "body": "Bu kez her maddenin buhar basıncına ayrı katkısı var. Örneğin eşit mol benzen ve toluen içeren sıvının buharında daha uçucu olan benzenin payı yarıyı aşar. Damıtmada bu farktan yararlanılır.",
      "more": "Sıvı ile buharın bileşimi ve azeotrop",
      "further": [
        "İki bileşen de uçucuysa her biri kendi Raoult payını verir ve toplam basınç P = x<sub>1</sub>P°<sub>1</sub> + x<sub>2</sub>P°<sub>2</sub> olur (Dalton). Buhar, uçucu bileşence zenginleşir: 80 °C'de yarı yarıya benzen–toluen sıvısının buharında benzen mol kesri y<sub>1</sub> = 0,722'dir. Damıtma bu farkı tekrar tekrar kullanır. Sabit basınçta çizilen T–x–y diyagramında alt eğri (kabarcık) sıvının kaynamaya başladığı, üst eğri (çiy) buharın yoğuşmaya başladığı sıcaklıktır; aradaki yatay bağ çizgisi dengedeki sıvı ve buharı birleştirir. Moleküller birbirini kendi türünden farklı görürse Raoult'tan sapılır; tek parametreli <strong>Margules</strong> modelinde ln γ<sub>1</sub> = A x<sub>2</sub><sup>2</sup>. A &gt; 0 (itişen karışım) buhar basıncını yükseltir ve en düşük kaynayan bir <strong>azeotrop</strong> doğurabilir; A &lt; 0 en yüksek kaynayanını. Azeotropta y = x olduğundan basit damıtma onu ayıramaz."
      ],
      "formula": "p<sub>i</sub> = x<sub>i</sub> γ<sub>i</sub> P°<sub>i</sub>(T),  y<sub>1</sub> = p<sub>1</sub>/P,  ln γ<sub>1</sub> = A x<sub>2</sub><sup>2</sup>",
      "formulaNote": "γ etkinlik katsayısıdır; ideal karışımda 1. Sonsuz seyreltmede γ<sub>1</sub> = e<sup>A</sup>. Benzen–toluen neredeyse idealdir; sayfadaki A bu çift için ölçülmüş değil, varsayımsaldır.",
      "advancedFormula": true
    },
    {
      "heading": "Su zardan geçerse",
      "body": "Yalnız suyu geçiren bir zar saf suyla şekerli suyu ayırıyor. Başlangıçta iki tarafta basınç eşitse net su geçişi çözeltiye doğrudur. Bu geçişi durdurmak için gereken ek basınca <strong>osmotik basınç</strong> denir.",
      "more": "U borusu, ters osmoz ve protein ölçümü",
      "further": [
        "Yalnız suyu geçiren bir zarın bir yanında saf su, öbür yanında çözelti olsun. Çözeltideki suyun kimyasal potansiyeli düşük olduğundan su çözelti tarafına geçer. Akışı durdurmak için çözelti tarafına ek bir basınç Π uygulanmalıdır; bu basınç suyun μ'sünü V<sub>m</sub>Π kadar yükseltir ve kaybı telafi eder. Seyreltik sınırda V<sub>m</sub>Π = RT x<sub>çözünen</sub>, yani Π = cRT: van 't Hoff'un gaz benzetmesi. Basınç büyüktür: 1 mmol/L'lik çok seyreltik bir şeker çözeltisi bile 25 °C'de 2,48 kPa, yani 25 cm su sütunu demektir. U borusunda ise Δh bu değere ulaşamaz, çünkü geçen su çözeltiyi seyreltir ve Π azalır; denge ρgΔh(h<sub>0</sub> + Δh/2) = Π<sub>0</sub>h<sub>0</sub> ikinci derece denkleminden çıkar. Bu çözüm sol kol boşalmadıkça, yani Δh ≤ 2h<sub>0</sub> iken geçerlidir. Ters osmozda da aynı seyrelme tersine işler: kesikli bir hücrede besleme suyu derişirken Π yükselir ve uygulanan P'ye ulaşınca akış durur; geri kazanılabilecek en büyük pay 1 − Π<sub>0</sub>/P'dir.",
        "<strong>Hemoglobinin molar kütlesi: iki yöntem, bir çözelti</strong> · 0,500 L çözeltide 10,0 g hemoglobin vardır; 22 °C'de osmotik basınç 5,9 torr ölçülüyor (OpenStax Chemistry 2e, Örnek 11.12). Molar kütleyi bul. Aynı çözeltinin (20 g/L) donma noktası ne kadar düşer, osmotik basınç kaç santimetrelik su sütunu eder? Termometrenin okuma belirsizliği 0,001 K ise hangi yöntem işe yarar?<br><br>Basıncı atmosfere çevir: Π = 5,9 torr / 760 torr/atm = 7,76 × 10⁻³ atm. Sıcaklık T = 295,15 K, R = 0,08206 L·atm/(mol·K).<br><br>Π = cRT'den derişim: c = Π/(RT) = 7,76 × 10⁻³ / (0,08206 × 295,15) = 3,21 × 10⁻⁴ mol/L. Hemoglobin elektrolit değildir, i = 1.<br><br>Mol sayısı n = 3,21 × 10⁻⁴ mol/L × 0,500 L = 1,60 × 10⁻⁴ mol; M = 10,0 g / 1,60 × 10⁻⁴ mol ≈ 6,2 × 10⁴ g/mol. Kitabın sonucu budur.<br><br>Donma düşmesi: seyreltik suda molalite ≈ molarite, ΔT<sub>f</sub> = K<sub>f</sub>m ≈ 1,86 K·kg/mol × 3,2 × 10⁻⁴ mol/kg ≈ 6 × 10⁻⁴ K: termometre belirsizliğinin altında. Osmotik basınç ise 5,9 torr = 787 Pa; h = Π/(ρg) = 787 / (997 × 9,81) ≈ 0,080 m, yani 8 cm su. Yarım milimetrelik bir okuma belirsizliğiyle kolay ölçülür.<br><br>Sayfada dene: 4. sekmede <strong>Hemoglobin örneği</strong> (62 kg/mol, 20 g/L, 22 °C) kuram ΔT<sub>f</sub> = 6,02 × 10⁻⁴ K, Π = 791,6 Pa ve 81,0 mm su gösterir; kriyoskopi 'ölçülemez', osmometri 62 306 ± 173 g/mol verir."
      ],
      "formula": "Π = i c R T",
      "formulaNote": "c molarite (mol/m³ ile Pa çıkar). Ters osmozda akı J = L<sub>p</sub>(P − Π): P &lt; Π iken su ters yönde, doğal osmoz yönünde akar.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#iki-donma-noktasi'>İki kabın donma noktalarını</a> eşitlerken çözünen başına düşen suyu değiştirdin. Deneylerde bu kez modeldeki değerle ölçümü yan yana oku. Farkın nereden geldiğini bulmaya çalış.",
    "experiments": [
      {
        "title": "Buhar sayarak Raoult yasasını ölçmek",
        "predict": "Çözücünün mol kesrini 0,80’den 0,50’ye indirirsen çözeltinin buhar basıncı saf çözücününkine göre ne olur?",
        "do": "01’de çözücünün mol kesrini 0,80, 0,50 ve 0,30 yap. Her seferinde baştan başlat, duraklat ve 10 000 adım ilerlet. İki uçucu bileşenli kısımda 80 °C’de yarı yarıya karışımın buharını incele.",
        "observe": "Basınç oranları yaklaşık 0,805, 0,495 ve 0,297. Son basamaklar değişebilir. Benzen ve toluen karışımında benzenin mol kesri sıvıda 0,50, buharda 0,722. Toplam basınç 69,9 kPa.",
        "explain": "İdeal ve uçucu olmayan çözünen için basınç oranı, çözücünün sıvıdaki mol kesrini izler. Yüzeyi sayan benzetim bu oranı canlandırıyor. Her iki madde de uçucuysa buhara ayrı ayrı katkıda bulunurlar."
      },
      {
        "title": "Donma noktası: tablo, kuram ve soğuma eğrisi",
        "predict": "Saf suyla karşılaştırınca 0,50 mol/kg NaCl çözeltisinin donma noktası ideal modelde ne kadar düşer? i değerini 2’den 1,9’a indirirsen ne olur?",
        "do": "02’yi sıfırla. İdeal sonucu oku. Ölçülen faktörü seçip değişimi kaydet. Ardından ideal seçime dön ve aşırı soğumayı 0, 2 ve 5 K yap. Kesişimden okunan sıcaklıkları karşılaştır.",
        "observe": "İdeal düşüş 1,860 K. i = 1,9 ile 1,767 K. İdeal ayarda aşırı soğuma büyürken kesişim −1,860 °C’den −1,843 ve −1,635 °C’ye kaydı.",
        "explain": "Ölçülen i değeri 0,050 mol/kg için verilmiş. Bunu 0,50 mol/kg çözeltide kullanmak yalnızca bir kestirimdir. Ayrıca aşırı soğumadan sonra bir anda fazla buz oluşabilir. Kalan sıvı deriştiği için eğriden okuduğun değer değişir."
      },
      {
        "title": "U borusu ve ters osmoz: seyrelme her şeyi değiştirir",
        "predict": "Başlangıçtaki osmotik basınç yaklaşık 25 cm su sütununa denk. U borusunda iki kolun seviye farkı gerçekten 25 cm olur mu?",
        "do": "03’te şeker derişimi 1 mmol/L iken dengeye atla. Başlangıç yüksekliğini 10, 20 ve 50 cm yapıp her seferinde dengeye dön. Ters osmoz hücresinde sonra 35, 60 ve 100 barı dene.",
        "observe": "İki kolun yükseklik farkları 14,64, 17,60 ve 20,96 cm. Ters osmoz modelinde suyun sırasıyla yaklaşık %15, %51 ve %70’i geri kazanılıyor.",
        "explain": "Geçen su çözeltiyi seyreltir. Başlangıçta daha çok çözelti varsa aynı miktar su daha az seyrelme yaratır. Ters osmozda su ayrıldıkça gerideki çözelti derişir. Osmotik basınç uygulanan basınca ulaştığında net akış durur."
      },
      {
        "title": "Hemoglobini hangi yöntemle tartarsın?",
        "predict": "Termometre her okumada aynı miktarda yanılıyorsa tek noktadan hesaplanan molar kütle mi, doğrunun eğiminden hesaplanan mı daha çok değişir?",
        "do": "04’te Bilinmeyen B’yi seç. Altı ölçümün sonucunu not et. Termometre kaymasını +0,050 K yapıp iki sonucu karşılaştır. Ardından Hemoglobin örneğinde iki yöntemin duyarlılıklarını oku.",
        "observe": "Eğimden bulunan değer kaymadan sonra da 132,3 ± 3,1 g/mol. Tek noktadan sonuç 120,4 g/mol’e kayıyor. Hemoglobinde yaklaşık 0,000602 K düşüşe karşılık 81,0 mm su yüksekliği var.",
        "explain": "Sabit hata bütün ölçümleri birlikte kaydırır. Kesişimi serbest olan doğrunun eğimi aynı kalır. Büyük moleküllerde sabit kütledeki tanecik sayısı azaldığından iki sinyal de küçülür. Hemoglobinde yükseklik farkı hâlâ okunabiliyor."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk Nobel Kimya Ödülünde osmotik basınç vardı",
      "body": "1901'de verilen ilk Nobel Kimya Ödülü, van 't Hoff'a çözeltilerde kimyasal dinamik ve osmotik basınç yasaları için gitti. 1886'da gösterdiği şey şaşırtıcı derecede sadeydi: seyreltik bir çözeltideki çözünen, zarın üstüne aynı hacmi dolduran bir gaz gibi basınç yapar. 0,30 mol/L'lik bir glukoz çözeltisi vücut sıcaklığında (310 K) yaklaşık 7,6 atm'ye karşılık gelir: 0,30 × 0,08206 × 310 ≈ 7,6 (OpenStax, Örnek 11.10). Bu, yaklaşık 79 metrelik bir su sütunudur."
    },
    {
      "title": "Bir bardak deniz suyunda 275 metrelik sütun",
      "body": "Deniz suyunun osmotik basıncı yaklaşık 27 bar'dır. Saf suyla arasına yalnız suyu geçiren ideal bir zar koysan, saf su deniz suyu tarafını yaklaşık 275 metre yüksekliğinde bir su sütunu kadar iterdi (27 × 10⁵ Pa ÷ (1000 kg/m³ × 9,8 m/s²)). Ters osmoz tesisleri bu yüzden 40–82 bar ile çalışır: önce bu basıncı yenmek, sonra derişen tuzlu suya karşı akışı sürdürmek gerekir."
    },
    {
      "title": "Tuz buzu yalnız −21 °C'ye kadar eritir",
      "body": "Yola serpilen tuz buzun üstünde bir tuzlu su tabakası açar, ama sınırsız değildir: NaCl ile suyun ulaşabildiği en düşük sıcaklık yaklaşık −21 °C'dir. Daha soğukta tuzlu su bütünüyle buz ve tuz kristallerine ayrışır; bu noktaya ötektik denir. Sayfadaki seyreltik model ötektiği hesaplamaz."
    }
  ],
  "worked": {
    "title": "İki farklı çözünen, tek sıcaklık",
    "prompt": "Birer kilogram suya ayrı ayrı 0,10 mol şeker ve 0,05 mol NaCl katıyorsun. Saf su 0 °C’de donmaya başlıyor. İdeal ve tam ayrışma modelinde iki çözeltinin donma noktası kaç derece? Tuzlu kaptaki suyu iki katına çıkarırsan ne olur?",
    "steps": [
      "Şeker iyonlarına ayrılmaz. Şekerli kapta 1 × 0,10 = 0,10 mol çözünmüş molekül var. Bir kilogram suya 0,10 mol tanecik düşer.",
      "NaCl için 0,05 mol Na⁺ ile 0,05 mol Cl⁻ oluşur. Toplam 0,10 mol iyon. Bir kilogram suya yine 0,10 mol tanecik düşer.",
      "İki kapta da düşüş 1,86 × 0,10 = 0,186 °C. Başlangıç değerinden çıkar. Donma noktası 0 − 0,186 = −0,186 °C.",
      "Şimdi yalnız tuzlu kaba bir kilogram daha su ekle. İyon miktarı aynı kaldı. 0,10 mol ÷ 2 kg = 0,05 mol/kg. Düşüş 1,86 × 0,05 = 0,093 °C."
    ],
    "result": "Önce iki kap da −0,186 °C’de donmaya başlar. Su ekleyince tuzlu kabın donma noktası −0,093 °C’ye yükselir. Daha az soğutmak yeterli olur."
  },
  "misconceptions": [
    {
      "myth": "Çözünen molekülleri yüzeyi tıkadığı için buhar basıncı düşer.",
      "truth": "Bu resim doğru oranı verir ama nedeni anlatmaz. Asıl neden karışma entropisidir: çözünen, çözücünün kimyasal potansiyelini RT ln x kadar düşürür. Yüzeye hiç çıkmayan bir çözünen de aynı düşüşü yapar. Sayfadaki oyuncak bir benzetmedir ve kendini öyle tanıtır."
    },
    {
      "myth": "Ağır bir molekül donma noktasını daha çok düşürür.",
      "truth": "Sayılan tanecik sayısıdır, kütle değil. Gram başına bakılırsa hafif molekül kazanır: antifrizde etilen glikolün (62 g/mol) seçilmesinin bir nedeni budur. Hemoglobin gibi dev bir molekül 20 g/L'de suyu yalnız 0,0006 K dondurur."
    },
    {
      "myth": "U borusunda seviye farkı doğrudan Π/(ρg) olur.",
      "truth": "Su zardan geçtikçe çözeltiyi seyreltir ve osmotik basınç azalır. 1 mmol/L sakaroz, 10 cm kollarla dengede 25,35 cm yerine 14,64 cm yükselir. Π/(ρg), ancak çözelti tarafının hacmi çok büyükse (ya da derişim dışarıdan sabit tutulursa) doğrudur."
    },
    {
      "myth": "NaCl suda her zaman tam iki tanecik verir, i = 2.",
      "truth": "Bu ideal sayımdır. 0,050 m'de ölçülen değer 1,9'dur; zıt iyonların bir kısmı çift olarak dolaşır, geri kalanlar birbirini perdeler. Çift yüklü iyonlarda sapma çok daha büyüktür: MgSO₄ için 2 yerine 1,3."
    }
  ],
  "glossary": [
    {
      "term": "Koligatif özellik",
      "definition": "Seyreltik çözeltide çözünenin kimliğine değil, yalnız çözünen tanecik sayısına bağlı özellik: buhar basıncı düşmesi, donma düşmesi, kaynama yükselmesi, osmotik basınç."
    },
    {
      "term": "Mol kesri (x)",
      "definition": "Bir bileşenin mol sayısının çözeltideki toplam mol sayısına oranı; birimsizdir."
    },
    {
      "term": "Molalite (m)",
      "definition": "Bir kilogram çözücüde çözünen maddenin mol sayısı; sıcaklıkla değişmediği için donma ve kaynama yasalarında kullanılır."
    },
    {
      "term": "Kimyasal potansiyel (μ)",
      "definition": "Bir bileşenin molar Gibbs enerjisi; madde, μ'sü yüksek olan yerden düşük olan yere kendiliğinden geçer."
    },
    {
      "term": "Azeotrop",
      "definition": "Sıvının ve buharının aynı bileşimde olduğu, bu yüzden basit damıtmayla ayrılamayan karışım."
    },
    {
      "term": "Aşırı soğuma",
      "definition": "Sıvının, kristallenme çekirdeği oluşmadığı için donma noktasının altında sıvı kalması."
    },
    {
      "term": "Osmoz",
      "definition": "Çözücünün yarı geçirgen bir zardan, kimyasal potansiyelinin düşük olduğu derişik tarafa kendiliğinden geçmesi."
    },
    {
      "term": "van 't Hoff faktörü (i)",
      "definition": "Bir formül biriminin çözeltide gerçekte kaç bağımsız tanecik gibi davrandığını gösteren sayı; elektrolit olmayanlarda 1."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede koligatif özellikler dört ayrı formüldür; <strong>Fizikokimya</strong> (Kimyasal Termodinamik) dersinde tek bir koşulun dört yüzü olur: bir bileşenin kimyasal potansiyeli, birlikte bulunduğu her fazda eşittir. Buradan Raoult ve Henry yasaları, Gibbs–Duhem bağıntısı, etkinlik ve etkinlik katsayısı çıkar. Gerçek elektrolitlerde i'nin derişimle nasıl değiştiğini Debye–Hückel kuramı açıklar; derişik çözeltilerde ozmotik katsayı ve virial açılımlar devreye girer. Sayfadaki Margules modeli, artık Gibbs enerjisi modellerinin (Van Laar, Wilson, NRTL) en basit üyesidir.",
      "<strong>Kimya mühendisliğinde</strong> T–x–y diyagramı damıtma kolonlarının tasarımının başlangıç noktasıdır: McCabe–Thiele yöntemi bağ çizgilerini basamak basamak çizer, azeotropları kırmak için basınç değiştirme ya da üçüncü bileşen eklemek gerekir. Ters osmoz zarları <strong>taşınım olayları</strong> derslerinde derişim kutuplaşması ve tuz geçişiyle birlikte ele alınır. <strong>Polimer kimyası</strong> ve <strong>biyokimyada</strong> ise osmometri, ışık saçılması ve sedimantasyonla birlikte molar kütle ölçmenin klasik yoludur; Flory–Huggins kuramı polimer çözeltilerinde Π = cRT'nin neden yalnız sonsuz seyreltmede geçerli olduğunu gösterir."
    ],
    "topics": [
      "Kimyasal potansiyel ve faz dengesi",
      "Etkinlik ve Gibbs–Duhem",
      "Debye–Hückel kuramı",
      "Buhar–sıvı dengesi ve damıtma",
      "Ters osmoz ve zar taşınımı",
      "Polimer çözeltileri ve osmometri"
    ]
  },
  "quiz": [
    {
      "question": "Tam ayrışan 0,02 mol MgCl₂ kaç mol iyon verir?",
      "options": [
        "0,02",
        "0,04",
        "0,06",
        "0,08"
      ],
      "answer": 2,
      "explanation": "0,02 mol Mg²⁺ ve 0,04 mol Cl⁻ oluşur. İki artı yük taşıyan her magnezyum iyonu tek taneciktir."
    },
    {
      "question": "Bir çözelti −0,30 °C’de donmaya başlıyor. Su kütlesini üç katına çıkarıp çözüneni aynı bırakırsan seyreltik model hangi değeri verir?",
      "options": [
        "−0,10 °C",
        "−0,30 °C",
        "−0,90 °C",
        "+0,10 °C"
      ],
      "answer": 0,
      "explanation": "Kilogram başına düşen tanecik miktarı üçte bire iner. Saf suya göre düşüş 0,10 °C olur."
    },
    {
      "question": "0,050 mol/kg NaCl çözeltisinde ölçülen i değeri 1,9. Aynı molalitede i = 2 kullanan modele göre donma noktasındaki düşüş nasıl değişir?",
      "options": [
        "%5 artar",
        "%5 azalır",
        "%10 azalır",
        "Aynı kalır"
      ],
      "answer": 1,
      "explanation": "1,9 ÷ 2 = 0,95. Düşüş ideal tahminin %95’i olur. Donma sıcaklığı sıfıra biraz yaklaşır."
    }
  ],
  "next": [
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "Kimyasal potansiyelin öteki yüzü: ΔG = ΔG° + RT ln Q, denge sabiti ve çözünürlük dengesi."
    },
    {
      "href": "entropi-ve-istatistiksel-fizik.html",
      "title": "Entropi ve İstatistiksel Fizik: Mikro Durumlar, Boltzmann ve Ising",
      "why": "Karışma entropisinin kaynağı olan S = k ln W'yi mikro durumları sayarak gör."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz: Moleküllerden Basınca (Kinetik Teori)",
      "why": "van 't Hoff'un benzetmesinin öbür ucu: PV = nRT ve basıncın moleküler kökeni."
    },
    {
      "href": "termokimya-ve-hess-yasasi.html",
      "title": "Termokimya ve Hess Yasası: Kalorimetre, Döngüler ve Bağlar",
      "why": "K sabitlerinin içindeki erime ve buharlaşma entalpileri gibi ısıların nasıl ölçüldüğü: kalorimetre ve Hess döngüleri."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 11.4 Colligative Properties",
      "url": "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties",
      "note": "Raoult yasası, K<sub>b</sub> ve K<sub>f</sub> tablosu, 0,050 m'de ölçülen van 't Hoff faktörleri, Π = MRT ve hemoglobin örneği (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · François-Marie Raoult",
      "url": "https://en.wikipedia.org/wiki/Fran%C3%A7ois-Marie_Raoult",
      "note": "1878 ve 1882 donma noktası çalışmaları, 1887 buhar basıncı yasası, Guldberg ve van 't Hoff'un öngörüleri, Beckmann'ın yöntemi (İngilizce)."
    },
    {
      "title": "Wikipedia · Jacobus Henricus van 't Hoff",
      "url": "https://en.wikipedia.org/wiki/Jacobus_Henricus_van_%27t_Hoff",
      "note": "Seyreltik çözelti–gaz benzetmesi (1886) ve 1901 Nobel Kimya Ödülü (İngilizce)."
    },
    {
      "title": "Wikipedia · Reverse osmosis",
      "url": "https://en.wikipedia.org/wiki/Reverse_osmosis",
      "note": "Nollet'nin 1748 gözlemi, Loeb ve Sourirajan'ın zarı, deniz suyunun yaklaşık 27 bar'lık osmotik basıncı ve işletme basınçları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yarım mol tuz, donma noktasını bir mol şeker kadar düşürebilir mi?",
    "intro": "İki kaba eşit kütlede su koydun. Şekeri ve tuzu mol cinsinden ölçüyorsun. Bir mol, belirli sayıda molekülü ya da formül birimini ifade eder. Suda çözündüklerinde hangilerini ayrı ayrı sayarsın?",
    "lens": "İki kaba önce eşit mol madde kat. Bir şeker molekülünü ve bir tuz grubunu izle. İyonlar ayrılınca sağdaki tanecikleri say. Alt cetvellerde her bölme 0,093 °C düşüş gösteriyor.",
    "practice": "Tuzu değiştirmeden suyu ayarla",
    "takeaway": "Aynı miktar suda yarım mol NaCl tam ayrışırsa bir mol şeker kadar tanecik verir. Donma noktaları seyreltik ideal modelde eşit olur. Su miktarları farklıysa önce her iki kaptaki tanecik miktarını birer kilogram suya göre hesapla."
  },
  "moments": {
    "1:1 tuz": {
      "at": 660,
      "question": "Sağ kapta artı ve eksi işaretlerinin her birini bir kez say. Alt cetvel soldakinin kaç katı ilerleyecek?",
      "description": "Solda dört şeker molekülü kaldı. Sağda dört Na⁺ ve dört Cl⁻ ayrıldı. Cetveller henüz saf suyun donma noktasında."
    },
    "1:2 tuz": {
      "at": 660,
      "question": "Üzerinde 2+ yazan bir simge kaç iyonu gösteriyor? Dört grupta toplam kaç iyon ve ne kadar net yük var?",
      "description": "Dört Mg²⁺ ile sekiz Cl⁻ ayrıldı. Toplam yük sıfır, iyon sayısı on iki. Sol kapta dört şeker molekülü var. Cetveller henüz ilerlemedi."
    }
  },
  "reasoning": [
    {
      "title": "Termometre etiketi geri verir mi?",
      "example": "Aynı basınçta iki çözeltinin donma noktası da −0,186 °C. İkisinde de 1 kg su var. Bir öğrenci ikisinde de 0,10 mol şeker bulunduğunu söylüyor.",
      "prompt": "Termometrenin gösterdiği hangi büyüklüğü hesaplayabilirsin? Aynı ölçümü veren başka bir çözünen öner.",
      "model": "Seyreltik modelde 0,186 ÷ 1,86 = 0,10 mol/kg tanecik bulurum. Bu bir kilogram suda 0,10 mol tanecik demek. Örneğin yaklaşık 0,0333 mol MgCl₂ tam ayrışırsa aynı sonucu verir. Çözüneni belirlemek için başka bir ölçüm gerekir."
    }
  ]
};
