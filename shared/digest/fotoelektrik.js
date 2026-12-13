window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fotoelektrik"] = {
  slug: "fotoelektrik",
  predict: "Işık paketleri art arda yüzeye ulaştığında elektronun konumunda ne değişir?",
  transfer: {
    prompt: "Aynı metalden elektron koparabilen iki tek renkli ışık düşün. Biri mavi, öteki mor. Mor ışığın şiddeti daha düşükse en hızlı elektronları yine de o mu çıkarabilir?",
    answer: "Tek fotonlu modelde mor ışığın frekansı daha yüksek olduğundan her fotonu daha fazla enerji taşır. Aynı metal için kopma işi sabittir. En yüksek elektron enerjisi bu yüzden mor ışıkta daha büyüktür."
  },
  title: "Fotoelektrik Olay: Akım ve Durdurma Gerilimi",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Bir metale aynı renkte daha parlak ışık gönderdiğinde akım mı değişir, elektronların en büyük enerjisi mi? Rengi ve şiddeti ayrı ayrı değiştirerek durdurma gerilimlerini karşılaştır.",
  hook:
    "1902'de Philipp Lenard bir ark lambasının şiddetini kat kat değiştirdi: ışık güçlendikçe metalden fırlayan elektronlar çoğaldı, ama en hızlıları bile hızlanmadı. Işığı mora ve morötesine kaydırdığında ise hızlandılar. Daha güçlü bir dalga daha sert vurmaz mıydı; elektronlar neden 'ne kadar ışık' diye değil de 'hangi renk' diye soruyordu?",
  bigIdea:
    "Işık enerjisini metale tek tek paketler hâlinde öder: her <strong>foton</strong> tek bir elektrona hf kadar enerji verir, bu yüzden en hızlı elektronun enerjisi şiddete değil frekansa bağlıdır, <em>eV₀ = hf − φ</em>; V₀'ı frekansa karşı çizersen eğimi her metalde aynı olan bir doğru bulursun: <em>h/e</em>.",
  story: [
    "Hikâye bir kazayla başlar. 1887'de Heinrich Hertz, elektromanyetik dalgaları yakalayan alıcısındaki minik kıvılcımı daha iyi görmek için düzeneği karanlık bir kutuya koydu ve kıvılcımın kısaldığını fark etti. Suçlu, verici kıvılcımından gelen görünmez morötesi ışıktı: elektrotlara düştüğünde kıvılcımın boşluğu atlamasını kolaylaştırıyordu. Araya cam konunca etki kayboluyor, kuvars konunca sürüyordu; cam morötesini yutar, kuvars yutmaz. Ertesi yıl Wilhelm Hallwachs temiz bir çinko levhayı elektroskopa bağladı: levha eksi yüklüyken morötesi ışıkta yükünü hızla kaybediyor, artı yüklüyken kaybetmiyordu. Işık metalden eksi yük söküyordu. 1899'da J. J. Thomson ve Lenard, sökülen şeyin katot ışınlarıyla aynı parçacık, bugünkü adıyla <strong>elektron</strong> olduğunu gösterdi.",
    "Lenard'ın 1902 bulgusunun döneminde akla yatkın bir açıklaması vardı: enerji zaten atomun içindedir, ışık yalnızca tetiği çeker. Bu 'tetik' fikri yıllarca yaşadı. Bern'deki patent bürosunda çalışan 26 yaşındaki Albert Einstein ise Annalen der Physik'e 18 Mart 1905'te ulaşan makalesinde başka bir yol önerdi: noktasal bir kaynaktan yayılan ışığın enerjisi uzaya sürekli dağılmaz; bölünmeden hareket eden, yalnızca bütün olarak üretilip soğurulabilen sonlu sayıda <strong>enerji kuantumundan</strong> oluşur. Mayıs 1905'te arkadaşı Conrad Habicht'e yazdığı mektupta bu makaleyi 'çok devrimci' diye niteledi. Makalede ölçülebilir bir öngörü de vardı: durdurma gerilimini frekansa karşı çizersen, eğimi maddenin cinsinden bağımsız bir doğru bulmalısın. Einstein h harfini bile kullanmamıştı; kuantumu Planck'ın ışınım yasasındaki sabitlerle (R/N)βν diye yazmıştı.",
    "Neredeyse kimse ikna olmadı. 1913'te Planck ve üç meslektaşı Einstein'ı Prusya Bilimler Akademisi'ne önerirken, ışık kuantumu hipoteziyle 'hedefi ıskalamış' olabileceğinin ona fazla yüklenmemesi gerektiğini yazdılar. Chicago'da Robert Millikan ise Einstein'ın yanıldığından emin, denklemi sınamaya girişti; Nobel konuşmasındaki deyişiyle bu, 'on yıllık bir sınama, değiştirme, öğrenme ve ara sıra çuvallama' oldu. En büyük düşmanı oksitti: alkali metallerin yüzeyi vakumda bile çabucak kirleniyor, ölçülen şey saf metal değil oksit tabakası oluyordu. Çözümü, dışarıdan elektromıknatıslarla yönetilen dönen bir bıçakla yüzeyi vakumun içinde taze taze kazıyan, kendi deyişiyle bir 'vakum içi makine atölyesi'ydi. 1916'da Physical Review'da yayımladığı sonuç açıktı: sodyumun noktaları Einstein'ın doğrusuna oturuyor, eğimden h = 6.57×10⁻²⁷ erg·s, yani 6.57×10⁻³⁴ J·s, yaklaşık yüzde 0.5 kesinlikle çıkıyordu. Ama aynı yıl, denklemin 'şimdilik hiçbir tatmin edici kuramsal temele dayanmadığını' yazdı ve ışık kuantumuna 'cesur, hatta pervasız' bir hipotez dedi.",
    "Einstein'ın 1921 Nobel Fizik Ödülü bir yıl bekletilip 1922'de verildi; gerekçede görelilik değil, 'kuramsal fiziğe hizmetleri ve özellikle fotoelektrik olayın yasasını keşfi' yazıyordu. Törende komite başkanı Svante Arrhenius, bu yasanın 'Amerikalı Millikan ve öğrencileri tarafından son derece titizlikle sınandığını ve sınavı parlak biçimde geçtiğini' söyledi; tarihçi Gerald Holton'a göre deneye güvenen komiteyi ikna eden de buydu. Millikan 1923 ödülünü elektronun yükü ve fotoelektrik olay üzerine çalışmaları için aldı ve aynı Nobel konuşmasında sonucun 'kendi beklentisinin tersine' çıktığını söyledi. Işık kuantumu ancak Arthur Compton'ın 1923'teki X-ışını saçılması deneyinden sonra yaygın kabul gördü; 'foton' sözcüğünü 1926'da kimyacı Gilbert Lewis yaydı. 'Millikan Einstein'ı doğruladı, herkes fotona inandı' özeti bu yüzden fazla düzgündür; yine de Millikan 1950'deki otobiyografisinde bir bölüme 'Fotonun varlığının deneysel kanıtı' adını verip hikâyeyi bu düzgün biçimde yeniden anlattı. Einstein ise 12 Aralık 1951'de dostu Michele Besso'ya, elli yıllık düşünmenin onu 'Işık kuantumu nedir?' sorusunun cevabına hiç yaklaştırmadığını yazdı.",
  ],
  core: [
    {
      heading: "Dalga resmi üç yerden çatlar",
      body:
        "Klasik elektromanyetizmada ışık sürekli bir dalgadır ve taşıdığı enerji akısı genliğin karesiyle büyür. Bu resim fotoelektrik olay için üç öngörüde bulunur; üçü de tutmaz. Bir: yeterince parlak ya da yeterince uzun tutulan her renk sonunda elektron koparmalıdır; oysa her metalin bir <strong>eşik frekansı</strong> vardır ve altında hiçbir şey olmaz. İki: parlak ışığın güçlü alanı elektronları daha hızlı fırlatmalıdır; oysa en hızlı elektronun enerjisi şiddete bakmaz, frekansla doğrusal artar. Üç: sönük ışıkta elektron enerji biriktirmek için beklemelidir. Hesabı kolay: güneş ışığının kabaca milyonda biri olan 1 mW/m²'lik bir ışıkta, elektronun yalnız kendi atomunun (yarıçap 0.1 nm) önüne düşen enerjiyi toplayabildiğini varsayarsan, gelen güç 3×10⁻²³ W'tır; sodyumun 2.36 eV'unu (3.8×10⁻¹⁹ J) biriktirmek yaklaşık 3 saat sürer. Deneyde elektronlar ışık yandığı anda, nanosaniyeden kısa sürede çıkar.",
      formula: "t ≈ φ / (I·πr²) ≈ 1.2×10⁴ s",
      formulaNote: "Klasik bekleme süresi: I = 1 mW/m², r = 0.1 nm, φ = 2.36 eV. Ölçülen gecikme 10⁻⁹ saniyeden kısadır.",
    },
    {
      heading: "Foton: enerjinin bozuk parası",
      body:
        "Einstein'ın önerisi, ışığın enerjisini metale tek tek paketler hâlinde teslim ettiğiydi. Bugün <strong>foton</strong> dediğimiz her paket E = hf kadar enerji taşır ve soğurulurken onu bütünüyle tek bir elektrona verir. Elektronun metalden kaçmak için ödemesi gereken en küçük bedel <strong>iş fonksiyonu</strong> φ'dir: en gevşek bağlı elektronu, yani Fermi düzeyindekini, yüzeyin hemen dışına çıkarmanın enerjisi. Para benzetmesi işe yarar: foton bir madeni paradır, φ çıkış ücretidir, para üstü elektronun kinetik enerjisi olur. Sıradan ışık şiddetlerinde ücret tek parayla ödenir; iki küçük para birleştirilemez. Bunu ancak çok güçlü darbeli lazerler başarır: orada bir elektron iki fotonu birden soğurabilir. Hesapta en kullanışlı birim elektronvolttur: hc = 1239.84 eV·nm olduğundan 400 nm'lik bir foton 1239.84/400 = 3.10 eV getirir. Sodyumda φ ≈ 2.36 eV ödenince, sayfadaki enerji bütçesi çubuğunun gösterdiği gibi geriye 0.74 eV kalır.",
      formula: "K<sub>max</sub> = hf − φ  ·  f<sub>0</sub> = φ/h  ·  λ<sub>0</sub> = hc/φ",
      formulaNote: "Einstein'ın fotoelektrik denklemi ve eşik koşulu. Sodyumda λ₀ = 1239.84/2.36 ≈ 525 nm: daha uzun dalga boylu ışık ne kadar parlak olursa olsun tek fotonla bedeli ödeyemez.",
    },
    {
      heading: "Durdurma gerilimi: bir enerji ölçeri",
      body:
        "Kopan elektronların enerjisini doğrudan ölçmek zordur; kullanılan hile onları bir elektrik tepesine tırmandırmaktır. Anodu katoda göre eksiye çekersen (V &lt; 0) her elektron yolda e|V| kadar enerji kaybeder ve yalnız kinetik enerjisi bundan büyük olanlar karşıya ulaşır (düzlem levhalarda, kesin konuşursak, hızın levhaya dik bileşeninin enerjisi). Gerilim azaldıkça akım azalır, en hızlı elektronun da durduğu gerilimde sıfır olur: buna <strong>durdurma gerilimi</strong> V₀ denir. İş–enerji teoremi eV₀ = K<sub>max</sub> der; volt cinsinden V₀ ile elektronvolt cinsinden K<sub>max</sub> aynı sayıdır. V &gt; 0'da ise akım bir <strong>doyum</strong> değerine yaklaşır: kopan elektronların hepsi toplanır ve gerilimi artırmak artık bir şey kazandırmaz. Doyum akımı foton sayısını, durdurma gerilimi tek fotonun enerjisini ölçer. Sodyumda 400 nm için V₀ = 0.740 V; en hızlı elektron √(2eV₀/m<sub>e</sub>) ≈ 5.1×10⁵ m/s ile çıkar.",
      formula: "eV<sub>0</sub> = K<sub>max</sub> = ½ m<sub>e</sub> v<sub>max</sub><sup>2</sup>",
      formulaNote: "0.740 V'luk bir tepe, 0.740 eV'luk elektronu tam tepede durdurur: gerilim ölçmek enerji ölçmektir.",
    },
    {
      heading: "V₀–f doğrusu: eğim h/e, kesişim −φ/e",
      body:
        "Einstein denklemi e'ye bölününce durdurma gerilimi frekansın doğrusal bir fonksiyonu olur: eğimi h/e, düşey ekseni kestiği yer −φ/e, yatay ekseni kestiği yer eşik frekansı f₀. Bu doğruda iki şaşırtıcı öngörü saklı. Birincisi eğim <strong>evrenseldir</strong>: yalnız iki doğa sabitinin oranıdır, 4.136×10⁻¹⁵ V·s, yani her 10¹⁴ Hz için 0.414 V; sezyumda da platinde de aynıdır. Metalin kimliği yalnız kesişimde saklıdır, bu yüzden farklı metaller paralel doğrular verir. İkincisi, bir voltmetre ve birkaç renkle Planck sabiti ölçülebilir: eğimi e ile çarpmak yeter. Ölçümün kalitesini noktaların sayısı kadar frekans yayılımı da belirler. En küçük kareler doğrusunda eğimin standart hatası σ / √Σ(f<sub>i</sub> − <span class=ov>f</span>)²'dir: her V₀ aynı σ ile ölçülse bile, birbirine yakın iki frekans çok daha oynak bir eğim verir.",
      formula: "V<sub>0</sub> = (h/e)·f − φ/e",
      formulaNote: "h/e = 4.136×10⁻¹⁵ V·s. Sayfanın Millikan grafiği bu doğruyu her metal için ayrı uydurur; 'Ortak eğim' satırı bütün metallere tek bir eğim dayatır.",
    },
    {
      heading: "Basit modelin sınırları: yüzey, sıcaklık, temas",
      body:
        "Gerçek bir fototüp sayfadaki kadar temiz değildir. Birincisi, <strong>iş fonksiyonu yüzeye bağlıdır</strong>: gümüşün çok kristalli yüzeyinde 4.26 eV, (111) kristal yüzünde 4.74 eV ölçülür; oksit ve kirlilik değeri onda birkaç eV kaydırır. Tablolar bu yüzden anlaşamaz: sodyum için bu sayfa (CRC, çok kristalli yüzey) 2.36, OpenStax 2.46, İngilizce Vikipedi 2.75 eV yazar. İkincisi, oda sıcaklığında (kT ≈ 0.026 eV) Fermi düzeyinin biraz üstünde de elektron bulunur; gerçek akım V₀'da keskin bir köşeyle değil, yumuşak bir kuyrukla söner. Üçüncüsü ve en şaşırtıcısı <strong>temas potansiyelidir</strong>. Voltmetre iki elektrotun Fermi düzeyleri arasındaki farkı okur; elektronun aşması gereken engel ise anodun önündeki vakum düzeyidir. Enerjileri katodun Fermi düzeyinden say: elektron hf kadar yükselir; geciktirici gerilim anodun Fermi düzeyini e|V| yukarı taşır, vakum düzeyi de ondan φ<sub>anot</sub> kadar yukarıdadır. Engeli aşma koşulu hf ≥ e|V| + φ<sub>anot</sub>'tur: katodun φ'si denklemden düşer, eğim yine h/e'dir ama kesişim anodun iş fonksiyonunu verir.",
      formula: "eV<sub>0, ölçülen</sub> = hf − φ<sub>anot</sub>",
      formulaNote: "Geciktirici modda ölçülen V₀ toplayıcı elektrodun iş fonksiyonuna bağlıdır; eşiği ise katot belirler, f₀ = φ(katot)/h. Sayfa temas potansiyelini ihmal eder, bu yüzden kesişimden katodun φ'sini okursun.",
    },
  ],
  lab: {
    intro:
      "Sayfa, Millikan'ın yöntemini bir vakum fototüpünde canlandırır. <strong>Katot metali</strong> menüsünde altı metal (Cs, K, Na, Ca, Zn, Pt), <strong>Dalga boyu λ</strong> kaydırıcısında 120–700 nm, <strong>Hazır çizgi (cıva lambası)</strong> menüsünde yedi Hg çizgisi, ayrıca <strong>Işık şiddeti</strong> (0–100 %) ve <strong>Gerilim V = V<sub>anot</sub> − V<sub>katot</sub></strong> (−5 ile +5 V arası, 0.01 V adım) vardır. <strong>Otomatik tarama</strong> gerilimi +5 V'tan aşağı indirip akımın ilk sıfırlandığı adımı bulur; <strong>V₀ ölçülen</strong>, akımın son aktığı ve ilk kesildiği adımın ortasıdır (± 0.005 V). <strong>Ölçümü kaydet</strong> noktayı V₀–f (Millikan) grafiğine ekler, gerekirse taramayı kendisi yapar; grafiğin altındaki kutular seçili metal için ölçülen h'yi, SI değerinden farkını, kesişimden φ'yi ve f₀'ı yazar. <strong>Temizle</strong> yalnız kayıtlı noktaları siler; <strong>Sıfırla</strong> I–V eğrilerini siler ve gerilimi sıfıra alır, kayıtlı noktalar kalır. Model idealdir: ampermetre gürültüsüz, sıcaklık sıfır, temas potansiyeli yok; iş fonksiyonları yaklaşık tablo değerleridir.",
    experiments: [
      {
        title: "Eşiğin altında parlaklık artarsa ne olur?",
        predict:
          "Sodyum katoda cıva lambasının sarı ve yeşil çizgilerini %100 şiddetle, üstelik anot +5 V ile elektronları çekerken gönderirsen ampermetre ne gösterir? Mavi çizgiyi %1 şiddete kısarsan akım olur mu?",
        do:
          "<strong>Katot metali</strong>: Sodyum. <strong>Hazır çizgi</strong> menüsünden Hg 579.1 nm · sarı'yı seç, <strong>Işık şiddeti</strong>'ni en sağa (100 %), <strong>Gerilim</strong>'i +5.00 V'a getir; Akım I'yı ve Enerji bütçesi notunu oku. Hg 546.1 nm · yeşil'i dene. Sonra Hg 435.8 nm · mavi'yi seç, şiddeti 1 % yap ve akımı +5.00 V'ta ve 0.00 V'ta oku.",
        observe:
          "Sarıda (Foton E = 2.141 eV) ve yeşilde (2.270 eV) Akım I 0 nA, K<sub>max</sub> '0 (eşik altı)', V₀ kuram 'tanımsız (eşik altı)'; bütçe notu 'tek foton elektron koparamaz' der, tüpe foton yağar ama elektron çıkmaz. Mavide yüz kat sönük ışıkla bile akım +5 V'ta 0.104 nA, 0.00 V'ta 0.0882 nA olur; K<sub>max</sub> = 0.485 eV.",
        explain:
          "Eşik dalga boyu λ₀ = hc/φ = 1239.84/2.36 ≈ 525.4 nm (sayfadaki Eşik λ₀ kutusu). Daha uzun dalga boylu her foton 2.36 eV'tan az enerji getirir; şiddet foton sayısını artırır, tek fotonun enerjisini değil. 435.8 nm'lik foton 2.845 eV getirir: 2.36 eV çıkış bedeline gider, kalan 0.485 eV en hızlı elektronun kinetik enerjisi olur. Gerçek bir metalde sıcaklık eşiği biraz yumuşatır; sayfanın modeli sıfır sıcaklıktadır.",
      },
      {
        title: "Şiddet akımı büyütür, durdurma gerilimini değil",
        predict:
          "Işığı dört kat güçlendirirsen durdurma gerilimi ne olur: dört katına mı çıkar, iki katına mı, yoksa aynı mı kalır? Akım ne olur?",
        do:
          "Sayfayı yenile: açılış ayarı sodyum, λ = 400.0 nm. Işık şiddeti'ni 25 % yap. Gerilim 0.00 V'ta ve +5.00 V'ta Akım I'yı oku, sonra <strong>Otomatik tarama</strong>'ya bas ve V₀ ölçülen'i yaz. Şiddeti 100 % yap; gerilimi önce 0.00, sonra +5.00 V'a getirip akımı oku ve taramayı tekrarla.",
        observe:
          "25 % şiddette 3.76 nA (0 V) ve 4.42 nA (+5 V), 100 % şiddette 15.0 ve 17.7 nA: tam dört kat. İki taramada da durum satırı 'akım V = −0.74 V'ta sıfırlandı, V₀ = 0.735 ± 0.005 V' der; V₀ kuram 0.740 V, Fark −0.62 %. I–V grafiğinde iki eğri farklı yükseklikte ama aynı noktada sıfıra iner. Dikkat: tarama V'yi −0.74 V'ta bıraktığı için şiddeti artırdığın an akım yine 0 nA görünür.",
        explain:
          "Sayfadaki şiddet ışık gücüdür; aynı dalga boyunda saniyede gelen foton sayısıyla orantılıdır. Her foton en çok bir elektron koparır, bu yüzden akım şiddetle orantılıdır. En hızlı elektronun enerjisi ise tek fotonun getirdiği hf − φ = 3.100 − 2.36 = 0.740 eV'tur. Fark kutusundaki −0.62 % fizikten değil gerilim adımından gelir: V 0.01 V'luk adımlarla değiştiği için gerçek değer 0.73 ile 0.74 V arasında bir yerdedir ve sayfa ortayı, 0.735 V'u yazar.",
      },
      {
        title: "Beş çizgi, bir doğru: Planck sabitini ölç",
        predict:
          "Sodyumda yalnız birbirine yakın iki çizgiyle h'yi kaç yüzde doğru bulursun? Beş çizgiye çıkınca hata ne kadar küçülür? Kesişimden okunacak φ tablodaki 2.36 eV'a ne kadar yaklaşır?",
        do:
          "<strong>Temizle</strong>'ye bas. Sodyumda Hazır çizgi'den Hg 435.8 nm'yi seçip <strong>Ölçümü kaydet</strong>'e bas (tarama kendiliğinden yapılır), aynısını 404.7 nm için yap; Ölçülen h, Fark (h) ve belirsizliği not et. Sonra 365.0, 312.6 ve 253.7 nm'yi de kaydedip aynı kutuları yeniden oku.",
        observe:
          "V₀ sırasıyla 0.485, 0.705, 1.035, 1.605 ve 2.525 V çıkar. İki yakın çizgiyle h = 6.668×10⁻³⁴ J·s, Fark +0.63 %, belirsizlik ± 1.86 %, kesişimden φ = 2.378 eV. Beş çizgiyle h = 6.618×10⁻³⁴ J·s, Fark −0.12 %, belirsizlik ± 0.18 %: on kat daha iyi. Kesişimden φ = 2.356 eV (tablo ≈ 2.36 eV), Eşik f₀ = 5.704×10¹⁴ Hz (kuram 5.706).",
        explain:
          "Einstein denklemi V₀ = (h/e)f − φ/e eğimi h/e olan bir doğrudur: eğimi e ile çarparsan h'yi, kesişimi −e ile çarparsan φ'yi bulursun. Her V₀ ± 0.005 V'luk bir aralığa yuvarlanmıştır ve eğimin hatası bu yuvarlamanın frekans yayılımına oranıdır. 435.8 ile 404.7 nm arasında yalnız 0.53×10¹⁴ Hz vardır; 253.7 nm'ye uzanınca yayılım 4.9×10¹⁴ Hz'e çıkar ve aynı yuvarlama eğimi çok daha az oynatır.",
      },
      {
        title: "Metali değiştir: eğim aynı, eşik farklı",
        predict:
          "Sezyumda ve çinkoda doğru aynı eğimle mi çıkar? Sodyuma hiçbir şey yaptırmayan sarı ışık sezyumda ne yapar? Morötesi bir çizgi çinkodan her zaman elektron koparır mı?",
        do:
          "Sodyumun beş noktası dururken <strong>Katot metali</strong>'ni Sezyum yap ve 579.1, 546.1, 435.8, 404.7, 365.0 nm'de Ölçümü kaydet'e bas. Sonra Çinko'yu seç; önce 365.0, sonra 312.6 ve 253.7 nm'yi kaydetmeyi dene. Millikan grafiğine ve altındaki listeye bak.",
        observe:
          "Sezyumda sarı çizgi bile V₀ = 0.195 V verir; doğru h = 6.595×10⁻³⁴ J·s (−0.48 %), φ = 1.935 eV, f₀ = 4.702×10¹⁴ Hz. Çinkoda 365.0 nm morötesi olduğu hâlde 'Hiçbir gerilimde akım yok' yazar; 312.6 ve 253.7 nm 0.335 ve 1.255 V verir: h = 6.620×10⁻³⁴ J·s (−0.09 %), φ = 3.628 eV. Üç doğru paraleldir; liste 'Ortak eğim (3 metal, 12 nokta, paralel doğrular) · h = 6.612×10⁻³⁴ J·s (−0.21 %)' der.",
        explain:
          "Eğim h/e evrenseldir; metalin kimliği yalnız kesişimde, yani φ'de saklıdır. Einstein 1905'te tam bunu öngörmüştü. Sayfadaki çinkonun eşiği 341.6 nm'dir; 365.0 nm'lik foton 3.397 eV getirir, 3.63 eV'luk bedeli ödeyemez. Sezyumun eğimi en çok sapar: beş çizgisi yalnız 3.0×10¹⁴ Hz'lik bir aralığa yayılır (sodyumda 4.9×10¹⁴ Hz) ve yuvarlama hataları doğruyu yatıracak biçimde dizilir. Düşük frekanslarda V₀ yukarı yuvarlanır (579.1 nm'de kuram 0.191 V, ölçülen 0.195 V), en yüksek frekansta aşağı (365.0 nm'de 1.447 yerine 1.445 V).",
      },
    ],
  },
  wow: [
    {
      title: "Nobel fotoelektriğe, konuşma göreliliğe",
      body:
        "Einstein 10 Aralık 1922'deki Stockholm törenine katılamadı: o sırada Japonya'daydı, Nobel kayıtlarının deyişiyle İsveç'ten 'çok uzakta'. Nobel konuşmasını yedi ay sonra, 11 Temmuz 1923'te Göteborg'da, İskandinav doğa bilimcileri toplantısında yaptı. Ödülü fotoelektrik yasası getirmişti, gerekçede adı bile geçmeyen kuram ise konuşmanın başlığındaydı: 'Görelilik kuramının temel fikirleri ve sorunları'.",
    },
    {
      title: "Millikan'ın h'si, e'sinin gölgesinde",
      body:
        "Millikan 1916'da h = 6.57×10⁻³⁴ J·s buldu: bugünkü kesin değerden yüzde 0.85 küçük, kendi verdiği yüzde 0.5'lik kesinliğin dışında. Kusurun çoğu eğimde değildi. Ölçtüğü şey h/e'ydi ve h'yi bulmak için eğimi kendi yağ damlası deneyinden gelen e ile çarptı. O e değeri (Nobel konuşmasında 4.774×10⁻¹⁰ esu, yani 1.592×10⁻¹⁹ C), büyük olasılıkla havanın viskozitesi için kullandığı hatalı değer yüzünden bugünkünden yüzde 0.6 küçüktü. Aynı eğimi bugünkü e ile çarparsan 6.61×10⁻³⁴ J·s çıkar ve fark yüzde 0.24'e iner. Nobel'e uzanan iki ölçüm birbirine zincirliydi.",
    },
    {
      title: "Anında değil: 21 attosaniye",
      body:
        "Fotoelektrik olay uzun süre anlık sayıldı; atom ölçeğinde elektron hareketini zamanlayan deneyler sıfır anını ona göre koyuyordu. 2010'da Ferenc Krausz'un da yazarları arasında olduğu bir ekip neon atomlarını 100 eV'luk tek bir aşırı morötesi ışık atımıyla aydınlattı: 2p orbitalinden kopan elektronlar, 2s'den kopanlardan 21 ± 5 attosaniye (21×10⁻¹⁸ s) sonra çıkıyordu. Işık bu sürede 6 nanometre yol alır. Attosaniyelik ışık atımları üreten yöntemler 2023 Nobel Fizik Ödülü'nü Pierre Agostini, Ferenc Krausz ve Anne L'Huillier'e kazandırdı.",
    },
  ],
  worked: {
    title: "İki çizgiden Planck sabiti",
    prompt:
      "Sodyum katotlu bir fototüpte cıva lambasının 404.7 nm'lik mor çizgisi V₀ = 0.705 V, 253.7 nm'lik morötesi çizgisi V₀ = 2.525 V durdurma gerilimi veriyor. Bu iki ölçümden Planck sabitini, iş fonksiyonunu ve eşik dalga boyunu bul; 253.7 nm'de kopan en hızlı elektronun hızını hesapla. (c = 2.9979×10⁸ m/s, e = 1.6022×10⁻¹⁹ C, m<sub>e</sub> = 9.109×10⁻³¹ kg)",
    steps: [
      "Frekanslar, f = c/λ: f₁ = (2.9979×10⁸ m/s) / (404.7×10⁻⁹ m) = 7.408×10¹⁴ Hz ve f₂ = (2.9979×10⁸ m/s) / (253.7×10⁻⁹ m) = 11.817×10¹⁴ Hz. Aradaki fark Δf = 4.409×10¹⁴ Hz.",
      "Einstein denklemi V₀ = (h/e)f − φ/e doğrusaldır; iki noktadan eğim ΔV₀/Δf = (2.525 − 0.705) V / (4.409×10¹⁴ Hz) = 4.128×10⁻¹⁵ V·s. Planck sabiti h = e × eğim = (1.6022×10⁻¹⁹ C)(4.128×10⁻¹⁵ V·s) = 6.614×10⁻³⁴ J·s; C·V = J olduğundan birim J·s çıkar. Kesin değer 6.626×10⁻³⁴ J·s'den yaklaşık yüzde 0.2 düşük.",
      "Bu fark hata mı? Her V₀ ± 0.005 V'luk bir aralığa yuvarlanmıştır; aralıkta düzgün dağılan bir hatanın standart sapması 0.005 V/√3 ≈ 0.0029 V'tur. İki bağımsız hatanın farkı √2 kat büyür: eğimin standart hatası √2 × 0.0029 V / 4.409×10¹⁴ Hz ≈ 9.3×10⁻¹⁸ V·s, yani yüzde 0.22. Sonuç h = (6.614 ± 0.015)×10⁻³⁴ J·s; kesin değer bu aralığın içinde kalır, fark ölçümün kendi belirsizliği kadardır.",
      "İş fonksiyonu: eV₀ = hf − φ ⇒ φ/e = (h/e)f₁ − V₀₁ = (4.128×10⁻¹⁵ V·s)(7.408×10¹⁴ Hz) − 0.705 V = 3.058 V − 0.705 V = 2.353 V, yani φ = 2.353 eV. Eşik: f₀ = (φ/e)/(h/e) = 2.353 V / 4.128×10⁻¹⁵ V·s = 5.700×10¹⁴ Hz ve λ₀ = c/f₀ ≈ 526 nm, yeşil ışık.",
      "En hızlı elektron: ½m<sub>e</sub>v² = eV₀ ⇒ v = √(2eV₀/m<sub>e</sub>) = √(2 × 1.6022×10⁻¹⁹ C × 2.525 V / 9.109×10⁻³¹ kg) ≈ 9.42×10⁵ m/s. Bu, ışık hızının binde 3'ü kadardır; göreli düzeltme gerekmez.",
    ],
    result:
      "İki çizginin durdurma geriliminden h ≈ 6,614 × 10⁻³⁴ J·s, iş fonksiyonu yaklaşık 2,35 eV ve eşik dalga boyu yaklaşık 526 nm bulunur. İki noktadan geçen doğru iki ölçümü de tam karşılar. Doğrusallığı veriye karşı sınamak için başka bir frekansta bağımsız bir gerilim ölçümü gerekir.",
  },
  misconceptions: [
    {
      myth: "Daha parlak ışık elektronları daha hızlı fırlatır.",
      truth:
        "Aynı renkte parlaklığı artırmak saniyede gelen foton sayısını artırır; tek fotonun enerjisi ise yalnız frekansa bağlıdır. Daha çok foton daha çok elektron demektir, daha hızlı elektron değil: sayfada şiddeti 25 %'ten 100 %'e çıkarınca akım tam dört katına çıkar, V₀ ise 0.735 V'ta kalır.",
    },
    {
      myth: "Kopan her elektron hf − φ kinetik enerjisiyle çıkar.",
      truth:
        "hf − φ yalnız en hızlı elektronun, Fermi düzeyinden yola çıkıp hiç enerji kaybetmeden yüzeyi aşanın enerjisidir. Daha derin düzeylerden gelen ya da yolda çarpışıp enerji yitiren elektronlar daha yavaş çıkar. I–V eğrisi bunu gösterir: herkes K<sub>max</sub> ile çıksaydı akım −V₀'a kadar sabit kalıp birden sıfırlanırdı. Sayfada sodyum ve 400 nm ile akım 0 V'taki 7.51 nA'dan −0.37 V'ta, yani V₀'ın yarısında, 3.75 nA'ya iner.",
    },
    {
      myth: "Gerilim yoksa akım da olmaz; elektronları pil iter.",
      truth:
        "Elektronlar metalden kinetik enerjiyle fırlar; anoda varmak için itilmeleri gerekmez. Sayfanın açılış ayarında V = 0.00 V iken ampermetre 7.51 nA gösterir. Pil yalnız toplamayı kolaylaştırır (doyum) ya da elektronları frenler (durdurma).",
    },
    {
      myth: "Fotoelektrik olay, ışığın parçacık olduğunun kesin kanıtıdır.",
      truth:
        "Einstein'ın denklemi kusursuz çalışır, ama tek başına fotonu kanıtlamaz: elektronları kuantumlu, ışığı klasik dalga alan yarı klasik bir hesap da eşiği, gecikmesiz salınımı ve doğrusal V₀–f ilişkisini verir (Lamb ve Scully, 1968). Fizikçileri tarihte ikna eden Compton saçılması oldu; hiçbir klasik ışık kuramının açıklayamadığı kanıt ise 1970'lerin foton korelasyon deneylerinden geldi. 1977'de Kimble, Dagenais ve Mandel, atomların saçtığı ışıkta fotonların aynı anda ikişer gelmekten kaçındığını gösterdi.",
    },
  ],
  glossary: [
    { term: "Fotoelektrik olay", definition: "Işığın bir maddeden, çoğunlukla temiz bir metal yüzeyden elektron koparması; elektron vakuma çıkıyorsa dış fotoemisyon denir." },
    { term: "Foton", definition: "Frekansı f olan ışığın bölünmez enerji paketi; E = hf taşır ve fotoelektrik olayda enerjisinin tamamını tek bir elektrona verir." },
    { term: "İş fonksiyonu (φ)", definition: "Bir elektronu metalin Fermi düzeyinden yüzeyin hemen dışına çıkarmak için gereken en küçük enerji; yalnız metale değil, yüzeyin temizliğine ve kristal yüzüne de bağlıdır." },
    { term: "Eşik frekansı (f₀)", definition: "Fotoemisyonun başladığı en küçük frekans, f<sub>0</sub> = φ/h; eşik dalga boyu λ<sub>0</sub> = hc/φ'den uzun dalgalar tek fotonla elektron koparamaz." },
    { term: "Durdurma gerilimi (V₀)", definition: "En hızlı fotoelektronu da anoda varamadan durduran geciktirici gerilim; eV<sub>0</sub> = K<sub>max</sub> olduğundan volt cinsinden değeri en büyük kinetik enerjiyi eV olarak verir." },
    { term: "Elektronvolt (eV)", definition: "Bir elektronun 1 voltluk potansiyel farkını geçerken kazandığı enerji; 1 eV = 1.602176634×10⁻¹⁹ J." },
    { term: "Doyum akımı", definition: "Hızlandırıcı gerilimde kopan bütün elektronlar toplandığında ulaşılan en büyük fotoakım; ışık şiddetiyle orantılıdır, gerilimle artmaz." },
    { term: "Temas potansiyeli farkı", definition: "İş fonksiyonları farklı iki metal elektriksel olarak bağlandığında aralarındaki boşlukta oluşan iç gerilim, (φ<sub>anot</sub> − φ<sub>katot</sub>)/e; ölçülen V₀–f doğrusunu kaydırır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisansın ikinci yılındaki <strong>Modern Fizik</strong> dersinde kuantum kısmı genellikle kara cisim ışıması ve fotoelektrik olayla başlar; Compton saçılması, Bohr atomu ve de Broglie dalgaları onları izler. Cıva lambası ve fototüple h/e ölçmek, modern fizik laboratuvarlarının klasik deneylerinden biridir. <strong>Kuantum Mekaniği</strong>'nde soğurma bir geçiş olasılığı olarak hesaplanır: zamana bağlı pertürbasyon kuramı ve Fermi'nin altın kuralı eşiğin ve 'bir foton, bir elektron' kuralının nereden geldiğini gösterir; şaşırtıcı biçimde aynı hesap, ışığı klasik dalga alsan bile eşiği verir. <strong>Katıhal Fiziği</strong>'nde iş fonksiyonu Fermi düzeyi, bant yapısı ve yüzeydeki elektrik çift tabakasıyla anlatılır; sezyum atomundan elektron koparmak 3.89 eV isterken sezyum metalinin 1.95 eV ile yetinmesinin nedeni de orada açıklanır.",
      "Fotoelektrik olayın en güçlü torunu <strong>fotoemisyon spektroskopisidir</strong>. Bilinen enerjide X-ışını ya da morötesi fotonlar gönderip kopan elektronların enerjisini ölçersen Einstein'ın denklemi tersine çalışır ve elektronun bağlanma enerjisini verir: E<sub>k</sub> = hν − φ − E<sub>B</sub>. Kai Siegbahn yüksek çözünürlüklü elektron spektroskopisine katkısıyla 1981 Nobel Fizik Ödülü'nü paylaştı; bugün XPS bir yüzeyin hangi elementlerden yapıldığını söyler, açı çözümlü ARPES ise bir kristalin bant yapısını doğrudan ölçer. Aynı fikir <strong>fotoçoğaltıcı tüplerde</strong>, gece görüş cihazlarında ve iç fotoelektrik olay olarak fotodiyotlarda ve güneş hücrelerinde yaşar. Yarıiletkende eşik iş fonksiyonu değil bant aralığıdır: silisyumda 1.12 eV, yani yaklaşık 1100 nm.",
    ],
    topics: [
      "Modern Fizik: Compton saçılması ve de Broglie dalgaları",
      "Kuantum Mekaniği: zamana bağlı pertürbasyon ve Fermi'nin altın kuralı",
      "Katıhal Fiziği: Fermi düzeyi, bant yapısı ve iş fonksiyonu",
      "Fotoemisyon spektroskopisi: XPS, UPS, ARPES",
      "Fotodedektörler, fotoçoğaltıcılar ve güneş hücreleri",
      "Deney verisinde en küçük kareler ve hata analizi",
      "Attosaniye fiziği",
    ],
  },
  quiz: [
    {
      question: "Sodyum katotta 400 nm ışık V₀ = 0.74 V veriyor (φ ≈ 2.36 eV). Şiddeti iki katına çıkarıp dalga boyunu 200 nm'ye indirirsen V₀ yaklaşık kaç volt olur?",
      options: [
        "0.74 V; ne şiddet ne dalga boyu V₀'ı değiştirir",
        "1.48 V; frekans iki katına çıktığı için V₀ da iki katına çıkar",
        "3.84 V; şiddet etkisizdir, fotonun fazladan getirdiği 3.10 eV olduğu gibi V₀'a eklenir",
        "2.96 V; şiddetin ve frekansın etkileri çarpılır",
      ],
      answer: 2,
      explanation:
        "Şiddet V₀'ı etkilemez, frekans etkiler. 200 nm'lik foton 1239.84/200 = 6.20 eV taşır; en büyük kinetik enerji 6.20 − 2.36 = 3.84 eV, yani V₀ = 3.84 V. Frekans iki katına çıkınca V₀ beş kattan fazla büyür, çünkü denklemde sabit bir −φ terimi var: V₀ frekansın doğrusal bir fonksiyonudur ama frekansla orantılı değildir. Sayfada λ'yı 200.0 nm'ye getir: V₀ kuram 3.839 V.",
    },
    {
      question: "Klasik dalga resminde sodyum, 1 mW/m²'lik ışıkta elektron koparmak için yaklaşık 3 saat beklemeliydi. Işığı bin kat sönükleştirirsen (1 µW/m²) klasik kuram ne öngörür, deneyde ne görülür?",
      options: [
        "Klasik süre değişmez, çünkü φ aynıdır; deneyde de hiçbir şey değişmez",
        "Klasik süre bin kat uzar, yaklaşık 140 güne çıkar; deneyde elektronlar yine hemen çıkar, yalnız saniyede bin kat azı",
        "Klasik süre √1000 ≈ 32 kat uzar, çünkü alan genliği şiddetin kareköküdür; deneyde de öyle olur",
        "Klasik süre bin kat uzar; deneyde de elektronlar bin kat geç çıkar, ama aynı hızla",
      ],
      answer: 1,
      explanation:
        "Klasik resimde elektron, atomunun önüne düşen gücü biriktirir: t = φ/(I·πr²), yani bekleme şiddetle ters orantılıdır ve 1.2×10⁴ s, 1.2×10⁷ s'ye, yaklaşık 140 güne çıkar. Karekök tuzağına düşme: biriken enerji genliğin değil, genliğin karesinin, yani şiddetin ölçüsüdür. Deneyde gecikme yoktur; şiddet yalnız saniyede gelen foton, dolayısıyla kopan elektron sayısını belirler.",
    },
    {
      question: "Gerçek bir fototüpte anot ile katot farklı metallerden yapılmış ve aralarında temas potansiyeli farkı var. Ölçülen V₀–f doğrusunda ne değişir?",
      options: [
        "Eğim değişir, kesişim aynı kalır",
        "Kesişim kayar, eğim h/e olarak kalır",
        "Hem eğim hem kesişim değişir",
        "Hiçbir şey değişmez; temas potansiyeli yalnız akımın büyüklüğünü etkiler",
      ],
      answer: 1,
      explanation:
        "Temas potansiyeli her frekansta aynı sabit gerilimi ekler; doğruyu yukarı ya da aşağı öteler ama eğmez. Bu yüzden Planck sabiti güvenle ölçülür, iş fonksiyonu ise yanıltıcı olur: geciktirici modda kesişim anodun iş fonksiyonunu verir, eV₀ = hf − φ(anot). Sayfa bu etkiyi ihmal ettiği için kesişimden katodun φ'sini okursun.",
    },
  ],
  next: [
    { href: "kara-cisim-isimasi.html", title: "Kara Cisim Işıması", why: "h'nin doğduğu yer: Planck 1900'de sıcak cisimlerin tayfını açıklamak için enerjiyi paketlere böldü; Einstein aynı paketi ışığın kendisine taşıdı." },
    { href: "kuantum-mekanigi.html", title: "Kuantum Çift Yarık", why: "Ekrana tek tek düşen elektronlar nokta nokta birikip girişim saçakları çizer: tane ile dalganın aynı deneyde buluştuğu yer." },
    { href: "periyodik-tablo.html", title: "Periyodik Tablo Laboratuvarı", why: "Tabloyu 1. iyonlaşma enerjisine göre renklendir: sezyum atomu 3.89 eV ister, sezyum metali 1.95 eV ile yetinir. Atomdan katıya geçince ne değiştiğini karşılaştır." },
    { href: "atom-orbitalleri.html", title: "Atom Orbitalleri: Hidrojen Benzeri Atomun Kesin Çözümü", why: "Fotoemisyon spektroskopisinin ölçtüğü bağlanma enerjileri kabaca bu orbitallerin enerjileridir; neon deneyindeki 2s ve 2p de onlardandır. s, p ve d bulutlarını üç boyutta incele." },
  ],
  sources: [
    { title: "OpenStax · University Physics Vol. 3, 6.2 Photoelectric Effect", url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect", note: "Klasik fiziğin üç açmazı, Einstein denklemi, eşik frekansı ve çözümlü örnekler (İngilizce, açık ders kitabı). Tablosundaki iş fonksiyonları, ör. Na 2.46 eV, bu sayfadakilerden biraz farklıdır." },
    { title: "NobelPrize.org · 1921 Nobel Fizik Ödülü, tören konuşması", url: "https://www.nobelprize.org/prizes/physics/1921/ceremony-speech/", note: "Svante Arrhenius'un 10 Aralık 1922 konuşması: Hertz'ten Lenard'a fotoelektrik olayın öyküsü, Millikan'ın sınaması ve Einstein'ın törende neden olmadığı. Ödül gerekçesi aynı bölümün 'Facts' sayfasında (İngilizce)." },
    { title: "NobelPrize.org · Robert A. Millikan, Nobel konuşması (1924)", url: "https://www.nobelprize.org/prizes/physics/1923/millikan/lecture/", note: "'The Electron and the Light-Quant from the Experimental Point of View': e ve h ölçümleri Millikan'ın kendi anlatımıyla (İngilizce, PDF)." },
    { title: "Wikipedia · Work function", url: "https://en.wikipedia.org/wiki/Work_function", note: "İş fonksiyonunun yüzeye ve kristal yüzüne bağlılığı, element tablosu ve geciktirici modda neden toplayıcı elektrodun φ'sinin ölçüldüğü (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
