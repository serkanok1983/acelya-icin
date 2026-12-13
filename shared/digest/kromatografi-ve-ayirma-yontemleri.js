window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kromatografi-ve-ayirma-yontemleri"] = {
  "predict": "Çözücü ilerlerken hangi iki lekeyi birbirinden ayırmak daha güç olur?",
  "transfer": {
    "prompt": "İki boya lekesi bir kâğıt üzerinde aynı yüksekliğe ulaştı. Başka bir çözücüyle yapılan ikinci denemede lekeler ayrıldı. İlk denemeden hangi sonucu çıkarabilirdin?",
    "answer": "İlk çözücüde boyaların kâğıt ve çözücü arasındaki dağılımları birbirine yakın olabilir. Aynı mesafeyi almaları kimliklerini belirlemeye yetmez. İkinci çözücü, boyalar arasındaki ilk deneyde görünmeyen bir farkı ortaya çıkarır."
  },
  slug: "kromatografi-ve-ayirma-yontemleri",
  title: "Kromatografi: Tutunma, Seçicilik ve Piklerin Yarışı",
  field: "Kimya",
  level: "Lise–Lisans",
  minutes: 30,
  tagline:
    "Bir yaprak özütündeki gizli pigmentlerden ayna görüntüsü ilaç izomerlerine kadar karışımlar nasıl ayrılır? TLC'de R_f dengesini, kolonda teorik plaka sayısını ve Purnell denklemini birlikte sınayın.",
  hook:
    "Ezilmiş ıspanak yaprağından alınan koyu yeşil bir damla, tebeşir tozu doldurulmuş cam borudan aşağı süzülürken bir anda sarı, turuncu ve iki ayrı yeşil halkaya bölünür. Hiçbir kimyasal bağ kopmamışken aynı çözücü akışı içinde bu molekülleri farklı hızlarda koşturan şey nedir?",
  bigIdea:
    "Kromatografi, bileşenlerin <strong>hareketli faz</strong> ile <strong>sabit faz</strong> arasında saniyede binlerce kez kurduğu dağılma dengesindeki küçük farkları göç hızı farkına çevirir; iyi bir ayrım pik merkezlerini açan <em>seçicilik</em> ile bant yayılmasını sınırlayan <em>verimliliğin</em> ortak ürünüdür.",
  story: [
    "1903 baharında Varşova Doğa Bilimcileri Derneği'nde kürsüye çıkan Rus-İtalyan botanikçi Mikhail Tsvet, bitki yapraklarındaki pigmentlerin ısıtılmadan ve parçalanmadan ayrılabildiğini gösterdi. Petrol eteriyle hazırladığı yaprak özütünü toz kalsiyum karbonat (CaCO<sub>3</sub>) doldurulmuş dikey bir cam borudan geçirdiğinde, tek parça sanılan yeşil leke boru boyunca klorofil a, klorofil b, ksantofil ve karoten halkalarına ayrılmıştı. Tsvet 1906'da <em>Berichte der Deutschen Botanischen Gesellschaft</em> dergisinde yayımladığı iki makalede bu yönteme Yunanca <em>chroma</em> (renk) ve <em>graphein</em> (yazmak) köklerinden <strong>kromatografi</strong> adını verdi; aynı makalede renksiz bileşiklerin de tıpkı renkli pigmentler gibi görünmez bantlar hâlinde ayrıldığını özellikle vurguladı.",
    "Yöntemin kimyanın her alanına yayılması kırk yıl sonra yün lifleri üzerine çalışan iki genç araştırmacıyla gerçekleşti. Archer J. P. Martin ve Richard L. M. Synge, 1941'de <em>Biochemical Journal</em>'da yayımladıkları çalışmada katı yüzeyde tutunma yerine silika jele hapsedilmiş su ile hareketli kloroform fazı arasında sıvı–sıvı <strong>dağılma kromatografisini</strong> kurdu ve yün proteinlerindeki asetillenmiş amino asitleri ayırmayı başardı. İkili aynı makalede ayrımsal damıtmadan ödünç aldıkları <strong>teorik plaka</strong> modelini kromatografiye uyarlayarak bant genişliğini matematiksel temele oturttu; üstelik hareketli fazın bir gaz da olabileceğini öngördü. Bu buluş Martin ve Synge'e 1952 Nobel Kimya Ödülü'nü getirdi; aynı yıl Anthony James ile Martin gaz–sıvı kromatografisini (GLC) hayata geçirdi.",
    "1950'lerin sonunda Jan van Deemter ve çalışma arkadaşları akış hızıyla bant yayılması arasındaki ilişkiyi açıklarken, 1960'ta John Howard Purnell iki komşu pikin ayrılma gücünü üç bağımsız çarpana ayıran ünlü çözünürlük denklemini yayımladı. Purnell'in denklemi analitik kimyacıya net bir pusula verdi: kolonu uzatmak ayrımı yalnız karekök hızında iyileştirirken süreyi katlar; asıl sıçrama fazların kimyasını değiştirerek seçiciliği artırmaktan gelir. Bugün içme suyundaki iz kirleticilerden mRNA aşılarının saflaştırılmasına kadar modern analitik kimya ve biyokimya hâlâ bu üç çarpanın dengesi üzerinde yükselir.",
  ],
  core: [
    {
      heading: "Dağılma dengesi, tutunma faktörü k ve R_f",
      body:
        "Bir molekül sabit faz (S) ile hareketli faz (M) arasında hızla tersinir denge kurduğunda derişimlerinin oranı termodinamik <strong>dağılma sabitini</strong> verir: <em>K = c</em><sub>S</sub> / <em>c</em><sub>M</sub> = e<sup>−ΔG°/(RT)</sup>. Ancak molekülün zamanının ne kadarını durarak geçirdiğini yalnız derişim oranı değil, fazların hacim oranı (<em>V</em><sub>S</sub> / <em>V</em><sub>M</sub>) da belirler. Sabit fazdaki madde miktarının hareketli fazdakine oranı <strong>tutunma faktörü</strong> <em>k = n</em><sub>S</sub> / <em>n</em><sub>M</sub> = <em>K</em>·(<em>V</em><sub>S</sub> / <em>V</em><sub>M</sub>) olarak tanımlanır. Bir molekül herhangi bir anda ortalama 1 / (1 + <em>k</em>) olasılıkla hareketli fazda çözücüyle birlikte sürüklenir, <em>k</em> / (1 + <em>k</em>) olasılıkla sabit fazda bekler. Düzlemsel <strong>ince tabaka kromatografisinde (TLC)</strong> çözücü cephesi <em>Z</em><sub>f</sub> kadar ilerlediğinde lekenin göç uzaklığı <em>z</em> tam bu hareketli kesre eşittir: <strong>gecikme faktörü</strong> <em>R</em><sub>f</sub> = <em>z</em> / <em>Z</em><sub>f</sub> = 1 / (1 + <em>k</em>). Normal faz TLC'de sabit faz polar silika jeldir (−SiOH grupları); polar bileşenler yüzeye daha sıkı tutunur (<em>k</em> büyük, <em>R</em><sub>f</sub> küçük), hareketli fazın polaritesi <em>p</em> artırıldıkça çözücü silika yüzeyi için yarışa girerek tüm <em>k</em> değerlerini düşürür.",
      formula: "k = n<sub>S</sub>/n<sub>M</sub> = K·(V<sub>S</sub>/V<sub>M</sub>),  R<sub>f</sub> = z/Z<sub>f</sub> = 1/(1 + k)",
      formulaNote: "0 < R<sub>f</sub> < 1; tersinden k = (1 − R<sub>f</sub>)/R<sub>f</sub>. Örneğin R<sub>f</sub> = 0,25 olan leke sürenin dörtte üçünü sabit fazda geçirir (k = 3,00).",
    },
    {
      heading: "Kolon elüsyonu, Gauss yayılması ve teorik plaka sayısı N",
      body:
        "Sabit fazla hiç etkileşmeyen (<em>k</em> = 0) bir molekül kolonu <strong>ölü süre</strong> <em>t</em><sub>M</sub> = <em>L</em> / <em>u</em> içinde geçer. Tutunma faktörü <em>k</em> olan bileşen ise hareketli faz hızının yalnızca 1 / (1 + <em>k</em>) kesriyle ilerlediğinden kolondan <strong>alıkonma süresi</strong> <em>t</em><sub>R</sub> = <em>t</em><sub>M</sub>(1 + <em>k</em>) anında çıkar. Martin ve Synge kolonu her birinde yerel dengenin kurulduğu <em>N = L</em> / <em>H</em> adet mikroskobik basamak (<strong>teorik plaka</strong>; <em>H</em> plaka yüksekliğidir) olarak modelledi. Binlerce bağımsız tutunma–bırakılma adımının rastgele yürüyüş toplamı merkezi limit teoremi uyarınca simetrik bir Gauss piki üretir ve zaman eksenindeki standart sapma <em>σ</em><sub>t</sub> = <em>t</em><sub>R</sub> / √<em>N</em> olur. Gauss eğrisinin büküm noktalarındaki (<em>t</em><sub>R</sub> ± <em>σ</em><sub>t</sub>) teğetler taban çizgisini merkezden ±2<em>σ</em><sub>t</sub> uzakta keser; böylece <strong>taban genişliği</strong> <em>W</em> = 4<em>σ</em><sub>t</sub> ve yarı yükseklik genişliği FWHM = 2√(2 ln 2)·<em>σ</em><sub>t</sub> ≈ 2,355<em>σ</em><sub>t</sub> bulunur. Dikkat çekici sonuç şudur: sabit <em>N</em>'de <em>W</em> doğrudan <em>t</em><sub>R</sub> ile büyür; geç çıkan pikler yayılır ve eşit madde miktarında (sabit pik alanında) tepe yükseklikleri düşer. Bu simetrik Gauss modeli doğrusal izoterm varsayar; kolon aşırı yüklenirse pikler kuyruklanır.",
      formula: "t<sub>R</sub> = t<sub>M</sub>(1 + k),  N = L/H = (t<sub>R</sub>/σ<sub>t</sub>)² = 16(t<sub>R</sub>/W)²",
      formulaNote: "Yarı yükseklik genişliğiyle N = 8 ln 2 · (t<sub>R</sub>/FWHM)² ≈ 5,545(t<sub>R</sub>/FWHM)²; eşit pik alanında tepe yüksekliği 1/σ<sub>t</sub> ile ölçeklenir.",
    },
    {
      heading: "İki-pik çözünürlüğü R_s ve taban çizgisi eşiği",
      body:
        "İki komşu pikin birbirinden ne kadar temiz ayrıldığını yalnız merkezleri arasındaki fark Δ<em>t</em><sub>R</sub> = <em>t</em><sub>R2</sub> − <em>t</em><sub>R1</sub> söyleyemez; geniş iki pik büyük bir Δ<em>t</em><sub>R</sub>'de bile üst üste binebilir. Bu yüzden IUPAC <strong>pik çözünürlüğünü</strong> merkezler arası uzaklığın ortalama taban genişliğine oranı olarak tanımlar: <em>R</em><sub>s</sub> = (<em>t</em><sub>R2</sub> − <em>t</em><sub>R1</sub>) / [½(<em>W</em><sub>1</sub> + <em>W</em><sub>2</sub>)] = 2Δ<em>t</em><sub>R</sub> / (<em>W</em><sub>1</sub> + <em>W</em><sub>2</sub>). Eşit büyüklükte iki simetrik Gauss pikinde (<em>σ</em><sub>1</sub> ≈ <em>σ</em><sub>2</sub> = <em>σ</em>) merkezler arası uzaklık 4<em>R</em><sub>s</sub><em>σ</em> kadardır. <em>R</em><sub>s</sub> = 1,00 olduğunda tepe merkezleri 4<em>σ</em> ayrılmıştır; iki kuyruk ortada hâlâ belirgin biçimde binişir (karşılıklı alan binişmesi yaklaşık %2,3) ve dedektör sinyali taban çizgisine inmez. <em>R</em><sub>s</sub> = 1,50 olduğunda ise merkezler 6<em>σ</em> açılır, binişme binde ikinin altına iner ve aradaki vadi taban çizgisine değer; nicel analizde <strong>tam ayrım</strong> ölçütü bu yüzden <em>R</em><sub>s</sub> ≥ 1,50 kabul edilir. <em>t</em><sub>R,i</sub> ve <em>W</em><sub>i</sub> aynı <em>t</em><sub>M</sub> çarpanını taşıdığından, <em>N</em> ve <em>k</em> sabitken yalnız <em>t</em><sub>M</sub>'yi büyütmek <em>R</em><sub>s</sub>'yi hiç değiştirmez.",
      formula: "R<sub>s</sub> = 2(t<sub>R2</sub> − t<sub>R1</sub>) / (W<sub>1</sub> + W<sub>2</sub>) = Δt<sub>R</sub> / [2(σ<sub>1</sub> + σ<sub>2</sub>)]",
      formulaNote: "R<sub>s</sub> < 1,00 güçlü binişme; 1,00 ≤ R<sub>s</sub> < 1,50 kısmi binişme; R<sub>s</sub> ≥ 1,50 taban çizgisine kadar tam ayrım.",
    },
    {
      heading: "Purnell çözünürlük denklemi: üç bağımsız kaldıraç",
      body:
        "Komşu iki pik birbirine yakınken <em>W</em><sub>1</sub> ≈ <em>W</em><sub>2</sub> yaklaşıklığıyla paydada ikinci pikin genişliği (<em>W</em><sub>1</sub> + <em>W</em><sub>2</sub> ≈ 2<em>W</em><sub>2</sub> = 8<em>t</em><sub>M</sub>(1 + <em>k</em><sub>2</sub>)/√<em>N</em>) kullanılıp <strong>seçicilik faktörü</strong> <em>α = k</em><sub>2</sub> / <em>k</em><sub>1</sub> ≥ 1 yerine konduğunda Purnell'in üç çarpanlı denklemi elde edilir. İlk çarpan √<em>N</em> / 4 mekanik <strong>kolon verimliliğidir</strong>: sabit akış hızında kolonu iki kat uzatmak analiz süresini ikiye katlar ama <em>R</em><sub>s</sub>'yi yalnız √2 ≈ 1,41 kat büyütür. İkinci çarpan (<em>α</em> − 1) / <em>α</em> kimyasal <strong>seçiciliktir</strong>; faz hacimleri oranı sadeleştiği için <em>α = K</em><sub>2</sub> / <em>K</em><sub>1</sub> = e<sup>−ΔΔG°/(RT)</sup> doğrudan iki bileşenin serbest enerji farkını ölçer ve <em>α</em> = 1,00 ise hiçbir kolon uzunluğu pikleri ayıramaz. Üçüncü çarpan <em>k</em><sub>2</sub> / (1 + <em>k</em><sub>2</sub>) <strong>tutunma terimidir</strong>: <em>k</em><sub>2</sub> sıfırdan 2–5 aralığına çıkarken hızla kazanç sağlar, ancak <em>k</em><sub>2</sub> &gt; 10 bölgesinde 1'e doygunlaşarak yalnız süreyi uzatır. <em>α</em> &gt; 1 iken ilk pik ikinciden daha dar olduğundan (<em>W</em><sub>1</sub> &lt; <em>W</em><sub>2</sub>), tam iki-pik çözünürlüğü Purnell değerinden 2(1 + <em>k</em><sub>2</sub>) / (2 + <em>k</em><sub>1</sub> + <em>k</em><sub>2</sub>) çarpanı kadar büyüktür.",
      formula: "R<sub>s</sub> = (√N / 4) · ((α − 1) / α) · (k<sub>2</sub> / (1 + k<sub>2</sub>))",
      formulaNote: "Tam iki-pik karşılığı R<sub>s,tam</sub> = R<sub>s</sub> · 2(1 + k<sub>2</sub>)/(2 + k<sub>1</sub> + k<sub>2</sub>); α → 1 sınırında iki ifade birebir çakışır.",
    },
  ],
  lab: {
    intro:
      "<a href='#kolon-cozunurluk-atolyesi'>Kolonu iki kat uzatmak R<sub>s</sub> = 1,50 tam ayrımına yeter mi?</a> Kayıtlı tahmin atölyesinde iki senaryo için öngörünü ve gerekçeni kaydet, ardından açılan düğmelerle planları doğrudan Purnell paneline yükleyip karşılaştır. Sayfadaki üç laboratuvar aynı dağılma ilkesini düzlemden kolona taşır: <strong>İnce Tabaka Kromatografisi (TLC)</strong> bölümünde <strong>Hareketli faz polaritesi (p)</strong> ve <strong>Çözücü cephesi uzaklığı (Z<sub>f</sub>)</strong> sürgüleriyle silika plakadaki üç lekeyi ve sağdaki yoğunluk profilini izlersin; <strong>Kolon Elüsyonu</strong> bölümünde <strong>Ölü süre (t<sub>M</sub>)</strong>, <strong>1. bileşen tutunması (k<sub>1</sub>)</strong>, <strong>2. bileşen tutunması (k<sub>2</sub>)</strong> ve <strong>Teorik plaka sayısı (N)</strong> sürgüleriyle <em>C</em><sub>1</sub>(<em>t</em>) + <em>C</em><sub>2</sub>(<em>t</em>) toplam dedektör sinyalini ve yamuk integraliyle hesaplanan sayısal momentleri denetlersin; <strong>Purnell Çözünürlük Denklemi</strong> bölümünde ise üç çarpanı ve <em>R</em><sub>s</sub> = 1,50 eşiği için gereken plaka sayısını süre maliyetiyle birlikte ölçersin. Her bölümdeki <strong>Başlangıç değerleri</strong> düğmesi varsayılan ayarlara döndürür.",
    experiments: [
      {
        title: "TLC'de çözücü polaritesinin altın penceresi",
        predict:
          "Polar silika plakada çok apolar (p = 0,10) ya da çok polar (p = 0,90) bir çözücü seçersen üç leke plakada nasıl dizilir; en yakın leke aralığı Δz uçlarda mı yoksa ortada mı en büyüktür?",
        do:
          "İnce Tabaka Kromatografisi bölümünde Çözücü cephesi uzaklığı (Z_f) 8 cm iken Hareketli faz polaritesi (p) sürgüsünü sırasıyla 0,1, 0,4 (varsayılan) ve 0,9 değerlerine getir; leke okumalarını, Veri tablosu'ndaki k değerlerini ve En yakın leke aralığı (Δz) kutusunu karşılaştır.",
        observe:
          "p = 0,1'de güçlü polar C lekesi başlangıç çizgisine neredeyse yapışır (R_f 0,06 · 0,45 cm, k = 16,87), B 1,61 cm'de kalır ve Δz = 1,16 cm olur. p = 0,4'te üç leke plakanın ortasına dengeli yayılır: A için R_f 0,80 · 6,40 cm (k = 0,25), B için R_f 0,50 · 4,00 cm (k = 1,00), C için R_f 0,25 · 2,00 cm (k = 3,00) ve Δz = 2,00 cm'ye çıkar. p = 0,9'da ise üçü birden çözücü cephesine sıkışır (7,66 cm, 7,27 cm, 6,85 cm; R_f = 0,86–0,96) ve Δz = 0,39 cm'ye düşer.",
        explain:
          "Çok zayıf (apolar) çözücü polar molekülleri silika yüzeyindeki silanol gruplarından koparamaz; çok polar çözücü ise yüzeyi kendisi kaplayarak tüm bileşenlerin k değerini sıfıra yaklaştırır (R_f → 1). Farklılaşma k ≈ 0,25–3,00, yani R_f ≈ 0,25–0,80 orta penceresinde en geniştir.",
      },
      {
        title: "Teorik plaka sayısı N ve geç çıkan pikin yayılması",
        predict:
          "İki bileşenin pik alanı eşitken (A₁ = A₂ = 1) grafikte neden ikinci pik birinciden daha basık görünür? Teorik plaka sayısı N'yi 1600'den 400'e düşürür veya 10 000'e çıkarırsan pik merkezleri kıpırdar mı?",
        do:
          "Kolon Elüsyonu bölümünde varsayılan durumu (t_M = 1,0 dk, k₁ = 2,0, k₂ = 2,5, N = 1600 plaka) oku. Ardından Teorik plaka sayısı (N) sürgüsünü önce 400 plaka, sonra en sağdaki 10 000 plaka değerine çek; 1. ve 2. pik genişliklerini, İki pik çözünürlüğü (R_s) ve Sayısal moment kontrolü (σ₂) kutularını izle.",
        observe:
          "N = 1600'de 1. pik 3,00 dk · W=0,30 dk, 2. pik 3,50 dk · W=0,35 dk, R_s = 1,54 (Purnell 1,43) ve durum Tam ayrım (R_s ≥ 1,50) olarak okunur; Sayısal moment kontrolü 0,0875 dk (fark 0,0000) verir. N = 400'e inince t_R1 = 3,00 dk ve t_R2 = 3,50 dk hiç değişmez ama genişlikler ikiye katlanır (W=0,60 dk ve W=0,70 dk), R_s = 0,77 (Purnell 0,71) ile Güçlü binişme oluşur. N = 10 000 plakada ise genişlikler 0,12 dk ve 0,14 dk'ya daralır, R_s = 3,85 (Purnell 3,57) olur.",
        explain:
          "Alıkonma süresini yalnız termodinamik tutunma k ve ölü süre t_M belirler; kinetik verimlilik N pik merkezini taşımaz, σ_t = t_R / √N uyarınca yayılımı daraltır. İkinci bileşen kolonda daha uzun kaldığı için σ₂ > σ₁ olur; alan A = 1 korunduğundan tepe yüksekliği düşer.",
      },
      {
        title: "Karekök tuzağı: kolonu uzatmak mı, seçiciliği artırmak mı?",
        predict:
          "15,0 cm kolonda (N = 625, k₁ = 3,2, α = 1,25) Purnell çözünürlüğü R_s = 1,00 ve bitiş süresi 5,00 dk iken kolonu iki katına (30,0 cm, N = 1250) çıkarmak R_s = 1,50 hedefine yetecek midir?",
        do:
          "Tahmin atölyesinde yanıtlarını kaydettikten sonra açılan 2 kat uzun kolonu (N = 1250) aç düğmesine bas ve Purnell panelindeki okumaları not et. Ardından Aynı kolonda seçiciliği α = 1,50 yap düğmesine tıklayıp aynı ölçümleri karşılaştır.",
        observe:
          "2 kat uzun kolonda (N = 1250, 30,0 cm) Verimlilik 6,25'ten 8,84'e, Purnell çözünürlüğü 1,41 (tam 1,54) değerine çıkar ama 1,50 eşiğinin altında kalır; buna karşılık süre 10,00 dk değerine ikiye katlanır (R_s = 1,50 için gereken N kutusu 1407 plaka (11,25 dk) gösterir). Oysa 15,0 cm kolonda (N = 625) α = 1,50 yapıldığında Seçicilik 0,200'den 0,333'e sıçrar ve yalnız 5,80 dk içinde R_s = 1,72 (tam 2,00) elde edilir.",
        explain:
          "Sabit akış hızında analiz süresi N ile doğrusal büyürken verimlilik √N / 4 ile büyür: iki kat süre yalnız √2 ≈ 1,41 kat çözünürlük getirir. Faz kimyasını değiştirerek α'yı artırmak ise kolon boyunu uzatmadan doğrudan pik merkezlerini birbirinden ayırır.",
      },
      {
        title: "α = 1,00 duvarı ve yüksek tutunma doygunluğu",
        predict:
          "Seçicilik α = 1,00 olduğunda N'yi 6400 plakaya çıkarmak ne sağlar? Peki α = 1,15 iken k₁'i 0,5'ten 2,0'ye, sonra 10,0'a yükseltmek çözünürlük ile süreyi aynı oranda mı büyütür?",
        do:
          "Purnell Çözünürlük Denklemi bölümünde Seçicilik faktörü (α = k₂ / k₁) sürgüsünü 1,00 yapıp Teorik plaka sayısı (N) sürgüsünü 6400 plakaya çek. Sonra Başlangıç değerleri düğmesine bas (N = 1600, α = 1,15) ve 1. bileşen tutunması (k₁) sürgüsünü sırasıyla 0,5, 2,0 ve 10,0 değerlerine getir.",
        observe:
          "α = 1,00'da uyarı kutusu açılır; 153,6 cm kolonda 30,72 dk beklense bile Seçicilik 0,000 ve Purnell çözünürlüğü 0,00 (tam 0,00) kalır, gereken plaka Ayrım imkansız (α = 1,00) yazar. α = 1,15'te ise k₁ = 0,5'ten 2,0'ye çıkarken Tutunma çarpanı 0,365'ten 0,697'ye, R_s 0,48'den 0,91'e neredeyse iki kat artar (süre 4,03 → 8,45 dk; gereken N 15 876 plaka (40,01 dk) → 4356 plaka (23,00 dk)). Oysa k₁ = 2,0'den 10,0'a çıktığında Tutunma yalnız 0,697'den 0,920'ye, R_s 0,91'den 1,20'ye yükselir ama süre 8,45 dk'dan 32,00 dk'ya fırlar.",
        explain:
          "α = 1,00 iken ΔΔG° = 0'dır; iki bileşen sabit fazda özdeş süre geçirir. Tutunma çarpanı k₂ / (1 + k₂) ise hiperboliktir: küçük k bölgesinde dik yükselir, k₂ > 5 bölgesinde 1'e doygunlaşır. Pratikte 1 ≤ k ≤ 10 aralığı çözünürlük ile analiz süresi arasındaki en verimli uzlaşmadır.",
      },
    ],
  },
  wow: [
    {
      title: "Renkle yazmak ve soyadındaki gizli tesadüf",
      body:
        "Mikhail Tsvet 1906'daki Almanca makalesinde bitki pigmentlerini kalsiyum karbonat kolonunda ayırdığı yönteme Yunanca 'renkle yazmak' anlamında <em>kromatografi</em> adını verirken, renksiz maddelerin de aynı ilkeyle ayrıldığını özellikle not düştü. Hoş bir dil tesadüfü olarak Rusçada <em>tsvet</em> sözcüğü de hem 'renk' hem 'çiçek' demektir.",
    },
    {
      title: "Yün liflerinden Nobel'e ve gaz kromatografisine",
      body:
        "Martin ve Synge 1941'de Leeds'teki yün araştırmaları sırasında silika jeldeki su ile kloroform arasında dağılma kromatografisini kurup teorik plaka modelini geliştirdiklerinde makalelerine ileri görüşlü tek bir cümle eklediler: hareketli faz sıvı yerine buhar da olabilirdi. İkili 1952 Nobel Kimya Ödülü'nü alırken aynı yıl James ve Martin gaz–sıvı kromatografisini çalıştırdı.",
    },
    {
      title: "Mol başına 121 jul farkla taban çizgisi ayrımı",
      body:
        "Oda sıcaklığında (298,15 K, RT ≈ 2479 J/mol) iki izomerin fazlar arası serbest enerjisi yalnızca ΔΔG° = 121 J/mol — tipik bir hidrojen bağının yüzde biri kadar — farklı olsa bile seçicilik α = e<sup>121/2479</sup> = 1,05 olur. Tek basamakta fark edilmeyecek bu üstünlük, k₂ = 4,0 iken N = 25 000 teorik plakalı modern bir kolonda R<sub>s</sub> = 1,51 ile tam ayrıma dönüşür.",
    },
  ],
  worked: {
    title: "Kolon tasarımında iki-pik çözünürlüğü, Purnell çarpanları ve hedef boy",
    prompt:
      "Teorik plaka yüksekliği H = 0,024 cm ve doğrusal akış hızı u = 15,0 cm/dk olan L = 38,4 cm uzunluğundaki bir kolonda k₁ = 2,00 ve seçicilik α = 1,15 (dolayısıyla k₂ = 2,30) ölçülüyor. Alıkonma sürelerini, taban genişliklerini, tam iki-pik ve Purnell çözünürlüklerini hesapla; ardından akış hızı ve faz kimyası sabitken Purnell R_s = 1,50 için gereken en az plaka sayısını ve bitiş süresini bul.",
    steps: [
      "Plaka sayısı ve ölü süre: N = L / H = 38,4 cm / 0,024 cm = 1600 plaka; t_M = L / u = 38,4 cm / (15,0 cm/dk) = 2,56 dk.",
      "Alıkonma süreleri ve taban genişlikleri: t_R1 = 2,56 dk × (1 + 2,00) = 7,68 dk ve t_R2 = 2,56 dk × (1 + 2,30) = 8,448 dk (sayfa 8,45 dk gösterir). √1600 = 40 olduğundan W₁ = 4 × 7,68 dk / 40 = 0,768 dk ve W₂ = 4 × 8,448 dk / 40 = 0,8448 dk bulunur.",
      "Tam iki-pik çözünürlüğü: R_{s,tam} = 2(8,448 − 7,68) dk / (0,768 + 0,8448) dk = 1,536 / 1,6128 = 20 / 21 ≈ 0,952 (sayfa tam 0,95 gösterir).",
      "Purnell üç çarpanı: verimlilik √1600 / 4 = 10,00; seçicilik (1,15 − 1) / 1,15 = 3 / 23 ≈ 0,130; tutunma 2,30 / 3,30 = 23 / 33 ≈ 0,697. Çarpımları R_s = 10 × (3/23) × (23/33) = 10 / 11 ≈ 0,909 (sayfa 0,91) verir. İlk pik ikinciden dar olduğu için R_{s,tam} / R_s = 2(1 + k₂)/(2 + k₁ + k₂) = 6,60 / 6,30 = 22 / 21 oranında daha büyüktür.",
      "Hedef kolon ve doğrulama: R_s = 1,50 için √N_hedef / 40 = 1,50 / (10/11) = 1,65 ⇒ √N_hedef = 66 ⇒ N_hedef = 4356 plaka, L_hedef = 4356 × 0,024 cm = 104,5 cm ve t_R2 = (4356 / 1600) × 8,448 dk = 23,00 dk bulunur. Purnell bölümünün varsayılan ekranındaki 4356 plaka (23,00 dk) okuması tam bu değerdir.",
    ],
    result:
      "38,4 cm’lik kolonda iki tepe için yaklaşık bağıntı 0,91, iki tepenin ayrı genişlikleriyle yapılan hesap 0,95 çözünürlük verir. Aynı koşullarda yalnız kolon boyunu değiştirerek 1,50 hedefine yaklaşmak 104,5 cm ve yaklaşık 23 dakika gerektirir. Sürenin neden uzadığını değerlendirirken tepe merkezlerinin aralığını tepe genişlikleriyle birlikte oku.",
  },
  misconceptions: [
    {
      myth: "Kolon uzunluğunu iki katına çıkarırsan çözünürlük de iki katına çıkar.",
      truth:
        "Sabit akış hızında kolonu iki kat uzatmak plaka sayısı N'yi ve analiz süresini iki katına çıkarır, ama bant standart sapması da yol boyunca √N ile büyüdüğü için net çözünürlük yalnız √2 ≈ 1,41 katına yükselir. Çözünürlüğü yalnız kolon boyuyla ikiye katlamak dört kat uzun kolon ve dört kat süre ister.",
    },
    {
      myth: "TLC plakasında R_f değeri 1'e ne kadar yakınsa ayrım o kadar başarılıdır.",
      truth:
        "R_f → 1 olması analitin sabit fazda hiç tutunmadan çözücü cephesiyle birlikte sürüklendiği (k → 0) anlamına gelir. Sayfada p = 0,90 seçildiğinde üç bileşen de R_f = 0,86–0,96 bölgesine yığılır ve en yakın leke aralığı 0,39 cm'ye düşer; en temiz ayrım orta R_f (0,25–0,80) penceresindedir.",
    },
    {
      myth: "Kromatogramda daha alçak görünen pik daha az madde bulunduğunu gösterir.",
      truth:
        "Dedektör duyarlılığı aynıysa madde miktarıyla doğru orantılı olan nicelik tepe yüksekliği değil, pikin altındaki integral alanıdır. Geç çıkan bileşen kolonda daha uzun kaldığından σ_t = t_R / √N büyür; aynı alan daha geniş bir tabana yayıldığı için tepe yüksekliği düşer.",
    },
  ],
  glossary: [
    {
      term: "Sabit ve hareketli faz",
      definition: "Kromatografide kolona veya plakaya sabitlenmiş katı/sıvı tabakaya sabit faz, karışımı onun üzerinden taşıyan akışkana hareketli faz denir.",
    },
    {
      term: "Tutunma faktörü (k)",
      definition: "Dengedeki analitin sabit fazdaki madde miktarının (veya orada geçirdiği toplam sürenin) hareketli fazdakine oranı; k = (t_R − t_M) / t_M.",
    },
    {
      term: "Gecikme faktörü (R_f)",
      definition: "Düzlemsel kromatografide leke merkezinin göç uzaklığının çözücü cephesi uzaklığına oranı; R_f = z / Z_f = 1 / (1 + k) olup daima 0 ile 1 arasındadır.",
    },
    {
      term: "Ölü süre (t_M)",
      definition: "Sabit fazla hiç etkileşmeyen (k = 0) bir izleyicinin kolonu baştan sona geçmesi için gereken süre.",
    },
    {
      term: "Teorik plaka sayısı (N)",
      definition: "Kolonun bant yayılmasını sınırlama verimliliğini ölçen etkin denge basamağı sayısı; N = L / H = (t_R / σ_t)² = 16(t_R / W)².",
    },
    {
      term: "Seçicilik faktörü (α)",
      definition: "İki bileşenin tutunma faktörlerinin oranı (α = k₂ / k₁ ≥ 1); faz sisteminin iki molekülü enerjik olarak ayırt etme gücü.",
    },
    {
      term: "Pik çözünürlüğü (R_s)",
      definition: "İki komşu pikin çıkış süreleri farkının ortalama taban genişliğine oranı, 2(t_R2 − t_R1) / (W₁ + W₂); R_s ≥ 1,50 taban çizgisi ayrımını gösterir.",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Analitik Kimya</strong> ve <strong>Enstrümantal Analiz</strong> derslerinde bu sayfadaki sabit plaka yüksekliği (<em>H</em>) kabuğu açılarak <strong>van Deemter denklemi</strong> <em>H</em>(<em>u</em>) = <em>A</em> + <em>B</em>/<em>u</em> + <em>C·u</em> incelenir: tanecikler arası çoklu yollar (<em>A</em>), boyuna difüzyon (<em>B</em>/<em>u</em>) ve fazlar arası kütle aktarım direnci (<em>C·u</em>) birleşerek en dar pikleri veren optimum bir akış hızı doğurur. Yüksek performanslı sıvı kromatografisi (<strong>HPLC</strong> ve 2 µm altı tanecikli <strong>UHPLC</strong>) apolar C<sub>18</sub> ters faz kolonlarında sıvıyı yüzlerce bar basınçla iterken, kapiler <strong>gaz kromatografisi (GC)</strong> uçucu karışımları onlarca metrelik açık tüplerde yüz binlerce teorik plakayla ayırır; geniş <em>k</em> aralığındaki örneklerde geç piklerin yayılmasını önlemek için çözücü gücü (gradyan elüsyon) ya da kolon sıcaklığı zamanla yükseltilir.",
      "<strong>Organik Kimya</strong>, <strong>Biyokimya</strong> ve <strong>Farmasötik Kimya</strong> laboratuvarlarında ise seçicilik çarpanı doğrudan moleküler tanıma tasarımına dönüşür. Ayna görüntüsü iki ilaç enantiyomeri akiral kolonda <em>α</em> = 1,00 verdiği için üst üste çıkar; ancak polisakkarit veya siklodekstrin türevli <strong>kiral sabit fazlar</strong> üç noktalı uzaysal etkileşimle ΔΔ<em>G</em>° ≠ 0 yaratarak tek enantiyomer saflığını denetler. Biyokimyada protein saflaştırılırken iyon değişim ve boyut dışlama kolonlarının yanında <strong>afinite kromatografisi</strong> devreye girer: sabit faza bağlanmış bir substrat, antikor ya da Ni<sup>2+</sup>–NTA kompleksi hücre özütündeki binlerce protein arasından yalnızca hedef proteini seçici olarak tutar ve tek adımda yüksek saflıkla geri verir.",
    ],
    topics: [
      "Van Deemter denklemi ve optimum akış hızı",
      "Ters faz HPLC, UHPLC ve gradyan elüsyon",
      "Kapiler gaz kromatografisi (GC)",
      "Kiral sabit fazlar ve enantiyomer analizi",
      "Biyokimyada afinite ve boyut dışlama kromatografisi",
      "LC–MS ve GC–MS birleşik tayin yöntemleri",
    ],
  },
  quiz: [
    {
      question: "Bir TLC plakasında çözücü cephesi 9,0 cm ilerlediğinde bir leke başlangıç çizgisinden 1,80 cm yükselmiştir. Bu bileşenin tutunma faktörü k ve yürütme boyunca sabit fazda geçirdiği süre kesri nedir?",
      options: [
        "k = 4,00; sürenin %80'ini sabit fazda geçirir",
        "k = 0,25; sürenin %20'sini sabit fazda geçirir",
        "k = 5,00; sürenin %80'ini hareketli fazda geçirir",
        "k = 3,00; sürenin %75'ini sabit fazda geçirir",
      ],
      answer: 0,
      explanation:
        "R_f = z / Z_f = 1,80 cm / 9,0 cm = 0,20'dir; molekül sürenin %20'sini hareketli fazda, kalan %80'ini sabit fazda geçirir. Tutunma faktörü k = (1 − R_f) / R_f = 0,80 / 0,20 = 4,00 bulunur.",
    },
    {
      question: "Eşit pik alanına (A₁ = A₂ = 1) sahip iki bileşen, N = 2500 plakalı ve ölü süresi t_M = 1,00 dk olan bir kolondan k₁ = 1,00 ve k₂ = 3,00 ile çıkıyor. İkinci pikin taban genişliği ve tepe yüksekliği birinci pike göre nasıldır?",
      options: [
        "Taban genişliği üç katına çıkar, tepe yüksekliği üçte birine iner",
        "Taban genişliği ve tepe yüksekliği aynı kalır; yalnız çıkış süresi uzar",
        "Taban genişliği iki katına çıkar (0,16 → 0,32 dk), tepe yüksekliği yarıya iner",
        "Taban genişliği √2 katına çıkar, tepe yüksekliği değişmez",
      ],
      answer: 2,
      explanation:
        "Çıkış süresi k ile değil (1 + k) ile orantılıdır: t_R1 = 1,00 × 2 = 2,00 dk ve t_R2 = 1,00 × 4 = 4,00 dk, yani tam iki katıdır. Sabit N = 2500'de W = 4t_R / √N olduğundan taban genişliği 0,16 dk'dan 0,32 dk'ya ikiye katlanır; alan A = 1 korunduğu için tepe yüksekliği yarıya iner.",
    },
    {
      question: "N = 1600 plakalı kolonda k₁ = 3,00 iken faz kimyasındaki küçük bir ayar seçiciliği α = 1,10'dan α = 1,21'e (%10 artış) çıkarıyor. Purnell R_s nasıl değişir ve aynı R_s kazancını α = 1,10'da yalnız kolonu uzatarak almak yaklaşık kaç kat kolon boyu isterdi?",
      options: [
        "R_s %10 artar; kolon boyunu 1,21 katına çıkarmak yeterdi",
        "R_s yaklaşık iki katına (0,70 → 1,36) çıkar; aynı kazanç yaklaşık 3,8 kat uzun kolon isterdi",
        "R_s √1,10 ≈ 1,05 katına çıkar; kolon boyunu iki katına çıkarmak yeterdi",
        "k₁ sabit kaldığı için R_s değişmez; yalnız ikinci pikin süresi %10 uzar",
      ],
      answer: 1,
      explanation:
        "α = 1'e yakınken (α − 1)/α çarpanı çok duyarlıdır: 0,091'den 0,174'e fırlar (tutunma da 0,767'den 0,784'e çıkar) ve Purnell R_s 0,70'ten 1,36'ya, yani 1,95 katına yükselir; süre ise yalnız 11,01 dk'dan 11,85 dk'ya çıkar. Verimlilik √N ile büyüdüğünden 1,95 kat R_s için N'yi ve kolon boyunu 1,95² ≈ 3,8 katına çıkarmak gerekirdi.",
    },
  ],
  reasoning: [
    {
      title: "Tek pik gerçekten tek madde mi?",
      example:
        "Yapay vaka. Bir ilaç kalite kontrol laboratuvarında yeni sentezlenen kiral bir etken madde, standart akiral C₁₈ ters faz HPLC kolonunda (N = 6400 plaka) analiz ediliyor. Kromatogramda 6,40 dk'da simetrik ve dar tek bir pik görülüyor; ekip buna dayanarak örneğin %100 saf tek bileşen olduğunu raporlamaya hazırlanıyor.",
      prompt:
        "Purnell denklemindeki seçicilik çarpanına dayanarak tek pikin neden saflık kanıtı olmayabileceğini açıkla; olası bir eş-elüsyonu sınamak için kolonu uzatmak yerine hangi iki farklı yöntemi önerirsin ve bunların sınırı nedir?",
      model:
        "Tek pik yalnızca kolondaki türlerin o faz çiftinde aynı alıkonma süresine (α ≈ 1,00) sahip olduğunu gösterir, tek madde bulunduğunu kanıtlamaz. İki enantiyomer akiral sabit ve hareketli fazda eşit serbest enerjiyle etkileştiği için α = 1,00 olur ve N = 6400 olsa bile tam üst üste çıkar; yapıca yakın bir safsızlık da tesadüfen eş-elüsyon yapabilir. α = 1,00 iken kolonu uzatmak R_s = 0'ı değiştiremez. Enantiyomer ayrımı için kiral sabit fazlı bir kolon kullanılmalı; yapısal safsızlıklar içinse hareketli faz seçiciliği (pH veya çözücü türü) değiştirilmeli ve pik boyunca diyot dizili UV–Vis ya da kütle spektrometresi (LC–MS) ile spektral homojenlik incelenmelidir. Ancak kiral ortam olmadan tek başına UV veya kütle tayfı da iki enantiyomeri birbirinden ayırt edemez.",
    },
  ],
  next: [
    {
      href: "kimyasal-denge-ve-gibbs-enerjisi.html",
      title: "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      why: "Dağılma sabiti K ile seçicilik faktörü α'nın arkasındaki serbest enerji farkını (ΔG° = −RT ln K) ve denge eğrisinin minimumunu doğrudan incele.",
    },
    {
      href: "organik-kimya-ve-izomeri.html",
      title: "Organik Kimya ve İzomeri: Fonksiyonel Gruplar, İzomerler ve Kiralite",
      why: "Akiral kolonda neden α = 1,00 verdiğini gördüğün enantiyomerleri, kiral merkezleri ve polar fonksiyonel grupları üç boyutlu molekül modelleriyle kur.",
    },
    {
      href: "spektroskopi-beer-lambert.html",
      title: "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR",
      why: "Kolon çıkışındaki UV–Vis dedektörün C(t) sinyalini Beer–Lambert yasasıyla derişime ve pik alanıyla madde miktarına nasıl çevirdiğini foton foton ölç.",
    },
  ],
  sources: [
    {
      title: "NobelPrize.org · The Nobel Prize in Chemistry 1952 (Martin ve Synge)",
      url: "https://www.nobelprize.org/prizes/chemistry/1952/summary/",
      note: "Archer J. P. Martin ve Richard L. M. Synge'e dağılma kromatografisinin icadı için verilen 1952 Nobel Kimya Ödülü özeti ve tarihçesi (İngilizce).",
    },
    {
      title: "IUPAC Gold Book · Retardation factor, R_F (R05353)",
      url: "https://goldbook.iupac.org/terms/view/R05353",
      note: "Düzlemsel kromatografide gecikme faktörünün resmi IUPAC tanımı ve tutunma faktörüyle ilişkisi (İngilizce).",
    },
    {
      title: "IUPAC Gold Book · Peak resolution, R_s (P04465)",
      url: "https://goldbook.iupac.org/terms/view/P04465",
      note: "İki komşu kromatografik pikin taban genişlikleri üzerinden tanımlanan resmi çözünürlük bağıntısı (İngilizce).",
    },
    {
      title: "Wikipedia · Chromatography",
      url: "https://en.wikipedia.org/wiki/Chromatography",
      note: "Tsvet'in CaCO₃ kolon deneyleri, normal/ters faz ilkeleri, düzlemsel ve kolon kromatografisi yöntemlerinin genel özeti (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
