window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["faz-diyagramlari-ve-hal-degisimleri"] = {
  slug: "faz-diyagramlari-ve-hal-degisimleri",
  predict: "Sarı sınır ilerledikçe geride kalan taneciklerin hareket alanı nasıl değişir?",
  transfer: {
    prompt: "İki bardakta da 0 °C’de saf su ve buz var. Aynı hızla ısıtıldıklarında birinin sıcaklığı neden daha uzun süre 0 °C’de kalabilir?",
    answer: "Bardaklardan birinde daha çok buz bulunabilir. Normal basınçta, karışım dengedeyken gelen ısı buzun erimesine gider. Eriyecek buz kütlesi arttıkça bu sıcaklıkta geçen süre de uzar."
  },
  title: "Faz Diyagramları: Gizli Isıdan Üçlü Noktaya",
  field: "Kimya",
  level: "Lise–Lisans",
  minutes: 30,
  tagline:
    "Buz erirken ve su kaynarken termometre neden yerinde sayar, kuru buz neden hiç ıslatmadan kaybolur? Gizli ısı platolarını, basınca bağlı kaynama noktasını ve üçlü noktanın koyduğu sınırı birlikte inceleyin.",
  hook:
    "Ocağın altını sonuna kadar açsan bile 1 atm açık havada kaynayan su 100 °C'yi geçmez; Everest'in tepesinde ise 70,57 °C'de fokurdamaya başlar. Aynı odada bir kalıp buz eriyip su birikintisi bırakırken katı karbondioksit tek damla sıvı oluşturmadan gaza karışır. Enerji aktığı hâlde sıcaklığı kilitleyen ve sıvı fazın var olup olamayacağına karar veren mekanizma nedir?",
  bigIdea:
    "Sabit basınçta hâl değişimi boyunca aktarılan <strong>gizli ısı</strong> moleküllerin ortalama kinetik enerjisini değil aralarındaki etkileşimlerin potansiyel enerjisini değiştirir; hangi fazların dengede kalacağını ve sıvı fazın açılıp açılmayacağını ise sıcaklık ile basıncın çizdiği <strong>faz sınırları</strong> ve <strong>üçlü nokta</strong> belirler.",
  story: [
    "On sekizinci yüzyılın ortasına dek doğa filozofları termometrenin gösterdiği sıcaklıkla ısı miktarını çoğu kez aynı şey sayıyordu: erime noktasına gelmiş buza azıcık daha ısı verilirse tamamının hemen suya dönüşeceği sanılıyordu. 1761–1762 yıllarında Glasgow Üniversitesi'nde hekim ve kimyacı Joseph Black bu varsayımı sınadı. Sıcak bir salona astığı özdeş kaplardan birine 0 °C'de buz, ötekine aynı kütlede soğuk su koyup ısınma ve erime sürelerini ölçtüğünde buzun erirken büyük miktarda ısı çektiğini ama termometrenin hiç kıpırdamadığını gördü; termometreden 'saklanan' bu enerjiye <strong>gizli ısı</strong> (<em>latent heat</em>) adını verdi. 1762 sonbaharında Glasgow'da alet yapımcısı James Watt ile kaynama ve buhar yoğuşması deneyleri yapan Black, buharlaşma gizli ısısının erimeninkinden katbekat büyük olduğunu da ölçtü; bu bulgu Watt'ı buhar makinesinde ayrı yoğuşturucuyu icat etmeye götürdü.",
    "Peki kaynama noktası basınçla neden yükselir de buzun erime noktası çok hafifçe düşer? 1834'te Fransız mühendis Benoît Paul Émile Clapeyron, Sadi Carnot'nun ısı makinesi akıl yürütmesini kalkülüs diline ve <em>P–V</em> diyagramlarına aktararak sıvı–buhar geçişi üzerinde sonsuz küçük tersinir bir çevrim kurdu ve buhar basıncı eğrisinin eğimini (<em>dP/dT</em>) doğrudan gizli ısı ile hacim değişimine bağladı. 1850'de Alman fizikçi Rudolf Clausius, kalori kuramını bırakıp bu bağıntıyı enerjinin korunumu ve termodinamiğin ikinci yasası üzerinden yeniden türetti; buharı ideal gaz sayarak bugün <strong>Clausius–Clapeyron denklemi</strong> dediğimiz üstel buhar basıncı yasasını yazdı. Aynı yıllarda (1849–1850) James Thomson bu denklemden buzun basınç altında daha düşük sıcaklıkta erimesi gerektiğini öngördü, kardeşi William Thomson (Lord Kelvin) ise Glasgow'da yaptığı basınç hücresi deneyiyle bu binde yedilik düşüşü doğruladı.",
    "Ayrı ayrı erime, kaynama ve süblimleşme eğrilerinin tek bir <strong>faz diyagramı</strong> haritasında birleşmesi için iki sınır taşı daha gerekiyordu. 1869'da Thomas Andrews kalın cam kılcallarda sıkıştırdığı karbondioksidin yaklaşık 31 °C üzerinde ne kadar basınç uygulanırsa uygulansın sıvılaşmadığını, sıvı ile gazın menisküs kaybolarak sürekli biçimde birleştiğini gösterip <strong>kritik noktayı</strong> tanımladı. 1875–1878 arasında Amerikalı kuramsal fizikçi J. Willard Gibbs, heterojen dengeler üzerine büyük incelemesinde <strong>kimyasal potansiyeli</strong> tanımladı ve <em>F = C − P + 2</em> biçimindeki <strong>faz kuralını</strong> kanıtladı. Saf bir maddede (<em>C</em> = 1) iki faz bir eğri boyunca dengede kalabilirken (<em>F</em> = 1), katı, sıvı ve gazın üçü birden yalnızca serbestlik derecesinin sıfırlandığı (<em>F</em> = 0) tek bir <strong>üçlü noktada</strong> buluşabiliyordu.",
  ],
  core: [
    {
      heading: "Duyulur ısı ve gizli ısı platoları",
      body:
        "Tek fazlı bir bölgede (yalnız buz, yalnız sıvı su veya yalnız buhar) sisteme aktarılan <strong>duyulur ısı</strong> moleküllerin öteleme, dönme ve titreşim kinetik enerjisini büyütür; sıcaklık <em>dT/dQ = 1/(mc)</em> eğimiyle yükselir. Sabit basınçta erime ya da kaynama sınırına varıldığında ise termometre kilitlenir: aktarılan <strong>gizli ısı</strong> sıcaklığı artırmak yerine moleküller arası çekimleri gevşetmeye ve koparmaya, yani potansiyel enerjiye (kaynamada ayrıca atmosfere karşı <em>PΔV</em> genleşme işine) gider. Suda erime sırasında hidrojen bağı ağının yalnız küçük bir kesri kopup moleküller birbirinin üzerinden kayabilir hâle gelirken kaynamada moleküller birbirinden neredeyse tümüyle ayrılır. Bu yüzden 1 atm'de Δ<em>H</em><sub>buharlaşma</sub> (2257 J/g), Δ<em>H</em><sub>erime</sub> (333,55 J/g) değerinin 6,77 katıdır; sabit güçte (<em>Q = P·t</em>) kütle ve ısıtıcı gücü ne seçilirse seçilsin kaynama platosu erimenin 6,77 katı sürer.",
      formula: "Q<sub>duyulur</sub> = m·c·ΔT &nbsp;·&nbsp; Q<sub>gizli</sub> = m·ΔH",
      formulaNote:
        "Sabit P gücünde geçen süre t = Q/P olur; iki platonun oranında m ve P sadeleşerek ΔH<sub>buh</sub>/ΔH<sub>erime</sub> = 2257 / 333,55 ≈ 6,77 sabitini bırakır.",
    },
    {
      heading: "Clapeyron eğimi ve suyun yoğunluk anomalisi",
      body:
        "İki faz (α ve β) bir sınır eğrisi boyunca dengedeyken molar Gibbs enerjileri, yani <strong>kimyasal potansiyelleri</strong> eşittir: <em>μ</em><sub>α</sub>(<em>T, P</em>) = <em>μ</em><sub>β</sub>(<em>T, P</em>). Sınır üzerinde kalacak biçimde sonsuz küçük bir (<em>dT, dP</em>) adımı atıldığında <em>dμ</em><sub>α</sub> = <em>dμ</em><sub>β</sub> korunur; <em>dμ = −S</em><sub>m</sub><em>dT + V</em><sub>m</sub><em>dP</em> temel bağıntısı yerine yazılınca (<em>V</em><sub>β</sub> − <em>V</em><sub>α</sub>)<em>dP</em> = (<em>S</em><sub>β</sub> − <em>S</em><sub>α</sub>)<em>dT</em> çıkar. Sabit <em>T</em> ve <em>P</em>'deki tersinir geçişte Δ<em>G</em><sub>m</sub> = Δ<em>H</em><sub>m</sub> − <em>T</em>Δ<em>S</em><sub>m</sub> = 0 olduğundan Δ<em>S</em><sub>m</sub> = Δ<em>H</em><sub>m</sub>/<em>T</em> konur ve hiçbir yaklaşım içermeyen tam <strong>Clapeyron denklemi</strong> elde edilir. Erime ısı aldığı (Δ<em>H</em><sub>erime</sub> &gt; 0) ve <em>T</em> &gt; 0 olduğu için katı–sıvı eğrisinin işaretini yalnızca Δ<em>V</em><sub>erime</sub> = <em>V</em><sub>sıvı</sub> − <em>V</em><sub>katı</sub> belirler. CO<sub>2</sub> dâhil çoğu maddede katı daha sıkı paketlenir (Δ<em>V</em><sub>erime</sub> &gt; 0, eğim +5048 kPa/K); olağan hekzagonal buz (buz Ih) ise açık hidrojen bağı kafesi yüzünden erirken büzülür (Δ<em>V</em><sub>erime</sub> = −1,634 cm³/mol &lt; 0) ve suyun erime eğrisi sola yatar (−13 463 kPa/K). Model sınırı: yaklaşık 200 MPa üzerinde sudan yoğun yüksek basınç buz polimorfları (buz III, V, VI, VII) oluştuğunda eğim yeniden pozitife döner.",
      formula: "dP/dT = ΔS<sub>m</sub> / ΔV<sub>m</sub> = ΔH<sub>m</sub> / (T·ΔV<sub>m</sub>)",
      formulaNote:
        "T kelvin cinsinden mutlak sıcaklıktır. SI birimlerinde ΔH<sub>m</sub> (J/mol), T (K) ve ΔV<sub>m</sub> (m³/mol) yazıldığında dP/dT doğrudan Pa/K verir.",
    },
    {
      heading: "Clausius–Clapeyron ve basınca bağlı kaynama",
      body:
        "Sıvı–gaz ya da katı–gaz dengesinde kritik noktadan yeterince uzaktayken gazın molar hacmi yoğun fazın yanında çok büyüktür (100 °C ve 1 atm'de su buharı sıvı sudan yaklaşık 1600 kat geniş yer kaplar); böylece Δ<em>V</em><sub>m</sub> ≈ <em>V</em><sub>gaz</sub> alınır. Buhar ideal gaz (<em>V</em><sub>gaz</sub> = <em>RT/P</em>) kabul edilip değişkenlerine ayrıldığında <em>dP/P</em> = (Δ<em>H</em><sub>vap</sub>/<em>R</em>)·<em>dT/T</em><sup>2</sup> diferansiyel denklemi doğar; Δ<em>H</em><sub>vap</sub> sabit sayılarak (<em>T</em><sub>0</sub>, <em>P</em><sub>0</sub>) referansından integre edildiğinde üstel buhar basıncı eğrisi bulunur. Sıvı her sıcaklıkta yüzeyinden buharlaşır; ancak sıvının içinden kabarcıkların büyüyüp yükselebildiği <strong>kaynama</strong>, ancak <em>P</em><sub>buhar</sub>(<em>T</em>) = <em>P</em><sub>dış</sub> eşitliği sağlandığında başlar. Dürüst model sınırı: gerçekte Δ<em>H</em><sub>vap</sub> sıcaklıkla azalır (suda 0 °C'de ~45,05 kJ/mol iken 100 °C'de 40,65 kJ/mol olur ve kritik noktada sıfırlanır) ve yüksek basınçta buhar ideallikten sapar. Bu nedenle ikinci bölümdeki tek sabitli denklem <em>T</em><sub>0</sub> çevresinde en doğrudur; üçüncü bölümdeki faz haritası ise kritik noktaya dek uzanabilmek için üç noktalı Kirchhoff–Rankine eğrisini kullanır.",
      formula: "ln(P / P<sub>0</sub>) = −(ΔH<sub>vap</sub> / R)·(1/T − 1/T<sub>0</sub>)",
      formulaNote:
        "R = 8,3145 J/(mol·K); T ve T<sub>0</sub> kelvin birimindedir. Kaynama noktasındaki yerel eğim: dP/dT = P·ΔH<sub>vap</sub> / (R·T²).",
    },
    {
      heading: "Gibbs faz kuralı, üçlü nokta ve kritik nokta",
      body:
        "Tek bileşenli saf bir maddede (<em>C</em> = 1) Gibbs faz kuralı <em>F = C − P + 2 = 3 − P</em> bağımsız yoğun değişken sayısını verir. Tek faz bölgesinde (<em>P</em> = 1) <em>F</em> = 2'dir: sıcaklık ve basınç birbirinden bağımsız değiştirilebilir. İki faz sınırında (<em>P</em> = 2) <em>F</em> = 1 kalır: dış basıncı seçtiğin anda kaynama veya erime sıcaklığı kilitlenir. Katı, sıvı ve gazın birlikte dengede durabildiği <strong>üçlü noktada</strong> (<em>P</em> = 3) ise <em>F</em> = 0 olur; nokta hem sıcaklıkta hem basınçta doğa sabiti gibi çivilidir (H<sub>2</sub>O için 0,01 °C ve 0,612 kPa; CO<sub>2</sub> için −56,56 °C ve 518 kPa). Sıvı bölgesi üçlü nokta basıncının üstünde yer aldığından <em>P</em> &lt; <em>P</em><sub>üç</sub> izobarlarında sıvı faz hiç oluşamaz ve katı doğrudan gaza <strong>süblimleşir</strong>. Sıvı–gaz eğrisi boyunca yukarı çıkıldığında ise sıcak sıvı genleşir, sıkışan buhar yoğunlaşır ve <strong>kritik noktada</strong> (<em>T</em><sub>kr</sub>, <em>P</em><sub>kr</sub>) iki yoğunluk eşitlenerek faz sınırı biter; <em>T</em> ≥ <em>T</em><sub>kr</sub> ve <em>P</em> ≥ <em>P</em><sub>kr</sub> bölgesinde <strong>süperkritik akışkan</strong> yer alır.",
      formula: "F = C − P + 2 = 3 − P &nbsp;(saf madde, C = 1)",
      formulaNote:
        "Formüldeki P dengedeki faz sayısıdır (basınçla karıştırılmamalıdır): F = 2 yüzey, F = 1 sınır eğrisi, F = 0 üçlü nokta.",
    },
  ],
  lab: {
    intro:
      "<a href='#erime-buharlasma-atolyesi'>Erime ve süblimleşme tahmin atölyesinde</a> 100 g buzun erime ile kaynama sürelerine ve 1 atm'deki katı CO<sub>2</sub>'nin davranışına ilişkin iki tahminini gerekçenle kaydet; karşılaştırma ekranındaki düğmeler seni doğrudan ilgili deney ayarlarına taşır. Sayfa üç etkileşimli bölümden oluşur: <strong>Sabit güçte ısınma eğrisi ve gizli ısı</strong> bölümünde kütleyi, gücü ve eklenen ısıyı değiştirerek 0 °C ve 100 °C platolarını; <strong>Clausius–Clapeyron ve basınca bağlı kaynama noktası</strong> bölümünde 20–200 kPa aralığında su ve etanolün kaynama sıcaklıklarını; <strong>Su ve karbondioksit faz diyagramları</strong> bölümünde ise logaritmik basınç ekseninde üçlü noktayı, süblimleşmeyi ve süperkritik geçişi ölçebilirsin.",
    experiments: [
      {
        title: "Kaynama platosu neden erimenin 6,77 katı sürer?",
        predict:
          "100 g buzu 0 °C'de tamamen eritmek mi yoksa 100 °C'deki suyu tamamen buharlaştırmak mı daha uzun sürer? Kütleyi 250 g'a ya da ısıtıcı gücünü 1000 W'a çıkardığında iki platonun süre oranı değişir mi?",
        do:
          "Sabit güçte ısınma eğrisi bölümünde varsayılan ayarlarda (<strong>Su / buz kütlesi</strong> 100 g, <strong>Sabit ısıtıcı gücü</strong> 500 W) <strong>Eklenen ısı Q</strong> sürgüsünü önce 20 kJ, sonra 150 kJ değerine çekip okumaları not et. Ardından kütleyi 250 g yap; sonra <strong>Başlangıç değerleri</strong>'ne basıp gücü 1000 W'a çıkar.",
        observe:
          "100 g ve 500 W'ta Q = 20 kJ iken sıcaklık 0 °C (273,15 K) ve <strong>Kütle payları</strong> % 52,6 buz · % 47,4 sıvı; Q = 150 kJ iken 100 °C (373,15 K), 300 s ve % 68,7 sıvı · % 31,3 buhar okunur. <strong>Erime platosu (0 °C)</strong> 33,36 kJ · 66,71 s, <strong>Kaynama platosu (100 °C)</strong> 225,7 kJ · 451,4 s (6,77 kat) gösterir. 250 g'da platolar 83,39 kJ · 166,78 s ve 564,25 kJ · 1128,5 s olur; 100 g ve 1000 W'ta süreler 33,36 s ve 225,7 s'ye iner ama 6,77 kat oranı hiç değişmez.",
        explain:
          "Erimede hidrojen bağları yalnızca kısmen gevşerken kaynamada moleküller birbirinden neredeyse tamamen koparılır. Kütleyi veya gücü değiştirmek Q = m·ΔH ve t = Q/P büyüklüklerini her iki platoda aynı çarpanla ölçeklediği için 2257 / 333,55 ≈ 6,77 oranı sabit kalır.",
      },
      {
        title: "Everest zirvesinden yüksek basınca kaynama noktası",
        predict:
          "Dış basınç 101,33 kPa yerine Everest zirvesindeki 33 kPa ya da basınçlı kaptaki 200 kPa olduğunda suyun kaynama sıcaklığı eşit adımlarla mı kayar? 80 kPa basınç ve 90 °C sıcaklıkta su mu kaynar, etanol mü?",
        do:
          "Clausius–Clapeyron bölümünde <strong>Sıvı türü</strong> Su iken varsayılan P = 80 kPa ve T = 90 °C okumalarını incele; sonra <strong>Ortam dış basıncı P</strong> sürgüsünü sırasıyla 33 kPa ve 200 kPa yap. Ardından P = 80 kPa ve T = 90 °C'ye dönüp <strong>Sıvı türü</strong> menüsünden Etanol'ü seç.",
        observe:
          "Su için kaynama sıcaklığı 80 kPa'da 93,39 °C (366,54 K, kayma −6,61 K, eğim 2,91 kPa/K), 33 kPa'da 70,57 °C (−29,43 K, eğim 1,37 kPa/K), 200 kPa'da 120,43 °C (+20,43 K, eğim 6,31 kPa/K) olur. 90 °C'de suyun buhar basıncı 70,64 kPa (0,7 atm) kaldığından 80 kPa altında yalnız yüzeyden buharlaşır; etanol ise 80 kPa'da 72,17 °C'de kaynar ve 90 °C'de 154,72 kPa (1,53 atm) buhar basıncıyla kaynama eşiğini çoktan aşmıştır.",
        explain:
          "Buhar basıncı sıcaklıkla üstel arttığı için dP/dT eğimi düşük basınçta yatık (1,37 kPa/K), yüksek basınçta diktir (6,31 kPa/K); bu yüzden yüksek irtifadaki basınç düşüşü kaynama sıcaklığını çok daha sert aşağı çeker. Etanolün moleküller arası çekimi daha zayıf olduğundan eğrisi her sıcaklıkta suyun üstünde seyreder.",
      },
      {
        title: "Kuru buz neden ıslatmaz, sıvı CO₂ ne zaman görünür?",
        predict:
          "1 atm açık havada süblimleşen CO₂'yi sıvı hâlde görmek için yalnızca sıcaklığı değiştirmek yeter mi, yoksa önce basıncı mı artırmak gerekir? Basıncı kritik noktanın da üstüne çıkarırsan kaynama sınırı kalır mı?",
        do:
          "Faz diyagramları bölümünde <strong>İncelenen madde</strong> olarak Karbondioksit (CO₂ · üçlü nokta 518 kPa) seç. <strong>Basınç rejimi (izobarik yol)</strong> menüsünde sırasıyla <strong>1 atm açık hava (101,325 kPa)</strong>, <strong>CO₂ üçlü nokta üstü (1000 kPa ≈ 9,87 atm)</strong> (ardından <strong>İncelenen sıcaklık T</strong> sürgüsünü −50 °C yap) ve <strong>CO₂ kritik üstü (9000 kPa)</strong> rejimlerini dene.",
        observe:
          "1 atm'de <strong>Seçili P’de sınır geçişleri</strong> Süblimleşme −78,5 °C (sıvı faz yok) ve izobarik yol Katı → Gaz (buhar) (Süblimleşme −78,5 °C) verir. 1000 kPa'da Erime −56,46 °C · Kaynama −39,83 °C aralığı açılır ve −50 °C'de Sıvı (−50 °C · 1000 kPa) okunur. 9000 kPa'da ise kaynama kaybolur: Erime −54,88 °C · Kritik üstü (30,98 °C üstü süperkritik) ve Katı → Sıkıştırılmış sıvı → Süperkritik akışkan (Erime −54,9 °C, Süperkritik geçiş 31 °C) görülür.",
        explain:
          "Sıvı faz yalnız üçlü nokta basıncının (518 kPa) üzerinde var olabilir; 1 atm izobarı sıvı kamasının altından geçtiği için kuru buz ıslatmadan gaza geçer. Kritik basıncın (7377 kPa) üzerindeki 9000 kPa rejiminde ise sıvı–gaz eğrisi artık sonlandığından 30,98 °C geçilirken kaynama olmadan sürekli geçiş yaşanır.",
      },
      {
        title: "Suyu erimeden süblimleştirmek ve negatif erime eğimi",
        predict:
          "Kuru buzun açık havada yaptığı doğrudan katı→gaz geçişini su hangi basınç bölgesinde yapar? Basınç 25 000 kPa düzeyine çıktığında buzun erime sıcaklığı CO₂ gibi yükselir mi, yoksa düşer mi?",
        do:
          "Faz diyagramları bölümünde <strong>İncelenen madde</strong>'yi Su (H₂O · üçlü nokta 0,612 kPa) yap. <strong>Basınç rejimi</strong> menüsünden önce <strong>Düşük vakum / liyofilizasyon (0,20 kPa)</strong>, ardından <strong>H₂O kritik üstü (25 000 kPa)</strong> seçeneğini belirleyip eğim ve sınır okumalarını karşılaştır.",
        observe:
          "0,20 kPa vakumda sıvı su bölgesi kapanır; <strong>Seçili P’de sınır geçişleri</strong> Süblimleşme −12,93 °C (sıvı faz yok) ve <strong>−80 → +40 °C izobarik yol</strong> Katı → Gaz (buhar) (Süblimleşme −12,9 °C) gösterir. 25 000 kPa'da ise <strong>Erime eğrisi eğimi dP/dT</strong> −13 463 kPa/K · negatif (buz sudan hafif) okunur ve erime sınırı 0,01 °C'den −1,85 °C'ye düşer.",
        explain:
          "Basınç suyun üçlü noktasının (0,612 kPa) altına indirildiğinde buz erimeden buharlaşır; gıda ve aşıların dondurularak kurutulması bu ilkeyle çalışır. Yüksek basınçta ise buz erirken hacim küçüldüğü (ΔV<sub>erime</sub> &lt; 0) için Clapeyron eğimi negatiftir ve basınç artışı erime noktasını aşağı çeker.",
      },
    ],
  },
  wow: [
    {
      title: "Buz pateninin basıncı buzu eritmeye tek başına yetmez",
      body:
        "Uzun süre buz pateninin kayganlığı yalnız bıçağın uyguladığı basıncın buzu eritmesiyle açıklandı; oysa Clapeyron eğimi sayıyı ele verir. 75 kg'lık bir patencinin ağırlığı (735,75 N) 1,5 cm²'lik tek bir bıçak izine bindiğinde ek basınç ΔP = 4905 kPa (4,91 MPa) olur; suyun −13 463 kPa/K eğimiyle bu basınç erime noktasını yalnızca −0,36 K düşürür. −5 °C'deki bir pist buzunu yalnız basınçla eritmek için 67 450 kPa (67,45 MPa) gerekirdi; gerçekte kayganlığı belirleyen başlıca etkenler sürtünme ısınması ve buz yüzeyindeki moleküler yarı-sıvı katmandır.",
    },
    {
      title: "Kelvin ölçeğinin eski çıpası ve 0,01 derecelik fark",
      body:
        "Saf suyun üçlü noktası F = 0 serbestlik derecesiyle tam 0,01 °C (273,16 K) ve 0,611657 kPa değerine kilitlendiği için 1954'ten 2019 SI yeniden tanımına (Boltzmann sabitinin sabitlenmesine) kadar 1 kelvin bu sıcaklığın 1/273,16'sı olarak tanımlandı. Günlük 0 °C donma noktasının bundan 0,01 K düşük olmasının iki ayrı payı vardır: basıncın 0,612 kPa'dan 101,325 kPa'ya çıkması saf suyun erime noktasını −0,0075 K kaydırarak 0,0025 °C'ye indirir, açık havada suda çözünen gazlar da kalan yaklaşık −0,0025 K'lik donma alçalmasını ekler.",
    },
    {
      title: "Süperkritik CO₂ ile çözücü kalıntısız kafeinsiz kahve",
      body:
        "Karbondioksidin kritik noktası (30,98 °C ve 7377 kPa) ısıya duyarlı organik molekülleri bozmayacak kadar ılımlıdır. Sayfadaki 9000 kPa kritik üstü rejimde 35–40 °C'ye getirilen süperkritik CO₂, gaz gibi gözeneklerin içine hızla yayılırken sıvı yoğunluğuyla ham kahve çekirdeklerindeki kafeini seçici olarak çözer; ardından basınç 1 atm'ye düşürüldüğünde CO₂ hiçbir toksik çözücü kalıntısı bırakmadan gaza dönüşüp uçup gider.",
    },
  ],
  worked: {
    title: "Düdüklü tencerede buhar basıncı, kaynama noktası ve Clapeyron eğimi",
    prompt:
      "Emniyet valfi P = 170 kPa mutlak basınca ayarlı bir düdüklü tencerede saf su ısıtılıyor (ΔH<sub>vap</sub> = 40,65 kJ/mol, R = 8,3145 J/(mol·K); P₀ = 101,325 kPa için T₀ = 373,15 K). (a) Su 90 °C sıcaklıktayken denge buhar basıncını bulup kaynamanın başlayıp başlamadığını belirle. (b) Tenceredeki kaynama sıcaklığını ve kaynama noktasındaki dP/dT eğimini hesaplayıp sayfadaki okumalarla karşılaştır.",
    steps: [
      "Önce ΔH<sub>vap</sub>/R oranını birim tutarlılığıyla hesapla: 40 650 J/mol ÷ 8,3145 J/(mol·K) = 4889,07 K. 90 °C için mutlak sıcaklık T = 90 + 273,15 = 363,15 K olur.",
      "(a) 90 °C'de üstel terimi bul: −(ΔH<sub>vap</sub>/R)·(1/T − 1/T₀) = −4889,07 K × (1/363,15 K − 1/373,15 K) = −4889,07 × 7,380 × 10⁻⁵ = −0,3608. Buradan P<sub>buhar</sub> = 101,325 kPa × e<sup>−0,3608</sup> = 70,64 kPa (0,7 atm) çıkar; 70,64 kPa &lt; 170 kPa olduğundan kabarcık oluşamaz, su yalnızca yüzeyden buharlaşır.",
      "(b) Kaynama anında P<sub>buhar</sub>(T<sub>kay</sub>) = 170 kPa eşitliğini T<sub>kay</sub> için çöz: 1/T<sub>kay</sub> = 1/T₀ − (R/ΔH<sub>vap</sub>)·ln(P/P₀) = 1/373,15 K − ln(170 / 101,325) / 4889,07 K = 2,6799 × 10⁻³ − 1,0584 × 10⁻⁴ = 2,5740 × 10⁻³ K⁻¹.",
      "Tersini alıp santigrada çevir: T<sub>kay</sub> = 388,49 K = 115,34 °C (1 atm'e göre +15,34 K kayma). Bu noktadaki eğim dP/dT = P·ΔH<sub>vap</sub>/(R·T<sub>kay</sub>²) = (170 kPa × 4889,07 K) / (388,49 K)² = 5,51 kPa/K bulunur.",
      "Sayfada doğrula: Clausius–Clapeyron bölümünde Su seçiliyken Ortam dış basıncı P sürgüsünü 170 kPa, Buhar basıncı için sıcaklık T sürgüsünü 90 °C yap; kartlar tam olarak 115,34 °C, 388,49 K, +15,34 K, 70,64 kPa (0,7 atm) ve 5,51 kPa/K değerlerini gösterir.",
    ],
    result:
      "90 °C’de suyun buhar basıncı 70,64 kPa’dır. 170 kPa mutlak basınç altındaki suyun kaynaması için buhar basıncının da 170 kPa’a ulaşması gerekir. Modelde bu eşleşme yaklaşık 115,34 °C’de görülür. Grafiği okurken karşılaştırılan iki basıncın da mutlak basınç olmasına dikkat et.",
  },
  misconceptions: [
    {
      myth: "Su kaynamaya başladıktan sonra ocağı daha çok açarsak suyun sıcaklığı 100 °C'nin üstüne çıkar ve yemek daha çabuk pişer.",
      truth:
        "1 atm açık bir tencerede kaynayan saf suyun sıcaklığı faz geçişi tamamlanana dek 100 °C'de sabit kalır; gücü 500 W'tan 1000 W'a çıkarmak sıcaklığı değil buharlaşma hızını iki katına çıkarır (100 g su için plato süresi 451,4 saniyeden 225,7 saniyeye iner). Pişirme sıcaklığını yükseltmenin yolu gücü değil, kapalı kapla dış basıncı artırmaktır.",
    },
    {
      myth: "Sıvılar yalnızca kaynama sıcaklığına ulaştığında buharlaşır; kaynama noktasının altında buhar oluşmaz.",
      truth:
        "Yüzeyden buharlaşma her sıcaklıkta devam eder; örneğin 90 °C'deki su 70,64 kPa denge buhar basıncı üretir ve açık bir kapta buhar havaya karıştıkça sıvı eksilir. Kaynama sıcaklığı, buhar basıncının dış basınca eşitlenerek sıvının yalnızca üst yüzeyinden değil tüm hacminden kabarcıklarla gaz fazına geçebildiği eşiktir.",
    },
    {
      myth: "Süblimleşme yalnız kuru buz, iyot ve naftalin gibi birkaç özel maddeye özgüdür; buz ısıtılırsa her koşulda önce erir.",
      truth:
        "Her saf katı, kendi üçlü nokta basıncının altında ısıtıldığında sıvı faz oluşturmadan doğrudan gaza geçer. Kuru buzun farkı üçlü noktasının (518 kPa) 1 atm'nin üstünde bulunmasıdır; su da 0,612 kPa'nın altına indirildiğinde (örneğin sayfadaki 0,20 kPa vakum rejiminde −12,93 °C'de) tıpkı kuru buz gibi erimeden süblimleşir.",
    },
  ],
  glossary: [
    {
      term: "Gizli ısı (ΔH)",
      definition:
        "Sabit basınçta bir maddenin sıcaklığı değişmeden bir fazdan ötekine geçmesi için birim kütleye veya mole aktarılması gereken entalpi.",
    },
    {
      term: "Duyulur ısı",
      definition:
        "Tek fazlı bir maddenin sıcaklığını ΔT kadar değiştiren ve Q = m·c·ΔT bağıntısıyla hesaplanan ısı enerjisi.",
    },
    {
      term: "Denge buhar basıncı",
      definition:
        "Kapalı bir kapta belirli bir sıcaklıkta buharlaşma ile yoğuşma hızlarının eşitlendiği anda buharın uyguladığı basınç.",
    },
    {
      term: "Üçlü nokta",
      definition:
        "Saf bir maddenin katı, sıvı ve gaz fazlarının birlikte dengede bulunabildiği, serbestlik derecesi sıfır (F = 0) olan tek (T, P) noktası.",
    },
    {
      term: "Kritik nokta",
      definition:
        "Sıvı ve gaz yoğunluklarının eşitlenip buharlaşma gizli ısısının sıfırlandığı, sıvı–gaz sınır eğrisinin sonlandığı uç nokta.",
    },
    {
      term: "Süperkritik akışkan",
      definition:
        "Kritik sıcaklık ve kritik basıncın üzerinde oluşan, sıvı benzeri çözücü yoğunluğu ile gaz benzeri yayınırlığı birleştiren tek faz.",
    },
    {
      term: "Süblimleşme",
      definition:
        "Üçlü nokta basıncının altındaki koşullarda katı fazın sıvı ara faz oluşturmadan doğrudan gaz fazına geçmesi.",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede ısınma eğrisi ve faz haritası ayrı şemalar olarak okunur; <strong>Genel Kimya</strong>'dan sonra <strong>Fizikokimya</strong> (Kimyasal Termodinamik) dersinde ikisi tek bir yüzeyin kesitlerine dönüşür: her fazın molar Gibbs enerjisi <em>G</em><sub>m</sub>(<em>T, P</em>) bir yüzeydir ve her noktada en altta kalan yüzey kararlı fazı belirler. İki yüzeyin kesişme çizgisi faz sınırını, eğim farkları gizli ısıyı (Δ<em>S</em><sub>m</sub> = −Δ(∂<em>G</em><sub>m</sub>/∂<em>T</em>)<sub>P</sub>) ve hacim sıçramasını (Δ<em>V</em><sub>m</sub> = Δ(∂<em>G</em><sub>m</sub>/∂<em>P</em>)<sub>T</sub>) verir. Üçüncü bölümdeki Kirchhoff–Rankine denkleminin yanına yüksek basınçlarda gerçek gaz sapmasını hesaba katan <strong>fügasite</strong> ile mühendislikte standart olan Antoine ve Wagner buhar basıncı denklemleri eklenir.",
      "Bileşen sayısı birden fazlaya (<em>C</em> ≥ 2) çıktığında Gibbs faz kuralı yeni bir boyut açar: <strong>Malzeme Bilimi</strong> derslerinde alaşımların ve seramiklerin sıcaklık–bileşim (<em>T–x</em>) diyagramları, ötektik ve peritektik dönüşümleri ile yüksek basınçtaki katı–katı polimorfları (buz II–VII, grafit–elmas, demir fazları) bu temelin üzerine kurulur. <strong>Kimya Mühendisliği Termodinamiği</strong> dersinde ikili ve çoklu buhar–sıvı dengeleri damıtma ve süperkritik ekstraksiyon tasarımını yönlendirir; <strong>İstatistiksel Fizik</strong> ise gizli ısısı olan birinci mertebe geçişlerle kritik noktadaki sürekli (ikinci mertebe) geçişleri ve evrensel kritik üsleri mikroskobik etkileşimlerden açıklar.",
    ],
    topics: [
      "Kimyasal potansiyel ve Gibbs yüzeyleri",
      "Clapeyron ve Antoine–Wagner denklemleri",
      "Fügasite ve gerçek akışkanlar",
      "İkili T–x ve ötektik faz diyagramları",
      "Katı polimorfları ve yüksek basınç fiziği",
      "Kritik olgular ve ikinci mertebe geçişler",
    ],
  },
  quiz: [
    {
      question:
        "1 atm sabit basınçta 100 g yerine 200 g saf buz örneği, 500 W yerine 1000 W sabit güçle ısıtılırsa 0 °C erime ve 100 °C kaynama platolarının süreleri ile birbirine oranı nasıl değişir?",
      options: [
        "Her iki platonun süresi dört katına çıkar; kaynama/erime oranı 6,77 kalır",
        "Kütle ve güç birlikte iki katına çıktığından plato süreleri (66,71 s ve 451,4 s) ve 6,77 oranı değişmez",
        "Gereken gizli ısı iki katına çıktığı için kaynama/erime süre oranı 6,77'den 13,53'e yükselir",
        "Isıtıcı gücü iki katına çıktığı için her iki platonun süresi yarıya iner; oran 3,38 olur",
      ],
      answer: 1,
      explanation:
        "Plato süresi t = m·ΔH / P bağıntısıyla verilir. Kütle m ve güç P aynı anda iki katına çıkarıldığında 2 çarpanları sadeleşir: erime 66 710 J / 1000 W = 66,71 s, kaynama 451 400 J / 1000 W = 451,4 s kalır; oran da yalnızca ΔH<sub>buh</sub>/ΔH<sub>erime</sub> = 6,77 değerine bağlıdır.",
    },
    {
      question:
        "Saf bir X maddesinin katı yoğunluğu 0,92 g/cm³, sıvı yoğunluğu 1,05 g/cm³ ve üçlü noktası (−20 °C; 300 kPa) olarak ölçülüyor. 1 atm (101,33 kPa) açık havada −50 °C'den +20 °C'ye ısıtılan katı X ve bu maddenin erime eğrisi için hangisi doğrudur?",
      options: [
        "Erime eğrisinin eğimi dP/dT pozitiftir; 1 atm'de önce sıvıya erir, sonra kaynar",
        "Erime eğrisinin eğimi dP/dT negatiftir; 1 atm'de −20 °C'nin biraz altında sıvıya erir",
        "Erime eğrisinin eğimi dP/dT negatiftir; ancak 1 atm dış basınç 300 kPa üçlü noktasının altında kaldığından erimeden doğrudan gaza süblimleşir",
        "Yoğunluğu sıvısından küçük olan katılar üçlü nokta basıncının altında doğrudan süperkritik akışkana geçer",
      ],
      answer: 2,
      explanation:
        "Katı sıvıdan daha düşük yoğunluklu olduğundan erirken hacim küçülür (ΔV<sub>erime</sub> &lt; 0) ve Clapeyron denklemine göre dP/dT &lt; 0 olur. Buna karşın sıvı faz yalnızca P ≥ P<sub>üç</sub> = 300 kPa bölgesinde var olabildiği için 101,33 kPa açık havada sıvı bölgeye girilemez ve katı doğrudan süblimleşir.",
    },
    {
      question:
        "Deniz seviyesinde (101,325 kPa) etanol 78,35 °C'de (ΔH<sub>vap</sub> = 38,56 kJ/mol), su 100 °C'de (ΔH<sub>vap</sub> = 40,65 kJ/mol) kaynar. Bu basınçtaki kaynama noktalarında dP/dT = P·ΔH<sub>vap</sub>/(R·T²) eğimleri karşılaştırıldığında hangisi doğrudur?",
      options: [
        "Etanolün mutlak kaynama sıcaklığı T daha düşük olduğundan paydadaki T² baskın gelir; etanolün eğimi (3,8 kPa/K) suyunkinden (3,56 kPa/K) biraz daha diktir",
        "Suyun molar buharlaşma entalpisi daha büyük olduğundan her eşit basınçta suyun dP/dT eğimi etanolünkinden büyüktür",
        "Her iki sıvı da aynı 101,325 kPa dış basınçta kaynadığından kaynama noktalarındaki dP/dT eğimleri birbirine eşittir",
        "Uçucu sıvılarda sıcaklık arttıkça denge buhar basıncı azaldığından etanol için dP/dT negatiftir",
      ],
      answer: 0,
      explanation:
        "Aynı P ve R değerlerinde eğim ΔH<sub>vap</sub>/T² ile orantılıdır. Etanolün ΔH<sub>vap</sub> değeri suyunkinden yaklaşık % 5,1 küçükken T² paydası (351,5² / 373,15² ≈ 0,887) yaklaşık % 11,3 küçüktür; bu yüzden 1 atm'de etanolün eğimi 3,8 kPa/K, suyunki 3,56 kPa/K olur. Clausius–Clapeyron veri tablosunun Deniz seviyesi satırında sıvı türünü değiştirerek iki değeri doğrudan görebilirsin.",
    },
  ],
  reasoning: [
    {
      title: "Liyofilizasyon kabininde eriyen aşı şişeleri",
      example:
        "Yapay vaka. Bir biyoteknoloji laboratuvarında sulu protein ve tampon tuzu çözeltisi içeren şişeler önce −40 °C'de donduruluyor, ardından dondurarak kurutma (liyofilizasyon) kabininde vakum pompası çalıştırılarak raf sıcaklığı −10 °C'ye yükseltiliyor. Süreç sonunda şişelerde beklenen gözenekli kuru kek yerine eriyip çökmüş bir kalıntı görülüyor. Cihaz kaydı, conta sızıntısı yüzünden kabin basıncının hedeflenen 0,20 kPa yerine 0,90 kPa düzeyinde kaldığını gösteriyor.",
      prompt:
        "Çökmenin birincil nedenini suyun üçlü nokta basıncına (0,612 kPa) dayanarak açıkla. Vakum pompası basıncı gerçekten 0,20 kPa'da tutsaydı bile bu sayfadaki saf su faz diyagramının şişelerdeki karışım için nerede yetersiz kalacağını tartış.",
      model:
        "Saf suyun üçlü nokta basıncı 0,612 kPa'dır; kabin basıncı sızıntıyla 0,90 kPa düzeyinde kaldığı için ısıtma yolu üçlü noktanın üstünden geçmiş ve buz doğrudan süblimleşmek yerine sıvı faza eriyerek gözenekli yapıyı çökertmiştir. Bununla birlikte basınç 0,20 kPa'da tutulsaydı bile saf su modeli (C = 1) tek başına yeterli olmazdı: şişedeki tampon tuzu ve protein çözeltiyi çok bileşenli yapar ve koligatif etkiyle ötektik erime/çökme sıcaklığını saf buzun sınırının altına indirir. Bu nedenle −10 °C raf sıcaklığı saf buzda 0,20 kPa için süblimleşme sınırının (−12,93 °C) zaten üstündedir ve çözeltinin kendi ötektik ya da camsı geçiş sıcaklığı aşıldığında kısmi erime yine ortaya çıkar.",
    },
  ],
  next: [
    {
      href: "termokimya-ve-hess-yasasi.html",
      title: "Termokimya ve Hess Yasası: Kalorimetre, Döngüler ve Bağlar",
      why: "Gizli ısıların kalorimetrede nasıl ölçüldüğünü, entalpinin hâl fonksiyonu oluşunu ve sıcaklıkla değişimini (Kirchhoff yasası) inceleyin.",
    },
    {
      href: "cozeltiler-ve-koligatif-ozellikler.html",
      title: "Çözeltiler ve Koligatif Özellikler: Raoult, Donma, Kaynama ve Osmoz",
      why: "Saf suya çözünen eklendiğinde buhar basıncı eğrisinin nasıl aşağı kaydığını, donma noktasının neden düştüğünü ve kaynama noktasının neden yükseldiğini görün.",
    },
    {
      href: "termodinamik.html",
      title: "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      why: "Clapeyron türetmesinin arkasındaki birinci ve ikinci yasaları, PV genleşme işini ve tersinir ısı makinesi çevrimlerini adım adım yönetin.",
    },
  ],
  sources: [
    {
      title: "NIST Chemistry WebBook · Su ve Karbondioksit Termofiziksel Verileri",
      url: "https://webbook.nist.gov/chemistry/",
      note: "H₂O, CO₂ ve etanol için üçlü nokta, kritik nokta, doygunluk buhar basıncı, öz ısı ve hâl değişimi entalpisi referans verileri (İngilizce).",
    },
    {
      title: "IUPAC Gold Book · Phase rule",
      url: "https://goldbook.iupac.org/terms/view/P04533",
      note: "Dengedeki bir sistemde bileşen sayısı, faz sayısı ve serbestlik dereceleri arasındaki ilişkiyi tanımlar (İngilizce).",
    },
    {
      title: "Wikipedia · Phase diagram",
      url: "https://en.wikipedia.org/wiki/Phase_diagram",
      note: "Tek bileşenli P–T faz diyagramları, Clapeyron ve Clausius–Clapeyron eğimleri, suyun yoğunluk anomalisi ve yüksek basınç buz polimorfları (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
