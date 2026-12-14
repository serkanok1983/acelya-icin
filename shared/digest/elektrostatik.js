window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektrostatik"] = {
  slug: "elektrostatik",
  predict: "Sarı nokta çemberin sağ ucuna geldiğinde beyaz toplam alan oku hangi yöne bakacak? Daha yakın olan kaynak bu sonucu nasıl etkiler?",
  transfer: {
    prompt: "Sağ uçta sol kaynak +q, sağ kaynak −q iken toplam alan sola yöneliyor. İki kaynağın konumunu değiştirmeden sol yükü kaç katına çıkarırsan alan sıfır olur?",
    answer: "Soldaki kaynak iki kat uzakta olduğundan eşit yükle dörtte bir büyüklükte alan üretir. +4q seçersen +4/4² ile −1/2² birbirini götürür. Bu noktada alan sıfırdır. Potansiyel katkılarında uzaklığın birinci kuvveti yer aldığından toplam potansiyel sıfır olmaz."
  },
  title: "Elektrostatik: Alan, Potansiyel ve Akı",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline: "İki yükün alan oklarını uç uca ekle. İşaretlerden birini değiştirdiğinde toplam alan hangi noktada yön değiştiriyor?",
  moments: {
    "Zıt işaretli": {
      "at": 333,
      "question": "İki ok ters yönlüyken toplam neden sola bakıyor? Hangi uzaklığı kullandın?",
      "description": "Sol uçta yakındaki pozitif yükün oku sola, uzaktaki negatif yükün oku sağa bakar."
    },
    "Aynı işaretli": {
      "at": 333,
      "question": "İki alan oku burada neden birbirini güçlendiriyor? Sağ uca geçince ikisi de nasıl değişir?",
      "description": "Sol uçta iki pozitif yükün katkısı da sola yönelir."
    }
  },
  hook: "Solda artı, sağda eksi bir yük var. Tam ortada küçük bir artı yükü bırakırsan sağa doğru hızlanır. Peki aynı denemeyi iki kaynağın da sağında yaparsan ne olur? Ölçüm noktasının yerini değiştirmek, kuvvetin yönünü nasıl tersine çevirebilir?",
  bigIdea: "İki yükün ortasında iki kaynağa da aynı uzaklıktasın. Çemberin sağ ucunda sağdaki kaynağa iki kat daha yakınsın. Eşit büyüklükteki noktasal yükler için bu, dört kat alan demek. Önce her okun yönünü bul, sonra <strong>işaretli bileşenleri</strong> topla.",
  story: [
    "Richard Feynman, <em>Fizik Dersleri</em>'nin elektrostatik benzetmeler bölümünde bir lastik zarın biçimiyle elektrik potansiyelini yan yana koyar. Sabit gerilimli zarın küçük eğimleri için yükseklik, iki boyutlu bir potansiyelin matematiğini paylaşabilir. Yüksekliği bilmek ile eğimi bilmek aynı şey değildir: düz ama yüksek bir bölgede eğim sıfır olabilir; seçtiğin sıfır seviyesinden geçen eğik bir yerde ise eğim sıfır değildir.",
    "Bu benzetmenin sınırı da öğreticidir. Sayfadaki düz çizim, üç boyutlu noktasal yük alanının bir kesitidir; iki boyutlu zar problemiyle aynı fiziksel sistem değildir. Burada potansiyel 1/r, alanın büyüklüğü 1/r² ile değişir. Bir resmin iki boyutlu olması, hesaplanan alanın iki boyutlu olduğu anlamına gelmez.",
    "Elektrik problemini çözmek için önce soruyu seçersin: buraya konan yük ne kadar kuvvet görür; iki nokta arasında ne kadar iş gerekir; bir yüzey hangi net yükü çevreler? Laboratuvar bu sorulara sırayla yaklaşır. Kaynaklar sabit tutulur, test yükü onları yeniden dağıtmaz ve hiçbir parçacığın hareketi hesaplanmaz. Böylece bir kuvvet hesabını, hareket ya da malzeme davranışı tahminiyle karıştırmadan inceleyebilirsin.",
  ],
  core: [
    {
      heading: "Kaynağı değiştir, yoksa yalnız probu mu?",
      body: "Bir kaynak yük q, kendisinden uzak bir P noktasında elektrik alan oluşturur. P'ye koyduğun test yükü qₜ bu alanın kaynağı değildir; bu modelde alanı değiştirmeden F = qₜE kuvvetini görür. Pozitif test yükünde kuvvet alanla aynı, negatifte zıt yöndedir. Kaynak yükünün işaretini değiştirmek ise hem alanı hem potansiyeli değiştirir. q ve qₜ coulomb, uzaklık metre olmalıdır: 1 nC = 10<sup>−9</sup> C.",
      formula: "<span class=vec>E</span> = kq <span class=vec>d</span>/|<span class=vec>d</span>|³; <span class=vec>F</span> = qₜ<span class=vec>E</span>; k = 1/(4πε₀)",
      formulaNote: "d kaynaktan P'ye gider. Alan N/C, kuvvet N birimindedir. Sayfa ε₀ için CODATA 2022 merkez değeri 8,8541878188 × 10⁻¹² F/m kullanır; sabitin ölçüm belirsizliğini hesaplara yaymaz.",
    },
    {
      heading: "Aynı yükler, iki ayrı ölçüm noktası",
      body: "Kaynakları merkezden birer birim uzağa koy. Soldaki +q ve sağdaki −q olsun. Ortada artı yükten uzaklaşan ok ile eksi yüke yaklaşan ok sağa bakar. Potansiyel katkılarıysa işaretleri ters olduğu için birbirini götürür. Şimdi merkezin üç birim sağına geç. Artı yük dört, eksi yük iki birim uzakta kalır. Uzak kaynağın alanına bir birim dersen yakın kaynak dört birim verir. Sağı artı alarak +1 − 4 = −3 bulursun. Bu kez alan sola dönmüştür. Çemberin diğer noktalarında yatay ve düşey bileşenleri ayrı ayrı topla. Potansiyel içinse yön oku çizmen gerekmez. V(∞) = 0 seçtiğimizde her kaynağın işaretli kq/r değerini toplarsın.",
      formula: "<span class=vec>E</span>(P) = Σ kqᵢ<span class=vec>d</span>ᵢ/rᵢ³; V(P) = Σ kqᵢ/rᵢ; ΔU = qₜΔV",
      formulaNote: "Sıfır olmayan ideal noktasal yükün kendi konumunda bu ifadeler tanımsızdır. Ekran bu tekilliği yapay bir sonlu değere yuvarlamaz.",
    },
    {
      heading: "Potansiyelin değeri değil, değişimi kuvveti belirler",
      body: "Sıfır olmayan alan, potansiyelin uzayda en hızlı azaldığı yöndedir; alan sıfırken böyle bir yön tanımlı değildir. Bir x doğrultusunda iki yakın noktadaki potansiyeli çıkarıp aralarındaki 2h uzaklığına bölersen Eₓ için merkezi fark yaklaşımı elde edersin. Sayfa bunu üç doğrultuda yapar ve Coulomb toplamından gelen alanla karşılaştırır. Düzgün bir bölgede yeterince küçük h için kesme hatası genellikle h² mertebesindedir; h'yi yarılamak hatayı yaklaşık dörtte bire indirir. Tekilliği aşan bir fark aralığı yerel türevi iyi temsil etmeyebilir; çok küçük adımda yuvarlama da etkili olur.",
      formula: "<span class=vec>E</span> = −∇V; Eₓ ≈ −[V(P + h<span class=hat>e</span>ₓ) − V(P − h<span class=hat>e</span>ₓ)]/(2h)",
      formulaNote: "1 V/m = 1 N/C. V = 0, ∇V = 0 demek değildir; h ve h/2 için hata, her sayısal alanın aynı analitik alandan vektörel farkının normudur; fiziksel bir voltmetre ölçümü değildir.",
    },
    {
      heading: "Gauss yasası: kapalı yüzeyden net geçiş",
      body: "Yüzeyi küçük parçalara ayır; her parçanın dışa birim normaliyle alanın skaler çarpımını, parça alanıyla çarpıp topla. Dışarı yönlü katkı pozitif, içeri yönlü katkı negatiftir. Gauss yasası bu kapalı yüzey integralini içerideki net yüke bağlar. Sıfır net akı, alanın her yerde sıfır olması değildir. Küresel simetri olduğunda merkezdeş kürede alan radyal ve büyüklüğü sabittir; ancak bu ek bilgiyle integrali Eᵣ4πr² biçimine indirebilirsin.",
      formula: "Φ = ∮ <span class=vec>E</span>·<span class=hat>n</span> dA = Q<sub>iç</sub>/ε₀; küresel simetride Eᵣ4πr² = Q<sub>iç</sub>",
      formulaNote: "Akının birimi N·m²/C'dir; elektrik yüklerinin gerçekten yüzeyden akması gerekmez. Sayfadaki Gauss yüzeyi merkezdeki küresel yükle eş merkezlidir.",
    },
    {
      heading: "Aynı toplam yük, farklı iç bölge",
      body: "İzole iletken ince küre kabuğunda, dış alan ve boşlukta yük yokken yük yüzeydedir: r < R için E = 0, V = kQ/R. Düzgün hacim yüklü yalıtkan kürede yük sabit dağıtılmıştır; içerilen yük Q(r/R)³ olur, dolayısıyla Eᵣ = kQr/R³. İkisinin r > R alanı aynıdır. Model yalıtkanın polarizasyonunu çözmez; her yerde ε₀ kullanır. Yüklü ince kabuğun r = R yüzeyinde iki tek taraflı alan limiti farklıdır; sayfa o noktaya tek bir alan atamaz. Potansiyel ise süreklidir.",
      formula: "Eᵣ(R⁺) − Eᵣ(R⁻) = σ/ε₀; σ = Q/(4πR²)",
      formulaNote: "Kabukta iç limit 0, dış limit kQ/R²'dir. Düzgün hacim modelinde yüzey yükü tabakası bulunmadığından Eᵣ yüzeyde süreklidir. Buradaki boş kabuk koşulunu, içinde ayrıca yük bulunan her boşluğa genelleme.",
    },
  ],
  lab: {
    intro: "Üç sekmenin <strong>Sıfırla</strong> düğmesi kendi ayarlarını geri getirir. Yükler nC, mesafeler metre; kuvvet kartları nN gösterir. Aşağıdaki sayılar sayfanın sabitleriyle hesaplanmıştır ve kartlardaki gibi yuvarlatılmıştır. Çizimdeki alan okları yönü gösterir; ok uzunluğundan şiddet ölçme. Tablolar z = 0 kesitini çizen modelin sayısal karşılığıdır.",
    experiments: [
      {
        title: "Uzaklık ile test yükünü ayrı değiştir",
        predict: "Uzaklığı iki katına çıkarınca E ve V aynı oranda mı azalır? Test yükünün işaretini çevirmek E'yi de çevirir mi?",
        do: "<strong>Yükten alana</strong> sekmesinde <strong>Tek yük · r = 1 m</strong> düğmesine bas. Ardından <strong>Tek yük · r = 2 m</strong> düğmesine bas. Son olarak <strong>Test yükü qₜ</strong> değerini −1 nC yap. Bu iki hazır düğme kaynak yükünü +2 nC, diğer yükü 0 ve test yükünü +1 nC olarak kurar.",
        observe: "r = 1 m'de |E| = 17,9751 N/C ve V = 17,9751 V; r = 2 m'de |E| = 4,4938 N/C ve V = 8,9876 V. İkinci durumda qₜ = −1 nC seçince Fₓ = −4,4938 nN olur; E ve V değişmez, Fᵧ = 0 kalır.",
        explain: "E ∝ 1/r², V ∝ 1/r: alan dörtte bire, potansiyel yarıya iner. Kuvvetin işareti qₜE çarpımından gelir. Bu hesap, test yükünün kaynak dağılımını değiştirmediği kabulüne dayanır.",
      },
      {
        title: "Sıfır voltun eğimini ölç",
        predict: "İki yükün tam ortasında potansiyel sıfır. Biraz sola ve sağa gittiğinde hangi tarafta pozitif değer okuyacaksın? Buradan alanın yönünü çıkarabilir misin?",
        do: "<strong>Potansiyelin eğimi</strong> sekmesini <strong>Sıfırla</strong>: sol +q / sağ −q = 1 nC, a = 1 m, P = (0; 0), h = 0,1 m. Tablodaki x satırını ve hata kartlarını oku. <strong>Merkezi fark adımı h / m</strong> menüsünü 0,05 yap; merkez konumunu koru.",
        observe: "V = 0, analitik |E| = 17,9751 N/C. h = 0,1 için x örneklerinde V(−h) = +1,8157 V, V(+h) = −1,8157 V; sayısal Eₓ = 18,1567 N/C. Hata(h) 0,181567, Hata(h/2) 0,04505 N/C; oran 4,0303. h = 0,05 seçilince hatalar 0,04505 ve 0,011241 N/C, oran 4,0075 olur.",
        explain: "Sağa ilerledikçe potansiyel azalıyor. Eₓ = −dV/dx olduğundan alan sağa bakar. Örneğin (1,8157 − (−1,8157))/0,2 ≈ 18,16 N/C. Adımı yarıya indirmek hatayı yaklaşık dörtte bire düşürür. Bu karşılaştırma merkezde yapıldı. Animasyonun sonundaki sarı nokta ise her iki kaynağın sağındadır.",
      },
      {
        title: "İçerilen yükü ve yüzey hesabını ayır",
        predict: "Q aynıyken kabuğun içinde ve düzgün yüklü kürenin içinde akı aynı mı? Ağı sıklaştırınca fiziksel yük mü değişecek, hesap yaklaşımı mı?",
        do: "<strong>Küre ve akı</strong> sekmesini <strong>Sıfırla</strong>: Q = 4 nC, R = 1 m, r/R = 0,5. Önce kabuk satırını oku; <strong>Küresel yük modeli</strong> menüsünü düzgün hacim yüklü yalıtkan küreye geçir. <strong>Yüzey ağı Nθ×Nφ</strong> için sırayla 4×8, 16×32 ve 64×128 seç.",
        observe: "Kabukta Eᵣ = 0, V = 35,9502 V, Q<sub>iç</sub> = 0. Düzgün hacimde Eᵣ = 17,9751 N/C, V = 49,4315 V, Q<sub>iç</sub> = 0,5 nC. Analitik akı 56,4705 N·m²/C kalırken sayısal akı 57,9484 → 56,5613 → 56,4761 olur. 16×32 ağda mutlak fark 0,090815 N·m²/C, bağıl akı ve alan hataları %0,1608'dir.",
        explain: "Yarı yarıçap, düzgün hacimde yükün sekizde birini içerir; kabukta hiç yük içermez. Yüzey parçalarının alanı r²sinθ ΔθΔφ ile yaklaştırılır; bu örnekte alan ve akı hatasının bağıl değerleri eşittir. Analitik E zaten küresel simetri ve Gauss yasasından bulunmuştur: ağ yakınsaması yasanın bağımsız deneysel kanıtı değildir.",
      },
      {
        title: "Yüklü yüzeyin hangi tarafındasın?",
        predict: "Kabukta r = R için alanı iç değere mi, dış değere mi eşitlemelisin? Q'nun işaretini değiştirmek yüzey normalini değiştirir mi?",
        do: "<strong>Küre ve akı</strong> sekmesini yeniden <strong>Sıfırla</strong>; kabuk modeli ve Q = 4 nC, R = 1 m kalsın. <strong>Yüzey: r/R = 1</strong> düğmesine bas, tek taraflı limitleri oku. <strong>Dışarısı: r/R = 2</strong> düğmesine bas; sonra <strong>Toplam yük Q</strong> değerini −4 nC yap. Son olarak Q = 0 seçip yüzeye dön.",
        observe: "Yüklü kabuğun tam yüzeyinde alan ve akı kartları tek değer vermez; V = 35,9502 V süreklidir. İç alan limiti 0, dış limit +35,9502 N/C'dir. r = 2R'de Q = +4 için Eᵣ = +8,9876 N/C, V = +17,9751 V, analitik akı +451,7636 N·m²/C; Q = −4 için üç işaret de döner. Q = 0 iken yüzeyde E, V ve akı 0 olur.",
        explain: "İdeal yüzey yükü alanın normal bileşeninde sıçrama oluşturur; iki limiti tek bir fiziksel değer diye birleştirmiyoruz. Dışa normal hep dışarı bakar: negatif yükte alan içeri döndüğü için akı negatiftir. Q = 0 durumunda yüzey yükü ve sıçrama kalmaz.",
      },
    ],
  },
  wow: [
    { title: "Alan sıfırken potansiyel sıfır olmak zorunda değil", body: "Yükten alana sekmesinde iki yükü +2 nC, a = 1 m ve P = (0; 0) yap. Vektörler birbirini götürür: E = 0. Potansiyeller ise toplanır: V = 35,9502 V. Bu, dipolün V = 0 ve E ≠ 0 olan merkezinin tamamlayıcı örneğidir; sıfır alan tek başına kararlı dengeyi de kanıtlamaz." },
    { title: "Kürenin merkezinde alan yok, potansiyel daha yüksek", body: "Düzgün hacim modeli, Q = 4 nC ve R = 1 m için r/R'yi 0 yap: E = 0, V = 53,9253 V. Yüzeyde V = 35,9502 V'dir; merkez değeri bunun 3/2 katıdır. İçerideki potansiyel parabolü merkezde yatay teğete sahiptir. Potansiyelin değeriyle eğiminin farklı bilgiler taşıdığı bir kez daha görülür." },
    { title: "Sıfır akı, kusursuz yüzey ağı demek değil", body: "Varsayılan kabuğun içinde akı her ağda 0 çıkar; çünkü her örnekte E = 0'dır. Buna rağmen 16×32 ağın yüzey alanı hatası %0,1608'dir. Sıfırla çarpılan hatalı bir alan toplamı da sıfır verir. Bu yüzden laboratuvar akı hatasının yanında alan hatasını ayrıca gösterir; referans akı sıfırken bağıl akı hatasına yüzde 0 atamaz." },
  ],
  reasoning: [
    {
      "title": "Aynı yön hangi bilgiyi gizler?",
      "example": "Bir gözlemci çemberin sol ucunda yalnızca beyaz okun sola baktığını görüyor. Soldaki kaynak pozitif. İki kaynağın yük büyüklükleri eşit.",
      "prompt": "Sağdaki kaynağın işaretini yalnızca bu gözlemle belirleyebilir misin? Okun uzunluğu nasıl yardımcı olur?",
      "model": "Soldaki kaynak dört birim sola katkı yapar. Sağdaki negatifse bir birim sağa, pozitifse bir birim sola katkı yapar. Toplam her iki durumda da sola bakar. Aynı ölçekte üç birimle beş birimi ayırt edebilirsen işareti bulabilirsin."
    }
  ],
  worked: {
    title: "Düzgün kürenin içinde potansiyeli integralle bul",
    prompt: "Q = +4 nC yüklü, R = 1 m yarıçaplı düzgün hacim küresinde r = 0,5 m için Eᵣ, V ve kapalı küresel yüzey akısını hesapla. V(∞) = 0 al; sonuçları Küre ve akı sekmesindeki düzgün hacim modeliyle karşılaştır.",
    steps: [
      "Yük yoğunluğu ρ = Q/(4πR³/3) sabittir. Yarı yarıçapın hacmi toplamın (1/2)³ = 1/8'i olduğundan Q<sub>iç</sub> = 0,5 nC = 5 × 10⁻¹⁰ C. Gauss yasası Φ = Q<sub>iç</sub>/ε₀ ≈ 56,4705 N·m²/C verir.",
      "Küresel simetriyle Eᵣ4πr² = Q<sub>iç</sub>/ε₀. Böylece içeride Eᵣ(r) = kQr/R³; r = 0,5 m'de Eᵣ ≈ 17,9751 N/C. Dışarıda Eᵣ(s) = kQ/s² olduğundan yüzey potansiyeli V(R) = ∫<sub>R</sub><sup>∞</sup> kQ/s² ds = kQ/R ≈ 35,9502 V.",
      "Yüzeyden içeri gelirken potansiyel artar: V(r) − V(R) = −∫<sub>R</sub><sup>r</sup> kQs/R³ ds = kQ(R² − r²)/(2R³). Eksi işareti, pozitif dışa alanın tersine ilerlediğini kaydeder.",
      "Birleştir: V(r) = [kQ/(2R)]·[3 − (r/R)²]. r/R = 0,5 için V = (kQ/R)·11/8 ≈ 49,4315 V. Bu formül iç bölgeye aittir; dışarıda kQ/r kullanılır.",
      "Sayfada Q = 4, R = 1, r/R = 0,5 ve düzgün hacim seç. Tablo Eᵣ = 17,9751 N/C, V = 49,4315 V verir; analitik akı kartı 56,4705'tir. Varsayılan 16×32 ağın 56,5613 sonucu aynı integralin sonlu yüzey toplamıdır; analitik sonucun yerine geçmez.",
    ],
    result: "Yarı yarıçaptaki küresel yüzey toplam yükün sekizde birini çevreler. Akı 56,47 N·m²/C, alan 17,98 N/C ve potansiyel 49,43 V’tur. Yüzeye etki eden alanı yalnız içerideki yükle bulabilirsin. Potansiyeli sonsuzda sıfır seçtiğinde ise dıştaki küresel kabuklar da sonuca katkı yapar.",
  },
  misconceptions: [
    { myth: "Potansiyel sıfırsa elektrik kuvveti de sıfırdır.", truth: "Kuvvet F = qₜE ve E = −∇V ile belirlenir. Tek bir noktadaki V değeri türev değildir. Dipolün orta noktası V = 0, E ≠ 0 karşı örneğini doğrudan verir." },
    { myth: "Gauss yüzeyindeki alanı bulmak için yalnız içerilen yükü bilmek yeterlidir.", truth: "İçerilen yük toplam akıyı belirler; alanın her noktadaki değerini belirlemez. E'yi integral dışına çıkarmak için uygun simetri gerekir. Dış kaynaklar yerel alanı değiştirebilirken kapalı yüzeye net akı katkıları sıfırdır." },
    { myth: "Test yükünü negatif yapmak kaynak alanını ters çevirir.", truth: "Bu sayfada kaynaklar sabit, test yükü etkisiz bir probdur. Negatif qₜ kuvveti çevirir; E ve V değişmez. Gerçek iletkenlere yaklaştırılan sonlu bir yük kaynakların yeniden dağılmasına yol açabilir; bu etkileşim burada çözülmüyor." },
    { myth: "İdeal yüklü kabuğun yüzeyindeki alan, iki limitin ortalamasıdır.", truth: "Sayfa kabuğun üzerinde tek bir E değeri tanımlamaz; iç ve dış limitleri ayrı verir. Yüzey yüküne etkiyen özalanı dışlayan kuvvet hesapları başka bir tanım gerektirir ve bu laboratuvarın kapsamında değildir. Burada potansiyel sürekliliği, alanın da sürekli olduğunu söylemez." },
  ],
  glossary: [
    { term: "Elektrik alanı E", definition: "İdeal pozitif test yüküne etkiyen kuvvetin yük başına vektörü; N/C veya V/m." },
    { term: "Elektrik potansiyeli V", definition: "Seçilen referansa göre potansiyel enerjinin yük başına değeri; volt = J/C. Bu modelde sonsuzda sıfır." },
    { term: "Süperpozisyon", definition: "Bağımsız kaynak katkılarını toplama ilkesi; alan bileşen bileşen, potansiyel skaler olarak toplanır." },
    { term: "Gradyan ∇V", definition: "Potansiyelin üç uzaysal kısmi türevinden oluşan vektör; sıfır değilse en hızlı artış yönündedir, E bunun negatifidir." },
    { term: "Elektrik akısı Φ", definition: "Alan ile dışa normalin skaler çarpımının yüzey integrali; kapalı yüzeyde Gauss yasasına bağlı işaretli nicelik." },
    { term: "Gauss yüzeyi", definition: "Akı hesabı için seçilen hayali kapalı yüzey; maddeden yapılmış bir kabuk olması gerekmez." },
    { term: "Yüzey yük yoğunluğu σ", definition: "Birim alan başına yük, C/m²; düzgün küre kabuğunda Q/(4πR²)." },
    { term: "Merkezi fark", definition: "Bir noktayı iki yandan örnekleyen türev yaklaşımı; yeterince düzgün fonksiyonda kesme hatası h² mertebesindedir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Vektör analizinde Gauss yasasının yerel biçimi ∇·E = ρ/ε₀, elektrostatik alanın dönümsüzlüğü ise ∇×E = 0'dır. E = −∇V yazınca <strong>Poisson denklemi</strong> ∇²V = −ρ/ε₀ elde edilir; yük olmayan açık bölgelerde bu, Laplace denklemi ∇²V = 0 olur. Bir çözümü seçmek için sınır koşulları gerekir. Noktasal ve yüzeysel ideal yüklerde sıradan düzgün fonksiyon dili her yerde yeterli değildir; tekillik ve sıçrama koşulları ayrıca ele alınır.",
      "Sayısal analizde aynı problem iki hata türünü görünür kılar. Merkezi farkın iki Taylor açılımı çıkarıldığında çift kuvvetli terimler gider; 2h ile bölünce türevden sonraki ilk genel hata terimi h² ile orantılıdır. Küresel yüzey toplamında ise ΔA = r²sinθ ΔθΔφ geometrik alanı yaklaştırır. Analitik referansla uyuşma, bu hesapları sınar; modelin doğayı bütün koşullarda anlattığını kanıtlamaz. Fiziksel deneyde kaynakların sabitliği, ölçüm belirsizliği ve çevrenin etkisi ayrıca incelenmelidir.",
    ],
    topics: ["Vektör analiz ve gradyan", "Gauss ve diverjans teoremi", "Poisson–Laplace denklemleri", "Elektrostatik sınır koşulları", "Merkezi fark ve yüzey integrali"],
  },
  quiz: [
    { question: "Tek yük deneyinde kaynak ve P sabitken qₜ, +1 nC'den −1 nC'ye çevrilirse ne değişir?", options: ["E ve V'nin işareti", "Yalnız kuvvetin yönü; E ve V aynı kalır", "Alan büyüklüğü iki katına çıkar", "Potansiyel sıfırlanır"], answer: 1, explanation: "Sabit kaynak modelinde E ile V, qₜ'ye bağlı değildir. F = qₜE çarpımı işaret değiştirir; kuvvetin büyüklüğü aynı kalır." },
    { question: "+q ve −q dipolünün tam ortasında V = 0. Hangisi doğrudur?", options: ["Bütün alan bileşenleri sıfırdır", "Pozitif test yükünün kuvveti sıfırdır", "Potansiyeller götürür, alanlar +q'dan −q'ya doğru toplanır", "Merkez, noktasal yük tekilliğidir"], answer: 2, explanation: "Merkezde yük yoktur ve kaynaklara uzaklık sonludur. V skaler toplamla sıfır olur; iki alan aynı yöndedir. Kuvveti potansiyelin değeri değil, gradyanı belirler." },
    { question: "Q ≠ 0 yüklü ideal ince küre kabuğunun r = R yüzeyinde bu laboratuvar ne gösterir?", options: ["E = 0 ve V = 0", "Tek bir E atamaz; iki alan limitini ve sürekli V'yi gösterir", "E iç ve dış limitin ortalamasıdır", "V de alanla aynı miktarda sıçrar"], answer: 1, explanation: "Eᵣ(R⁻) = 0 ve Eᵣ(R⁺) = kQ/R² farklıdır. İdeal yüzeyde tek bir alan ve ona dayanan akı verilmez; V = kQ/R iki tarafta aynıdır. Q = 0 özel durumunda sıçrama yoktur." },
  ],
  next: [
    { href: "turev.html", title: "Türev: Kesenden Teğete", why: "Merkezi, ileri ve geri farkı aynı fonksiyonda karşılaştır; h küçülürken kesme ve yuvarlama hatalarını izle." },
    { href: "lorentz-kuvveti.html", title: "Lorentz Kuvveti", why: "Sabit noktadaki kuvvetten hareketli parçacığa geç; elektrik ve manyetik alanın yörüngeye etkisini karşılaştır." },
    { href: "elektrik-devresi-simulasyonu.html", title: "DC Devre Laboratuvarı", why: "Uzaydaki potansiyel fikrini devre düğümlerinin gerilimlerine taşı; Ohm ve Kirchhoff denklemleriyle akımları incele." },
  ],
  sources: [
    { title: "OpenStax · University Physics Vol. 2", url: "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law", note: "§5.3 Coulomb ve süperpozisyon; aynı kitabın §7.4 bölümünde E = −∇V ve alanın potansiyelden hesaplanması. Açık üniversite ders kitabı." },
    { title: "OpenStax · Gauss yasasının uygulanması", url: "https://openstax.org/books/university-physics-volume-2/pages/6-3-applying-gausss-law", note: "§6.3 küresel simetri ve düzgün hacim yükü; izleyen §6.4 iletken dengesi ve yüzey koşulları. Simetri olmadan akıdan noktasal alan çıkarılamayacağına dikkat." },
    { title: "Feynman Lectures II · Electrostatic Analogs", url: "https://www.feynmanlectures.caltech.edu/II_12.html", note: "§12–3 küçük eğimli zar ile potansiyelin matematiksel benzerliği; §12–4 ve (12.23)–(12.25) düzgün kürenin iç ve dış potansiyeli. Caltech özgün ders metni." },
    { title: "NIST · CODATA 2022 temel sabitler tablosu", url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", note: "Vacuum electric permittivity satırı: ε₀ = 8,8541878188 × 10⁻¹² F/m, standart belirsizlik 1,4 × 10⁻²¹ F/m. Sayfanın sabiti bu merkez değerdir." },
  ],
  revision: "Aralık 2026",
};
