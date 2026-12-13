window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["is-enerji"] = {
  slug: "is-enerji",
  predict: "Boncuk çukurun dibine vardığında hareket enerjisi şeridin ne kadarını kaplar?",
  transfer: {
    prompt: "Bir sahne görevlisi dekoru aynı yüksekliğe önce 12, sonra 8 saniyede sabit hızla çıkarıyor. İkinci kaldırışta iş ve ortalama güç nasıl değişir?",
    answer: "Aynı ağırlık aynı yüksekliğe çıktığı için yerçekimine karşı yapılan iş eşittir. Ortalama gücü bulmak için işi süreye bölersin. İkinci kaldırışta güç ilkine göre bir buçuk katına çıkar."
  },
  title: "İş, Enerji ve Güç: Doğanın Muhasebe Defteri",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Bloğu it ve kuvvet–yol grafiğinin altındaki alanı ölç, kaykaycıyı döngüye sok, potansiyel kuyusunda dönüm noktalarını bul, motorla yük kaldır: her joule'ün nereye gittiğini benzetim ve kuram yan yana söyler.",
  hook: "Bir kaykaycıyı 1.20 m yarıçaplı bir döngüye sokacaksın; döngünün tepesi yerden 2.40 m yüksekte. Onu tam 2.40 m'den bırakmak yeter mi? Sayfa bu soruyu benzetimi kırk bir kez baştan koşturup aralığı her seferinde ikiye bölerek yanıtlar ve cevap 3.00 m çıkar: aradaki 60 santimetre, tepede pistin onu hâlâ itebilmesi için gereken hızın bedelidir.",
  bigIdea:
    "Bir cisme yapılan <strong>net iş</strong>, kinetik enerjisindeki değişime eşittir; korunumlu kuvvetlerin işi potansiyel enerjiye, sürtünmeninki ısıya yazılır, güç ise bu muhasebenin ne kadar hızlı tutulduğunu söyler.",
  story: [
    "17. yüzyılın sonunda Avrupa'nın en parlak kafaları basit görünen bir soru yüzünden kavgalıydı: hareket eden bir cismin “gücü” neyle ölçülür? Descartes'ın izinden gidenler kütle çarpı hıza (mv) bakıyordu. Leibniz ise 1686'da asıl önemli olanın hızın karesi olduğunu savundu; mv²'ye sonradan “canlı kuvvet” anlamında <em>vis viva</em> adını verdi. Tartışmaya en çok ses getiren katkılardan biri Fransız doğa filozofu ve matematikçi <strong>Émilie du Châtelet</strong>'den geldi. 1740'ta yayımladığı <em>Institutions de physique</em> kitabında Leibniz'in tarafını tuttu ve Hollandalı Willem 's Gravesande'ın 1722'deki deneyini bunun kanıtı olarak öne çıkardı: farklı yüksekliklerden yumuşak bir kil tabakasına ağır toplar bırakılıyordu. Topun kilde yerinden ettiği malzeme hızla değil, hızın karesiyle büyüyordu; kütleleri farklı iki top, mv² değerleri aynıysa aynı büyüklükte iz bırakıyordu. Du Châtelet, Newton'un <em>Principia</em>'sını da Fransızcaya çevirdi; çevirinin tam baskısı ölümünden on yıl sonra, 1759'da çıktı.",
    "Bugünkü ½mv² ifadesi ve fizikteki anlamıyla “iş” kelimesi mühendislerden geldi. 1820'ler ve 1830'larda Fransız mühendisler Gaspard-Gustave Coriolis ve Jean-Victor Poncelet, makineleri karşılaştırmak için kuvvet ile yolun çarpımını ölçü aldılar ve buna <em>travail</em> (iş) dediler. Canlı kuvvetin önüne ½ çarpanını koyan Coriolis oldu: 1829'daki kitabında iş ile ½mv² arasındaki eşitliği mühendisliğin günlük aracına çevirdi. Ama büyük bir boşluk kalmıştı: sürtünmeli her harekette ½mv² azalıyordu. O enerji nereye gidiyordu? Kont Rumford 1798'de yayımladığı raporda, Münih'te top namlusu delinirken açığa çıkan ısının suyu yaklaşık iki buçuk saatte kaynatabildiğini ve sürtünme sürdükçe ısının tükenmediğini anlatmıştı. Yine de “ısı, kalorik denen ayrı bir akışkandır” görüşü yaygındı.",
    "Soruyu ölçümle kapatan kişi, Manchester yakınlarında aile bira fabrikasını işleten <strong>James Prescott Joule</strong> oldu. 1843'te Cork'taki ilk sunumu sessizlikle karşılandı; Royal Society 1844'te okuduğu makaleyi basmayı reddetti. Joule vazgeçmedi. 1845'te ünlü <strong>çarklı deneyini</strong> anlattı: düşen ağırlıklar bir ipi çözerek yalıtılmış bir su kabındaki kanatlı çarkı döndürüyor, çalkalanan su çok az ısınıyordu. Joule, Fahrenheit derecesinin 1/200'ünü (yaklaşık 0.003 °C) okuyabildiğini söylüyordu. 1850'de yayımladığı değere göre bir kalorilik ısı yaklaşık 4.16 joule'luk mekanik işe eşittir; bu, bugün kabul edilen değerin (yaklaşık 4.19) yüzde birinden daha az altındadır.",
    "Aynı yıllarda Alman hekim Julius Robert Mayer da 1842'de iş ile ısının eşdeğer olduğunu yayımladı. Kendi anlatımına göre fikir, 1840'ta Java'ya giden bir Hollanda gemisinde doktorken, tropiklerde denizcilerden aldığı toplardamar kanının beklenenden çok daha parlak kırmızı olmasıyla başlamıştı. 1847'de Hermann von Helmholtz enerjinin korunumunu genel bir ilke olarak ortaya koydu ve sonunda hem Joule'un hem Mayer'in payını kabul etti. Aynı yıl, balayındaki Joule ile genç William Thomson'ın (sonraki Lord Kelvin) Alplerde bir şelalenin tepesi ile dibi arasındaki sıcaklık farkını ölçmeye niyetlendiği anlatılır; ölçüm uygulanamaz çıktı. Sayfanın kaykay pistindeki “Enerji defteri”nde duran “Isı” çubuğu, işte bu bir buçuk asırlık tartışmanın cevabıdır.",
  ],
  core: [
    {
      heading: "İş: kuvvet–yol grafiğinin altındaki alan",
      body: "Gündelik dilde yorulduğun her şey iştir; fizikte değil. <strong>İş</strong>, bir kuvvetin cismi kendi doğrultusunda ne kadar ilerlettiğinin ölçüsüdür ve yalnızca kuvvetin harekete paralel bileşeni sayılır. Birinci sekmede blok θ açısıyla yukarı doğru çekilir: yatay bileşen F·cosθ iş yapar, düşey bileşen F·sinθ ise iş yapmaz ama bloğu hafifletir (N = mg − F·sinθ) ve sürtünmeyi küçültür. Kuvvet yol boyunca değişiyorsa iş, kuvvet–yol grafiğinin altındaki alandır; eksenin altındaki alan negatif iştir. Sayfa bu alanı benzetimin her 1 ms'lik adımında küçük yamuklar toplayarak <em>ölçer</em> ve kapalı integralle karşılaştırır. Birim <strong>joule</strong>'dür: 1 J = 1 N·m, kabaca 100 gramlık bir elmayı bir metre kaldırmak.",
      formula: "W = ∫<sub>0</sub><sup>x</sup> F(x′) cosθ dx′ ≈ Σ ½(F<sub>i</sub> + F<sub>i+1</sub>) cosθ·Δx",
      formulaNote:
        "Sabit kuvvette alan bir dikdörtgendir: 20 N × cos 30° × 10 m = 173.205 J. Yay benzeri F₀(1 − x/L) profilinde üçgendir: θ = 0° ve F₀ = 40 N ile 40 × 10/2 = 200.000 J.",
    },
    {
      heading: "İş–enerji teoremi: kalkülüsle iki satır",
      body: "Newton'un ikinci yasasını konuma göre yaz: m·dv/dt = m·(dv/dx)(dx/dt) = m·v·dv/dx = F<sub>net</sub>(x). İki yanı dx ile çarpıp başlangıçtan sona integral alınca ½mv² − ½mv₀² = ∫F<sub>net</sub> dx çıkar. Kuvvetin sabit olması gerekmez; tek koşul, bütün kuvvetlerin işini (sürtünmeninki dahil) toplamaktır. ½mv² niceliğine <strong>kinetik enerji</strong> denir. Teoremin gücü şudur: ivmeyi ve süreyi bilmeden, yalnızca yol boyunca etkiyen kuvvetlerden son hızı bulursun. Sayfanın tablosundaki “ΔK = W<sub>net</sub>” satırı bunu iki bağımsız yoldan sınar: ΔK benzetilen hızdan, net iş ise adım adım toplanan kuvvet–yol çarpımlarından gelir.",
      formula: "W<sub>net</sub> = ∫F<sub>net</sub> dx = ½mv<sub>son</sub>² − ½mv<sub>ilk</sub>²",
      formulaNote:
        "Hız karesiyle girer: durgun bir cismi 2v'ye çıkarmak, v'ye çıkarmaktan dört kat iş ister. Zaten v hızıyla giden cismi 2v'ye çıkarmak için gereken ek iş ise baştaki ½mv²'nin üç katıdır.",
    },
    {
      heading: "Potansiyel enerji eğrisini okumak",
      body: "Yaptığı iş izlenen yola değil yalnız uç noktalara bağlı olan kuvvetlere <strong>korunumlu kuvvet</strong> denir; yerçekimi ve yay kuvveti böyledir. Yalnız onlar için bir <strong>potansiyel enerji</strong> U(x) tanımlanabilir ve kuvvet eğrinin eğiminin tersidir: F = −dU/dx. U(x) grafiğine yatay bir E çizgisi çekince hareketin bütün öyküsü okunur: parçacık yalnız U(x) ≤ E olan <em>izinli bölgede</em> dolaşır, U(x) = E olan <strong>dönüm noktalarında</strong> hızı sıfırlanıp geri döner. U′ = 0 olan yerler dengedir; U″ &gt; 0 ise çukur (kararlı), U″ &lt; 0 ise tepe (kararsız). Kararlı dengenin çevresinde eğri bir parabole benzer ve küçük salınımlar yaydaki gibi olur; büyük genlikte ise kesin periyodu bir integral verir.",
      formula: "F = −dU/dx<br>T₀ = 2π√(m/U″(x<sub>d</sub>))<br>T = 2∫<sub>x₁</sub><sup>x₂</sup> dx / √(2(E − U(x))/m)",
      formulaNote:
        "x<sub>d</sub> kararlı denge noktasıdır (sayfanın tablosunda bu formül x₀ ile yazılır; bırakma konumu x₀ ile karıştırma). Yayda U″ = k = 20 N/m her yerde aynıdır; m = 1 kg için T = 1.4050 s, genlik ne olursa olsun. Çift kuyuda U″(±1 m) = 16 N/m olduğundan küçük salınım formülü 1.5708 s verir, ama kuyu parabol olmadığı için büyük genlikte gerçek periyot ondan ayrılır.",
    },
    {
      heading: "Döngünün tepesi: neden 2.5R?",
      body: "Döngünün tepesinde kaykaycının ağırlığı ve pistin normal kuvveti ikisi de aşağıya, merkeze bakar ve birlikte merkezcil kuvveti sağlar: mv²/R = N + mg. Pist yalnız itebilir, çekemez; yani N ≥ 0 olmalı, bu da tepede v² ≥ gR demektir. Sürtünme yoksa enerji korunumu tepedeki hızı bırakma yüksekliğine bağlar: mgh = mg·2R + ½mv². İkisini birleştirince h ≥ 2.5R çıkar ve kütle sadeleşir. Daha alçaktan bırakılan kaykaycı (R &lt; h &lt; 2.5R) tepeye varmadan N = 0 olan noktada pistten ayrılır: orada radyal denklem v² = g(y − R), enerji korunumu v² = 2g(h − y) verir. Bu sonuç <em>kayan noktasal kütle</em> içindir; sayfanın modeli de budur. Kaymadan yuvarlanan dolu bir top, enerjisinin bir kısmını dönmeye ayırdığı için (yarıçapı R'nin yanında küçükse) yaklaşık 2.7R'den bırakılmalıdır.",
      formula: "h<sub>min</sub> = 2.5R<br>y<sub>ayrılma</sub> = (2h + R)/3  (R &lt; h &lt; 2.5R)<br>N<sub>tepe</sub>/mg = (2h − 5R)/R  (h ≥ 2.5R)",
      formulaNote:
        "Üçü de sürtünmesiz durum içindir. μ &gt; 0 olunca kapalı form kalmaz; sayfa bunu açıkça yazar ve yalnız benzetimin ölçtüğü değeri verir.",
    },
    {
      heading: "Güç: işin ne kadar hızlı yapıldığı",
      body: "<strong>Güç</strong>, birim zamandaki iştir: P = dW/dt = F·v. Birimi, buhar makinesini geliştiren James Watt'ın adını taşıyan watt'tır (1 W = 1 J/s). Watt makinelerini satarken onları atlarla kıyaslamak için 1780'lerde <strong>beygir gücünü</strong> dakikada 33 000 ft·lbf olarak tanımlamıştı; bu yaklaşık 746 W eder. Sabit güçle çalışan bir motorun itme kuvveti F = P/v hiperbolüdür: yavaşken büyük, hızlıyken küçük. Bu itme karşı koyan kuvvete eşitlenince hız artık değişmez; buna kararlı hız denir. Vinçte karşı koyan kuvvet yalnız ağırlıktır, kararlı hız ηP/(Mg) olur ve iş Mgh aynı kaldıkça güç yalnız süreyi değiştirir. Yokuşta bisikletlide ise yerçekimi, yuvarlanma direnci ve hızın karesiyle büyüyen hava direnci birlikte karşı koyar; gücü ikiye katlamak hızı ikiye katlamaz. <strong>Verim</strong> η, verilen enerjinin işe yarayan kısmıdır.",
      formula: "P = F·v<br>Vinç: v<sub>son</sub> = ηP<sub>giriş</sub>/(Mg),  t ≳ Mgh/(ηP<sub>giriş</sub>)<br>Bisiklet: ηP = v(mg sin α + C<sub>rr</sub>mg cos α + ½ρC<sub>d</sub>Av²)",
      formulaNote:
        "Sayfanın varsayımları etiketlidir: vinçte kalkıştaki 1.5Mg kuvvet sınırı; bisiklette C<sub>rr</sub> = 0.005, C<sub>d</sub>A = 0.40 m², ρ = 1.2 kg/m³, rüzgâr yok. Bunlar ölçülmüş değerler değil, öğretim için seçilmiş yuvarlak sayılardır.",
    },
  ],
  lab: {
    intro:
      "Laboratuvarın dört sekmesi var ve her tabloda <strong>Ölçülen</strong> (benzetimden), <strong>Kuram</strong> (formülden) ve <strong>Fark</strong> sütunları yan yana durur. <strong>01 · İş ve kuvvet–yol</strong>: 10 m'lik yatay rayda bir blok; Kuvvet profili F(x) (sabit, yay benzeri ya da düğümleri sürüklenebilen parçalı profil), Kuvvet F₀, Kuvvetin yatayla açısı θ, Kütle m, Sürtünme katsayısı μ (statik ve kinetik katsayı aynı μ alınır) ve İlk hız v₀ kaydırıcıları; Sonuca atla düğmesi ve Sürtünmesiz, Kımıldamayan blok, Yay itişi hazırları. <strong>02 · Kaykay pisti</strong>: dört pist (U biçimli çanak, döngü, tümsek, çift kuyu), Bırakma yüksekliği h, Döngü yarıçapı R, μ, m ve Sayısal yöntem menüsü (RK4, yarı örtük Euler, açık Euler); Enerji defteri kinetik, potansiyel, ısı ve toplamı joule olarak gösterir. <strong>03 · Potansiyel eğrisi</strong>: yay, yerçekimi + yay, çift kuyu ve Lennard-Jones benzeri öğretim eğrisi; Bırakma konumu x₀ (grafiğe tıklayarak da), İlk hız v₀ ve Küçük salınım, Büyük salınım, Tepede dengede hazırları. <strong>04 · Güç ve verim</strong>: motorla yük kaldırma ya da yokuş çıkan bisikletli, güç–hız tablosu ve enerji birimi çevirici. Bütün benzetimler g = 9.81 m/s² ve sabit adımla çözülür; <kbd>Boşluk</kbd> etkin sekmeyi duraklatır, <kbd>R</kbd> sıfırlar.",
    experiments: [
      {
        title: "İt ama kımıldamasın: iş sıfır",
        predict:
          "10 kg'lık bloğu 30 N'luk yatay kuvvetle itiyorsun, μ = 0.60. Kuvvet ne kadar iş yapar? Sonra μ'yü azaltırsan blok hangi değerde harekete geçer ve rayın sonunda ne kadar hızlı olur?",
        do: "İş ve kuvvet–yol sekmesinde <strong>Kımıldamayan blok</strong> düğmesine bas; durum satırını ve tabloyu oku. Ardından Sürtünme katsayısı μ kaydırıcısını 0.31'e, sonra 0.30'a indir; her seferinde <strong>Sonuca atla</strong>'ya bas. Son olarak μ = 0.25'i dene.",
        observe:
          "μ = 0.60'ta durum “kımıldamaz” der: itme 30 N, en büyük statik sürtünme μN = 58.86 N. W<sub>F</sub> = 0.000 J, fark 0.000 J. μ = 0.31'de de blok kımıldamaz (μN = 30.41 N). μ = 0.30'da μN = 29.43 N'a iner ve blok yürür: W<sub>F</sub> = 300.000 J, W<sub>s</sub> = −294.300 J, ΔK = 5.700 J, rayın sonunda v = 1.068 m/s, t = 18.732 s. μ = 0.25'te W<sub>s</sub> = −245.250 J ve v = 3.309 m/s olur.",
        explain:
          "Blok durgun hâlden ancak F·cosθ &gt; μ(mg − F·sinθ) ise kalkar; burada θ = 0° olduğundan eşik μ = F/(mg) ≈ 0.306'dır. İş yer değiştirme ister: blok kımıldamazsa kuvvet ne kadar büyük olursa olsun iş tam sıfırdır (iten kişinin yorgunluğu kaslarının ısı üretmesidir). Eşiğin hemen altında kuvvetin yaptığı 300 J'ün yüzde 98'i sürtünmenin negatif işiyle ısıya gider; bloğa kalan yalnız 5.7 J'dür. W<sub>F</sub> = F·L hep 300 J'dür; değişen, sürtünmenin payıdır (μmgL).",
      },
      {
        title: "Döngünün sırrı: 2R yetmez, 2.5R gerekir",
        predict:
          "R = 1.20 m'lik döngünün tepesi 2.40 m'de. En küçük bırakma yüksekliği kaç olmalı? Kaykaycı ağırlaşırsa bu sınır değişir mi? Sınırın biraz altından bırakılan kaykaycıya ne olur?",
        do: "Kaykay pisti sekmesinde Pist menüsünden <strong>Döngü (loop)</strong> seç (R = 1.20 m, h = 3.50 m gelir). <strong>En küçük h'yi ölç</strong>'e bas. Döngünün bitmesini bekleyip en küçük N/mg satırını oku. Sonra h'yi 2.50 m yap ve ayrılma satırına bak. R'yi 2.00 m'ye çekip ölçümü tekrarla. R'yi 1.20 m'ye, h'yi 3.50 m'ye geri getir, Kütle m'yi 80 kg yapıp kaykaycının döngüyü bitirmesini izle; en son μ'yü 0.05 yapıp yeniden ölç.",
        observe:
          "Ölçülen en küçük h 3.0000 m, kuram 2.5R = 3.0000 m, fark 0.000 %. h = 3.50 m'de döngü tamamlanır; tepedeki en küçük N/mg 0.833 (kuram (2h − 5R)/R = 0.833) ve çıkışta hız 8.287 m/s = √(2gh). h = 2.50 m'de, yani tepeden yüksekten bırakıldığı hâlde, kaykaycı y = 2.0667 m'de pistten ayrılır; kuram (2h + R)/3 = 2.0667 m. R = 2.00 m'de ölçüm 5.0000 m'dir. 80 kg'lık kaykaycı da döngüden aynı N/mg = 0.833 ve aynı 8.287 m/s ile çıkar. μ = 0.05 ile ölçüm 4.3117 m'ye (yaklaşık 3.59R) çıkar; kuram sütunu “kapalı form yok” yazar.",
        explain:
          "Tepeden geçebilmek için pistin hâlâ itiyor olması (N ≥ 0), yani v² ≥ gR gerekir; bu fazladan ½R'lik yükseklik o hızın kinetik enerjisidir. Kütle merkezcil denklemde de enerji denkleminde de sadeleşir. Sürtünme hem döngüde hem rampada ısı ürettiği için sınır yükselir; artık bir formül yok, yalnız ölçüm var.",
      },
      {
        title: "Kuyunun dibi parabol mü?",
        predict:
          "Çift kuyuda dibin eğriliği U″ = 16 N/m, yani küçük salınım periyodu 2π√(1/16) ≈ 1.571 s. Parçacığı dipten uzağa, x₀ = 1.30 m'ye çekip bırakırsan periyot daha mı uzun, daha mı kısa olur? Ya tam ortadaki tepeye koyarsan?",
        do: "Potansiyel eğrisi sekmesinde Potansiyel U(x) menüsünden <strong>Çift kuyu</strong> seç (x₀ = 1.30 m gelir). Dönüm noktalarını ve iki periyot satırını oku. Sonra <strong>Küçük salınım</strong>'a, ardından <strong>Tepede dengede</strong>'ye bas; son olarak İlk hız v₀'ı 0.05 m/s yap. Karşılaştırma için Yay eğrisinde Küçük ve Büyük salınım hazırlarını dene.",
        observe:
          "x₀ = 1.30 m'de E = 0.952 J, sol dönüm noktası 0.5568 m (kuram aynı). Ölçülen periyot 1.7666 s; küçük salınım formülü 1.5708 s ile fark +12.47 %, integral 1.7666 s ile fark 0.000 %. Küçük salınımda (x₀ = 1.10 m) 1.5841 s, fark yalnız +0.85 %. Tepede parçacık kımıldamaz (kararsız denge) ve integral sütunu “sonsuz (ayırıcı)” yazar; v₀ = 0.05 m/s ile E = 2.001 J olur, parçacık iki kuyuyu birden dolaşır (x₁ = −1.4143 m), periyot 8.157 s'ye uzar ve küçük salınım formülü “geçersiz” yazar. Yayda ise her genlikte 1.4050 s.",
        explain:
          "Çift kuyunun dış duvarı parabolden dik, iç yanı ise ortadaki tepeye doğru yayvandır; parçacık o yayvan bölgede yavaşlar ve periyot uzar. Küçük salınım formülü kuyunun dibindeki parabol yaklaşımıdır; kesin cevap periyot integralidir. Enerji tepeye (2 J) çok yakınken parçacık tepede oyalanır: ayırıcı denilen bu sınırda periyot sonsuza gider.",
      },
      {
        title: "Güç süreyi değiştirir, işi değil",
        predict:
          "500 kg'lık yük 20 m kaldırılıyor, motor verimi 0.80. Motorun çektiği elektrik gücünü 10 kW'tan 20 kW'a çıkarırsan süre yarıya mı iner? Yüke aktarılan enerji ne olur?",
        do: "Güç ve verim sekmesinde Senaryo <strong>Motorla yük kaldırma</strong> iken <strong>Sonuca atla</strong>'ya bas ve dört satırı oku. Sonra Motorun çektiği elektrik gücü P<sub>giriş</sub> kaydırıcısını 20.0 kW'a getirip yeniden Sonuca atla. Alttaki güç tablosunu da incele.",
        observe:
          "10 kW'ta süre 12.456 s, kuram Mgh/(ηP<sub>giriş</sub>) = 12.262 s (fark +1.58 %); son hız 1.6310 m/s; aktarılan enerji 98.765 kJ; toplam verim 0.7946 (η = 0.8000). Durum satırı tepede 665 J kinetik enerji kaldığını söyler. 20 kW'ta süre 6.519 s (kuram 6.131 s), enerji 100.760 kJ, verim 0.7789; tepedeki kinetik enerji 2660 J'e çıkar.",
        explain:
          "Yükü 20 m kaldırmanın işi Mgh = 98.1 kJ'dür ve güçten bağımsızdır; güç yalnız bu işin kaç saniyede yapılacağını belirler. Gerçek süre ideal süreden biraz uzundur: kalkışta motor 1.5Mg kuvvet sınırındadır (öğretim varsayımı) ve tepede yük hâlâ hareketlidir. Hızlı motor yüke daha çok kinetik enerji verir; fren bunu ısıya çevirdiği için toplam verim düşer.",
      },
    ],
  },
  wow: [
    {
      title: "Şelalenin dibindeki su daha sıcaktır",
      body: "Düşen suyun potansiyel enerjisi tamamen ısıya dönüşürse sıcaklık artışı ΔT = gh/c olur; suyun özgül ısısı c ≈ 4186 J/(kg·°C) alınınca 100 metrelik düşüşte en fazla yaklaşık 0.23 °C eder. Kütle sadeleşir: küçük dere de dev şelale de düşülen her metre için aynı ısınmayı verir. Joule'un 0.003 °C okuyan termometresi bu farkı kâğıt üstünde rahatça görürdü; gerçek bir şelalede ise sıçrayan suyun buharlaşması ve havayla ısı alışverişi bu küçük farkı kolayca örtebilir.",
    },
    {
      title: "Bir günlük yemek, neredeyse iki Everest",
      body: "Günde 2000 kilokalori almak yaklaşık 8.4 milyon joule demektir. 50 kg'lık birinin kendini dikey olarak kaldırması için gereken iş mgh olduğuna göre, bu enerji kâğıt üstünde onu yaklaşık 17 km yükseğe çıkarmaya yeter; Everest'in (8849 m) iki katına yakın. Gerçekte kaslar besin enerjisinin ancak kabaca beşte birini, dörtte birini mekanik işe çevirebilir ve vücut enerjisinin çoğunu zaten yaşamak için harcar.",
    },
    {
      title: "İki kat hız, dört kat fren mesafesi",
      body: "Frenler arabayı durdurmak için tüm kinetik enerjiyi sürtünme işiyle ısıya çevirmek zorundadır: μmg·d = ½mv², yani d = v²/(2μg). Kuru asfalt için tipik μ ≈ 0.7 alınırsa 50 km/h'te fren mesafesi yaklaşık 14 m, 100 km/h'te 56 m olur; tepki süresinde alınan yol buna dahil değildir. Küçük farklar bile büyür: hızı %10 artırmak fren mesafesini %21 uzatır, çünkü 1.1² = 1.21.",
    },
  ],
  worked: {
    title: "Eğik çekiş: hız ve en iyi açı",
    prompt:
      "2.0 kg'lık blok, yatay bir rayda durgun hâlden 20 N'luk bir kuvvetle yatayın 30° üstünden çekiliyor; μ = 0.20, L = 10 m, g = 9.81 m/s². (a) Kuvvetin işini, sürtünme işini ve bloğun rayın sonundaki hızını iş–enerji teoremiyle bul. (b) Kuvvetin büyüklüğü aynı kalırken hangi açı son hızı en büyük yapar? Sayfada İş ve kuvvet–yol sekmesini Sıfırla, sonra Sonuca atla.",
    steps: [
      "Normal kuvvet: kuvvetin düşey bileşeni bloğu hafifletir. N = mg − F·sin 30° = 2.0 kg × 9.81 m/s² − 20 N × 0.5 = 19.62 N − 10.00 N = 9.62 N (sayfa N = 9.62 N gösterir). N harekete dik olduğu için iş yapmaz; yalnız sürtünmenin büyüklüğünü belirler.",
      "İşler: W<sub>F</sub> = F·cos 30°·L = 20 N × 0.86603 × 10 m = 173.205 J. W<sub>s</sub> = −μN·L = −0.20 × 9.62 N × 10 m = −19.240 J. Net iş W<sub>net</sub> = 153.965 J; ağırlık ve N yatay harekete dik, iş yapmazlar.",
      "Hız: ½mv² − 0 = W<sub>net</sub>, v = √(2 × 153.965 J / 2.0 kg) = √(153.965 m²/s²) = 12.408 m/s. İvme sabit olduğundan a = W<sub>net</sub>/(mL) = 7.698 m/s² ve t = v/a = 1.612 s. Sayfa: W<sub>F</sub> 173.205, W<sub>s</sub> −19.240, ΔK 153.965, v 12.408 m/s, t = 1.612 s; bütün farklar 0.00 %.",
      "En iyi açı: W<sub>net</sub>(θ) = L·[F(cosθ + μ sinθ) − μmg]. θ'ya göre türev sıfır: −sinθ + μ cosθ = 0, yani tanθ = μ = 0.20 ve θ ≈ 11.3°. Bu açıda cosθ + μ sinθ = √(1 + μ²) = 1.0198, W<sub>net</sub> = 10 m × (20 N × 1.0198 − 3.924 N) = 164.72 J ve v = √164.72 ≈ 12.834 m/s.",
      "Sayfada dene: θ'yı 11°'ye getirip Sonuca atla; v = 12.834 m/s okunur (12° de aynı sonucu verir). θ = 0°'da 12.679 m/s, 60°'de 9.767 m/s. Biraz yukarı çekmek kuvvetin iş yapan bileşeninden kaybettirir ama sürtünme işinden daha fazlasını kurtarır.",
    ],
    result:
      "30°’lik çekişte blok 12,408 m/s’ye ulaşır. Aynı kuvvet yaklaşık 11,3° ile uygulandığında hız 12,834 m/s olur. Yukarı yönlü bileşen sürtünmeyi azaltır, ama açı büyüdükçe öne doğru çeken bileşen de küçülür. İki etkinin dengelendiği açıyı hız eğrisinin tepesinde bulursun.",
  },
  misconceptions: [
    {
      myth: "Döngüde pistin büyük normal kuvveti kaykaycıyı yavaşlatır ya da hızlandırır.",
      truth:
        "Normal kuvvet her an pistin yüzeyine, hız ise pist boyunca olduğu için aralarındaki açı 90°'dir ve iş sıfırdır. Normal kuvvet yalnız yönü değiştirir. Sayfada h = 3.50 m'den bırakılan kaykaycı döngüden çıkınca hızı tam √(2gh) = 8.287 m/s'dir: hızı belirleyen yalnız yerçekiminin işi, yani düşülen yüksekliktir.",
    },
    {
      myth: "Sürtünme varsa enerji korunumu geçerli değildir.",
      truth:
        "Geçerli olmayan, <em>mekanik</em> enerjinin korunumudur. Toplam enerji korunur: kinetik ve potansiyel enerji ne kadar azalırsa iç enerji o kadar artar. Sayfada U pistinde h = 4.00 m, μ = 0.10 ile kaykaycı yaklaşık 11.2 s sonra dipte durur; başlangıçtaki 1962.0 J'ün 1960.4 J'ü ısıya dönmüş, 1.6 J'ü potansiyel enerji olarak kalmıştır. Enerji defterindeki “Toplam” çubuğu hiç kısalmaz.",
    },
    {
      myth: "Döngünün tepesine çıkmak için tepenin yüksekliğinden, yani 2R'den bırakmak yeter.",
      truth:
        "2R'den bırakılan kaykaycı tepeye sıfır hızla varmak ister; ama dairesel yolda kalmak için tepede en az √(gR) hızı gerekir. O hız olmadan pist onu çekemez ve kaykaycı daha önce ayrılır. Sayfada R = 1.20 m iken h = 2.50 m, 2R'den yüksek olduğu hâlde, kaykaycı y = 2.0667 m'de pistten kopar. Sürtünmesiz sınır 2.5R = 3.00 m'dir.",
    },
    {
      myth: "Benzetimde toplam enerji değişiyorsa fizik böyledir; yarı örtük Euler gibi “iyi” yöntemler enerjiyi zaten korur.",
      truth:
        "Sürtünmesiz pistte toplam enerjinin değişmesi sayısal hatadır, fizik değil. Sayfada U pistinde 10 s sonra açık Euler toplam enerjiyi yaklaşık %2.00 artırır, yarı örtük Euler %1.28 azaltır; RK4'te korunum hatası tabloda “&lt; 1×10⁻¹²” kalır. Yarı örtük Euler enerji hatasını yalnız ayrışabilir (konum–momentum) biçimde sınırlı tutar. U pistinin denklemi pist parametresiyle yazıldığı için bu iyi huy kaybolur, hata birikir (20 s'de %2.53); yay uzunluğuyla yazılan döngüde ise hata ±%0.1 içinde salınır.",
    },
  ],
  glossary: [
    {
      term: "İş (W)",
      definition:
        "Kuvvetin yer değiştirme doğrultusundaki bileşeninin yol boyunca integrali; kuvvet–yol grafiğinin altındaki alan.",
    },
    {
      term: "Joule (J)",
      definition: "SI enerji ve iş birimi; 1 J = 1 N·m, yani 1 newtonluk kuvvetin 1 metre boyunca yaptığı iş.",
    },
    {
      term: "Kinetik enerji",
      definition: "Kütlesi m, hızı v olan cismin hareketinden doğan ½mv² enerjisi.",
    },
    {
      term: "Potansiyel enerji",
      definition:
        "Korunumlu bir kuvvetin, cismi bir başvuru noktasından bulunduğu yere getirirken yaptığı işin eksi işaretlisi; yerçekiminde mgh, yayda ½kx².",
    },
    {
      term: "Korunumlu kuvvet",
      definition:
        "Yaptığı iş yalnızca başlangıç ve bitiş noktasına bağlı olan kuvvet; kapalı bir yol boyunca işi sıfırdır.",
    },
    {
      term: "Dönüm noktası",
      definition: "U(x) = E olan, kinetik enerjinin sıfırlandığı ve parçacığın yön değiştirdiği konum.",
    },
    {
      term: "Güç (P)",
      definition: "Birim zamanda yapılan iş, P = F·v; birimi watt (1 W = 1 J/s).",
    },
    {
      term: "Verim (η)",
      definition: "Bir makineye verilen enerjinin istenen işe dönüşen kesri; birimsizdir ve 1'i aşamaz.",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede iş, sabit kuvvet çarpı yoldur; Fizik I'de kuvvet yol boyunca değişir ve iş bir <strong>çizgi integrali</strong> olur: W = ∫F·dr. Korunumlu kuvvetler bir potansiyelin eğiminden türetilir, F = −∇U; kapalı bir yol boyunca işleri sıfırdır. Sürtünmede böyle bir U yoktur. Klasik Mekanik dersinde sayfanın kaykay pistindeki yöntemle tanışırsın: pist tek bir parametreyle tarif edilir, hareket denklemi <strong>Lagrange</strong> yönteminden çıkar ve normal kuvvet hiç hesaba girmeden bulunur, ta ki pistten ayrılma sorulana kadar. Daha derinde, Emmy Noether'in 1918'de kanıtladığı teorem enerjinin korunumunu bir simetriye bağlar: fizik yasaları bugün de yarın da aynıysa, korunan bir enerji vardır.",
      "Isı çubuğu seni <strong>termodinamiğin birinci yasasına</strong> götürür: ΔU = Q − W. Dikkat: bu yazımda W, sistemin dışarıya yaptığı iştir; bu sayfadaki W ise cisme yapılan iştir, işaretler bu yüzden terstir (bazı kitaplar ΔU = Q + W yazar). Sayfanın Sayısal yöntem menüsü ise <strong>Sayısal Analiz</strong> ve Diferansiyel Denklemler derslerinin konusudur. Açık Euler birinci mertebedendir: adımı yarıya indirmek toplam hatayı yaklaşık yarıya indirir. RK4 dördüncü mertebedendir; adımı yarıya indirmek hatayı yaklaşık 16'da birine düşürür. Gezegen yörüngeleri ve molekül dinamiği gibi uzun benzetimlerde hata türü de önemlidir: <em>simplektik</em> yöntemler, uygun (konum–momentum) değişkenlerle yazılmış sistemlerde enerji hatasının birikmesini engeller. Bu sayfa, aynı yarı örtük Euler'in değişkenler değişince bu özelliği yitirebildiğini ölçerek gösterir: pist parametresiyle yazılan U pistinde hata birikir, yay uzunluğuyla yazılan döngüde birikmez.",
    ],
    topics: [
      "Çizgi integralleri",
      "Potansiyel ve gradyan",
      "Lagrange mekaniği ve kısıtlı hareket",
      "Noether teoremi",
      "Termodinamiğin birinci yasası",
      "Sayısal integrasyon ve simplektik yöntemler",
    ],
  },
  quiz: [
    {
      question:
        "Döngü pistinde R = 1.20 m iken ölçülen en küçük bırakma yüksekliği 3.0000 m (μ = 0, kütle 50 kg). R'yi 2.00 m'ye, kütleyi 80 kg'a çıkarırsan sürtünmesiz en küçük yükseklik ne olur?",
      options: [
        "3.00 m (değişmez)",
        "5.00 m",
        "8.00 m (kütle oranı 80/50 ile)",
        "4.00 m (yeni 2R)",
      ],
      answer: 1,
      explanation:
        "Tepede v² ≥ gR ve mgh = 2mgR + ½mv² birlikte h ≥ 2.5R verir; m her terimde sadeleşir. Sınır yalnız yarıçapla doğru orantılı büyür: 2.5 × 2.00 m = 5.00 m. Sayfadaki ikiye bölme ölçümü de 5.0000 m bulur. 2R, tepeye ancak sıfır hızla varmaya yetecek yüksekliktir; o hızla pistte kalınamaz.",
    },
    {
      question:
        "Güç ve verim sekmesinde bisikletli %6 eğimli yokuşu 250 W pedal gücüyle 4.37 m/s kararlı hızla çıkıyor. Gücü 500 W'a çıkarırsa kararlı hız yaklaşık ne olur?",
      options: ["8.74 m/s (iki katı)", "7.52 m/s", "4.37 m/s (güç hızı değiştirmez)", "17.48 m/s (dört katı)"],
      answer: 1,
      explanation:
        "Kararlı hızda ηP = v(mg sin α + C<sub>rr</sub>mg cos α + ½ρC<sub>d</sub>Av²). İlk iki direnç hızdan bağımsız birer kuvvettir, hava direnci ise v² ile büyür; bu yüzden harcanan güç v ile değil, v'den hızlı artar. 250 W'ta gücün %8.3'ü havaya giderken 500 W'ta %21.0'ı gider ve hız 7.52 m/s'de kalır. Hava direnci olmasaydı hız iki katına çıkardı.",
    },
    {
      question:
        "Açık Euler yöntemi U pistinde 1 ms adımla 10 s sonunda toplam enerjiyi yaklaşık %2.00 artırıyor. Adım 0.5 ms olsaydı bu sayı yaklaşık ne olurdu? (Sayfanın adımı sabittir; bu bir düşünce deneyidir.)",
      options: ["%2.00 (adım önemsiz)", "%1.00", "%0.50", "%4.00"],
      answer: 1,
      explanation:
        "Açık Euler birinci mertebeden bir yöntemdir: sabit bir süre sonundaki toplam hata adımla orantılıdır, adım yarıya inince hata da yaklaşık yarıya iner. Sayfanın çekirdeğiyle aynı hesap 0.5 ms'de %0.99 verir. RK4 dördüncü mertebeden olduğu için aynı değişiklik onun hatasını yaklaşık 16'da birine düşürürdü.",
    },
  ],
  next: [
    {
      href: "dairesel-hareket.html",
      title: "Dairesel Hareket — Merkezcil Kuvvet",
      why: "Döngünün tepesindeki mv²/R = N + mg denkleminin akrabası orada: ipe bağlı cismi düşey çemberde döndür, ip gerilmesinin ve ağırlığın merkezcil kuvveti nasıl paylaştığını izle.",
    },
    {
      href: "yay-kutle.html",
      title: "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      why: "Potansiyel eğrisi sekmesindeki parabol kuyunun tam laboratuvarı: periyodu ölç, sönümün üç rejimini karşılaştır, enerjinin sürtünmeyle nasıl eridiğini gör.",
    },
    {
      href: "basit-makineler.html",
      title: "Basit Makineler: Kuvvet, Yol ve İş",
      why: "Palanga, eğik düzlem, çark–mil ve vidada kuvvet azalırken yolun nasıl uzadığını karşılaştır; giriş işinin ne kadarının yükü yükselttiğini, ne kadarının kayıp olduğunu verimle hesapla.",
    },
    {
      href: "termodinamik.html",
      title: "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      why: "Isı çubuğuna giden enerjinin hesabı orada sürer: bir gazın işini PV diyagramında izle, iş ile ısının birinci yasada nasıl dengelendiğini gör.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 1, 7.3 Work-Energy Theorem",
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem",
      note: "İş–enerji teoreminin türetilmesi; sürtünmesiz döngü (Example 7.9 Loop-the-Loop) ve durdurucu kuvvet (Example 7.10) çözümlü örnekleri (İngilizce, açık ders kitabı).",
    },
    {
      title: "PhET · Enerji - Kaykay Parkı",
      url: "https://phet.colorado.edu/tr/simulations/energy-skate-park",
      note: "Sürtünmeyi açıp kapatarak kinetik, potansiyel ve ısı enerjisini pist üzerinde izleyebileceğin Türkçe simülasyon.",
    },
    {
      title: "HyperPhysics · Work, Energy and Power",
      url: "http://hyperphysics.phy-astr.gsu.edu/hbase/work.html",
      note: "İş, enerji, güç ve iş–enerji ilkesi için kısa, birbirine bağlı kavram sayfaları (İngilizce).",
    },
    {
      title: "Wikipedia · Mechanical equivalent of heat",
      url: "https://en.wikipedia.org/wiki/Mechanical_equivalent_of_heat",
      note: "Rumford, Mayer, Joule ve Helmholtz: ısının işe eşdeğerliğinin tarihi ve öncelik tartışması (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
